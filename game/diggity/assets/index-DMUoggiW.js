var Jp=Object.defineProperty;var Zp=(n,e,t)=>e in n?Jp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ke=(n,e,t)=>Zp(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function tu(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const Et={},Ms=[],mi=()=>{},Uf=()=>!1,Ia=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),La=n=>n.startsWith("onUpdate:"),qt=Object.assign,nu=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Qp=Object.prototype.hasOwnProperty,mt=(n,e)=>Qp.call(n,e),tt=Array.isArray,ns=n=>fo(n)==="[object Map]",ua=n=>fo(n)==="[object Set]",ju=n=>fo(n)==="[object Date]",ot=n=>typeof n=="function",Ft=n=>typeof n=="string",gi=n=>typeof n=="symbol",St=n=>n!==null&&typeof n=="object",Of=n=>(St(n)||ot(n))&&ot(n.then)&&ot(n.catch),Ff=Object.prototype.toString,fo=n=>Ff.call(n),em=n=>fo(n).slice(8,-1),Bf=n=>fo(n)==="[object Object]",iu=n=>Ft(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Hr=tu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Na=n=>{const e=Object.create(null);return(t=>e[t]||(e[t]=n(t)))},tm=/-\w/g,ti=Na(n=>n.replace(tm,e=>e.slice(1).toUpperCase())),nm=/\B([A-Z])/g,Ds=Na(n=>n.replace(nm,"-$1").toLowerCase()),zf=Na(n=>n.charAt(0).toUpperCase()+n.slice(1)),il=Na(n=>n?`on${zf(n)}`:""),fi=(n,e)=>!Object.is(n,e),sl=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},kf=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},im=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let Xu;const Ua=()=>Xu||(Xu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Oa(n){if(tt(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Ft(i)?am(i):Oa(i);if(s)for(const a in s)e[a]=s[a]}return e}else if(Ft(n)||St(n))return n}const sm=/;(?![^(]*\))/g,rm=/:([^]+)/,om=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function am(n){const e={};return n.replace(om,t=>t.startsWith("/*")?"":t).split(sm).forEach(t=>{if(t){const i=t.split(rm);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function to(n){let e="";if(Ft(n))e=n;else if(tt(n))for(let t=0;t<n.length;t++){const i=to(n[t]);i&&(e+=i+" ")}else if(St(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const lm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",cm=tu(lm);function Vf(n){return!!n||n===""}function um(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Fa(n[s],e[s],t);return i}function $u(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),s=new Uint8Array(i.length);for(const a of n){let u=-1;for(let o=0;o<i.length;o++)if(!s[o]&&Fa(a,i[o],t)){u=o;break}if(u<0)return!1;s[u]=1}return!0}function hm(n,e,t){let i=ns(n),s=ns(e);if(i||s||(i=ua(n),s=ua(e),i||s))return i&&s?$u(n,e,t):!1;const a=Object.keys(n).length,u=Object.keys(e).length;if(a!==u)return!1;for(const o in n){const r=n.hasOwnProperty(o),c=e.hasOwnProperty(o);if(r&&!c||!r&&c||!Fa(n[o],e[o],t))return!1}return String(n)===String(e)}function Yu(n,e,t,i){t||(t=[new Map,new Map]);const[s,a]=t;if(s.has(n)||a.has(e))return s.get(n)===e&&a.get(e)===n;s.set(n,e),a.set(e,n);const u=i(n,e,t);return s.delete(n),a.delete(e),u}function Fa(n,e,t){if(n===e)return!0;let i=ju(n),s=ju(e);return i||s?i&&s?n.getTime()===e.getTime():!1:(i=gi(n),s=gi(e),i||s?n===e:(i=tt(n),s=tt(e),i||s?i&&s?Yu(n,e,t,um):!1:(i=St(n),s=St(e),i||s?!i||!s?!1:Yu(n,e,t,hm):String(n)===String(e))))}const Hf=n=>!!(n&&n.__v_isRef===!0),rt=n=>Ft(n)?n:n==null?"":tt(n)||St(n)&&(n.toString===Ff||!ot(n.toString))?Hf(n)?rt(n.value):JSON.stringify(n,Gf,2):String(n),Gf=(n,e)=>Hf(e)?Gf(n,e.value):ns(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],a)=>(t[rl(i,a)+" =>"]=s,t),{})}:ua(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>rl(t))}:gi(e)?rl(e):St(e)&&!tt(e)&&!Bf(e)?String(e):e,rl=(n,e="")=>{var t;return gi(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let on;class fm{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&on&&(on.active?(this.parent=on,this.index=(on.scopes||(on.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const s=this.scopes.slice();for(e=0,t=s.length;e<t;e++)s[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=on;try{return on=this,e()}finally{on=t}}}on(){++this._on===1&&(this.prevScope=on,on=this)}off(){if(this._on>0&&--this._on===0){if(on===this)on=this.prevScope;else{let e=on;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(t=0,i=s.length;t<i;t++)s[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function dm(){return on}let Pt;const ol=new WeakSet;class Wf{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,on&&(on.active?on.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ol.has(this)&&(ol.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Xf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,qu(this),$f(this);const e=Pt,t=ni;Pt=this,ni=!0;try{return this.fn()}finally{Yf(this),Pt=e,ni=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)ou(e);this.deps=this.depsTail=void 0,qu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ol.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Zl(this)&&this.run()}get dirty(){return Zl(this)}}let jf=0,Gr,Wr;function Xf(n,e=!1){if(n.flags|=8,e){n.next=Wr,Wr=n;return}n.next=Gr,Gr=n}function su(){jf++}function ru(){if(--jf>0)return;if(Wr){let e=Wr;for(Wr=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Gr;){let e=Gr;for(Gr=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function $f(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Yf(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),ou(i),pm(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function Zl(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(qf(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function qf(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===no)||(n.globalVersion=no,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Zl(n))))return;n.flags|=2;const e=n.dep,t=Pt,i=ni;Pt=n,ni=!0;try{$f(n);const s=n.fn(n._value);(e.version===0||fi(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{Pt=t,ni=i,Yf(n),n.flags&=-3}}function ou(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let a=t.computed.deps;a;a=a.nextDep)ou(a,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function pm(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let ni=!0;const Kf=[];function vi(){Kf.push(ni),ni=!1}function _i(){const n=Kf.pop();ni=n===void 0?!0:n}function qu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=Pt;Pt=void 0;try{e()}finally{Pt=t}}}let no=0;class mm{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class au{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Pt||!ni||Pt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Pt)t=this.activeLink=new mm(Pt,this),Pt.deps?(t.prevDep=Pt.depsTail,Pt.depsTail.nextDep=t,Pt.depsTail=t):Pt.deps=Pt.depsTail=t,Jf(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=Pt.depsTail,t.nextDep=void 0,Pt.depsTail.nextDep=t,Pt.depsTail=t,Pt.deps===t&&(Pt.deps=i)}return t}trigger(e){this.version++,no++,this.notify(e)}notify(e){su();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{ru()}}}function Jf(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Jf(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Ql=new WeakMap,ws=Symbol(""),ec=Symbol(""),io=Symbol("");function fn(n,e,t){if(ni&&Pt){let i=Ql.get(n);i||Ql.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new au),s.map=i,s.key=t),s.track()}}function Oi(n,e,t,i,s,a){const u=Ql.get(n);if(!u){no++;return}const o=r=>{r&&r.trigger()};if(su(),e==="clear")u.forEach(o);else{const r=tt(n),c=r&&iu(t);if(r&&t==="length"){const p=Number(i);u.forEach((l,f)=>{(f==="length"||f===io||!gi(f)&&f>=p)&&o(l)})}else switch((t!==void 0||u.has(void 0))&&o(u.get(t)),c&&o(u.get(io)),e){case"add":r?c&&o(u.get("length")):(o(u.get(ws)),ns(n)&&o(u.get(ec)));break;case"delete":r||(o(u.get(ws)),ns(n)&&o(u.get(ec)));break;case"set":ns(n)&&o(u.get(ws));break}}ru()}function Fs(n){const e=yt(n);return e===n||(fn(e,"iterate",io),Hn(n))?e:yi(n)?is(n)?e.map(t=>os(Wn(t))):e.map(os):e.map(Wn)}function Ba(n){return fn(n=yt(n),"iterate",io),n}function li(n,e){return yi(n)?os(is(n)?Wn(e):e):Wn(e)}const gm={__proto__:null,[Symbol.iterator](){return al(this,Symbol.iterator,n=>li(this,n))},concat(...n){return Fs(this).concat(...n.map(e=>tt(e)?Fs(e):e))},entries(){return al(this,"entries",n=>(n[1]=li(this,n[1]),n))},every(n,e){return Ei(this,"every",n,e,void 0,arguments)},filter(n,e){return Ei(this,"filter",n,e,t=>t.map(i=>li(this,i)),arguments)},find(n,e){return Ei(this,"find",n,e,t=>li(this,t),arguments)},findIndex(n,e){return Ei(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Ei(this,"findLast",n,e,t=>li(this,t),arguments)},findLastIndex(n,e){return Ei(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Ei(this,"forEach",n,e,void 0,arguments)},includes(...n){return ll(this,"includes",n)},indexOf(...n){return ll(this,"indexOf",n)},join(n){return Fs(this).join(n)},lastIndexOf(...n){return ll(this,"lastIndexOf",n)},map(n,e){return Ei(this,"map",n,e,void 0,arguments)},pop(){return Mr(this,"pop")},push(...n){return Mr(this,"push",n)},reduce(n,...e){return Ju(this,"reduce",n,e)},reduceRight(n,...e){return Ju(this,"reduceRight",n,e)},shift(){return Mr(this,"shift")},some(n,e){return Ei(this,"some",n,e,void 0,arguments)},splice(...n){return Mr(this,"splice",n)},toReversed(){return Fs(this).toReversed()},toSorted(n){return Fs(this).toSorted(n)},toSpliced(...n){return Fs(this).toSpliced(...n)},unshift(...n){return Mr(this,"unshift",n)},values(){return al(this,"values",n=>li(this,n))}};function al(n,e,t){const i=Ba(n),s=i[e],a=s.call(i);if(i!==n&&!Hn(n)){if(a[Symbol.toStringTag]==="Array Iterator"){const u=Object.create(Object.getPrototypeOf(a));return u.next=()=>Ku(a.next(),t),s!==Zf[e]&&Object.defineProperties(u,{return:{get(){const o=a.return;return typeof o=="function"?o.bind(a):o}},throw:{get(){const o=a.throw;return typeof o=="function"?o.bind(a):o}}}),u}a._next=a.next,a.next=()=>Ku(a._next(),t)}return a}function Ku(n,e){return n.done||(n.value=e(n.value)),n}const Zf=Array.prototype;function Ei(n,e,t,i,s,a){const u=Ba(n),o=u!==n&&!Hn(n),r=u[e];if(r!==Zf[e]){const l=r.apply(n,a);return o?Wn(l):l}let c=t;u!==n&&(o?c=function(l,f){return t.call(this,li(n,l),f,n)}:t.length>2&&(c=function(l,f){return t.call(this,l,f,n)}));const p=r.call(u,c,i);return o&&s?s(p):p}function Ju(n,e,t,i){const s=Ba(n),a=s!==n&&!Hn(n);let u=t,o=!1;s!==n&&(a?(o=i.length===0,u=function(c,p,l){return o&&(o=!1,c=li(n,c)),t.call(this,c,li(n,p),l,n)}):t.length>3&&(u=function(c,p,l){return t.call(this,c,p,l,n)}));const r=s[e](u,...i);return o?li(n,r):r}function ll(n,e,t){const i=yt(n);fn(i,"iterate",io);const s=i[e](...t);return(s===-1||s===!1)&&hu(t[0])?(t[0]=yt(t[0]),i[e](...t)):s}function Mr(n,e,t=[]){vi(),su();const i=yt(n)[e].apply(n,t);return ru(),_i(),i}const vm=tu("__proto__,__v_isRef,__isVue"),Qf=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(gi));function _m(n){gi(n)||(n=String(n));const e=yt(this);return fn(e,"has",n),e.hasOwnProperty(n)}class ed{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,a=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return a;if(t==="__v_raw")return i===(s?a?Cm:sd:a?id:nd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const u=tt(e);if(!s){let r;if(u&&(r=gm[t]))return r;if(t==="hasOwnProperty")return _m}const o=Reflect.get(e,t,mn(e)?e:i);if((gi(t)?Qf.has(t):vm(t))||(s||fn(e,"get",t),a))return o;if(mn(o)){const r=u&&iu(t)?o:o.value;return s&&St(r)?nc(r):r}return St(o)?s?nc(o):cu(o):o}}class td extends ed{constructor(e=!1){super(!1,e)}set(e,t,i,s){let a=e[t];const u=tt(e)&&iu(t);if(!this._isShallow){const c=yi(a);if(!Hn(i)&&!yi(i)&&(a=yt(a),i=yt(i)),!u&&mn(a)&&!mn(i))return c||(a.value=i),!0}const o=u?Number(t)<e.length:mt(e,t),r=Reflect.set(e,t,i,mn(e)?e:s);return e===yt(s)&&r&&(o?fi(i,a)&&Oi(e,"set",t,i):Oi(e,"add",t,i)),r}deleteProperty(e,t){const i=mt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Oi(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!gi(t)||!Qf.has(t))&&fn(e,"has",t),i}ownKeys(e){return fn(e,"iterate",tt(e)?"length":ws),Reflect.ownKeys(e)}}class ym extends ed{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const xm=new td,bm=new ym,Mm=new td(!0);const tc=n=>n,_o=n=>Reflect.getPrototypeOf(n);function Sm(n,e,t){return function(...i){const s=this.__v_raw,a=yt(s),u=ns(a),o=n==="entries"||n===Symbol.iterator&&u,r=n==="keys"&&u,c=s[n](...i),p=t?tc:e?os:Wn;return!e&&fn(a,"iterate",r?ec:ws),qt(Object.create(c),{next(){const{value:l,done:f}=c.next();return f?{value:l,done:f}:{value:o?[p(l[0]),p(l[1])]:p(l),done:f}}})}}function yo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function wm(n,e){const t={get(s){const a=this.__v_raw,u=yt(a),o=yt(s);n||(fi(s,o)&&fn(u,"get",s),fn(u,"get",o));const{has:r}=_o(u),c=e?tc:n?os:Wn;if(r.call(u,s))return c(a.get(s));if(r.call(u,o))return c(a.get(o));a!==u&&a.get(s)},get size(){const s=this.__v_raw;return!n&&fn(yt(s),"iterate",ws),s.size},has(s){const a=this.__v_raw,u=yt(a),o=yt(s);return n||(fi(s,o)&&fn(u,"has",s),fn(u,"has",o)),s===o?a.has(s):a.has(s)||a.has(o)},forEach(s,a){const u=this,o=u.__v_raw,r=yt(o),c=e?tc:n?os:Wn;return!n&&fn(r,"iterate",ws),o.forEach((p,l)=>s.call(a,c(p),c(l),u))}};return qt(t,n?{add:yo("add"),set:yo("set"),delete:yo("delete"),clear:yo("clear")}:{add(s){const a=yt(this),u=_o(a),o=yt(s),r=!e&&!Hn(s)&&!yi(s)?o:s;return u.has.call(a,r)||fi(s,r)&&u.has.call(a,s)||fi(o,r)&&u.has.call(a,o)||(a.add(r),Oi(a,"add",r,r)),this},set(s,a){!e&&!Hn(a)&&!yi(a)&&(a=yt(a));const u=yt(this),{has:o,get:r}=_o(u);let c=o.call(u,s);c||(s=yt(s),c=o.call(u,s));const p=r.call(u,s);return u.set(s,a),c?fi(a,p)&&Oi(u,"set",s,a):Oi(u,"add",s,a),this},delete(s){const a=yt(this),{has:u,get:o}=_o(a);let r=u.call(a,s);r||(s=yt(s),r=u.call(a,s)),o&&o.call(a,s);const c=a.delete(s);return r&&Oi(a,"delete",s,void 0),c},clear(){const s=yt(this),a=s.size!==0,u=s.clear();return a&&Oi(s,"clear",void 0,void 0),u}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=Sm(s,n,e)}),t}function lu(n,e){const t=wm(n,e);return(i,s,a)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?e:s==="__v_raw"?i:Reflect.get(mt(t,s)&&s in i?t:i,s,a)}const Em={get:lu(!1,!1)},Tm={get:lu(!1,!0)},Am={get:lu(!0,!1)};const nd=new WeakMap,id=new WeakMap,sd=new WeakMap,Cm=new WeakMap;function Pm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function cu(n){return yi(n)?n:uu(n,!1,xm,Em,nd)}function Rm(n){return uu(n,!1,Mm,Tm,id)}function nc(n){return uu(n,!0,bm,Am,sd)}function uu(n,e,t,i,s){if(!St(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const a=s.get(n);if(a)return a;const u=Pm(em(n));if(u===0)return n;const o=new Proxy(n,u===2?i:t);return s.set(n,o),o}function is(n){return yi(n)?is(n.__v_raw):!!(n&&n.__v_isReactive)}function yi(n){return!!(n&&n.__v_isReadonly)}function Hn(n){return!!(n&&n.__v_isShallow)}function hu(n){return n?!!n.__v_raw:!1}function yt(n){const e=n&&n.__v_raw;return e?yt(e):n}function Dm(n){return!mt(n,"__v_skip")&&Object.isExtensible(n)&&kf(n,"__v_skip",!0),n}const Wn=n=>St(n)?cu(n):n,os=n=>St(n)?nc(n):n;function mn(n){return n?n.__v_isRef===!0:!1}function un(n){return rd(n,!1)}function Im(n){return rd(n,!0)}function rd(n,e){return mn(n)?n:new Lm(n,e)}class Lm{constructor(e,t){this.dep=new au,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:yt(e),this._value=t?e:Wn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Hn(e)||yi(e);e=i?e:yt(e),fi(e,t)&&(this._rawValue=e,this._value=i?e:Wn(e),this.dep.trigger())}}function Qt(n){return mn(n)?n.value:n}const Nm={get:(n,e,t)=>e==="__v_raw"?n:Qt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return mn(s)&&!mn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function od(n){return is(n)?n:new Proxy(n,Nm)}class Um{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new au(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=no-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Pt!==this)return Xf(this,!0),!0}get value(){const e=this.dep.track();return qf(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Om(n,e,t=!1){let i,s;return ot(n)?i=n:(i=n.get,s=n.set),new Um(i,s,t)}const xo={},ha=new WeakMap;let _s;function Fm(n,e=!1,t=_s){if(t){let i=ha.get(t);i||ha.set(t,i=[]),i.push(n)}}function Bm(n,e,t=Et){const{immediate:i,deep:s,once:a,scheduler:u,augmentJob:o,call:r}=t,c=x=>s?x:Hn(x)||s===!1||s===0?Fi(x,1):Fi(x);let p,l,f,h,d=!1,v=!1;if(mn(n)?(l=()=>n.value,d=Hn(n)):is(n)?(l=()=>c(n),d=!0):tt(n)?(v=!0,d=n.some(x=>is(x)||Hn(x)),l=()=>n.map(x=>{if(mn(x))return x.value;if(is(x))return c(x);if(ot(x))return r?r(x,2):x()})):ot(n)?e?l=r?()=>r(n,2):n:l=()=>{if(f){vi();try{f()}finally{_i()}}const x=_s;_s=p;try{return r?r(n,3,[h]):n(h)}finally{_s=x}}:l=mi,e&&s){const x=l,w=s===!0?1/0:s;l=()=>Fi(x(),w)}const m=dm(),g=()=>{p.stop(),m&&m.active&&nu(m.effects,p)};if(a&&e){const x=e;e=(...w)=>{try{return x(...w)}finally{g()}}}let y=v?new Array(n.length).fill(xo):xo;const _=x=>{if(!(!(p.flags&1)||!p.dirty&&!x))if(e){const w=p.run();if(x||s||d||(v?w.some((S,E)=>fi(S,y[E])):fi(w,y))){const S=_s;vi();try{f&&f(),_s=p;const E=[w,y===xo?void 0:v&&y[0]===xo?[]:y,h];y=w,r?r(e,3,E):e(...E)}finally{_s=S,_i()}}}else p.run()};return o&&o(_),p=new Wf(l),p.scheduler=u?()=>u(_,!1):_,h=x=>Fm(x,!1,p),f=p.onStop=()=>{const x=ha.get(p);if(x){if(r)r(x,4);else for(const w of x)w();ha.delete(p)}},e?i?_(!0):y=p.run():u?u(_.bind(null,!0),!0):p.run(),g.pause=p.pause.bind(p),g.resume=p.resume.bind(p),g.stop=g,g}function Fi(n,e=1/0,t){if(e<=0||!St(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,mn(n))Fi(n.value,e,t);else if(tt(n))for(let i=0;i<n.length;i++)Fi(n[i],e,t);else if(ua(n)||ns(n))n.forEach(i=>{Fi(i,e,t)});else if(Bf(n)){for(const i in n)Fi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Fi(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function po(n,e,t,i){try{return i?n(...i):n()}catch(s){za(s,e,t)}}function si(n,e,t,i){if(ot(n)){const s=po(n,e,t,i);return s&&Of(s)&&s.catch(a=>{za(a,e,t,void 0,!0)}),s}if(tt(n)){const s=[];for(let a=0;a<n.length;a++)s.push(si(n[a],e,t,i));return s}}function za(n,e,t,i=!0,s=!1){const a=e?e.vnode:null,{errorHandler:u,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||Et;if(e){let r=e.parent;const c=e.proxy,p=`https://vuejs.org/error-reference/#runtime-${t}`;for(;r;){const l=r.ec;if(l&&!r.isUnmounted&&(!s||r.scope.active)){for(let f=0;f<l.length;f++)if(l[f](n,c,p)===!1)return}r=r.parent}if(u){vi(),po(u,null,10,[n,c,p]),_i();return}}zm(n,t,a,i,o)}function zm(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const bn=[];let Kn=-1;const ci=[];let Zi=null,er=0;const ad=Promise.resolve();let fa=null;function ld(n){const e=fa||ad;return n?e.then(this?n.bind(this):n):e}function km(n){let e=Kn+1,t=bn.length;for(;e<t;){const i=e+t>>>1,s=bn[i],a=so(s);a<n||a===n&&s.flags&2?e=i+1:t=i}return e}function fu(n){if(!(n.flags&1)){const e=so(n),t=bn[bn.length-1];!t||!(n.flags&2)&&e>=so(t)?bn.push(n):bn.splice(km(e),0,n),n.flags|=1,cd()}}function cd(){fa||(fa=ad.then(fd))}function Vm(n){if(!tt(n))Zi&&n.id===-1?Zi.splice(er+1,0,n):n.flags&1||(ci.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)ci.push(n[e]);cd()}function ud(n,e,t,i=Kn+1){for(;i<bn.length;i++){const s=bn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||e!==void 0&&!(s.id>=e))continue;bn.splice(i,1),i=n?i-1:Kn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function hd(n,e,t=0){if(ci.length){let i=ci,s=0;if(e){i=[];for(let u=0;u<ci.length;u++){const o=ci[u];(o.i!==void 0?!o.i||o.i.uid<t:e.has(o))?ci[s++]=o:i.push(o)}}const a=[...new Set(i)].sort((u,o)=>so(u)-so(o));if(ci.length=s,Zi){for(let u=0;u<a.length;u++)Zi.push(a[u]);return}for(Zi=a,er=0;er<Zi.length;er++){const u=Zi[er];u.flags&4&&(u.flags&=-2),u.flags&8||u(),u.flags&=-2}Zi=null,er=0}}let cl=!1;function Hm(n,e){if(cl){n();return}const t=e===void 0?void 0:new Set(ci);n(),cl=!0;try{ud(void 0,e),hd(void 0,t,e)}finally{cl=!1}}const so=n=>n.id==null?n.flags&2?-1:1/0:n.id;function fd(n){try{for(Kn=0;Kn<bn.length;Kn++){const e=bn[Kn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),po(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Kn<bn.length;Kn++){const e=bn[Kn];e&&(e.flags&=-2)}Kn=-1,bn.length=0,hd(),fa=null,(bn.length||ci.length)&&fd()}}let kn=null,dd=null;function da(n){const e=kn;return kn=n,dd=n&&n.type.__scopeId||null,e}function Gm(n,e=kn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&lh(-1);const a=da(e),u=Es.length;let o;try{o=n(...s)}finally{for(let r=Es.length;r>u;r--)Bd();da(a),i._d&&lh(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Wm(n,e){if(kn===null)return n;const t=Ga(kn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[a,u,o,r=Et]=e[s];a&&(ot(a)&&(a={mounted:a,updated:a}),a.deep&&Fi(u),i.push({dir:a,instance:t,value:u,oldValue:void 0,arg:o,modifiers:r}))}return n}function cs(n,e,t,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const o=e&&e._mount;o&&(o._latest=n,n._mount=o)}else if(i==="mounted"){const o=n._latest;n._mount=n._latest=void 0,o&&(s=o,o._mount=void 0)}const a=s.dirs,u=e&&e.dirs;for(let o=0;o<a.length;o++){let r=a[o];u?r.oldValue=u[o].value:i==="mounted"&&r.oldValue!==void 0&&(r=qt({},r,{oldValue:void 0}));let c=r.dir[i];c&&(vi(),si(c,t,8,[n.el,r,s,e]),_i())}}function jm(n,e){if(Mn){let t=Mn.provides;const i=Mn.parent&&Mn.parent.provides;i===t&&(t=Mn.provides=Object.create(i)),t[n]=e}}function Qo(n,e,t=!1){const i=Wg();if(i||ir){let s=ir?ir._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&ot(e)?e.call(i&&i.proxy):e}}const Xm=Symbol.for("v-scx"),$m=()=>Qo(Xm);function ul(n,e,t){return pd(n,e,t)}function pd(n,e,t=Et){const{immediate:i,deep:s,flush:a,once:u}=t,o=qt({},t),r=e&&i||!e&&a!=="post";let c;if(lo){if(a==="sync"){const h=$m();c=h.__watcherHandles||(h.__watcherHandles=[])}else if(!r){const h=()=>{};return h.stop=mi,h.resume=mi,h.pause=mi,h}}const p=Mn;o.call=(h,d,v)=>si(h,p,d,v);let l=!1;a==="post"?o.scheduler=h=>{h.i=p,yn(h,p&&p.suspense)}:a!=="sync"&&(l=!0,o.scheduler=(h,d)=>{d?h():fu(h)}),o.augmentJob=h=>{e&&(h.flags|=4),l&&(h.flags|=2,p&&(h.id=p.uid,h.i=p))};const f=Bm(n,e,o);return lo&&(c?c.push(f):r&&f()),f}function Ym(n,e,t){const i=this.proxy,s=Ft(n)?n.includes(".")?md(i,n):()=>i[n]:n.bind(i,i);let a;ot(e)?a=e:(a=e.handler,t=e);const u=mo(this),o=pd(s,a.bind(i),t);return u(),o}function md(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const qm=Symbol("_vte"),ka=n=>n.__isTeleport,hl=Symbol("_leaveCb");function Km(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==ri){e=t;break}}return e}function gd(n){if(!du(n))return ka(n.type)&&n.children?Km(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&ot(t.default))return t.default()}}function jr(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;jr(ka(t.type)&&gd(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&jr(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===tn&&tt(n.children)){const t=Ed(n.children,!1);t&&jr(t,e)}}function ic(n){if(n.component)return ic(n.component.subTree);if(n.type===tn){const e=tt(n.children)&&Ed(n.children,!1);return e?ic(e):void 0}if(n.type!==ri)return n}function vd(n,e){return ot(n)?qt({name:n.name},e,{setup:n}):n}function _d(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Zu(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const pa=new WeakMap;function Xr(n,e,t,i,s=!1){if(tt(n)){n.forEach((v,m)=>Xr(v,e&&(tt(e)?e[m]:e),t,i,s));return}if($r(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Xr(n,e,t,i.component.subTree);return}const a=i.shapeFlag&4?Ga(i.component):i.el,u=s?null:a,{i:o,r}=n,c=e&&e.r,p=o.refs===Et?o.refs={}:o.refs,l=o.setupState,f=yt(l),h=l===Et?Uf:v=>Zu(p,v)?!1:mt(f,v),d=(v,m)=>!(m&&Zu(p,m));if(c!=null&&c!==r){if(Qu(e),Ft(c))p[c]=null,h(c)&&(l[c]=null);else if(mn(c)){const v=e;d(c,v.k)&&(c.value=null),v.k&&(p[v.k]=null)}}if(ot(r))po(r,o,12,[u,p]);else{const v=Ft(r),m=mn(r);if(v||m){const g=()=>{if(n.f){const y=v?h(r)?l[r]:p[r]:d()||!n.k?r.value:p[n.k];if(s)tt(y)&&nu(y,a);else if(tt(y))y.includes(a)||y.push(a);else if(v)p[r]=[a],h(r)&&(l[r]=p[r]);else{const _=[a];d(r,n.k)&&(r.value=_),n.k&&(p[n.k]=_)}}else v?(p[r]=u,h(r)&&(l[r]=u)):m&&(d(r,n.k)&&(r.value=u),n.k&&(p[n.k]=u))};if(u){const y=()=>{g(),pa.delete(n)};y.id=-1,pa.set(n,y),yn(y,t)}else Qu(n),g()}}}function Qu(n){const e=pa.get(n);e&&(e.flags|=8,pa.delete(n))}Ua().requestIdleCallback;Ua().cancelIdleCallback;const $r=n=>!!n.type.__asyncLoader,du=n=>n.type.__isKeepAlive;function Jm(n,e){yd(n,"a",e)}function Zm(n,e){yd(n,"da",e)}function yd(n,e,t=Mn){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(ro(e,i,t),t){let s=t.parent;for(;s&&s.parent;)du(s.parent.vnode)&&Qm(i,e,t,s),s=s.parent}}function Qm(n,e,t,i){const s=ro(e,n,i,!0),a=ro("um",()=>nu(i[e],s),t);a.flags=16}function ro(n,e,t=Mn,i=!1){if(t){const s=t[n]||(t[n]=[]),a=e.__weh||(e.__weh=(...u)=>{vi();const o=mo(t),r=si(e,t,n,u);return o(),_i(),r});return i?s.unshift(a):s.push(a),a}}const Gi=n=>(e,t=Mn)=>{(!lo||n==="sp")&&ro(n,(...i)=>e(...i),t)},eg=Gi("bm"),xd=Gi("m"),tg=Gi("bu"),ng=Gi("u"),pu=Gi("bum"),ig=Gi("um"),sg=Gi("sp"),rg=Gi("rtg"),og=Gi("rtc");function ag(n,e=Mn){ro("ec",n,e)}const lg=Symbol.for("v-ndc");function bo(n,e,t,i){let s;const a=t,u=tt(n);if(u||Ft(n)){const o=u&&is(n);let r=!1,c=!1;o&&(r=!Hn(n),c=yi(n),n=Ba(n)),s=new Array(n.length);for(let p=0,l=n.length;p<l;p++)s[p]=e(r?c?os(Wn(n[p])):Wn(n[p]):n[p],p,void 0,a)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let o=0;o<n;o++)s[o]=e(o+1,o,void 0,a)}else if(St(n))if(n[Symbol.iterator])s=Array.from(n,(o,r)=>e(o,r,void 0,a));else{const o=Object.keys(n);s=new Array(o.length);for(let r=0,c=o.length;r<c;r++){const p=o[r];s[r]=e(n[p],p,r,a)}}else s=[];return s}const sc=n=>n?Hd(n)?Ga(n):sc(n.parent):null,Yr=qt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>sc(n.parent),$root:n=>sc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Md(n),$forceUpdate:n=>n.f||(n.f=()=>{fu(n.update)}),$nextTick:n=>n.n||(n.n=ld.bind(n.proxy)),$watch:n=>Ym.bind(n)}),fl=(n,e)=>n!==Et&&!n.__isScriptSetup&&mt(n,e),cg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:a,accessCache:u,type:o,appContext:r}=n;if(e[0]!=="$"){const f=u[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return a[e]}else{if(fl(i,e))return u[e]=1,i[e];if(s!==Et&&mt(s,e))return u[e]=2,s[e];if(mt(a,e))return u[e]=3,a[e];if(t!==Et&&mt(t,e))return u[e]=4,t[e];rc&&(u[e]=0)}}const c=Yr[e];let p,l;if(c)return e==="$attrs"&&fn(n.attrs,"get",""),c(n);if((p=o.__cssModules)&&(p=p[e]))return p;if(t!==Et&&mt(t,e))return u[e]=4,t[e];if(l=r.config.globalProperties,mt(l,e))return l[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:a}=n;return fl(s,e)?(s[e]=t,!0):i!==Et&&mt(i,e)?(i[e]=t,!0):mt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(a[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:a,type:u}},o){let r;return!!(t[o]||n!==Et&&o[0]!=="$"&&mt(n,o)||fl(e,o)||mt(a,o)||mt(i,o)||mt(Yr,o)||mt(s.config.globalProperties,o)||(r=u.__cssModules)&&r[o])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:mt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function eh(n){return tt(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let rc=!0;function ug(n){const e=Md(n),t=n.proxy,i=n.ctx;rc=!1,e.beforeCreate&&th(e.beforeCreate,n,"bc");const{data:s,computed:a,methods:u,watch:o,provide:r,inject:c,created:p,beforeMount:l,mounted:f,beforeUpdate:h,updated:d,activated:v,deactivated:m,beforeDestroy:g,beforeUnmount:y,destroyed:_,unmounted:x,render:w,renderTracked:S,renderTriggered:E,errorCaptured:D,serverPrefetch:C,expose:b,inheritAttrs:M,components:P,directives:U,filters:O}=e;if(c&&hg(c,i,null),u)for(const F in u){const z=u[F];ot(z)&&(i[F]=z.bind(t))}if(s){const F=s.call(t,t);St(F)&&(n.data=cu(F))}if(rc=!0,a)for(const F in a){const z=a[F],W=ot(z)?z.bind(t,t):ot(z.get)?z.get.bind(t,t):mi,re=!ot(z)&&ot(z.set)?z.set.bind(t):mi,ae=Gt({get:W,set:re});Object.defineProperty(i,F,{enumerable:!0,configurable:!0,get:()=>ae.value,set:te=>ae.value=te})}if(o)for(const F in o)bd(o[F],i,t,F);if(r){const F=ot(r)?r.call(t):r;Reflect.ownKeys(F).forEach(z=>{jm(z,F[z])})}p&&th(p,n,"c");function R(F,z){tt(z)?z.forEach(W=>F(W.bind(t))):z&&F(z.bind(t))}if(R(eg,l),R(xd,f),R(tg,h),R(ng,d),R(Jm,v),R(Zm,m),R(ag,D),R(og,S),R(rg,E),R(pu,y),R(ig,x),R(sg,C),tt(b))if(b.length){const F=n.exposed||(n.exposed={});b.forEach(z=>{Object.defineProperty(F,z,{get:()=>t[z],set:W=>t[z]=W,enumerable:!0})})}else n.exposed||(n.exposed={});w&&n.render===mi&&(n.render=w),M!=null&&(n.inheritAttrs=M),P&&(n.components=P),U&&(n.directives=U),C&&_d(n)}function hg(n,e,t=mi){tt(n)&&(n=oc(n));for(const i in n){const s=n[i];let a;St(s)?"default"in s?a=Qo(s.from||i,s.default,!0):a=Qo(s.from||i):a=Qo(s),mn(a)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>a.value,set:u=>a.value=u}):e[i]=a}}function th(n,e,t){si(tt(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function bd(n,e,t,i){let s=i.includes(".")?md(t,i):()=>t[i];if(Ft(n)){const a=e[n];ot(a)&&ul(s,a)}else if(ot(n))ul(s,n.bind(t));else if(St(n))if(tt(n))n.forEach(a=>bd(a,e,t,i));else{const a=ot(n.handler)?n.handler.bind(t):e[n.handler];ot(a)&&ul(s,a,n)}}function Md(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:a,config:{optionMergeStrategies:u}}=n.appContext,o=a.get(e);let r;return o?r=o:!s.length&&!t&&!i?r=e:(r={},s.length&&s.forEach(c=>ma(r,c,u,!0)),ma(r,e,u)),St(e)&&a.set(e,r),r}function ma(n,e,t,i=!1){const{mixins:s,extends:a}=e;a&&ma(n,a,t,!0),s&&s.forEach(u=>ma(n,u,t,!0));for(const u in e)if(!(i&&u==="expose")){const o=fg[u]||t&&t[u];n[u]=o?o(n[u],e[u]):e[u]}return n}const fg={data:nh,props:ih,emits:ih,methods:Br,computed:Br,beforeCreate:vn,created:vn,beforeMount:vn,mounted:vn,beforeUpdate:vn,updated:vn,beforeDestroy:vn,beforeUnmount:vn,destroyed:vn,unmounted:vn,activated:vn,deactivated:vn,errorCaptured:vn,serverPrefetch:vn,components:Br,directives:Br,watch:pg,provide:nh,inject:dg};function nh(n,e){return e?n?function(){return qt(ot(n)?n.call(this,this):n,ot(e)?e.call(this,this):e)}:e:n}function dg(n,e){return Br(oc(n),oc(e))}function oc(n){if(tt(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function vn(n,e){return n?[...new Set([].concat(n,e))]:e}function Br(n,e){return n?qt(Object.create(null),n,e):e}function ih(n,e){return n?tt(n)&&tt(e)?[...new Set([...n,...e])]:qt(Object.create(null),eh(n),eh(e??{})):e}function pg(n,e){if(!n)return e;if(!e)return n;const t=qt(Object.create(null),n);for(const i in e)t[i]=vn(n[i],e[i]);return t}function Sd(){return{app:null,config:{isNativeTag:Uf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let mg=0;function gg(n,e){return function(i,s=null){ot(i)||(i=qt({},i)),s!=null&&!St(s)&&(s=null);const a=Sd(),u=new WeakSet,o=[];let r=!1;const c=a.app={_uid:mg++,_component:i,_props:s,_container:null,_context:a,_instance:null,version:Kg,get config(){return a.config},set config(p){},use(p,...l){return u.has(p)||(p&&ot(p.install)?(u.add(p),p.install(c,...l)):ot(p)&&(u.add(p),p(c,...l))),c},mixin(p){return a.mixins.includes(p)||a.mixins.push(p),c},component(p,l){return l?(a.components[p]=l,c):a.components[p]},directive(p,l){return l?(a.directives[p]=l,c):a.directives[p]},mount(p,l,f){if(!r){const h=c._ceVNode||ii(i,s);return h.appContext=a,f===!0?f="svg":f===!1&&(f=void 0),n(h,p,f),r=!0,c._container=p,p.__vue_app__=c,Ga(h.component)}},onUnmount(p){o.push(p)},unmount(){r&&(si(o,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(p,l){return a.provides[p]=l,c},runWithContext(p){const l=ir;ir=c;try{return p()}finally{ir=l}}};return c}}let ir=null;const vg=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${ti(e)}Modifiers`]||n[`${Ds(e)}Modifiers`];function _g(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||Et;let s=t;const a=e.startsWith("update:"),u=a&&vg(i,e.slice(7));u&&(u.trim&&(s=t.map(p=>Ft(p)?p.trim():p)),u.number&&(s=s.map(im)));let o,r=i[o=il(e)]||i[o=il(ti(e))];!r&&a&&(r=i[o=il(Ds(e))]),r&&si(r,n,6,s);const c=i[o+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[o])return;n.emitted[o]=!0,si(c,n,6,s)}}const yg=new WeakMap;function wd(n,e,t=!1){const i=t?yg:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const a=n.emits;let u={},o=!1;if(!ot(n)){const r=c=>{const p=wd(c,e,!0);p&&(o=!0,qt(u,p))};!t&&e.mixins.length&&e.mixins.forEach(r),n.extends&&r(n.extends),n.mixins&&n.mixins.forEach(r)}return!a&&!o?(St(n)&&i.set(n,null),null):(tt(a)?a.forEach(r=>u[r]=null):qt(u,a),St(n)&&i.set(n,u),u)}function Va(n,e){return!n||!Ia(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),mt(n,e[0].toLowerCase()+e.slice(1))||mt(n,Ds(e))||mt(n,e))}function sh(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[a],slots:u,attrs:o,emit:r,render:c,renderCache:p,props:l,data:f,setupState:h,ctx:d,inheritAttrs:v}=n,m=da(n);let g,y;try{if(t.shapeFlag&4){const x=s||i,w=x;g=ui(c.call(w,x,p,l,h,f,d)),y=o}else{const x=e;g=ui(x.length>1?x(l,{attrs:o,slots:u,emit:r}):x(l,null)),y=e.props?o:xg(o)}}catch(x){Es.length=0,za(x,n,1),g=ii(ri)}let _=g;if(y&&v!==!1){const x=Object.keys(y),{shapeFlag:w}=_;x.length&&w&7&&(a&&x.some(La)&&(y=bg(y,a)),_=ar(_,y,!1,!0))}if(t.dirs&&(_=ar(_,null,!1,!0),_.dirs=_.dirs?_.dirs.concat(t.dirs):t.dirs),t.transition){const x=ka(_.type)&&gd(_)||_;jr(x,t.transition)}return g=_,da(m),g}function Ed(n,e=!0){let t;for(let i=0;i<n.length;i++){const s=n[i];if(vu(s)){if(s.type!==ri||s.children==="v-if"){if(t)return;t=s}}else return}return t}const xg=n=>{let e;for(const t in n)(t==="class"||t==="style"||Ia(t))&&((e||(e={}))[t]=n[t]);return e},bg=(n,e)=>{const t={};for(const i in n)(!La(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Mg(n,e,t){const{props:i,children:s,component:a}=n,{props:u,children:o,patchFlag:r}=e,c=a.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&r>=0){if(r&1024)return!0;if(r&16)return i?rh(i,u,c):!!u;if(r&8){const p=e.dynamicProps;for(let l=0;l<p.length;l++){const f=p[l];if(Td(u,i,f)&&!Va(c,f))return!0}}}else return(s||o)&&(!o||!o.$stable)?!0:i===u?!1:i?u?rh(i,u,c):!0:!!u;return!1}function rh(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const a=i[s];if(!mt(n,a)||Td(e,n,a)&&!Va(t,a))return!0}return!1}function Td(n,e,t){const i=n[t],s=e[t];return t==="style"&&St(i)&&St(s)?!Fa(i,s):i!==s}function Sg({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Ad={},Cd=()=>Object.create(Ad),Pd=n=>Object.getPrototypeOf(n)===Ad;function wg(n,e,t,i=!1){const s={},a=Cd();n.propsDefaults=Object.create(null),Rd(n,e,s,a);for(const u in n.propsOptions[0])u in s||(s[u]=void 0);t?n.props=i?s:Rm(s):n.type.props?n.props=s:n.props=a,n.attrs=a}function Eg(n,e,t,i){const{props:s,attrs:a,vnode:{patchFlag:u}}=n,o=yt(s),[r]=n.propsOptions;let c=!1;if((i||u>0)&&!(u&16)){if(u&8){const p=n.vnode.dynamicProps;for(let l=0;l<p.length;l++){let f=p[l];if(Va(n.emitsOptions,f))continue;const h=e[f];if(r)if(mt(a,f))h!==a[f]&&(a[f]=h,c=!0);else{const d=ti(f);s[d]=ac(r,o,d,h,n,!1)}else h!==a[f]&&(a[f]=h,c=!0)}}}else{Rd(n,e,s,a)&&(c=!0);let p;for(const l in o)(!e||!mt(e,l)&&((p=Ds(l))===l||!mt(e,p)))&&(r?t&&(t[l]!==void 0||t[p]!==void 0)&&(s[l]=ac(r,o,l,void 0,n,!0)):delete s[l]);if(a!==o)for(const l in a)(!e||!mt(e,l))&&(delete a[l],c=!0)}c&&Oi(n.attrs,"set","")}function Rd(n,e,t,i){const[s,a]=n.propsOptions;let u=!1,o;if(e)for(let r in e){if(Hr(r))continue;const c=e[r];let p;s&&mt(s,p=ti(r))?!a||!a.includes(p)?t[p]=c:(o||(o={}))[p]=c:Va(n.emitsOptions,r)||(!(r in i)||c!==i[r])&&(i[r]=c,u=!0)}if(a){const r=yt(t),c=o||Et;for(let p=0;p<a.length;p++){const l=a[p];t[l]=ac(s,r,l,c[l],n,!mt(c,l))}}return u}function ac(n,e,t,i,s,a){const u=n[t];if(u!=null){const o=mt(u,"default");if(o&&i===void 0){const r=u.default;if(u.type!==Function&&!u.skipFactory&&ot(r)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const p=mo(s);i=c[t]=r.call(null,e),p()}}else i=r;s.ce&&s.ce._setProp(t,i)}u[0]&&(a&&!o?i=!1:u[1]&&(i===""||i===Ds(t))&&(i=!0))}return i}const Tg=new WeakMap;function Dd(n,e,t=!1){const i=t?Tg:e.propsCache,s=i.get(n);if(s)return s;const a=n.props,u={},o=[];let r=!1;if(!ot(n)){const p=l=>{r=!0;const[f,h]=Dd(l,e,!0);qt(u,f),h&&o.push(...h)};!t&&e.mixins.length&&e.mixins.forEach(p),n.extends&&p(n.extends),n.mixins&&n.mixins.forEach(p)}if(!a&&!r)return St(n)&&i.set(n,Ms),Ms;if(tt(a))for(let p=0;p<a.length;p++){const l=ti(a[p]);oh(l)&&(u[l]=Et)}else if(a)for(const p in a){const l=ti(p);if(oh(l)){const f=a[p],h=u[l]=tt(f)||ot(f)?{type:f}:qt({},f),d=h.type;let v=!1,m=!0;if(tt(d))for(let g=0;g<d.length;++g){const y=d[g],_=ot(y)&&y.name;if(_==="Boolean"){v=!0;break}else _==="String"&&(m=!1)}else v=ot(d)&&d.name==="Boolean";h[0]=v,h[1]=m,(v||mt(h,"default"))&&o.push(l)}}const c=[u,o];return St(n)&&i.set(n,c),c}function oh(n){return n[0]!=="$"&&!Hr(n)}const mu=n=>n==="_"||n==="_ctx"||n==="$stable",gu=n=>tt(n)?n.map(ui):[ui(n)],Ag=(n,e,t)=>{if(e._n)return e;const i=Gm((...s)=>gu(e(...s)),t);return i._c=!1,i},Id=(n,e,t)=>{const i=n._ctx;for(const s in n){if(mu(s))continue;const a=n[s];if(ot(a))e[s]=Ag(s,a,i);else if(a!=null){const u=gu(a);e[s]=()=>u}}},Ld=(n,e)=>{const t=gu(e);n.slots.default=()=>t},Nd=(n,e,t)=>{for(const i in e)(t||!mu(i))&&(n[i]=e[i])},Cg=(n,e,t)=>{const i=n.slots=Cd();if(n.vnode.shapeFlag&32){const s=e._;s?(Nd(i,e,t),t&&kf(i,"_",s,!0)):Id(e,i)}else e&&Ld(n,e)},Pg=(n,e,t)=>{const{vnode:i,slots:s}=n;let a=!0,u=Et;if(i.shapeFlag&32){const o=e._;o?t&&o===1?a=!1:Nd(s,e,t):(a=!e.$stable,Id(e,s)),u=e}else e&&(Ld(n,e),u={default:1});if(a)for(const o in s)!mu(o)&&u[o]==null&&delete s[o]},yn=Ug;function Rg(n){return Dg(n)}function Dg(n,e){const t=Ua();t.__VUE__=!0;const{insert:i,remove:s,patchProp:a,createElement:u,createText:o,createComment:r,setText:c,setElementText:p,parentNode:l,nextSibling:f,setScopeId:h=mi,insertStaticContent:d}=n,v=(B,N,T,K=null,Y=null,q=null,ee=void 0,ne=null,Q=!!N.dynamicChildren)=>{if(B===N)return;B&&!Sr(B,N)&&(K=$(B),te(B,Y,q,!0),B=null),N.patchFlag===-2&&(Q=!1,N.dynamicChildren=null),N.dynamicChildren&&B&&B.dynamicChildren&&B.dynamicChildren.hasOnce&&(N.dynamicChildren===Ms&&(N.dynamicChildren=[]),N.dynamicChildren.hasOnce=!0);const{type:L,ref:I,shapeFlag:X}=N;switch(L){case Ha:m(B,N,T,K);break;case ri:g(B,N,T,K);break;case ea:B==null&&y(N,T,K,ee);break;case tn:P(B,N,T,K,Y,q,ee,ne,Q);break;default:X&1?w(B,N,T,K,Y,q,ee,ne,Q):X&6?U(B,N,T,K,Y,q,ee,ne,Q):(X&64||X&128)&&L.process(B,N,T,K,Y,q,ee,ne,Q,ue)}I!=null&&Y?Xr(I,B&&B.ref,q,N||B,!N):I==null&&B&&B.ref!=null&&Xr(B.ref,null,q,B,!0)},m=(B,N,T,K)=>{if(B==null)i(N.el=o(N.children),T,K);else{const Y=N.el=B.el;N.children!==B.children&&c(Y,N.children)}},g=(B,N,T,K)=>{B==null?i(N.el=r(N.children||""),T,K):N.el=B.el},y=(B,N,T,K)=>{[B.el,B.anchor]=d(B.children,N,T,K,B.el,B.anchor)},_=({el:B,anchor:N},T,K)=>{let Y;for(;B&&B!==N;)Y=f(B),i(B,T,K),B=Y;i(N,T,K)},x=({el:B,anchor:N})=>{let T;for(;B&&B!==N;)T=f(B),s(B),B=T;s(N)},w=(B,N,T,K,Y,q,ee,ne,Q)=>{if(N.type==="svg"?ee="svg":N.type==="math"&&(ee="mathml"),B==null)S(N,T,K,Y,q,ee,ne,Q);else{const L=B.el&&B.el._isVueCE?B.el:null;try{L&&L._beginPatch(),C(B,N,Y,q,ee,ne,Q)}finally{L&&L._endPatch()}}},S=(B,N,T,K,Y,q,ee,ne)=>{let Q,L;const{props:I,shapeFlag:X,transition:ie,dirs:fe}=B;if(Q=B.el=u(B.type,q,I&&I.is,I),X&8?p(Q,B.children):X&16&&D(B.children,Q,null,K,Y,dl(B,q),ee,ne),fe&&cs(B,null,K,"created"),E(Q,B,B.scopeId,ee,K),I){for(const Ie in I)Ie!=="value"&&!Hr(Ie)&&a(Q,Ie,null,I[Ie],q,K);"value"in I&&a(Q,"value",null,I.value,q),(L=I.onVnodeBeforeMount)&&oi(L,K,B)}fe&&cs(B,null,K,"beforeMount");const me=Ig(Y,ie);me?ie.beforeEnter(Q):ie&&!ie.persisted&&(Q[Ng]=!0),i(Q,N,T),((L=I&&I.onVnodeMounted)||me||fe)&&yn(()=>{try{L&&oi(L,K,B),me&&ie.enter(Q),fe&&cs(B,null,K,"mounted")}finally{}},Y)},E=(B,N,T,K,Y)=>{if(T&&h(B,T),K)for(let q=0;q<K.length;q++)h(B,K[q]);if(Y){let q=Y.subTree;if(N===q||Fd(q.type)&&(q.ssContent===N||q.ssFallback===N)){const ee=Y.vnode;E(B,ee,ee.scopeId,ee.slotScopeIds,Y.parent)}}},D=(B,N,T,K,Y,q,ee,ne,Q=0)=>{for(let L=Q;L<B.length;L++){const I=B[L]=ne?Ui(B[L]):ui(B[L]);v(null,I,N,T,K,Y,q,ee,ne)}},C=(B,N,T,K,Y,q,ee)=>{const ne=N.el=B.el;let{patchFlag:Q,dynamicChildren:L,dirs:I}=N;Q|=B.patchFlag&16;const X=B.props||Et,ie=N.props||Et;let fe;if(T&&us(T,!1),(fe=ie.onVnodeBeforeUpdate)&&oi(fe,T,N,B),I&&cs(N,B,T,"beforeUpdate"),T&&us(T,!0),L&&(!B.dynamicChildren||B.dynamicChildren.length!==L.length)&&(Q=0,ee=!1,L=null),(X.innerHTML&&ie.innerHTML==null||X.textContent&&ie.textContent==null)&&p(ne,""),L?b(B.dynamicChildren,L,ne,T,K,dl(N,Y),q):ee||z(B,N,ne,null,T,K,dl(N,Y),q,!1),Q>0){if(Q&16)M(ne,X,ie,T,Y);else if(Q&2&&X.class!==ie.class&&a(ne,"class",null,ie.class,Y),Q&4&&a(ne,"style",X.style,ie.style,Y),Q&8){const me=N.dynamicProps;for(let Ie=0;Ie<me.length;Ie++){const we=me[Ie],Se=X[we],Oe=ie[we];(Oe!==Se||we==="value")&&a(ne,we,Se,Oe,Y,T)}}Q&1&&B.children!==N.children&&p(ne,N.children)}else!ee&&L==null&&M(ne,X,ie,T,Y);((fe=ie.onVnodeUpdated)||I)&&yn(()=>{fe&&oi(fe,T,N,B),I&&cs(N,B,T,"updated")},K)},b=(B,N,T,K,Y,q,ee)=>{for(let ne=0;ne<N.length;ne++){const Q=B[ne],L=N[ne],I=Q.el||qr(Q),X=I&&(Q.type===tn||!Sr(Q,L)||Q.shapeFlag&198)?l(I):T;v(Q,L,X,null,K,Y,q,ee,!0)}},M=(B,N,T,K,Y)=>{if(N!==T){if(N!==Et)for(const q in N)!Hr(q)&&!(q in T)&&a(B,q,N[q],null,Y,K);for(const q in T){if(Hr(q))continue;const ee=T[q],ne=N[q];ee!==ne&&q!=="value"&&a(B,q,ne,ee,Y,K)}"value"in T&&a(B,"value",N.value,T.value,Y)}},P=(B,N,T,K,Y,q,ee,ne,Q)=>{const L=N.el=B?B.el:o(""),I=N.anchor=B?B.anchor:o("");let{patchFlag:X,dynamicChildren:ie,slotScopeIds:fe}=N;fe&&(ne=ne?ne.concat(fe):fe),B==null?(i(L,T,K),i(I,T,K),D(N.children||[],T,I,Y,q,ee,ne,Q)):X>0&&X&64&&ie&&B.dynamicChildren&&B.dynamicChildren.length===ie.length?(b(B.dynamicChildren,ie,T,Y,q,ee,ne),(N.key!=null||Y&&N===Y.subTree)&&Ud(B,N,!0)):z(B,N,T,I,Y,q,ee,ne,Q)},U=(B,N,T,K,Y,q,ee,ne,Q)=>{N.slotScopeIds=ne,B==null?N.shapeFlag&512?Y.ctx.activate(N,T,K,ee,Q):O(N,T,K,Y,q,ee,Q):A(B,N,Q)},O=(B,N,T,K,Y,q,ee)=>{const ne=B.component=Gg(B,K,Y);if(du(B)&&(ne.ctx.renderer=ue),jg(ne,!1,ee),ne.asyncDep){if(Y&&Y.registerDep(ne,R,ee,q),!B.el){const Q=ne.subTree=ii(ri);g(null,Q,N,T),B.placeholder=Q.el}}else R(ne,B,N,T,Y,q,ee)},A=(B,N,T)=>{const K=N.component=B.component;if(Mg(B,N,T))if(K.asyncDep&&!K.asyncResolved){N.el=B.el,N.placeholder=B.placeholder,F(K,N,T);return}else K.next=N,K.update();else N.el=B.el,N.placeholder=B.placeholder,K.vnode=N},R=(B,N,T,K,Y,q,ee)=>{const ne=()=>{if(B.isMounted){let{next:X,bu:ie,u:fe,parent:me,vnode:Ie}=B;{const Re=Od(B);if(Re){X&&(X.el=Ie.el,F(B,X,ee)),Re.asyncDep.then(()=>{const Ge=()=>{B.job.flags&8||(Y&&Y.pendingBranch?yn(Ge,Y):L())};Ge.flags=48,yn(Ge,Y)});return}}let we=X,Se;us(B,!1),X?(X.el=Ie.el,F(B,X,ee)):X=Ie,ie&&sl(ie),(Se=X.props&&X.props.onVnodeBeforeUpdate)&&oi(Se,me,X,Ie),us(B,!0);const Oe=sh(B),Ee=B.subTree;B.subTree=Oe,v(Ee,Oe,l(Ee.el||qr(Ee)),$(Ee),B,Y,q),X.el=Oe.el,we===null&&Sg(B,Oe.el),fe&&yn(fe,Y),(Se=X.props&&X.props.onVnodeUpdated)&&yn(()=>oi(Se,me,X,Ie),Y)}else{let X;const{el:ie,props:fe}=N,{bm:me,m:Ie,parent:we,root:Se,type:Oe}=B,Ee=$r(N);us(B,!1),me&&sl(me),!Ee&&(X=fe&&fe.onVnodeBeforeMount)&&oi(X,we,N),us(B,!0);{Se.ce&&Se.ce._hasShadowRoot()&&Se.ce._injectChildStyle(Oe,B.parent?B.parent.type:void 0);const Re=B.subTree=sh(B);v(null,Re,T,K,B,Y,q),N.el=Re.el}if(Ie&&yn(Ie,Y),!Ee&&(X=fe&&fe.onVnodeMounted)){const Re=N;yn(()=>oi(X,we,Re),Y)}(N.shapeFlag&256||we&&$r(we.vnode)&&we.vnode.shapeFlag&256)&&B.a&&yn(B.a,Y),B.isMounted=!0,N=T=K=null}};B.scope.on();const Q=B.effect=new Wf(ne);B.scope.off();const L=B.update=Q.run.bind(Q),I=B.job=Q.runIfDirty.bind(Q);I.i=B,I.id=B.uid,Q.scheduler=()=>fu(I),us(B,!0),L()},F=(B,N,T)=>{N.component=B;const K=B.vnode.props;B.vnode=N,B.next=null,Eg(B,N.props,K,T),Pg(B,N.children,T),vi(),ud(B),_i()},z=(B,N,T,K,Y,q,ee,ne,Q=!1)=>{const L=B&&B.children,I=B?B.shapeFlag:0,X=N.children,{patchFlag:ie,shapeFlag:fe}=N;if(ie>0){if(ie&128){re(L,X,T,K,Y,q,ee,ne,Q);return}else if(ie&256){W(L,X,T,K,Y,q,ee,ne,Q);return}}fe&8?(I&16&&k(L,Y,q),X!==L&&p(T,X)):I&16?fe&16?re(L,X,T,K,Y,q,ee,ne,Q):k(L,Y,q,!0):(I&8&&p(T,""),fe&16&&D(X,T,K,Y,q,ee,ne,Q))},W=(B,N,T,K,Y,q,ee,ne,Q)=>{B=B||Ms,N=N||Ms;const L=B.length,I=N.length,X=Math.min(L,I);let ie;for(ie=0;ie<X;ie++){const fe=N[ie]=Q?Ui(N[ie]):ui(N[ie]);v(B[ie],fe,T,null,Y,q,ee,ne,Q)}L>I?k(B,Y,q,!0,!1,X):D(N,T,K,Y,q,ee,ne,Q,X)},re=(B,N,T,K,Y,q,ee,ne,Q)=>{let L=0;const I=N.length;let X=B.length-1,ie=I-1;for(;L<=X&&L<=ie;){const fe=B[L],me=N[L]=Q?Ui(N[L]):ui(N[L]);if(Sr(fe,me))v(fe,me,T,null,Y,q,ee,ne,Q);else break;L++}for(;L<=X&&L<=ie;){const fe=B[X],me=N[ie]=Q?Ui(N[ie]):ui(N[ie]);if(Sr(fe,me))v(fe,me,T,null,Y,q,ee,ne,Q);else break;X--,ie--}if(L>X){if(L<=ie){const fe=ie+1,me=fe<I?N[fe].el:K;for(;L<=ie;)v(null,N[L]=Q?Ui(N[L]):ui(N[L]),T,me,Y,q,ee,ne,Q),L++}}else if(L>ie)for(;L<=X;)te(B[L],Y,q,!0),L++;else{const fe=L,me=L,Ie=new Map;for(L=me;L<=ie;L++){const Le=N[L]=Q?Ui(N[L]):ui(N[L]);Le.key!=null&&Ie.set(Le.key,L)}let we,Se=0;const Oe=ie-me+1;let Ee=!1,Re=0;const Ge=new Array(Oe);for(L=0;L<Oe;L++)Ge[L]=0;for(L=fe;L<=X;L++){const Le=B[L];if(Se>=Oe){te(Le,Y,q,!0);continue}let Ye;if(Le.key!=null)Ye=Ie.get(Le.key);else for(we=me;we<=ie;we++)if(Ge[we-me]===0&&Sr(Le,N[we])){Ye=we;break}Ye===void 0?te(Le,Y,q,!0):(Ge[Ye-me]=L+1,Ye>=Re?Re=Ye:Ee=!0,v(Le,N[Ye],T,null,Y,q,ee,ne,Q),Se++)}const We=Ee?Lg(Ge):Ms;for(we=We.length-1,L=Oe-1;L>=0;L--){const Le=me+L,Ye=N[Le],Xe=N[Le+1],Ce=Le+1<I?Xe.el||qr(Xe):K;Ge[L]===0?v(null,Ye,T,Ce,Y,q,ee,ne,Q):Ee&&(we<0||L!==We[we]?ae(Ye,T,Ce,2):we--)}}},ae=(B,N,T,K,Y=null)=>{const{el:q,type:ee,transition:ne,children:Q,shapeFlag:L}=B;if(L&6){ae(B.component.subTree,N,T,K);return}if(L&128){B.suspense.move(N,T,K);return}if(L&64){ee.move(B,N,T,ue);return}if(ee===tn){i(q,N,T);for(let X=0;X<Q.length;X++)ae(Q[X],N,T,K);i(B.anchor,N,T);return}if(ee===ea){_(B,N,T);return}if(K!==2&&L&1&&ne)if(K===0)ne.persisted&&!q[hl]?i(q,N,T):(ne.beforeEnter(q),i(q,N,T),yn(()=>ne.enter(q),Y));else{const{leave:X,delayLeave:ie,afterLeave:fe}=ne,me=()=>{B.ctx.isUnmounted?s(q):i(q,N,T)},Ie=()=>{const we=q._isLeaving||!!q[hl];q._isLeaving&&q[hl](!0),ne.persisted&&!we?me():X(q,()=>{me(),fe&&fe()})};ie?ie(q,me,Ie):Ie()}else i(q,N,T)},te=(B,N,T,K=!1,Y=!1)=>{const{type:q,props:ee,ref:ne,children:Q,dynamicChildren:L,shapeFlag:I,patchFlag:X,dirs:ie,cacheIndex:fe,memo:me}=B;if((X===-2||L&&L.hasOnce)&&(Y=!1),ne!=null&&(vi(),Xr(ne,null,T,B,!0),_i()),fe!=null&&(!B.ctx||B.ctx===N)&&(N.renderCache[fe]=void 0),I&256&&N.ctx.deactivate(B))return;const Ie=I&1&&ie,we=!$r(B);let Se;if(we&&(Se=ee&&ee.onVnodeBeforeUnmount)&&oi(Se,N,B),I&6)pe(B.component,T,K);else{if(I&128){B.suspense.unmount(T,K);return}Ie&&cs(B,null,N,"beforeUnmount"),I&64?B.type.remove(B,N,T,ue,K):L&&!L.hasOnce&&(q!==tn||X>0&&X&64)?k(L,N,T,!1,!0):(q===tn&&X&384||!Y&&I&16)&&k(Q,N,T),K&&le(B)}const Oe=me!=null&&fe==null;(we&&(Se=ee&&ee.onVnodeUnmounted)||Ie||Oe)&&yn(()=>{Se&&oi(Se,N,B),Ie&&cs(B,null,N,"unmounted"),Oe&&(B.el=null)},T)},le=B=>{const{type:N,el:T,anchor:K,transition:Y}=B,q=N===tn;if(q&&!Y){se(T,K);return}if(N===ea){x(B),Y&&!Y.persisted&&Y.afterLeave&&Y.afterLeave();return}const ee=q?ic(B):B,ne=()=>{q?l(T)&&se(T,K):s(T),Y&&!Y.persisted&&Y.afterLeave&&Y.afterLeave()};if(ee&&ee.shapeFlag&1&&Y&&!Y.persisted){const{leave:Q,delayLeave:L}=Y,I=ee.el,X=()=>Q(I,ne);L?L(I,ne,X):X()}else ne()},se=(B,N)=>{let T;for(;B!==N;)T=f(B),s(B),B=T;s(N)},pe=(B,N,T)=>{const{bum:K,scope:Y,job:q,subTree:ee,um:ne,m:Q,a:L}=B;ah(Q),ah(L),K&&sl(K),Y.stop(),q?(q.flags|=8,te(ee,B,N,T)):ee&&(ee.transition=B.vnode.transition,te(ee,B,N,T)),ne&&yn(ne,N);const I=()=>{B.isUnmounted=!0};I.flags=16,yn(I,N)},k=(B,N,T,K=!1,Y=!1,q=0)=>{for(let ee=q;ee<B.length;ee++)te(B[ee],N,T,K,Y)},$=B=>{if(B.shapeFlag&6)return $(B.component.subTree);if(B.shapeFlag&128)return B.suspense.next();const N=f(B.anchor||B.el),T=N&&N[qm];return T?f(T):N},oe=(B,N,T)=>{const K=B&&N._vnode?void 0:B&&B.component?B.component.uid:Hg();Hm(()=>{B==null?N._vnode&&te(N._vnode,null,null,!0):v(N._vnode||null,B,N,null,null,null,T),N._vnode=B},K)},ue={p:v,um:te,m:ae,r:le,mt:O,mc:D,pc:z,pbc:b,n:$,o:n};return{render:oe,hydrate:void 0,createApp:gg(oe)}}function dl({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function us({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Ig(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Ud(n,e,t=!1){const i=n.children,s=e.children;if(tt(i)&&tt(s))for(let a=0;a<i.length;a++){const u=i[a];let o=s[a];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=s[a]=Ui(s[a]),o.el=u.el),!t&&o.patchFlag!==-2&&Ud(u,o)),o.type===Ha&&(o.patchFlag===-1&&(o=s[a]=Ui(o)),o.el=u.el),o.type===ri&&!o.el&&(o.el=u.el)}}function Lg(n){const e=n.slice(),t=[0];let i,s,a,u,o;const r=n.length;for(i=0;i<r;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(a=0,u=t.length-1;a<u;)o=a+u>>1,n[t[o]]<c?a=o+1:u=o;c<n[t[a]]&&(a>0&&(e[i]=t[a-1]),t[a]=i)}}for(a=t.length,u=t[a-1];a-- >0;)t[a]=u,u=e[u];return t}function Od(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Od(e)}function ah(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function qr(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return qr(e.subTree);const t=n.suspense;return t&&t.activeBranch?qr(t.activeBranch):null}const Fd=n=>n.__isSuspense,Ng=Symbol("_deferredEnter");function Ug(n,e){e&&e.pendingBranch?tt(n)?e.effects.push(...n):e.effects.push(n):Vm(n)}const tn=Symbol.for("v-fgt"),Ha=Symbol.for("v-txt"),ri=Symbol.for("v-cmt"),ea=Symbol.for("v-stc"),Es=[];let Dn=null;function nt(n=!1){Es.push(Dn=n?null:[])}function Bd(){Es.pop(),Dn=Es[Es.length-1]||null}let oo=1;function lh(n,e=!1){oo+=n,n<0&&Dn&&e&&(Dn.hasOnce=!0)}function zd(n){return n.dynamicChildren=oo>0?Dn||Ms:null,Bd(),oo>0&&Dn&&Dn.push(n),n}function it(n,e,t,i,s,a){return zd(Pe(n,e,t,i,s,a,!0))}function Og(n,e,t,i,s){return zd(ii(n,e,t,i,s,!0))}function vu(n){return n?n.__v_isVNode===!0:!1}function Sr(n,e){return n.type===e.type&&n.key===e.key}const kd=({key:n})=>n??null,ta=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Ft(n)||mn(n)||ot(n)?{i:kn,r:n,k:e,f:!!t}:n:null);function Pe(n,e=null,t=null,i=0,s=null,a=n===tn?0:1,u=!1,o=!1){const r={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&kd(e),ref:e&&ta(e),scopeId:dd,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:kn};return o?(ga(r,t),a&128&&n.normalize(r)):t&&(r.shapeFlag|=Ft(t)?8:16),oo>0&&!u&&Dn&&(r.patchFlag>0||a&6)&&r.patchFlag!==32&&Dn.push(r),r}const ii=Fg;function Fg(n,e=null,t=null,i=0,s=null,a=!1){if((!n||n===lg)&&(n=ri),vu(n)){const o=ar(n,e,!0);return t&&ga(o,t),oo>0&&!a&&Dn&&(o.shapeFlag&6?Dn[Dn.indexOf(n)]=o:Dn.push(o)),o.patchFlag=-2,o}if(qg(n)&&(n=n.__vccOpts),e){e=Bg(e);let{class:o,style:r}=e;o&&!Ft(o)&&(e.class=to(o)),St(r)&&(hu(r)&&!tt(r)&&(r=qt({},r)),e.style=Oa(r))}const u=Ft(n)?1:Fd(n)?128:ka(n)?64:St(n)?4:ot(n)?2:0;return Pe(n,e,t,i,s,u,a,!0)}function Bg(n){return n?hu(n)?qt({},n):Pd(n)?qt({},n[Wd]||n):n:null}function ar(n,e,t=!1,i=!1){const{props:s,ref:a,patchFlag:u,children:o,transition:r}=n,c=e?kg(s||{},e):s,p={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&kd(c),ref:e&&e.ref?t&&a?tt(a)?a.concat(ta(e)):[a,ta(e)]:ta(e):a,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:o,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==tn?u===-1?16:u|16:u,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:r,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ar(n.ssContent),ssFallback:n.ssFallback&&ar(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return r&&i&&jr(p,r.clone(p)),p}function Bn(n=" ",e=0){return ii(Ha,null,n,e)}function zg(n,e){const t=ii(ea,null,n);return t.staticCount=e,t}function rn(n="",e=!1){return e?(nt(),Og(ri,null,n)):ii(ri,null,n)}function ui(n){return n==null||typeof n=="boolean"?ii(ri):tt(n)?ii(tn,null,n.slice()):vu(n)?Ui(n):ii(Ha,null,String(n))}function Ui(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ar(n)}function ga(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(tt(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),ga(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!Pd(e)?e._ctx=kn:s===3&&kn&&(kn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(ot(e)){if(i&65){ga(n,{default:e});return}e={default:e,_ctx:kn},t=32}else e=String(e),i&64?(t=16,e=[Bn(e)]):t=8;n.children=e,n.shapeFlag|=t}function kg(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=to([e.class,i.class]));else if(s==="style")e.style=Oa([e.style,i.style]);else if(Ia(s)){const a=e[s],u=i[s];u&&a!==u&&!(tt(a)&&a.includes(u))?e[s]=a?[].concat(a,u):u:u==null&&a==null&&!La(s)&&(e[s]=u)}else s!==""&&(e[s]=i[s])}return e}function oi(n,e,t,i=null){si(n,e,7,[t,i])}const Vg=Sd();let Vd=0;function Hg(){return Vd}function Gg(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||Vg,a={uid:Vd++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new fm(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Dd(i,s),emitsOptions:wd(i,s),emit:null,emitted:null,propsDefaults:Et,inheritAttrs:i.inheritAttrs,ctx:Et,data:Et,props:Et,attrs:Et,slots:Et,refs:Et,setupState:Et,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=e?e.root:a,a.emit=_g.bind(null,a),n.ce&&n.ce(a),a}let Mn=null;const Wg=()=>Mn||kn;let va,ao;{const n=Ua(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),a=>{s.length>1?s.forEach(u=>u(a)):s[0](a)}};va=e("__VUE_INSTANCE_SETTERS__",t=>Mn=t),ao=e("__VUE_SSR_SETTERS__",t=>lo=t)}const mo=n=>{const e=Mn;return va(n),n.scope.on(),()=>{n.scope.off(),va(e)}},ch=()=>{Mn&&Mn.scope.off(),va(null)};function Hd(n){return n.vnode.shapeFlag&4}let lo=!1;function jg(n,e=!1,t=!1){e&&ao(e);const{props:i,children:s}=n.vnode,a=Hd(n);wg(n,i,a,e),Cg(n,s,t||e);const u=a?Xg(n,e):void 0;return e&&ao(!1),u}function Xg(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,cg);const{setup:i}=t;if(i){vi();const s=n.setupContext=i.length>1?Yg(n):null,a=mo(n),u=po(i,n,0,[n.props,s]),o=Of(u);if(_i(),a(),(o||n.sp)&&!$r(n)&&_d(n),o){if(u.then(ch,ch),e)return u.then(r=>{ao(!0);try{uh(n,r,e)}finally{ao(!1)}}).catch(r=>{za(r,n,0,void 0,!0),n.ssrRender=(c,p)=>p("<!---->")});n.asyncDep=u}else uh(n,u)}else Gd(n)}function uh(n,e,t){ot(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:St(e)&&(n.setupState=od(e)),Gd(n)}function Gd(n,e,t){const i=n.type;n.render||(n.render=i.render||mi);{const s=mo(n);vi();try{ug(n)}finally{_i(),s()}}}const Wd=Symbol(),$g={get(n,e){return fn(n,"get",""),e===Wd?n:n[e]}};function Yg(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,$g),slots:n.slots,emit:n.emit,expose:e}}function Ga(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(od(Dm(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Yr)return Yr[t](n)},has(e,t){return t in e||t in Yr}})):n.proxy}function qg(n){return ot(n)&&"__vccOpts"in n}const Gt=(n,e)=>Om(n,e,lo),Kg="3.5.45";/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let lc;const hh=typeof window<"u"&&window.trustedTypes;if(hh)try{lc=hh.createPolicy("vue",{createHTML:n=>n})}catch{}const jd=lc?n=>lc.createHTML(n):n=>n,Jg="http://www.w3.org/2000/svg",Zg="http://www.w3.org/1998/Math/MathML",Ni=typeof document<"u"?document:null,fh=Ni&&Ni.createElement("template"),Qg={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?Ni.createElementNS(Jg,n):e==="mathml"?Ni.createElementNS(Zg,n):t?Ni.createElement(n,{is:t}):Ni.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Ni.createTextNode(n),createComment:n=>Ni.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Ni.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,a){const u=t?t.previousSibling:e.lastChild;if(s&&(s===a||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===a||!(s=s.nextSibling)););else{fh.innerHTML=jd(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const o=fh.content;if(i==="svg"||i==="mathml"){const r=o.firstChild;for(;r.firstChild;)o.appendChild(r.firstChild);o.removeChild(r)}e.insertBefore(o,t)}return[u?u.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},e0=Symbol("_vtc");function t0(n,e,t){const i=n[e0];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const _a=Symbol("_vod"),Xd=Symbol("_vsh"),n0={name:"show",beforeMount(n,{value:e},{transition:t}){n[_a]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):wr(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),wr(n,!0),i.enter(n)):i.leave(n,()=>{wr(n,!1)}):wr(n,e))},beforeUnmount(n,{value:e}){wr(n,e)}};function wr(n,e){n.style.display=e?n[_a]:"none",n[Xd]=!e}const i0=Symbol(""),s0=/(?:^|;)\s*display\s*:/;function r0(n,e,t){const i=n.style,s=Ft(t);let a=!1;if(t&&!s){if(e)if(Ft(e))for(const u of e.split(";")){const o=u.slice(0,u.indexOf(":")).trim();t[o]==null&&zr(i,o,"")}else for(const u in e)t[u]==null&&zr(i,u,"");for(const u in t){u==="display"&&(a=!0);const o=t[u];o!=null?a0(n,u,!Ft(e)&&e?e[u]:void 0,o)||zr(i,u,o):zr(i,u,"")}}else if(s){if(e!==t){const u=i[i0];u&&(t+=";"+u),i.cssText=t,a=s0.test(t)}}else e&&n.removeAttribute("style");_a in n&&((!s||e!==t)&&(n[_a]=a?i.display:""),n[Xd]&&(i.display="none"))}const Mo=/\s*!important$/;function zr(n,e,t){if(tt(t))t.forEach(i=>zr(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))Mo.test(t)?n.setProperty(e,t.replace(Mo,""),"important"):n.setProperty(e,t);else{const i=o0(n,e);Mo.test(t)?n.setProperty(Ds(i),t.replace(Mo,""),"important"):n[i]=t}}const dh=["Webkit","Moz","ms"],pl={};function o0(n,e){const t=pl[e];if(t)return t;let i=ti(e);if(i!=="filter"&&i in n)return pl[e]=i;i=zf(i);for(let s=0;s<dh.length;s++){const a=dh[s]+i;if(a in n)return pl[e]=a}return e}function a0(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Ft(i)&&t===i}const ph="http://www.w3.org/1999/xlink";function mh(n,e,t,i,s,a=cm(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(ph,e.slice(6,e.length)):n.setAttributeNS(ph,e,t):t==null||a&&!Vf(t)?n.removeAttribute(e):n.setAttribute(e,a?"":gi(t)?String(t):t)}function gh(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?jd(t):t);return}const a=n.tagName;if(e==="value"&&a!=="PROGRESS"&&!a.includes("-")){const o=a==="OPTION"?n.getAttribute("value")||"":n.value,r=t==null?n.type==="checkbox"?"on":"":String(t);(o!==r||!("_value"in n))&&(n.value=r),t==null&&n.removeAttribute(e),n._value=t;return}let u=!1;if(t===""||t==null){const o=typeof n[e];o==="boolean"?t=Vf(t):t==null&&o==="string"?(t="",u=!0):o==="number"&&(t=0,u=!0)}try{n[e]=t}catch{}u&&n.removeAttribute(s||e)}function l0(n,e,t,i){n.addEventListener(e,t,i)}function c0(n,e,t,i){n.removeEventListener(e,t,i)}const vh=Symbol("_vei");function u0(n,e,t,i,s=null){const a=n[vh]||(n[vh]={}),u=a[e];if(i&&u)u.value=i;else{const[o,r]=d0(e);if(i){const c=a[e]=g0(i,s);l0(n,o,c,r)}else u&&(c0(n,o,u,r),a[e]=void 0)}}const h0=/(Once|Passive|Capture)$/,f0=/^on:?(?:Once|Passive|Capture)$/;function d0(n){let e,t;for(;(t=n.match(h0))&&!f0.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Ds(n.slice(2)),e]}let ml=0;const p0=Promise.resolve(),m0=()=>ml||(p0.then(()=>ml=0),ml=Date.now());function g0(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const s=t.value;if(tt(s)){const a=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{a.call(i),i._stopped=!0};const u=s.slice(),o=[i];for(let r=0;r<u.length&&!i._stopped;r++){const c=u[r];c&&si(c,e,5,o)}}else si(s,e,5,[i])};return t.value=n,t.attached=m0(),t}const _h=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,v0=(n,e,t,i,s,a)=>{const u=s==="svg";e==="class"?t0(n,i,u):e==="style"?r0(n,t,i):Ia(e)?La(e)||u0(n,e,t,i,a):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):_0(n,e,i,u))?(gh(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&mh(n,e,i,u,a,e!=="value")):n._isVueCE&&(y0(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Ft(i)))?gh(n,ti(e),i,a,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),mh(n,e,i,u))};function _0(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&_h(e)&&ot(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return _h(e)&&Ft(t)?!1:e in n}function y0(n,e){const t=n._def.props;if(!t)return!1;const i=ti(e);return Array.isArray(t)?t.some(s=>ti(s)===i):Object.keys(t).some(s=>ti(s)===i)}const x0=qt({patchProp:v0},Qg);let yh;function b0(){return yh||(yh=Rg(x0))}const M0=((...n)=>{const e=b0().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=w0(i);if(!s)return;const a=e._component;!ot(a)&&!a.render&&!a.template&&(a.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const u=t(s,!1,S0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),u},e});function S0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function w0(n){return Ft(n)?document.querySelector(n):n}const It=1.12,En=1.28,$d=.244,Yd=1.77,E0=6,T0=.0254,qn=E0*T0/((Yd+2*$d)*It),ya=1.44*It,xa=.46*It,qd=.24*It;function A0(n){return n*qn*3.6}const C0=[{name:"Dirty Sink",surface:"Stainless steel",description:"Soapy bends around the drain.",color:7900308,accent:10345962,grip:.74,width:3.6,rx:11,rz:7.8,bend:1.3,hill:.28,ramps:[{crest:14,height:.68},{crest:86,height:.56}]},{name:"Charcuterie Board",surface:"End-grain wood",description:"Fast sweepers between the cheese and crackers.",color:10249016,accent:16104310,grip:1.02,width:3.8,rx:12.4,rz:7.3,bend:2,hill:.4,ramps:[{crest:24,height:.73},{crest:145,height:.64}]},{name:"Electric Grill",surface:"Ribbed cast iron",description:"Tight corners and greasy rollers.",color:4931905,accent:16742730,grip:.86,width:3.25,rx:10.2,rz:7.5,bend:2.7,hill:.55,ramps:[{crest:12,height:.62},{crest:137,height:.77}]}],Kd=C0.map(n=>({...n,width:n.width*En,rx:n.rx*En,rz:n.rz*En,bend:n.bend*En,hill:n.hill*En,ramps:n.ramps.map(e=>({...e,height:e.height*En}))})),Hi=[...Kd,{name:"Lunar",surface:"Mountain arena",description:"Roam the ridges and land the first topping hit in each round.",color:7829122,accent:9953507,grip:1.65,width:0,rx:0,rz:0,bend:0,hill:0,ramps:[]}],Lt=160,ba=2,cc=7,uc=5,Dt=(n,e,t)=>Math.max(e,Math.min(t,n)),Ma=n=>(n%Lt+Lt)%Lt,Un=n=>Math.atan2(Math.sin(n),Math.cos(n));function P0(n){return Array.from({length:Lt},(e,t)=>{const i=t/Lt*Math.PI*2;let s=0;for(const a of n.ramps){const u=t-a.crest;s+=a.height*Math.max(0,1+u/(u<0?cc:-uc))}return{x:n.rx*Math.sin(i)+n.bend*Math.sin(i*2),z:n.rz*Math.cos(i)+n.bend*.37*Math.sin(i*3),y:s+.24+n.hill*(.5+.5*Math.sin(i*3-.7))}})}const _u=Kd.map(P0);function Ut(n,e){const t=_u[n],i=Ma(e),s=Math.floor(i),a=i-s,u=t[s],o=t[(s+1)%Lt],r=Math.atan2(o.z-u.z,o.x-u.x);return{x:u.x+(o.x-u.x)*a,z:u.z+(o.z-u.z)*a,y:u.y+(o.y-u.y)*a,heading:r}}function xs(n,e,t){const i=_u[n];let s=1/0,a=0,u=0;for(let o=0;o<Lt;o++){const r=i[o],c=i[(o+1)%Lt],p=c.x-r.x,l=c.z-r.z,f=Dt(((e-r.x)*p+(t-r.z)*l)/(p*p+l*l),0,1),h=e-r.x-p*f,d=t-r.z-l*f,v=h*h+d*d;v>=s||(s=v,a=o+f,u=(d*p-h*l)/Math.hypot(p,l))}return{distance:Math.sqrt(s),index:Ma(a),offset:u}}const Wt=3,pi=31,jt=144,lr=88,Jd=3,Zd=2400,R0=72,Sa=[{x:-17,z:8,heading:-.25},{x:17,z:-8,heading:Math.PI-.25}],Er=new Map;function D0(n){let e=n>>>0;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),i=Array.from({length:11},(a,u)=>{const o=u<7?17+t()*9:4+t()*8,r=u*Math.PI*2/7+t()*.6;return{x:Math.cos(r)*o,z:Math.sin(r)*o,radius:3.8+t()*7.3,height:8+t()*10,rotation:t()*Math.PI}}),s=new Float32Array((jt+1)**2);for(let a=0;a<=jt;a++)for(let u=0;u<=jt;u++){const o=(u/jt-.5)*lr,r=(a/jt-.5)*lr,c=Math.hypot(o,r),p=-2.8*Math.exp(-((o-2)**2+(r+5)**2)/88);let l=1.1*Math.sin(o*.26+r*.1)*Math.cos(r*.33)+p;for(const f of i){const h=o-f.x,d=r-f.z,v=Math.cos(f.rotation),m=Math.sin(f.rotation),g=Math.hypot((h*v+d*m)*1.15,(-h*m+d*v)*.66)/f.radius;l+=f.height*Math.exp(-(g**1.68)*2)}l+=.44*Math.sin(o*.95+Math.sin(r*.57))*Math.cos(r*.78)+.23*Math.sin(o*1.78-r*1.1)*Math.cos(r*1.46+o*.6);for(const f of Sa){const h=Math.hypot(o-f.x,r-f.z),d=Math.max(0,Math.min(1,(h-2.5)/5.1));l=5.3+(l-5.3)*d*d*(3-2*d)}s[a*(jt+1)+u]=l-Math.max(0,c-33)*.95}return s}function Qd(n){const e=Er.get(n);if(e)return e;const t=D0(n);return Er.size>=6&&Er.delete(Er.keys().next().value),Er.set(n,t),t}function dn(n,e,t){const i=Qd(n),s=Math.max(0,Math.min(jt-.001,(e/lr+.5)*jt)),a=Math.max(0,Math.min(jt-.001,(t/lr+.5)*jt)),u=Math.floor(s),o=Math.floor(a),r=s-u,c=a-o,p=o*(jt+1)+u,l=p+jt+1;return r+c<=1?i[p]+r*(i[p+1]-i[p])+c*(i[l]-i[p]):i[l+1]+(1-r)*(i[l]-i[l+1])+(1-c)*(i[p+1]-i[l+1])}function Ss(n,e,t,i,s){const a=Math.cos(i)*s,u=Math.sin(i)*s;return(dn(n,e+a,t+u)-dn(n,e-a,t-u))/(2*s)}const zn=[{name:"Classic mustard",color:16760086,wins:0,weapon:{name:"Mustard squirt",speed:22,radius:.1,drag:.09,lift:.08}},{name:"Ketchup",color:12854297,wins:0,weapon:{name:"Ketchup splat",speed:18,radius:.21,drag:.14,lift:.12}},{name:"Pickle relish",color:6521131,wins:1,weapon:{name:"Relish clump",speed:17,radius:.25,drag:.13,lift:.24}},{name:"Crispy onions",color:14260816,wins:2,weapon:{name:"Crispy onion burst",speed:20,radius:.22,drag:.11,lift:.15}},{name:"Chili crunch",color:7740688,wins:4,weapon:{name:"Chili crunch lob",speed:16,radius:.25,drag:.16,lift:.52}},{name:"Jalapeños",color:4293160,wins:6,weapon:{name:"Jalapeño ring",speed:23,radius:.14,drag:.12,lift:.18}}],Bi=()=>({throttle:0,steer:0,brake:!1,boost:!1,fire:!1,ready:!1,rematch:!1,rear:!1,course:0,topping:0,arenaSeed:0});function I0(n){if(!n||typeof n!="object")return Bi();const e=n,t=i=>typeof i=="number"&&Number.isFinite(i)?Dt(i,-1,1):0;return{throttle:t(e.throttle),steer:t(e.steer),brake:e.brake===!0,boost:e.boost===!0,fire:e.fire===!0,ready:e.ready===!0,rematch:e.rematch===!0,rear:e.rear===!0,topping:Number.isInteger(e.topping)?Dt(e.topping,0,zn.length-1):0,arenaSeed:Number.isInteger(e.arenaSeed)?e.arenaSeed>>>0:0,course:Number.isInteger(e.course)?Dt(e.course,0,Hi.length-1):0}}const At=1/60,L0=36,N0=150,hs=1.25,U0=46,xh=37,So=9.81,Kr=58;function Tr(n,e,t=0,i=1){const s=n===Wt,a=Sa[(e+i-1)%2],u=s?{...a,y:dn(t,a.x,a.z)}:Ut(n,-4),o=s?0:(e===0?-.83:.83)*It;return{x:u.x-Math.sin(u.heading)*o,z:u.z+Math.cos(u.heading)*o,heading:u.heading,vx:0,vz:0,yaw:0,steer:0,wheel:0,boostTicks:0,boostCooldown:0,boostHeld:!1,hop:0,hopVelocity:0,topping:e,airborne:!1,airY:u.y,airVY:0,takeoffFrame:0,landingFrame:0,shot:null,weaponLap:1,hitLap:0,weaponCooldown:0,fireHeld:!1,shotFrame:0,weaponImpactFrame:0,fallTicks:0,safeIndex:Lt-4,fallFrame:0,recoveryFrame:0,impactFrame:0,boostFrame:0,progress:-4,lastIndex:Lt-4,rear:!1,ready:!1,finish:null}}function bh(n){return{...n,shot:n.shot?{...n.shot}:null}}class hc{constructor(e=!1){ke(this,"state",{course:0,phase:"lobby",frame:0,courseTime:0,cars:[Tr(0,0),Tr(0,1)],winner:null,resultFrame:0,terrainSeed:0,round:1,score:[0,0],roundWinner:null,pauseTicks:0});this.solo=e}snapshot(){return{...this.state,cars:this.state.cars.map(bh),score:[...this.state.score]}}restore(e){this.state={...e,cars:e.cars.map(bh),score:[...e.score]}}step(e){const t=this.state;t.frame++;const i=e[0]??Bi(),s=this.solo?{...Bi(),ready:!0,rear:!0,topping:1}:e[1]??Bi();if(t.phase==="lobby"){t.course!==i.course&&(t.course=i.course,this.resetMatch());for(const[u,o]of[i,s].entries()){const r=t.cars[u];r.ready=o.ready,r.rear=o.rear,r.topping=o.topping}if(t.cars.every(u=>u.ready)){if(t.course===Wt&&i.arenaSeed){t.terrainSeed=i.arenaSeed;for(const[u,o]of t.cars.entries())o.airY=dn(t.terrainSeed,Sa[u].x,Sa[u].z)}t.phase="countdown"}return}if(t.phase==="countdown"){++t.courseTime>=180&&(t.phase="race",t.courseTime=0);return}if(t.phase==="roundEnd"){if(--t.pauseTicks===0)if(t.score.some(o=>o===2)||t.round>=Jd){const[o,r]=t.score;t.winner=o===r?null:o>r?0:1,t.phase="finished",t.resultFrame=t.frame}else t.round++,t.phase="countdown",t.courseTime=0,t.cars=t.cars.map((o,r)=>({...Tr(Wt,r,t.terrainSeed,t.round),rear:o.rear,topping:o.topping,weaponLap:t.round}));return}if(t.phase==="finished"){(i.rematch||s.rematch&&!this.solo)&&(t.phase="lobby",this.resetMatch());return}t.courseTime++,this.drive(t.cars[0],i);const a=this.solo?t.course===Wt?this.duelBot(t.cars[1],t.cars[0]):this.bot(t.cars[1],t.cars[0]):s;if(this.drive(t.cars[1],a),this.collide(t.cars[0],t.cars[1]),t.course===Wt){for(const p of t.cars)this.lunarBoundary(p);this.volley(i,a);const[u,o]=t.cars,r=u.hitLap===t.round,c=o.hitLap===t.round;(r||c||t.courseTime>=Zd)&&(t.roundWinner=r===c?null:r?0:1,t.roundWinner!==null&&t.score[t.roundWinner]++,t.phase="roundEnd",t.pauseTicks=R0);return}for(const[u,o]of t.cars.entries()){if(o.fallTicks||o.recoveryFrame===t.frame)continue;const r=xs(t.course,o.x,o.z),c=(r.index-o.lastIndex+Lt*1.5)%Lt-Lt/2;r.distance<=Hi[t.course].width/2&&Math.abs(c)<10&&(o.lastIndex=r.index,o.safeIndex=r.index,o.progress+=c);const p=Dt(Math.floor(o.progress/Lt)+1,1,ba);p>o.weaponLap&&(o.weaponLap=p,o.shot=null,o.weaponCooldown=0),o.progress>=Lt*ba&&(o.finish=t.courseTime,(t.winner===null||o.progress>t.cars[t.winner].progress)&&(t.winner=u))}t.winner!==null?(t.phase="finished",t.resultFrame=t.frame):this.volley(i,a)}resetMatch(){const e=this.state;e.terrainSeed=e.course===Wt?83917+Math.imul(e.frame,7919)>>>0:0,e.cars=[Tr(e.course,0,e.terrainSeed),Tr(e.course,1,e.terrainSeed)],e.round=1,e.score=[0,0],e.roundWinner=null,e.pauseTicks=0,e.courseTime=0,e.winner=null}volley(e,t){const[i,s]=this.state.cars;this.fire(i,s,e.fire),this.fire(s,i,t.fire),this.updateShot(i,s),this.updateShot(s,i)}duelBot(e,t){const i=t.x-e.x,s=t.z-e.z,a=Math.hypot(i,s),u=a<5?.12:.24,o=Math.atan2(s+t.vz*u,i+t.vx*u),r=Un(o-e.heading),c=a<2.8?Un(o+.87-e.heading):r,p=Math.hypot(e.vx,e.vz),l=!e.fireHeld&&!e.weaponCooldown&&a>2.8&&a<9&&Math.abs(r)<.2;return{...Bi(),fire:l,steer:Dt(c*1.85-e.yaw*.1,-1,1),throttle:Math.abs(c)>1.65&&a<4?-.52:Math.abs(c)>.95?.48:.83,brake:p>9&&Math.abs(c)>.7}}lunarBoundary(e){const t=Math.hypot(e.x,e.z);if(t<=pi)return;const i=e.x/t,s=e.z/t;e.x=i*pi,e.z=s*pi;const a=Math.max(0,e.vx*i+e.vz*s);e.vx-=i*a*1.24,e.vz-=s*a*1.24}bot(e,t){const i=Math.hypot(e.vx,e.vz),s=Ut(this.state.course,e.lastIndex+5+i*.62),a=Math.atan2(s.z-e.z,s.x-e.x),u=Un(a-e.heading),o=Ut(this.state.course,e.lastIndex+15),r=Math.abs(Un(o.heading-s.heading)),c=Dt(9.3-r*5.8,3.7,9.3),p=t.x-e.x,l=t.z-e.z,f=Math.abs(Un(Math.atan2(l,p)-e.heading)),h=!e.fireHeld&&!e.weaponCooldown&&f<.12&&Math.hypot(p,l)>2.8&&Math.hypot(p,l)<6.5;return{...Bi(),fire:h,steer:Dt(u*2.3-e.yaw*.11,-1,1),throttle:i>c?.12:.84,brake:i>c+.7}}height(e){return this.state.course===Wt?dn(this.state.terrainSeed,e.x,e.z):e.airborne?e.airY:Ut(this.state.course,e.lastIndex).y}fire(e,t,i){e.weaponCooldown>0&&e.weaponCooldown--;const s=i&&!e.fireHeld;if(e.fireHeld=i,!s||e.fallTicks||e.weaponCooldown||e.shot||e.hitLap===e.weaponLap)return;const a=zn[e.topping].weapon,u=t.x-e.x,o=t.z-e.z,r=Un(Math.atan2(o,u)-e.heading),c=Math.abs(r)<.26,p=e.heading+(c?r:0),l=Math.cos(p),f=Math.sin(p),h=a.speed+Math.max(0,e.vx*l+e.vz*f)*.62,d=1.16*It,v=e.x+l*d,m=e.z+f*d;let g=this.height(e)+.77*It,y=a.lift;if(this.state.course===Wt){const _=this.state.terrainSeed;g=dn(_,v,m)+.68*It;const x=Math.hypot(u,o);if(c&&x>d&&x<h*xh*At+d){const w=Math.max(At,(x-d)/h);y=Dt((this.height(t)+It*.66-g)/w+2*w,-h*1.5,h*1.5)}else y+=Dt(Ss(_,e.x,e.z,p,.85),-1.5,1.5)*h}e.shot={x:v,y:g,z:m,vx:l*h,vy:y,vz:f*h,ticks:xh},e.shotFrame=this.state.frame,e.weaponCooldown=U0}updateShot(e,t){const i=e.shot;if(!i)return;if(--i.ticks<=0){e.shot=null;return}const s=zn[e.topping].weapon,a=i.vx*At,u=i.vz*At,o=i.vy*At;if(!t.fallTicks&&e.hitLap!==e.weaponLap){const c=Math.cos(t.heading),p=Math.sin(t.heading);for(const l of[-.5,.5]){const f=t.x+c*l*It-i.x,h=t.z+p*l*It-i.z,d=Dt((f*a+h*u)/(a*a+u*u),0,1),v=.51*It+s.radius,m=Math.hypot(f-a*d,h-u*d),g=i.y+o*d-this.height(t);if(!(m>v||g<.14||g>1.16*It)){e.shot=null,e.hitLap=e.weaponLap,t.weaponImpactFrame=this.state.frame,t.vx*=1-s.drag,t.vz*=1-s.drag,t.yaw+=Dt((c*i.vz-p*i.vx)*.035,-.9,.9),t.hopVelocity=Math.max(t.hopVelocity,2.8+s.radius*4);return}}}if(i.x+=a,i.z+=u,i.y+=o,i.vy-=4*At,this.state.course===Wt){(Math.hypot(i.x,i.z)>pi+1||i.y<dn(this.state.terrainSeed,i.x,i.z)+.1)&&(e.shot=null);return}const r=xs(this.state.course,i.x,i.z);r.distance<=Hi[this.state.course].width/2&&i.y<Ut(this.state.course,r.index).y&&(e.shot=null)}drive(e,t){if(e.boostCooldown>0&&e.boostCooldown--,e.boostTicks>0&&e.boostTicks--,e.fallTicks){e.boostHeld=t.boost,this.dragBack(e);return}t.boost&&!e.airborne&&!e.boostHeld&&e.boostCooldown===0&&!t.brake&&(e.boostFrame=this.state.frame,e.boostTicks=L0,e.boostCooldown=N0),e.boostHeld=t.boost,(e.hop>0||e.hopVelocity>0)&&(e.hopVelocity-=So*2.8*At,e.hop=Math.max(0,e.hop+e.hopVelocity*At),e.hop===0&&(e.hopVelocity=0));const i=e.boostTicks>0&&!t.brake,s=i?1:t.throttle,a=this.state.course,u=a===Wt,{index:o,distance:r}=u?{index:0,distance:0}:xs(a,e.x,e.z),c=Hi[a];if(e.airborne){e.x+=e.vx*At,e.z+=e.vz*At,e.heading=Un(e.heading+e.yaw*At),e.airVY-=So*At,e.airY+=e.airVY*At;const w=xs(a,e.x,e.z),S=Ut(a,w.index).y;e.airY<=S&&(e.airborne=!1,e.airY=S,w.distance>c.width/2+.62?this.startRecovery(e):(e.landingFrame=this.state.frame,e.hopVelocity=Math.max(e.hopVelocity,Dt(-e.airVY*.66,0,2.8))),e.airVY=0);return}const p=r>c.width/2,l=Math.cos(e.heading),f=Math.sin(e.heading),h=e.vx*l+e.vz*f,d=-e.vx*f+e.vz*l;e.steer+=(t.steer*(.65-.24*Dt(Math.abs(h)/14,0,1))-e.steer)*.24;let v=-h*(p?2.1:.115)-h*Math.abs(h)*.012,m=-d*.24;i&&(v+=6.4);let g=0;const y=t.brake?.17:s*(i?.145:.11);for(const w of[1,-1]){const S=w===1?e.steer:0,E=Math.cos(S),D=Math.sin(S),C=w*ya/2;for(const b of[-1,1]){const M=b*xa,P=h-e.yaw*M,U=d+e.yaw*C,O=P*E+U*D,A=-P*D+U*E,R=hs*So*(.25-w*y/2)*c.grip*(p?.55:1.98);let z=w===-1===e.rear?s*(i?13.5:8.6)*(u?1.18:1)*Dt(1-Math.abs(O)/(i?31:23),0,1):0;t.brake&&(z=-Dt(O*8,-R,R));let W=-A*6.8;const re=Math.hypot(z,W);re>R&&(z*=R/re,W*=R/re);const ae=z*E-W*D,te=z*D+W*E;v+=ae,m+=te,g+=C*te-M*ae}}if(u){const w=this.state.terrainSeed,S=Ss(w,e.x,e.z,e.heading,.7),E=Ss(w,e.x,e.z,e.heading+Math.PI/2,.7);v-=hs*Dt(S*2.1,-2.8,2.8),m-=hs*Dt(E*1.4,-1.8,1.8)}else{const w=Ut(a,o-1),S=Ut(a,o+1),E=Math.hypot(S.x-w.x,S.z-w.z),D=-So*(S.y-w.y)/E,C=Un(S.heading-e.heading);v+=hs*D*Math.cos(C),m+=hs*D*Math.sin(C)}if(e.vx+=(v*l-m*f)/hs*At,e.vz+=(v*f+m*l)/hs*At,e.yaw+=g/(.42*It**2)*At,e.heading=Un(e.heading+e.yaw*At),e.x+=e.vx*At,e.z+=e.vz*At,e.wheel=(e.wheel+h/qd*At)%(2*Math.PI),u)return;const _=xs(a,e.x,e.z),x=(_.index-e.lastIndex+Lt*1.5)%Lt-Lt/2;if(_.distance>c.width/2+.62||Math.abs(x)>=10){this.startRecovery(e);return}for(const w of c.ramps){if(p||o>=w.crest||_.index<w.crest||_.index-o>3)continue;const S=Ut(a,w.crest),E=Ut(a,w.crest-3),D=(S.y-E.y)/Math.hypot(S.x-E.x,S.z-E.z),C=e.vx*Math.cos(S.heading)+e.vz*Math.sin(S.heading);if(!(C<3)){e.airborne=!0,e.airY=S.y,e.airVY=C*D,e.takeoffFrame=this.state.frame;break}}}startRecovery(e){e.fallTicks=Kr,e.fallFrame=this.state.frame,e.boostTicks=0,e.airborne=!1}dragBack(e){const t=Ut(this.state.course,e.safeIndex),i=--e.fallTicks,s=Kr-i;if(s<=9){e.x+=e.vx*At*.38,e.z+=e.vz*At*.38,e.vx*=.81,e.vz*=.81,e.heading=Un(e.heading+(e.yaw+1.25)*At);return}const a=.42+.58*Math.sin(s*.48)**2,u=Dt(a/(Math.max(1,i)*.62),0,1);e.x+=(t.x-e.x)*u,e.z+=(t.z-e.z)*u;const o=Math.sin(s*.33)*.53*i/Kr;e.heading=Un(e.heading+Un(t.heading+o-e.heading)*Math.max(.08,u)),e.vx=0,e.vz=0,e.yaw=0,e.hop=0,e.hopVelocity=0,e.steer=0,i===0&&(e.x=t.x,e.z=t.z,e.heading=t.heading,e.recoveryFrame=this.state.frame)}collide(e,t){if(e.fallTicks||t.fallTicks||e.recoveryFrame===this.state.frame||t.recoveryFrame===this.state.frame||(this.state.course===Wt||e.airborne||t.airborne)&&Math.abs(this.height(e)-this.height(t))>.8)return;const i=.51*It;for(const s of[-.49*It,.49*It])for(const a of[-.49*It,.49*It]){const u=t.x+Math.cos(t.heading)*a-e.x-Math.cos(e.heading)*s,o=t.z+Math.sin(t.heading)*a-e.z-Math.sin(e.heading)*s,r=Math.hypot(u,o);if(r>=i*2)continue;const c=r>1e-6?u/r:1,p=r>1e-6?o/r:0,l=(i*2-r)*.5;e.x-=c*l,e.z-=p*l,t.x+=c*l,t.z+=p*l;const f=(e.vx-t.vx)*c+(e.vz-t.vz)*p;if(f<=0)continue;const h=f*.62;if(h>.29){e.impactFrame=t.impactFrame=this.state.frame;const d=Dt(2.35+h*.85,2.6,5.45);e.hopVelocity=Math.max(e.hopVelocity,d),t.hopVelocity=Math.max(t.hopVelocity,d)}e.vx-=c*h,e.vz-=p*h,t.vx+=c*h,t.vz+=p*h,e.yaw-=s*h*(Math.cos(e.heading)*p-Math.sin(e.heading)*c),t.yaw+=a*h*(Math.cos(t.heading)*p-Math.sin(t.heading)*c)}}}const Mh=[["boost","boostFrame"],["impact","impactFrame"],["fall","fallFrame"],["recovery","recoveryFrame"],["takeoff","takeoffFrame"],["landing","landingFrame"],["shot","shotFrame"],["splat","weaponImpactFrame"]];class O0{constructor(){ke(this,"context");ke(this,"bus");ke(this,"noise");ke(this,"motor");ke(this,"motorGain");ke(this,"grit");ke(this,"gritFilter");ke(this,"heard",Mh.map(()=>0));ke(this,"countdown",0);ke(this,"lastFrame",0);ke(this,"lastPhase","lobby");ke(this,"lap",0);const e=this.context=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-16,this.bus=e.createGain(),this.bus.gain.value=.55,this.bus.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);const i=this.noise.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;this.motor=e.createOscillator(),this.motor.type="triangle",this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motor.connect(this.motorGain).connect(this.bus),this.motor.start();const s=e.createBufferSource();s.buffer=this.noise,s.loop=!0,this.grit=e.createGain(),this.grit.gain.value=0,this.gritFilter=e.createBiquadFilter(),this.gritFilter.type="bandpass",s.connect(this.gritFilter).connect(this.grit).connect(this.bus),s.start()}resume(){this.context.resume().catch(()=>{})}mute(e){this.bus.gain.setTargetAtTime(e?0:.55,this.context.currentTime,.035)}reset(){this.heard.fill(0),this.lastFrame=0,this.lastPhase="lobby",this.countdown=0,this.lap=0}update(e,t,i){if(this.context.state!=="running")return;const s=this.context.currentTime,a=e.cars[i],u=e.phase==="race"&&a.fallTicks>0,o=e.phase==="race"&&!u,r=o?Math.hypot(a.vx,a.vz):0,c=Math.abs(-a.vx*Math.sin(a.heading)+a.vz*Math.cos(a.heading));if(this.motor.frequency.setTargetAtTime(69+r*14+(a.boostTicks?44:0),s,.045),this.motorGain.gain.setTargetAtTime(o?.019+Math.min(r*.008,.11):0,s,.09),this.gritFilter.frequency.setTargetAtTime(u?560+Math.abs(Math.sin(a.fallTicks*.48))*640:360+r*52+c*80,s,.07),this.grit.gain.setTargetAtTime(u?.043+Math.abs(Math.sin(a.fallTicks*.48))*.11:o?Math.min(r*.005+c*.032,.22):0,s,.055),!!t){if(t.frame<this.lastFrame&&this.reset(),t.phase==="countdown"){const p=Math.max(1,Math.ceil((180-t.courseTime)/60));p!==this.countdown&&(this.tone(440,440,.14,.25,"square"),this.countdown=p)}else t.phase==="race"&&this.lastPhase==="countdown"&&this.tone(880,880,.3,.23,"square"),this.countdown=0;if(t.phase==="race"&&t.course!==Wt){const p=Math.max(0,Math.floor(t.cars[i].progress/Lt));p>this.lap&&(this.tone(430,630,.16,.13,"triangle"),this.tone(620,940,.17,.11,"triangle",.11),this.lap=p)}else t.phase==="lobby"&&(this.lap=0);this.lastPhase=t.phase,this.lastFrame=t.frame;for(const[p,[l,f]]of Mh.entries()){const h=Math.max(...t.cars.map(g=>g[f]));if(h<=this.heard[p]||(this.heard[p]=h,t.frame-h>45))continue;const d=t.cars[i][f]===h?1:.48,v=t.cars.findIndex(g=>g[f]===h),m=t.cars[l==="splat"?1-v:v].topping;this.play(l,Dt(d,0,1),t.course,m)}}}tone(e,t,i,s,a,u=0){const o=this.context,r=o.currentTime+u,c=o.createOscillator(),p=o.createGain();c.type=a,c.frequency.setValueAtTime(e,r),c.frequency.exponentialRampToValueAtTime(t,r+i),p.gain.setValueAtTime(Math.max(.001,s),r),p.gain.exponentialRampToValueAtTime(.001,r+i),c.connect(p).connect(this.bus),c.start(r),c.stop(r+i)}burst(e,t,i,s=0){const a=this.context,u=a.currentTime+s,o=a.createBufferSource(),r=a.createBiquadFilter(),c=a.createGain();o.buffer=this.noise,r.type="bandpass",r.frequency.value=e,r.Q.value=.8,c.gain.setValueAtTime(i,u),c.gain.exponentialRampToValueAtTime(.001,u+t),o.connect(r).connect(c).connect(this.bus),o.start(u,Math.random()*.2,t)}play(e,t,i,s){const a=[1250,490,1680,690][i];switch(e){case"boost":this.tone(78,365,.48,.22*t,"sawtooth"),this.tone(430,780,.19,.11*t,"triangle",.1),this.burst(930,.29,.27*t);break;case"impact":this.tone(162,51,.23,.32*t,"triangle"),this.burst(a,.16,.58*t),this.tone(710,230,.14,.12*t,"square",.045),this.tone(260,430,.1,.09*t,"sine",.14);break;case"fall":this.burst(a,.17,.38*t),this.tone(175,76,.16,.2*t,"triangle"),this.burst(a*.65,.17,.21*t,.2);break;case"takeoff":this.tone(210,510,.18,.13*t,"triangle"),this.burst(1600,.12,.13*t);break;case"landing":this.tone(110,47,.19,.22*t,"triangle"),this.burst(a,.14,.32*t);break;case"shot":{const u=[620,260,480,710,340,860][s];this.tone(u,u*(s===4?1.48:.58),.17,.17*t,"triangle"),this.burst(700+170*s,.105,.23*t);break}case"splat":this.burst(450+150*s,.19,.42*t),this.tone(124+s*24,57,.21,.25*t,"triangle");break;case"recovery":this.burst(660,.13,.31*t),this.tone(150,310,.17,.27*t,"triangle"),this.tone(480,750,.16,.16*t,"square",.08);break}}dispose(){this.context.close().catch(()=>{})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yu="169",F0=0,Sh=1,B0=2,ep=1,tp=2,Li=3,as=0,wn=1,Zn=2,en=0,sr=1,wh=2,Eh=3,Th=4,np=5,Qn=100,z0=101,k0=102,V0=103,H0=104,kr=200,G0=201,W0=202,j0=203,fc=204,dc=205,pc=206,X0=207,mc=208,$0=209,Y0=210,q0=211,K0=212,J0=213,Z0=214,gc=0,vc=1,_c=2,cr=3,yc=4,xc=5,bc=6,Mc=7,ip=0,Q0=1,ev=2,ss=0,sp=1,rp=2,op=3,xu=4,tv=5,ap=6,lp=7,cp=300,ur=301,hr=302,wa=303,Sc=304,Wa=306,ls=1e3,ki=1001,wc=1002,nn=1003,nv=1004,wo=1005,pn=1006,gl=1007,ts=1008,xi=1009,up=1010,hp=1011,co=1012,bu=1013,Cs=1014,In=1015,Sn=1016,Mu=1017,Su=1018,Ps=1020,fp=35902,dp=1021,pp=1022,Vn=1023,mp=1024,gp=1025,rr=1026,Rs=1027,wu=1028,Eu=1029,vp=1030,Tu=1031,Au=1033,na=33776,ia=33777,sa=33778,ra=33779,Ec=35840,Tc=35841,Ac=35842,Cc=35843,Pc=36196,Rc=37492,Dc=37496,Ic=37808,Lc=37809,Nc=37810,Uc=37811,Oc=37812,Fc=37813,Bc=37814,zc=37815,kc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,jc=37821,oa=36492,Xc=36494,$c=36495,_p=36283,Yc=36284,qc=36285,Kc=36286,iv=3200,Cu=3201,Pu=0,sv=1,es="",Jn="srgb",Wi="srgb-linear",Ru="display-p3",ja="display-p3-linear",Ea="linear",Ct="srgb",Ta="rec709",Aa="p3",Bs=7680,Ah=519,rv=512,ov=513,av=514,yp=515,lv=516,cv=517,uv=518,hv=519,Ch=35044,Ph="300 es",Vi=2e3,Ca=2001;class mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,u=s.length;a<u;a++)s[a].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rh=1234567;const Jr=Math.PI/180,uo=180/Math.PI;function gr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function Du(n,e){return(n%e+e)%e}function fv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dv(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function pv(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function mv(n,e=1){return e-Math.abs(Du(n,e*2)-e)}function gv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _v(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yv(n,e){return n+Math.random()*(e-n)}function xv(n){return n*(.5-Math.random())}function bv(n){n!==void 0&&(Rh=n);let e=Rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mv(n){return n*Jr}function Sv(n){return n*uo}function wv(n){return(n&n-1)===0&&n!==0}function Ev(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Av(n,e,t,i,s){const a=Math.cos,u=Math.sin,o=a(t/2),r=u(t/2),c=a((e+i)/2),p=u((e+i)/2),l=a((e-i)/2),f=u((e-i)/2),h=a((i-e)/2),d=u((i-e)/2);switch(s){case"XYX":n.set(o*p,r*l,r*f,o*c);break;case"YZY":n.set(r*f,o*p,r*l,o*c);break;case"ZXZ":n.set(r*l,r*f,o*p,o*c);break;case"XZX":n.set(o*p,r*d,r*h,o*c);break;case"YXY":n.set(r*h,o*p,r*d,o*c);break;case"ZYZ":n.set(r*d,r*h,o*p,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Cv={DEG2RAD:Jr,RAD2DEG:uo,generateUUID:gr,clamp:Xt,euclideanModulo:Du,mapLinear:fv,inverseLerp:dv,lerp:Zr,damp:pv,pingpong:mv,smoothstep:gv,smootherstep:vv,randInt:_v,randFloat:yv,randFloatSpread:xv,seededRandom:bv,degToRad:Mv,radToDeg:Sv,isPowerOfTwo:wv,ceilPowerOfTwo:Ev,floorPowerOfTwo:Tv,setQuaternionFromProperEuler:Av,normalize:_n,denormalize:tr};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,u=this.y-e.y;return this.x=a*i-u*s+e.x,this.y=a*s+u*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,i,s,a,u,o,r,c){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,u,o,r,c)}set(e,t,i,s,a,u,o,r,c){const p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=a,p[5]=r,p[6]=i,p[7]=u,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,u=i[0],o=i[3],r=i[6],c=i[1],p=i[4],l=i[7],f=i[2],h=i[5],d=i[8],v=s[0],m=s[3],g=s[6],y=s[1],_=s[4],x=s[7],w=s[2],S=s[5],E=s[8];return a[0]=u*v+o*y+r*w,a[3]=u*m+o*_+r*S,a[6]=u*g+o*x+r*E,a[1]=c*v+p*y+l*w,a[4]=c*m+p*_+l*S,a[7]=c*g+p*x+l*E,a[2]=f*v+h*y+d*w,a[5]=f*m+h*_+d*S,a[8]=f*g+h*x+d*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],u=e[4],o=e[5],r=e[6],c=e[7],p=e[8];return t*u*p-t*o*c-i*a*p+i*o*r+s*a*c-s*u*r}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],u=e[4],o=e[5],r=e[6],c=e[7],p=e[8],l=p*u-o*c,f=o*r-p*a,h=c*a-u*r,d=t*l+i*f+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/d;return e[0]=l*v,e[1]=(s*c-p*i)*v,e[2]=(o*i-s*u)*v,e[3]=f*v,e[4]=(p*t-s*r)*v,e[5]=(s*a-o*t)*v,e[6]=h*v,e[7]=(i*r-c*t)*v,e[8]=(u*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,u,o){const r=Math.cos(a),c=Math.sin(a);return this.set(i*r,i*c,-i*(r*u+c*o)+u+e,-s*c,s*r,-s*(-c*u+r*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vl=new ut;function xp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pv(){const n=Pa("canvas");return n.style.display="block",n}const Dh={};function aa(n){n in Dh||(Dh[n]=!0,console.warn(n))}function Rv(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Dv(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Iv(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ih=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lh=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ar={[Wi]:{transfer:Ea,primaries:Ta,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Jn]:{transfer:Ct,primaries:Ta,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ja]:{transfer:Ea,primaries:Aa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Lh),fromReference:n=>n.applyMatrix3(Ih)},[Ru]:{transfer:Ct,primaries:Aa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Lh),fromReference:n=>n.applyMatrix3(Ih).convertLinearToSRGB()}},Lv=new Set([Wi,ja]),gt={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Lv.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Ar[e].toReference,s=Ar[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ar[n].primaries},getTransfer:function(n){return n===es?Ea:Ar[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Ar[e].luminanceCoefficients)}};function or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _l(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zs;class Nv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=Pa("canvas")),zs.width=e.width,zs.height=e.height;const i=zs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let u=0;u<a.length;u++)a[u]=or(a[u]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uv=0;class bp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let u=0,o=s.length;u<o;u++)s[u].isDataTexture?a.push(yl(s[u].image)):a.push(yl(s[u]))}else a=yl(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ov=0;class gn extends mr{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,i=ki,s=ki,a=pn,u=ts,o=Vn,r=xi,c=gn.DEFAULT_ANISOTROPY,p=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=gr(),this.name="",this.source=new bp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=u,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=r,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=cp;gn.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,s=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,u=e.elements;return this.x=u[0]*t+u[4]*i+u[8]*s+u[12]*a,this.y=u[1]*t+u[5]*i+u[9]*s+u[13]*a,this.z=u[2]*t+u[6]*i+u[10]*s+u[14]*a,this.w=u[3]*t+u[7]*i+u[11]*s+u[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const r=e.elements,c=r[0],p=r[4],l=r[8],f=r[1],h=r[5],d=r[9],v=r[2],m=r[6],g=r[10];if(Math.abs(p-f)<.01&&Math.abs(l-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(p+f)<.1&&Math.abs(l+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,x=(h+1)/2,w=(g+1)/2,S=(p+f)/4,E=(l+v)/4,D=(d+m)/4;return _>x&&_>w?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=S/i,a=E/i):x>w?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=S/s,a=D/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=E/a,s=D/a),this.set(i,s,a,t),this}let y=Math.sqrt((m-d)*(m-d)+(l-v)*(l-v)+(f-p)*(f-p));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(l-v)/y,this.z=(f-p)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fv extends mr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const u=i.count;for(let o=0;o<u;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Fv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Mp extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bv extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class go{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,u,o){let r=i[s+0],c=i[s+1],p=i[s+2],l=i[s+3];const f=a[u+0],h=a[u+1],d=a[u+2],v=a[u+3];if(o===0){e[t+0]=r,e[t+1]=c,e[t+2]=p,e[t+3]=l;return}if(o===1){e[t+0]=f,e[t+1]=h,e[t+2]=d,e[t+3]=v;return}if(l!==v||r!==f||c!==h||p!==d){let m=1-o;const g=r*f+c*h+p*d+l*v,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const w=Math.sqrt(_),S=Math.atan2(w,g*y);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}const x=o*y;if(r=r*m+f*x,c=c*m+h*x,p=p*m+d*x,l=l*m+v*x,m===1-o){const w=1/Math.sqrt(r*r+c*c+p*p+l*l);r*=w,c*=w,p*=w,l*=w}}e[t]=r,e[t+1]=c,e[t+2]=p,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,s,a,u){const o=i[s],r=i[s+1],c=i[s+2],p=i[s+3],l=a[u],f=a[u+1],h=a[u+2],d=a[u+3];return e[t]=o*d+p*l+r*h-c*f,e[t+1]=r*d+p*f+c*l-o*h,e[t+2]=c*d+p*h+o*f-r*l,e[t+3]=p*d-o*l-r*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,u=e._order,o=Math.cos,r=Math.sin,c=o(i/2),p=o(s/2),l=o(a/2),f=r(i/2),h=r(s/2),d=r(a/2);switch(u){case"XYZ":this._x=f*p*l+c*h*d,this._y=c*h*l-f*p*d,this._z=c*p*d+f*h*l,this._w=c*p*l-f*h*d;break;case"YXZ":this._x=f*p*l+c*h*d,this._y=c*h*l-f*p*d,this._z=c*p*d-f*h*l,this._w=c*p*l+f*h*d;break;case"ZXY":this._x=f*p*l-c*h*d,this._y=c*h*l+f*p*d,this._z=c*p*d+f*h*l,this._w=c*p*l-f*h*d;break;case"ZYX":this._x=f*p*l-c*h*d,this._y=c*h*l+f*p*d,this._z=c*p*d-f*h*l,this._w=c*p*l+f*h*d;break;case"YZX":this._x=f*p*l+c*h*d,this._y=c*h*l+f*p*d,this._z=c*p*d-f*h*l,this._w=c*p*l-f*h*d;break;case"XZY":this._x=f*p*l-c*h*d,this._y=c*h*l-f*p*d,this._z=c*p*d+f*h*l,this._w=c*p*l+f*h*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],u=t[1],o=t[5],r=t[9],c=t[2],p=t[6],l=t[10],f=i+o+l;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(p-r)*h,this._y=(a-c)*h,this._z=(u-s)*h}else if(i>o&&i>l){const h=2*Math.sqrt(1+i-o-l);this._w=(p-r)/h,this._x=.25*h,this._y=(s+u)/h,this._z=(a+c)/h}else if(o>l){const h=2*Math.sqrt(1+o-i-l);this._w=(a-c)/h,this._x=(s+u)/h,this._y=.25*h,this._z=(r+p)/h}else{const h=2*Math.sqrt(1+l-i-o);this._w=(u-s)/h,this._x=(a+c)/h,this._y=(r+p)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,u=e._w,o=t._x,r=t._y,c=t._z,p=t._w;return this._x=i*p+u*o+s*c-a*r,this._y=s*p+u*r+a*o-i*c,this._z=a*p+u*c+i*r-s*o,this._w=u*p-i*o-s*r-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,u=this._w;let o=u*e._w+i*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=u,this._x=i,this._y=s,this._z=a,this;const r=1-o*o;if(r<=Number.EPSILON){const h=1-t;return this._w=h*u+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*a+t*this._z,this.normalize(),this}const c=Math.sqrt(r),p=Math.atan2(c,o),l=Math.sin((1-t)*p)/c,f=Math.sin(t*p)/c;return this._w=u*l+this._w*f,this._x=i*l+this._x*f,this._y=s*l+this._y*f,this._z=a*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,i=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,u=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*u,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*u,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*u,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,u=e.y,o=e.z,r=e.w,c=2*(u*s-o*i),p=2*(o*t-a*s),l=2*(a*i-u*t);return this.x=t+r*c+u*l-o*p,this.y=i+r*p+o*c-a*l,this.z=s+r*l+a*p-u*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,u=t.x,o=t.y,r=t.z;return this.x=s*r-a*o,this.y=a*u-i*r,this.z=i*o-s*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new J,Nh=new go;class Is{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let u=0,o=a.count;u<o;u++)e.isMesh===!0?e.getVertexPosition(u,Xn):Xn.fromBufferAttribute(a,u),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Eo.copy(i.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}const s=e.children;for(let a=0,u=s.length;a<u;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),To.subVectors(this.max,Cr),ks.subVectors(e.a,Cr),Vs.subVectors(e.b,Cr),Hs.subVectors(e.c,Cr),Xi.subVectors(Vs,ks),$i.subVectors(Hs,Vs),fs.subVectors(ks,Hs);let t=[0,-Xi.z,Xi.y,0,-$i.z,$i.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,$i.z,0,-$i.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-$i.y,$i.x,0,-fs.y,fs.x,0];return!bl(t,ks,Vs,Hs,To)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,ks,Vs,Hs,To))?!1:(Ao.crossVectors(Xi,$i),t=[Ao.x,Ao.y,Ao.z],bl(t,ks,Vs,Hs,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ti=[new J,new J,new J,new J,new J,new J,new J,new J],Xn=new J,Eo=new Is,ks=new J,Vs=new J,Hs=new J,Xi=new J,$i=new J,fs=new J,Cr=new J,To=new J,Ao=new J,ds=new J;function bl(n,e,t,i,s){for(let a=0,u=n.length-3;a<=u;a+=3){ds.fromArray(n,a);const o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),r=e.dot(ds),c=t.dot(ds),p=i.dot(ds);if(Math.max(-Math.max(r,c,p),Math.min(r,c,p))>o)return!1}return!0}const zv=new Is,Pr=new J,Ml=new J;class vr{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zv.setFromPoints(e).getCenter(i);let s=0;for(let a=0,u=e.length;a<u;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);const t=Pr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Ml)),this.expandByPoint(Pr.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ai=new J,Sl=new J,Co=new J,Yi=new J,wl=new J,Po=new J,El=new J;class Sp{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sl.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Sl);const a=e.distanceTo(t)*.5,u=-this.direction.dot(Co),o=Yi.dot(this.direction),r=-Yi.dot(Co),c=Yi.lengthSq(),p=Math.abs(1-u*u);let l,f,h,d;if(p>0)if(l=u*r-o,f=u*o-r,d=a*p,l>=0)if(f>=-d)if(f<=d){const v=1/p;l*=v,f*=v,h=l*(l+u*f+2*o)+f*(u*l+f+2*r)+c}else f=a,l=Math.max(0,-(u*f+o)),h=-l*l+f*(f+2*r)+c;else f=-a,l=Math.max(0,-(u*f+o)),h=-l*l+f*(f+2*r)+c;else f<=-d?(l=Math.max(0,-(-u*a+o)),f=l>0?-a:Math.min(Math.max(-a,-r),a),h=-l*l+f*(f+2*r)+c):f<=d?(l=0,f=Math.min(Math.max(-a,-r),a),h=f*(f+2*r)+c):(l=Math.max(0,-(u*a+o)),f=l>0?a:Math.min(Math.max(-a,-r),a),h=-l*l+f*(f+2*r)+c);else f=u>0?-a:a,l=Math.max(0,-(u*f+o)),h=-l*l+f*(f+2*r)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Sl).addScaledVector(Co,f),h}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);const i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,a=e.radius*e.radius;if(s>a)return null;const u=Math.sqrt(a-s),o=i-u,r=i+u;return r<0?null:o<0?this.at(r,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,u,o,r;const c=1/this.direction.x,p=1/this.direction.y,l=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),p>=0?(a=(e.min.y-f.y)*p,u=(e.max.y-f.y)*p):(a=(e.max.y-f.y)*p,u=(e.min.y-f.y)*p),i>u||a>s||((a>i||isNaN(i))&&(i=a),(u<s||isNaN(s))&&(s=u),l>=0?(o=(e.min.z-f.z)*l,r=(e.max.z-f.z)*l):(o=(e.max.z-f.z)*l,r=(e.min.z-f.z)*l),i>r||o>s)||((o>i||i!==i)&&(i=o),(r<s||s!==s)&&(s=r),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,s,a){wl.subVectors(t,e),Po.subVectors(i,e),El.crossVectors(wl,Po);let u=this.direction.dot(El),o;if(u>0){if(s)return null;o=1}else if(u<0)o=-1,u=-u;else return null;Yi.subVectors(this.origin,e);const r=o*this.direction.dot(Po.crossVectors(Yi,Po));if(r<0)return null;const c=o*this.direction.dot(wl.cross(Yi));if(c<0||r+c>u)return null;const p=-o*Yi.dot(El);return p<0?null:this.at(p/u,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,s,a,u,o,r,c,p,l,f,h,d,v,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,u,o,r,c,p,l,f,h,d,v,m)}set(e,t,i,s,a,u,o,r,c,p,l,f,h,d,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=a,g[5]=u,g[9]=o,g[13]=r,g[2]=c,g[6]=p,g[10]=l,g[14]=f,g[3]=h,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),a=1/Gs.setFromMatrixColumn(e,1).length(),u=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*u,t[9]=i[9]*u,t[10]=i[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,u=Math.cos(i),o=Math.sin(i),r=Math.cos(s),c=Math.sin(s),p=Math.cos(a),l=Math.sin(a);if(e.order==="XYZ"){const f=u*p,h=u*l,d=o*p,v=o*l;t[0]=r*p,t[4]=-r*l,t[8]=c,t[1]=h+d*c,t[5]=f-v*c,t[9]=-o*r,t[2]=v-f*c,t[6]=d+h*c,t[10]=u*r}else if(e.order==="YXZ"){const f=r*p,h=r*l,d=c*p,v=c*l;t[0]=f+v*o,t[4]=d*o-h,t[8]=u*c,t[1]=u*l,t[5]=u*p,t[9]=-o,t[2]=h*o-d,t[6]=v+f*o,t[10]=u*r}else if(e.order==="ZXY"){const f=r*p,h=r*l,d=c*p,v=c*l;t[0]=f-v*o,t[4]=-u*l,t[8]=d+h*o,t[1]=h+d*o,t[5]=u*p,t[9]=v-f*o,t[2]=-u*c,t[6]=o,t[10]=u*r}else if(e.order==="ZYX"){const f=u*p,h=u*l,d=o*p,v=o*l;t[0]=r*p,t[4]=d*c-h,t[8]=f*c+v,t[1]=r*l,t[5]=v*c+f,t[9]=h*c-d,t[2]=-c,t[6]=o*r,t[10]=u*r}else if(e.order==="YZX"){const f=u*r,h=u*c,d=o*r,v=o*c;t[0]=r*p,t[4]=v-f*l,t[8]=d*l+h,t[1]=l,t[5]=u*p,t[9]=-o*p,t[2]=-c*p,t[6]=h*l+d,t[10]=f-v*l}else if(e.order==="XZY"){const f=u*r,h=u*c,d=o*r,v=o*c;t[0]=r*p,t[4]=-l,t[8]=c*p,t[1]=f*l+v,t[5]=u*p,t[9]=h*l-d,t[2]=d*l-h,t[6]=o*p,t[10]=v*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kv,e,Vv)}lookAt(e,t,i){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),qi.crossVectors(i,Pn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),qi.crossVectors(i,Pn)),qi.normalize(),Ro.crossVectors(Pn,qi),s[0]=qi.x,s[4]=Ro.x,s[8]=Pn.x,s[1]=qi.y,s[5]=Ro.y,s[9]=Pn.y,s[2]=qi.z,s[6]=Ro.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,u=i[0],o=i[4],r=i[8],c=i[12],p=i[1],l=i[5],f=i[9],h=i[13],d=i[2],v=i[6],m=i[10],g=i[14],y=i[3],_=i[7],x=i[11],w=i[15],S=s[0],E=s[4],D=s[8],C=s[12],b=s[1],M=s[5],P=s[9],U=s[13],O=s[2],A=s[6],R=s[10],F=s[14],z=s[3],W=s[7],re=s[11],ae=s[15];return a[0]=u*S+o*b+r*O+c*z,a[4]=u*E+o*M+r*A+c*W,a[8]=u*D+o*P+r*R+c*re,a[12]=u*C+o*U+r*F+c*ae,a[1]=p*S+l*b+f*O+h*z,a[5]=p*E+l*M+f*A+h*W,a[9]=p*D+l*P+f*R+h*re,a[13]=p*C+l*U+f*F+h*ae,a[2]=d*S+v*b+m*O+g*z,a[6]=d*E+v*M+m*A+g*W,a[10]=d*D+v*P+m*R+g*re,a[14]=d*C+v*U+m*F+g*ae,a[3]=y*S+_*b+x*O+w*z,a[7]=y*E+_*M+x*A+w*W,a[11]=y*D+_*P+x*R+w*re,a[15]=y*C+_*U+x*F+w*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],u=e[1],o=e[5],r=e[9],c=e[13],p=e[2],l=e[6],f=e[10],h=e[14],d=e[3],v=e[7],m=e[11],g=e[15];return d*(+a*r*l-s*c*l-a*o*f+i*c*f+s*o*h-i*r*h)+v*(+t*r*h-t*c*f+a*u*f-s*u*h+s*c*p-a*r*p)+m*(+t*c*l-t*o*h-a*u*l+i*u*h+a*o*p-i*c*p)+g*(-s*o*p-t*r*l+t*o*f+s*u*l-i*u*f+i*r*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],u=e[4],o=e[5],r=e[6],c=e[7],p=e[8],l=e[9],f=e[10],h=e[11],d=e[12],v=e[13],m=e[14],g=e[15],y=l*m*c-v*f*c+v*r*h-o*m*h-l*r*g+o*f*g,_=d*f*c-p*m*c-d*r*h+u*m*h+p*r*g-u*f*g,x=p*v*c-d*l*c+d*o*h-u*v*h-p*o*g+u*l*g,w=d*l*r-p*v*r-d*o*f+u*v*f+p*o*m-u*l*m,S=t*y+i*_+s*x+a*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=y*E,e[1]=(v*f*a-l*m*a-v*s*h+i*m*h+l*s*g-i*f*g)*E,e[2]=(o*m*a-v*r*a+v*s*c-i*m*c-o*s*g+i*r*g)*E,e[3]=(l*r*a-o*f*a-l*s*c+i*f*c+o*s*h-i*r*h)*E,e[4]=_*E,e[5]=(p*m*a-d*f*a+d*s*h-t*m*h-p*s*g+t*f*g)*E,e[6]=(d*r*a-u*m*a-d*s*c+t*m*c+u*s*g-t*r*g)*E,e[7]=(u*f*a-p*r*a+p*s*c-t*f*c-u*s*h+t*r*h)*E,e[8]=x*E,e[9]=(d*l*a-p*v*a-d*i*h+t*v*h+p*i*g-t*l*g)*E,e[10]=(u*v*a-d*o*a+d*i*c-t*v*c-u*i*g+t*o*g)*E,e[11]=(p*o*a-u*l*a-p*i*c+t*l*c+u*i*h-t*o*h)*E,e[12]=w*E,e[13]=(p*v*s-d*l*s+d*i*f-t*v*f-p*i*m+t*l*m)*E,e[14]=(d*o*s-u*v*s-d*i*r+t*v*r+u*i*m-t*o*m)*E,e[15]=(u*l*s-p*o*s+p*i*r-t*l*r-u*i*f+t*o*f)*E,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,u=e.x,o=e.y,r=e.z,c=a*u,p=a*o;return this.set(c*u+i,c*o-s*r,c*r+s*o,0,c*o+s*r,p*o+i,p*r-s*u,0,c*r-s*o,p*r+s*u,a*r*r+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,u){return this.set(1,i,a,0,e,1,u,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,u=t._y,o=t._z,r=t._w,c=a+a,p=u+u,l=o+o,f=a*c,h=a*p,d=a*l,v=u*p,m=u*l,g=o*l,y=r*c,_=r*p,x=r*l,w=i.x,S=i.y,E=i.z;return s[0]=(1-(v+g))*w,s[1]=(h+x)*w,s[2]=(d-_)*w,s[3]=0,s[4]=(h-x)*S,s[5]=(1-(f+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(d+_)*E,s[9]=(m-y)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=Gs.set(s[0],s[1],s[2]).length();const u=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);const c=1/a,p=1/u,l=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=p,$n.elements[5]*=p,$n.elements[6]*=p,$n.elements[8]*=l,$n.elements[9]*=l,$n.elements[10]*=l,t.setFromRotationMatrix($n),i.x=a,i.y=u,i.z=o,this}makePerspective(e,t,i,s,a,u,o=Vi){const r=this.elements,c=2*a/(t-e),p=2*a/(i-s),l=(t+e)/(t-e),f=(i+s)/(i-s);let h,d;if(o===Vi)h=-(u+a)/(u-a),d=-2*u*a/(u-a);else if(o===Ca)h=-u/(u-a),d=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return r[0]=c,r[4]=0,r[8]=l,r[12]=0,r[1]=0,r[5]=p,r[9]=f,r[13]=0,r[2]=0,r[6]=0,r[10]=h,r[14]=d,r[3]=0,r[7]=0,r[11]=-1,r[15]=0,this}makeOrthographic(e,t,i,s,a,u,o=Vi){const r=this.elements,c=1/(t-e),p=1/(i-s),l=1/(u-a),f=(t+e)*c,h=(i+s)*p;let d,v;if(o===Vi)d=(u+a)*l,v=-2*l;else if(o===Ca)d=a*l,v=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return r[0]=2*c,r[4]=0,r[8]=0,r[12]=-f,r[1]=0,r[5]=2*p,r[9]=0,r[13]=-h,r[2]=0,r[6]=0,r[10]=v,r[14]=-d,r[3]=0,r[7]=0,r[11]=0,r[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gs=new J,$n=new pt,kv=new J(0,0,0),Vv=new J(1,1,1),qi=new J,Ro=new J,Pn=new J,Uh=new pt,Oh=new go;class bi{constructor(e=0,t=0,i=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],u=s[4],o=s[8],r=s[1],c=s[5],p=s[9],l=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,h),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(r,c)):(this._y=Math.atan2(-l,a),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,h),this._z=Math.atan2(-u,c)):(this._y=0,this._z=Math.atan2(r,a));break;case"ZYX":this._y=Math.asin(-Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(r,a)):(this._x=0,this._z=Math.atan2(-u,c));break;case"YZX":this._z=Math.asin(Xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-l,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-p,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class wp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hv=0;const Fh=new J,Ws=new go,Ci=new pt,Do=new J,Rr=new J,Gv=new J,Wv=new go,Bh=new J(1,0,0),zh=new J(0,1,0),kh=new J(0,0,1),Vh={type:"added"},jv={type:"removed"},js={type:"childadded",child:null},Tl={type:"childremoved",child:null};class Vt extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new J,t=new bi,i=new go,s=new J(1,1,1);function a(){i.setFromEuler(t,!1)}function u(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new ut}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Do.copy(e):Do.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Rr,Do,this.up):Ci.lookAt(Do,Rr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jv),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const u=this.children[i].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,u=s.length;a<u;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Gv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Wv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,u=s.length;a<u;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,r){return o[r.uuid]===void 0&&(o[r.uuid]=r.toJSON(e)),r.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const r=o.shapes;if(Array.isArray(r))for(let c=0,p=r.length;c<p;c++){const l=r[c];a(e.shapes,l)}else a(e.shapes,r)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let r=0,c=this.material.length;r<c;r++)o.push(a(e.materials,this.material[r]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const r=this.animations[o];s.animations.push(a(e.animations,r))}}if(t){const o=u(e.geometries),r=u(e.materials),c=u(e.textures),p=u(e.images),l=u(e.shapes),f=u(e.skeletons),h=u(e.animations),d=u(e.nodes);o.length>0&&(i.geometries=o),r.length>0&&(i.materials=r),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),d.length>0&&(i.nodes=d)}return i.object=s,i;function u(o){const r=[];for(const c in o){const p=o[c];delete p.metadata,r.push(p)}return r}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Vt.DEFAULT_UP=new J(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new J,Pi=new J,Al=new J,Ri=new J,Xs=new J,$s=new J,Hh=new J,Cl=new J,Pl=new J,Rl=new J,Dl=new xt,Il=new xt,Ll=new xt;class ei{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Yn.subVectors(s,t),Pi.subVectors(i,t),Al.subVectors(e,t);const u=Yn.dot(Yn),o=Yn.dot(Pi),r=Yn.dot(Al),c=Pi.dot(Pi),p=Pi.dot(Al),l=u*c-o*o;if(l===0)return a.set(0,0,0),null;const f=1/l,h=(c*r-o*p)*f,d=(u*p-o*r)*f;return a.set(1-h-d,d,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,a,u,o,r){return this.getBarycoord(e,t,i,s,Ri)===null?(r.x=0,r.y=0,"z"in r&&(r.z=0),"w"in r&&(r.w=0),null):(r.setScalar(0),r.addScaledVector(a,Ri.x),r.addScaledVector(u,Ri.y),r.addScaledVector(o,Ri.z),r)}static getInterpolatedAttribute(e,t,i,s,a,u){return Dl.setScalar(0),Il.setScalar(0),Ll.setScalar(0),Dl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,i),Ll.fromBufferAttribute(e,s),u.setScalar(0),u.addScaledVector(Dl,a.x),u.addScaledVector(Il,a.y),u.addScaledVector(Ll,a.z),u}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),Pi.subVectors(e,t),Yn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Yn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return ei.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let u,o;Xs.subVectors(s,i),$s.subVectors(a,i),Cl.subVectors(e,i);const r=Xs.dot(Cl),c=$s.dot(Cl);if(r<=0&&c<=0)return t.copy(i);Pl.subVectors(e,s);const p=Xs.dot(Pl),l=$s.dot(Pl);if(p>=0&&l<=p)return t.copy(s);const f=r*l-p*c;if(f<=0&&r>=0&&p<=0)return u=r/(r-p),t.copy(i).addScaledVector(Xs,u);Rl.subVectors(e,a);const h=Xs.dot(Rl),d=$s.dot(Rl);if(d>=0&&h<=d)return t.copy(a);const v=h*c-r*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector($s,o);const m=p*d-h*l;if(m<=0&&l-p>=0&&h-d>=0)return Hh.subVectors(a,s),o=(l-p)/(l-p+(h-d)),t.copy(s).addScaledVector(Hh,o);const g=1/(m+v+f);return u=v*g,o=f*g,t.copy(i).addScaledVector(Xs,u).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Io={h:0,s:0,l:0};function Nl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=Du(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,u=2*i-a;this.r=Nl(u,a,e+1/3),this.g=Nl(u,a,e),this.b=Nl(u,a,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Jn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const u=s[1],o=s[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const i=Ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=_l(e.r),this.g=_l(e.g),this.b=_l(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return gt.fromWorkingColorSpace(cn.copy(this),e),Math.round(Xt(cn.r*255,0,255))*65536+Math.round(Xt(cn.g*255,0,255))*256+Math.round(Xt(cn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(cn.copy(this),t);const i=cn.r,s=cn.g,a=cn.b,u=Math.max(i,s,a),o=Math.min(i,s,a);let r,c;const p=(o+u)/2;if(o===u)r=0,c=0;else{const l=u-o;switch(c=p<=.5?l/(u+o):l/(2-u-o),u){case i:r=(s-a)/l+(s<a?6:0);break;case s:r=(a-i)/l+2;break;case a:r=(i-s)/l+4;break}r/=6}return e.h=r,e.s=c,e.l=p,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Jn){gt.fromWorkingColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,s=cn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Io);const i=Zr(Ki.h,Io.h,t),s=Zr(Ki.s,Io.s,t),a=Zr(Ki.l,Io.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ze;Ze.NAMES=Ep;let Xv=0;class Ls extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=sr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==dc&&(i.blendDst=this.blendDst),this.blendEquation!==Qn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const u=[];for(const o in a){const r=a[o];delete r.metadata,u.push(r)}return u}if(t){const a=s(e.textures),u=s(e.images);a.length>0&&(i.textures=a),u.length>0&&(i.images=u)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ns extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zi=$v();function $v(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let r=0;r<256;++r){const c=r-127;c<-27?(i[r]=0,i[r|256]=32768,s[r]=24,s[r|256]=24):c<-14?(i[r]=1024>>-c-14,i[r|256]=1024>>-c-14|32768,s[r]=-c-1,s[r|256]=-c-1):c<=15?(i[r]=c+15<<10,i[r|256]=c+15<<10|32768,s[r]=13,s[r|256]=13):c<128?(i[r]=31744,i[r|256]=64512,s[r]=24,s[r|256]=24):(i[r]=31744,i[r|256]=64512,s[r]=13,s[r|256]=13)}const a=new Uint32Array(2048),u=new Uint32Array(64),o=new Uint32Array(64);for(let r=1;r<1024;++r){let c=r<<13,p=0;for(;(c&8388608)===0;)c<<=1,p-=8388608;c&=-8388609,p+=947912704,a[r]=c|p}for(let r=1024;r<2048;++r)a[r]=939524096+(r-1024<<13);for(let r=1;r<31;++r)u[r]=r<<23;u[31]=1199570944,u[32]=2147483648;for(let r=33;r<63;++r)u[r]=2147483648+(r-32<<23);u[63]=3347054592;for(let r=1;r<64;++r)r!==32&&(o[r]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:a,exponentTable:u,offsetTable:o}}function Yv(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Xt(n,-65504,65504),zi.floatView[0]=n;const e=zi.uint32View[0],t=e>>23&511;return zi.baseTable[t]+((e&8388607)>>zi.shiftTable[t])}function qv(n){const e=n>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[e]+(n&1023)]+zi.exponentTable[e],zi.floatView[0]}const Lo={toHalfFloat:Yv,fromHalfFloat:qv},Ht=new J,No=new ze;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ch,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=tr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_n(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array),a=_n(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ch&&(e.usage=this.usage),e}}class Tp extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ap extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Kv=0;const On=new pt,Ul=new Vt,Ys=new J,Rn=new Is,Dr=new Is,Zt=new J;class Bt extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xp(e)?Ap:Tp)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ut().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Rn.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let a=0,u=t.length;a<u;a++){const o=t[a];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(Rn.min,Dr.min),Rn.expandByPoint(Zt),Zt.addVectors(Rn.max,Dr.max),Rn.expandByPoint(Zt)):(Rn.expandByPoint(Dr.min),Rn.expandByPoint(Dr.max))}Rn.getCenter(i);let s=0;for(let a=0,u=e.count;a<u;a++)Zt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let a=0,u=t.length;a<u;a++){const o=t[a],r=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)Zt.fromBufferAttribute(o,c),r&&(Ys.fromBufferAttribute(e,c),Zt.add(Ys)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const u=this.getAttribute("tangent"),o=[],r=[];for(let D=0;D<i.count;D++)o[D]=new J,r[D]=new J;const c=new J,p=new J,l=new J,f=new ze,h=new ze,d=new ze,v=new J,m=new J;function g(D,C,b){c.fromBufferAttribute(i,D),p.fromBufferAttribute(i,C),l.fromBufferAttribute(i,b),f.fromBufferAttribute(a,D),h.fromBufferAttribute(a,C),d.fromBufferAttribute(a,b),p.sub(c),l.sub(c),h.sub(f),d.sub(f);const M=1/(h.x*d.y-d.x*h.y);isFinite(M)&&(v.copy(p).multiplyScalar(d.y).addScaledVector(l,-h.y).multiplyScalar(M),m.copy(l).multiplyScalar(h.x).addScaledVector(p,-d.x).multiplyScalar(M),o[D].add(v),o[C].add(v),o[b].add(v),r[D].add(m),r[C].add(m),r[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,C=y.length;D<C;++D){const b=y[D],M=b.start,P=b.count;for(let U=M,O=M+P;U<O;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new J,x=new J,w=new J,S=new J;function E(D){w.fromBufferAttribute(s,D),S.copy(w);const C=o[D];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),x.crossVectors(S,C);const M=x.dot(r[D])<0?-1:1;u.setXYZW(D,_.x,_.y,_.z,M)}for(let D=0,C=y.length;D<C;++D){const b=y[D],M=b.start,P=b.count;for(let U=M,O=M+P;U<O;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const s=new J,a=new J,u=new J,o=new J,r=new J,c=new J,p=new J,l=new J;if(e)for(let f=0,h=e.count;f<h;f+=3){const d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),a.fromBufferAttribute(t,v),u.fromBufferAttribute(t,m),p.subVectors(u,a),l.subVectors(s,a),p.cross(l),o.fromBufferAttribute(i,d),r.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(p),r.add(p),c.add(p),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,r.x,r.y,r.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),u.fromBufferAttribute(t,f+2),p.subVectors(u,a),l.subVectors(s,a),p.cross(l),i.setXYZ(f+0,p.x,p.y,p.z),i.setXYZ(f+1,p.x,p.y,p.z),i.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,r){const c=o.array,p=o.itemSize,l=o.normalized,f=new c.constructor(r.length*p);let h=0,d=0;for(let v=0,m=r.length;v<m;v++){o.isInterleavedBufferAttribute?h=r[v]*o.data.stride+o.offset:h=r[v]*p;for(let g=0;g<p;g++)f[d++]=c[h++]}return new Gn(f,p,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const o in s){const r=s[o],c=e(r,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const r=[],c=a[o];for(let p=0,l=c.length;p<l;p++){const f=c[p],h=e(f,i);r.push(h)}t.morphAttributes[o]=r}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let o=0,r=u.length;o<r;o++){const c=u[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const r=this.parameters;for(const c in r)r[c]!==void 0&&(e[c]=r[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const r in i){const c=i[r];e.data.attributes[r]=c.toJSON(e.data)}const s={};let a=!1;for(const r in this.morphAttributes){const c=this.morphAttributes[r],p=[];for(let l=0,f=c.length;l<f;l++){const h=c[l];p.push(h.toJSON(e.data))}p.length>0&&(s[r]=p,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const p=s[c];this.setAttribute(c,p.clone(t))}const a=e.morphAttributes;for(const c in a){const p=[],l=a[c];for(let f=0,h=l.length;f<h;f++)p.push(l[f].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let c=0,p=u.length;c<p;c++){const l=u[c];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const r=e.boundingSphere;return r!==null&&(this.boundingSphere=r.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gh=new pt,ps=new Sp,Uo=new vr,Wh=new J,Oo=new J,Fo=new J,Bo=new J,Ol=new J,zo=new J,jh=new J,ko=new J;class ft extends Vt{constructor(e=new Bt,t=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=s.length;a<u;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,u=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){zo.set(0,0,0);for(let r=0,c=a.length;r<c;r++){const p=o[r],l=a[r];p!==0&&(Ol.fromBufferAttribute(l,e),u?zo.addScaledVector(Ol,p):zo.addScaledVector(Ol.sub(t),p))}t.add(zo)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(a),ps.copy(e.ray).recast(e.near),!(Uo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Uo,Wh)===null||ps.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Gh.copy(a).invert(),ps.copy(e.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let s;const a=this.geometry,u=this.material,o=a.index,r=a.attributes.position,c=a.attributes.uv,p=a.attributes.uv1,l=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(u))for(let d=0,v=f.length;d<v;d++){const m=f[d],g=u[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,w=_;x<w;x+=3){const S=o.getX(x),E=o.getX(x+1),D=o.getX(x+2);s=Vo(this,g,e,i,c,p,l,S,E,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const d=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=d,g=v;m<g;m+=3){const y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=Vo(this,u,e,i,c,p,l,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(r!==void 0)if(Array.isArray(u))for(let d=0,v=f.length;d<v;d++){const m=f[d],g=u[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(r.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,w=_;x<w;x+=3){const S=x,E=x+1,D=x+2;s=Vo(this,g,e,i,c,p,l,S,E,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const d=Math.max(0,h.start),v=Math.min(r.count,h.start+h.count);for(let m=d,g=v;m<g;m+=3){const y=m,_=m+1,x=m+2;s=Vo(this,u,e,i,c,p,l,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Jv(n,e,t,i,s,a,u,o){let r;if(e.side===wn?r=i.intersectTriangle(u,a,s,!0,o):r=i.intersectTriangle(s,a,u,e.side===as,o),r===null)return null;ko.copy(o),ko.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:n}}function Vo(n,e,t,i,s,a,u,o,r,c){n.getVertexPosition(o,Oo),n.getVertexPosition(r,Fo),n.getVertexPosition(c,Bo);const p=Jv(n,e,t,i,Oo,Fo,Bo,jh);if(p){const l=new J;ei.getBarycoord(jh,Oo,Fo,Bo,l),s&&(p.uv=ei.getInterpolatedAttribute(s,o,r,c,l,new ze)),a&&(p.uv1=ei.getInterpolatedAttribute(a,o,r,c,l,new ze)),u&&(p.normal=ei.getInterpolatedAttribute(u,o,r,c,l,new J),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const f={a:o,b:r,c,normal:new J,materialIndex:0};ei.getNormal(Oo,Fo,Bo,f.normal),p.face=f,p.barycoord=l}return p}class kt extends Bt{constructor(e=1,t=1,i=1,s=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:u};const o=this;s=Math.floor(s),a=Math.floor(a),u=Math.floor(u);const r=[],c=[],p=[],l=[];let f=0,h=0;d("z","y","x",-1,-1,i,t,e,u,a,0),d("z","y","x",1,-1,i,t,-e,u,a,1),d("x","z","y",1,1,e,i,t,s,u,2),d("x","z","y",1,-1,e,i,-t,s,u,3),d("x","y","z",1,-1,e,t,i,s,a,4),d("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(r),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(p,3)),this.setAttribute("uv",new lt(l,2));function d(v,m,g,y,_,x,w,S,E,D,C){const b=x/E,M=w/D,P=x/2,U=w/2,O=S/2,A=E+1,R=D+1;let F=0,z=0;const W=new J;for(let re=0;re<R;re++){const ae=re*M-U;for(let te=0;te<A;te++){const le=te*b-P;W[v]=le*y,W[m]=ae*_,W[g]=O,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=S>0?1:-1,p.push(W.x,W.y,W.z),l.push(te/E),l.push(1-re/D),F+=1}}for(let re=0;re<D;re++)for(let ae=0;ae<E;ae++){const te=f+ae+A*re,le=f+ae+A*(re+1),se=f+(ae+1)+A*(re+1),pe=f+(ae+1)+A*re;r.push(te,le,pe),r.push(le,se,pe),z+=6}o.addGroup(h,z,C),h+=z,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function xn(n){const e={};for(let t=0;t<n.length;t++){const i=fr(n[t]);for(const s in i)e[s]=i[s]}return e}function Zv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const di={clone:fr,merge:xn};var Qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qv,this.fragmentShader=e_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const u=this.uniforms[s].value;u&&u.isTexture?t.uniforms[s]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[s]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[s]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[s]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[s]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[s]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[s]={type:"m4",value:u.toArray()}:t.uniforms[s]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Pp extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new J,Xh=new ze,$h=new ze;class Tn extends Pp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,$h),t.subVectors($h,Xh)}setViewOffset(e,t,i,s,a,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const u=this.view;if(this.view!==null&&this.view.enabled){const r=u.fullWidth,c=u.fullHeight;a+=u.offsetX*s/r,t-=u.offsetY*i/c,s*=u.width/r,i*=u.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qs=-90,Ks=1;class t_ extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(qs,Ks,e,t);s.layers=this.layers,this.add(s);const a=new Tn(qs,Ks,e,t);a.layers=this.layers,this.add(a);const u=new Tn(qs,Ks,e,t);u.layers=this.layers,this.add(u);const o=new Tn(qs,Ks,e,t);o.layers=this.layers,this.add(o);const r=new Tn(qs,Ks,e,t);r.layers=this.layers,this.add(r);const c=new Tn(qs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,u,o,r]=t;for(const c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),r.up.set(0,1,0),r.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),r.up.set(0,-1,0),r.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,u,o,r,c,p]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,u),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,r),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,p),e.setRenderTarget(l,f,h),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}}class Rp extends gn{constructor(e,t,i,s,a,u,o,r,c,p){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,i,s,a,u,o,r,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class n_ extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),a=new $t({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:en});a.uniforms.tEquirect.value=t;const u=new ft(s,a),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=pn),new t_(1,10,this).update(e,u),t.minFilter=o,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,i,s);e.setRenderTarget(a)}}const Fl=new J,i_=new J,s_=new ut;class Qi{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Fl.subVectors(i,t).cross(i_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||s_.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new vr,Ho=new J;class Iu{constructor(e=new Qi,t=new Qi,i=new Qi,s=new Qi,a=new Qi,u=new Qi){this.planes=[e,t,i,s,a,u]}set(e,t,i,s,a,u){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(u),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi){const i=this.planes,s=e.elements,a=s[0],u=s[1],o=s[2],r=s[3],c=s[4],p=s[5],l=s[6],f=s[7],h=s[8],d=s[9],v=s[10],m=s[11],g=s[12],y=s[13],_=s[14],x=s[15];if(i[0].setComponents(r-a,f-c,m-h,x-g).normalize(),i[1].setComponents(r+a,f+c,m+h,x+g).normalize(),i[2].setComponents(r+u,f+p,m+d,x+y).normalize(),i[3].setComponents(r-u,f-p,m-d,x-y).normalize(),i[4].setComponents(r-o,f-l,m-v,x-_).normalize(),t===Vi)i[5].setComponents(r+o,f+l,m+v,x+_).normalize();else if(t===Ca)i[5].setComponents(o,l,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dp(){let n=null,e=!1,t=null,i=null;function s(a,u){t(a,u),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function r_(n){const e=new WeakMap;function t(o,r){const c=o.array,p=o.usage,l=c.byteLength,f=n.createBuffer();n.bindBuffer(r,f),n.bufferData(r,c,p),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,r,c){const p=r.array,l=r.updateRanges;if(n.bindBuffer(c,o),l.length===0)n.bufferSubData(c,0,p);else{l.sort((h,d)=>h.start-d.start);let f=0;for(let h=1;h<l.length;h++){const d=l[f],v=l[h];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++f,l[f]=v)}l.length=f+1;for(let h=0,d=l.length;h<d;h++){const v=l[h];n.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}r.clearUpdateRanges()}r.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const r=e.get(o);r&&(n.deleteBuffer(r.buffer),e.delete(o))}function u(o,r){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,r));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,r),c.version=o.version}}return{get:s,remove:a,update:u}}class vo extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,u=t/2,o=Math.floor(i),r=Math.floor(s),c=o+1,p=r+1,l=e/o,f=t/r,h=[],d=[],v=[],m=[];for(let g=0;g<p;g++){const y=g*f-u;for(let _=0;_<c;_++){const x=_*l-a;d.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-g/r)}}for(let g=0;g<r;g++)for(let y=0;y<o;y++){const _=y+c*g,x=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;h.push(_,x,S),h.push(x,w,S)}this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.widthSegments,e.heightSegments)}}var o_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a_=`#ifdef USE_ALPHAHASH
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
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f_=`#ifdef USE_AOMAP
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
#endif`,d_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p_=`#ifdef USE_BATCHING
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
#endif`,m_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,x_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P_=`#define PI 3.141592653589793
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
} // validated`,R_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D_=`vec3 transformedNormal = objectNormal;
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
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`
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
}`,B_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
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
}`,Y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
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
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,sy=`struct PhysicalMaterial {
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
}`,ry=`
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ly=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cy=`#ifdef USE_NORMALMAP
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
#endif`,Py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,By=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:o_,alphahash_pars_fragment:a_,alphamap_fragment:l_,alphamap_pars_fragment:c_,alphatest_fragment:u_,alphatest_pars_fragment:h_,aomap_fragment:f_,aomap_pars_fragment:d_,batching_pars_vertex:p_,batching_vertex:m_,begin_vertex:g_,beginnormal_vertex:v_,bsdfs:__,iridescence_fragment:y_,bumpmap_pars_fragment:x_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:S_,clipping_planes_vertex:w_,color_fragment:E_,color_pars_fragment:T_,color_pars_vertex:A_,color_vertex:C_,common:P_,cube_uv_reflection_fragment:R_,defaultnormal_vertex:D_,displacementmap_pars_vertex:I_,displacementmap_vertex:L_,emissivemap_fragment:N_,emissivemap_pars_fragment:U_,colorspace_fragment:O_,colorspace_pars_fragment:F_,envmap_fragment:B_,envmap_common_pars_fragment:z_,envmap_pars_fragment:k_,envmap_pars_vertex:V_,envmap_physical_pars_fragment:Z_,envmap_vertex:H_,fog_vertex:G_,fog_pars_vertex:W_,fog_fragment:j_,fog_pars_fragment:X_,gradientmap_pars_fragment:$_,lightmap_pars_fragment:Y_,lights_lambert_fragment:q_,lights_lambert_pars_fragment:K_,lights_pars_begin:J_,lights_toon_fragment:Q_,lights_toon_pars_fragment:ey,lights_phong_fragment:ty,lights_phong_pars_fragment:ny,lights_physical_fragment:iy,lights_physical_pars_fragment:sy,lights_fragment_begin:ry,lights_fragment_maps:oy,lights_fragment_end:ay,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:uy,logdepthbuf_vertex:hy,map_fragment:fy,map_pars_fragment:dy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:vy,morphinstance_vertex:_y,morphcolor_vertex:yy,morphnormal_vertex:xy,morphtarget_pars_vertex:by,morphtarget_vertex:My,normal_fragment_begin:Sy,normal_fragment_maps:wy,normal_pars_fragment:Ey,normal_pars_vertex:Ty,normal_vertex:Ay,normalmap_pars_fragment:Cy,clearcoat_normal_fragment_begin:Py,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Dy,iridescence_pars_fragment:Iy,opaque_fragment:Ly,packing:Ny,premultiplied_alpha_fragment:Uy,project_vertex:Oy,dithering_fragment:Fy,dithering_pars_fragment:By,roughnessmap_fragment:zy,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Wy,skinbase_vertex:jy,skinning_pars_vertex:Xy,skinning_vertex:$y,skinnormal_vertex:Yy,specularmap_fragment:qy,specularmap_pars_fragment:Ky,tonemapping_fragment:Jy,tonemapping_pars_fragment:Zy,transmission_fragment:Qy,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:ux,depth_vert:hx,depth_frag:fx,distanceRGBA_vert:dx,distanceRGBA_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:vx,linedashed_frag:_x,meshbasic_vert:yx,meshbasic_frag:xx,meshlambert_vert:bx,meshlambert_frag:Mx,meshmatcap_vert:Sx,meshmatcap_frag:wx,meshnormal_vert:Ex,meshnormal_frag:Tx,meshphong_vert:Ax,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Rx,meshtoon_vert:Dx,meshtoon_frag:Ix,points_vert:Lx,points_frag:Nx,shadow_vert:Ux,shadow_frag:Ox,sprite_vert:Fx,sprite_frag:Bx},Be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},hi={basic:{uniforms:xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:xn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:xn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:xn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:xn([Be.points,Be.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:xn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:xn([Be.common,Be.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:xn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:xn([Be.sprite,Be.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:xn([Be.common,Be.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:xn([Be.lights,Be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};hi.physical={uniforms:xn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Go={r:0,b:0,g:0},gs=new bi,zx=new pt;function kx(n,e,t,i,s,a,u){const o=new Ze(0);let r=a===!0?0:1,c,p,l=null,f=0,h=null;function d(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const x=d(y);x===null?g(o,r):x&&x.isColor&&(g(x,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,u):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){const x=d(_);x&&(x.isCubeTexture||x.mapping===Wa)?(p===void 0&&(p=new ft(new kt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:fr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),gs.copy(_.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),p.material.uniforms.envMap.value=x,p.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(gs)),p.material.toneMapped=gt.getTransfer(x.colorSpace)!==Ct,(l!==x||f!==x.version||h!==n.toneMapping)&&(p.material.needsUpdate=!0,l=x,f=x.version,h=n.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ft(new vo(2,2),new $t({name:"BackgroundMaterial",uniforms:fr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,l=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(Go,Cp(n)),i.buffers.color.setClear(Go.r,Go.g,Go.b,_,u)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),r=_,g(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(y){r=y,g(o,r)},render:v,addToRenderList:m}}function Vx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let a=s,u=!1;function o(b,M,P,U,O){let A=!1;const R=l(U,P,M);a!==R&&(a=R,c(a.object)),A=h(b,U,P,O),A&&d(b,U,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(A||u)&&(u=!1,x(b,M,P,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function r(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function p(b){return n.deleteVertexArray(b)}function l(b,M,P){const U=P.wireframe===!0;let O=i[b.id];O===void 0&&(O={},i[b.id]=O);let A=O[M.id];A===void 0&&(A={},O[M.id]=A);let R=A[U];return R===void 0&&(R=f(r()),A[U]=R),R}function f(b){const M=[],P=[],U=[];for(let O=0;O<t;O++)M[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:P,attributeDivisors:U,object:b,attributes:{},index:null}}function h(b,M,P,U){const O=a.attributes,A=M.attributes;let R=0;const F=P.getAttributes();for(const z in F)if(F[z].location>=0){const re=O[z];let ae=A[z];if(ae===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),re===void 0||re.attribute!==ae||ae&&re.data!==ae.data)return!0;R++}return a.attributesNum!==R||a.index!==U}function d(b,M,P,U){const O={},A=M.attributes;let R=0;const F=P.getAttributes();for(const z in F)if(F[z].location>=0){let re=A[z];re===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));const ae={};ae.attribute=re,re&&re.data&&(ae.data=re.data),O[z]=ae,R++}a.attributes=O,a.attributesNum=R,a.index=U}function v(){const b=a.newAttributes;for(let M=0,P=b.length;M<P;M++)b[M]=0}function m(b){g(b,0)}function g(b,M){const P=a.newAttributes,U=a.enabledAttributes,O=a.attributeDivisors;P[b]=1,U[b]===0&&(n.enableVertexAttribArray(b),U[b]=1),O[b]!==M&&(n.vertexAttribDivisor(b,M),O[b]=M)}function y(){const b=a.newAttributes,M=a.enabledAttributes;for(let P=0,U=M.length;P<U;P++)M[P]!==b[P]&&(n.disableVertexAttribArray(P),M[P]=0)}function _(b,M,P,U,O,A,R){R===!0?n.vertexAttribIPointer(b,M,P,O,A):n.vertexAttribPointer(b,M,P,U,O,A)}function x(b,M,P,U){v();const O=U.attributes,A=P.getAttributes(),R=M.defaultAttributeValues;for(const F in A){const z=A[F];if(z.location>=0){let W=O[F];if(W===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){const re=W.normalized,ae=W.itemSize,te=e.get(W);if(te===void 0)continue;const le=te.buffer,se=te.type,pe=te.bytesPerElement,k=se===n.INT||se===n.UNSIGNED_INT||W.gpuType===bu;if(W.isInterleavedBufferAttribute){const $=W.data,oe=$.stride,ue=W.offset;if($.isInstancedInterleavedBuffer){for(let ve=0;ve<z.locationSize;ve++)g(z.location+ve,$.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ve=0;ve<z.locationSize;ve++)m(z.location+ve);n.bindBuffer(n.ARRAY_BUFFER,le);for(let ve=0;ve<z.locationSize;ve++)_(z.location+ve,ae/z.locationSize,se,re,oe*pe,(ue+ae/z.locationSize*ve)*pe,k)}else{if(W.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)g(z.location+$,W.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let $=0;$<z.locationSize;$++)m(z.location+$);n.bindBuffer(n.ARRAY_BUFFER,le);for(let $=0;$<z.locationSize;$++)_(z.location+$,ae/z.locationSize,se,re,ae*pe,ae/z.locationSize*$*pe,k)}}else if(R!==void 0){const re=R[F];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(z.location,re);break;case 3:n.vertexAttrib3fv(z.location,re);break;case 4:n.vertexAttrib4fv(z.location,re);break;default:n.vertexAttrib1fv(z.location,re)}}}}y()}function w(){D();for(const b in i){const M=i[b];for(const P in M){const U=M[P];for(const O in U)p(U[O].object),delete U[O];delete M[P]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;const M=i[b.id];for(const P in M){const U=M[P];for(const O in U)p(U[O].object),delete U[O];delete M[P]}delete i[b.id]}function E(b){for(const M in i){const P=i[M];if(P[b.id]===void 0)continue;const U=P[b.id];for(const O in U)p(U[O].object),delete U[O];delete P[b.id]}}function D(){C(),u=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Hx(n,e,t){let i;function s(c){i=c}function a(c,p){n.drawArrays(i,c,p),t.update(p,i,1)}function u(c,p,l){l!==0&&(n.drawArraysInstanced(i,c,p,l),t.update(p,i,l))}function o(c,p,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,l);let h=0;for(let d=0;d<l;d++)h+=p[d];t.update(h,i,1)}function r(c,p,l,f){if(l===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c.length;d++)u(c[d],p[d],f[d]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,p,0,f,0,l);let d=0;for(let v=0;v<l;v++)d+=p[v];for(let v=0;v<f.length;v++)t.update(d,i,f[v])}}this.setMode=s,this.render=a,this.renderInstances=u,this.renderMultiDraw=o,this.renderMultiDrawInstances=r}function Gx(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(E){return!(E!==Vn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const D=E===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!D)}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const p=r(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const l=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=d>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:r,textureFormatReadable:u,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function Wx(n){const e=this;let t=null,i=0,s=!1,a=!1;const u=new Qi,o=new ut,r={value:null,needsUpdate:!1};this.uniform=r,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const h=l.length!==0||f||i!==0||s;return s=f,i=l.length,h},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(l,f){t=p(l,f,0)},this.setState=function(l,f,h){const d=l.clippingPlanes,v=l.clipIntersection,m=l.clipShadows,g=n.get(l);if(!s||d===null||d.length===0||a&&!m)a?p(null):c();else{const y=a?0:i,_=y*4;let x=g.clippingState||null;r.value=x,x=p(d,f,_,h);for(let w=0;w!==_;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){r.value!==t&&(r.value=t,r.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(l,f,h,d){const v=l!==null?l.length:0;let m=null;if(v!==0){if(m=r.value,d!==!0||m===null){const g=h+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,x=h;_!==v;++_,x+=4)u.copy(l[_]).applyMatrix4(y,o),u.normal.toArray(m,x),m[x+3]=u.constant}r.value=m,r.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function jx(n){let e=new WeakMap;function t(u,o){return o===wa?u.mapping=ur:o===Sc&&(u.mapping=hr),u}function i(u){if(u&&u.isTexture){const o=u.mapping;if(o===wa||o===Sc)if(e.has(u)){const r=e.get(u).texture;return t(r,u.mapping)}else{const r=u.image;if(r&&r.height>0){const c=new n_(r.height);return c.fromEquirectangularTexture(n,u),e.set(u,c),u.addEventListener("dispose",s),t(c.texture,u.mapping)}else return null}}return u}function s(u){const o=u.target;o.removeEventListener("dispose",s);const r=e.get(o);r!==void 0&&(e.delete(o),r.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}class Lu extends Pp{constructor(e=-1,t=1,i=1,s=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,u=i+e,o=s+t,r=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,u=a+c*this.view.width,o-=p*this.view.offsetY,r=o-p*this.view.height}this.projectionMatrix.makeOrthographic(a,u,o,r,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const nr=4,Yh=[.125,.215,.35,.446,.526,.582],bs=20,Bl=new Lu,qh=new Ze;let zl=null,kl=0,Vl=0,Hl=!1;const ys=(1+Math.sqrt(5))/2,Js=1/ys,Kh=[new J(-ys,Js,0),new J(ys,Js,0),new J(-Js,0,ys),new J(Js,0,ys),new J(0,ys,-Js),new J(0,ys,Js),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class Jc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,kl,Vl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Sn,format:Vn,colorSpace:Wi,depthBuffer:!1},s=Jh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(a)),this._blurMaterial=$x(a,e,t)}return s}_compileMaterial(e){const t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,i,s){const o=new Tn(90,1,t,i),r=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,l=p.autoClear,f=p.toneMapping;p.getClearColor(qh),p.toneMapping=ss,p.autoClear=!1;const h=new Ns({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),d=new ft(new kt,h);let v=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,v=!0):(h.color.copy(qh),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(o.up.set(0,r[g],0),o.lookAt(c[g],0,0)):y===1?(o.up.set(0,0,r[g]),o.lookAt(0,c[g],0)):(o.up.set(0,r[g],0),o.lookAt(0,0,c[g]));const _=this._cubeSize;Wo(s,y*_,g>2?_:0,_,_),p.setRenderTarget(s),v&&p.render(d,o),p.render(e,o)}d.geometry.dispose(),d.material.dispose(),p.toneMapping=f,p.autoClear=l,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ur||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zh());const a=s?this._cubemapMaterial:this._equirectMaterial,u=new ft(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const r=this._cubeSize;Wo(t,0,0,3*r,2*r),i.setRenderTarget(t),i.render(u,Bl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const u=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Kh[(s-a-1)%Kh.length];this._blur(e,a-1,a,u,o)}t.autoClear=i}_blur(e,t,i,s,a){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,i,s,"latitudinal",a),this._halfBlur(u,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,u,o){const r=this._renderer,c=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,l=new ft(this._lodPlanes[s],c),f=c.uniforms,h=this._sizeLods[i]-1,d=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*bs-1),v=a/d,m=isFinite(a)?1+Math.floor(p*v):bs;m>bs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);const g=[];let y=0;for(let E=0;E<bs;++E){const D=E/v,C=Math.exp(-D*D/2);g.push(C),E===0?y+=C:E<m&&(y+=2*C)}for(let E=0;E<g.length;E++)g[E]=g[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=u==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=d,f.mipInt.value=_-i;const x=this._sizeLods[s],w=3*x*(s>_-nr?s-_+nr:0),S=4*(this._cubeSize-x);Wo(t,w,S,3*x,2*x),r.setRenderTarget(t),r.render(l,Bl)}}function Xx(n){const e=[],t=[],i=[];let s=n;const a=n-nr+1+Yh.length;for(let u=0;u<a;u++){const o=Math.pow(2,s);t.push(o);let r=1/o;u>n-nr?r=Yh[u-n+nr-1]:u===0&&(r=0),i.push(r);const c=1/(o-2),p=-c,l=1+c,f=[p,p,l,p,l,l,p,p,l,l,p,l],h=6,d=6,v=3,m=2,g=1,y=new Float32Array(v*d*h),_=new Float32Array(m*d*h),x=new Float32Array(g*d*h);for(let S=0;S<h;S++){const E=S%3*2/3-1,D=S>2?0:-1,C=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];y.set(C,v*d*S),_.set(f,m*d*S);const b=[S,S,S,S,S,S];x.set(b,g*d*S)}const w=new Bt;w.setAttribute("position",new Gn(y,v)),w.setAttribute("uv",new Gn(_,m)),w.setAttribute("faceIndex",new Gn(x,g)),e.push(w),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jh(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function $x(n,e,t){const i=new Float32Array(bs),s=new J(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Zh(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Qh(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:en,depthTest:!1,depthWrite:!1})}function Nu(){return`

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
	`}function Yx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const r=o.mapping,c=r===wa||r===Sc,p=r===ur||r===hr;if(c||p){let l=e.get(o);const f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Jc(n)),l=c?t.fromEquirectangular(o,l):t.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),l.texture;if(l!==void 0)return l.texture;{const h=o.image;return c&&h&&h.height>0||p&&h&&s(h)?(t===null&&(t=new Jc(n)),l=c?t.fromEquirectangular(o):t.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),o.addEventListener("dispose",a),l.texture):null}}}return o}function s(o){let r=0;const c=6;for(let p=0;p<c;p++)o[p]!==void 0&&r++;return r===c}function a(o){const r=o.target;r.removeEventListener("dispose",a);const c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:u}}function qx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&aa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Kx(n,e,t,i){const s={},a=new WeakMap;function u(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const d in f.attributes)e.remove(f.attributes[d]);for(const d in f.morphAttributes){const v=f.morphAttributes[d];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}f.removeEventListener("dispose",u),delete s[f.id];const h=a.get(f);h&&(e.remove(h),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(l,f){return s[f.id]===!0||(f.addEventListener("dispose",u),s[f.id]=!0,t.memory.geometries++),f}function r(l){const f=l.attributes;for(const d in f)e.update(f[d],n.ARRAY_BUFFER);const h=l.morphAttributes;for(const d in h){const v=h[d];for(let m=0,g=v.length;m<g;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(l){const f=[],h=l.index,d=l.attributes.position;let v=0;if(h!==null){const y=h.array;v=h.version;for(let _=0,x=y.length;_<x;_+=3){const w=y[_+0],S=y[_+1],E=y[_+2];f.push(w,S,S,E,E,w)}}else if(d!==void 0){const y=d.array;v=d.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const w=_+0,S=_+1,E=_+2;f.push(w,S,S,E,E,w)}}else return;const m=new(xp(f)?Ap:Tp)(f,1);m.version=v;const g=a.get(l);g&&e.remove(g),a.set(l,m)}function p(l){const f=a.get(l);if(f){const h=l.index;h!==null&&f.version<h.version&&c(l)}else c(l);return a.get(l)}return{get:o,update:r,getWireframeAttribute:p}}function Jx(n,e,t){let i;function s(f){i=f}let a,u;function o(f){a=f.type,u=f.bytesPerElement}function r(f,h){n.drawElements(i,h,a,f*u),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,a,f*u,d),t.update(h,i,d))}function p(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,f,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];t.update(m,i,1)}function l(f,h,d,v){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/u,h[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,a,f,0,v,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y];for(let y=0;y<v.length;y++)t.update(g,i,v[y])}}this.setMode=s,this.setIndex=o,this.render=r,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=l}function Zx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,u,o){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Qx(n,e,t){const i=new WeakMap,s=new xt;function a(u,o,r){const c=u.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=p!==void 0?p.length:0;let f=i.get(o);if(f===void 0||f.count!==l){let b=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var h=b;f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,S=1;w>e.maxTextureSize&&(S=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const E=new Float32Array(w*S*4*l),D=new Mp(E,w,S,l);D.type=In,D.needsUpdate=!0;const C=x*4;for(let M=0;M<l;M++){const P=g[M],U=y[M],O=_[M],A=w*S*4*M;for(let R=0;R<P.count;R++){const F=R*C;d===!0&&(s.fromBufferAttribute(P,R),E[A+F+0]=s.x,E[A+F+1]=s.y,E[A+F+2]=s.z,E[A+F+3]=0),v===!0&&(s.fromBufferAttribute(U,R),E[A+F+4]=s.x,E[A+F+5]=s.y,E[A+F+6]=s.z,E[A+F+7]=0),m===!0&&(s.fromBufferAttribute(O,R),E[A+F+8]=s.x,E[A+F+9]=s.y,E[A+F+10]=s.z,E[A+F+11]=O.itemSize===4?s.w:1)}}f={count:l,texture:D,size:new ze(w,S)},i.set(o,f),o.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)r.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];const v=o.morphTargetsRelative?1:1-d;r.getUniforms().setValue(n,"morphTargetBaseInfluence",v),r.getUniforms().setValue(n,"morphTargetInfluences",c)}r.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),r.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function eb(n,e,t,i){let s=new WeakMap;function a(r){const c=i.render.frame,p=r.geometry,l=e.get(r,p);if(s.get(l)!==c&&(e.update(l),s.set(l,c)),r.isInstancedMesh&&(r.hasEventListener("dispose",o)===!1&&r.addEventListener("dispose",o),s.get(r)!==c&&(t.update(r.instanceMatrix,n.ARRAY_BUFFER),r.instanceColor!==null&&t.update(r.instanceColor,n.ARRAY_BUFFER),s.set(r,c))),r.isSkinnedMesh){const f=r.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return l}function u(){s=new WeakMap}function o(r){const c=r.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:u}}class Uu extends gn{constructor(e,t,i,s,a,u,o,r,c,p=rr){if(p!==rr&&p!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===rr&&(i=Cs),i===void 0&&p===Rs&&(i=Ps),super(null,s,a,u,o,r,p,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=r!==void 0?r:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ip=new gn,ef=new Uu(1,1),Lp=new Mp,Np=new Bv,Up=new Rp,tf=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),of=new Float32Array(4);function _r(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=tf[s];if(a===void 0&&(a=new Float32Array(s),tf[s]=a),e!==0){i.toArray(a,0);for(let u=1,o=0;u!==e;++u)o+=t,n[u].toArray(a,o)}return a}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xa(n,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function rb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;of.set(i),n.uniformMatrix2fv(this.addr,!1,of),Jt(t,i)}}function ob(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;rf.set(i),n.uniformMatrix3fv(this.addr,!1,rf),Jt(t,i)}}function ab(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;sf.set(i),n.uniformMatrix4fv(this.addr,!1,sf),Jt(t,i)}}function lb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function fb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function gb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(ef.compareFunction=yp,a=ef):a=Ip,t.setTexture2D(e||a,s)}function vb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Np,s)}function _b(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Up,s)}function yb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lp,s)}function xb(n){switch(n){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ob;case 35676:return ab;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return yb}}function bb(n,e){n.uniform1fv(this.addr,e)}function Mb(n,e){const t=_r(e,this.size,2);n.uniform2fv(this.addr,t)}function Sb(n,e){const t=_r(e,this.size,3);n.uniform3fv(this.addr,t)}function wb(n,e){const t=_r(e,this.size,4);n.uniform4fv(this.addr,t)}function Eb(n,e){const t=_r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tb(n,e){const t=_r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ab(n,e){const t=_r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cb(n,e){n.uniform1iv(this.addr,e)}function Pb(n,e){n.uniform2iv(this.addr,e)}function Rb(n,e){n.uniform3iv(this.addr,e)}function Db(n,e){n.uniform4iv(this.addr,e)}function Ib(n,e){n.uniform1uiv(this.addr,e)}function Lb(n,e){n.uniform2uiv(this.addr,e)}function Nb(n,e){n.uniform3uiv(this.addr,e)}function Ub(n,e){n.uniform4uiv(this.addr,e)}function Ob(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Kt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let u=0;u!==s;++u)t.setTexture2D(e[u]||Ip,a[u])}function Fb(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Kt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let u=0;u!==s;++u)t.setTexture3D(e[u]||Np,a[u])}function Bb(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Kt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let u=0;u!==s;++u)t.setTextureCube(e[u]||Up,a[u])}function zb(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Kt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let u=0;u!==s;++u)t.setTexture2DArray(e[u]||Lp,a[u])}function kb(n){switch(n){case 5126:return bb;case 35664:return Mb;case 35665:return Sb;case 35666:return wb;case 35674:return Eb;case 35675:return Tb;case 35676:return Ab;case 5124:case 35670:return Cb;case 35667:case 35671:return Pb;case 35668:case 35672:return Rb;case 35669:case 35673:return Db;case 5125:return Ib;case 36294:return Lb;case 36295:return Nb;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return zb}}class Vb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xb(t.type)}}class Hb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kb(t.type)}}class Gb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,u=s.length;a!==u;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Gl=/(\w+)(\])?(\[|\.)?/g;function af(n,e){n.seq.push(e),n.map[e.id]=e}function Wb(n,e,t){const i=n.name,s=i.length;for(Gl.lastIndex=0;;){const a=Gl.exec(i),u=Gl.lastIndex;let o=a[1];const r=a[2]==="]",c=a[3];if(r&&(o=o|0),c===void 0||c==="["&&u+2===s){af(t,c===void 0?new Vb(o,n,e):new Hb(o,n,e));break}else{let l=t.map[o];l===void 0&&(l=new Gb(o),af(t,l)),t=l}}}class la{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),u=e.getUniformLocation(t,a.name);Wb(a,u,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,u=t.length;a!==u;++a){const o=t[a],r=i[o.id];r.needsUpdate!==!1&&o.setValue(e,r.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const u=e[s];u.id in t&&i.push(u)}return i}}function lf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const jb=37297;let Xb=0;function $b(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let u=s;u<a;u++){const o=u+1;i.push(`${o===e?">":" "} ${o}: ${t[u]}`)}return i.join(`
`)}function Yb(n){const e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(n);let i;switch(e===t?i="":e===Aa&&t===Ta?i="LinearDisplayP3ToLinearSRGB":e===Ta&&t===Aa&&(i="LinearSRGBToLinearDisplayP3"),n){case Wi:case ja:return[i,"LinearTransferOETF"];case Jn:case Ru:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function cf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const u=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+$b(n.getShaderSource(e),u)}else return s}function qb(n,e){const t=Yb(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Kb(n,e){let t;switch(e){case sp:t="Linear";break;case rp:t="Reinhard";break;case op:t="Cineon";break;case xu:t="ACESFilmic";break;case ap:t="AgX";break;case lp:t="Neutral";break;case tv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const jo=new J;function Jb(){gt.getLuminanceCoefficients(jo);const n=jo.x.toFixed(4),e=jo.y.toFixed(4),t=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Qb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),u=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[u]={type:a.type,location:n.getAttribLocation(e,u),locationSize:o}}return t}function Vr(n){return n!==""}function uf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(n){return n.replace(tM,iM)}const nM=new Map;function iM(n,e){let t=ct[e];if(t===void 0){const i=nM.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zc(t)}const sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(n){return n.replace(sM,rM)}function rM(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function df(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function oM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function aM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case hr:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hr:e="ENVMAP_MODE_REFRACTION";break}return e}function cM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ip:e="ENVMAP_BLENDING_MULTIPLY";break;case Q0:e="ENVMAP_BLENDING_MIX";break;case ev:e="ENVMAP_BLENDING_ADD";break}return e}function uM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function hM(n,e,t,i){const s=n.getContext(),a=t.defines;let u=t.vertexShader,o=t.fragmentShader;const r=oM(t),c=aM(t),p=lM(t),l=cM(t),f=uM(t),h=Zb(t),d=Qb(a),v=s.createProgram();let m,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vr).join(`
`),g.length>0&&(g+=`
`)):(m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+r:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),g=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+r:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?ct.tonemapping_pars_fragment:"",t.toneMapping!==ss?Kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,qb("linearToOutputTexel",t.outputColorSpace),Jb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),u=Zc(u),u=uf(u,t),u=hf(u,t),o=Zc(o),o=uf(o,t),o=hf(o,t),u=ff(u),o=ff(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=y+m+u,x=y+g+o,w=lf(s,s.VERTEX_SHADER,_),S=lf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(M){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(S).trim();let A=!0,R=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,S);else{const F=cf(s,w,"vertex"),z=cf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+P+`
`+F+`
`+z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||O==="")&&(R=!1);R&&(M.diagnostics={runnable:A,programLog:P,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:g}})}s.deleteShader(w),s.deleteShader(S),D=new la(s,v),C=eM(s,v)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,jb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}let fM=0;class dM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),u=this._getShaderCacheForMaterial(e);return u.has(s)===!1&&(u.add(s),s.usedTimes++),u.has(a)===!1&&(u.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new pM(e),t.set(e,i)),i}}class pM{constructor(e){this.id=fM++,this.code=e,this.usedTimes=0}}function mM(n,e,t,i,s,a,u){const o=new wp,r=new dM,c=new Set,p=[],l=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,h=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,U,O){const A=U.fog,R=O.geometry,F=b.isMeshStandardMaterial?U.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),W=z&&z.mapping===Wa?z.image.height:null,re=v[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ae=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,te=ae!==void 0?ae.length:0;let le=0;R.morphAttributes.position!==void 0&&(le=1),R.morphAttributes.normal!==void 0&&(le=2),R.morphAttributes.color!==void 0&&(le=3);let se,pe,k,$;if(re){const ge=hi[re];se=ge.vertexShader,pe=ge.fragmentShader}else se=b.vertexShader,pe=b.fragmentShader,r.update(b),k=r.getVertexShaderID(b),$=r.getFragmentShaderID(b);const oe=n.getRenderTarget(),ue=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,B=!!b.map,N=!!b.matcap,T=!!z,K=!!b.aoMap,Y=!!b.lightMap,q=!!b.bumpMap,ee=!!b.normalMap,ne=!!b.displacementMap,Q=!!b.emissiveMap,L=!!b.metalnessMap,I=!!b.roughnessMap,X=b.anisotropy>0,ie=b.clearcoat>0,fe=b.dispersion>0,me=b.iridescence>0,Ie=b.sheen>0,we=b.transmission>0,Se=X&&!!b.anisotropyMap,Oe=ie&&!!b.clearcoatMap,Ee=ie&&!!b.clearcoatNormalMap,Re=ie&&!!b.clearcoatRoughnessMap,Ge=me&&!!b.iridescenceMap,We=me&&!!b.iridescenceThicknessMap,Le=Ie&&!!b.sheenColorMap,Ye=Ie&&!!b.sheenRoughnessMap,Xe=!!b.specularMap,Ce=!!b.specularColorMap,H=!!b.specularIntensityMap,Ae=we&&!!b.transmissionMap,_e=we&&!!b.thicknessMap,de=!!b.gradientMap,Ne=!!b.alphaMap,G=b.alphaTest>0,Z=!!b.alphaHash,be=!!b.extensions;let Me=ss;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Me=n.toneMapping);const j={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:se,fragmentShader:pe,defines:b.defines,customVertexShaderID:k,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:ue,instancingColor:ue&&O.instanceColor!==null,instancingMorph:ue&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Wi,alphaToCoverage:!!b.alphaToCoverage,map:B,matcap:N,envMap:T,envMapMode:T&&z.mapping,envMapCubeUVHeight:W,aoMap:K,lightMap:Y,bumpMap:q,normalMap:ee,displacementMap:h&&ne,emissiveMap:Q,normalMapObjectSpace:ee&&b.normalMapType===sv,normalMapTangentSpace:ee&&b.normalMapType===Pu,metalnessMap:L,roughnessMap:I,anisotropy:X,anisotropyMap:Se,clearcoat:ie,clearcoatMap:Oe,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Re,dispersion:fe,iridescence:me,iridescenceMap:Ge,iridescenceThicknessMap:We,sheen:Ie,sheenColorMap:Le,sheenRoughnessMap:Ye,specularMap:Xe,specularColorMap:Ce,specularIntensityMap:H,transmission:we,transmissionMap:Ae,thicknessMap:_e,gradientMap:de,opaque:b.transparent===!1&&b.blending===sr&&b.alphaToCoverage===!1,alphaMap:Ne,alphaTest:G,alphaHash:Z,combine:b.combine,mapUv:B&&m(b.map.channel),aoMapUv:K&&m(b.aoMap.channel),lightMapUv:Y&&m(b.lightMap.channel),bumpMapUv:q&&m(b.bumpMap.channel),normalMapUv:ee&&m(b.normalMap.channel),displacementMapUv:ne&&m(b.displacementMap.channel),emissiveMapUv:Q&&m(b.emissiveMap.channel),metalnessMapUv:L&&m(b.metalnessMap.channel),roughnessMapUv:I&&m(b.roughnessMap.channel),anisotropyMapUv:Se&&m(b.anisotropyMap.channel),clearcoatMapUv:Oe&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:We&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&m(b.sheenRoughnessMap.channel),specularMapUv:Xe&&m(b.specularMap.channel),specularColorMapUv:Ce&&m(b.specularColorMap.channel),specularIntensityMapUv:H&&m(b.specularIntensityMap.channel),transmissionMapUv:Ae&&m(b.transmissionMap.channel),thicknessMapUv:_e&&m(b.thicknessMap.channel),alphaMapUv:Ne&&m(b.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ee||X),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!R.attributes.uv&&(B||Ne),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:f,skinning:O.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:B&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zn,flipSided:b.side===wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:be&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j}function y(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),b.push(o.mask)}function w(b){const M=v[b.type];let P;if(M){const U=hi[M];P=di.clone(U.uniforms)}else P=b.uniforms;return P}function S(b,M){let P;for(let U=0,O=p.length;U<O;U++){const A=p[U];if(A.cacheKey===M){P=A,++P.usedTimes;break}}return P===void 0&&(P=new hM(n,M,b,a),p.push(P)),P}function E(b){if(--b.usedTimes===0){const M=p.indexOf(b);p[M]=p[p.length-1],p.pop(),b.destroy()}}function D(b){r.remove(b)}function C(){r.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:w,acquireProgram:S,releaseProgram:E,releaseShaderCache:D,programs:p,dispose:C}}function gM(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let o=n.get(u);return o===void 0&&(o={},n.set(u,o)),o}function i(u){n.delete(u)}function s(u,o,r){n.get(u)[o]=r}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function vM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mf(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function u(l,f,h,d,v,m){let g=n[e];return g===void 0?(g={id:l.id,object:l,geometry:f,material:h,groupOrder:d,renderOrder:l.renderOrder,z:v,group:m},n[e]=g):(g.id=l.id,g.object=l,g.geometry=f,g.material=h,g.groupOrder=d,g.renderOrder=l.renderOrder,g.z=v,g.group=m),e++,g}function o(l,f,h,d,v,m){const g=u(l,f,h,d,v,m);h.transmission>0?i.push(g):h.transparent===!0?s.push(g):t.push(g)}function r(l,f,h,d,v,m){const g=u(l,f,h,d,v,m);h.transmission>0?i.unshift(g):h.transparent===!0?s.unshift(g):t.unshift(g)}function c(l,f){t.length>1&&t.sort(l||vM),i.length>1&&i.sort(f||pf),s.length>1&&s.sort(f||pf)}function p(){for(let l=e,f=n.length;l<f;l++){const h=n[l];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:r,finish:p,sort:c}}function _M(){let n=new WeakMap;function e(i,s){const a=n.get(i);let u;return a===void 0?(u=new mf,n.set(i,[u])):s>=a.length?(u=new mf,a.push(u)):u=a[s],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function yM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Ze};break;case"SpotLight":t={position:new J,direction:new J,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function xM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let bM=0;function MM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SM(n){const e=new yM,t=xM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);const s=new J,a=new pt,u=new pt;function o(c){let p=0,l=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let h=0,d=0,v=0,m=0,g=0,y=0,_=0,x=0,w=0,S=0,E=0;c.sort(MM);for(let C=0,b=c.length;C<b;C++){const M=c[C],P=M.color,U=M.intensity,O=M.distance,A=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)p+=P.r*U,l+=P.g*U,f+=P.b*U;else if(M.isLightProbe){for(let R=0;R<9;R++)i.probe[R].addScaledVector(M.sh.coefficients[R],U);E++}else if(M.isDirectionalLight){const R=e.get(M);if(R.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const F=M.shadow,z=t.get(M);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.directionalShadow[h]=z,i.directionalShadowMap[h]=A,i.directionalShadowMatrix[h]=M.shadow.matrix,y++}i.directional[h]=R,h++}else if(M.isSpotLight){const R=e.get(M);R.position.setFromMatrixPosition(M.matrixWorld),R.color.copy(P).multiplyScalar(U),R.distance=O,R.coneCos=Math.cos(M.angle),R.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),R.decay=M.decay,i.spot[v]=R;const F=M.shadow;if(M.map&&(i.spotLightMap[w]=M.map,w++,F.updateMatrices(M),M.castShadow&&S++),i.spotLightMatrix[v]=F.matrix,M.castShadow){const z=t.get(M);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=A,x++}v++}else if(M.isRectAreaLight){const R=e.get(M);R.color.copy(P).multiplyScalar(U),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=R,m++}else if(M.isPointLight){const R=e.get(M);if(R.color.copy(M.color).multiplyScalar(M.intensity),R.distance=M.distance,R.decay=M.decay,M.castShadow){const F=M.shadow,z=t.get(M);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,i.pointShadow[d]=z,i.pointShadowMap[d]=A,i.pointShadowMatrix[d]=M.shadow.matrix,_++}i.point[d]=R,d++}else if(M.isHemisphereLight){const R=e.get(M);R.skyColor.copy(M.color).multiplyScalar(U),R.groundColor.copy(M.groundColor).multiplyScalar(U),i.hemi[g]=R,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=l,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==h||D.pointLength!==d||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==g||D.numDirectionalShadows!==y||D.numPointShadows!==_||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==E)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,D.directionalLength=h,D.pointLength=d,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=g,D.numDirectionalShadows=y,D.numPointShadows=_,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=E,i.version=bM++)}function r(c,p){let l=0,f=0,h=0,d=0,v=0;const m=p.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const _=c[g];if(_.isDirectionalLight){const x=i.directional[l];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),l++}else if(_.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(_.isRectAreaLight){const x=i.rectArea[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u.identity(),a.copy(_.matrixWorld),a.premultiply(m),u.extractRotation(a),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(u),x.halfHeight.applyMatrix4(u),d++}else if(_.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:r,state:i}}function gf(n){const e=new SM(n),t=[],i=[];function s(p){c.camera=p,t.length=0,i.length=0}function a(p){t.push(p)}function u(p){i.push(p)}function o(){e.setup(t)}function r(p){e.setupView(t,p)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:r,pushLight:a,pushShadow:u}}function wM(n){let e=new WeakMap;function t(s,a=0){const u=e.get(s);let o;return u===void 0?(o=new gf(n),e.set(s,[o])):a>=u.length?(o=new gf(n),u.push(o)):o=u[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class Ou extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class EM extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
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
}`;function CM(n,e,t){let i=new Iu;const s=new ze,a=new ze,u=new xt,o=new Ou({depthPacking:Cu}),r=new EM,c={},p=t.maxTextureSize,l={[as]:wn,[wn]:as,[Zn]:Zn},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:TM,fragmentShader:AM}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const d=new Bt;d.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ft(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let g=this.type;this.render=function(S,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const C=n.getRenderTarget(),b=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),P=n.state;P.setBlending(en),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=g!==Li&&this.type===Li,O=g===Li&&this.type!==Li;for(let A=0,R=S.length;A<R;A++){const F=S[A],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const W=z.getFrameExtents();if(s.multiply(W),a.copy(z.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/W.x),s.x=a.x*W.x,z.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/W.y),s.y=a.y*W.y,z.mapSize.y=a.y)),z.map===null||U===!0||O===!0){const ae=this.type!==Li?{minFilter:nn,magFilter:nn}:{};z.map!==null&&z.map.dispose(),z.map=new Ln(s.x,s.y,ae),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const re=z.getViewportCount();for(let ae=0;ae<re;ae++){const te=z.getViewport(ae);u.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),P.viewport(u),z.updateMatrices(F,ae),i=z.getFrustum(),x(E,D,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===Li&&y(z,D),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,b,M)};function y(S,E){const D=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,D,f,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,D,h,v,null)}function _(S,E,D,C){let b=null;const M=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)b=M;else if(b=D.isPointLight===!0?r:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=b.uuid,U=E.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let A=O[U];A===void 0&&(A=b.clone(),O[U]=A,E.addEventListener("dispose",w)),b=A}if(b.visible=E.visible,b.wireframe=E.wireframe,C===Li?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:l[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const P=n.properties.get(b);P.light=D}return b}function x(S,E,D,C,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Li)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);const U=e.update(S),O=S.material;if(Array.isArray(O)){const A=U.groups;for(let R=0,F=A.length;R<F;R++){const z=A[R],W=O[z.materialIndex];if(W&&W.visible){const re=_(S,W,C,b);S.onBeforeShadow(n,S,E,D,U,re,z),n.renderBufferDirect(D,null,U,re,S,z),S.onAfterShadow(n,S,E,D,U,re,z)}}}else if(O.visible){const A=_(S,O,C,b);S.onBeforeShadow(n,S,E,D,U,A,null),n.renderBufferDirect(D,null,U,A,S,null),S.onAfterShadow(n,S,E,D,U,A,null)}}const P=S.children;for(let U=0,O=P.length;U<O;U++)x(P[U],E,D,C,b)}function w(S){S.target.removeEventListener("dispose",w);for(const D in c){const C=c[D],b=S.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}const PM={[gc]:vc,[_c]:bc,[yc]:Mc,[cr]:xc,[vc]:gc,[bc]:_c,[Mc]:yc,[xc]:cr};function RM(n){function e(){let H=!1;const Ae=new xt;let _e=null;const de=new xt(0,0,0,0);return{setMask:function(Ne){_e!==Ne&&!H&&(n.colorMask(Ne,Ne,Ne,Ne),_e=Ne)},setLocked:function(Ne){H=Ne},setClear:function(Ne,G,Z,be,Me){Me===!0&&(Ne*=be,G*=be,Z*=be),Ae.set(Ne,G,Z,be),de.equals(Ae)===!1&&(n.clearColor(Ne,G,Z,be),de.copy(Ae))},reset:function(){H=!1,_e=null,de.set(-1,0,0,0)}}}function t(){let H=!1,Ae=!1,_e=null,de=null,Ne=null;return{setReversed:function(G){Ae=G},setTest:function(G){G?k(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(G){_e!==G&&!H&&(n.depthMask(G),_e=G)},setFunc:function(G){if(Ae&&(G=PM[G]),de!==G){switch(G){case gc:n.depthFunc(n.NEVER);break;case vc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case xc:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=G}},setLocked:function(G){H=G},setClear:function(G){Ne!==G&&(n.clearDepth(G),Ne=G)},reset:function(){H=!1,_e=null,de=null,Ne=null}}}function i(){let H=!1,Ae=null,_e=null,de=null,Ne=null,G=null,Z=null,be=null,Me=null;return{setTest:function(j){H||(j?k(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(j){Ae!==j&&!H&&(n.stencilMask(j),Ae=j)},setFunc:function(j,ge,Te){(_e!==j||de!==ge||Ne!==Te)&&(n.stencilFunc(j,ge,Te),_e=j,de=ge,Ne=Te)},setOp:function(j,ge,Te){(G!==j||Z!==ge||be!==Te)&&(n.stencilOp(j,ge,Te),G=j,Z=ge,be=Te)},setLocked:function(j){H=j},setClear:function(j){Me!==j&&(n.clearStencil(j),Me=j)},reset:function(){H=!1,Ae=null,_e=null,de=null,Ne=null,G=null,Z=null,be=null,Me=null}}}const s=new e,a=new t,u=new i,o=new WeakMap,r=new WeakMap;let c={},p={},l=new WeakMap,f=[],h=null,d=!1,v=null,m=null,g=null,y=null,_=null,x=null,w=null,S=new Ze(0,0,0),E=0,D=!1,C=null,b=null,M=null,P=null,U=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,R=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=R>=1):F.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=R>=2);let z=null,W={};const re=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),te=new xt().fromArray(re),le=new xt().fromArray(ae);function se(H,Ae,_e,de){const Ne=new Uint8Array(4),G=n.createTexture();n.bindTexture(H,G),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<_e;Z++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(Ae+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return G}const pe={};pe[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),u.setClear(0),k(n.DEPTH_TEST),a.setFunc(cr),Y(!1),q(Sh),k(n.CULL_FACE),T(en);function k(H){c[H]!==!0&&(n.enable(H),c[H]=!0)}function $(H){c[H]!==!1&&(n.disable(H),c[H]=!1)}function oe(H,Ae){return p[H]!==Ae?(n.bindFramebuffer(H,Ae),p[H]=Ae,H===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ae),H===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function ue(H,Ae){let _e=f,de=!1;if(H){_e=l.get(Ae),_e===void 0&&(_e=[],l.set(Ae,_e));const Ne=H.textures;if(_e.length!==Ne.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let G=0,Z=Ne.length;G<Z;G++)_e[G]=n.COLOR_ATTACHMENT0+G;_e.length=Ne.length,de=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,de=!0);de&&n.drawBuffers(_e)}function ve(H){return h!==H?(n.useProgram(H),h=H,!0):!1}const B={[Qn]:n.FUNC_ADD,[z0]:n.FUNC_SUBTRACT,[k0]:n.FUNC_REVERSE_SUBTRACT};B[V0]=n.MIN,B[H0]=n.MAX;const N={[kr]:n.ZERO,[G0]:n.ONE,[W0]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[Y0]:n.SRC_ALPHA_SATURATE,[mc]:n.DST_COLOR,[pc]:n.DST_ALPHA,[j0]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[$0]:n.ONE_MINUS_DST_COLOR,[X0]:n.ONE_MINUS_DST_ALPHA,[q0]:n.CONSTANT_COLOR,[K0]:n.ONE_MINUS_CONSTANT_COLOR,[J0]:n.CONSTANT_ALPHA,[Z0]:n.ONE_MINUS_CONSTANT_ALPHA};function T(H,Ae,_e,de,Ne,G,Z,be,Me,j){if(H===en){d===!0&&($(n.BLEND),d=!1);return}if(d===!1&&(k(n.BLEND),d=!0),H!==np){if(H!==v||j!==D){if((m!==Qn||_!==Qn)&&(n.blendEquation(n.FUNC_ADD),m=Qn,_=Qn),j)switch(H){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wh:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}g=null,y=null,x=null,w=null,S.set(0,0,0),E=0,v=H,D=j}return}Ne=Ne||Ae,G=G||_e,Z=Z||de,(Ae!==m||Ne!==_)&&(n.blendEquationSeparate(B[Ae],B[Ne]),m=Ae,_=Ne),(_e!==g||de!==y||G!==x||Z!==w)&&(n.blendFuncSeparate(N[_e],N[de],N[G],N[Z]),g=_e,y=de,x=G,w=Z),(be.equals(S)===!1||Me!==E)&&(n.blendColor(be.r,be.g,be.b,Me),S.copy(be),E=Me),v=H,D=!1}function K(H,Ae){H.side===Zn?$(n.CULL_FACE):k(n.CULL_FACE);let _e=H.side===wn;Ae&&(_e=!_e),Y(_e),H.blending===sr&&H.transparent===!1?T(en):T(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);const de=H.stencilWrite;u.setTest(de),de&&(u.setMask(H.stencilWriteMask),u.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),u.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ne(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(H){C!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),C=H)}function q(H){H!==F0?(k(n.CULL_FACE),H!==b&&(H===Sh?n.cullFace(n.BACK):H===B0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),b=H}function ee(H){H!==M&&(A&&n.lineWidth(H),M=H)}function ne(H,Ae,_e){H?(k(n.POLYGON_OFFSET_FILL),(P!==Ae||U!==_e)&&(n.polygonOffset(Ae,_e),P=Ae,U=_e)):$(n.POLYGON_OFFSET_FILL)}function Q(H){H?k(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function L(H){H===void 0&&(H=n.TEXTURE0+O-1),z!==H&&(n.activeTexture(H),z=H)}function I(H,Ae,_e){_e===void 0&&(z===null?_e=n.TEXTURE0+O-1:_e=z);let de=W[_e];de===void 0&&(de={type:void 0,texture:void 0},W[_e]=de),(de.type!==H||de.texture!==Ae)&&(z!==_e&&(n.activeTexture(_e),z=_e),n.bindTexture(H,Ae||pe[H]),de.type=H,de.texture=Ae)}function X(){const H=W[z];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function We(H){te.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),te.copy(H))}function Le(H){le.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),le.copy(H))}function Ye(H,Ae){let _e=r.get(Ae);_e===void 0&&(_e=new WeakMap,r.set(Ae,_e));let de=_e.get(H);de===void 0&&(de=n.getUniformBlockIndex(Ae,H.name),_e.set(H,de))}function Xe(H,Ae){const de=r.get(Ae).get(H);o.get(Ae)!==de&&(n.uniformBlockBinding(Ae,de,H.__bindingPointIndex),o.set(Ae,de))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},z=null,W={},p={},l=new WeakMap,f=[],h=null,d=!1,v=null,m=null,g=null,y=null,_=null,x=null,w=null,S=new Ze(0,0,0),E=0,D=!1,C=null,b=null,M=null,P=null,U=null,te.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),u.reset()}return{buffers:{color:s,depth:a,stencil:u},enable:k,disable:$,bindFramebuffer:oe,drawBuffers:ue,useProgram:ve,setBlending:T,setMaterial:K,setFlipSided:Y,setCullFace:q,setLineWidth:ee,setPolygonOffset:ne,setScissorTest:Q,activeTexture:L,bindTexture:I,unbindTexture:X,compressedTexImage2D:ie,compressedTexImage3D:fe,texImage2D:Re,texImage3D:Ge,updateUBOMapping:Ye,uniformBlockBinding:Xe,texStorage2D:Oe,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:Ie,compressedTexSubImage2D:we,compressedTexSubImage3D:Se,scissor:We,viewport:Le,reset:Ce}}function vf(n,e,t,i){const s=DM(i);switch(t){case dp:return n*e;case mp:return n*e;case gp:return n*e*2;case wu:return n*e/s.components*s.byteLength;case Eu:return n*e/s.components*s.byteLength;case vp:return n*e*2/s.components*s.byteLength;case Tu:return n*e*2/s.components*s.byteLength;case pp:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case Au:return n*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Cc:return Math.max(n,16)*Math.max(e,8)/4;case Ec:case Ac:return Math.max(n,8)*Math.max(e,8)/2;case Pc:case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oa:case Xc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _p:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qc:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function DM(n){switch(n){case xi:case up:return{byteLength:1,components:1};case co:case hp:case Sn:return{byteLength:2,components:1};case Mu:case Su:return{byteLength:2,components:4};case Cs:case bu:case In:return{byteLength:4,components:1};case fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function IM(n,e,t,i,s,a,u){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,r=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,p=new WeakMap;let l;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,I){return h?new OffscreenCanvas(L,I):Pa("canvas")}function v(L,I,X){let ie=1;const fe=Q(L);if((fe.width>X||fe.height>X)&&(ie=X/Math.max(fe.width,fe.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(ie*fe.width),Ie=Math.floor(ie*fe.height);l===void 0&&(l=d(me,Ie));const we=I?d(me,Ie):l;return we.width=me,we.height=Ie,we.getContext("2d").drawImage(L,0,0,me,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+me+"x"+Ie+")."),we}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==nn&&L.minFilter!==pn}function g(L){n.generateMipmap(L)}function y(L,I,X,ie,fe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me=I;if(I===n.RED&&(X===n.FLOAT&&(me=n.R32F),X===n.HALF_FLOAT&&(me=n.R16F),X===n.UNSIGNED_BYTE&&(me=n.R8)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(me=n.R8UI),X===n.UNSIGNED_SHORT&&(me=n.R16UI),X===n.UNSIGNED_INT&&(me=n.R32UI),X===n.BYTE&&(me=n.R8I),X===n.SHORT&&(me=n.R16I),X===n.INT&&(me=n.R32I)),I===n.RG&&(X===n.FLOAT&&(me=n.RG32F),X===n.HALF_FLOAT&&(me=n.RG16F),X===n.UNSIGNED_BYTE&&(me=n.RG8)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(me=n.RG8UI),X===n.UNSIGNED_SHORT&&(me=n.RG16UI),X===n.UNSIGNED_INT&&(me=n.RG32UI),X===n.BYTE&&(me=n.RG8I),X===n.SHORT&&(me=n.RG16I),X===n.INT&&(me=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(me=n.RGB8UI),X===n.UNSIGNED_SHORT&&(me=n.RGB16UI),X===n.UNSIGNED_INT&&(me=n.RGB32UI),X===n.BYTE&&(me=n.RGB8I),X===n.SHORT&&(me=n.RGB16I),X===n.INT&&(me=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),X===n.UNSIGNED_INT&&(me=n.RGBA32UI),X===n.BYTE&&(me=n.RGBA8I),X===n.SHORT&&(me=n.RGBA16I),X===n.INT&&(me=n.RGBA32I)),I===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),I===n.RGBA){const Ie=fe?Ea:gt.getTransfer(ie);X===n.FLOAT&&(me=n.RGBA32F),X===n.HALF_FLOAT&&(me=n.RGBA16F),X===n.UNSIGNED_BYTE&&(me=Ie===Ct?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function _(L,I){let X;return L?I===null||I===Cs||I===Ps?X=n.DEPTH24_STENCIL8:I===In?X=n.DEPTH32F_STENCIL8:I===co&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Cs||I===Ps?X=n.DEPTH_COMPONENT24:I===In?X=n.DEPTH_COMPONENT32F:I===co&&(X=n.DEPTH_COMPONENT16),X}function x(L,I){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==pn?Math.log2(Math.max(I.width,I.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?I.mipmaps.length:1}function w(L){const I=L.target;I.removeEventListener("dispose",w),E(I),I.isVideoTexture&&p.delete(I)}function S(L){const I=L.target;I.removeEventListener("dispose",S),C(I)}function E(L){const I=i.get(L);if(I.__webglInit===void 0)return;const X=L.source,ie=f.get(X);if(ie){const fe=ie[I.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&D(L),Object.keys(ie).length===0&&f.delete(X)}i.remove(L)}function D(L){const I=i.get(L);n.deleteTexture(I.__webglTexture);const X=L.source,ie=f.get(X);delete ie[I.__cacheKey],u.memory.textures--}function C(L){const I=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(I.__webglFramebuffer[ie]))for(let fe=0;fe<I.__webglFramebuffer[ie].length;fe++)n.deleteFramebuffer(I.__webglFramebuffer[ie][fe]);else n.deleteFramebuffer(I.__webglFramebuffer[ie]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ie])}else{if(Array.isArray(I.__webglFramebuffer))for(let ie=0;ie<I.__webglFramebuffer.length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[ie]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ie=0;ie<I.__webglColorRenderbuffer.length;ie++)I.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ie]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const X=L.textures;for(let ie=0,fe=X.length;ie<fe;ie++){const me=i.get(X[ie]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),u.memory.textures--),i.remove(X[ie])}i.remove(L)}let b=0;function M(){b=0}function P(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function U(L){const I=[];return I.push(L.wrapS),I.push(L.wrapT),I.push(L.wrapR||0),I.push(L.magFilter),I.push(L.minFilter),I.push(L.anisotropy),I.push(L.internalFormat),I.push(L.format),I.push(L.type),I.push(L.generateMipmaps),I.push(L.premultiplyAlpha),I.push(L.flipY),I.push(L.unpackAlignment),I.push(L.colorSpace),I.join()}function O(L,I){const X=i.get(L);if(L.isVideoTexture&&ee(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const ie=L.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(X,L,I);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function A(L,I){const X=i.get(L);if(L.version>0&&X.__version!==L.version){le(X,L,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function R(L,I){const X=i.get(L);if(L.version>0&&X.__version!==L.version){le(X,L,I);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function F(L,I){const X=i.get(L);if(L.version>0&&X.__version!==L.version){se(X,L,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}const z={[ls]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},W={[nn]:n.NEAREST,[nv]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},re={[rv]:n.NEVER,[hv]:n.ALWAYS,[ov]:n.LESS,[yp]:n.LEQUAL,[av]:n.EQUAL,[uv]:n.GEQUAL,[lv]:n.GREATER,[cv]:n.NOTEQUAL};function ae(L,I){if(I.type===In&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===pn||I.magFilter===gl||I.magFilter===wo||I.magFilter===ts||I.minFilter===pn||I.minFilter===gl||I.minFilter===wo||I.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,z[I.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,W[I.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,W[I.minFilter]),I.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,re[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===nn||I.minFilter!==wo&&I.minFilter!==ts||I.type===In&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function te(L,I){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,I.addEventListener("dispose",w));const ie=I.source;let fe=f.get(ie);fe===void 0&&(fe={},f.set(ie,fe));const me=U(I);if(me!==L.__cacheKey){fe[me]===void 0&&(fe[me]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,X=!0),fe[me].usedTimes++;const Ie=fe[L.__cacheKey];Ie!==void 0&&(fe[L.__cacheKey].usedTimes--,Ie.usedTimes===0&&D(I)),L.__cacheKey=me,L.__webglTexture=fe[me].texture}return X}function le(L,I,X){let ie=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ie=n.TEXTURE_3D);const fe=te(L,I),me=I.source;t.bindTexture(ie,L.__webglTexture,n.TEXTURE0+X);const Ie=i.get(me);if(me.version!==Ie.__version||fe===!0){t.activeTexture(n.TEXTURE0+X);const we=gt.getPrimaries(gt.workingColorSpace),Se=I.colorSpace===es?null:gt.getPrimaries(I.colorSpace),Oe=I.colorSpace===es||we===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ee=v(I.image,!1,s.maxTextureSize);Ee=ne(I,Ee);const Re=a.convert(I.format,I.colorSpace),Ge=a.convert(I.type);let We=y(I.internalFormat,Re,Ge,I.colorSpace,I.isVideoTexture);ae(ie,I);let Le;const Ye=I.mipmaps,Xe=I.isVideoTexture!==!0,Ce=Ie.__version===void 0||fe===!0,H=me.dataReady,Ae=x(I,Ee);if(I.isDepthTexture)We=_(I.format===Rs,I.type),Ce&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,We,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,We,Ee.width,Ee.height,0,Re,Ge,null));else if(I.isDataTexture)if(Ye.length>0){Xe&&Ce&&t.texStorage2D(n.TEXTURE_2D,Ae,We,Ye[0].width,Ye[0].height);for(let _e=0,de=Ye.length;_e<de;_e++)Le=Ye[_e],Xe?H&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Le.width,Le.height,Re,Ge,Le.data):t.texImage2D(n.TEXTURE_2D,_e,We,Le.width,Le.height,0,Re,Ge,Le.data);I.generateMipmaps=!1}else Xe?(Ce&&t.texStorage2D(n.TEXTURE_2D,Ae,We,Ee.width,Ee.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Re,Ge,Ee.data)):t.texImage2D(n.TEXTURE_2D,0,We,Ee.width,Ee.height,0,Re,Ge,Ee.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Xe&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,We,Ye[0].width,Ye[0].height,Ee.depth);for(let _e=0,de=Ye.length;_e<de;_e++)if(Le=Ye[_e],I.format!==Vn)if(Re!==null)if(Xe){if(H)if(I.layerUpdates.size>0){const Ne=vf(Le.width,Le.height,I.format,I.type);for(const G of I.layerUpdates){const Z=Le.data.subarray(G*Ne/Le.data.BYTES_PER_ELEMENT,(G+1)*Ne/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,G,Le.width,Le.height,1,Re,Z,0,0)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,Le.width,Le.height,Ee.depth,Re,Le.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,We,Le.width,Le.height,Ee.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,Le.width,Le.height,Ee.depth,Re,Ge,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,We,Le.width,Le.height,Ee.depth,0,Re,Ge,Le.data)}else{Xe&&Ce&&t.texStorage2D(n.TEXTURE_2D,Ae,We,Ye[0].width,Ye[0].height);for(let _e=0,de=Ye.length;_e<de;_e++)Le=Ye[_e],I.format!==Vn?Re!==null?Xe?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,Le.width,Le.height,Re,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,We,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?H&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Le.width,Le.height,Re,Ge,Le.data):t.texImage2D(n.TEXTURE_2D,_e,We,Le.width,Le.height,0,Re,Ge,Le.data)}else if(I.isDataArrayTexture)if(Xe){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,We,Ee.width,Ee.height,Ee.depth),H)if(I.layerUpdates.size>0){const _e=vf(Ee.width,Ee.height,I.format,I.type);for(const de of I.layerUpdates){const Ne=Ee.data.subarray(de*_e/Ee.data.BYTES_PER_ELEMENT,(de+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,Ee.width,Ee.height,1,Re,Ge,Ne)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Re,Ge,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,Ee.width,Ee.height,Ee.depth,0,Re,Ge,Ee.data);else if(I.isData3DTexture)Xe?(Ce&&t.texStorage3D(n.TEXTURE_3D,Ae,We,Ee.width,Ee.height,Ee.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Re,Ge,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,We,Ee.width,Ee.height,Ee.depth,0,Re,Ge,Ee.data);else if(I.isFramebufferTexture){if(Ce)if(Xe)t.texStorage2D(n.TEXTURE_2D,Ae,We,Ee.width,Ee.height);else{let _e=Ee.width,de=Ee.height;for(let Ne=0;Ne<Ae;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,We,_e,de,0,Re,Ge,null),_e>>=1,de>>=1}}else if(Ye.length>0){if(Xe&&Ce){const _e=Q(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Ae,We,_e.width,_e.height)}for(let _e=0,de=Ye.length;_e<de;_e++)Le=Ye[_e],Xe?H&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Re,Ge,Le):t.texImage2D(n.TEXTURE_2D,_e,We,Re,Ge,Le);I.generateMipmaps=!1}else if(Xe){if(Ce){const _e=Q(Ee);t.texStorage2D(n.TEXTURE_2D,Ae,We,_e.width,_e.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Ge,Ee)}else t.texImage2D(n.TEXTURE_2D,0,We,Re,Ge,Ee);m(I)&&g(ie),Ie.__version=me.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function se(L,I,X){if(I.image.length!==6)return;const ie=te(L,I),fe=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);const me=i.get(fe);if(fe.version!==me.__version||ie===!0){t.activeTexture(n.TEXTURE0+X);const Ie=gt.getPrimaries(gt.workingColorSpace),we=I.colorSpace===es?null:gt.getPrimaries(I.colorSpace),Se=I.colorSpace===es||Ie===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Oe=I.isCompressedTexture||I.image[0].isCompressedTexture,Ee=I.image[0]&&I.image[0].isDataTexture,Re=[];for(let de=0;de<6;de++)!Oe&&!Ee?Re[de]=v(I.image[de],!0,s.maxCubemapSize):Re[de]=Ee?I.image[de].image:I.image[de],Re[de]=ne(I,Re[de]);const Ge=Re[0],We=a.convert(I.format,I.colorSpace),Le=a.convert(I.type),Ye=y(I.internalFormat,We,Le,I.colorSpace),Xe=I.isVideoTexture!==!0,Ce=me.__version===void 0||ie===!0,H=fe.dataReady;let Ae=x(I,Ge);ae(n.TEXTURE_CUBE_MAP,I);let _e;if(Oe){Xe&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ye,Ge.width,Ge.height);for(let de=0;de<6;de++){_e=Re[de].mipmaps;for(let Ne=0;Ne<_e.length;Ne++){const G=_e[Ne];I.format!==Vn?We!==null?Xe?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,G.width,G.height,We,G.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,Ye,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,G.width,G.height,We,Le,G.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,Ye,G.width,G.height,0,We,Le,G.data)}}}else{if(_e=I.mipmaps,Xe&&Ce){_e.length>0&&Ae++;const de=Q(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ye,de.width,de.height)}for(let de=0;de<6;de++)if(Ee){Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Re[de].width,Re[de].height,We,Le,Re[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,Re[de].width,Re[de].height,0,We,Le,Re[de].data);for(let Ne=0;Ne<_e.length;Ne++){const Z=_e[Ne].image[de].image;Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,Z.width,Z.height,We,Le,Z.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,Ye,Z.width,Z.height,0,We,Le,Z.data)}}else{Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,We,Le,Re[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,We,Le,Re[de]);for(let Ne=0;Ne<_e.length;Ne++){const G=_e[Ne];Xe?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,We,Le,G.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,Ye,We,Le,G.image[de])}}}m(I)&&g(n.TEXTURE_CUBE_MAP),me.__version=fe.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function pe(L,I,X,ie,fe,me){const Ie=a.convert(X.format,X.colorSpace),we=a.convert(X.type),Se=y(X.internalFormat,Ie,we,X.colorSpace);if(!i.get(I).__hasExternalTextures){const Ee=Math.max(1,I.width>>me),Re=Math.max(1,I.height>>me);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,me,Se,Ee,Re,I.depth,0,Ie,we,null):t.texImage2D(fe,me,Se,Ee,Re,0,Ie,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),q(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,fe,i.get(X).__webglTexture,0,Y(I)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,fe,i.get(X).__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function k(L,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),I.depthBuffer){const ie=I.depthTexture,fe=ie&&ie.isDepthTexture?ie.type:null,me=_(I.stencilBuffer,fe),Ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=Y(I);q(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,me,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,me,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,me,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,L)}else{const ie=I.textures;for(let fe=0;fe<ie.length;fe++){const me=ie[fe],Ie=a.convert(me.format,me.colorSpace),we=a.convert(me.type),Se=y(me.internalFormat,Ie,we,me.colorSpace),Oe=Y(I);X&&q(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Se,I.width,I.height):q(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Se,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Se,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(L,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),O(I.depthTexture,0);const ie=i.get(I.depthTexture).__webglTexture,fe=Y(I);if(I.depthTexture.format===rr)q(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(I.depthTexture.format===Rs)q(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function oe(L){const I=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==L.depthTexture){const ie=L.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ie){const fe=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ie.removeEventListener("dispose",fe)};ie.addEventListener("dispose",fe),I.__depthDisposeCallback=fe}I.__boundDepthTexture=ie}if(L.depthTexture&&!I.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");$(I.__webglFramebuffer,L)}else if(X){I.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ie]),I.__webglDepthbuffer[ie]===void 0)I.__webglDepthbuffer[ie]=n.createRenderbuffer(),k(I.__webglDepthbuffer[ie],L,!1);else{const fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=I.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,me)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),k(I.__webglDepthbuffer,L,!1);else{const ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(L,I,X){const ie=i.get(L);I!==void 0&&pe(ie.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&oe(L)}function ve(L){const I=L.texture,X=i.get(L),ie=i.get(I);L.addEventListener("dispose",S);const fe=L.textures,me=L.isWebGLCubeRenderTarget===!0,Ie=fe.length>1;if(Ie||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=I.version,u.memory.textures++),me){X.__webglFramebuffer=[];for(let we=0;we<6;we++)if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer[we]=[];for(let Se=0;Se<I.mipmaps.length;Se++)X.__webglFramebuffer[we][Se]=n.createFramebuffer()}else X.__webglFramebuffer[we]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer=[];for(let we=0;we<I.mipmaps.length;we++)X.__webglFramebuffer[we]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let we=0,Se=fe.length;we<Se;we++){const Oe=i.get(fe[we]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&q(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let we=0;we<fe.length;we++){const Se=fe[we];X.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[we]);const Oe=a.convert(Se.format,Se.colorSpace),Ee=a.convert(Se.type),Re=y(Se.internalFormat,Oe,Ee,Se.colorSpace,L.isXRRenderTarget===!0),Ge=Y(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Re,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,X.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),k(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ae(n.TEXTURE_CUBE_MAP,I);for(let we=0;we<6;we++)if(I.mipmaps&&I.mipmaps.length>0)for(let Se=0;Se<I.mipmaps.length;Se++)pe(X.__webglFramebuffer[we][Se],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Se);else pe(X.__webglFramebuffer[we],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(I)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let we=0,Se=fe.length;we<Se;we++){const Oe=fe[we],Ee=i.get(Oe);t.bindTexture(n.TEXTURE_2D,Ee.__webglTexture),ae(n.TEXTURE_2D,Oe),pe(X.__webglFramebuffer,L,Oe,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),m(Oe)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,ie.__webglTexture),ae(we,I),I.mipmaps&&I.mipmaps.length>0)for(let Se=0;Se<I.mipmaps.length;Se++)pe(X.__webglFramebuffer[Se],L,I,n.COLOR_ATTACHMENT0,we,Se);else pe(X.__webglFramebuffer,L,I,n.COLOR_ATTACHMENT0,we,0);m(I)&&g(we),t.unbindTexture()}L.depthBuffer&&oe(L)}function B(L){const I=L.textures;for(let X=0,ie=I.length;X<ie;X++){const fe=I[X];if(m(fe)){const me=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ie=i.get(fe).__webglTexture;t.bindTexture(me,Ie),g(me),t.unbindTexture()}}}const N=[],T=[];function K(L){if(L.samples>0){if(q(L)===!1){const I=L.textures,X=L.width,ie=L.height;let fe=n.COLOR_BUFFER_BIT;const me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(L),we=I.length>1;if(we)for(let Se=0;Se<I.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Se=0;Se<I.length;Se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);const Oe=i.get(I[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,X,ie,0,0,X,ie,fe,n.NEAREST),r===!0&&(N.length=0,T.length=0,N.push(n.COLOR_ATTACHMENT0+Se),L.depthBuffer&&L.resolveDepthBuffer===!1&&(N.push(me),T.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let Se=0;Se<I.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);const Oe=i.get(I[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&r){const I=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Y(L){return Math.min(s.maxSamples,L.samples)}function q(L){const I=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ee(L){const I=u.render.frame;p.get(L)!==I&&(p.set(L,I),L.update())}function ne(L,I){const X=L.colorSpace,ie=L.format,fe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Wi&&X!==es&&(gt.getTransfer(X)===Ct?(ie!==Vn||fe!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),I}function Q(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=M,this.setTexture2D=O,this.setTexture2DArray=A,this.setTexture3D=R,this.setTextureCube=F,this.rebindTextures=ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=q}function LM(n,e){function t(i,s=es){let a;const u=gt.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===up)return n.BYTE;if(i===hp)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===bu)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===dp)return n.ALPHA;if(i===pp)return n.RGB;if(i===Vn)return n.RGBA;if(i===mp)return n.LUMINANCE;if(i===gp)return n.LUMINANCE_ALPHA;if(i===rr)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===Eu)return n.RED_INTEGER;if(i===vp)return n.RG;if(i===Tu)return n.RG_INTEGER;if(i===Au)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(u===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===na)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===na)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Tc||i===Ac||i===Cc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Rc||i===Dc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Pc||i===Rc)return u===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Dc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ic||i===Lc||i===Nc||i===Uc||i===Oc||i===Fc||i===Bc||i===zc||i===kc||i===Vc||i===Hc||i===Gc||i===Wc||i===jc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ic)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return u===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oa||i===Xc||i===$c)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===oa)return u===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_p||i===Yc||i===qc||i===Kc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===oa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class NM extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class an extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const UM={type:"move"};class Wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,u=null;const o=this._targetRay,r=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){u=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const p=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],f=p.position.distanceTo(l.position),h=.02,d=.005;c.inputState.pinching&&f>h+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else r!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(r.matrix.fromArray(a.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,a.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(a.linearVelocity)):r.hasLinearVelocity=!1,a.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(a.angularVelocity)):r.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(UM)))}return o!==null&&(o.visible=s!==null),r!==null&&(r.visible=a!==null),c!==null&&(c.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new an;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`;class BM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new gn,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $t({vertexShader:OM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new vo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zM extends mr{constructor(e,t){super();const i=this;let s=null,a=1,u=null,o="local-floor",r=1,c=null,p=null,l=null,f=null,h=null,d=null;const v=new BM,m=t.getContextAttributes();let g=null,y=null;const _=[],x=[],w=new ze;let S=null;const E=new Tn;E.layers.enable(1),E.viewport=new xt;const D=new Tn;D.layers.enable(2),D.viewport=new xt;const C=[E,D],b=new NM;b.layers.enable(1),b.layers.enable(2);let M=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let pe=_[se];return pe===void 0&&(pe=new Wl,_[se]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(se){let pe=_[se];return pe===void 0&&(pe=new Wl,_[se]=pe),pe.getGripSpace()},this.getHand=function(se){let pe=_[se];return pe===void 0&&(pe=new Wl,_[se]=pe),pe.getHandSpace()};function U(se){const pe=x.indexOf(se.inputSource);if(pe===-1)return;const k=_[pe];k!==void 0&&(k.update(se.inputSource,se.frame,c||u),k.dispatchEvent({type:se.type,data:se.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",A);for(let se=0;se<_.length;se++){const pe=x[se];pe!==null&&(x[se]=null,_[se].disconnect(pe))}M=null,P=null,v.reset(),e.setRenderTarget(g),h=null,f=null,l=null,s=null,y=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||u},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return l},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",A),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){const pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ln(h.framebufferWidth,h.framebufferHeight,{format:Vn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let pe=null,k=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?Rs:rr,k=m.stencil?Ps:Cs);const oe={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:a};l=new XRWebGLBinding(s,t),f=l.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ln(f.textureWidth,f.textureHeight,{format:Vn,type:xi,depthTexture:new Uu(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(r),c=null,u=await s.requestReferenceSpace(o),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function A(se){for(let pe=0;pe<se.removed.length;pe++){const k=se.removed[pe],$=x.indexOf(k);$>=0&&(x[$]=null,_[$].disconnect(k))}for(let pe=0;pe<se.added.length;pe++){const k=se.added[pe];let $=x.indexOf(k);if($===-1){for(let ue=0;ue<_.length;ue++)if(ue>=x.length){x.push(k),$=ue;break}else if(x[ue]===null){x[ue]=k,$=ue;break}if($===-1)break}const oe=_[$];oe&&oe.connect(k)}}const R=new J,F=new J;function z(se,pe,k){R.setFromMatrixPosition(pe.matrixWorld),F.setFromMatrixPosition(k.matrixWorld);const $=R.distanceTo(F),oe=pe.projectionMatrix.elements,ue=k.projectionMatrix.elements,ve=oe[14]/(oe[10]-1),B=oe[14]/(oe[10]+1),N=(oe[9]+1)/oe[5],T=(oe[9]-1)/oe[5],K=(oe[8]-1)/oe[0],Y=(ue[8]+1)/ue[0],q=ve*K,ee=ve*Y,ne=$/(-K+Y),Q=ne*-K;if(pe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Q),se.translateZ(ne),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),oe[10]===-1)se.projectionMatrix.copy(pe.projectionMatrix),se.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const L=ve+ne,I=B+ne,X=q-Q,ie=ee+($-Q),fe=N*B/I*L,me=T*B/I*L;se.projectionMatrix.makePerspective(X,ie,fe,me,L,I),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function W(se,pe){pe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(pe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let pe=se.near,k=se.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(k=v.depthFar)),b.near=D.near=E.near=pe,b.far=D.far=E.far=k,(M!==b.near||P!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,P=b.far);const $=se.parent,oe=b.cameras;W(b,$);for(let ue=0;ue<oe.length;ue++)W(oe[ue],$);oe.length===2?z(b,E,D):b.projectionMatrix.copy(E.projectionMatrix),re(se,b,$)};function re(se,pe,k){k===null?se.matrix.copy(pe.matrixWorld):(se.matrix.copy(k.matrixWorld),se.matrix.invert(),se.matrix.multiply(pe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(pe.projectionMatrix),se.projectionMatrixInverse.copy(pe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=uo*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&h===null))return r},this.setFoveation=function(se){r=se,f!==null&&(f.fixedFoveation=se),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ae=null;function te(se,pe){if(p=pe.getViewerPose(c||u),d=pe,p!==null){const k=p.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let $=!1;k.length!==b.cameras.length&&(b.cameras.length=0,$=!0);for(let ue=0;ue<k.length;ue++){const ve=k[ue];let B=null;if(h!==null)B=h.getViewport(ve);else{const T=l.getViewSubImage(f,ve);B=T.viewport,ue===0&&(e.setRenderTargetTextures(y,T.colorTexture,f.ignoreDepthValues?void 0:T.depthStencilTexture),e.setRenderTarget(y))}let N=C[ue];N===void 0&&(N=new Tn,N.layers.enable(ue),N.viewport=new xt,C[ue]=N),N.matrix.fromArray(ve.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(ve.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(B.x,B.y,B.width,B.height),ue===0&&(b.matrix.copy(N.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),$===!0&&b.cameras.push(N)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){const ue=l.getDepthInformation(k[0]);ue&&ue.isValid&&ue.texture&&v.init(e,ue,s.renderState)}}for(let k=0;k<_.length;k++){const $=x[k],oe=_[k];$!==null&&oe!==void 0&&oe.update($,pe,c||u)}ae&&ae(se,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),d=null}const le=new Dp;le.setAnimationLoop(te),this.setAnimationLoop=function(se){ae=se},this.dispose=function(){}}}const vs=new bi,kM=new pt;function VM(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Cp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(m,g):g.isMeshToonMaterial?(a(m,g),l(m,g)):g.isMeshPhongMaterial?(a(m,g),p(m,g)):g.isMeshStandardMaterial?(a(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,x)):g.isMeshMatcapMaterial?(a(m,g),d(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(u(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?r(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,vs.copy(x),vs.x*=-1,vs.y*=-1,vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(vs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function r(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function p(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function l(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function HM(n,e,t,i){let s={},a={},u=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function r(y,_){const x=_.program;i.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(d(y),x=p(y),s[y.id]=x,y.addEventListener("dispose",m));const w=_.program;i.updateUBOMapping(y,w);const S=e.render.frame;a[y.id]!==S&&(f(y),a[y.id]=S)}function p(y){const _=l();y.__bindingPointIndex=_;const x=n.createBuffer(),w=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function l(){for(let y=0;y<o;y++)if(u.indexOf(y)===-1)return u.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=s[y.id],x=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,E=x.length;S<E;S++){const D=Array.isArray(x[S])?x[S]:[x[S]];for(let C=0,b=D.length;C<b;C++){const M=D[C];if(h(M,S,C,w)===!0){const P=M.__offset,U=Array.isArray(M.value)?M.value:[M.value];let O=0;for(let A=0;A<U.length;A++){const R=U[A],F=v(R);typeof R=="number"||typeof R=="boolean"?(M.__data[0]=R,n.bufferSubData(n.UNIFORM_BUFFER,P+O,M.__data)):R.isMatrix3?(M.__data[0]=R.elements[0],M.__data[1]=R.elements[1],M.__data[2]=R.elements[2],M.__data[3]=0,M.__data[4]=R.elements[3],M.__data[5]=R.elements[4],M.__data[6]=R.elements[5],M.__data[7]=0,M.__data[8]=R.elements[6],M.__data[9]=R.elements[7],M.__data[10]=R.elements[8],M.__data[11]=0):(R.toArray(M.__data,O),O+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,_,x,w){const S=y.value,E=_+"_"+x;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{const D=w[E];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return w[E]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function d(y){const _=y.uniforms;let x=0;const w=16;for(let E=0,D=_.length;E<D;E++){const C=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=C.length;b<M;b++){const P=C[b],U=Array.isArray(P.value)?P.value:[P.value];for(let O=0,A=U.length;O<A;O++){const R=U[O],F=v(R),z=x%w,W=z%F.boundary,re=z+W;x+=W,re!==0&&w-re<F.storage&&(x+=w-re),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=F.storage}}}const S=x%w;return S>0&&(x+=w-S),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=u.indexOf(_.__bindingPointIndex);u.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function g(){for(const y in s)n.deleteBuffer(s[y]);u=[],s={},a={}}return{bind:r,update:c,dispose:g}}class GM{constructor(e={}){const{canvas:t=Pv(),context:i=null,depth:s=!0,stencil:a=!1,alpha:u=!1,antialias:o=!1,premultipliedAlpha:r=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:l=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=u;const h=new Uint32Array(4),d=new Int32Array(4);let v=null,m=null;const g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=ss,this.toneMappingExposure=1;const _=this;let x=!1,w=0,S=0,E=null,D=-1,C=null;const b=new xt,M=new xt;let P=null;const U=new Ze(0);let O=0,A=t.width,R=t.height,F=1,z=null,W=null;const re=new xt(0,0,A,R),ae=new xt(0,0,A,R);let te=!1;const le=new Iu;let se=!1,pe=!1;const k=new pt,$=new pt,oe=new J,ue=new xt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function N(){return E===null?F:1}let T=i;function K(V,ce){return t.getContext(V,ce)}try{const V={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:r,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",G,!1),T===null){const ce="webgl2";if(T=K(ce,V),T===null)throw K(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let Y,q,ee,ne,Q,L,I,X,ie,fe,me,Ie,we,Se,Oe,Ee,Re,Ge,We,Le,Ye,Xe,Ce,H;function Ae(){Y=new qx(T),Y.init(),Xe=new LM(T,Y),q=new Gx(T,Y,e,Xe),ee=new RM(T),q.reverseDepthBuffer&&ee.buffers.depth.setReversed(!0),ne=new Zx(T),Q=new gM,L=new IM(T,Y,ee,Q,q,Xe,ne),I=new jx(_),X=new Yx(_),ie=new r_(T),Ce=new Vx(T,ie),fe=new Kx(T,ie,ne,Ce),me=new eb(T,fe,ie,ne),We=new Qx(T,q,L),Ee=new Wx(Q),Ie=new mM(_,I,X,Y,q,Ce,Ee),we=new VM(_,Q),Se=new _M,Oe=new wM(Y),Ge=new kx(_,I,X,ee,me,f,r),Re=new CM(_,me,q),H=new HM(T,ne,q,ee),Le=new Hx(T,Y,ne),Ye=new Jx(T,Y,ne),ne.programs=Ie.programs,_.capabilities=q,_.extensions=Y,_.properties=Q,_.renderLists=Se,_.shadowMap=Re,_.state=ee,_.info=ne}Ae();const _e=new zM(_,T);this.xr=_e,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const V=Y.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){const V=Y.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(V){V!==void 0&&(F=V,this.setSize(A,R,!1))},this.getSize=function(V){return V.set(A,R)},this.setSize=function(V,ce,ye=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=V,R=ce,t.width=Math.floor(V*F),t.height=Math.floor(ce*F),ye===!0&&(t.style.width=V+"px",t.style.height=ce+"px"),this.setViewport(0,0,V,ce)},this.getDrawingBufferSize=function(V){return V.set(A*F,R*F).floor()},this.setDrawingBufferSize=function(V,ce,ye){A=V,R=ce,F=ye,t.width=Math.floor(V*ye),t.height=Math.floor(ce*ye),this.setViewport(0,0,V,ce)},this.getCurrentViewport=function(V){return V.copy(b)},this.getViewport=function(V){return V.copy(re)},this.setViewport=function(V,ce,ye,xe){V.isVector4?re.set(V.x,V.y,V.z,V.w):re.set(V,ce,ye,xe),ee.viewport(b.copy(re).multiplyScalar(F).round())},this.getScissor=function(V){return V.copy(ae)},this.setScissor=function(V,ce,ye,xe){V.isVector4?ae.set(V.x,V.y,V.z,V.w):ae.set(V,ce,ye,xe),ee.scissor(M.copy(ae).multiplyScalar(F).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(V){ee.setScissorTest(te=V)},this.setOpaqueSort=function(V){z=V},this.setTransparentSort=function(V){W=V},this.getClearColor=function(V){return V.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(V=!0,ce=!0,ye=!0){let xe=0;if(V){let he=!1;if(E!==null){const Ue=E.texture.format;he=Ue===Au||Ue===Tu||Ue===Eu}if(he){const Ue=E.texture.type,Ve=Ue===xi||Ue===Cs||Ue===co||Ue===Ps||Ue===Mu||Ue===Su,je=Ge.getClearColor(),$e=Ge.getClearAlpha(),Qe=je.r,et=je.g,Ke=je.b;Ve?(h[0]=Qe,h[1]=et,h[2]=Ke,h[3]=$e,T.clearBufferuiv(T.COLOR,0,h)):(d[0]=Qe,d[1]=et,d[2]=Ke,d[3]=$e,T.clearBufferiv(T.COLOR,0,d))}else xe|=T.COLOR_BUFFER_BIT}ce&&(xe|=T.DEPTH_BUFFER_BIT,T.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ye&&(xe|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",G,!1),Se.dispose(),Oe.dispose(),Q.dispose(),I.dispose(),X.dispose(),me.dispose(),Ce.dispose(),H.dispose(),Ie.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",De),_e.removeEventListener("sessionend",He),Fe.stop()};function de(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const V=ne.autoReset,ce=Re.enabled,ye=Re.autoUpdate,xe=Re.needsUpdate,he=Re.type;Ae(),ne.autoReset=V,Re.enabled=ce,Re.autoUpdate=ye,Re.needsUpdate=xe,Re.type=he}function G(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function Z(V){const ce=V.target;ce.removeEventListener("dispose",Z),be(ce)}function be(V){Me(V),Q.remove(V)}function Me(V){const ce=Q.get(V).programs;ce!==void 0&&(ce.forEach(function(ye){Ie.releaseProgram(ye)}),V.isShaderMaterial&&Ie.releaseShaderCache(V))}this.renderBufferDirect=function(V,ce,ye,xe,he,Ue){ce===null&&(ce=ve);const Ve=he.isMesh&&he.matrixWorld.determinant()<0,je=br(V,ce,ye,xe,he);ee.setMaterial(xe,Ve);let $e=ye.index,Qe=1;if(xe.wireframe===!0){if($e=fe.getWireframeAttribute(ye),$e===void 0)return;Qe=2}const et=ye.drawRange,Ke=ye.attributes.position;let bt=et.start*Qe,Rt=(et.start+et.count)*Qe;Ue!==null&&(bt=Math.max(bt,Ue.start*Qe),Rt=Math.min(Rt,(Ue.start+Ue.count)*Qe)),$e!==null?(bt=Math.max(bt,0),Rt=Math.min(Rt,$e.count)):Ke!=null&&(bt=Math.max(bt,0),Rt=Math.min(Rt,Ke.count));const Ot=Rt-bt;if(Ot<0||Ot===1/0)return;Ce.setup(he,xe,je,ye,$e);let An,vt=Le;if($e!==null&&(An=ie.get($e),vt=Ye,vt.setIndex(An)),he.isMesh)xe.wireframe===!0?(ee.setLineWidth(xe.wireframeLinewidth*N()),vt.setMode(T.LINES)):vt.setMode(T.TRIANGLES);else if(he.isLine){let Je=xe.linewidth;Je===void 0&&(Je=1),ee.setLineWidth(Je*N()),he.isLineSegments?vt.setMode(T.LINES):he.isLineLoop?vt.setMode(T.LINE_LOOP):vt.setMode(T.LINE_STRIP)}else he.isPoints?vt.setMode(T.POINTS):he.isSprite&&vt.setMode(T.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)vt.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))vt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{const Je=he._multiDrawStarts,sn=he._multiDrawCounts,_t=he._multiDrawCount,jn=$e?ie.get($e).bytesPerElement:1,Os=Q.get(xe).currentProgram.getUniforms();for(let Cn=0;Cn<_t;Cn++)Os.setValue(T,"_gl_DrawID",Cn),vt.render(Je[Cn]/jn,sn[Cn])}else if(he.isInstancedMesh)vt.renderInstances(bt,Ot,he.count);else if(ye.isInstancedBufferGeometry){const Je=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,sn=Math.min(ye.instanceCount,Je);vt.renderInstances(bt,Ot,sn)}else vt.render(bt,Ot)};function j(V,ce,ye){V.transparent===!0&&V.side===Zn&&V.forceSinglePass===!1?(V.side=wn,V.needsUpdate=!0,dt(V,ce,ye),V.side=as,V.needsUpdate=!0,dt(V,ce,ye),V.side=Zn):dt(V,ce,ye)}this.compile=function(V,ce,ye=null){ye===null&&(ye=V),m=Oe.get(ye),m.init(ce),y.push(m),ye.traverseVisible(function(he){he.isLight&&he.layers.test(ce.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))}),V!==ye&&V.traverseVisible(function(he){he.isLight&&he.layers.test(ce.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))}),m.setupLights();const xe=new Set;return V.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;const Ue=he.material;if(Ue)if(Array.isArray(Ue))for(let Ve=0;Ve<Ue.length;Ve++){const je=Ue[Ve];j(je,ye,he),xe.add(je)}else j(Ue,ye,he),xe.add(Ue)}),y.pop(),m=null,xe},this.compileAsync=function(V,ce,ye=null){const xe=this.compile(V,ce,ye);return new Promise(he=>{function Ue(){if(xe.forEach(function(Ve){Q.get(Ve).currentProgram.isReady()&&xe.delete(Ve)}),xe.size===0){he(V);return}setTimeout(Ue,10)}Y.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let ge=null;function Te(V){ge&&ge(V)}function De(){Fe.stop()}function He(){Fe.start()}const Fe=new Dp;Fe.setAnimationLoop(Te),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(V){ge=V,_e.setAnimationLoop(V),V===null?Fe.stop():Fe.start()},_e.addEventListener("sessionstart",De),_e.addEventListener("sessionend",He),this.render=function(V,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(ce),ce=_e.getCamera()),V.isScene===!0&&V.onBeforeRender(_,V,ce,E),m=Oe.get(V,y.length),m.init(ce),y.push(m),$.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),le.setFromProjectionMatrix($),pe=this.localClippingEnabled,se=Ee.init(this.clippingPlanes,pe),v=Se.get(V,g.length),v.init(),g.push(v),_e.enabled===!0&&_e.isPresenting===!0){const Ue=_.xr.getDepthSensingMesh();Ue!==null&&at(Ue,ce,-1/0,_.sortObjects)}at(V,ce,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(z,W),B=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,B&&Ge.addToRenderList(v,V),this.info.render.frame++,se===!0&&Ee.beginShadows();const ye=m.state.shadowsArray;Re.render(ye,V,ce),se===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const xe=v.opaque,he=v.transmissive;if(m.setupLights(),ce.isArrayCamera){const Ue=ce.cameras;if(he.length>0)for(let Ve=0,je=Ue.length;Ve<je;Ve++){const $e=Ue[Ve];st(xe,he,V,$e)}B&&Ge.render(V);for(let Ve=0,je=Ue.length;Ve<je;Ve++){const $e=Ue[Ve];qe(v,V,$e,$e.viewport)}}else he.length>0&&st(xe,he,V,ce),B&&Ge.render(V),qe(v,V,ce);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),V.isScene===!0&&V.onAfterRender(_,V,ce),Ce.resetDefaultState(),D=-1,C=null,y.pop(),y.length>0?(m=y[y.length-1],se===!0&&Ee.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function at(V,ce,ye,xe){if(V.visible===!1)return;if(V.layers.test(ce.layers)){if(V.isGroup)ye=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(ce);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||le.intersectsSprite(V)){xe&&ue.setFromMatrixPosition(V.matrixWorld).applyMatrix4($);const Ve=me.update(V),je=V.material;je.visible&&v.push(V,Ve,je,ye,ue.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||le.intersectsObject(V))){const Ve=me.update(V),je=V.material;if(xe&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),ue.copy(V.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ue.copy(Ve.boundingSphere.center)),ue.applyMatrix4(V.matrixWorld).applyMatrix4($)),Array.isArray(je)){const $e=Ve.groups;for(let Qe=0,et=$e.length;Qe<et;Qe++){const Ke=$e[Qe],bt=je[Ke.materialIndex];bt&&bt.visible&&v.push(V,Ve,bt,ye,ue.z,Ke)}}else je.visible&&v.push(V,Ve,je,ye,ue.z,null)}}const Ue=V.children;for(let Ve=0,je=Ue.length;Ve<je;Ve++)at(Ue[Ve],ce,ye,xe)}function qe(V,ce,ye,xe){const he=V.opaque,Ue=V.transmissive,Ve=V.transparent;m.setupLightsView(ye),se===!0&&Ee.setGlobalState(_.clippingPlanes,ye),xe&&ee.viewport(b.copy(xe)),he.length>0&&Tt(he,ce,ye),Ue.length>0&&Tt(Ue,ce,ye),Ve.length>0&&Tt(Ve,ce,ye),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function st(V,ce,ye,xe){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[xe.id]===void 0&&(m.state.transmissionRenderTarget[xe.id]=new Ln(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Sn:xi,minFilter:ts,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const Ue=m.state.transmissionRenderTarget[xe.id],Ve=xe.viewport||b;Ue.setSize(Ve.z,Ve.w);const je=_.getRenderTarget();_.setRenderTarget(Ue),_.getClearColor(U),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),B&&Ge.render(ye);const $e=_.toneMapping;_.toneMapping=ss;const Qe=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),m.setupLightsView(xe),se===!0&&Ee.setGlobalState(_.clippingPlanes,xe),Tt(V,ye,xe),L.updateMultisampleRenderTarget(Ue),L.updateRenderTargetMipmap(Ue),Y.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ke=0,bt=ce.length;Ke<bt;Ke++){const Rt=ce[Ke],Ot=Rt.object,An=Rt.geometry,vt=Rt.material,Je=Rt.group;if(vt.side===Zn&&Ot.layers.test(xe.layers)){const sn=vt.side;vt.side=wn,vt.needsUpdate=!0,Mt(Ot,ye,xe,An,vt,Je),vt.side=sn,vt.needsUpdate=!0,et=!0}}et===!0&&(L.updateMultisampleRenderTarget(Ue),L.updateRenderTargetMipmap(Ue))}_.setRenderTarget(je),_.setClearColor(U,O),Qe!==void 0&&(xe.viewport=Qe),_.toneMapping=$e}function Tt(V,ce,ye){const xe=ce.isScene===!0?ce.overrideMaterial:null;for(let he=0,Ue=V.length;he<Ue;he++){const Ve=V[he],je=Ve.object,$e=Ve.geometry,Qe=xe===null?Ve.material:xe,et=Ve.group;je.layers.test(ye.layers)&&Mt(je,ce,ye,$e,Qe,et)}}function Mt(V,ce,ye,xe,he,Ue){V.onBeforeRender(_,ce,ye,xe,he,Ue),V.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),he.onBeforeRender(_,ce,ye,xe,V,Ue),he.transparent===!0&&he.side===Zn&&he.forceSinglePass===!1?(he.side=wn,he.needsUpdate=!0,_.renderBufferDirect(ye,ce,xe,he,V,Ue),he.side=as,he.needsUpdate=!0,_.renderBufferDirect(ye,ce,xe,he,V,Ue),he.side=Zn):_.renderBufferDirect(ye,ce,xe,he,V,Ue),V.onAfterRender(_,ce,ye,xe,he,Ue)}function dt(V,ce,ye){ce.isScene!==!0&&(ce=ve);const xe=Q.get(V),he=m.state.lights,Ue=m.state.shadowsArray,Ve=he.state.version,je=Ie.getParameters(V,he.state,Ue,ce,ye),$e=Ie.getProgramCacheKey(je);let Qe=xe.programs;xe.environment=V.isMeshStandardMaterial?ce.environment:null,xe.fog=ce.fog,xe.envMap=(V.isMeshStandardMaterial?X:I).get(V.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&V.envMap===null?ce.environmentRotation:V.envMapRotation,Qe===void 0&&(V.addEventListener("dispose",Z),Qe=new Map,xe.programs=Qe);let et=Qe.get($e);if(et!==void 0){if(xe.currentProgram===et&&xe.lightsStateVersion===Ve)return Si(V,je),et}else je.uniforms=Ie.getUniforms(V),V.onBeforeCompile(je,_),et=Ie.acquireProgram(je,$e),Qe.set($e,et),xe.uniforms=je.uniforms;const Ke=xe.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Ke.clippingPlanes=Ee.uniform),Si(V,je),xe.needsLights=Qa(V),xe.lightsStateVersion=Ve,xe.needsLights&&(Ke.ambientLightColor.value=he.state.ambient,Ke.lightProbe.value=he.state.probe,Ke.directionalLights.value=he.state.directional,Ke.directionalLightShadows.value=he.state.directionalShadow,Ke.spotLights.value=he.state.spot,Ke.spotLightShadows.value=he.state.spotShadow,Ke.rectAreaLights.value=he.state.rectArea,Ke.ltc_1.value=he.state.rectAreaLTC1,Ke.ltc_2.value=he.state.rectAreaLTC2,Ke.pointLights.value=he.state.point,Ke.pointLightShadows.value=he.state.pointShadow,Ke.hemisphereLights.value=he.state.hemi,Ke.directionalShadowMap.value=he.state.directionalShadowMap,Ke.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ke.spotShadowMap.value=he.state.spotShadowMap,Ke.spotLightMatrix.value=he.state.spotLightMatrix,Ke.spotLightMap.value=he.state.spotLightMap,Ke.pointShadowMap.value=he.state.pointShadowMap,Ke.pointShadowMatrix.value=he.state.pointShadowMatrix),xe.currentProgram=et,xe.uniformsList=null,et}function wt(V){if(V.uniformsList===null){const ce=V.currentProgram.getUniforms();V.uniformsList=la.seqWithValue(ce.seq,V.uniforms)}return V.uniformsList}function Si(V,ce){const ye=Q.get(V);ye.outputColorSpace=ce.outputColorSpace,ye.batching=ce.batching,ye.batchingColor=ce.batchingColor,ye.instancing=ce.instancing,ye.instancingColor=ce.instancingColor,ye.instancingMorph=ce.instancingMorph,ye.skinning=ce.skinning,ye.morphTargets=ce.morphTargets,ye.morphNormals=ce.morphNormals,ye.morphColors=ce.morphColors,ye.morphTargetsCount=ce.morphTargetsCount,ye.numClippingPlanes=ce.numClippingPlanes,ye.numIntersection=ce.numClipIntersection,ye.vertexAlphas=ce.vertexAlphas,ye.vertexTangents=ce.vertexTangents,ye.toneMapping=ce.toneMapping}function br(V,ce,ye,xe,he){ce.isScene!==!0&&(ce=ve),L.resetTextureUnits();const Ue=ce.fog,Ve=xe.isMeshStandardMaterial?ce.environment:null,je=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wi,$e=(xe.isMeshStandardMaterial?X:I).get(xe.envMap||Ve),Qe=xe.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,et=!!ye.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Ke=!!ye.morphAttributes.position,bt=!!ye.morphAttributes.normal,Rt=!!ye.morphAttributes.color;let Ot=ss;xe.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ot=_.toneMapping);const An=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,vt=An!==void 0?An.length:0,Je=Q.get(xe),sn=m.state.lights;if(se===!0&&(pe===!0||V!==C)){const Nn=V===C&&xe.id===D;Ee.setState(xe,V,Nn)}let _t=!1;xe.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==sn.state.version||Je.outputColorSpace!==je||he.isBatchedMesh&&Je.batching===!1||!he.isBatchedMesh&&Je.batching===!0||he.isBatchedMesh&&Je.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&Je.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&Je.instancing===!1||!he.isInstancedMesh&&Je.instancing===!0||he.isSkinnedMesh&&Je.skinning===!1||!he.isSkinnedMesh&&Je.skinning===!0||he.isInstancedMesh&&Je.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Je.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Je.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Je.instancingMorph===!1&&he.morphTexture!==null||Je.envMap!==$e||xe.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ee.numPlanes||Je.numIntersection!==Ee.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==et||Je.morphTargets!==Ke||Je.morphNormals!==bt||Je.morphColors!==Rt||Je.toneMapping!==Ot||Je.morphTargetsCount!==vt)&&(_t=!0):(_t=!0,Je.__version=xe.version);let jn=Je.currentProgram;_t===!0&&(jn=dt(xe,ce,he));let Os=!1,Cn=!1,el=!1;const zt=jn.getUniforms(),ji=Je.uniforms;if(ee.useProgram(jn.program)&&(Os=!0,Cn=!0,el=!0),xe.id!==D&&(D=xe.id,Cn=!0),Os||C!==V){q.reverseDepthBuffer?(k.copy(V.projectionMatrix),Dv(k),Iv(k),zt.setValue(T,"projectionMatrix",k)):zt.setValue(T,"projectionMatrix",V.projectionMatrix),zt.setValue(T,"viewMatrix",V.matrixWorldInverse);const Nn=zt.map.cameraPosition;Nn!==void 0&&Nn.setValue(T,oe.setFromMatrixPosition(V.matrixWorld)),q.logarithmicDepthBuffer&&zt.setValue(T,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&zt.setValue(T,"isOrthographic",V.isOrthographicCamera===!0),C!==V&&(C=V,Cn=!0,el=!0)}if(he.isSkinnedMesh){zt.setOptional(T,he,"bindMatrix"),zt.setOptional(T,he,"bindMatrixInverse");const Nn=he.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),zt.setValue(T,"boneTexture",Nn.boneTexture,L))}he.isBatchedMesh&&(zt.setOptional(T,he,"batchingTexture"),zt.setValue(T,"batchingTexture",he._matricesTexture,L),zt.setOptional(T,he,"batchingIdTexture"),zt.setValue(T,"batchingIdTexture",he._indirectTexture,L),zt.setOptional(T,he,"batchingColorTexture"),he._colorsTexture!==null&&zt.setValue(T,"batchingColorTexture",he._colorsTexture,L));const tl=ye.morphAttributes;if((tl.position!==void 0||tl.normal!==void 0||tl.color!==void 0)&&We.update(he,ye,jn),(Cn||Je.receiveShadow!==he.receiveShadow)&&(Je.receiveShadow=he.receiveShadow,zt.setValue(T,"receiveShadow",he.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(ji.envMap.value=$e,ji.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&ce.environment!==null&&(ji.envMapIntensity.value=ce.environmentIntensity),Cn&&(zt.setValue(T,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&wi(ji,el),Ue&&xe.fog===!0&&we.refreshFogUniforms(ji,Ue),we.refreshMaterialUniforms(ji,xe,F,R,m.state.transmissionRenderTarget[V.id]),la.upload(T,wt(Je),ji,L)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(la.upload(T,wt(Je),ji,L),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&zt.setValue(T,"center",he.center),zt.setValue(T,"modelViewMatrix",he.modelViewMatrix),zt.setValue(T,"normalMatrix",he.normalMatrix),zt.setValue(T,"modelMatrix",he.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){const Nn=xe.uniformsGroups;for(let nl=0,Kp=Nn.length;nl<Kp;nl++){const Wu=Nn[nl];H.update(Wu,jn),H.bind(Wu,jn)}}return jn}function wi(V,ce){V.ambientLightColor.needsUpdate=ce,V.lightProbe.needsUpdate=ce,V.directionalLights.needsUpdate=ce,V.directionalLightShadows.needsUpdate=ce,V.pointLights.needsUpdate=ce,V.pointLightShadows.needsUpdate=ce,V.spotLights.needsUpdate=ce,V.spotLightShadows.needsUpdate=ce,V.rectAreaLights.needsUpdate=ce,V.hemisphereLights.needsUpdate=ce}function Qa(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(V,ce,ye){Q.get(V.texture).__webglTexture=ce,Q.get(V.depthTexture).__webglTexture=ye;const xe=Q.get(V);xe.__hasExternalTextures=!0,xe.__autoAllocateDepthBuffer=ye===void 0,xe.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(V,ce){const ye=Q.get(V);ye.__webglFramebuffer=ce,ye.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(V,ce=0,ye=0){E=V,w=ce,S=ye;let xe=!0,he=null,Ue=!1,Ve=!1;if(V){const $e=Q.get(V);if($e.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(T.FRAMEBUFFER,null),xe=!1;else if($e.__webglFramebuffer===void 0)L.setupRenderTarget(V);else if($e.__hasExternalTextures)L.rebindTextures(V,Q.get(V.texture).__webglTexture,Q.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){const Ke=V.depthTexture;if($e.__boundDepthTexture!==Ke){if(Ke!==null&&Q.has(Ke)&&(V.width!==Ke.image.width||V.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(V)}}const Qe=V.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ve=!0);const et=Q.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(et[ce])?he=et[ce][ye]:he=et[ce],Ue=!0):V.samples>0&&L.useMultisampledRTT(V)===!1?he=Q.get(V).__webglMultisampledFramebuffer:Array.isArray(et)?he=et[ye]:he=et,b.copy(V.viewport),M.copy(V.scissor),P=V.scissorTest}else b.copy(re).multiplyScalar(F).floor(),M.copy(ae).multiplyScalar(F).floor(),P=te;if(ee.bindFramebuffer(T.FRAMEBUFFER,he)&&xe&&ee.drawBuffers(V,he),ee.viewport(b),ee.scissor(M),ee.setScissorTest(P),Ue){const $e=Q.get(V.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e.__webglTexture,ye)}else if(Ve){const $e=Q.get(V.texture),Qe=ce||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,$e.__webglTexture,ye||0,Qe)}D=-1},this.readRenderTargetPixels=function(V,ce,ye,xe,he,Ue,Ve){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Q.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je){ee.bindFramebuffer(T.FRAMEBUFFER,je);try{const $e=V.texture,Qe=$e.format,et=$e.type;if(!q.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=V.width-xe&&ye>=0&&ye<=V.height-he&&T.readPixels(ce,ye,xe,he,Xe.convert(Qe),Xe.convert(et),Ue)}finally{const $e=E!==null?Q.get(E).__webglFramebuffer:null;ee.bindFramebuffer(T.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(V,ce,ye,xe,he,Ue,Ve){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Q.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je){const $e=V.texture,Qe=$e.format,et=$e.type;if(!q.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=V.width-xe&&ye>=0&&ye<=V.height-he){ee.bindFramebuffer(T.FRAMEBUFFER,je);const Ke=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ke),T.bufferData(T.PIXEL_PACK_BUFFER,Ue.byteLength,T.STREAM_READ),T.readPixels(ce,ye,xe,he,Xe.convert(Qe),Xe.convert(et),0);const bt=E!==null?Q.get(E).__webglFramebuffer:null;ee.bindFramebuffer(T.FRAMEBUFFER,bt);const Rt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Rv(T,Rt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ke),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Ue),T.deleteBuffer(Ke),T.deleteSync(Rt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(V,ce=null,ye=0){V.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,V=arguments[1]);const xe=Math.pow(2,-ye),he=Math.floor(V.image.width*xe),Ue=Math.floor(V.image.height*xe),Ve=ce!==null?ce.x:0,je=ce!==null?ce.y:0;L.setTexture2D(V,0),T.copyTexSubImage2D(T.TEXTURE_2D,ye,0,0,Ve,je,he,Ue),ee.unbindTexture()},this.copyTextureToTexture=function(V,ce,ye=null,xe=null,he=0){V.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),xe=arguments[0]||null,V=arguments[1],ce=arguments[2],he=arguments[3]||0,ye=null);let Ue,Ve,je,$e,Qe,et;ye!==null?(Ue=ye.max.x-ye.min.x,Ve=ye.max.y-ye.min.y,je=ye.min.x,$e=ye.min.y):(Ue=V.image.width,Ve=V.image.height,je=0,$e=0),xe!==null?(Qe=xe.x,et=xe.y):(Qe=0,et=0);const Ke=Xe.convert(ce.format),bt=Xe.convert(ce.type);L.setTexture2D(ce,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,ce.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,ce.unpackAlignment);const Rt=T.getParameter(T.UNPACK_ROW_LENGTH),Ot=T.getParameter(T.UNPACK_IMAGE_HEIGHT),An=T.getParameter(T.UNPACK_SKIP_PIXELS),vt=T.getParameter(T.UNPACK_SKIP_ROWS),Je=T.getParameter(T.UNPACK_SKIP_IMAGES),sn=V.isCompressedTexture?V.mipmaps[he]:V.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,sn.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,sn.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,je),T.pixelStorei(T.UNPACK_SKIP_ROWS,$e),V.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,he,Qe,et,Ue,Ve,Ke,bt,sn.data):V.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,he,Qe,et,sn.width,sn.height,Ke,sn.data):T.texSubImage2D(T.TEXTURE_2D,he,Qe,et,Ue,Ve,Ke,bt,sn),T.pixelStorei(T.UNPACK_ROW_LENGTH,Rt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ot),T.pixelStorei(T.UNPACK_SKIP_PIXELS,An),T.pixelStorei(T.UNPACK_SKIP_ROWS,vt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Je),he===0&&ce.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(V,ce,ye=null,xe=null,he=0){V.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ye=arguments[0]||null,xe=arguments[1]||null,V=arguments[2],ce=arguments[3],he=arguments[4]||0);let Ue,Ve,je,$e,Qe,et,Ke,bt,Rt;const Ot=V.isCompressedTexture?V.mipmaps[he]:V.image;ye!==null?(Ue=ye.max.x-ye.min.x,Ve=ye.max.y-ye.min.y,je=ye.max.z-ye.min.z,$e=ye.min.x,Qe=ye.min.y,et=ye.min.z):(Ue=Ot.width,Ve=Ot.height,je=Ot.depth,$e=0,Qe=0,et=0),xe!==null?(Ke=xe.x,bt=xe.y,Rt=xe.z):(Ke=0,bt=0,Rt=0);const An=Xe.convert(ce.format),vt=Xe.convert(ce.type);let Je;if(ce.isData3DTexture)L.setTexture3D(ce,0),Je=T.TEXTURE_3D;else if(ce.isDataArrayTexture||ce.isCompressedArrayTexture)L.setTexture2DArray(ce,0),Je=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,ce.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,ce.unpackAlignment);const sn=T.getParameter(T.UNPACK_ROW_LENGTH),_t=T.getParameter(T.UNPACK_IMAGE_HEIGHT),jn=T.getParameter(T.UNPACK_SKIP_PIXELS),Os=T.getParameter(T.UNPACK_SKIP_ROWS),Cn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ot.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ot.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,$e),T.pixelStorei(T.UNPACK_SKIP_ROWS,Qe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,et),V.isDataTexture||V.isData3DTexture?T.texSubImage3D(Je,he,Ke,bt,Rt,Ue,Ve,je,An,vt,Ot.data):ce.isCompressedArrayTexture?T.compressedTexSubImage3D(Je,he,Ke,bt,Rt,Ue,Ve,je,An,Ot.data):T.texSubImage3D(Je,he,Ke,bt,Rt,Ue,Ve,je,An,vt,Ot),T.pixelStorei(T.UNPACK_ROW_LENGTH,sn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,_t),T.pixelStorei(T.UNPACK_SKIP_PIXELS,jn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Os),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Cn),he===0&&ce.generateMipmaps&&T.generateMipmap(Je),ee.unbindTexture()},this.initRenderTarget=function(V){Q.get(V).__webglFramebuffer===void 0&&L.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?L.setTextureCube(V,0):V.isData3DTexture?L.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?L.setTexture2DArray(V,0):L.setTexture2D(V,0),ee.unbindTexture()},this.resetState=function(){w=0,S=0,E=null,ee.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ru?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===ja?"display-p3":"srgb"}}class Op extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $a extends gn{constructor(e=null,t=1,i=1,s,a,u,o,r,c=nn,p=nn,l,f){super(null,u,o,r,c,p,s,a,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _f extends Gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zs=new pt,yf=new pt,Xo=[],xf=new Is,WM=new pt,Ir=new ft,Lr=new vr;class Ra extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _f(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,WM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),xf.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(xf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),Lr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,u=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[u+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),e.ray.intersectsSphere(Lr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Zs),yf.multiplyMatrices(i,Zs),Ir.matrixWorld=yf,Ir.raycast(e,Xo);for(let u=0,o=Xo.length;u<o;u++){const r=Xo[u];r.instanceId=a,r.object=this,t.push(r)}Xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _f(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $a(new Float32Array(s*this.count),s,this.count,wu,In));const a=this.morphTexture.source.data.data;let u=0;for(let c=0;c<i.length;c++)u+=i[c];const o=this.geometry.morphTargetsRelative?1:1-u,r=s*e;a[r]=o,a.set(i,r+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Fp extends Ls{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bf=new pt,Qc=new Sp,$o=new vr,Yo=new J;class Fu extends Vt{constructor(e=new Bt,t=new Fp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,u=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=a,e.ray.intersectsSphere($o)===!1)return;bf.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(bf);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),r=o*o,c=i.index,l=i.attributes.position;if(c!==null){const f=Math.max(0,u.start),h=Math.min(c.count,u.start+u.count);for(let d=f,v=h;d<v;d++){const m=c.getX(d);Yo.fromBufferAttribute(l,m),Mf(Yo,m,r,s,e,t,this)}}else{const f=Math.max(0,u.start),h=Math.min(l.count,u.start+u.count);for(let d=f,v=h;d<v;d++)Yo.fromBufferAttribute(l,d),Mf(Yo,d,r,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=s.length;a<u;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Mf(n,e,t,i,s,a,u){const o=Qc.distanceSqToPoint(n);if(o<t){const r=new J;Qc.closestPointToPoint(n,r),r.applyMatrix4(i);const c=s.ray.origin.distanceTo(r);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:r,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Bp extends gn{constructor(e,t,i,s,a,u,o,r,c){super(e,t,i,s,a,u,o,r,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let u=1;u<=e;u++)i=this.getPoint(u/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const a=i.length;let u;t?u=t:u=e*i[a-1];let o=0,r=a-1,c;for(;o<=r;)if(s=Math.floor(o+(r-o)/2),c=i[s]-u,c<0)o=s+1;else if(c>0)r=s-1;else{r=s;break}if(s=r,i[s]===u)return s/(a-1);const p=i[s],f=i[s+1]-p,h=(u-p)/f;return(s+h)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const u=this.getPoint(s),o=this.getPoint(a),r=t||(u.isVector2?new ze:new J);return r.copy(o).sub(u).normalize(),r}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new J,s=[],a=[],u=[],o=new J,r=new pt;for(let h=0;h<=e;h++){const d=h/e;s[h]=this.getTangentAt(d,new J)}a[0]=new J,u[0]=new J;let c=Number.MAX_VALUE;const p=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);p<=c&&(c=p,i.set(1,0,0)),l<=c&&(c=l,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),u[0].crossVectors(s[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),u[h]=u[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const d=Math.acos(Xt(s[h-1].dot(s[h]),-1,1));a[h].applyMatrix4(r.makeRotationAxis(o,d))}u[h].crossVectors(s[h],a[h])}if(t===!0){let h=Math.acos(Xt(a[0].dot(a[e]),-1,1));h/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let d=1;d<=e;d++)a[d].applyMatrix4(r.makeRotationAxis(s[d],h*d)),u[d].crossVectors(s[d],a[d])}return{tangents:s,normals:a,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Bu extends Mi{constructor(e=0,t=0,i=1,s=1,a=0,u=Math.PI*2,o=!1,r=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=u,this.aClockwise=o,this.aRotation=r}getPoint(e,t=new ze){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const u=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(u?a=0:a=s),this.aClockwise===!0&&!u&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let r=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const p=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=r-this.aX,h=c-this.aY;r=f*p-h*l+this.aX,c=f*l+h*p+this.aY}return i.set(r,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class jM extends Bu{constructor(e,t,i,s,a,u){super(e,t,i,i,s,a,u),this.isArcCurve=!0,this.type="ArcCurve"}}function zu(){let n=0,e=0,t=0,i=0;function s(a,u,o,r){n=a,e=o,t=-3*a+3*u-2*o-r,i=2*a-2*u+o+r}return{initCatmullRom:function(a,u,o,r,c){s(u,o,c*(o-a),c*(r-u))},initNonuniformCatmullRom:function(a,u,o,r,c,p,l){let f=(u-a)/c-(o-a)/(c+p)+(o-u)/p,h=(o-u)/p-(r-u)/(p+l)+(r-o)/l;f*=p,h*=p,s(u,o,f,h)},calc:function(a){const u=a*a,o=u*a;return n+e*a+t*u+i*o}}}const qo=new J,jl=new zu,Xl=new zu,$l=new zu;class ho extends Mi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new J){const i=t,s=this.points,a=s.length,u=(a-(this.closed?0:1))*e;let o=Math.floor(u),r=u-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:r===0&&o===a-1&&(o=a-2,r=1);let c,p;this.closed||o>0?c=s[(o-1)%a]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);const l=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?p=s[(o+2)%a]:(qo.subVectors(s[a-1],s[a-2]).add(s[a-1]),p=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let d=Math.pow(c.distanceToSquared(l),h),v=Math.pow(l.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(p),h);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),jl.initNonuniformCatmullRom(c.x,l.x,f.x,p.x,d,v,m),Xl.initNonuniformCatmullRom(c.y,l.y,f.y,p.y,d,v,m),$l.initNonuniformCatmullRom(c.z,l.z,f.z,p.z,d,v,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,l.x,f.x,p.x,this.tension),Xl.initCatmullRom(c.y,l.y,f.y,p.y,this.tension),$l.initCatmullRom(c.z,l.z,f.z,p.z,this.tension));return i.set(jl.calc(r),Xl.calc(r),$l.calc(r)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sf(n,e,t,i,s){const a=(i-e)*.5,u=(s-t)*.5,o=n*n,r=n*o;return(2*t-2*i+a+u)*r+(-3*t+3*i-2*a-u)*o+a*n+t}function XM(n,e){const t=1-n;return t*t*e}function $M(n,e){return 2*(1-n)*n*e}function YM(n,e){return n*n*e}function Qr(n,e,t,i){return XM(n,e)+$M(n,t)+YM(n,i)}function qM(n,e){const t=1-n;return t*t*t*e}function KM(n,e){const t=1-n;return 3*t*t*n*e}function JM(n,e){return 3*(1-n)*n*n*e}function ZM(n,e){return n*n*n*e}function eo(n,e,t,i,s){return qM(n,e)+KM(n,t)+JM(n,i)+ZM(n,s)}class zp extends Mi{constructor(e=new ze,t=new ze,i=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ze){const i=t,s=this.v0,a=this.v1,u=this.v2,o=this.v3;return i.set(eo(e,s.x,a.x,u.x,o.x),eo(e,s.y,a.y,u.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class QM extends Mi{constructor(e=new J,t=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new J){const i=t,s=this.v0,a=this.v1,u=this.v2,o=this.v3;return i.set(eo(e,s.x,a.x,u.x,o.x),eo(e,s.y,a.y,u.y,o.y),eo(e,s.z,a.z,u.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kp extends Mi{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e1 extends Mi{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vp extends Mi{constructor(e=new ze,t=new ze,i=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ze){const i=t,s=this.v0,a=this.v1,u=this.v2;return i.set(Qr(e,s.x,a.x,u.x),Qr(e,s.y,a.y,u.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hp extends Mi{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){const i=t,s=this.v0,a=this.v1,u=this.v2;return i.set(Qr(e,s.x,a.x,u.x),Qr(e,s.y,a.y,u.y),Qr(e,s.z,a.z,u.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gp extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){const i=t,s=this.points,a=(s.length-1)*e,u=Math.floor(a),o=a-u,r=s[u===0?u:u-1],c=s[u],p=s[u>s.length-2?s.length-1:u+1],l=s[u>s.length-3?s.length-1:u+2];return i.set(Sf(o,r.x,c.x,p.x,l.x),Sf(o,r.y,c.y,p.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ze().fromArray(s))}return this}}var eu=Object.freeze({__proto__:null,ArcCurve:jM,CatmullRomCurve3:ho,CubicBezierCurve:zp,CubicBezierCurve3:QM,EllipseCurve:Bu,LineCurve:kp,LineCurve3:e1,QuadraticBezierCurve:Vp,QuadraticBezierCurve3:Hp,SplineCurve:Gp});class t1 extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const u=s[a]-i,o=this.curves[a],r=o.getLength(),c=r===0?0:1-u/r;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const u=a[s],o=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,r=u.getPoints(o);for(let c=0;c<r.length;c++){const p=r[c];i&&i.equals(p)||(t.push(p),i=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new eu[s.type]().fromJSON(s))}return this}}class n1 extends t1{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new kp(this.currentPoint.clone(),new ze(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const a=new Vp(this.currentPoint.clone(),new ze(e,t),new ze(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,u){const o=new zp(this.currentPoint.clone(),new ze(e,t),new ze(i,s),new ze(a,u));return this.curves.push(o),this.currentPoint.set(a,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Gp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,u){const o=this.currentPoint.x,r=this.currentPoint.y;return this.absarc(e+o,t+r,i,s,a,u),this}absarc(e,t,i,s,a,u){return this.absellipse(e,t,i,i,s,a,u),this}ellipse(e,t,i,s,a,u,o,r){const c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,i,s,a,u,o,r),this}absellipse(e,t,i,s,a,u,o,r){const c=new Bu(e,t,i,s,a,u,o,r);if(this.curves.length>0){const l=c.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(c);const p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ku extends Bt{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);const a=[],u=[],o=[],r=[],c=[],p=1/t,l=new J,f=new ze,h=new J,d=new J,v=new J;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),r.push(h.x,h.y,h.z);break;case e.length-1:r.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,d.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),r.push(h.x,h.y,h.z),v.copy(d)}for(let y=0;y<=t;y++){const _=i+y*p*s,x=Math.sin(_),w=Math.cos(_);for(let S=0;S<=e.length-1;S++){l.x=e[S].x*x,l.y=e[S].y,l.z=e[S].x*w,u.push(l.x,l.y,l.z),f.x=y/t,f.y=S/(e.length-1),o.push(f.x,f.y);const E=r[3*S+0]*x,D=r[3*S+1],C=r[3*S+0]*w;c.push(E,D,C)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,w=x,S=x+e.length,E=x+e.length+1,D=x+1;a.push(w,S,D),a.push(E,D,S)}this.setIndex(a),this.setAttribute("position",new lt(u,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ku(e.points,e.segments,e.phiStart,e.phiLength)}}class Ya extends ku{constructor(e=1,t=1,i=4,s=8){const a=new n1;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new Ya(e.radius,e.length,e.capSegments,e.radialSegments)}}class Da extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],u=[],o=[],r=[],c=new J,p=new ze;u.push(0,0,0),o.push(0,0,1),r.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const h=i+l/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),u.push(c.x,c.y,c.z),o.push(0,0,1),p.x=(u[f]/e+1)/2,p.y=(u[f+1]/e+1)/2,r.push(p.x,p.y)}for(let l=1;l<=t;l++)a.push(l,l+1,0);this.setIndex(a),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(r,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class hn extends Bt{constructor(e=1,t=1,i=1,s=32,a=1,u=!1,o=0,r=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:u,thetaStart:o,thetaLength:r};const c=this;s=Math.floor(s),a=Math.floor(a);const p=[],l=[],f=[],h=[];let d=0;const v=[],m=i/2;let g=0;y(),u===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(p),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(h,2));function y(){const x=new J,w=new J;let S=0;const E=(t-e)/i;for(let D=0;D<=a;D++){const C=[],b=D/a,M=b*(t-e)+e;for(let P=0;P<=s;P++){const U=P/s,O=U*r+o,A=Math.sin(O),R=Math.cos(O);w.x=M*A,w.y=-b*i+m,w.z=M*R,l.push(w.x,w.y,w.z),x.set(A,E,R).normalize(),f.push(x.x,x.y,x.z),h.push(U,1-b),C.push(d++)}v.push(C)}for(let D=0;D<s;D++)for(let C=0;C<a;C++){const b=v[C][D],M=v[C+1][D],P=v[C+1][D+1],U=v[C][D+1];e>0&&(p.push(b,M,U),S+=3),t>0&&(p.push(M,P,U),S+=3)}c.addGroup(g,S,0),g+=S}function _(x){const w=d,S=new ze,E=new J;let D=0;const C=x===!0?e:t,b=x===!0?1:-1;for(let P=1;P<=s;P++)l.push(0,m*b,0),f.push(0,b,0),h.push(.5,.5),d++;const M=d;for(let P=0;P<=s;P++){const O=P/s*r+o,A=Math.cos(O),R=Math.sin(O);E.x=C*R,E.y=m*b,E.z=C*A,l.push(E.x,E.y,E.z),f.push(0,b,0),S.x=A*.5+.5,S.y=R*.5*b+.5,h.push(S.x,S.y),d++}for(let P=0;P<s;P++){const U=w+P,O=M+P;x===!0?p.push(O,O+1,U):p.push(O+1,O,U),D+=3}c.addGroup(g,D,x===!0?1:2),g+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qa extends Bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],u=[];o(s),c(i),p(),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(a.slice(),3)),this.setAttribute("uv",new lt(u,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new J,x=new J,w=new J;for(let S=0;S<t.length;S+=3)h(t[S+0],_),h(t[S+1],x),h(t[S+2],w),r(_,x,w,y)}function r(y,_,x,w){const S=w+1,E=[];for(let D=0;D<=S;D++){E[D]=[];const C=y.clone().lerp(x,D/S),b=_.clone().lerp(x,D/S),M=S-D;for(let P=0;P<=M;P++)P===0&&D===S?E[D][P]=C:E[D][P]=C.clone().lerp(b,P/M)}for(let D=0;D<S;D++)for(let C=0;C<2*(S-D)-1;C++){const b=Math.floor(C/2);C%2===0?(f(E[D][b+1]),f(E[D+1][b]),f(E[D][b])):(f(E[D][b+1]),f(E[D+1][b+1]),f(E[D+1][b]))}}function c(y){const _=new J;for(let x=0;x<a.length;x+=3)_.x=a[x+0],_.y=a[x+1],_.z=a[x+2],_.normalize().multiplyScalar(y),a[x+0]=_.x,a[x+1]=_.y,a[x+2]=_.z}function p(){const y=new J;for(let _=0;_<a.length;_+=3){y.x=a[_+0],y.y=a[_+1],y.z=a[_+2];const x=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;u.push(x,1-w)}d(),l()}function l(){for(let y=0;y<u.length;y+=6){const _=u[y+0],x=u[y+2],w=u[y+4],S=Math.max(_,x,w),E=Math.min(_,x,w);S>.9&&E<.1&&(_<.2&&(u[y+0]+=1),x<.2&&(u[y+2]+=1),w<.2&&(u[y+4]+=1))}}function f(y){a.push(y.x,y.y,y.z)}function h(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function d(){const y=new J,_=new J,x=new J,w=new J,S=new ze,E=new ze,D=new ze;for(let C=0,b=0;C<a.length;C+=9,b+=6){y.set(a[C+0],a[C+1],a[C+2]),_.set(a[C+3],a[C+4],a[C+5]),x.set(a[C+6],a[C+7],a[C+8]),S.set(u[b+0],u[b+1]),E.set(u[b+2],u[b+3]),D.set(u[b+4],u[b+5]),w.copy(y).add(_).add(x).divideScalar(3);const M=m(w);v(S,b+0,y,M),v(E,b+2,_,M),v(D,b+4,x,M)}}function v(y,_,x,w){w<0&&y.x===1&&(u[_]=y.x-1),x.x===0&&x.z===0&&(u[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.vertices,e.indices,e.radius,e.details)}}class yr extends qa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,u,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yr(e.radius,e.detail)}}class Ka extends qa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ka(e.radius,e.detail)}}class Vu extends Bt{constructor(e=.5,t=1,i=32,s=1,a=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:u},i=Math.max(3,i),s=Math.max(1,s);const o=[],r=[],c=[],p=[];let l=e;const f=(t-e)/s,h=new J,d=new ze;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const g=a+m/i*u;h.x=l*Math.cos(g),h.y=l*Math.sin(g),r.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(h.x/t+1)/2,d.y=(h.y/t+1)/2,p.push(d.x,d.y)}l+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let g=0;g<i;g++){const y=g+m,_=y,x=y+i+1,w=y+i+2,S=y+1;o.push(_,x,S),o.push(x,w,S)}}this.setIndex(o),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class rs extends Bt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,u=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:u,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const r=Math.min(u+o,Math.PI);let c=0;const p=[],l=new J,f=new J,h=[],d=[],v=[],m=[];for(let g=0;g<=i;g++){const y=[],_=g/i;let x=0;g===0&&u===0?x=.5/t:g===i&&r===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const S=w/t;l.x=-e*Math.cos(s+S*a)*Math.sin(u+_*o),l.y=e*Math.cos(u+_*o),l.z=e*Math.sin(s+S*a)*Math.sin(u+_*o),d.push(l.x,l.y,l.z),f.copy(l).normalize(),v.push(f.x,f.y,f.z),m.push(S+x,1-_),y.push(c++)}p.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){const _=p[g][y+1],x=p[g][y],w=p[g+1][y],S=p[g+1][y+1];(g!==0||u>0)&&h.push(_,x,S),(g!==i-1||r<Math.PI)&&h.push(x,w,S)}this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dr extends Bt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const u=[],o=[],r=[],c=[],p=new J,l=new J,f=new J;for(let h=0;h<=i;h++)for(let d=0;d<=s;d++){const v=d/s*a,m=h/i*Math.PI*2;l.x=(e+t*Math.cos(m))*Math.cos(v),l.y=(e+t*Math.cos(m))*Math.sin(v),l.z=t*Math.sin(m),o.push(l.x,l.y,l.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),f.subVectors(l,p).normalize(),r.push(f.x,f.y,f.z),c.push(d/s),c.push(h/i)}for(let h=1;h<=i;h++)for(let d=1;d<=s;d++){const v=(s+1)*h+d-1,m=(s+1)*(h-1)+d-1,g=(s+1)*(h-1)+d,y=(s+1)*h+d;u.push(v,m,y),u.push(m,g,y)}this.setIndex(u),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pr extends Bt{constructor(e=new Hp(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const u=e.computeFrenetFrames(t,a);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const o=new J,r=new J,c=new ze;let p=new J;const l=[],f=[],h=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(h,2));function v(){for(let _=0;_<t;_++)m(_);m(a===!1?t:0),y(),g()}function m(_){p=e.getPointAt(_/t,p);const x=u.normals[_],w=u.binormals[_];for(let S=0;S<=s;S++){const E=S/s*Math.PI*2,D=Math.sin(E),C=-Math.cos(E);r.x=C*x.x+D*w.x,r.y=C*x.y+D*w.y,r.z=C*x.z+D*w.z,r.normalize(),f.push(r.x,r.y,r.z),o.x=p.x+i*r.x,o.y=p.y+i*r.y,o.z=p.z+i*r.z,l.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){const w=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),E=(s+1)*_+x,D=(s+1)*(_-1)+x;d.push(w,S,D),d.push(S,E,D)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)c.x=_/t,c.y=x/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new pr(new eu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class i1 extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yt extends Ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ts extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class s1 extends Ls{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}const wf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class r1{constructor(e,t,i){const s=this;let a=!1,u=0,o=0,r;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(p){o++,a===!1&&s.onStart!==void 0&&s.onStart(p,u,o),a=!0},this.itemEnd=function(p){u++,s.onProgress!==void 0&&s.onProgress(p,u,o),u===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return r?r(p):p},this.setURLModifier=function(p){return r=p,this},this.addHandler=function(p,l){return c.push(p,l),this},this.removeHandler=function(p){const l=c.indexOf(p);return l!==-1&&c.splice(l,2),this},this.getHandler=function(p){for(let l=0,f=c.length;l<f;l+=2){const h=c[l],d=c[l+1];if(h.global&&(h.lastIndex=0),h.test(p))return d}return null}}}const o1=new r1;class Hu{constructor(e){this.manager=e!==void 0?e:o1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Hu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Di={};class a1 extends Error{constructor(e,t){super(e),this.response=t}}class l1 extends Hu{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=wf.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:i,onError:s});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:i,onError:s});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,r=this.responseType;fetch(u).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const p=Di[e],l=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=f?parseInt(f):0,d=h!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){l.read().then(({done:_,value:x})=>{if(_)g.close();else{v+=x.byteLength;const w=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:h});for(let S=0,E=p.length;S<E;S++){const D=p[S];D.onProgress&&D.onProgress(w)}g.enqueue(x),y()}},_=>{g.error(_)})}}});return new Response(m)}else throw new a1(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(r){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(p=>new DOMParser().parseFromString(p,o));case"json":return c.json();default:if(o===void 0)return c.text();{const l=/charset="?([^;"\s]*)"?/i.exec(o),f=l&&l[1]?l[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(d=>h.decode(d))}}}).then(c=>{wf.add(e,c);const p=Di[e];delete Di[e];for(let l=0,f=p.length;l<f;l++){const h=p[l];h.onLoad&&h.onLoad(c)}}).catch(c=>{const p=Di[e];if(p===void 0)throw this.manager.itemError(e),c;delete Di[e];for(let l=0,f=p.length;l<f;l++){const h=p[l];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class c1 extends Hu{constructor(e){super(e)}load(e,t,i,s){const a=this,u=new $a,o=new l1(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(e,function(r){let c;try{c=a.parse(r)}catch(p){if(s!==void 0)s(p);else{console.error(p);return}}c.image!==void 0?u.image=c.image:c.data!==void 0&&(u.image.width=c.width,u.image.height=c.height,u.image.data=c.data),u.wrapS=c.wrapS!==void 0?c.wrapS:ki,u.wrapT=c.wrapT!==void 0?c.wrapT:ki,u.magFilter=c.magFilter!==void 0?c.magFilter:pn,u.minFilter=c.minFilter!==void 0?c.minFilter:pn,u.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(u.colorSpace=c.colorSpace),c.flipY!==void 0&&(u.flipY=c.flipY),c.format!==void 0&&(u.format=c.format),c.type!==void 0&&(u.type=c.type),c.mipmaps!==void 0&&(u.mipmaps=c.mipmaps,u.minFilter=ts),c.mipmapCount===1&&(u.minFilter=pn),c.generateMipmaps!==void 0&&(u.generateMipmaps=c.generateMipmaps),u.needsUpdate=!0,t&&t(u,c)},i,s),u}}class Gu extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class u1 extends Gu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yl=new pt,Ef=new J,Tf=new J;class Wp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Iu,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Af=new pt,Nr=new J,ql=new J;class h1 extends Wp{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Nr),ql.copy(i.position),ql.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ql),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Af.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Af)}}class f1 extends Gu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new h1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class d1 extends Wp{constructor(){super(new Lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class p1 extends Gu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new d1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class m1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Cf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Cf(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yu);const ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const g1=new Lu(-1,1,1,-1,0,1);class v1 extends Bt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const _1=new v1;class Ja{constructor(e){this._mesh=new ft(_1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class jp extends Us{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=di.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ja(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Pf extends Us{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let u,o;this.inverse?(u=0,o=1):(u=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,u,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class y1 extends Us{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class x1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ze);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jp(ca),this.copyPass.material.blending=en,this.clock=new m1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,a=this.passes.length;s<a;s++){const u=this.passes[s];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),u.needsSwap){if(i){const o=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Pf!==void 0&&(u instanceof Pf?i=!0:u instanceof y1&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class b1 extends Us{constructor(e,t,i=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ze}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let a,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=s}}const M1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class S1 extends Us{constructor(){super();const e=M1;this.uniforms=di.clone(e.uniforms),this.material=new i1({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ja(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===op?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ap?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ko={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ze},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new pt},cameraProjectionMatrixInverse:{value:new pt},cameraWorldMatrix:{value:new pt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new J(-1,-1,-1)},sceneBoxMax:{value:new J(1,1,1)}},vertexShader:`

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
		}`},Jo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Kl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function w1(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=E1(e),i=t.length,s=new Uint8Array(i*4);for(let u=0;u<i;++u){const o=t[u],r=2*Math.PI*o/i,c=new J(Math.cos(r),Math.sin(r),0).normalize();s[u*4]=(c.x*.5+.5)*255,s[u*4+1]=(c.y*.5+.5)*255,s[u*4+2]=127,s[u*4+3]=255}const a=new $a(s,e,e);return a.wrapS=ls,a.wrapT=ls,a.needsUpdate=!0,a}function E1(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),a=e-1;for(let u=1;u<=t;){if(s===-1&&a===e?(a=e-2,s=0):(a===e&&(a=0),s<0&&(s=e-1)),i[s*e+a]!==0){a-=2,s++;continue}else i[s*e+a]=u++;a++,s--}return i}const Zo={defines:{SAMPLES:16,SAMPLE_VECTORS:Xp(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ze},cameraProjectionMatrixInverse:{value:new pt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Xp(n,e,t){const i=T1(n,e,t);let s="vec3[SAMPLES](";for(let a=0;a<n;a++){const u=i[a];s+=`vec3(${u.x}, ${u.y}, ${u.z})${a<n-1?",":")"}`}return s}function T1(n,e,t){const i=[];for(let s=0;s<n;s++){const a=2*Math.PI*e*s/n,u=Math.pow(s/(n-1),t);i.push(new J(Math.cos(a),Math.sin(a),u))}return i}class A1{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,i){return e[0]*t+e[1]*i}dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}dot4(e,t,i,s,a){return e[0]*t+e[1]*i+e[2]*s+e[3]*a}noise(e,t){let i,s,a;const u=.5*(Math.sqrt(3)-1),o=(e+t)*u,r=Math.floor(e+o),c=Math.floor(t+o),p=(3-Math.sqrt(3))/6,l=(r+c)*p,f=r-l,h=c-l,d=e-f,v=t-h;let m,g;d>v?(m=1,g=0):(m=0,g=1);const y=d-m+p,_=v-g+p,x=d-1+2*p,w=v-1+2*p,S=r&255,E=c&255,D=this.perm[S+this.perm[E]]%12,C=this.perm[S+m+this.perm[E+g]]%12,b=this.perm[S+1+this.perm[E+1]]%12;let M=.5-d*d-v*v;M<0?i=0:(M*=M,i=M*M*this.dot(this.grad3[D],d,v));let P=.5-y*y-_*_;P<0?s=0:(P*=P,s=P*P*this.dot(this.grad3[C],y,_));let U=.5-x*x-w*w;return U<0?a=0:(U*=U,a=U*U*this.dot(this.grad3[b],x,w)),70*(i+s+a)}noise3d(e,t,i){let s,a,u,o;const c=(e+t+i)*.3333333333333333,p=Math.floor(e+c),l=Math.floor(t+c),f=Math.floor(i+c),h=1/6,d=(p+l+f)*h,v=p-d,m=l-d,g=f-d,y=e-v,_=t-m,x=i-g;let w,S,E,D,C,b;y>=_?_>=x?(w=1,S=0,E=0,D=1,C=1,b=0):y>=x?(w=1,S=0,E=0,D=1,C=0,b=1):(w=0,S=0,E=1,D=1,C=0,b=1):_<x?(w=0,S=0,E=1,D=0,C=1,b=1):y<x?(w=0,S=1,E=0,D=0,C=1,b=1):(w=0,S=1,E=0,D=1,C=1,b=0);const M=y-w+h,P=_-S+h,U=x-E+h,O=y-D+2*h,A=_-C+2*h,R=x-b+2*h,F=y-1+3*h,z=_-1+3*h,W=x-1+3*h,re=p&255,ae=l&255,te=f&255,le=this.perm[re+this.perm[ae+this.perm[te]]]%12,se=this.perm[re+w+this.perm[ae+S+this.perm[te+E]]]%12,pe=this.perm[re+D+this.perm[ae+C+this.perm[te+b]]]%12,k=this.perm[re+1+this.perm[ae+1+this.perm[te+1]]]%12;let $=.6-y*y-_*_-x*x;$<0?s=0:($*=$,s=$*$*this.dot3(this.grad3[le],y,_,x));let oe=.6-M*M-P*P-U*U;oe<0?a=0:(oe*=oe,a=oe*oe*this.dot3(this.grad3[se],M,P,U));let ue=.6-O*O-A*A-R*R;ue<0?u=0:(ue*=ue,u=ue*ue*this.dot3(this.grad3[pe],O,A,R));let ve=.6-F*F-z*z-W*W;return ve<0?o=0:(ve*=ve,o=ve*ve*this.dot3(this.grad3[k],F,z,W)),32*(s+a+u+o)}noise4d(e,t,i,s){const a=this.grad4,u=this.simplex,o=this.perm,r=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let p,l,f,h,d;const v=(e+t+i+s)*r,m=Math.floor(e+v),g=Math.floor(t+v),y=Math.floor(i+v),_=Math.floor(s+v),x=(m+g+y+_)*c,w=m-x,S=g-x,E=y-x,D=_-x,C=e-w,b=t-S,M=i-E,P=s-D,U=C>b?32:0,O=C>M?16:0,A=b>M?8:0,R=C>P?4:0,F=b>P?2:0,z=M>P?1:0,W=U+O+A+R+F+z,re=u[W][0]>=3?1:0,ae=u[W][1]>=3?1:0,te=u[W][2]>=3?1:0,le=u[W][3]>=3?1:0,se=u[W][0]>=2?1:0,pe=u[W][1]>=2?1:0,k=u[W][2]>=2?1:0,$=u[W][3]>=2?1:0,oe=u[W][0]>=1?1:0,ue=u[W][1]>=1?1:0,ve=u[W][2]>=1?1:0,B=u[W][3]>=1?1:0,N=C-re+c,T=b-ae+c,K=M-te+c,Y=P-le+c,q=C-se+2*c,ee=b-pe+2*c,ne=M-k+2*c,Q=P-$+2*c,L=C-oe+3*c,I=b-ue+3*c,X=M-ve+3*c,ie=P-B+3*c,fe=C-1+4*c,me=b-1+4*c,Ie=M-1+4*c,we=P-1+4*c,Se=m&255,Oe=g&255,Ee=y&255,Re=_&255,Ge=o[Se+o[Oe+o[Ee+o[Re]]]]%32,We=o[Se+re+o[Oe+ae+o[Ee+te+o[Re+le]]]]%32,Le=o[Se+se+o[Oe+pe+o[Ee+k+o[Re+$]]]]%32,Ye=o[Se+oe+o[Oe+ue+o[Ee+ve+o[Re+B]]]]%32,Xe=o[Se+1+o[Oe+1+o[Ee+1+o[Re+1]]]]%32;let Ce=.6-C*C-b*b-M*M-P*P;Ce<0?p=0:(Ce*=Ce,p=Ce*Ce*this.dot4(a[Ge],C,b,M,P));let H=.6-N*N-T*T-K*K-Y*Y;H<0?l=0:(H*=H,l=H*H*this.dot4(a[We],N,T,K,Y));let Ae=.6-q*q-ee*ee-ne*ne-Q*Q;Ae<0?f=0:(Ae*=Ae,f=Ae*Ae*this.dot4(a[Le],q,ee,ne,Q));let _e=.6-L*L-I*I-X*X-ie*ie;_e<0?h=0:(_e*=_e,h=_e*_e*this.dot4(a[Ye],L,I,X,ie));let de=.6-fe*fe-me*me-Ie*Ie-we*we;return de<0?d=0:(de*=de,d=de*de*this.dot4(a[Xe],fe,me,Ie,we)),27*(p+l+f+h+d)}}class ai extends Us{constructor(e,t,i,s,a,u,o){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=w1(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ln(this.width,this.height,{type:Sn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new $t({defines:Object.assign({},Ko.defines),uniforms:di.clone(Ko.uniforms),vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,blending:en,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new s1,this.normalMaterial.blending=en,this.pdMaterial=new $t({defines:Object.assign({},Zo.defines),uniforms:di.clone(Zo.uniforms),vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new $t({defines:Object.assign({},Jo.defines),uniforms:di.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,blending:en}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new $t({uniforms:di.clone(ca.uniforms),vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:mc,blendDst:kr,blendEquation:Qn,blendSrcAlpha:pc,blendDstAlpha:kr,blendEquationAlpha:Qn}),this.blendMaterial=new $t({uniforms:di.clone(Kl.uniforms),vertexShader:Kl.vertexShader,fragmentShader:Kl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:np,blendSrc:mc,blendDst:kr,blendEquation:Qn,blendSrcAlpha:pc,blendDstAlpha:kr,blendEquationAlpha:Qn}),this.fsQuad=new Ja(null),this.originalClearColor=new Ze,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),u!==void 0&&this.updateGtaoMaterial(u),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Uu,this.depthTexture.format=Rs,this.depthTexture.type=Ps,this.normalRenderTarget=new Ln(this.width,this.height,{minFilter:nn,magFilter:nn,type:Sn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Xp(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ai.OUTPUT.Off:break;case ai.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,i,s,a){e.getClearColor(this.originalClearColor);const u=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(a||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(u)}renderOverride(e,t,i,s,a){e.getClearColor(this.originalClearColor);const u=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,a=t.clearAlpha||a,s!=null&&(e.setClearColor(s),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(u)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){t.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){const s=t.get(i);i.visible=s}),t.clear()}generateNoise(e=64){const t=new A1,i=e*e*4,s=new Uint8Array(i);for(let u=0;u<e;u++)for(let o=0;o<e;o++){const r=u,c=o;s[(u*e+o)*4]=(t.noise(r,c)*.5+.5)*255,s[(u*e+o)*4+1]=(t.noise(r+e,c)*.5+.5)*255,s[(u*e+o)*4+2]=(t.noise(r,c+e)*.5+.5)*255,s[(u*e+o)*4+3]=(t.noise(r+e,c+e)*.5+.5)*255}const a=new $a(s,e,e,Vn,xi);return a.wrapS=ls,a.wrapT=ls,a.needsUpdate=!0,a}}ai.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const C1={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class P1 extends Us{constructor(e,t,i){super(),this.scene=e,this.camera=t;const s=i.focus!==void 0?i.focus:1,a=i.aperture!==void 0?i.aperture:.025,u=i.maxblur!==void 0?i.maxblur:1;this.renderTargetDepth=new Ln(1,1,{minFilter:nn,magFilter:nn,type:Sn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Ou,this.materialDepth.depthPacking=Cu,this.materialDepth.blending=en;const o=C1,r=di.clone(o.uniforms);r.tDepth.value=this.renderTargetDepth.texture,r.focus.value=s,r.aspect.value=t.aspect,r.aperture.value=a,r.maxblur.value=u,r.nearClip.value=t.near,r.farClip.value=t.far,this.materialBokeh=new $t({defines:Object.assign({},o.defines),uniforms:r,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.uniforms=r,this.fsQuad=new Ja(this.materialBokeh),this._oldClearColor=new Ze}render(e,t,i){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const s=e.getClearAlpha(),a=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=a}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}class R1 extends Op{constructor(){super();const e=new kt;e.deleteAttribute("uv");const t=new Yt({side:wn}),i=new Yt,s=new f1(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new ft(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const u=new ft(e,i);u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),this.add(u);const o=new ft(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const r=new ft(e,i);r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),this.add(r);const c=new ft(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const p=new ft(e,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);const l=new ft(e,i);l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),this.add(l);const f=new ft(e,Qs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const h=new ft(e,Qs(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const d=new ft(e,Qs(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const v=new ft(e,Qs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new ft(e,Qs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new ft(e,Qs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Qs(n){const e=new Ns;return e.color.setScalar(n),e}function xr(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function Nt(n,e,t=0,i=1,s=1,a="generic"){const o=Array.from({length:3},()=>Object.assign(document.createElement("canvas"),{width:256,height:256})),r=o.map(E=>E.getContext("2d")),[c,p,l]=r.map(E=>E.createImageData(256,256)),f=new Float32Array(256*256),h=xr(n),d=[n>>16,n>>8&255,n&255],v=Array.from({length:1024},()=>[h(),h(),h()]),m=(E,D)=>{const C=E/8,b=D/8,M=Math.floor(C),P=Math.floor(b);let U=0;for(let O=-1;O<=1;O++)for(let A=-1;A<=1;A++){const[R,F,z]=v[(M+O+32)%32*32+(P+A+32)%32],W=Math.hypot(C-M-O-R,b-P-A-F);U=Math.max(U,1-W/(.14+z*.37))}return U};for(let E=0;E<256;E++)for(let D=0;D<256;D++){const C=h()-.5,b=Math.sin(D/9+Math.sin(E/(12*s))*1.4)*4+Math.sin(D/2.8+E/(23*s))*2,M=Math.sin(D*.076+Math.sin(E*.093)*2.4)*Math.sin(E*.068)+Math.sin(D*.039-E*.056)*.42;let P=(C*33+b)*i,U=128+C*28*i+b*i,O=e*245+C*20;if(a==="crumb"||a==="crust"){const R=m(D,E);P=M*(a==="crust"?24:8)-R*(a==="crust"?49:64)+C*7,U=144-R*112+M*7,O+=R*36}else if(a==="frank"){const R=Math.max(0,(Math.sin(E*.22+Math.sin(D*.21)*.42)-.72)*3.2)*Math.max(0,M+.64);P=M*25-R*46+C*5,U=132+M*7+C*7-R*5,O+=R*65+M*25}else if(a==="steel"||a==="iron"){const R=Math.sin(D*2.7+Math.sin(E*.02)*1.1)*.21+Math.sin(D*.51)*.13;P=M*5+R*12,U=128+R*13+C*5,O+=R*38+M*23}else if(a==="wood"){const R=Math.sin(D*.78+Math.sin(E*.032)*2+M)*.44+Math.sin(D*.21+M)*.62;P=R*17+M*17,U=128+R*17,O+=R*9+M*15}else(a==="sauce"||a==="rubber")&&(P=M*8+C*5,U=126+M*(a==="sauce"?6:15)+C*12,O+=M*13);const A=(E*256+D)*4;for(let R=0;R<3;R++)c.data[A+R]=d[R]+P*(R===2?.92:1),l.data[A+R]=O;f[E*256+D]=U,c.data[A+3]=l.data[A+3]=255}const g=(E,D)=>f[(D+256)%256*256+(E+256)%256],y=a==="crumb"?.013:a==="crust"?.01:.007;for(let E=0;E<256;E++)for(let D=0;D<256;D++){const C=(g(D-1,E)-g(D+1,E))*y,b=(g(D,E+1)-g(D,E-1))*y,M=1/Math.hypot(C,b,1),P=(E*256+D)*4;p.data[P]=127.5+C*M*127.5,p.data[P+1]=127.5+b*M*127.5,p.data[P+2]=127.5+M*127.5,p.data[P+3]=255}const _=o.map((E,D)=>{r[D].putImageData([c,p,l][D],0,0);const C=new Bp(E);return C.wrapS=C.wrapT=ls,C.anisotropy=8,C}),[x,w,S]=_;return x.colorSpace=Jn,a==="frank"||a==="sauce"?new Ts({map:x,normalMap:w,roughnessMap:S,roughness:.94,metalness:t,clearcoat:a==="sauce"?.63:.31,clearcoatRoughness:.24}):new Yt({map:x,normalMap:w,roughnessMap:S,roughness:1,metalness:t})}function D1(){const n=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=n.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(11,8,5,.95)"),t.addColorStop(.5,"rgba(11,8,5,.55)"),t.addColorStop(1,"rgba(11,8,5,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Bp(n)}class I1 extends c1{constructor(e){super(e),this.type=Sn}parse(e){const u=function(D,C){switch(D){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(C||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(C||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(C||""))}},l=function(D,C,b){C=C||1024;let P=D.pos,U=-1,O=0,A="",R=String.fromCharCode.apply(null,new Uint16Array(D.subarray(P,P+128)));for(;0>(U=R.indexOf(`
`))&&O<C&&P<D.byteLength;)A+=R,O+=R.length,P+=128,R+=String.fromCharCode.apply(null,new Uint16Array(D.subarray(P,P+128)));return-1<U?(D.pos+=O+U+1,A+R.slice(0,U)):!1},f=function(D){const C=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let A,R;for((D.pos>=D.byteLength||!(A=l(D)))&&u(1,"no header found"),(R=A.match(C))||u(3,"bad initial token"),O.valid|=1,O.programtype=R[1],O.string+=A+`
`;A=l(D),A!==!1;){if(O.string+=A+`
`,A.charAt(0)==="#"){O.comments+=A+`
`;continue}if((R=A.match(b))&&(O.gamma=parseFloat(R[1])),(R=A.match(M))&&(O.exposure=parseFloat(R[1])),(R=A.match(P))&&(O.valid|=2,O.format=R[1]),(R=A.match(U))&&(O.valid|=4,O.height=parseInt(R[1],10),O.width=parseInt(R[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||u(3,"missing format specifier"),O.valid&4||u(3,"missing image size specifier"),O},h=function(D,C,b){const M=C;if(M<8||M>32767||D[0]!==2||D[1]!==2||D[2]&128)return new Uint8Array(D);M!==(D[2]<<8|D[3])&&u(3,"wrong scanline width");const P=new Uint8Array(4*C*b);P.length||u(4,"unable to allocate buffer space");let U=0,O=0;const A=4*M,R=new Uint8Array(4),F=new Uint8Array(A);let z=b;for(;z>0&&O<D.byteLength;){O+4>D.byteLength&&u(1),R[0]=D[O++],R[1]=D[O++],R[2]=D[O++],R[3]=D[O++],(R[0]!=2||R[1]!=2||(R[2]<<8|R[3])!=M)&&u(3,"bad rgbe scanline format");let W=0,re;for(;W<A&&O<D.byteLength;){re=D[O++];const te=re>128;if(te&&(re-=128),(re===0||W+re>A)&&u(3,"bad scanline data"),te){const le=D[O++];for(let se=0;se<re;se++)F[W++]=le}else F.set(D.subarray(O,O+re),W),W+=re,O+=re}const ae=M;for(let te=0;te<ae;te++){let le=0;P[U]=F[te+le],le+=M,P[U+1]=F[te+le],le+=M,P[U+2]=F[te+le],le+=M,P[U+3]=F[te+le],U+=4}z--}return P},d=function(D,C,b,M){const P=D[C+3],U=Math.pow(2,P-128)/255;b[M+0]=D[C+0]*U,b[M+1]=D[C+1]*U,b[M+2]=D[C+2]*U,b[M+3]=1},v=function(D,C,b,M){const P=D[C+3],U=Math.pow(2,P-128)/255;b[M+0]=Lo.toHalfFloat(Math.min(D[C+0]*U,65504)),b[M+1]=Lo.toHalfFloat(Math.min(D[C+1]*U,65504)),b[M+2]=Lo.toHalfFloat(Math.min(D[C+2]*U,65504)),b[M+3]=Lo.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const g=f(m),y=g.width,_=g.height,x=h(m.subarray(m.pos),y,_);let w,S,E;switch(this.type){case In:E=x.length/4;const D=new Float32Array(E*4);for(let b=0;b<E;b++)d(x,b*4,D,b*4);w=D,S=In;break;case Sn:E=x.length/4;const C=new Uint16Array(E*4);for(let b=0;b<E;b++)v(x,b*4,C,b*4);w=C,S=Sn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:_,data:w,header:g.string,gamma:g.gamma,exposure:g.exposure,type:S}}setDataType(e){return this.type=e,this}load(e,t,i,s){function a(u,o){switch(u.type){case In:case Sn:u.colorSpace=Wi,u.minFilter=pn,u.magFilter=pn,u.generateMipmaps=!1,u.flipY=!0;break}t&&t(u,o)}return super.load(e,a,i,s)}}const L1=[{asset:"kiara_interior",rotation:2.55,background:.83,environment:.9,light:16773080,power:2.1},{asset:"warm_restaurant",rotation:1.03,background:.79,environment:.85,light:16765347,power:2.25},{asset:"gear_store",rotation:-.36,background:.74,environment:.92,light:14675455,power:1.95}];class N1{constructor(e,t,i){ke(this,"loader",new I1);ke(this,"textures",new Map);ke(this,"request",0);ke(this,"disposed",!1);this.scene=e,this.key=t,this.fallback=i}select(e){const t=++this.request;if(e===Wt){this.scene.background=new Ze(461072),this.scene.environment=this.fallback,this.scene.environmentIntensity=.36,this.scene.environmentRotation.set(0,0,0),this.key.color.setHex(15003135),this.key.intensity=3.1,this.key.position.set(-3,3.6,1.8);return}const i=L1[e];this.key.color.setHex(i.light),this.key.intensity=i.power,this.key.position.set(-.8,1.55,.7).applyAxisAngle(new J(0,1,0),i.rotation-1.2),this.scene.backgroundRotation.y=i.rotation,this.scene.environmentRotation.y=i.rotation,this.scene.backgroundBlurriness=.065,this.scene.backgroundIntensity=i.background,this.scene.environmentIntensity=i.environment;const s=u=>{t!==this.request||this.disposed||(this.scene.background=u,this.scene.environment=u)},a=this.textures.get(e);if(a){s(a);return}this.scene.background=new Ze(3420980),this.scene.environment=this.fallback,this.loader.load("./environments/"+i.asset+".hdr",u=>{if(this.disposed||t!==this.request){u.dispose();return}u.mapping=wa,this.textures.set(e,u),s(u)},void 0,()=>{})}dispose(){this.disposed=!0;for(const e of this.textures.values())e.dispose()}}function U1(n,e){const t=Qd(e),i=xr(e),s=[],a=[],u=[],o=[],r=new Ze(4539729),c=new Ze(10986922),p=new Ze(6118246),l=new Ze;for(let C=0;C<=jt;C++)for(let b=0;b<=jt;b++){const M=(b/jt-.5)*lr,P=(C/jt-.5)*lr,U=C*(jt+1)+b,O=t[U];if(s.push(M,O,P),u.push(M*.19,P*.19),l.copy(r).lerp(c,Cv.clamp(.28+O/23,0,1)).lerp(p,i()*.29),a.push(l.r,l.g,l.b),C===jt||b===jt)continue;const A=U+jt+1;o.push(U,A,U+1,U+1,A,A+1)}const f=new Bt;f.setAttribute("position",new lt(s,3)),f.setAttribute("color",new lt(a,3)),f.setAttribute("uv",new lt(u,2)),f.setIndex(o),f.computeVertexNormals();const h=Nt(13091007,.92,0,1.65,1,"iron");h.vertexColors=!0;const d=new ft(f,h);d.castShadow=!0,d.receiveShadow=!0,n.add(d);const v=new Yt({color:7828603,roughness:.91}),m=new Ra(new yr(1,0),v,125),g=new Vt;for(let C=0;C<m.count;C++){const b=i()*Math.PI*2,M=Math.sqrt(i())*pi,P=Math.cos(b)*M,U=Math.sin(b)*M,O=.05+i()**2*.29;g.position.set(P,dn(e,P,U)-O*.21,U),g.rotation.set(i()*4,i()*4,i()*4),g.scale.set(O*1.6,O*.7,O),g.updateMatrix(),m.setMatrixAt(C,g.matrix)}m.receiveShadow=!0,n.add(m);const y=new Ns({color:9493989,transparent:!0,opacity:.75}),_=new Ra(new hn(.045,.082,.64,5),y,88);for(let C=0;C<_.count;C++){const b=C/_.count*Math.PI*2,M=Math.cos(b)*pi,P=Math.sin(b)*pi;g.position.set(M,dn(e,M,P)+.28,P),g.rotation.set(0,0,0),g.scale.setScalar(1),g.updateMatrix(),_.setMatrixAt(C,g.matrix)}n.add(_);const x=[],w=[];for(let C=0;C<1150;C++){const b=i(),M=i()*Math.PI*2,P=Math.sqrt(1-b*b);x.push(102*P*Math.cos(M),102*b-2,102*P*Math.sin(M));const U=.24+.76*i()**2;w.push(U*.79,U*.87,U)}const S=new Bt;S.setAttribute("position",new lt(x,3)),S.setAttribute("color",new lt(w,3));const E=new Fp({size:1.22,sizeAttenuation:!1,vertexColors:!0,toneMapped:!1});n.add(new Fu(S,E));const D=new ft(new rs(8.4,40,24),new $t({vertexShader:`
        varying vec3 surfacePoint;
        void main(){surfacePoint=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
      `,fragmentShader:`
        varying vec3 surfacePoint;
        void main(){
          vec3 p=normalize(surfacePoint);
          float field=sin(8.0*p.x+2.0*sin(7.0*p.z))*sin(6.0*p.z-2.0*p.y)+0.6*sin(13.0*p.y+9.0*p.x);
          float land=smoothstep(0.45,0.68,field);
          float clouds=smoothstep(0.62,0.88,sin(38.0*p.y+4.0*sin(p.x*11.0))*sin(p.z*29.0));
          vec3 pigment=mix(vec3(0.034,0.20,0.46),vec3(0.16,0.24,0.17),land);
          pigment=mix(pigment,vec3(0.65,0.75,0.81),clouds*0.68);
          float sun=0.11+0.89*max(0.0,dot(p,normalize(vec3(-0.54,0.78,0.60))));
          gl_FragColor=vec4(pigment*sun,1.0);
          #include <colorspace_fragment>
        }
      `}));D.position.set(39,23,-77),n.add(D)}const Rf=12,O1=[new Ya(.1,.37,6,12).rotateZ(Math.PI/2),new rs(.21,14,10).scale(1.2,.67,.92),new yr(.24,1),new dr(.18,.045,6,14),new Ka(.25,1).scale(1.2,.9,1),new dr(.15,.034,8,18)],Df=zn.map(n=>new Ze(n.color));class If{constructor(){ke(this,"group",new an);ke(this,"projectiles",O1.map((e,t)=>{const i=new ft(e.clone(),new Ts({color:Df[t],roughness:t<2?.34:.67,clearcoat:t<2?.55:.22}));return this.group.add(i),i}));ke(this,"fragments",new Ra(new Ka(1,0),new Yt({roughness:.62}),Rf));ke(this,"fragment",new Vt);this.fragments.frustumCulled=!1,this.group.add(this.fragments)}draw(e,t,i,s,a,u){const o=e.shot;for(const[p,l]of this.projectiles.entries())l.visible=u&&!!o&&p===e.topping,!(!l.visible||!o)&&(l.position.set(o.x,o.y,o.z),l.rotation.set(p===0?0:a*.23,-Math.atan2(o.vz,o.vx),p<2?0:a*.32));const r=a-t.weaponImpactFrame;if(this.fragments.visible=u&&t.weaponImpactFrame>0&&r<20,!this.fragments.visible)return;const c=i===Wt?dn(s,t.x,t.z):t.airborne?t.airY:Ut(i,t.lastIndex).y;for(let p=0;p<Rf;p++){const l=p*2.39996,f=.041+p%4*.017;this.fragment.position.set(t.x+Math.cos(l)*(.24+r*f),c+It*.8+Math.sin(r*.13)*(.16+p%3*.14),t.z+Math.sin(l)*(.24+r*f)),this.fragment.scale.setScalar((.035+p%3*.025)*Dt(1-r/20,0,1)),this.fragment.rotation.set(r*.19,l,r*.13),this.fragment.updateMatrix(),this.fragments.setMatrixAt(p,this.fragment.matrix),this.fragments.setColorAt(p,Df[e.topping])}this.fragments.instanceMatrix.needsUpdate=!0,this.fragments.instanceColor&&(this.fragments.instanceColor.needsUpdate=!0)}}const Ur=new J;function Fn(n,e,t,i,s,a){const u=2*Math.PI*s/4,o=Math.max(a-2*s,0),r=Math.PI/4;Ur.copy(e),Ur[i]=0,Ur.normalize();const c=.5*u/(u+o),p=1-Ur.angleTo(n)/r;return Math.sign(Ur[t])===1?p*c:o/(u+o)+c+c*(1-p)}class Ii extends kt{constructor(e=1,t=1,i=1,s=2,a=.1){if(s=s*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,s,s,s),s===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const o=new J,r=new J,c=new J(e,t,i).divideScalar(2).subScalar(a),p=this.attributes.position.array,l=this.attributes.normal.array,f=this.attributes.uv.array,h=p.length/6,d=new J,v=.5/s;for(let m=0,g=0;m<p.length;m+=3,g+=2)switch(o.fromArray(p,m),r.copy(o),r.x-=Math.sign(r.x)*v,r.y-=Math.sign(r.y)*v,r.z-=Math.sign(r.z)*v,r.normalize(),p[m+0]=c.x*Math.sign(o.x)+r.x*a,p[m+1]=c.y*Math.sign(o.y)+r.y*a,p[m+2]=c.z*Math.sign(o.z)+r.z*a,l[m+0]=r.x,l[m+1]=r.y,l[m+2]=r.z,Math.floor(m/h)){case 0:d.set(1,0,0),f[g+0]=Fn(d,r,"z","y",a,i),f[g+1]=1-Fn(d,r,"y","z",a,t);break;case 1:d.set(-1,0,0),f[g+0]=1-Fn(d,r,"z","y",a,i),f[g+1]=1-Fn(d,r,"y","z",a,t);break;case 2:d.set(0,1,0),f[g+0]=1-Fn(d,r,"x","z",a,e),f[g+1]=Fn(d,r,"z","x",a,i);break;case 3:d.set(0,-1,0),f[g+0]=1-Fn(d,r,"x","z",a,e),f[g+1]=1-Fn(d,r,"z","x",a,i);break;case 4:d.set(0,0,1),f[g+0]=1-Fn(d,r,"x","y",a,e),f[g+1]=1-Fn(d,r,"y","x",a,t);break;case 5:d.set(0,0,-1),f[g+0]=Fn(d,r,"x","y",a,e),f[g+1]=1-Fn(d,r,"y","x",a,t);break}}}class Za extends ft{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Tn;const i=this,s=t.color!==void 0?new Ze(t.color):new Ze(8355711),a=t.textureWidth||512,u=t.textureHeight||512,o=t.clipBias||0,r=t.shader||Za.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,p=new Qi,l=new J,f=new J,h=new J,d=new pt,v=new J(0,0,-1),m=new xt,g=new J,y=new J,_=new xt,x=new pt,w=this.camera,S=new Ln(a,u,{samples:c,type:Sn}),E=new $t({name:r.name!==void 0?r.name:"unspecified",uniforms:di.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});E.uniforms.tDiffuse.value=S.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(D,C,b){if(f.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(b.matrixWorld),d.extractRotation(i.matrixWorld),l.set(0,0,1),l.applyMatrix4(d),g.subVectors(f,h),g.dot(l)>0)return;g.reflect(l).negate(),g.add(f),d.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(d),v.add(h),y.subVectors(f,v),y.reflect(l).negate(),y.add(f),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(d),w.up.reflect(l),w.lookAt(y),w.far=b.far,w.updateMatrixWorld(),w.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(w.projectionMatrix),x.multiply(w.matrixWorldInverse),x.multiply(i.matrixWorld),p.setFromNormalAndCoplanarPoint(l,f),p.applyMatrix4(w.matrixWorldInverse),m.set(p.normal.x,p.normal.y,p.normal.z,p.constant);const M=w.projectionMatrix;_.x=(Math.sign(m.x)+M.elements[8])/M.elements[0],_.y=(Math.sign(m.y)+M.elements[9])/M.elements[5],_.z=-1,_.w=(1+M.elements[10])/M.elements[14],m.multiplyScalar(2/m.dot(_)),M.elements[2]=m.x,M.elements[6]=m.y,M.elements[10]=m.z+1-o,M.elements[14]=m.w,i.visible=!1;const P=D.getRenderTarget(),U=D.xr.enabled,O=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(S),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(C,w),D.xr.enabled=U,D.shadowMap.autoUpdate=O,D.setRenderTarget(P);const A=b.viewport;A!==void 0&&D.state.viewport(A),i.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}}Za.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function F1(n,e){const t=xr(294+e),i=-.11,s=new Yt({color:e===0?12896447:e===1?6639938:9408912,roughness:.72}),a=new Yt({color:7037786,roughness:.86}),u=Nt(10198683,.43,.78,1,3,"steel"),o=Nt(9067323,.76,0,1,4,"wood"),r=(h,d,v,m,g,y=!0)=>{const _=new ft(h,d);return _.position.set(v,m,g),_.castShadow=y,_.receiveShadow=!0,n.add(_),_};if(e===0){r(new kt(41,6.2,.4),a,0,2.4,-15.8);const h=new Ii(3.25,1.44,.23,2,.07);for(let m=0;m<4;m++)for(let g=-6;g<=6;g++)r(h,s,g*3.36+1.65*(m%2),m*1.57+.19,-15.58,!1);for(const m of[-1,1])r(new Ii(30.5,.27,.6,3,.13),u,0,.88,m*11);const d=new Ts({color:5471079,roughness:.32,clearcoat:.58}),v=r(new Ii(1.9,3.9,1.5,3,.34),d,-8.2,1.75,-12.7);v.rotation.y=.18,r(new hn(.49,.61,.62,24),u,-8.2,3.9,-12.7),r(new Ii(1.33,.24,.55,3,.1),s,-7.86,4.28,-12.7)}else if(e===1){for(const g of[-1,1])r(new Ii(30.5,.38,.7,3,.18),o,0,-.32,g*10.85);const h=r(new Ii(5.6,.07,1.02,3,.03),u,4.9,-.03,-12);h.rotation.y=.19,r(new Ii(2.7,.26,.54,3,.12),a,8.8,.025,-12.74).rotation.y=h.rotation.y;const d=new yr(1,0),v=new Ra(d,Nt(13539167,.86,0,1,1,"crumb"),75),m=new Vt;for(let g=0;g<v.count;g++){const y=t()*6.283,_=.4+t()*2.9,x=.023+t()*.09;m.position.set(-3.8+Math.cos(y)*_,i+x*.7,1.8+Math.sin(y)*_),m.scale.set(x*1.45,x*.7,x),m.rotation.set(t()*2,t()*3,t()*4),m.updateMatrix(),v.setMatrixAt(g,m.matrix)}v.receiveShadow=!0,n.add(v)}else{r(new Ii(28,.58,.46,3,.19),u,0,.22,-11.03),r(new Ii(28,.58,.46,3,.19),u,0,.22,11.03);const h=new Yt({color:10593954,metalness:.75,roughness:.38});for(const v of[-12,12])r(new hn(.16,.16,5,12),h,v,2.2,-10.9);const d=new Ts({color:12838094,roughness:.14,transparent:!0,opacity:.12,depthWrite:!1});r(new kt(24,2.55,.07),d,0,3.4,-10.9,!1)}if(e!==0)return;const c=new Ts({color:5727836,roughness:.24,metalness:.52,clearcoat:.7,transparent:!0,opacity:.64,depthWrite:!1});for(const[h,d,v,m]of[[3.2,2.4,2,.79],[-4.9,-2.25,2.15,.92],[6.8,-2.45,1.65,.54]]){const g=r(new Da(1,38),c,h,i+.01,d,!1);g.rotation.x=-Math.PI/2,g.scale.set(v,m,1)}const p=new Za(new Da(1,38),{color:7962230,textureWidth:256,textureHeight:128,clipBias:.003,multisample:0});p.position.set(3.2,i+.011,2.4),p.rotation.x=-Math.PI/2,p.scale.set(1.8,.66,1);const l=p.material;l.transparent=!0,l.depthWrite=!1,l.fragmentShader=l.fragmentShader.replace("), 1.0 );","), 0.51 );");const f=p.onBeforeRender;return p.onBeforeRender=function(h,d,v,m,g,y){d.overrideMaterial||f.call(this,h,d,v,m,g,y)},n.add(p),p}function B1(n){if(n===1)return;const e=n===0?38:41,t=new Bt,i=new Float32Array(e*3);t.setAttribute("position",new Gn(i,3));const s=xr(771+n),a=Array.from({length:e},()=>[s(),s(),s()]),u=new $t({transparent:!0,depthWrite:!1,uniforms:{warm:{value:n===2?1:0}},vertexShader:`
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
    `}),o=new Fu(t,u);o.frustumCulled=!1;function r(c){for(let p=0;p<e;p++){const[l,f,h]=a[p],d=(c*(n===0?38e-5:13e-5)+l)%1,v=p*3;i[v]=n===0?3+Math.sin(d*8+h*7)*f*.58:(f-.5)*18+Math.sin(d*6+h*5)*.2,i[v+1]=n===0?3.9*(1-d)**1.55:.4+d*3,i[v+2]=n===0?-7.15+(h-.5)*d*1.25:(h-.5)*11+Math.sin(d*4+f*7)*.19}t.attributes.position.needsUpdate=!0}return{points:o,update:r,dispose:()=>{t.dispose(),u.dispose()}}}function ht(n,e,t,i=0,s=0,a=0,u=!0){const o=new ft(e,t);return o.position.set(i,s,a),o.castShadow=u,o.receiveShadow=!0,n.add(o),o}const $p=new Yt({color:2368290,roughness:.79}),As=new Yt({color:11449789,roughness:.3,metalness:.85});function z1(n){const e={value:0},t=new Set,i=new Set,s=new Ou({depthPacking:Cu});n.updateMatrixWorld(!0),n.traverse(a=>{a instanceof ft&&(i.add(a.geometry),a.geometry=a.geometry.clone().applyMatrix4(a.matrixWorld),a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.customDepthMaterial=s,t.add(a.material))});for(const a of i)a.dispose();t.add(s);for(const a of t)a.onBeforeCompile=u=>{u.uniforms.foodBend=e,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float foodBend;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          objectNormal.x -= 2.0 * foodBend * position.x * objectNormal.z;
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.z += foodBend * (position.x * position.x - 0.36);
        `)};return e}function Lf(n){const e=new an,t=new an,i=new an;t.add(i);const s=Nt(12024120,.77,0,1.45,1,"crust"),a=Nt(15912091,.94,0,1.6,1,"crumb"),u=Nt(11423538,.43,0,.56,1,"frank"),o=Nt(6369825,.78,0,.95,1,"frank"),r=new Ts({color:n===0?16759833:13708577,roughness:.31,clearcoat:.55}),c=(x,w,S,E,D,C=1)=>{const b=new Ya(x,w,14,48),M=b.getAttribute("uv"),P=b.getAttribute("position");for(let O=0;O<M.count;O++){const A=P.getY(O);M.setY(O,(A+w/2+x)/(w+2*x));const R=Math.atan2(P.getZ(O),P.getX(O)),z=1+(S===u?.012:.041)*(Math.sin(R*3+A*9)+.42*Math.sin(A*23+R*5));P.setX(O,P.getX(O)*z),P.setZ(O,P.getZ(O)*z)}b.computeVertexNormals();const U=ht(S===u?i:t,b,S,0,E,D);U.rotation.z=Math.PI/2,U.scale.x=C};c(.32,1.58,s,.49,-.218,.91),c(.32,1.58,s,.49,.218,.91),c(.255,1.51,a,.56,-.17,.77),c(.255,1.51,a,.56,.17,.77),c($d,Yd,u,.72,0,.95);const p=xr(37),l=new rs(1,6,4);for(let x=0;x<29;x++){const w=(p()-.5)*1.9,S=x%2===0?1:-1;ht(t,l,x%3===0?a:s,w,.75+p()*.035,S*(.19+p()*.25),!1).scale.set(.009+p()*.012,.004,.007+p()*.01)}for(let x=0;x<6;x++){const w=Array.from({length:9},(S,E)=>{const D=(E-4)*.18;return new J(-.67+x*.26+D*.09,.72+Math.cos(D)*.236,Math.sin(D)*.244)});ht(i,new pr(new ho(w),12,.009,5,!1),o,0,0,0,!1)}const f=Array.from({length:90},(x,w)=>{const S=-.91+1.82*w/89,E=.143*Math.sin(w*.49);return new J(S,.72+Math.sqrt(.247**2-E*E)*.95,E)}),h=zn.map((x,w)=>{const S=new an;i.add(S);const E=Nt(x.color,w<2?.37:.66,0,1.2,1,w<2?"sauce":"generic");if(w<2)ht(S,new pr(new ho(f),150,.032,10,!1),E);else{const D=w===5?new dr(.071,.019,8,16):new yr(.047,0);for(let C=0;C<(w===5?10:55);C++){const b=(p()-.5)*1.88,M=(p()-.5)*.27,P=ht(S,D,E,b,.72+Math.sqrt(.24**2-M*M)*.95,M,!1);P.rotation.set(-Math.PI/2+p()*.5,p()*.6,p()*6),P.scale.set(.6+p()*.72,w===3?.49:.83,.5+p()*.42)}}return S}),d=z1(t);e.add(t);const v=ht(e,new kt(1.82,.12,.62),As,0,.32*It,0),m=[],g=new Ns({color:10527392,transparent:!0,opacity:0,depthWrite:!1,side:Zn}),y=new Vu(.055,.124,36),_=Nt(2433825,.84,0,1,1,"rubber");for(const x of[-ya/2,ya/2])for(const w of[-xa,xa]){const S=new an,E=new an,D=new an;E.add(D),S.position.set(x,qd,w),e.add(S),E.scale.setScalar(It),S.add(E),ht(E,new hn(.24,.24,.16,32),_).rotation.x=Math.PI/2,ht(E,new dr(.133,.032,10,28),As,0,0,Math.sign(w)*.083),ht(E,new hn(.052,.052,.045,14),r,0,0,Math.sign(w)*.094).rotation.x=Math.PI/2;for(let b=0;b<5;b++){const M=b*Math.PI*2/5,P=ht(D,new kt(.105,.022,.025),As,Math.cos(M)*.076,Math.sin(M)*.076,Math.sign(w)*.084,!1);P.rotation.z=M}for(let b=0;b<18;b++){const M=b*Math.PI/9,P=ht(D,new kt(.035,.012,.146),$p,Math.sin(M)*.238,Math.cos(M)*.238,0,!1);P.rotation.z=-M}const C=ht(E,y,g,0,0,Math.sign(w)*.096,!1);m.push({pivot:S,tire:E,spokes:D,blur:C,front:x>0})}return t.scale.setScalar(It),v.scale.setScalar(It),{group:e,wheels:m,toppingsMeshes:h,sausage:i,bend:d,bendVelocity:0}}function Or(n){const e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(!(!(s instanceof ft)&&!(s instanceof Fu))){t.add(s.geometry),s instanceof ft&&s.customDepthMaterial&&e.add(s.customDepthMaterial);for(const a of[s.material].flat())a!==$p&&a!==As&&e.add(a)}});for(const s of e)(s instanceof Yt||s instanceof Ns)&&s.map&&i.add(s.map),s instanceof Yt&&(s.normalMap&&i.add(s.normalMap),s.roughnessMap&&i.add(s.roughnessMap)),s.dispose();for(const s of i)s.dispose();for(const s of t)s.dispose()}class k1{constructor(e){ke(this,"scene",new Op);ke(this,"camera",new Tn(44,1,.11*qn,140*qn));ke(this,"renderer");ke(this,"environment");ke(this,"room");ke(this,"key");ke(this,"reflection");ke(this,"particles");ke(this,"composer");ke(this,"ao");ke(this,"dof");ke(this,"output");ke(this,"heat");ke(this,"shadowTexture",D1());ke(this,"shadows",this.modelsForShadows());ke(this,"course",new an);ke(this,"models",[Lf(0),Lf(1)]);ke(this,"toppingEffects",[new If,new If]);ke(this,"selected",-1);ke(this,"terrainSeed",-1);ke(this,"racing",!1);ke(this,"localId",-1);ke(this,"previousTime",0);ke(this,"look",new J);ke(this,"position",new J);ke(this,"observer");this.host=e,this.renderer=new GM({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)),this.renderer.toneMapping=xu,this.renderer.toneMappingExposure=1.11,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=tp,e.appendChild(this.renderer.domElement);const t=new Jc(this.renderer),i=new R1;this.environment=t.fromScene(i,.06),this.scene.environment=this.environment.texture,i.dispose(),t.dispose(),this.scene.background=new Ze(2303274);const s=this.key=new p1(16770503,3.15);s.position.set(-8,16,9).multiplyScalar(qn*En),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),s.shadow.normalBias=.025*qn,s.shadow.bias=-1e-4;const a=new u1(14938367,9263938,.61),u=new an;if(u.scale.setScalar(qn),u.add(this.course,...this.models.map(o=>o.group),...this.shadows.flat(),...this.toppingEffects.map(o=>o.group)),this.scene.add(s,a,u),this.room=new N1(this.scene,s,this.environment.texture),matchMedia("(pointer:fine) and (min-width:800px)").matches){const o=new Ln(1,1,{type:Sn,samples:2});this.composer=new x1(this.renderer,o),this.composer.setPixelRatio(Math.min(devicePixelRatio,1.2)),this.composer.addPass(new b1(this.scene,this.camera)),this.ao=new ai(this.scene,this.camera,1,1),this.ao.updateGtaoMaterial({radius:.075,samples:8,thickness:.042}),this.ao.blendIntensity=.34,this.composer.addPass(this.ao),this.dof=new P1(this.scene,this.camera,{focus:.36,aperture:.018,maxblur:.005}),this.composer.addPass(this.dof),this.heat=new jp({uniforms:{tDiffuse:{value:null},time:{value:0},center:{value:new ze}},vertexShader:`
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
        `}),this.composer.addPass(this.heat),this.output=new S1,this.composer.addPass(this.output)}this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.resize()}modelsForShadows(){const e=new vo(1,1);return[0,1].map(()=>Array.from({length:5},()=>{const t=new Ns({map:this.shadowTexture,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),i=new ft(e,t);return i.rotation.order="YXZ",i.renderOrder=1,i}))}resize(){var i;const e=this.host.clientWidth,t=this.host.clientHeight;!e||!t||(this.renderer.setSize(e,t),(i=this.composer)==null||i.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}load(e,t){var D,C,b;(D=this.reflection)==null||D.dispose(),(C=this.particles)==null||C.points.removeFromParent(),(b=this.particles)==null||b.dispose(),Or(this.course),this.course.clear(),this.reflection=void 0,this.particles=void 0,this.room.select(e);const i=qn*En,s=e===Wt?3.3:21*i;if(Object.assign(this.key.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:i,far:e===Wt?13:60*i}),this.key.shadow.camera.updateProjectionMatrix(),this.selected=e,this.terrainSeed=t,e===Wt){U1(this.course,t);return}const a=Hi[e],u=xr(175+e),o=Nt(a.color,e===0?.36:.73,e===0?.76:e===2?.38:.08,1.4,3,e===0?"steel":e===1?"wood":"iron"),r=Nt(e===0?7502459:e===1?7684384:3156009,.58,e===0?.79:.16,1.35,4,e===0?"steel":e===1?"wood":"iron"),c=new Yt({color:a.accent,roughness:.6}),p=new Yt({color:2565156,roughness:.65}),l=new an;l.scale.set(En,1,En),this.course.add(l),ht(l,new kt(45,.56,34),Nt(e===0?7169629:4865332,.82,0,1.8),0,-.84,0),ht(l,new kt(30,.45,22),r,0,-.34,0);const f=[],h=[],d=[];for(let M=0;M<=Lt;M++){const P=Ut(e,M),U=Ut(e,M-.5).heading;for(const O of[-1,1])f.push(P.x-Math.sin(U)*O*a.width/2,P.y,P.z+Math.cos(U)*O*a.width/2),h.push(O===-1?0:2,M/6);if(M<Lt){const O=M*2;d.push(O,O+1,O+2,O+1,O+3,O+2)}}const v=new Bt;v.setAttribute("position",new lt(f,3)),v.setAttribute("uv",new lt(h,2)),v.setIndex(d),v.computeVertexNormals();const m=Nt(e===0?7118504:e===1?11564089:7359036,.66,e===1?.04:.45),g=new Yt({color:a.accent,roughness:.7}),y=new Yt({color:3156e3,roughness:.8});for(let M=0;M<Lt;M++){const P=a.ramps.find(A=>M>=A.crest-cc&&M<A.crest+uc),U=P?M===P.crest-1||M===P.crest-3?2:1:0,O=v.groups.at(-1);(O==null?void 0:O.materialIndex)===U?O.count+=6:v.addGroup(M*6,6,U)}const _=new ft(v,[o,m,g]);_.receiveShadow=!0,this.course.add(_);for(const M of a.ramps)for(const P of[-1,1]){const U=[],O=[];for(let R=M.crest-cc;R<=M.crest+uc;R++){const F=Ut(e,R),z=Ut(e,R-.5).heading,W=F.x-Math.sin(z)*P*a.width/2,re=F.z+Math.cos(z)*P*a.width/2,ae=U.length/3;U.push(W,F.y,re,W,-.11,re),ae>0&&O.push(ae-2,ae-1,ae,ae-1,ae+1,ae)}const A=new Bt;A.setAttribute("position",new lt(U,3)),A.setIndex(O),A.computeVertexNormals(),y.side=Zn,ht(this.course,A,y)}for(const M of[-1,1]){const P=Array.from({length:Lt},(U,O)=>{const A=Ut(e,O);return new J(A.x-Math.sin(A.heading)*M*a.width/2,A.y+.009,A.z+Math.cos(A.heading)*M*a.width/2)});ht(this.course,new pr(new ho(P,!0),Lt*2,.047,5,!0),c,0,0,0,!1)}const x=Ut(e,0),w=new Yt({color:15985623,roughness:.8}),S=new an;S.position.set(x.x,x.y+.025,x.z),S.rotation.y=-x.heading,this.course.add(S);const E=a.width/12;for(let M=0;M<2;M++)for(let P=0;P<12;P++)ht(S,new kt(E,.019,E),(M+P)%2?p:w,(M-.5)*E,0,(P-5.5)*E,!1);if(e===0){for(const R of[-1,1])ht(l,new kt(30,1.12,.55),r,0,.28,R*11),ht(l,new kt(.55,1.12,22),r,R*15,.28,0);ht(l,new hn(1.65,1.65,.11,48),As,0,-.065,0),ht(l,new hn(1.16,1.16,.12,48),p,0,-.04,0);for(let R=0;R<8;R++){const F=R*Math.PI/4;ht(l,new hn(.15,.15,.05,14),As,Math.cos(F)*.72,.032,Math.sin(F)*.72)}const M=Nt(12822057,.97,0,3),P=Nt(3231287,.98,0,2);for(const[R,F,z]of[[M,.25,.65],[P,.63,.15]]){const W=ht(l,new kt(3.3,z,2.2),R,-5,F,.9);W.rotation.y=.24}const U=[new J(3,-.1,-10),new J(3,3,-10),new J(3,5.2,-9.5),new J(3,5,-7.7),new J(3,4.15,-7.15)];ht(l,new pr(new ho(U),28,.26,12,!1),As);const O=new Ts({color:14282480,roughness:.19,metalness:.08,transparent:!0,opacity:.68,iridescence:.65}),A=new rs(1,10,7);for(let R=0;R<73;R++){const F=(u()-.5)*24,z=(u()-.5)*19;if(xs(e,F*En,z*En).distance<a.width/2+.35)continue;const W=.035+u()*.18;ht(l,A,O,F,-.07+W*.55,z,!1).scale.set(W,W*.7,W)}}else if(e===1){const M=Nt(15644750,.74,0,1.6),P=Nt(16309670,.88,0,1.6),U=Nt(10042679,.69,0,2.2),O=Nt(15972506,.78),A=Nt(13341770,.88,0,2.7),R=Nt(4732238,.49,0,.65);for(let F=0;F<5;F++){const z=ht(l,new hn(1.4,1.4,.34,3),F%2?M:P,1+F*.65,.08+F*.035,.8+Math.sin(F));z.rotation.y=F*.34}for(let F=0;F<7;F++){const z=-4+F*.69,W=-1.6+Math.sin(F*.55)*.7,re=.015+F*.021;ht(l,new hn(.91,.91,.13,26),U,z,re,W);for(let ae=0;ae<15;ae++){const te=u()*Math.PI*2,le=u()*.76;ht(l,new rs(.025+u()*.06,7,4),O,z+Math.sin(te)*le,re+.067,W+Math.cos(te)*le,!1).scale.y=.19}}for(let F=0;F<14;F++){const z=1.7+u()*2.6,W=-2.3+u()*1.5,re=.17+u()*.34;ht(l,new rs(.36+u()*.1,16,12),R,z,re,W).scale.y=1.12}for(let F=0;F<7;F++){const z=ht(l,new hn(.72,.72,.1,8),A,-5+F*.57,.05+F*.047,1.8);z.rotation.z=.15}}else{const M=new Yt({color:12403490,emissive:10692618,emissiveIntensity:.86,roughness:.54}),P=Nt(4867652,.46,.72,1.25,3,"iron");for(let U=0;U<12;U++){const O=ht(l,new hn(.42,.42,23,20),P,0,-.38,(U-5.5)*1.55);O.rotation.z=Math.PI/2;for(const A of[-1,1]){const R=ht(l,new hn(.28,.28,.25,16),M,A*11.62,-.28,(U-5.5)*1.55);R.rotation.z=Math.PI/2}}for(const U of[-1,1])ht(l,new kt(2,1.03,21),r,U*13.3,.3,0),ht(l,new kt(.09,.08,19.8),M,U*12.43,.82,0);for(let U=0;U<3;U++){const O=ht(l,new hn(.49,.49,.34,20),p,-2.2+U*1.65,.1,11.45);O.rotation.x=Math.PI/2,ht(l,new kt(.065,.33,.05),c,-2.2+U*1.65,.12,11.64)}}this.reflection=F1(l,e),this.particles=B1(e),this.particles&&l.add(this.particles.points),this.selected=e}draw(e,t,i,s){var g,y;const a=Dt((i-this.previousTime)/1e3,0,.031);this.previousTime=i;const u=e.course===Wt,o=e.course!==this.selected||u&&e.terrainSeed!==this.terrainSeed;o&&this.load(e.course,e.terrainSeed);const r=e.phase!=="lobby",c=!!(!r&&!u&&this.composer);this.reflection&&(this.reflection.visible=c),(g=this.particles)==null||g.update(i);for(const[_,x]of this.models.entries()){x.group.visible=r||s||_===t;const w=e.cars[_],S=u?{y:dn(e.terrainSeed,w.x,w.z),heading:w.heading}:Ut(e.course,w.lastIndex),E=Kr-w.fallTicks,D=w.fallTicks?Math.sin(Math.PI*E/Kr):0;if(x.group.position.set(w.x,w.airborne?w.airY:S.y+.1*D,w.z),x.group.rotation.x=D*(.21+.13*Math.sin(E*.73)),x.group.rotation.y=-w.heading,u){x.group.rotation.order="YXZ";const b=Ss(e.terrainSeed,w.x,w.z,w.heading,ya/2),M=Ss(e.terrainSeed,w.x,w.z,w.heading+Math.PI/2,xa);x.group.rotation.z=Math.atan(b),x.group.rotation.x=-Math.atan(M)}else{x.group.rotation.order="XYZ";const b=Ut(e.course,Ma(w.lastIndex-2)),M=Ut(e.course,Ma(w.lastIndex+2));x.group.rotation.z=w.airborne?Math.atan2(w.airVY,Math.max(2,Math.hypot(w.vx,w.vz))):Math.atan2(M.y-b.y,Math.hypot(M.x-b.x,M.z-b.z))*Math.cos(w.heading-S.heading)}if(r&&this.racing&&!o){const b=w.vx*Math.cos(w.heading)+w.vz*Math.sin(w.heading),M=b*w.yaw,P=w.hopVelocity*.022,U=Math.sin(i*.023)*Math.min(Math.abs(b)*.0038,.052),O=Dt(-M*.075-w.steer*.24+P+U,-.5,.5);x.bendVelocity+=(117*(O-x.bend.value)-8.5*x.bendVelocity)*a,x.bend.value+=x.bendVelocity*a}else x.bend.value=0,x.bendVelocity=0;x.sausage.position.y=w.hop/It+D*Math.abs(Math.sin(E*.64))*.15,x.toppingsMeshes.forEach((b,M)=>{b.visible=M===w.topping});const C=Dt((Math.hypot(w.vx,w.vz)-4.8)/6.2,0,.77);for(const b of x.wheels)b.pivot.rotation.y=b.front?-w.steer:0,b.tire.rotation.z=-w.wheel,b.spokes.visible=C<.59,b.blur.material.opacity=C,b.blur.visible=C>.05;for(const[b,M]of this.shadows[_].entries()){const P=(y=x.wheels[b])==null?void 0:y.pivot.position,U=Math.cos(w.heading),O=Math.sin(w.heading),A=P?w.x+P.x*U-P.z*O:w.x,R=P?w.z+P.x*O+P.z*U:w.z,F=u?void 0:xs(e.course,A,R),z=!!(F&&F.distance<Hi[e.course].width/2),W=F?Ut(e.course,F.index):{x:A,z:R,y:dn(e.terrainSeed,A,R),heading:w.heading},re=z||u?W.y:-.105,ae=Math.max(0,x.group.position.y-re);if(M.visible=x.group.visible&&ae<2.4,M.position.set(A,re+.017,R),u){const le=Ss(e.terrainSeed,A,R,0,.25),se=Ss(e.terrainSeed,A,R,Math.PI/2,.25);M.quaternion.setFromUnitVectors(new J(0,0,1),new J(-le,1,-se).normalize())}else{const le=Ut(e.course,F.index+.5),se=z?Math.atan2(le.y-W.y,Math.hypot(le.x-W.x,le.z-W.z)):0;M.rotation.set(-Math.PI/2,-W.heading,se)}const te=1+ae*.64;M.scale.set((P?.64:2.58)*te,(P?.41:1.33)*te,1),M.material.opacity=(P?.48:.3)*Math.exp(-ae*1.65)}}this.toppingEffects.forEach((_,x)=>_.draw(e.cars[x],e.cars[1-x],e.course,e.terrainSeed,e.frame,r));const p=e.cars[t],l=this.models[t].group.position,f=new J(Math.cos(p.heading),0,Math.sin(p.heading)),h=new J(-f.z,0,f.x),d=l.clone(),v=l.clone();if(r)d.addScaledVector(f,2.9).y+=.56,v.addScaledVector(f,-7.8).y+=4.9;else{const _=Math.sin(i*33e-5)*.46;d.addScaledVector(h,.33).y+=.63,v.addScaledVector(h,4.25).addScaledVector(f,2.4+_).y+=2.15}if(u){r?(d.addScaledVector(f,1.7),d.y=l.y+1.4,v.addScaledVector(f,-.8)):(v.copy(l).addScaledVector(f,-3.55).addScaledVector(h,2.55),v.y=l.y+2.35,d.copy(l).addScaledVector(f,.52),d.y+=1.04),d.y=Math.max(d.y,dn(e.terrainSeed,d.x,d.z)+.72);const _=l.y+.65;for(const x of[.35,.58,.8,1]){const w=l.x+(v.x-l.x)*x,S=l.z+(v.z-l.z)*x,E=dn(e.terrainSeed,w,S)+.24+x*.85;v.y=Math.max(v.y,_+(E-_)/x)}}const m=o||this.racing!==r||this.localId!==t;if(this.look.lerp(d,m?1:.11),this.position.lerp(v,m?1:.09),u&&(this.position.y=Math.max(this.position.y,dn(e.terrainSeed,this.position.x,this.position.z)+1.2)),this.racing=r,this.localId=t,this.camera.position.copy(this.position).multiplyScalar(qn),this.camera.lookAt(this.look.clone().multiplyScalar(qn)),this.composer&&(c||e.course===2)){if(this.ao.enabled=c,this.dof.enabled=c,this.heat.enabled=e.course===2,c&&(this.dof.materialBokeh.uniforms.focus.value=this.camera.position.distanceTo(l.clone().add(new J(0,.66,0)).multiplyScalar(qn))),this.heat.enabled){const _=new J(0,1.55,0).multiplyScalar(qn).project(this.camera);this.heat.uniforms.center.value.set(_.x*.5+.5,_.y*.5+.5),this.heat.uniforms.time.value=i/1e3}this.composer.render()}else this.renderer.render(this.scene,this.camera)}dispose(){var t,i,s,a,u,o,r;this.observer.disconnect(),this.room.dispose(),(t=this.reflection)==null||t.dispose(),(i=this.particles)==null||i.dispose(),(s=this.ao)==null||s.dispose(),(a=this.dof)==null||a.dispose(),(u=this.output)==null||u.dispose(),(o=this.heat)==null||o.dispose(),(r=this.composer)==null||r.dispose();const e=new an;e.add(...this.shadows.flat()),Or(e),Or(this.course);for(const c of this.models)Or(c.group);for(const c of this.toppingEffects)Or(c.group);this.environment.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function V1(){return{credentialsUrl:"",policy:"all"}}function Yp(n){if(!Array.isArray(n)||n.length>16)throw new Error("Invalid relay configuration.");return n.map(e=>{if(!e||typeof e!="object")throw new Error("Invalid relay configuration.");const t=e,i=Array.isArray(t.urls)?t.urls:[t.urls];if(!i.length||i.length>16||i.some(u=>typeof u!="string"||u.length>512||!/^(?:stun|stuns|turn|turns):[a-zA-Z0-9.\[\]:-]+(?:\?transport=(?:udp|tcp))?$/.test(u)))throw new Error("Invalid relay configuration.");const s=i.filter(u=>!/:53(?:\?|$)/.test(u)),a=s.some(u=>/^turns?:/.test(u));if(a&&(typeof t.username!="string"||!t.username||t.username.length>4096||typeof t.credential!="string"||!t.credential||t.credential.length>4096))throw new Error("Invalid relay credentials.");return{urls:s,...a?{username:t.username,credential:t.credential}:{}}}).filter(e=>e.urls.length>0)}function qp(n){return n.some(e=>(Array.isArray(e.urls)?e.urls:[e.urls]).some(t=>/^turns?:/.test(t)))}async function H1(n,e,t,i=fetch){const s=new URL(n);if(s.username||s.password||s.protocol!=="https:"&&!(s.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(s.hostname)))throw new Error("Relay credentials require an HTTPS endpoint.");if(!e)throw new Error("Connection verification is required.");const a=Date.now(),u=AbortSignal.timeout(12e3),o=await i(s.href,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:e}),credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.any([t,u])});if(!o.ok)throw new Error(o.status===429?"Too many connection attempts. Wait a minute and try again.":o.status===403?"Connection verification failed. Please try again.":"The relay credential service is unavailable. Please try again.");const r=await o.json(),c=Yp(r.iceServers),p=Number(r.ttlSeconds);if(!qp(c)||!Number.isInteger(p)||p<600||p>3600)throw new Error("Invalid relay configuration.");const l=a+p*1e3-3e4;if(l<=Date.now())throw new Error("Relay credentials expired. Please reconnect.");return{iceServers:c,expiresAt:l}}function G1(n){let e,t;if(n.forEach(a=>{a.type==="transport"&&a.selectedCandidatePairId&&(e=a.selectedCandidatePairId)}),e&&(t=n.get(e)),t||n.forEach(a=>{a.type==="candidate-pair"&&a.state==="succeeded"&&a.nominated&&(t=a)}),!t)return"unknown";const i=t,s=[n.get(i.localCandidateId??""),n.get(i.remoteCandidateId??"")];return s.some(a=>(a==null?void 0:a.candidateType)==="relay")?"relay":s.some(Boolean)?"direct":"unknown"}var Jl={exports:{}},Nf;function W1(){return Nf||(Nf=1,(function(n,e){(function(i,s){n.exports=s()})(self,()=>(()=>{var t={"./node_modules/event-lite/event-lite.js":(u=>{/**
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
 */function o(){if(!(this instanceof o))return new o}(function(r){u.exports=r;var c="listeners",p={on:f,once:h,off:d,emit:v};l(r.prototype),r.mixin=l;function l(g){for(var y in p)g[y]=p[y];return g}function f(g,y){return m(this,g).push(y),this}function h(g,y){var _=this;return x.originalListener=y,m(_,g).push(x),_;function x(){d.call(_,g,x),y.apply(this,arguments)}}function d(g,y){var _=this,x;if(!arguments.length)delete _[c];else if(y){if(x=m(_,g,!0),x){if(x=x.filter(w),!x.length)return d.call(_,g);_[c][g]=x}}else if(x=_[c],x&&(delete x[g],!Object.keys(x).length))return d.call(_);return _;function w(S){return S!==y&&S.originalListener!==y}}function v(g,y){var _=this,x=m(_,g,!0);if(!x)return!1;var w=arguments.length;if(w===1)x.forEach(E);else if(w===2)x.forEach(D);else{var S=Array.prototype.slice.call(arguments,1);x.forEach(C)}return!!x.length;function E(b){b.call(_)}function D(b){b.call(_,y)}function C(b){b.apply(_,S)}}function m(g,y,_){if(!(_&&!g[c])){var x=g[c]||(g[c]={});return x[y]||(x[y]=[])}}})(o)}),"./node_modules/ieee754/index.js":((u,o)=>{o.read=function(r,c,p,l,f){var h,d,v=f*8-l-1,m=(1<<v)-1,g=m>>1,y=-7,_=p?f-1:0,x=p?-1:1,w=r[c+_];for(_+=x,h=w&(1<<-y)-1,w>>=-y,y+=v;y>0;h=h*256+r[c+_],_+=x,y-=8);for(d=h&(1<<-y)-1,h>>=-y,y+=l;y>0;d=d*256+r[c+_],_+=x,y-=8);if(h===0)h=1-g;else{if(h===m)return d?NaN:(w?-1:1)*(1/0);d=d+Math.pow(2,l),h=h-g}return(w?-1:1)*d*Math.pow(2,h-l)},o.write=function(r,c,p,l,f,h){var d,v,m,g=h*8-f-1,y=(1<<g)-1,_=y>>1,x=f===23?Math.pow(2,-24)-Math.pow(2,-77):0,w=l?0:h-1,S=l?1:-1,E=c<0||c===0&&1/c<0?1:0;for(c=Math.abs(c),isNaN(c)||c===1/0?(v=isNaN(c)?1:0,d=y):(d=Math.floor(Math.log(c)/Math.LN2),c*(m=Math.pow(2,-d))<1&&(d--,m*=2),d+_>=1?c+=x/m:c+=x*Math.pow(2,1-_),c*m>=2&&(d++,m/=2),d+_>=y?(v=0,d=y):d+_>=1?(v=(c*m-1)*Math.pow(2,f),d=d+_):(v=c*Math.pow(2,_-1)*Math.pow(2,f),d=0));f>=8;r[p+w]=v&255,w+=S,v/=256,f-=8);for(d=d<<f|v,g+=f;g>0;r[p+w]=d&255,w+=S,d/=256,g-=8);r[p+w-S]|=E*128}}),"./node_modules/int64-buffer/int64-buffer.js":(function(u,o){(function(r){var c="undefined",p=c!==typeof Buffer&&Buffer,l=c!==typeof Uint8Array&&Uint8Array,f=c!==typeof ArrayBuffer&&ArrayBuffer,h=[0,0,0,0,0,0,0,0],d=Array.isArray||U,v=4294967296,m=16777216,g;y("Uint64BE",!0,!0),y("Int64BE",!0,!1),y("Uint64LE",!1,!0),y("Int64LE",!1,!1);function y(O,A,R){var F=A?0:4,z=A?4:0,W=A?0:3,re=A?1:2,ae=A?2:1,te=A?3:0,le=A?C:M,se=A?b:P,pe=oe.prototype,k="is"+O,$="_"+k;return pe.buffer=void 0,pe.offset=0,pe[$]=!0,pe.toNumber=N,pe.toString=T,pe.toJSON=N,pe.toArray=_,p&&(pe.toBuffer=x),l&&(pe.toArrayBuffer=w),oe[k]=ue,r[O]=oe,oe;function oe(q,ee,ne,Q){return this instanceof oe?ve(this,q,ee,ne,Q):new oe(q,ee,ne,Q)}function ue(q){return!!(q&&q[$])}function ve(q,ee,ne,Q,L){if(l&&f&&(ee instanceof f&&(ee=new l(ee)),Q instanceof f&&(Q=new l(Q))),!ee&&!ne&&!Q&&!g){q.buffer=D(h,0);return}if(!S(ee,ne)){var I=g||Array;L=ne,Q=ee,ne=0,ee=new I(8)}q.buffer=ee,q.offset=ne|=0,c!==typeof Q&&(typeof Q=="string"?B(ee,ne,Q,L||10):S(Q,L)?E(ee,ne,Q,L):typeof L=="number"?(K(ee,ne+F,Q),K(ee,ne+z,L)):Q>0?le(ee,ne,Q):Q<0?se(ee,ne,Q):E(ee,ne,h,0))}function B(q,ee,ne,Q){var L=0,I=ne.length,X=0,ie=0;ne[0]==="-"&&L++;for(var fe=L;L<I;){var me=parseInt(ne[L++],Q);if(!(me>=0))break;ie=ie*Q+me,X=X*Q+Math.floor(ie/v),ie%=v}fe&&(X=~X,ie?ie=v-ie:X++),K(q,ee+F,X),K(q,ee+z,ie)}function N(){var q=this.buffer,ee=this.offset,ne=Y(q,ee+F),Q=Y(q,ee+z);return R||(ne|=0),ne?ne*v+Q:Q}function T(q){var ee=this.buffer,ne=this.offset,Q=Y(ee,ne+F),L=Y(ee,ne+z),I="",X=!R&&Q&2147483648;for(X&&(Q=~Q,L=v-L),q=q||10;;){var ie=Q%q*v+L;if(Q=Math.floor(Q/q),L=Math.floor(ie/q),I=(ie%q).toString(q)+I,!Q&&!L)break}return X&&(I="-"+I),I}function K(q,ee,ne){q[ee+te]=ne&255,ne=ne>>8,q[ee+ae]=ne&255,ne=ne>>8,q[ee+re]=ne&255,ne=ne>>8,q[ee+W]=ne&255}function Y(q,ee){return q[ee+W]*m+(q[ee+re]<<16)+(q[ee+ae]<<8)+q[ee+te]}}function _(O){var A=this.buffer,R=this.offset;return g=null,O!==!1&&R===0&&A.length===8&&d(A)?A:D(A,R)}function x(O){var A=this.buffer,R=this.offset;if(g=p,O!==!1&&R===0&&A.length===8&&Buffer.isBuffer(A))return A;var F=new p(8);return E(F,0,A,R),F}function w(O){var A=this.buffer,R=this.offset,F=A.buffer;if(g=l,O!==!1&&R===0&&F instanceof f&&F.byteLength===8)return F;var z=new l(8);return E(z,0,A,R),z.buffer}function S(O,A){var R=O&&O.length;return A|=0,R&&A+8<=R&&typeof O[A]!="string"}function E(O,A,R,F){A|=0,F|=0;for(var z=0;z<8;z++)O[A++]=R[F++]&255}function D(O,A){return Array.prototype.slice.call(O,A,A+8)}function C(O,A,R){for(var F=A+8;F>A;)O[--F]=R&255,R/=256}function b(O,A,R){var F=A+8;for(R++;F>A;)O[--F]=-R&255^255,R/=256}function M(O,A,R){for(var F=A+8;A<F;)O[A++]=R&255,R/=256}function P(O,A,R){var F=A+8;for(R++;A<F;)O[A++]=-R&255^255,R/=256}function U(O){return!!O&&Object.prototype.toString.call(O)=="[object Array]"}})(typeof o.nodeName!="string"?o:this||{})}),"./node_modules/msgpack-lite/lib/browser.js":((u,o,r)=>{o.encode=r("./node_modules/msgpack-lite/lib/encode.js").encode,o.decode=r("./node_modules/msgpack-lite/lib/decode.js").decode,o.Encoder=r("./node_modules/msgpack-lite/lib/encoder.js").Encoder,o.Decoder=r("./node_modules/msgpack-lite/lib/decoder.js").Decoder,o.createCodec=r("./node_modules/msgpack-lite/lib/ext.js").createCodec,o.codec=r("./node_modules/msgpack-lite/lib/codec.js").codec}),"./node_modules/msgpack-lite/lib/buffer-global.js":(function(u){u.exports=o(typeof Buffer<"u"&&Buffer)||o(this.Buffer)||o(typeof window<"u"&&window.Buffer)||this.Buffer;function o(r){return r&&r.isBuffer&&r}}),"./node_modules/msgpack-lite/lib/buffer-lite.js":((u,o)=>{o.copy=p,o.toString=c,o.write=r;function r(l,f){for(var h=this,d=f||(f|=0),v=l.length,m=0,g=0;g<v;)m=l.charCodeAt(g++),m<128?h[d++]=m:m<2048?(h[d++]=192|m>>>6,h[d++]=128|m&63):m<55296||m>57343?(h[d++]=224|m>>>12,h[d++]=128|m>>>6&63,h[d++]=128|m&63):(m=(m-55296<<10|l.charCodeAt(g++)-56320)+65536,h[d++]=240|m>>>18,h[d++]=128|m>>>12&63,h[d++]=128|m>>>6&63,h[d++]=128|m&63);return d-f}function c(l,f,h){var d=this,v=f|0;h||(h=d.length);for(var m="",g=0;v<h;){if(g=d[v++],g<128){m+=String.fromCharCode(g);continue}(g&224)===192?g=(g&31)<<6|d[v++]&63:(g&240)===224?g=(g&15)<<12|(d[v++]&63)<<6|d[v++]&63:(g&248)===240&&(g=(g&7)<<18|(d[v++]&63)<<12|(d[v++]&63)<<6|d[v++]&63),g>=65536?(g-=65536,m+=String.fromCharCode((g>>>10)+55296,(g&1023)+56320)):m+=String.fromCharCode(g)}return m}function p(l,f,h,d){var v;h||(h=0),!d&&d!==0&&(d=this.length),f||(f=0);var m=d-h;if(l===this&&h<f&&f<d)for(v=m-1;v>=0;v--)l[v+f]=this[v+h];else for(v=0;v<m;v++)l[v+f]=this[v+h];return m}}),"./node_modules/msgpack-lite/lib/bufferish-array.js":((u,o,r)=>{var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=u.exports=l(0);p.alloc=l,p.concat=c.concat,p.from=f;function l(h){return new Array(h)}function f(h){if(!c.isBuffer(h)&&c.isView(h))h=c.Uint8Array.from(h);else if(c.isArrayBuffer(h))h=new Uint8Array(h);else{if(typeof h=="string")return c.from.call(p,h);if(typeof h=="number")throw new TypeError('"value" argument must not be a number')}return Array.prototype.slice.call(h)}}),"./node_modules/msgpack-lite/lib/bufferish-buffer.js":((u,o,r)=>{var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,l=u.exports=c.hasBuffer?f(0):[];l.alloc=c.hasBuffer&&p.alloc||f,l.concat=c.concat,l.from=h;function f(d){return new p(d)}function h(d){if(!c.isBuffer(d)&&c.isView(d))d=c.Uint8Array.from(d);else if(c.isArrayBuffer(d))d=new Uint8Array(d);else{if(typeof d=="string")return c.from.call(l,d);if(typeof d=="number")throw new TypeError('"value" argument must not be a number')}return p.from&&p.from.length!==1?p.from(d):new p(d)}}),"./node_modules/msgpack-lite/lib/bufferish-proto.js":((u,o,r)=>{var c=r("./node_modules/msgpack-lite/lib/buffer-lite.js");o.copy=d,o.slice=v,o.toString=m,o.write=g("write");var p=r("./node_modules/msgpack-lite/lib/bufferish.js"),l=p.global,f=p.hasBuffer&&"TYPED_ARRAY_SUPPORT"in l,h=f&&!l.TYPED_ARRAY_SUPPORT;function d(y,_,x,w){var S=p.isBuffer(this),E=p.isBuffer(y);if(S&&E)return this.copy(y,_,x,w);if(!h&&!S&&!E&&p.isView(this)&&p.isView(y)){var D=x||w!=null?v.call(this,x,w):this;return y.set(D,_),D.length}else return c.copy.call(this,y,_,x,w)}function v(y,_){var x=this.slice||!h&&this.subarray;if(x)return x.call(this,y,_);var w=p.alloc.call(this,_-y);return d.call(this,w,0,y,_),w}function m(y,_,x){var w=!f&&p.isBuffer(this)?this.toString:c.toString;return w.apply(this,arguments)}function g(y){return _;function _(){var x=this[y]||c[y];return x.apply(this,arguments)}}}),"./node_modules/msgpack-lite/lib/bufferish-uint8array.js":((u,o,r)=>{var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=u.exports=c.hasArrayBuffer?l(0):[];p.alloc=l,p.concat=c.concat,p.from=f;function l(h){return new Uint8Array(h)}function f(h){if(c.isView(h)){var d=h.byteOffset,v=h.byteLength;h=h.buffer,h.byteLength!==v&&(h.slice?h=h.slice(d,d+v):(h=new Uint8Array(h),h.byteLength!==v&&(h=Array.prototype.slice.call(h,d,d+v))))}else{if(typeof h=="string")return c.from.call(p,h);if(typeof h=="number")throw new TypeError('"value" argument must not be a number')}return new Uint8Array(h)}}),"./node_modules/msgpack-lite/lib/bufferish.js":((u,o,r)=>{var c=o.global=r("./node_modules/msgpack-lite/lib/buffer-global.js"),p=o.hasBuffer=c&&!!c.isBuffer,l=o.hasArrayBuffer=typeof ArrayBuffer<"u",f=o.isArray=r("../node_modules/isarray/index.js");o.isArrayBuffer=l?E:b;var h=o.isBuffer=p?c.isBuffer:b,d=o.isView=l?ArrayBuffer.isView||M("ArrayBuffer","buffer"):b;o.alloc=x,o.concat=w,o.from=_;var v=o.Array=r("./node_modules/msgpack-lite/lib/bufferish-array.js"),m=o.Buffer=r("./node_modules/msgpack-lite/lib/bufferish-buffer.js"),g=o.Uint8Array=r("./node_modules/msgpack-lite/lib/bufferish-uint8array.js"),y=o.prototype=r("./node_modules/msgpack-lite/lib/bufferish-proto.js");function _(P){return typeof P=="string"?D.call(this,P):C(this).from(P)}function x(P){return C(this).alloc(P)}function w(P,U){U||(U=0,Array.prototype.forEach.call(P,F));var O=this!==o&&this||P[0],A=x.call(O,U),R=0;return Array.prototype.forEach.call(P,z),A;function F(W){U+=W.length}function z(W){R+=y.copy.call(W,A,R)}}var S=M("ArrayBuffer");function E(P){return P instanceof ArrayBuffer||S(P)}function D(P){var U=P.length*3,O=x.call(this,U),A=y.write.call(O,P);return U!==A&&(O=y.slice.call(O,0,A)),O}function C(P){return h(P)?m:d(P)?g:f(P)?v:p?m:l?g:v}function b(){return!1}function M(P,U){return P="[object "+P+"]",function(O){return O!=null&&{}.toString.call(U?O[U]:O)===P}}}),"./node_modules/msgpack-lite/lib/codec-base.js":((u,o,r)=>{var c=r("../node_modules/isarray/index.js");o.createCodec=m,o.install=f,o.filter=v;var p=r("./node_modules/msgpack-lite/lib/bufferish.js");function l(g){if(!(this instanceof l))return new l(g);this.options=g,this.init()}l.prototype.init=function(){var g=this.options;return g&&g.uint8array&&(this.bufferish=p.Uint8Array),this};function f(g){for(var y in g)l.prototype[y]=h(l.prototype[y],g[y])}function h(g,y){return g&&y?_:g||y;function _(){return g.apply(this,arguments),y.apply(this,arguments)}}function d(g){return g=g.slice(),function(_){return g.reduce(y,_)};function y(_,x){return x(_)}}function v(g){return c(g)?d(g):g}function m(g){return new l(g)}o.preset=m({preset:!0})}),"./node_modules/msgpack-lite/lib/codec.js":((u,o,r)=>{r("./node_modules/msgpack-lite/lib/read-core.js"),r("./node_modules/msgpack-lite/lib/write-core.js"),o.codec={preset:r("./node_modules/msgpack-lite/lib/codec-base.js").preset}}),"./node_modules/msgpack-lite/lib/decode-buffer.js":((u,o,r)=>{o.DecodeBuffer=l;var c=r("./node_modules/msgpack-lite/lib/read-core.js").preset,p=r("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexDecoder;p.mixin(l.prototype);function l(f){if(!(this instanceof l))return new l(f);if(f&&(this.options=f,f.codec)){var h=this.codec=f.codec;h.bufferish&&(this.bufferish=h.bufferish)}}l.prototype.codec=c,l.prototype.fetch=function(){return this.codec.decode(this)}}),"./node_modules/msgpack-lite/lib/decode.js":((u,o,r)=>{o.decode=p;var c=r("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function p(l,f){var h=new c(f);return h.write(l),h.read()}}),"./node_modules/msgpack-lite/lib/decoder.js":((u,o,r)=>{o.Decoder=l;var c=r("./node_modules/event-lite/event-lite.js"),p=r("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function l(f){if(!(this instanceof l))return new l(f);p.call(this,f)}l.prototype=new p,c.mixin(l.prototype),l.prototype.decode=function(f){arguments.length&&this.write(f),this.flush()},l.prototype.push=function(f){this.emit("data",f)},l.prototype.end=function(f){this.decode(f),this.emit("end")}}),"./node_modules/msgpack-lite/lib/encode-buffer.js":((u,o,r)=>{o.EncodeBuffer=l;var c=r("./node_modules/msgpack-lite/lib/write-core.js").preset,p=r("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexEncoder;p.mixin(l.prototype);function l(f){if(!(this instanceof l))return new l(f);if(f&&(this.options=f,f.codec)){var h=this.codec=f.codec;h.bufferish&&(this.bufferish=h.bufferish)}}l.prototype.codec=c,l.prototype.write=function(f){this.codec.encode(this,f)}}),"./node_modules/msgpack-lite/lib/encode.js":((u,o,r)=>{o.encode=p;var c=r("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function p(l,f){var h=new c(f);return h.write(l),h.read()}}),"./node_modules/msgpack-lite/lib/encoder.js":((u,o,r)=>{o.Encoder=l;var c=r("./node_modules/event-lite/event-lite.js"),p=r("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function l(f){if(!(this instanceof l))return new l(f);p.call(this,f)}l.prototype=new p,c.mixin(l.prototype),l.prototype.encode=function(f){this.write(f),this.emit("data",this.read())},l.prototype.end=function(f){arguments.length&&this.encode(f),this.flush(),this.emit("end")}}),"./node_modules/msgpack-lite/lib/ext-buffer.js":((u,o,r)=>{o.ExtBuffer=p;var c=r("./node_modules/msgpack-lite/lib/bufferish.js");function p(l,f){if(!(this instanceof p))return new p(l,f);this.buffer=c.from(l),this.type=f}}),"./node_modules/msgpack-lite/lib/ext-packer.js":((u,o,r)=>{o.setExtPackers=d;var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,l=c.Uint8Array.from,f,h={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function d(_){_.addExtPacker(14,Error,[y,v]),_.addExtPacker(1,EvalError,[y,v]),_.addExtPacker(2,RangeError,[y,v]),_.addExtPacker(3,ReferenceError,[y,v]),_.addExtPacker(4,SyntaxError,[y,v]),_.addExtPacker(5,TypeError,[y,v]),_.addExtPacker(6,URIError,[y,v]),_.addExtPacker(10,RegExp,[g,v]),_.addExtPacker(11,Boolean,[m,v]),_.addExtPacker(12,String,[m,v]),_.addExtPacker(13,Date,[Number,v]),_.addExtPacker(15,Number,[m,v]),typeof Uint8Array<"u"&&(_.addExtPacker(17,Int8Array,l),_.addExtPacker(18,Uint8Array,l),_.addExtPacker(19,Int16Array,l),_.addExtPacker(20,Uint16Array,l),_.addExtPacker(21,Int32Array,l),_.addExtPacker(22,Uint32Array,l),_.addExtPacker(23,Float32Array,l),typeof Float64Array<"u"&&_.addExtPacker(24,Float64Array,l),typeof Uint8ClampedArray<"u"&&_.addExtPacker(25,Uint8ClampedArray,l),_.addExtPacker(26,ArrayBuffer,l),_.addExtPacker(29,DataView,l)),c.hasBuffer&&_.addExtPacker(27,p,c.from)}function v(_){return f||(f=r("./node_modules/msgpack-lite/lib/encode.js").encode),f(_)}function m(_){return _.valueOf()}function g(_){_=RegExp.prototype.toString.call(_).split("/"),_.shift();var x=[_.pop()];return x.unshift(_.join("/")),x}function y(_){var x={};for(var w in h)x[w]=_[w];return x}}),"./node_modules/msgpack-lite/lib/ext-unpacker.js":((u,o,r)=>{o.setExtUnpackers=h;var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=c.global,l,f={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function h(_){_.addExtUnpacker(14,[d,m(Error)]),_.addExtUnpacker(1,[d,m(EvalError)]),_.addExtUnpacker(2,[d,m(RangeError)]),_.addExtUnpacker(3,[d,m(ReferenceError)]),_.addExtUnpacker(4,[d,m(SyntaxError)]),_.addExtUnpacker(5,[d,m(TypeError)]),_.addExtUnpacker(6,[d,m(URIError)]),_.addExtUnpacker(10,[d,v]),_.addExtUnpacker(11,[d,g(Boolean)]),_.addExtUnpacker(12,[d,g(String)]),_.addExtUnpacker(13,[d,g(Date)]),_.addExtUnpacker(15,[d,g(Number)]),typeof Uint8Array<"u"&&(_.addExtUnpacker(17,g(Int8Array)),_.addExtUnpacker(18,g(Uint8Array)),_.addExtUnpacker(19,[y,g(Int16Array)]),_.addExtUnpacker(20,[y,g(Uint16Array)]),_.addExtUnpacker(21,[y,g(Int32Array)]),_.addExtUnpacker(22,[y,g(Uint32Array)]),_.addExtUnpacker(23,[y,g(Float32Array)]),typeof Float64Array<"u"&&_.addExtUnpacker(24,[y,g(Float64Array)]),typeof Uint8ClampedArray<"u"&&_.addExtUnpacker(25,g(Uint8ClampedArray)),_.addExtUnpacker(26,y),_.addExtUnpacker(29,[y,g(DataView)])),c.hasBuffer&&_.addExtUnpacker(27,g(p))}function d(_){return l||(l=r("./node_modules/msgpack-lite/lib/decode.js").decode),l(_)}function v(_){return RegExp.apply(null,_)}function m(_){return function(x){var w=new _;for(var S in f)w[S]=x[S];return w}}function g(_){return function(x){return new _(x)}}function y(_){return new Uint8Array(_).buffer}}),"./node_modules/msgpack-lite/lib/ext.js":((u,o,r)=>{r("./node_modules/msgpack-lite/lib/read-core.js"),r("./node_modules/msgpack-lite/lib/write-core.js"),o.createCodec=r("./node_modules/msgpack-lite/lib/codec-base.js").createCodec}),"./node_modules/msgpack-lite/lib/flex-buffer.js":((u,o,r)=>{o.FlexDecoder=h,o.FlexEncoder=d;var c=r("./node_modules/msgpack-lite/lib/bufferish.js"),p=2048,l=65536,f="BUFFER_SHORTAGE";function h(){if(!(this instanceof h))return new h}function d(){if(!(this instanceof d))return new d}h.mixin=S(v()),h.mixin(h.prototype),d.mixin=S(m()),d.mixin(d.prototype);function v(){return{bufferish:c,write:E,fetch:y,flush:D,push:x,pull:w,read:_,reserve:C,offset:0};function E(b){var M=this.offset?c.prototype.slice.call(this.buffer,this.offset):this.buffer;this.buffer=M?b?this.bufferish.concat([M,b]):M:b,this.offset=0}function D(){for(;this.offset<this.buffer.length;){var b=this.offset,M;try{M=this.fetch()}catch(P){if(P&&P.message!=f)throw P;this.offset=b;break}this.push(M)}}function C(b){var M=this.offset,P=M+b;if(P>this.buffer.length)throw new Error(f);return this.offset=P,M}}function m(){return{bufferish:c,write:g,fetch:E,flush:D,push:x,pull:C,read:_,reserve:b,send:M,maxBufferSize:l,minBufferSize:p,offset:0,start:0};function E(){var P=this.start;if(P<this.offset){var U=this.start=this.offset;return c.prototype.slice.call(this.buffer,P,U)}}function D(){for(;this.start<this.offset;){var P=this.fetch();P&&this.push(P)}}function C(){var P=this.buffers||(this.buffers=[]),U=P.length>1?this.bufferish.concat(P):P[0];return P.length=0,U}function b(P){var U=P|0;if(this.buffer){var O=this.buffer.length,A=this.offset|0,R=A+U;if(R<O)return this.offset=R,A;this.flush(),P=Math.max(P,Math.min(O*2,this.maxBufferSize))}return P=Math.max(P,this.minBufferSize),this.buffer=this.bufferish.alloc(P),this.start=0,this.offset=U,0}function M(P){var U=P.length;if(U>this.minBufferSize)this.flush(),this.push(P);else{var O=this.reserve(U);c.prototype.copy.call(P,this.buffer,O)}}}function g(){throw new Error("method not implemented: write()")}function y(){throw new Error("method not implemented: fetch()")}function _(){var E=this.buffers&&this.buffers.length;return E?(this.flush(),this.pull()):this.fetch()}function x(E){var D=this.buffers||(this.buffers=[]);D.push(E)}function w(){var E=this.buffers||(this.buffers=[]);return E.shift()}function S(E){return D;function D(C){for(var b in E)C[b]=E[b];return C}}}),"./node_modules/msgpack-lite/lib/read-core.js":((u,o,r)=>{var c=r("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,p=r("./node_modules/msgpack-lite/lib/ext-unpacker.js"),l=r("./node_modules/msgpack-lite/lib/read-format.js").readUint8,f=r("./node_modules/msgpack-lite/lib/read-token.js"),h=r("./node_modules/msgpack-lite/lib/codec-base.js");h.install({addExtUnpacker:m,getExtUnpacker:g,init:v}),o.preset=v.call(h.preset);function d(y){var _=f.getReadToken(y);return x;function x(w){var S=l(w),E=_[S];if(!E)throw new Error("Invalid type: "+(S&&"0x"+S.toString(16)));return E(w)}}function v(){var y=this.options;return this.decode=d(y),y&&y.preset&&p.setExtUnpackers(this),this}function m(y,_){var x=this.extUnpackers||(this.extUnpackers=[]);x[y]=h.filter(_)}function g(y){var _=this.extUnpackers||(this.extUnpackers=[]);return _[y]||x;function x(w){return new c(w,y)}}}),"./node_modules/msgpack-lite/lib/read-format.js":((u,o,r)=>{var c=r("./node_modules/ieee754/index.js"),p=r("./node_modules/int64-buffer/int64-buffer.js"),l=p.Uint64BE,f=p.Int64BE;o.getReadFormat=g,o.readUint8=C;var h=r("./node_modules/msgpack-lite/lib/bufferish.js"),d=r("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=typeof Map<"u",m=!0;function g(te){var le=h.hasArrayBuffer&&te&&te.binarraybuffer,se=te&&te.int64,pe=v&&te&&te.usemap,k={map:pe?_:y,array:x,str:w,bin:le?E:S,ext:D,uint8:C,uint16:M,uint32:U,uint64:A(8,se?z:R),int8:b,int16:P,int32:O,int64:A(8,se?W:F),float32:A(4,re),float64:A(8,ae)};return k}function y(te,le){var se={},pe,k=new Array(le),$=new Array(le),oe=te.codec.decode;for(pe=0;pe<le;pe++)k[pe]=oe(te),$[pe]=oe(te);for(pe=0;pe<le;pe++)se[k[pe]]=$[pe];return se}function _(te,le){var se=new Map,pe,k=new Array(le),$=new Array(le),oe=te.codec.decode;for(pe=0;pe<le;pe++)k[pe]=oe(te),$[pe]=oe(te);for(pe=0;pe<le;pe++)se.set(k[pe],$[pe]);return se}function x(te,le){for(var se=new Array(le),pe=te.codec.decode,k=0;k<le;k++)se[k]=pe(te);return se}function w(te,le){var se=te.reserve(le),pe=se+le;return d.toString.call(te.buffer,"utf-8",se,pe)}function S(te,le){var se=te.reserve(le),pe=se+le,k=d.slice.call(te.buffer,se,pe);return h.from(k)}function E(te,le){var se=te.reserve(le),pe=se+le,k=d.slice.call(te.buffer,se,pe);return h.Uint8Array.from(k).buffer}function D(te,le){var se=te.reserve(le+1),pe=te.buffer[se++],k=se+le,$=te.codec.getExtUnpacker(pe);if(!$)throw new Error("Invalid ext type: "+(pe&&"0x"+pe.toString(16)));var oe=d.slice.call(te.buffer,se,k);return $(oe)}function C(te){var le=te.reserve(1);return te.buffer[le]}function b(te){var le=te.reserve(1),se=te.buffer[le];return se&128?se-256:se}function M(te){var le=te.reserve(2),se=te.buffer;return se[le++]<<8|se[le]}function P(te){var le=te.reserve(2),se=te.buffer,pe=se[le++]<<8|se[le];return pe&32768?pe-65536:pe}function U(te){var le=te.reserve(4),se=te.buffer;return se[le++]*16777216+(se[le++]<<16)+(se[le++]<<8)+se[le]}function O(te){var le=te.reserve(4),se=te.buffer;return se[le++]<<24|se[le++]<<16|se[le++]<<8|se[le]}function A(te,le){return function(se){var pe=se.reserve(te);return le.call(se.buffer,pe,m)}}function R(te){return new l(this,te).toNumber()}function F(te){return new f(this,te).toNumber()}function z(te){return new l(this,te)}function W(te){return new f(this,te)}function re(te){return c.read(this,te,!1,23,4)}function ae(te){return c.read(this,te,!1,52,8)}}),"./node_modules/msgpack-lite/lib/read-token.js":((u,o,r)=>{var c=r("./node_modules/msgpack-lite/lib/read-format.js");o.getReadToken=p;function p(m){var g=c.getReadFormat(m);return m&&m.useraw?f(g):l(g)}function l(m){var g,y=new Array(256);for(g=0;g<=127;g++)y[g]=h(g);for(g=128;g<=143;g++)y[g]=v(g-128,m.map);for(g=144;g<=159;g++)y[g]=v(g-144,m.array);for(g=160;g<=191;g++)y[g]=v(g-160,m.str);for(y[192]=h(null),y[193]=null,y[194]=h(!1),y[195]=h(!0),y[196]=d(m.uint8,m.bin),y[197]=d(m.uint16,m.bin),y[198]=d(m.uint32,m.bin),y[199]=d(m.uint8,m.ext),y[200]=d(m.uint16,m.ext),y[201]=d(m.uint32,m.ext),y[202]=m.float32,y[203]=m.float64,y[204]=m.uint8,y[205]=m.uint16,y[206]=m.uint32,y[207]=m.uint64,y[208]=m.int8,y[209]=m.int16,y[210]=m.int32,y[211]=m.int64,y[212]=v(1,m.ext),y[213]=v(2,m.ext),y[214]=v(4,m.ext),y[215]=v(8,m.ext),y[216]=v(16,m.ext),y[217]=d(m.uint8,m.str),y[218]=d(m.uint16,m.str),y[219]=d(m.uint32,m.str),y[220]=d(m.uint16,m.array),y[221]=d(m.uint32,m.array),y[222]=d(m.uint16,m.map),y[223]=d(m.uint32,m.map),g=224;g<=255;g++)y[g]=h(g-256);return y}function f(m){var g,y=l(m).slice();for(y[217]=y[196],y[218]=y[197],y[219]=y[198],g=160;g<=191;g++)y[g]=v(g-160,m.bin);return y}function h(m){return function(){return m}}function d(m,g){return function(y){var _=m(y);return g(y,_)}}function v(m,g){return function(y){return g(y,m)}}}),"./node_modules/msgpack-lite/lib/write-core.js":((u,o,r)=>{var c=r("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,p=r("./node_modules/msgpack-lite/lib/ext-packer.js"),l=r("./node_modules/msgpack-lite/lib/write-type.js"),f=r("./node_modules/msgpack-lite/lib/codec-base.js");f.install({addExtPacker:v,getExtPacker:m,init:d}),o.preset=d.call(f.preset);function h(g){var y=l.getWriteType(g);return _;function _(x,w){var S=y[typeof w];if(!S)throw new Error('Unsupported type "'+typeof w+'": '+w);S(x,w)}}function d(){var g=this.options;return this.encode=h(g),g&&g.preset&&p.setExtPackers(this),this}function v(g,y,_){_=f.filter(_);var x=y.name;if(x&&x!=="Object"){var w=this.extPackers||(this.extPackers={});w[x]=E}else{var S=this.extEncoderList||(this.extEncoderList=[]);S.unshift([y,E])}function E(D){return _&&(D=_(D)),new c(D,g)}}function m(g){var y=this.extPackers||(this.extPackers={}),_=g.constructor,x=_&&_.name&&y[_.name];if(x)return x;for(var w=this.extEncoderList||(this.extEncoderList=[]),S=w.length,E=0;E<S;E++){var D=w[E];if(_===D[0])return D[1]}}}),"./node_modules/msgpack-lite/lib/write-token.js":((u,o,r)=>{var c=r("./node_modules/ieee754/index.js"),p=r("./node_modules/int64-buffer/int64-buffer.js"),l=p.Uint64BE,f=p.Int64BE,h=r("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,d=r("./node_modules/msgpack-lite/lib/bufferish.js"),v=d.global,m=d.hasBuffer&&"TYPED_ARRAY_SUPPORT"in v,g=m&&!v.TYPED_ARRAY_SUPPORT,y=d.hasBuffer&&v.prototype||{};o.getWriteToken=_;function _(A){return A&&A.uint8array?x():g||d.hasBuffer&&A&&A.safe?S():w()}function x(){var A=w();return A[202]=b(202,4,U),A[203]=b(203,8,O),A}function w(){var A=h.slice();return A[196]=E(196),A[197]=D(197),A[198]=C(198),A[199]=E(199),A[200]=D(200),A[201]=C(201),A[202]=b(202,4,y.writeFloatBE||U,!0),A[203]=b(203,8,y.writeDoubleBE||O,!0),A[204]=E(204),A[205]=D(205),A[206]=C(206),A[207]=b(207,8,M),A[208]=E(208),A[209]=D(209),A[210]=C(210),A[211]=b(211,8,P),A[217]=E(217),A[218]=D(218),A[219]=C(219),A[220]=D(220),A[221]=C(221),A[222]=D(222),A[223]=C(223),A}function S(){var A=h.slice();return A[196]=b(196,1,v.prototype.writeUInt8),A[197]=b(197,2,v.prototype.writeUInt16BE),A[198]=b(198,4,v.prototype.writeUInt32BE),A[199]=b(199,1,v.prototype.writeUInt8),A[200]=b(200,2,v.prototype.writeUInt16BE),A[201]=b(201,4,v.prototype.writeUInt32BE),A[202]=b(202,4,v.prototype.writeFloatBE),A[203]=b(203,8,v.prototype.writeDoubleBE),A[204]=b(204,1,v.prototype.writeUInt8),A[205]=b(205,2,v.prototype.writeUInt16BE),A[206]=b(206,4,v.prototype.writeUInt32BE),A[207]=b(207,8,M),A[208]=b(208,1,v.prototype.writeInt8),A[209]=b(209,2,v.prototype.writeInt16BE),A[210]=b(210,4,v.prototype.writeInt32BE),A[211]=b(211,8,P),A[217]=b(217,1,v.prototype.writeUInt8),A[218]=b(218,2,v.prototype.writeUInt16BE),A[219]=b(219,4,v.prototype.writeUInt32BE),A[220]=b(220,2,v.prototype.writeUInt16BE),A[221]=b(221,4,v.prototype.writeUInt32BE),A[222]=b(222,2,v.prototype.writeUInt16BE),A[223]=b(223,4,v.prototype.writeUInt32BE),A}function E(A){return function(R,F){var z=R.reserve(2),W=R.buffer;W[z++]=A,W[z]=F}}function D(A){return function(R,F){var z=R.reserve(3),W=R.buffer;W[z++]=A,W[z++]=F>>>8,W[z]=F}}function C(A){return function(R,F){var z=R.reserve(5),W=R.buffer;W[z++]=A,W[z++]=F>>>24,W[z++]=F>>>16,W[z++]=F>>>8,W[z]=F}}function b(A,R,F,z){return function(W,re){var ae=W.reserve(R+1);W.buffer[ae++]=A,F.call(W.buffer,re,ae,z)}}function M(A,R){new l(this,R,A)}function P(A,R){new f(this,R,A)}function U(A,R){c.write(this,A,R,!1,23,4)}function O(A,R){c.write(this,A,R,!1,52,8)}}),"./node_modules/msgpack-lite/lib/write-type.js":((u,o,r)=>{var c=r("../node_modules/isarray/index.js"),p=r("./node_modules/int64-buffer/int64-buffer.js"),l=p.Uint64BE,f=p.Int64BE,h=r("./node_modules/msgpack-lite/lib/bufferish.js"),d=r("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=r("./node_modules/msgpack-lite/lib/write-token.js"),m=r("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,g=r("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,y=typeof Uint8Array<"u",_=typeof Map<"u",x=[];x[1]=212,x[2]=213,x[4]=214,x[8]=215,x[16]=216,o.getWriteType=w;function w(S){var E=v.getWriteToken(S),D=S&&S.useraw,C=y&&S&&S.binarraybuffer,b=C?h.isArrayBuffer:h.isBuffer,M=C?$:k,P=_&&S&&S.usemap,U=P?ve:ue,O={boolean:A,function:se,number:R,object:D?le:te,string:ae(D?re:W),symbol:se,undefined:se};return O;function A(N,T){var K=T?195:194;E[K](N,T)}function R(N,T){var K=T|0,Y;if(T!==K){Y=203,E[Y](N,T);return}else-32<=K&&K<=127?Y=K&255:0<=K?Y=K<=255?204:K<=65535?205:206:Y=-128<=K?208:-32768<=K?209:210;E[Y](N,K)}function F(N,T){var K=207;E[K](N,T.toArray())}function z(N,T){var K=211;E[K](N,T.toArray())}function W(N){return N<32?1:N<=255?2:N<=65535?3:5}function re(N){return N<32?1:N<=65535?3:5}function ae(N){return T;function T(K,Y){var q=Y.length,ee=5+q*3;K.offset=K.reserve(ee);var ne=K.buffer,Q=N(q),L=K.offset+Q;q=d.write.call(ne,Y,L);var I=N(q);if(Q!==I){var X=L+I-Q,ie=L+q;d.copy.call(ne,ne,X,L,ie)}var fe=I===1?160+q:I<=3?215+I:219;E[fe](K,q),K.offset+=q}}function te(N,T){if(T===null)return se(N,T);if(b(T))return M(N,T);if(c(T))return pe(N,T);if(l.isUint64BE(T))return F(N,T);if(f.isInt64BE(T))return z(N,T);var K=N.codec.getExtPacker(T);if(K&&(T=K(T)),T instanceof g)return oe(N,T);U(N,T)}function le(N,T){if(b(T))return B(N,T);te(N,T)}function se(N,T){var K=192;E[K](N,T)}function pe(N,T){var K=T.length,Y=K<16?144+K:K<=65535?220:221;E[Y](N,K);for(var q=N.codec.encode,ee=0;ee<K;ee++)q(N,T[ee])}function k(N,T){var K=T.length,Y=K<255?196:K<=65535?197:198;E[Y](N,K),N.send(T)}function $(N,T){k(N,new Uint8Array(T))}function oe(N,T){var K=T.buffer,Y=K.length,q=x[Y]||(Y<255?199:Y<=65535?200:201);E[q](N,Y),m[T.type](N),N.send(K)}function ue(N,T){var K=Object.keys(T),Y=K.length,q=Y<16?128+Y:Y<=65535?222:223;E[q](N,Y);var ee=N.codec.encode;K.forEach(function(ne){ee(N,ne),ee(N,T[ne])})}function ve(N,T){if(!(T instanceof Map))return ue(N,T);var K=T.size,Y=K<16?128+K:K<=65535?222:223;E[Y](N,K);var q=N.codec.encode;T.forEach(function(ee,ne,Q){q(N,ne),q(N,ee)})}function B(N,T){var K=T.length,Y=K<32?160+K:K<=65535?218:219;E[Y](N,K),N.send(T)}}}),"./node_modules/msgpack-lite/lib/write-uint8.js":((u,o)=>{for(var r=o.uint8=new Array(256),c=0;c<=255;c++)r[c]=p(c);function p(l){return function(f){var h=f.reserve(1);f.buffer[h]=l}}}),"../node_modules/assertion-error/index.js":(u=>{/*!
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
 */function o(){var c=[].slice.call(arguments);function p(l,f){Object.keys(f).forEach(function(h){~c.indexOf(h)||(l[h]=f[h])})}return function(){for(var f=[].slice.call(arguments),h=0,d={};h<f.length;h++)p(d,f[h]);return d}}/*!
 * Primary Exports
 */u.exports=r;function r(c,p,l){var f=o("name","message","stack","constructor","toJSON"),h=f(p||{});this.message=c||"Unspecified AssertionError",this.showDiff=!1;for(var d in h)this[d]=h[d];if(l=l||r,Error.captureStackTrace)Error.captureStackTrace(this,l);else try{throw new Error}catch(v){this.stack=v.stack}}/*!
 * Inherit from Error.prototype
 */r.prototype=Object.create(Error.prototype);/*!
 * Statically set name
 */r.prototype.name="AssertionError";/*!
 * Ensure correct constructor
 */r.prototype.constructor=r,r.prototype.toJSON=function(c){var p=o("constructor","toJSON","stack"),l=p({name:this.name},this);return c!==!1&&this.stack&&(l.stack=this.stack),l}}),"../node_modules/chai/index.js":((u,o,r)=>{u.exports=r("../node_modules/chai/lib/chai.js")}),"../node_modules/chai/lib/chai.js":((u,o,r)=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=[];/*!
 * Chai version
 */o.version="4.3.3";/*!
 * Assertion Error
 */o.AssertionError=r("../node_modules/assertion-error/index.js");/*!
 * Utils for plugins (not exported)
 */var p=r("../node_modules/chai/lib/chai/utils/index.js");o.use=function(g){return~c.indexOf(g)||(g(o,p),c.push(g)),o};/*!
 * Utility Functions
 */o.util=p;/*!
 * Configuration
 */var l=r("../node_modules/chai/lib/chai/config.js");o.config=l;/*!
 * Primary `Assertion` prototype
 */var f=r("../node_modules/chai/lib/chai/assertion.js");o.use(f);/*!
 * Core Assertions
 */var h=r("../node_modules/chai/lib/chai/core/assertions.js");o.use(h);/*!
 * Expect interface
 */var d=r("../node_modules/chai/lib/chai/interface/expect.js");o.use(d);/*!
 * Should interface
 */var v=r("../node_modules/chai/lib/chai/interface/should.js");o.use(v);/*!
 * Assert interface
 */var m=r("../node_modules/chai/lib/chai/interface/assert.js");o.use(m)}),"../node_modules/chai/lib/chai/assertion.js":((u,o,r)=>{/*!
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
 */function d(v,m,g,y){return h(this,"ssfi",g||d),h(this,"lockSsfi",y),h(this,"object",v),h(this,"message",m),l.proxify(this)}Object.defineProperty(d,"includeStack",{get:function(){return console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack},set:function(v){console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack=v}}),Object.defineProperty(d,"showDiff",{get:function(){return console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff},set:function(v){console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff=v}}),d.addProperty=function(v,m){l.addProperty(this.prototype,v,m)},d.addMethod=function(v,m){l.addMethod(this.prototype,v,m)},d.addChainableMethod=function(v,m,g){l.addChainableMethod(this.prototype,v,m,g)},d.overwriteProperty=function(v,m){l.overwriteProperty(this.prototype,v,m)},d.overwriteMethod=function(v,m){l.overwriteMethod(this.prototype,v,m)},d.overwriteChainableMethod=function(v,m,g){l.overwriteChainableMethod(this.prototype,v,m,g)},d.prototype.assert=function(v,m,g,y,_,x){var w=l.test(this,arguments);if(x!==!1&&(x=!0),y===void 0&&_===void 0&&(x=!1),c.showDiff!==!0&&(x=!1),!w){m=l.getMessage(this,arguments);var S=l.getActual(this,arguments),E={actual:S,expected:y,showDiff:x},D=l.getOperator(this,arguments);throw D&&(E.operator=D),new f(m,E,c.includeStack?this.assert:h(this,"ssfi"))}};/*!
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
 */u.exports=function(o,r){var c=o.Assertion,p=o.AssertionError,l=r.flag;["to","be","been","is","and","has","have","with","that","which","at","of","same","but","does","still","also"].forEach(function(k){c.addProperty(k)}),c.addProperty("not",function(){l(this,"negate",!0)}),c.addProperty("deep",function(){l(this,"deep",!0)}),c.addProperty("nested",function(){l(this,"nested",!0)}),c.addProperty("own",function(){l(this,"own",!0)}),c.addProperty("ordered",function(){l(this,"ordered",!0)}),c.addProperty("any",function(){l(this,"any",!0),l(this,"all",!1)}),c.addProperty("all",function(){l(this,"all",!0),l(this,"any",!1)});function f(k,$){$&&l(this,"message",$),k=k.toLowerCase();var oe=l(this,"object"),ue=~["a","e","i","o","u"].indexOf(k.charAt(0))?"an ":"a ";this.assert(k===r.type(oe).toLowerCase(),"expected #{this} to be "+ue+k,"expected #{this} not to be "+ue+k)}c.addChainableMethod("an",f),c.addChainableMethod("a",f);function h(k,$){return r.isNaN(k)&&r.isNaN($)||k===$}function d(){l(this,"contains",!0)}function v(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=r.type(oe).toLowerCase(),ve=l(this,"message"),B=l(this,"negate"),N=l(this,"ssfi"),T=l(this,"deep"),K=T?"deep ":"";ve=ve?ve+": ":"";var Y=!1;switch(ue){case"string":Y=oe.indexOf(k)!==-1;break;case"weakset":if(T)throw new p(ve+"unable to use .deep.include with WeakSet",void 0,N);Y=oe.has(k);break;case"map":var q=T?r.eql:h;oe.forEach(function(L){Y=Y||q(L,k)});break;case"set":T?oe.forEach(function(L){Y=Y||r.eql(L,k)}):Y=oe.has(k);break;case"array":T?Y=oe.some(function(L){return r.eql(L,k)}):Y=oe.indexOf(k)!==-1;break;default:if(k!==Object(k))throw new p(ve+"the given combination of arguments ("+ue+" and "+r.type(k).toLowerCase()+") is invalid for this assertion. You can use an array, a map, an object, a set, a string, or a weakset instead of a "+r.type(k).toLowerCase(),void 0,N);var ee=Object.keys(k),ne=null,Q=0;if(ee.forEach(function(L){var I=new c(oe);if(r.transferFlags(this,I,!0),l(I,"lockSsfi",!0),!B||ee.length===1){I.property(L,k[L]);return}try{I.property(L,k[L])}catch(X){if(!r.checkError.compatibleConstructor(X,p))throw X;ne===null&&(ne=X),Q++}},this),B&&ee.length>1&&Q===ee.length)throw ne;return}this.assert(Y,"expected #{this} to "+K+"include "+r.inspect(k),"expected #{this} to not "+K+"include "+r.inspect(k))}c.addChainableMethod("include",v,d),c.addChainableMethod("contain",v,d),c.addChainableMethod("contains",v,d),c.addChainableMethod("includes",v,d),c.addProperty("ok",function(){this.assert(l(this,"object"),"expected #{this} to be truthy","expected #{this} to be falsy")}),c.addProperty("true",function(){this.assert(l(this,"object")===!0,"expected #{this} to be true","expected #{this} to be false",!l(this,"negate"))}),c.addProperty("false",function(){this.assert(l(this,"object")===!1,"expected #{this} to be false","expected #{this} to be true",!!l(this,"negate"))}),c.addProperty("null",function(){this.assert(l(this,"object")===null,"expected #{this} to be null","expected #{this} not to be null")}),c.addProperty("undefined",function(){this.assert(l(this,"object")===void 0,"expected #{this} to be undefined","expected #{this} not to be undefined")}),c.addProperty("NaN",function(){this.assert(r.isNaN(l(this,"object")),"expected #{this} to be NaN","expected #{this} not to be NaN")});function m(){var k=l(this,"object");this.assert(k!=null,"expected #{this} to exist","expected #{this} to not exist")}c.addProperty("exist",m),c.addProperty("exists",m),c.addProperty("empty",function(){var k=l(this,"object"),$=l(this,"ssfi"),oe=l(this,"message"),ue;switch(oe=oe?oe+": ":"",r.type(k).toLowerCase()){case"array":case"string":ue=k.length;break;case"map":case"set":ue=k.size;break;case"weakmap":case"weakset":throw new p(oe+".empty was passed a weak collection",void 0,$);case"function":var ve=oe+".empty was passed a function "+r.getName(k);throw new p(ve.trim(),void 0,$);default:if(k!==Object(k))throw new p(oe+".empty was passed non-string primitive "+r.inspect(k),void 0,$);ue=Object.keys(k).length}this.assert(ue===0,"expected #{this} to be empty","expected #{this} not to be empty")});function g(){var k=l(this,"object"),$=r.type(k);this.assert($==="Arguments","expected #{this} to be arguments but got "+$,"expected #{this} to not be arguments")}c.addProperty("arguments",g),c.addProperty("Arguments",g);function y(k,$){$&&l(this,"message",$);var oe=l(this,"object");if(l(this,"deep")){var ue=l(this,"lockSsfi");l(this,"lockSsfi",!0),this.eql(k),l(this,"lockSsfi",ue)}else this.assert(k===oe,"expected #{this} to equal #{exp}","expected #{this} to not equal #{exp}",k,this._obj,!0)}c.addMethod("equal",y),c.addMethod("equals",y),c.addMethod("eq",y);function _(k,$){$&&l(this,"message",$),this.assert(r.eql(k,l(this,"object")),"expected #{this} to deeply equal #{exp}","expected #{this} to not deeply equal #{exp}",k,this._obj,!0)}c.addMethod("eql",_),c.addMethod("eqls",_);function x(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=r.type(oe).toLowerCase(),K=r.type(k).toLowerCase(),Y,q=!0;if(ue&&T!=="map"&&T!=="set"&&new c(oe,ve,N,!0).to.have.property("length"),!ue&&T==="date"&&K!=="date")Y=B+"the argument to above must be a date";else if(K!=="number"&&(ue||T==="number"))Y=B+"the argument to above must be a number";else if(!ue&&T!=="date"&&T!=="number"){var ee=T==="string"?"'"+oe+"'":oe;Y=B+"expected "+ee+" to be a number or a date"}else q=!1;if(q)throw new p(Y,void 0,N);if(ue){var ne="length",Q;T==="map"||T==="set"?(ne="size",Q=oe.size):Q=oe.length,this.assert(Q>k,"expected #{this} to have a "+ne+" above #{exp} but got #{act}","expected #{this} to not have a "+ne+" above #{exp}",k,Q)}else this.assert(oe>k,"expected #{this} to be above #{exp}","expected #{this} to be at most #{exp}",k)}c.addMethod("above",x),c.addMethod("gt",x),c.addMethod("greaterThan",x);function w(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=r.type(oe).toLowerCase(),K=r.type(k).toLowerCase(),Y,q=!0;if(ue&&T!=="map"&&T!=="set"&&new c(oe,ve,N,!0).to.have.property("length"),!ue&&T==="date"&&K!=="date")Y=B+"the argument to least must be a date";else if(K!=="number"&&(ue||T==="number"))Y=B+"the argument to least must be a number";else if(!ue&&T!=="date"&&T!=="number"){var ee=T==="string"?"'"+oe+"'":oe;Y=B+"expected "+ee+" to be a number or a date"}else q=!1;if(q)throw new p(Y,void 0,N);if(ue){var ne="length",Q;T==="map"||T==="set"?(ne="size",Q=oe.size):Q=oe.length,this.assert(Q>=k,"expected #{this} to have a "+ne+" at least #{exp} but got #{act}","expected #{this} to have a "+ne+" below #{exp}",k,Q)}else this.assert(oe>=k,"expected #{this} to be at least #{exp}","expected #{this} to be below #{exp}",k)}c.addMethod("least",w),c.addMethod("gte",w),c.addMethod("greaterThanOrEqual",w);function S(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=r.type(oe).toLowerCase(),K=r.type(k).toLowerCase(),Y,q=!0;if(ue&&T!=="map"&&T!=="set"&&new c(oe,ve,N,!0).to.have.property("length"),!ue&&T==="date"&&K!=="date")Y=B+"the argument to below must be a date";else if(K!=="number"&&(ue||T==="number"))Y=B+"the argument to below must be a number";else if(!ue&&T!=="date"&&T!=="number"){var ee=T==="string"?"'"+oe+"'":oe;Y=B+"expected "+ee+" to be a number or a date"}else q=!1;if(q)throw new p(Y,void 0,N);if(ue){var ne="length",Q;T==="map"||T==="set"?(ne="size",Q=oe.size):Q=oe.length,this.assert(Q<k,"expected #{this} to have a "+ne+" below #{exp} but got #{act}","expected #{this} to not have a "+ne+" below #{exp}",k,Q)}else this.assert(oe<k,"expected #{this} to be below #{exp}","expected #{this} to be at least #{exp}",k)}c.addMethod("below",S),c.addMethod("lt",S),c.addMethod("lessThan",S);function E(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=r.type(oe).toLowerCase(),K=r.type(k).toLowerCase(),Y,q=!0;if(ue&&T!=="map"&&T!=="set"&&new c(oe,ve,N,!0).to.have.property("length"),!ue&&T==="date"&&K!=="date")Y=B+"the argument to most must be a date";else if(K!=="number"&&(ue||T==="number"))Y=B+"the argument to most must be a number";else if(!ue&&T!=="date"&&T!=="number"){var ee=T==="string"?"'"+oe+"'":oe;Y=B+"expected "+ee+" to be a number or a date"}else q=!1;if(q)throw new p(Y,void 0,N);if(ue){var ne="length",Q;T==="map"||T==="set"?(ne="size",Q=oe.size):Q=oe.length,this.assert(Q<=k,"expected #{this} to have a "+ne+" at most #{exp} but got #{act}","expected #{this} to have a "+ne+" above #{exp}",k,Q)}else this.assert(oe<=k,"expected #{this} to be at most #{exp}","expected #{this} to be above #{exp}",k)}c.addMethod("most",E),c.addMethod("lte",E),c.addMethod("lessThanOrEqual",E),c.addMethod("within",function(k,$,oe){oe&&l(this,"message",oe);var ue=l(this,"object"),ve=l(this,"doLength"),B=l(this,"message"),N=B?B+": ":"",T=l(this,"ssfi"),K=r.type(ue).toLowerCase(),Y=r.type(k).toLowerCase(),q=r.type($).toLowerCase(),ee,ne=!0,Q=Y==="date"&&q==="date"?k.toISOString()+".."+$.toISOString():k+".."+$;if(ve&&K!=="map"&&K!=="set"&&new c(ue,B,T,!0).to.have.property("length"),!ve&&K==="date"&&(Y!=="date"||q!=="date"))ee=N+"the arguments to within must be dates";else if((Y!=="number"||q!=="number")&&(ve||K==="number"))ee=N+"the arguments to within must be numbers";else if(!ve&&K!=="date"&&K!=="number"){var L=K==="string"?"'"+ue+"'":ue;ee=N+"expected "+L+" to be a number or a date"}else ne=!1;if(ne)throw new p(ee,void 0,T);if(ve){var I="length",X;K==="map"||K==="set"?(I="size",X=ue.size):X=ue.length,this.assert(X>=k&&X<=$,"expected #{this} to have a "+I+" within "+Q,"expected #{this} to not have a "+I+" within "+Q)}else this.assert(ue>=k&&ue<=$,"expected #{this} to be within "+Q,"expected #{this} to not be within "+Q)});function D(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"ssfi"),ve=l(this,"message");try{var B=oe instanceof k}catch(T){throw T instanceof TypeError?(ve=ve?ve+": ":"",new p(ve+"The instanceof assertion needs a constructor but "+r.type(k)+" was given.",void 0,ue)):T}var N=r.getName(k);N===null&&(N="an unnamed constructor"),this.assert(B,"expected #{this} to be an instance of "+N,"expected #{this} to not be an instance of "+N)}c.addMethod("instanceof",D),c.addMethod("instanceOf",D);function C(k,$,oe){oe&&l(this,"message",oe);var ue=l(this,"nested"),ve=l(this,"own"),B=l(this,"message"),N=l(this,"object"),T=l(this,"ssfi"),K=typeof k;if(B=B?B+": ":"",ue){if(K!=="string")throw new p(B+"the argument to property must be a string when using nested syntax",void 0,T)}else if(K!=="string"&&K!=="number"&&K!=="symbol")throw new p(B+"the argument to property must be a string, number, or symbol",void 0,T);if(ue&&ve)throw new p(B+'The "nested" and "own" flags cannot be combined.',void 0,T);if(N==null)throw new p(B+"Target cannot be null or undefined.",void 0,T);var Y=l(this,"deep"),q=l(this,"negate"),ee=ue?r.getPathInfo(N,k):null,ne=ue?ee.value:N[k],Q="";Y&&(Q+="deep "),ve&&(Q+="own "),ue&&(Q+="nested "),Q+="property ";var L;ve?L=Object.prototype.hasOwnProperty.call(N,k):ue?L=ee.exists:L=r.hasProperty(N,k),(!q||arguments.length===1)&&this.assert(L,"expected #{this} to have "+Q+r.inspect(k),"expected #{this} to not have "+Q+r.inspect(k)),arguments.length>1&&this.assert(L&&(Y?r.eql($,ne):$===ne),"expected #{this} to have "+Q+r.inspect(k)+" of #{exp}, but got #{act}","expected #{this} to not have "+Q+r.inspect(k)+" of #{act}",$,ne),l(this,"object",ne)}c.addMethod("property",C);function b(k,$,oe){l(this,"own",!0),C.apply(this,arguments)}c.addMethod("ownProperty",b),c.addMethod("haveOwnProperty",b);function M(k,$,oe){typeof $=="string"&&(oe=$,$=null),oe&&l(this,"message",oe);var ue=l(this,"object"),ve=Object.getOwnPropertyDescriptor(Object(ue),k);ve&&$?this.assert(r.eql($,ve),"expected the own property descriptor for "+r.inspect(k)+" on #{this} to match "+r.inspect($)+", got "+r.inspect(ve),"expected the own property descriptor for "+r.inspect(k)+" on #{this} to not match "+r.inspect($),$,ve,!0):this.assert(ve,"expected #{this} to have an own property descriptor for "+r.inspect(k),"expected #{this} to not have an own property descriptor for "+r.inspect(k)),l(this,"object",ve)}c.addMethod("ownPropertyDescriptor",M),c.addMethod("haveOwnPropertyDescriptor",M);function P(){l(this,"doLength",!0)}function U(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=r.type(oe).toLowerCase(),ve=l(this,"message"),B=l(this,"ssfi"),N="length",T;switch(ue){case"map":case"set":N="size",T=oe.size;break;default:new c(oe,ve,B,!0).to.have.property("length"),T=oe.length}this.assert(T==k,"expected #{this} to have a "+N+" of #{exp} but got #{act}","expected #{this} to not have a "+N+" of #{act}",k,T)}c.addChainableMethod("length",U,P),c.addChainableMethod("lengthOf",U,P);function O(k,$){$&&l(this,"message",$);var oe=l(this,"object");this.assert(k.exec(oe),"expected #{this} to match "+k,"expected #{this} not to match "+k)}c.addMethod("match",O),c.addMethod("matches",O),c.addMethod("string",function(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"message"),ve=l(this,"ssfi");new c(oe,ue,ve,!0).is.a("string"),this.assert(~oe.indexOf(k),"expected #{this} to contain "+r.inspect(k),"expected #{this} to not contain "+r.inspect(k))});function A(k){var $=l(this,"object"),oe=r.type($),ue=r.type(k),ve=l(this,"ssfi"),B=l(this,"deep"),N,T="",K,Y=!0,q=l(this,"message");q=q?q+": ":"";var ee=q+"when testing keys against an object or an array you must give a single Array|Object|String argument or multiple String arguments";if(oe==="Map"||oe==="Set")T=B?"deeply ":"",K=[],$.forEach(function(ie,fe){K.push(fe)}),ue!=="Array"&&(k=Array.prototype.slice.call(arguments));else{switch(K=r.getOwnEnumerableProperties($),ue){case"Array":if(arguments.length>1)throw new p(ee,void 0,ve);break;case"Object":if(arguments.length>1)throw new p(ee,void 0,ve);k=Object.keys(k);break;default:k=Array.prototype.slice.call(arguments)}k=k.map(function(ie){return typeof ie=="symbol"?ie:String(ie)})}if(!k.length)throw new p(q+"keys required",void 0,ve);var ne=k.length,Q=l(this,"any"),L=l(this,"all"),I=k;if(!Q&&!L&&(L=!0),Q&&(Y=I.some(function(ie){return K.some(function(fe){return B?r.eql(ie,fe):ie===fe})})),L&&(Y=I.every(function(ie){return K.some(function(fe){return B?r.eql(ie,fe):ie===fe})}),l(this,"contains")||(Y=Y&&k.length==K.length)),ne>1){k=k.map(function(ie){return r.inspect(ie)});var X=k.pop();L&&(N=k.join(", ")+", and "+X),Q&&(N=k.join(", ")+", or "+X)}else N=r.inspect(k[0]);N=(ne>1?"keys ":"key ")+N,N=(l(this,"contains")?"contain ":"have ")+N,this.assert(Y,"expected #{this} to "+T+N,"expected #{this} to not "+T+N,I.slice(0).sort(r.compareByInspect),K.sort(r.compareByInspect),!0)}c.addMethod("keys",A),c.addMethod("key",A);function R(k,$,oe){oe&&l(this,"message",oe);var ue=l(this,"object"),ve=l(this,"ssfi"),B=l(this,"message"),N=l(this,"negate")||!1;new c(ue,B,ve,!0).is.a("function"),(k instanceof RegExp||typeof k=="string")&&($=k,k=null);var T;try{ue()}catch(ie){T=ie}var K=k===void 0&&$===void 0,Y=!!(k&&$),q=!1,ee=!1;if(K||!K&&!N){var ne="an error";k instanceof Error?ne="#{exp}":k&&(ne=r.checkError.getConstructorName(k)),this.assert(T,"expected #{this} to throw "+ne,"expected #{this} to not throw an error but #{act} was thrown",k&&k.toString(),T instanceof Error?T.toString():typeof T=="string"?T:T&&r.checkError.getConstructorName(T))}if(k&&T){if(k instanceof Error){var Q=r.checkError.compatibleInstance(T,k);Q===N&&(Y&&N?q=!0:this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(T&&!N?" but #{act} was thrown":""),k.toString(),T.toString()))}var L=r.checkError.compatibleConstructor(T,k);L===N&&(Y&&N?q=!0:this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(T?" but #{act} was thrown":""),k instanceof Error?k.toString():k&&r.checkError.getConstructorName(k),T instanceof Error?T.toString():T&&r.checkError.getConstructorName(T)))}if(T&&$!==void 0&&$!==null){var I="including";$ instanceof RegExp&&(I="matching");var X=r.checkError.compatibleMessage(T,$);X===N&&(Y&&N?ee=!0:this.assert(N,"expected #{this} to throw error "+I+" #{exp} but got #{act}","expected #{this} to throw error not "+I+" #{exp}",$,r.checkError.getMessage(T)))}q&&ee&&this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(T?" but #{act} was thrown":""),k instanceof Error?k.toString():k&&r.checkError.getConstructorName(k),T instanceof Error?T.toString():T&&r.checkError.getConstructorName(T)),l(this,"object",T)}c.addMethod("throw",R),c.addMethod("throws",R),c.addMethod("Throw",R);function F(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"itself"),ve=typeof oe=="function"&&!ue?oe.prototype[k]:oe[k];this.assert(typeof ve=="function","expected #{this} to respond to "+r.inspect(k),"expected #{this} to not respond to "+r.inspect(k))}c.addMethod("respondTo",F),c.addMethod("respondsTo",F),c.addProperty("itself",function(){l(this,"itself",!0)});function z(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=k(oe);this.assert(ue,"expected #{this} to satisfy "+r.objDisplay(k),"expected #{this} to not satisfy"+r.objDisplay(k),!l(this,"negate"),ue)}c.addMethod("satisfy",z),c.addMethod("satisfies",z);function W(k,$,oe){oe&&l(this,"message",oe);var ue=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");if(new c(ue,ve,B,!0).is.a("number"),typeof k!="number"||typeof $!="number"){ve=ve?ve+": ":"";var N=$===void 0?", and a delta is required":"";throw new p(ve+"the arguments to closeTo or approximately must be numbers"+N,void 0,B)}this.assert(Math.abs(ue-k)<=$,"expected #{this} to be close to "+k+" +/- "+$,"expected #{this} not to be close to "+k+" +/- "+$)}c.addMethod("closeTo",W),c.addMethod("approximately",W);function re(k,$,oe,ue,ve){if(!ue){if(k.length!==$.length)return!1;$=$.slice()}return k.every(function(B,N){if(ve)return oe?oe(B,$[N]):B===$[N];if(!oe){var T=$.indexOf(B);return T===-1?!1:(ue||$.splice(T,1),!0)}return $.some(function(K,Y){return oe(B,K)?(ue||$.splice(Y,1),!0):!1})})}c.addMethod("members",function(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"message"),ve=l(this,"ssfi");new c(oe,ue,ve,!0).to.be.an("array"),new c(k,ue,ve,!0).to.be.an("array");var B=l(this,"contains"),N=l(this,"ordered"),T,K,Y;B?(T=N?"an ordered superset":"a superset",K="expected #{this} to be "+T+" of #{exp}",Y="expected #{this} to not be "+T+" of #{exp}"):(T=N?"ordered members":"members",K="expected #{this} to have the same "+T+" as #{exp}",Y="expected #{this} to not have the same "+T+" as #{exp}");var q=l(this,"deep")?r.eql:void 0;this.assert(re(k,oe,q,B,N),K,Y,k,oe,!0)});function ae(k,$){$&&l(this,"message",$);var oe=l(this,"object"),ue=l(this,"message"),ve=l(this,"ssfi"),B=l(this,"contains"),N=l(this,"deep");new c(k,ue,ve,!0).to.be.an("array"),B?this.assert(k.some(function(T){return oe.indexOf(T)>-1}),"expected #{this} to contain one of #{exp}","expected #{this} to not contain one of #{exp}",k,oe):N?this.assert(k.some(function(T){return r.eql(oe,T)}),"expected #{this} to deeply equal one of #{exp}","expected #{this} to deeply equal one of #{exp}",k,oe):this.assert(k.indexOf(oe)>-1,"expected #{this} to be one of #{exp}","expected #{this} to not be one of #{exp}",k,oe)}c.addMethod("oneOf",ae);function te(k,$,oe){oe&&l(this,"message",oe);var ue=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");new c(ue,ve,B,!0).is.a("function");var N;$?(new c(k,ve,B,!0).to.have.property($),N=k[$]):(new c(k,ve,B,!0).is.a("function"),N=k()),ue();var T=$==null?k():k[$],K=$==null?N:"."+$;l(this,"deltaMsgObj",K),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",T),l(this,"deltaBehavior","change"),l(this,"realDelta",T!==N),this.assert(N!==T,"expected "+K+" to change","expected "+K+" to not change")}c.addMethod("change",te),c.addMethod("changes",te);function le(k,$,oe){oe&&l(this,"message",oe);var ue=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");new c(ue,ve,B,!0).is.a("function");var N;$?(new c(k,ve,B,!0).to.have.property($),N=k[$]):(new c(k,ve,B,!0).is.a("function"),N=k()),new c(N,ve,B,!0).is.a("number"),ue();var T=$==null?k():k[$],K=$==null?N:"."+$;l(this,"deltaMsgObj",K),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",T),l(this,"deltaBehavior","increase"),l(this,"realDelta",T-N),this.assert(T-N>0,"expected "+K+" to increase","expected "+K+" to not increase")}c.addMethod("increase",le),c.addMethod("increases",le);function se(k,$,oe){oe&&l(this,"message",oe);var ue=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");new c(ue,ve,B,!0).is.a("function");var N;$?(new c(k,ve,B,!0).to.have.property($),N=k[$]):(new c(k,ve,B,!0).is.a("function"),N=k()),new c(N,ve,B,!0).is.a("number"),ue();var T=$==null?k():k[$],K=$==null?N:"."+$;l(this,"deltaMsgObj",K),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",T),l(this,"deltaBehavior","decrease"),l(this,"realDelta",N-T),this.assert(T-N<0,"expected "+K+" to decrease","expected "+K+" to not decrease")}c.addMethod("decrease",se),c.addMethod("decreases",se);function pe(k,$){$&&l(this,"message",$);var oe=l(this,"deltaMsgObj"),ue=l(this,"initialDeltaValue"),ve=l(this,"finalDeltaValue"),B=l(this,"deltaBehavior"),N=l(this,"realDelta"),T;B==="change"?T=Math.abs(ve-ue)===Math.abs(k):T=N===Math.abs(k),this.assert(T,"expected "+oe+" to "+B+" by "+k,"expected "+oe+" to not "+B+" by "+k)}c.addMethod("by",pe),c.addProperty("extensible",function(){var k=l(this,"object"),$=k===Object(k)&&Object.isExtensible(k);this.assert($,"expected #{this} to be extensible","expected #{this} to not be extensible")}),c.addProperty("sealed",function(){var k=l(this,"object"),$=k===Object(k)?Object.isSealed(k):!0;this.assert($,"expected #{this} to be sealed","expected #{this} to not be sealed")}),c.addProperty("frozen",function(){var k=l(this,"object"),$=k===Object(k)?Object.isFrozen(k):!0;this.assert($,"expected #{this} to be frozen","expected #{this} to not be frozen")}),c.addProperty("finite",function(k){var $=l(this,"object");this.assert(typeof $=="number"&&isFinite($),"expected #{this} to be a finite number","expected #{this} to not be a finite number")})}}),"../node_modules/chai/lib/chai/interface/assert.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(o,r){/*!
 * Chai dependencies.
 */var c=o.Assertion,p=r.flag;/*!
 * Module export.
 */var l=o.assert=function(f,h){var d=new c(null,null,o.assert,!0);d.assert(f,h,"[ negation message unavailable ]")};l.fail=function(f,h,d,v){throw arguments.length<2&&(d=f,f=void 0),d=d||"assert.fail()",new o.AssertionError(d,{actual:f,expected:h,operator:v},l.fail)},l.isOk=function(f,h){new c(f,h,l.isOk,!0).is.ok},l.isNotOk=function(f,h){new c(f,h,l.isNotOk,!0).is.not.ok},l.equal=function(f,h,d){var v=new c(f,d,l.equal,!0);v.assert(h==p(v,"object"),"expected #{this} to equal #{exp}","expected #{this} to not equal #{act}",h,f,!0)},l.notEqual=function(f,h,d){var v=new c(f,d,l.notEqual,!0);v.assert(h!=p(v,"object"),"expected #{this} to not equal #{exp}","expected #{this} to equal #{act}",h,f,!0)},l.strictEqual=function(f,h,d){new c(f,d,l.strictEqual,!0).to.equal(h)},l.notStrictEqual=function(f,h,d){new c(f,d,l.notStrictEqual,!0).to.not.equal(h)},l.deepEqual=l.deepStrictEqual=function(f,h,d){new c(f,d,l.deepEqual,!0).to.eql(h)},l.notDeepEqual=function(f,h,d){new c(f,d,l.notDeepEqual,!0).to.not.eql(h)},l.isAbove=function(f,h,d){new c(f,d,l.isAbove,!0).to.be.above(h)},l.isAtLeast=function(f,h,d){new c(f,d,l.isAtLeast,!0).to.be.least(h)},l.isBelow=function(f,h,d){new c(f,d,l.isBelow,!0).to.be.below(h)},l.isAtMost=function(f,h,d){new c(f,d,l.isAtMost,!0).to.be.most(h)},l.isTrue=function(f,h){new c(f,h,l.isTrue,!0).is.true},l.isNotTrue=function(f,h){new c(f,h,l.isNotTrue,!0).to.not.equal(!0)},l.isFalse=function(f,h){new c(f,h,l.isFalse,!0).is.false},l.isNotFalse=function(f,h){new c(f,h,l.isNotFalse,!0).to.not.equal(!1)},l.isNull=function(f,h){new c(f,h,l.isNull,!0).to.equal(null)},l.isNotNull=function(f,h){new c(f,h,l.isNotNull,!0).to.not.equal(null)},l.isNaN=function(f,h){new c(f,h,l.isNaN,!0).to.be.NaN},l.isNotNaN=function(f,h){new c(f,h,l.isNotNaN,!0).not.to.be.NaN},l.exists=function(f,h){new c(f,h,l.exists,!0).to.exist},l.notExists=function(f,h){new c(f,h,l.notExists,!0).to.not.exist},l.isUndefined=function(f,h){new c(f,h,l.isUndefined,!0).to.equal(void 0)},l.isDefined=function(f,h){new c(f,h,l.isDefined,!0).to.not.equal(void 0)},l.isFunction=function(f,h){new c(f,h,l.isFunction,!0).to.be.a("function")},l.isNotFunction=function(f,h){new c(f,h,l.isNotFunction,!0).to.not.be.a("function")},l.isObject=function(f,h){new c(f,h,l.isObject,!0).to.be.a("object")},l.isNotObject=function(f,h){new c(f,h,l.isNotObject,!0).to.not.be.a("object")},l.isArray=function(f,h){new c(f,h,l.isArray,!0).to.be.an("array")},l.isNotArray=function(f,h){new c(f,h,l.isNotArray,!0).to.not.be.an("array")},l.isString=function(f,h){new c(f,h,l.isString,!0).to.be.a("string")},l.isNotString=function(f,h){new c(f,h,l.isNotString,!0).to.not.be.a("string")},l.isNumber=function(f,h){new c(f,h,l.isNumber,!0).to.be.a("number")},l.isNotNumber=function(f,h){new c(f,h,l.isNotNumber,!0).to.not.be.a("number")},l.isFinite=function(f,h){new c(f,h,l.isFinite,!0).to.be.finite},l.isBoolean=function(f,h){new c(f,h,l.isBoolean,!0).to.be.a("boolean")},l.isNotBoolean=function(f,h){new c(f,h,l.isNotBoolean,!0).to.not.be.a("boolean")},l.typeOf=function(f,h,d){new c(f,d,l.typeOf,!0).to.be.a(h)},l.notTypeOf=function(f,h,d){new c(f,d,l.notTypeOf,!0).to.not.be.a(h)},l.instanceOf=function(f,h,d){new c(f,d,l.instanceOf,!0).to.be.instanceOf(h)},l.notInstanceOf=function(f,h,d){new c(f,d,l.notInstanceOf,!0).to.not.be.instanceOf(h)},l.include=function(f,h,d){new c(f,d,l.include,!0).include(h)},l.notInclude=function(f,h,d){new c(f,d,l.notInclude,!0).not.include(h)},l.deepInclude=function(f,h,d){new c(f,d,l.deepInclude,!0).deep.include(h)},l.notDeepInclude=function(f,h,d){new c(f,d,l.notDeepInclude,!0).not.deep.include(h)},l.nestedInclude=function(f,h,d){new c(f,d,l.nestedInclude,!0).nested.include(h)},l.notNestedInclude=function(f,h,d){new c(f,d,l.notNestedInclude,!0).not.nested.include(h)},l.deepNestedInclude=function(f,h,d){new c(f,d,l.deepNestedInclude,!0).deep.nested.include(h)},l.notDeepNestedInclude=function(f,h,d){new c(f,d,l.notDeepNestedInclude,!0).not.deep.nested.include(h)},l.ownInclude=function(f,h,d){new c(f,d,l.ownInclude,!0).own.include(h)},l.notOwnInclude=function(f,h,d){new c(f,d,l.notOwnInclude,!0).not.own.include(h)},l.deepOwnInclude=function(f,h,d){new c(f,d,l.deepOwnInclude,!0).deep.own.include(h)},l.notDeepOwnInclude=function(f,h,d){new c(f,d,l.notDeepOwnInclude,!0).not.deep.own.include(h)},l.match=function(f,h,d){new c(f,d,l.match,!0).to.match(h)},l.notMatch=function(f,h,d){new c(f,d,l.notMatch,!0).to.not.match(h)},l.property=function(f,h,d){new c(f,d,l.property,!0).to.have.property(h)},l.notProperty=function(f,h,d){new c(f,d,l.notProperty,!0).to.not.have.property(h)},l.propertyVal=function(f,h,d,v){new c(f,v,l.propertyVal,!0).to.have.property(h,d)},l.notPropertyVal=function(f,h,d,v){new c(f,v,l.notPropertyVal,!0).to.not.have.property(h,d)},l.deepPropertyVal=function(f,h,d,v){new c(f,v,l.deepPropertyVal,!0).to.have.deep.property(h,d)},l.notDeepPropertyVal=function(f,h,d,v){new c(f,v,l.notDeepPropertyVal,!0).to.not.have.deep.property(h,d)},l.ownProperty=function(f,h,d){new c(f,d,l.ownProperty,!0).to.have.own.property(h)},l.notOwnProperty=function(f,h,d){new c(f,d,l.notOwnProperty,!0).to.not.have.own.property(h)},l.ownPropertyVal=function(f,h,d,v){new c(f,v,l.ownPropertyVal,!0).to.have.own.property(h,d)},l.notOwnPropertyVal=function(f,h,d,v){new c(f,v,l.notOwnPropertyVal,!0).to.not.have.own.property(h,d)},l.deepOwnPropertyVal=function(f,h,d,v){new c(f,v,l.deepOwnPropertyVal,!0).to.have.deep.own.property(h,d)},l.notDeepOwnPropertyVal=function(f,h,d,v){new c(f,v,l.notDeepOwnPropertyVal,!0).to.not.have.deep.own.property(h,d)},l.nestedProperty=function(f,h,d){new c(f,d,l.nestedProperty,!0).to.have.nested.property(h)},l.notNestedProperty=function(f,h,d){new c(f,d,l.notNestedProperty,!0).to.not.have.nested.property(h)},l.nestedPropertyVal=function(f,h,d,v){new c(f,v,l.nestedPropertyVal,!0).to.have.nested.property(h,d)},l.notNestedPropertyVal=function(f,h,d,v){new c(f,v,l.notNestedPropertyVal,!0).to.not.have.nested.property(h,d)},l.deepNestedPropertyVal=function(f,h,d,v){new c(f,v,l.deepNestedPropertyVal,!0).to.have.deep.nested.property(h,d)},l.notDeepNestedPropertyVal=function(f,h,d,v){new c(f,v,l.notDeepNestedPropertyVal,!0).to.not.have.deep.nested.property(h,d)},l.lengthOf=function(f,h,d){new c(f,d,l.lengthOf,!0).to.have.lengthOf(h)},l.hasAnyKeys=function(f,h,d){new c(f,d,l.hasAnyKeys,!0).to.have.any.keys(h)},l.hasAllKeys=function(f,h,d){new c(f,d,l.hasAllKeys,!0).to.have.all.keys(h)},l.containsAllKeys=function(f,h,d){new c(f,d,l.containsAllKeys,!0).to.contain.all.keys(h)},l.doesNotHaveAnyKeys=function(f,h,d){new c(f,d,l.doesNotHaveAnyKeys,!0).to.not.have.any.keys(h)},l.doesNotHaveAllKeys=function(f,h,d){new c(f,d,l.doesNotHaveAllKeys,!0).to.not.have.all.keys(h)},l.hasAnyDeepKeys=function(f,h,d){new c(f,d,l.hasAnyDeepKeys,!0).to.have.any.deep.keys(h)},l.hasAllDeepKeys=function(f,h,d){new c(f,d,l.hasAllDeepKeys,!0).to.have.all.deep.keys(h)},l.containsAllDeepKeys=function(f,h,d){new c(f,d,l.containsAllDeepKeys,!0).to.contain.all.deep.keys(h)},l.doesNotHaveAnyDeepKeys=function(f,h,d){new c(f,d,l.doesNotHaveAnyDeepKeys,!0).to.not.have.any.deep.keys(h)},l.doesNotHaveAllDeepKeys=function(f,h,d){new c(f,d,l.doesNotHaveAllDeepKeys,!0).to.not.have.all.deep.keys(h)},l.throws=function(f,h,d,v){(typeof h=="string"||h instanceof RegExp)&&(d=h,h=null);var m=new c(f,v,l.throws,!0).to.throw(h,d);return p(m,"object")},l.doesNotThrow=function(f,h,d,v){(typeof h=="string"||h instanceof RegExp)&&(d=h,h=null),new c(f,v,l.doesNotThrow,!0).to.not.throw(h,d)},l.operator=function(f,h,d,v){var m;switch(h){case"==":m=f==d;break;case"===":m=f===d;break;case">":m=f>d;break;case">=":m=f>=d;break;case"<":m=f<d;break;case"<=":m=f<=d;break;case"!=":m=f!=d;break;case"!==":m=f!==d;break;default:throw v=v&&v+": ",new o.AssertionError(v+'Invalid operator "'+h+'"',void 0,l.operator)}var g=new c(m,v,l.operator,!0);g.assert(p(g,"object")===!0,"expected "+r.inspect(f)+" to be "+h+" "+r.inspect(d),"expected "+r.inspect(f)+" to not be "+h+" "+r.inspect(d))},l.closeTo=function(f,h,d,v){new c(f,v,l.closeTo,!0).to.be.closeTo(h,d)},l.approximately=function(f,h,d,v){new c(f,v,l.approximately,!0).to.be.approximately(h,d)},l.sameMembers=function(f,h,d){new c(f,d,l.sameMembers,!0).to.have.same.members(h)},l.notSameMembers=function(f,h,d){new c(f,d,l.notSameMembers,!0).to.not.have.same.members(h)},l.sameDeepMembers=function(f,h,d){new c(f,d,l.sameDeepMembers,!0).to.have.same.deep.members(h)},l.notSameDeepMembers=function(f,h,d){new c(f,d,l.notSameDeepMembers,!0).to.not.have.same.deep.members(h)},l.sameOrderedMembers=function(f,h,d){new c(f,d,l.sameOrderedMembers,!0).to.have.same.ordered.members(h)},l.notSameOrderedMembers=function(f,h,d){new c(f,d,l.notSameOrderedMembers,!0).to.not.have.same.ordered.members(h)},l.sameDeepOrderedMembers=function(f,h,d){new c(f,d,l.sameDeepOrderedMembers,!0).to.have.same.deep.ordered.members(h)},l.notSameDeepOrderedMembers=function(f,h,d){new c(f,d,l.notSameDeepOrderedMembers,!0).to.not.have.same.deep.ordered.members(h)},l.includeMembers=function(f,h,d){new c(f,d,l.includeMembers,!0).to.include.members(h)},l.notIncludeMembers=function(f,h,d){new c(f,d,l.notIncludeMembers,!0).to.not.include.members(h)},l.includeDeepMembers=function(f,h,d){new c(f,d,l.includeDeepMembers,!0).to.include.deep.members(h)},l.notIncludeDeepMembers=function(f,h,d){new c(f,d,l.notIncludeDeepMembers,!0).to.not.include.deep.members(h)},l.includeOrderedMembers=function(f,h,d){new c(f,d,l.includeOrderedMembers,!0).to.include.ordered.members(h)},l.notIncludeOrderedMembers=function(f,h,d){new c(f,d,l.notIncludeOrderedMembers,!0).to.not.include.ordered.members(h)},l.includeDeepOrderedMembers=function(f,h,d){new c(f,d,l.includeDeepOrderedMembers,!0).to.include.deep.ordered.members(h)},l.notIncludeDeepOrderedMembers=function(f,h,d){new c(f,d,l.notIncludeDeepOrderedMembers,!0).to.not.include.deep.ordered.members(h)},l.oneOf=function(f,h,d){new c(f,d,l.oneOf,!0).to.be.oneOf(h)},l.changes=function(f,h,d,v){arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.changes,!0).to.change(h,d)},l.changesBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.changesBy,!0).to.change(h,d).by(v)},l.doesNotChange=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.doesNotChange,!0).to.not.change(h,d)},l.changesButNotBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.changesButNotBy,!0).to.change(h,d).but.not.by(v)},l.increases=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.increases,!0).to.increase(h,d)},l.increasesBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.increasesBy,!0).to.increase(h,d).by(v)},l.doesNotIncrease=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.doesNotIncrease,!0).to.not.increase(h,d)},l.increasesButNotBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.increasesButNotBy,!0).to.increase(h,d).but.not.by(v)},l.decreases=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.decreases,!0).to.decrease(h,d)},l.decreasesBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.decreasesBy,!0).to.decrease(h,d).by(v)},l.doesNotDecrease=function(f,h,d,v){return arguments.length===3&&typeof h=="function"&&(v=d,d=null),new c(f,v,l.doesNotDecrease,!0).to.not.decrease(h,d)},l.doesNotDecreaseBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);return new c(f,m,l.doesNotDecreaseBy,!0).to.not.decrease(h,d).by(v)},l.decreasesButNotBy=function(f,h,d,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=d,m=g}else arguments.length===3&&(v=d,d=null);new c(f,m,l.decreasesButNotBy,!0).to.decrease(h,d).but.not.by(v)};/*!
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
 */u.exports=function(o,r){o.expect=function(c,p){return new o.Assertion(c,p)},o.expect.fail=function(c,p,l,f){throw arguments.length<2&&(l=c,c=void 0),l=l||"expect.fail()",new o.AssertionError(l,{actual:c,expected:p,operator:f},o.expect.fail)}}}),"../node_modules/chai/lib/chai/interface/should.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(o,r){var c=o.Assertion;function p(){function l(){return this instanceof String||this instanceof Number||this instanceof Boolean||typeof Symbol=="function"&&this instanceof Symbol||typeof BigInt=="function"&&this instanceof BigInt?new c(this.valueOf(),null,l):new c(this,null,l)}function f(d){Object.defineProperty(this,"should",{value:d,enumerable:!0,configurable:!0,writable:!0})}Object.defineProperty(Object.prototype,"should",{set:f,get:l,configurable:!0});var h={};return h.fail=function(d,v,m,g){throw arguments.length<2&&(m=d,d=void 0),m=m||"should.fail()",new o.AssertionError(m,{actual:d,expected:v,operator:g},h.fail)},h.equal=function(d,v,m){new c(d,m).to.equal(v)},h.Throw=function(d,v,m,g){new c(d,g).to.Throw(v,m)},h.exist=function(d,v){new c(d,v).to.exist},h.not={},h.not.equal=function(d,v,m){new c(d,m).to.not.equal(v)},h.not.Throw=function(d,v,m,g){new c(d,g).to.not.Throw(v,m)},h.not.exist=function(d,v){new c(d,v).to.not.exist},h.throw=h.Throw,h.not.throw=h.not.Throw,h}o.should=p,o.Should=p}}),"../node_modules/chai/lib/chai/utils/addChainableMethod.js":((u,o,r)=>{/*!
 * Chai - addChainingMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=r("../node_modules/chai/lib/chai.js"),l=r("../node_modules/chai/lib/chai/utils/flag.js"),f=r("../node_modules/chai/lib/chai/utils/proxify.js"),h=r("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Module variables
 */var d=typeof Object.setPrototypeOf=="function",v=function(){},m=Object.getOwnPropertyNames(v).filter(function(_){var x=Object.getOwnPropertyDescriptor(v,_);return typeof x!="object"?!0:!x.configurable}),g=Function.prototype.call,y=Function.prototype.apply;u.exports=function(x,w,S,E){typeof E!="function"&&(E=function(){});var D={method:S,chainingBehavior:E};x.__methods||(x.__methods={}),x.__methods[w]=D,Object.defineProperty(x,w,{get:function(){D.chainingBehavior.call(this);var b=function(){l(this,"lockSsfi")||l(this,"ssfi",b);var U=D.method.apply(this,arguments);if(U!==void 0)return U;var O=new p.Assertion;return h(this,O),O};if(c(b,w,!0),d){var M=Object.create(this);M.call=g,M.apply=y,Object.setPrototypeOf(b,M)}else{var P=Object.getOwnPropertyNames(x);P.forEach(function(U){if(m.indexOf(U)===-1){var O=Object.getOwnPropertyDescriptor(x,U);Object.defineProperty(b,U,O)}})}return h(this,b),f(b)},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/addLengthGuard.js":(u=>{var o=Object.getOwnPropertyDescriptor(function(){},"length");/*!
 * Chai - addLengthGuard utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(c,p,l){return o.configurable&&Object.defineProperty(c,"length",{get:function(){throw Error(l?"Invalid Chai property: "+p+'.length. Due to a compatibility issue, "length" cannot directly follow "'+p+'". Use "'+p+'.lengthOf" instead.':"Invalid Chai property: "+p+'.length. See docs for proper usage of "'+p+'".')}}),c}}),"../node_modules/chai/lib/chai/utils/addMethod.js":((u,o,r)=>{/*!
 * Chai - addMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=r("../node_modules/chai/lib/chai.js"),l=r("../node_modules/chai/lib/chai/utils/flag.js"),f=r("../node_modules/chai/lib/chai/utils/proxify.js"),h=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(v,m,g){var y=function(){l(this,"lockSsfi")||l(this,"ssfi",y);var _=g.apply(this,arguments);if(_!==void 0)return _;var x=new p.Assertion;return h(this,x),x};c(y,m,!1),v[m]=f(y,m)}}),"../node_modules/chai/lib/chai/utils/addProperty.js":((u,o,r)=>{/*!
 * Chai - addProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),f=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(d,v,m){m=m===void 0?function(){}:m,Object.defineProperty(d,v,{get:function g(){!l()&&!p(this,"lockSsfi")&&p(this,"ssfi",g);var y=m.call(this);if(y!==void 0)return y;var _=new c.Assertion;return f(this,_),_},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/compareByInspect.js":((u,o,r)=>{/*!
 * Chai - compareByInspect utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/inspect.js");u.exports=function(l,f){return c(l)<c(f)?-1:1}}),"../node_modules/chai/lib/chai/utils/expectTypes.js":((u,o,r)=>{/*!
 * Chai - expectTypes utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/assertion-error/index.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/type-detect/type-detect.js");u.exports=function(h,d){var v=p(h,"message"),m=p(h,"ssfi");v=v?v+": ":"",h=p(h,"object"),d=d.map(function(_){return _.toLowerCase()}),d.sort();var g=d.map(function(_,x){var w=~["a","e","i","o","u"].indexOf(_.charAt(0))?"an":"a",S=d.length>1&&x===d.length-1?"or ":"";return S+w+" "+_}).join(", "),y=l(h).toLowerCase();if(!d.some(function(_){return y===_}))throw new c(v+"object tested must be "+g+", but "+y+" given",void 0,m)}}),"../node_modules/chai/lib/chai/utils/flag.js":(u=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r,c,p){var l=r.__flags||(r.__flags=Object.create(null));if(arguments.length===3)l[c]=p;else return l[c]}}),"../node_modules/chai/lib/chai/utils/getActual.js":(u=>{/*!
 * Chai - getActual utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r,c){return c.length>4?c[4]:r._obj}}),"../node_modules/chai/lib/chai/utils/getMessage.js":((u,o,r)=>{/*!
 * Chai - message composition utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/flag.js"),p=r("../node_modules/chai/lib/chai/utils/getActual.js"),l=r("../node_modules/chai/lib/chai/utils/objDisplay.js");u.exports=function(h,d){var v=c(h,"negate"),m=c(h,"object"),g=d[3],y=p(h,d),_=v?d[2]:d[1],x=c(h,"message");return typeof _=="function"&&(_=_()),_=_||"",_=_.replace(/#\{this\}/g,function(){return l(m)}).replace(/#\{act\}/g,function(){return l(y)}).replace(/#\{exp\}/g,function(){return l(g)}),x?x+": "+_:_}}),"../node_modules/chai/lib/chai/utils/getOperator.js":((u,o,r)=>{var c=r("../node_modules/type-detect/type-detect.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js");function l(f){var h=c(f),d=["Array","Object","function"];return d.indexOf(h)!==-1}u.exports=function(h,d){var v=p(h,"operator"),m=p(h,"negate"),g=d[3],y=m?d[2]:d[1];if(v)return v;if(typeof y=="function"&&(y=y()),y=y||"",!!y&&!/\shave\s/.test(y)){var _=l(g);return/\snot\s/.test(y)?_?"notDeepStrictEqual":"notStrictEqual":_?"deepStrictEqual":"strictEqual"}}}),"../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js":((u,o,r)=>{/*!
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
 */u.exports=function(r){var c=Object.getOwnPropertyNames(r);function p(f){c.indexOf(f)===-1&&c.push(f)}for(var l=Object.getPrototypeOf(r);l!==null;)Object.getOwnPropertyNames(l).forEach(p),l=Object.getPrototypeOf(l);return c}}),"../node_modules/chai/lib/chai/utils/index.js":((u,o,r)=>{/*!
 * chai
 * Copyright(c) 2011 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Dependencies that are used for multiple exports are required here only once
 */var c=r("../node_modules/pathval/index.js");/*!
 * test utility
 */o.test=r("../node_modules/chai/lib/chai/utils/test.js");/*!
 * type utility
 */o.type=r("../node_modules/type-detect/type-detect.js");/*!
 * expectTypes utility
 */o.expectTypes=r("../node_modules/chai/lib/chai/utils/expectTypes.js");/*!
 * message utility
 */o.getMessage=r("../node_modules/chai/lib/chai/utils/getMessage.js");/*!
 * actual utility
 */o.getActual=r("../node_modules/chai/lib/chai/utils/getActual.js");/*!
 * Inspect util
 */o.inspect=r("../node_modules/chai/lib/chai/utils/inspect.js");/*!
 * Object Display util
 */o.objDisplay=r("../node_modules/chai/lib/chai/utils/objDisplay.js");/*!
 * Flag utility
 */o.flag=r("../node_modules/chai/lib/chai/utils/flag.js");/*!
 * Flag transferring utility
 */o.transferFlags=r("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Deep equal utility
 */o.eql=r("../node_modules/deep-eql/index.js");/*!
 * Deep path info
 */o.getPathInfo=c.getPathInfo;/*!
 * Check if a property exists
 */o.hasProperty=c.hasProperty;/*!
 * Function name
 */o.getName=r("../node_modules/get-func-name/index.js");/*!
 * add Property
 */o.addProperty=r("../node_modules/chai/lib/chai/utils/addProperty.js");/*!
 * add Method
 */o.addMethod=r("../node_modules/chai/lib/chai/utils/addMethod.js");/*!
 * overwrite Property
 */o.overwriteProperty=r("../node_modules/chai/lib/chai/utils/overwriteProperty.js");/*!
 * overwrite Method
 */o.overwriteMethod=r("../node_modules/chai/lib/chai/utils/overwriteMethod.js");/*!
 * Add a chainable method
 */o.addChainableMethod=r("../node_modules/chai/lib/chai/utils/addChainableMethod.js");/*!
 * Overwrite chainable method
 */o.overwriteChainableMethod=r("../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js");/*!
 * Compare by inspect method
 */o.compareByInspect=r("../node_modules/chai/lib/chai/utils/compareByInspect.js");/*!
 * Get own enumerable property symbols method
 */o.getOwnEnumerablePropertySymbols=r("../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js");/*!
 * Get own enumerable properties method
 */o.getOwnEnumerableProperties=r("../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js");/*!
 * Checks error against a given set of criteria
 */o.checkError=r("../node_modules/check-error/index.js");/*!
 * Proxify util
 */o.proxify=r("../node_modules/chai/lib/chai/utils/proxify.js");/*!
 * addLengthGuard util
 */o.addLengthGuard=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js");/*!
 * isProxyEnabled helper
 */o.isProxyEnabled=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * isNaN method
 */o.isNaN=r("../node_modules/chai/lib/chai/utils/isNaN.js");/*!
 * getOperator method
 */o.getOperator=r("../node_modules/chai/lib/chai/utils/getOperator.js")}),"../node_modules/chai/lib/chai/utils/inspect.js":((u,o,r)=>{r("../node_modules/get-func-name/index.js");var c=r("../node_modules/loupe/loupe.js"),p=r("../node_modules/chai/lib/chai/config.js");u.exports=l;function l(f,h,d,v){var m={colors:v,depth:typeof d>"u"?2:d,showHidden:h,truncate:p.truncateThreshold?p.truncateThreshold:1/0};return c.inspect(f,m)}}),"../node_modules/chai/lib/chai/utils/isNaN.js":(u=>{/*!
 * Chai - isNaN utility
 * Copyright(c) 2012-2015 Sakthipriyan Vairamani <thechargingvolcano@gmail.com>
 * MIT Licensed
 */function o(r){return r!==r}u.exports=Number.isNaN||o}),"../node_modules/chai/lib/chai/utils/isProxyEnabled.js":((u,o,r)=>{var c=r("../node_modules/chai/lib/chai/config.js");/*!
 * Chai - isProxyEnabled helper
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(){return c.useProxy&&typeof Proxy<"u"&&typeof Reflect<"u"}}),"../node_modules/chai/lib/chai/utils/objDisplay.js":((u,o,r)=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/inspect.js"),p=r("../node_modules/chai/lib/chai/config.js");u.exports=function(f){var h=c(f),d=Object.prototype.toString.call(f);if(p.truncateThreshold&&h.length>=p.truncateThreshold){if(d==="[object Function]")return!f.name||f.name===""?"[Function]":"[Function: "+f.name+"]";if(d==="[object Array]")return"[ Array("+f.length+") ]";if(d==="[object Object]"){var v=Object.keys(f),m=v.length>2?v.splice(0,2).join(", ")+", ...":v.join(", ");return"{ Object ("+m+") }"}else return h}else return h}}),"../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js":((u,o,r)=>{/*!
 * Chai - overwriteChainableMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai.js"),p=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(f,h,d,v){var m=f.__methods[h],g=m.chainingBehavior;m.chainingBehavior=function(){var x=v(g).call(this);if(x!==void 0)return x;var w=new c.Assertion;return p(this,w),w};var y=m.method;m.method=function(){var x=d(y).apply(this,arguments);if(x!==void 0)return x;var w=new c.Assertion;return p(this,w),w}}}),"../node_modules/chai/lib/chai/utils/overwriteMethod.js":((u,o,r)=>{/*!
 * Chai - overwriteMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),p=r("../node_modules/chai/lib/chai.js"),l=r("../node_modules/chai/lib/chai/utils/flag.js"),f=r("../node_modules/chai/lib/chai/utils/proxify.js"),h=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(v,m,g){var y=v[m],_=function(){throw new Error(m+" is not a function")};y&&typeof y=="function"&&(_=y);var x=function(){l(this,"lockSsfi")||l(this,"ssfi",x);var w=l(this,"lockSsfi");l(this,"lockSsfi",!0);var S=g(_).apply(this,arguments);if(l(this,"lockSsfi",w),S!==void 0)return S;var E=new p.Assertion;return h(this,E),E};c(x,m,!1),v[m]=f(x,m)}}),"../node_modules/chai/lib/chai/utils/overwriteProperty.js":((u,o,r)=>{/*!
 * Chai - overwriteProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/chai/lib/chai.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),f=r("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(d,v,m){var g=Object.getOwnPropertyDescriptor(d,v),y=function(){};g&&typeof g.get=="function"&&(y=g.get),Object.defineProperty(d,v,{get:function _(){!l()&&!p(this,"lockSsfi")&&p(this,"ssfi",_);var x=p(this,"lockSsfi");p(this,"lockSsfi",!0);var w=m(y).call(this);if(p(this,"lockSsfi",x),w!==void 0)return w;var S=new c.Assertion;return f(this,S),S},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/proxify.js":((u,o,r)=>{var c=r("../node_modules/chai/lib/chai/config.js"),p=r("../node_modules/chai/lib/chai/utils/flag.js"),l=r("../node_modules/chai/lib/chai/utils/getProperties.js"),f=r("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * Chai - proxify utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var h=["__flags","__methods","_obj","assert"];u.exports=function(m,g){return f()?new Proxy(m,{get:function y(_,x){if(typeof x=="string"&&c.proxyExcludedKeys.indexOf(x)===-1&&!Reflect.has(_,x)){if(g)throw Error("Invalid Chai property: "+g+"."+x+'. See docs for proper usage of "'+g+'".');var w=null,S=4;throw l(_).forEach(function(E){if(!Object.prototype.hasOwnProperty(E)&&h.indexOf(E)===-1){var D=d(x,E,S);D<S&&(w=E,S=D)}}),Error(w!==null?"Invalid Chai property: "+x+'. Did you mean "'+w+'"?':"Invalid Chai property: "+x)}return h.indexOf(x)===-1&&!p(_,"lockSsfi")&&p(_,"ssfi",y),Reflect.get(_,x)}}):m};function d(v,m,g){if(Math.abs(v.length-m.length)>=g)return g;for(var y=[],_=0;_<=v.length;_++)y[_]=Array(m.length+1).fill(0),y[_][0]=_;for(var x=0;x<m.length;x++)y[0][x]=x;for(var _=1;_<=v.length;_++)for(var w=v.charCodeAt(_-1),x=1;x<=m.length;x++){if(Math.abs(_-x)>=g){y[_][x]=g;continue}y[_][x]=Math.min(y[_-1][x]+1,y[_][x-1]+1,y[_-1][x-1]+(w===m.charCodeAt(x-1)?0:1))}return y[v.length][m.length]}}),"../node_modules/chai/lib/chai/utils/test.js":((u,o,r)=>{/*!
 * Chai - test utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=r("../node_modules/chai/lib/chai/utils/flag.js");u.exports=function(l,f){var h=c(l,"negate"),d=f[0];return h?!d:d}}),"../node_modules/chai/lib/chai/utils/transferFlags.js":(u=>{/*!
 * Chai - transferFlags utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(r,c,p){var l=r.__flags||(r.__flags=Object.create(null));c.__flags||(c.__flags=Object.create(null)),p=arguments.length===3?p:!0;for(var f in l)(p||f!=="object"&&f!=="ssfi"&&f!=="lockSsfi"&&f!="message")&&(c.__flags[f]=l[f])}}),"../node_modules/check-error/index.js":(u=>{function o(d,v){return v instanceof Error&&d===v}function r(d,v){return v instanceof Error?d.constructor===v.constructor||d instanceof v.constructor:v.prototype instanceof Error||v===Error?d.constructor===v||d instanceof v:!1}function c(d,v){var m=typeof d=="string"?d:d.message;return v instanceof RegExp?v.test(m):typeof v=="string"?m.indexOf(v)!==-1:!1}var p=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\(\/]+)/;function l(d){var v="";if(typeof d.name>"u"){var m=String(d).match(p);m&&(v=m[1])}else v=d.name;return v}function f(d){var v=d;return d instanceof Error?v=l(d.constructor):typeof d=="function"&&(v=l(d).trim()||l(new d)),v}function h(d){var v="";return d&&d.message?v=d.message:typeof d=="string"&&(v=d),v}u.exports={compatibleInstance:o,compatibleConstructor:r,compatibleMessage:c,getMessage:h,getConstructorName:f}}),"../node_modules/decode-uri-component/index.js":(u=>{var o="%[a-f0-9]{2}",r=new RegExp("("+o+")|([^%]+?)","gi"),c=new RegExp("("+o+")+","gi");function p(h,d){try{return[decodeURIComponent(h.join(""))]}catch{}if(h.length===1)return h;d=d||1;var v=h.slice(0,d),m=h.slice(d);return Array.prototype.concat.call([],p(v),p(m))}function l(h){try{return decodeURIComponent(h)}catch{for(var d=h.match(r)||[],v=1;v<d.length;v++)h=p(d,v).join(""),d=h.match(r)||[];return h}}function f(h){for(var d={"%FE%FF":"��","%FF%FE":"��"},v=c.exec(h);v;){try{d[v[0]]=decodeURIComponent(v[0])}catch{var m=l(v[0]);m!==v[0]&&(d[v[0]]=m)}v=c.exec(h)}d["%C2"]="�";for(var g=Object.keys(d),y=0;y<g.length;y++){var _=g[y];h=h.replace(new RegExp(_,"g"),d[_])}return h}u.exports=function(h){if(typeof h!="string")throw new TypeError("Expected `encodedURI` to be of type `string`, got `"+typeof h+"`");try{return h=h.replace(/\+/g," "),decodeURIComponent(h)}catch{return f(h)}}}),"../node_modules/deep-eql/index.js":((u,o,r)=>{/*!
 * deep-eql
 * Copyright(c) 2013 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=r("../node_modules/type-detect/type-detect.js");function p(){this._key="chai/deep-eql__"+Math.random()+Date.now()}p.prototype={get:function(R){return R[this._key]},set:function(R,F){Object.isExtensible(R)&&Object.defineProperty(R,this._key,{value:F,configurable:!0})}};var l=typeof WeakMap=="function"?WeakMap:p;/*!
 * Check to see if the MemoizeMap has recorded a result of the two operands
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @returns {Boolean|null} result
*/function f(A,R,F){if(!F||U(A)||U(R))return null;var z=F.get(A);if(z){var W=z.get(R);if(typeof W=="boolean")return W}return null}/*!
 * Set the result of the equality into the MemoizeMap
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @param {Boolean} result
*/function h(A,R,F,z){if(!(!F||U(A)||U(R))){var W=F.get(A);W?W.set(R,z):(W=new l,W.set(R,z),F.set(A,W))}}/*!
 * Primary Export
 */u.exports=d,u.exports.MemoizeMap=l;function d(A,R,F){if(F&&F.comparator)return m(A,R,F);var z=v(A,R);return z!==null?z:m(A,R,F)}function v(A,R){return A===R?A!==0||1/A===1/R:A!==A&&R!==R?!0:U(A)||U(R)?!1:null}/*!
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
*/function m(A,R,F){F=F||{},F.memoize=F.memoize===!1?!1:F.memoize||new l;var z=F&&F.comparator,W=f(A,R,F.memoize);if(W!==null)return W;var re=f(R,A,F.memoize);if(re!==null)return re;if(z){var ae=z(A,R);if(ae===!1||ae===!0)return h(A,R,F.memoize,ae),ae;var te=v(A,R);if(te!==null)return te}var le=c(A);if(le!==c(R))return h(A,R,F.memoize,!1),!1;h(A,R,F.memoize,!0);var se=g(A,R,le,F);return h(A,R,F.memoize,se),se}function g(A,R,F,z){switch(F){case"String":case"Number":case"Boolean":case"Date":return d(A.valueOf(),R.valueOf());case"Promise":case"Symbol":case"function":case"WeakMap":case"WeakSet":return A===R;case"Error":return M(A,R,["name","message","code"],z);case"Arguments":case"Int8Array":case"Uint8Array":case"Uint8ClampedArray":case"Int16Array":case"Uint16Array":case"Int32Array":case"Uint32Array":case"Float32Array":case"Float64Array":case"Array":return x(A,R,z);case"RegExp":return y(A,R);case"Generator":return w(A,R,z);case"DataView":return x(new Uint8Array(A.buffer),new Uint8Array(R.buffer),z);case"ArrayBuffer":return x(new Uint8Array(A),new Uint8Array(R),z);case"Set":return _(A,R,z);case"Map":return _(A,R,z);case"Temporal.PlainDate":case"Temporal.PlainTime":case"Temporal.PlainDateTime":case"Temporal.Instant":case"Temporal.ZonedDateTime":case"Temporal.PlainYearMonth":case"Temporal.PlainMonthDay":return A.equals(R);case"Temporal.Duration":return A.total("nanoseconds")===R.total("nanoseconds");case"Temporal.TimeZone":case"Temporal.Calendar":return A.toString()===R.toString();default:return P(A,R,z)}}/*!
 * Compare two Regular Expressions for equality.
 *
 * @param {RegExp} leftHandOperand
 * @param {RegExp} rightHandOperand
 * @return {Boolean} result
 */function y(A,R){return A.toString()===R.toString()}/*!
 * Compare two Sets/Maps for equality. Faster than other equality functions.
 *
 * @param {Set} leftHandOperand
 * @param {Set} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function _(A,R,F){if(A.size!==R.size)return!1;if(A.size===0)return!0;var z=[],W=[];return A.forEach(function(ae,te){z.push([ae,te])}),R.forEach(function(ae,te){W.push([ae,te])}),x(z.sort(),W.sort(),F)}/*!
 * Simple equality for flat iterable objects such as Arrays, TypedArrays or Node.js buffers.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function x(A,R,F){var z=A.length;if(z!==R.length)return!1;if(z===0)return!0;for(var W=-1;++W<z;)if(d(A[W],R[W],F)===!1)return!1;return!0}/*!
 * Simple equality for generator objects such as those returned by generator functions.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function w(A,R,F){return x(D(A),D(R),F)}/*!
 * Determine if the given object has an @@iterator function.
 *
 * @param {Object} target
 * @return {Boolean} `true` if the object has an @@iterator function.
 */function S(A){return typeof Symbol<"u"&&typeof A=="object"&&typeof Symbol.iterator<"u"&&typeof A[Symbol.iterator]=="function"}/*!
 * Gets all iterator entries from the given Object. If the Object has no @@iterator function, returns an empty array.
 * This will consume the iterator - which could have side effects depending on the @@iterator implementation.
 *
 * @param {Object} target
 * @returns {Array} an array of entries from the @@iterator function
 */function E(A){if(S(A))try{return D(A[Symbol.iterator]())}catch{return[]}return[]}/*!
 * Gets all entries from a Generator. This will consume the generator - which could have side effects.
 *
 * @param {Generator} target
 * @returns {Array} an array of entries from the Generator.
 */function D(A){for(var R=A.next(),F=[R.value];R.done===!1;)R=A.next(),F.push(R.value);return F}/*!
 * Gets all own and inherited enumerable keys from a target.
 *
 * @param {Object} target
 * @returns {Array} an array of own and inherited enumerable keys from the target.
 */function C(A){var R=[];for(var F in A)R.push(F);return R}function b(A){for(var R=[],F=Object.getOwnPropertySymbols(A),z=0;z<F.length;z+=1){var W=F[z];Object.getOwnPropertyDescriptor(A,W).enumerable&&R.push(W)}return R}/*!
 * Determines if two objects have matching values, given a set of keys. Defers to deepEqual for the equality check of
 * each key. If any value of the given key is not equal, the function will return false (early).
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Array} keys An array of keys to compare the values of leftHandOperand and rightHandOperand against
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function M(A,R,F,z){var W=F.length;if(W===0)return!0;for(var re=0;re<W;re+=1)if(d(A[F[re]],R[F[re]],z)===!1)return!1;return!0}/*!
 * Recursively check the equality of two Objects. Once basic sameness has been established it will defer to `deepEqual`
 * for each enumerable key in the object.
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function P(A,R,F){var z=C(A),W=C(R),re=b(A),ae=b(R);if(z=z.concat(re),W=W.concat(ae),z.length&&z.length===W.length)return x(O(z).sort(),O(W).sort())===!1?!1:M(A,R,z,F);var te=E(A),le=E(R);return te.length&&te.length===le.length?(te.sort(),le.sort(),x(te,le,F)):z.length===0&&te.length===0&&W.length===0&&le.length===0}/*!
 * Returns true if the argument is a primitive.
 *
 * This intentionally returns true for all objects that can be compared by reference,
 * including functions and symbols.
 *
 * @param {Mixed} value
 * @return {Boolean} result
 */function U(A){return A===null||typeof A!="object"}function O(A){return A.map(function(F){return typeof F=="symbol"?F.toString():F})}}),"../node_modules/dijkstrajs/dijkstra.js":(u=>{var o={single_source_shortest_paths:function(r,c,p){var l={},f={};f[c]=0;var h=o.PriorityQueue.make();h.push(c,0);for(var d,v,m,g,y,_,x,w,S;!h.empty();){d=h.pop(),v=d.value,g=d.cost,y=r[v]||{};for(m in y)y.hasOwnProperty(m)&&(_=y[m],x=g+_,w=f[m],S=typeof f[m]>"u",(S||w>x)&&(f[m]=x,h.push(m,x),l[m]=v))}if(typeof p<"u"&&typeof f[p]>"u"){var E=["Could not find a path from ",c," to ",p,"."].join("");throw new Error(E)}return l},extract_shortest_path_from_predecessor_list:function(r,c){for(var p=[],l=c;l;)p.push(l),r[l],l=r[l];return p.reverse(),p},find_path:function(r,c,p){var l=o.single_source_shortest_paths(r,c,p);return o.extract_shortest_path_from_predecessor_list(l,p)},PriorityQueue:{make:function(r){var c=o.PriorityQueue,p={},l;r=r||{};for(l in c)c.hasOwnProperty(l)&&(p[l]=c[l]);return p.queue=[],p.sorter=r.sorter||c.default_sorter,p},default_sorter:function(r,c){return r.cost-c.cost},push:function(r,c){var p={value:r,cost:c};this.queue.push(p),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};u.exports=o}),"../node_modules/encode-utf8/index.js":(u=>{u.exports=function(r){for(var c=[],p=r.length,l=0;l<p;l++){var f=r.charCodeAt(l);if(f>=55296&&f<=56319&&p>l+1){var h=r.charCodeAt(l+1);h>=56320&&h<=57343&&(f=(f-55296)*1024+h-56320+65536,l+=1)}if(f<128){c.push(f);continue}if(f<2048){c.push(f>>6|192),c.push(f&63|128);continue}if(f<55296||f>=57344&&f<65536){c.push(f>>12|224),c.push(f>>6&63|128),c.push(f&63|128);continue}if(f>=65536&&f<=1114111){c.push(f>>18|240),c.push(f>>12&63|128),c.push(f>>6&63|128),c.push(f&63|128);continue}c.push(239,191,189)}return new Uint8Array(c).buffer}}),"../node_modules/eventemitter3/index.js":(u=>{var o=Object.prototype.hasOwnProperty,r="~";function c(){}Object.create&&(c.prototype=Object.create(null),new c().__proto__||(r=!1));function p(d,v,m){this.fn=d,this.context=v,this.once=m||!1}function l(d,v,m,g,y){if(typeof m!="function")throw new TypeError("The listener must be a function");var _=new p(m,g||d,y),x=r?r+v:v;return d._events[x]?d._events[x].fn?d._events[x]=[d._events[x],_]:d._events[x].push(_):(d._events[x]=_,d._eventsCount++),d}function f(d,v){--d._eventsCount===0?d._events=new c:delete d._events[v]}function h(){this._events=new c,this._eventsCount=0}h.prototype.eventNames=function(){var v=[],m,g;if(this._eventsCount===0)return v;for(g in m=this._events)o.call(m,g)&&v.push(r?g.slice(1):g);return Object.getOwnPropertySymbols?v.concat(Object.getOwnPropertySymbols(m)):v},h.prototype.listeners=function(v){var m=r?r+v:v,g=this._events[m];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,_=g.length,x=new Array(_);y<_;y++)x[y]=g[y].fn;return x},h.prototype.listenerCount=function(v){var m=r?r+v:v,g=this._events[m];return g?g.fn?1:g.length:0},h.prototype.emit=function(v,m,g,y,_,x){var w=r?r+v:v;if(!this._events[w])return!1;var S=this._events[w],E=arguments.length,D,C;if(S.fn){switch(S.once&&this.removeListener(v,S.fn,void 0,!0),E){case 1:return S.fn.call(S.context),!0;case 2:return S.fn.call(S.context,m),!0;case 3:return S.fn.call(S.context,m,g),!0;case 4:return S.fn.call(S.context,m,g,y),!0;case 5:return S.fn.call(S.context,m,g,y,_),!0;case 6:return S.fn.call(S.context,m,g,y,_,x),!0}for(C=1,D=new Array(E-1);C<E;C++)D[C-1]=arguments[C];S.fn.apply(S.context,D)}else{var b=S.length,M;for(C=0;C<b;C++)switch(S[C].once&&this.removeListener(v,S[C].fn,void 0,!0),E){case 1:S[C].fn.call(S[C].context);break;case 2:S[C].fn.call(S[C].context,m);break;case 3:S[C].fn.call(S[C].context,m,g);break;case 4:S[C].fn.call(S[C].context,m,g,y);break;default:if(!D)for(M=1,D=new Array(E-1);M<E;M++)D[M-1]=arguments[M];S[C].fn.apply(S[C].context,D)}}return!0},h.prototype.on=function(v,m,g){return l(this,v,m,g,!1)},h.prototype.once=function(v,m,g){return l(this,v,m,g,!0)},h.prototype.removeListener=function(v,m,g,y){var _=r?r+v:v;if(!this._events[_])return this;if(!m)return f(this,_),this;var x=this._events[_];if(x.fn)x.fn===m&&(!y||x.once)&&(!g||x.context===g)&&f(this,_);else{for(var w=0,S=[],E=x.length;w<E;w++)(x[w].fn!==m||y&&!x[w].once||g&&x[w].context!==g)&&S.push(x[w]);S.length?this._events[_]=S.length===1?S[0]:S:f(this,_)}return this},h.prototype.removeAllListeners=function(v){var m;return v?(m=r?r+v:v,this._events[m]&&f(this,m)):(this._events=new c,this._eventsCount=0),this},h.prototype.off=h.prototype.removeListener,h.prototype.addListener=h.prototype.on,h.prefixed=r,h.EventEmitter=h,u.exports=h}),"../node_modules/filter-obj/index.js":(u=>{u.exports=function(o,r){for(var c={},p=Object.keys(o),l=Array.isArray(r),f=0;f<p.length;f++){var h=p[f],d=o[h];(l?r.indexOf(h)!==-1:r(h,d,o))&&(c[h]=d)}return c}}),"../node_modules/get-func-name/index.js":(u=>{var o=Function.prototype.toString,r=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function c(p){if(typeof p!="function")return null;var l="";if(typeof Function.prototype.name>"u"&&typeof p.name>"u"){var f=o.call(p).match(r);f&&(l=f[1])}else l=p.name;return l}u.exports=c}),"../node_modules/isarray/index.js":(u=>{var o={}.toString;u.exports=Array.isArray||function(r){return o.call(r)=="[object Array]"}}),"../node_modules/loglevel/lib/loglevel.js":(function(u,o,r){var c,p;(function(l,f){c=f,p=typeof c=="function"?c.call(o,r,o,u):c,p!==void 0&&(u.exports=p)})(this,function(){var l=function(){},f="undefined",h=typeof window!==f&&typeof window.navigator!==f&&/Trident\/|MSIE /.test(window.navigator.userAgent),d=["trace","debug","info","warn","error"];function v(C,b){var M=C[b];if(typeof M.bind=="function")return M.bind(C);try{return Function.prototype.bind.call(M,C)}catch{return function(){return Function.prototype.apply.apply(M,[C,arguments])}}}function m(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function g(C){return C==="debug"&&(C="log"),typeof console===f?!1:C==="trace"&&h?m:console[C]!==void 0?v(console,C):console.log!==void 0?v(console,"log"):l}function y(C,b){for(var M=0;M<d.length;M++){var P=d[M];this[P]=M<C?l:this.methodFactory(P,C,b)}this.log=this.debug}function _(C,b,M){return function(){typeof console!==f&&(y.call(this,b,M),this[C].apply(this,arguments))}}function x(C,b,M){return g(C)||_.apply(this,arguments)}function w(C,b,M){var P=this,U;b=b??"WARN";var O="loglevel";typeof C=="string"?O+=":"+C:typeof C=="symbol"&&(O=void 0);function A(W){var re=(d[W]||"silent").toUpperCase();if(!(typeof window===f||!O)){try{window.localStorage[O]=re;return}catch{}try{window.document.cookie=encodeURIComponent(O)+"="+re+";"}catch{}}}function R(){var W;if(!(typeof window===f||!O)){try{W=window.localStorage[O]}catch{}if(typeof W===f)try{var re=window.document.cookie,ae=re.indexOf(encodeURIComponent(O)+"=");ae!==-1&&(W=/^([^;]+)/.exec(re.slice(ae))[1])}catch{}return P.levels[W]===void 0&&(W=void 0),W}}function F(){if(!(typeof window===f||!O)){try{window.localStorage.removeItem(O);return}catch{}try{window.document.cookie=encodeURIComponent(O)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}P.name=C,P.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},P.methodFactory=M||x,P.getLevel=function(){return U},P.setLevel=function(W,re){if(typeof W=="string"&&P.levels[W.toUpperCase()]!==void 0&&(W=P.levels[W.toUpperCase()]),typeof W=="number"&&W>=0&&W<=P.levels.SILENT){if(U=W,re!==!1&&A(W),y.call(P,W,C),typeof console===f&&W<P.levels.SILENT)return"No console available for logging"}else throw"log.setLevel() called with invalid level: "+W},P.setDefaultLevel=function(W){b=W,R()||P.setLevel(W,!1)},P.resetLevel=function(){P.setLevel(b,!1),F()},P.enableAll=function(W){P.setLevel(P.levels.TRACE,W)},P.disableAll=function(W){P.setLevel(P.levels.SILENT,W)};var z=R();z==null&&(z=b),P.setLevel(z,!1)}var S=new w,E={};S.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var M=E[b];return M||(M=E[b]=new w(b,S.getLevel(),S.methodFactory)),M};var D=typeof window!==f?window.log:void 0;return S.noConflict=function(){return typeof window!==f&&window.log===S&&(window.log=D),S},S.getLoggers=function(){return E},S.default=S,S})}),"../node_modules/loupe/loupe.js":(function(u,o,r){(function(c,p){p(o)})(this,(function(c){function p(G){"@babel/helpers - typeof";return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?p=function(Z){return typeof Z}:p=function(Z){return Z&&typeof Symbol=="function"&&Z.constructor===Symbol&&Z!==Symbol.prototype?"symbol":typeof Z},p(G)}function l(G,Z){return f(G)||h(G,Z)||d(G,Z)||m()}function f(G){if(Array.isArray(G))return G}function h(G,Z){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(G)))){var be=[],Me=!0,j=!1,ge=void 0;try{for(var Te=G[Symbol.iterator](),De;!(Me=(De=Te.next()).done)&&(be.push(De.value),!(Z&&be.length===Z));Me=!0);}catch(He){j=!0,ge=He}finally{try{!Me&&Te.return!=null&&Te.return()}finally{if(j)throw ge}}return be}}function d(G,Z){if(G){if(typeof G=="string")return v(G,Z);var be=Object.prototype.toString.call(G).slice(8,-1);if(be==="Object"&&G.constructor&&(be=G.constructor.name),be==="Map"||be==="Set")return Array.from(G);if(be==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(be))return v(G,Z)}}function v(G,Z){(Z==null||Z>G.length)&&(Z=G.length);for(var be=0,Me=new Array(Z);be<Z;be++)Me[be]=G[be];return Me}function m(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var g={bold:["1","22"],dim:["2","22"],italic:["3","23"],underline:["4","24"],inverse:["7","27"],hidden:["8","28"],strike:["9","29"],black:["30","39"],red:["31","39"],green:["32","39"],yellow:["33","39"],blue:["34","39"],magenta:["35","39"],cyan:["36","39"],white:["37","39"],brightblack:["30;1","39"],brightred:["31;1","39"],brightgreen:["32;1","39"],brightyellow:["33;1","39"],brightblue:["34;1","39"],brightmagenta:["35;1","39"],brightcyan:["36;1","39"],brightwhite:["37;1","39"],grey:["90","39"]},y={special:"cyan",number:"yellow",bigint:"yellow",boolean:"yellow",undefined:"grey",null:"bold",string:"green",symbol:"green",date:"magenta",regexp:"red"},_="…";function x(G,Z){var be=g[y[Z]]||g[Z];return be?"\x1B[".concat(be[0],"m").concat(String(G),"\x1B[").concat(be[1],"m"):String(G)}function w(){var G=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},Z=G.showHidden,be=Z===void 0?!1:Z,Me=G.depth,j=Me===void 0?2:Me,ge=G.colors,Te=ge===void 0?!1:ge,De=G.customInspect,He=De===void 0?!0:De,Fe=G.showProxy,at=Fe===void 0?!1:Fe,qe=G.maxArrayLength,st=qe===void 0?1/0:qe,Tt=G.breakLength,Mt=Tt===void 0?1/0:Tt,dt=G.seen,wt=dt===void 0?[]:dt,Si=G.truncate,br=Si===void 0?1/0:Si,wi=G.stylize,Qa=wi===void 0?String:wi,V={showHidden:!!be,depth:Number(j),colors:!!Te,customInspect:!!He,showProxy:!!at,maxArrayLength:Number(st),breakLength:Number(Mt),truncate:Number(br),seen:wt,stylize:Qa};return V.colors&&(V.stylize=x),V}function S(G,Z){var be=arguments.length>2&&arguments[2]!==void 0?arguments[2]:_;G=String(G);var Me=be.length,j=G.length;return Me>Z&&j>Me?be:j>Z&&j>Me?"".concat(G.slice(0,Z-Me)).concat(be):G}function E(G,Z,be){var Me=arguments.length>3&&arguments[3]!==void 0?arguments[3]:", ";be=be||Z.inspect;var j=G.length;if(j===0)return"";for(var ge=Z.truncate,Te="",De="",He="",Fe=0;Fe<j;Fe+=1){var at=Fe+1===G.length,qe=Fe+2===G.length;He="".concat(_,"(").concat(G.length-Fe,")");var st=G[Fe];Z.truncate=ge-Te.length-(at?0:Me.length);var Tt=De||be(st,Z)+(at?"":Me),Mt=Te.length+Tt.length,dt=Mt+He.length;if(at&&Mt>ge&&Te.length+He.length<=ge||!at&&!qe&&dt>ge||(De=at?"":be(G[Fe+1],Z)+(qe?"":Me),!at&&qe&&dt>ge&&Mt+De.length>ge))break;if(Te+=Tt,!at&&!qe&&Mt+De.length>=ge){He="".concat(_,"(").concat(G.length-Fe-1,")");break}He=""}return"".concat(Te).concat(He)}function D(G){return G.match(/^[a-zA-Z_][a-zA-Z_0-9]*$/)?G:JSON.stringify(G).replace(/'/g,"\\'").replace(/\\"/g,'"').replace(/(^"|"$)/g,"'")}function C(G,Z){var be=l(G,2),Me=be[0],j=be[1];return Z.truncate-=2,typeof Me=="string"?Me=D(Me):typeof Me!="number"&&(Me="[".concat(Z.inspect(Me,Z),"]")),Z.truncate-=Me.length,j=Z.inspect(j,Z),"".concat(Me,": ").concat(j)}function b(G,Z){var be=Object.keys(G).slice(G.length);if(!G.length&&!be.length)return"[]";Z.truncate-=4;var Me=E(G,Z);Z.truncate-=Me.length;var j="";return be.length&&(j=E(be.map(function(ge){return[ge,G[ge]]}),Z,C)),"[ ".concat(Me).concat(j?", ".concat(j):""," ]")}var M=Function.prototype.toString,P=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function U(G){if(typeof G!="function")return null;var Z="";if(typeof Function.prototype.name>"u"&&typeof G.name>"u"){var be=M.call(G).match(P);be&&(Z=be[1])}else Z=G.name;return Z}var O=U,A=function(Z){return typeof Buffer=="function"&&Z instanceof Buffer?"Buffer":Z[Symbol.toStringTag]?Z[Symbol.toStringTag]:O(Z.constructor)};function R(G,Z){var be=A(G);Z.truncate-=be.length+4;var Me=Object.keys(G).slice(G.length);if(!G.length&&!Me.length)return"".concat(be,"[]");for(var j="",ge=0;ge<G.length;ge++){var Te="".concat(Z.stylize(S(G[ge],Z.truncate),"number")).concat(ge===G.length-1?"":", ");if(Z.truncate-=Te.length,G[ge]!==G.length&&Z.truncate<=3){j+="".concat(_,"(").concat(G.length-G[ge]+1,")");break}j+=Te}var De="";return Me.length&&(De=E(Me.map(function(He){return[He,G[He]]}),Z,C)),"".concat(be,"[ ").concat(j).concat(De?", ".concat(De):""," ]")}function F(G,Z){var be=G.toJSON();if(be===null)return"Invalid Date";var Me=be.split("T"),j=Me[0];return Z.stylize("".concat(j,"T").concat(S(Me[1],Z.truncate-j.length-1)),"date")}function z(G,Z){var be=O(G);return be?Z.stylize("[Function ".concat(S(be,Z.truncate-11),"]"),"special"):Z.stylize("[Function]","special")}function W(G,Z){var be=l(G,2),Me=be[0],j=be[1];return Z.truncate-=4,Me=Z.inspect(Me,Z),Z.truncate-=Me.length,j=Z.inspect(j,Z),"".concat(Me," => ").concat(j)}function re(G){var Z=[];return G.forEach(function(be,Me){Z.push([Me,be])}),Z}function ae(G,Z){var be=G.size-1;return be<=0?"Map{}":(Z.truncate-=7,"Map{ ".concat(E(re(G),Z,W)," }"))}var te=Number.isNaN||function(G){return G!==G};function le(G,Z){return te(G)?Z.stylize("NaN","number"):G===1/0?Z.stylize("Infinity","number"):G===-1/0?Z.stylize("-Infinity","number"):G===0?Z.stylize(1/G===1/0?"+0":"-0","number"):Z.stylize(S(G,Z.truncate),"number")}function se(G,Z){var be=S(G.toString(),Z.truncate-1);return be!==_&&(be+="n"),Z.stylize(be,"bigint")}function pe(G,Z){var be=G.toString().split("/")[2],Me=Z.truncate-(2+be.length),j=G.source;return Z.stylize("/".concat(S(j,Me),"/").concat(be),"regexp")}function k(G){var Z=[];return G.forEach(function(be){Z.push(be)}),Z}function $(G,Z){return G.size===0?"Set{}":(Z.truncate-=7,"Set{ ".concat(E(k(G),Z)," }"))}var oe=new RegExp("['\\u0000-\\u001f\\u007f-\\u009f\\u00ad\\u0600-\\u0604\\u070f\\u17b4\\u17b5\\u200c-\\u200f\\u2028-\\u202f\\u2060-\\u206f\\ufeff\\ufff0-\\uffff]","g"),ue={"\b":"\\b","	":"\\t","\n":"\\n","\f":"\\f","\r":"\\r","'":"\\'","\\":"\\\\"},ve=16;function B(G){return ue[G]||"\\u".concat("0000".concat(G.charCodeAt(0).toString(ve)).slice(-4))}function N(G,Z){return oe.test(G)&&(G=G.replace(oe,B)),Z.stylize("'".concat(S(G,Z.truncate-2),"'"),"string")}function T(G){return"description"in Symbol.prototype?G.description?"Symbol(".concat(G.description,")"):"Symbol()":G.toString()}var K=function(){return"Promise{…}"};try{var Y=process.binding("util"),q=Y.getPromiseDetails,ee=Y.kPending,ne=Y.kRejected;Array.isArray(q(Promise.resolve()))&&(K=function(Z,be){var Me=q(Z),j=l(Me,2),ge=j[0],Te=j[1];return ge===ee?"Promise{<pending>}":"Promise".concat(ge===ne?"!":"","{").concat(be.inspect(Te,be),"}")})}catch{}var Q=K;function L(G,Z){var be=Object.getOwnPropertyNames(G),Me=Object.getOwnPropertySymbols?Object.getOwnPropertySymbols(G):[];if(be.length===0&&Me.length===0)return"{}";if(Z.truncate-=4,Z.seen=Z.seen||[],Z.seen.indexOf(G)>=0)return"[Circular]";Z.seen.push(G);var j=E(be.map(function(De){return[De,G[De]]}),Z,C),ge=E(Me.map(function(De){return[De,G[De]]}),Z,C);Z.seen.pop();var Te="";return j&&ge&&(Te=", "),"{ ".concat(j).concat(Te).concat(ge," }")}var I=typeof Symbol<"u"&&Symbol.toStringTag?Symbol.toStringTag:!1;function X(G,Z){var be="";return I&&I in G&&(be=G[I]),be=be||O(G.constructor),(!be||be==="_class")&&(be="<Anonymous Class>"),Z.truncate-=be.length,"".concat(be).concat(L(G,Z))}function ie(G,Z){return G.length===0?"Arguments[]":(Z.truncate-=13,"Arguments[ ".concat(E(G,Z)," ]"))}var fe=["stack","line","column","name","message","fileName","lineNumber","columnNumber","number","description"];function me(G,Z){var be=Object.getOwnPropertyNames(G).filter(function(Te){return fe.indexOf(Te)===-1}),Me=G.name;Z.truncate-=Me.length;var j="";typeof G.message=="string"?j=S(G.message,Z.truncate):be.unshift("message"),j=j?": ".concat(j):"",Z.truncate-=j.length+5;var ge=E(be.map(function(Te){return[Te,G[Te]]}),Z,C);return"".concat(Me).concat(j).concat(ge?" { ".concat(ge," }"):"")}function Ie(G,Z){var be=l(G,2),Me=be[0],j=be[1];return Z.truncate-=3,j?"".concat(Z.stylize(Me,"yellow"),"=").concat(Z.stylize('"'.concat(j,'"'),"string")):"".concat(Z.stylize(Me,"yellow"))}function we(G,Z){return E(G,Z,Se,`
`)}function Se(G,Z){var be=G.getAttributeNames(),Me=G.tagName.toLowerCase(),j=Z.stylize("<".concat(Me),"special"),ge=Z.stylize(">","special"),Te=Z.stylize("</".concat(Me,">"),"special");Z.truncate-=Me.length*2+5;var De="";be.length>0&&(De+=" ",De+=E(be.map(function(at){return[at,G.getAttribute(at)]}),Z,Ie," ")),Z.truncate-=De.length;var He=Z.truncate,Fe=we(G.children,Z);return Fe&&Fe.length>He&&(Fe="".concat(_,"(").concat(G.children.length,")")),"".concat(j).concat(De).concat(ge).concat(Fe).concat(Te)}var Oe=typeof Symbol=="function"&&typeof Symbol.for=="function",Ee=Oe?Symbol.for("chai/inspect"):"@@chai/inspect",Re=!1;try{var Ge=r("?9a07");Re=Ge.inspect?Ge.inspect.custom:!1}catch{Re=!1}function We(){this.key="chai/loupe__"+Math.random()+Date.now()}We.prototype={get:function(Z){return Z[this.key]},has:function(Z){return this.key in Z},set:function(Z,be){Object.isExtensible(Z)&&Object.defineProperty(Z,this.key,{value:be,configurable:!0})}};var Le=new(typeof WeakMap=="function"?WeakMap:We),Ye={},Xe={undefined:function(Z,be){return be.stylize("undefined","undefined")},null:function(Z,be){return be.stylize(null,"null")},boolean:function(Z,be){return be.stylize(Z,"boolean")},Boolean:function(Z,be){return be.stylize(Z,"boolean")},number:le,Number:le,bigint:se,BigInt:se,string:N,String:N,function:z,Function:z,symbol:T,Symbol:T,Array:b,Date:F,Map:ae,Set:$,RegExp:pe,Promise:Q,WeakSet:function(Z,be){return be.stylize("WeakSet{…}","special")},WeakMap:function(Z,be){return be.stylize("WeakMap{…}","special")},Arguments:ie,Int8Array:R,Uint8Array:R,Uint8ClampedArray:R,Int16Array:R,Uint16Array:R,Int32Array:R,Uint32Array:R,Float32Array:R,Float64Array:R,Generator:function(){return""},DataView:function(){return""},ArrayBuffer:function(){return""},Error:me,HTMLCollection:we,NodeList:we},Ce=function(Z,be,Me){return Ee in Z&&typeof Z[Ee]=="function"?Z[Ee](be):Re&&Re in Z&&typeof Z[Re]=="function"?Z[Re](be.depth,be):"inspect"in Z&&typeof Z.inspect=="function"?Z.inspect(be.depth,be):"constructor"in Z&&Le.has(Z.constructor)?Le.get(Z.constructor)(Z,be):Ye[Me]?Ye[Me](Z,be):""},H=Object.prototype.toString;function Ae(G,Z){Z=w(Z),Z.inspect=Ae;var be=Z,Me=be.customInspect,j=G===null?"null":p(G);if(j==="object"&&(j=H.call(G).slice(8,-1)),Xe[j])return Xe[j](G,Z);if(Me&&G){var ge=Ce(G,Z,j);if(ge)return typeof ge=="string"?ge:Ae(ge,Z)}var Te=G?Object.getPrototypeOf(G):!1;return Te===Object.prototype||Te===null?L(G,Z):G&&typeof HTMLElement=="function"&&G instanceof HTMLElement?Se(G,Z):"constructor"in G?G.constructor!==Object?X(G,Z):L(G,Z):G===Object(G)?L(G,Z):Z.stylize(String(G),j)}function _e(G,Z){return Le.has(G)?!1:(Le.set(G,Z),!0)}function de(G,Z){return G in Ye?!1:(Ye[G]=Z,!0)}var Ne=Ee;c.custom=Ne,c.default=Ae,c.inspect=Ae,c.registerConstructor=_e,c.registerStringTag=de,Object.defineProperty(c,"__esModule",{value:!0})}))}),"../node_modules/pathval/index.js":(u=>{function o(d,v){return typeof d>"u"||d===null?!1:v in Object(d)}function r(d){var v=d.replace(/([^\\])\[/g,"$1.["),m=v.match(/(\\\.|[^.]+?)+/g);return m.map(function(y){if(y==="constructor"||y==="__proto__"||y==="prototype")return{};var _=/^\[(\d+)\]$/,x=_.exec(y),w=null;return x?w={i:parseFloat(x[1])}:w={p:y.replace(/\\([.[\]])/g,"$1")},w})}function c(d,v,m){var g=d,y=null;m=typeof m>"u"?v.length:m;for(var _=0;_<m;_++){var x=v[_];g&&(typeof x.p>"u"?g=g[x.i]:g=g[x.p],_===m-1&&(y=g))}return y}function p(d,v,m){for(var g=d,y=m.length,_=null,x=0;x<y;x++){var w=null,S=null;if(_=m[x],x===y-1)w=typeof _.p>"u"?_.i:_.p,g[w]=v;else if(typeof _.p<"u"&&g[_.p])g=g[_.p];else if(typeof _.i<"u"&&g[_.i])g=g[_.i];else{var E=m[x+1];w=typeof _.p>"u"?_.i:_.p,S=typeof E.p>"u"?[]:{},g[w]=S,g=g[w]}}}function l(d,v){var m=r(v),g=m[m.length-1],y={parent:m.length>1?c(d,m,m.length-1):d,name:g.p||g.i,value:c(d,m)};return y.exists=o(y.parent,y.name),y}function f(d,v){var m=l(d,v);return m.value}function h(d,v,m){var g=r(v);return p(d,m,g),d}u.exports={hasProperty:o,getPathInfo:l,getPathValue:f,setPathValue:h}}),"../node_modules/qrcode/lib/browser.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/can-promise.js"),p=r("../node_modules/qrcode/lib/core/qrcode.js"),l=r("../node_modules/qrcode/lib/renderer/canvas.js"),f=r("../node_modules/qrcode/lib/renderer/svg-tag.js");function h(d,v,m,g,y){const _=[].slice.call(arguments,1),x=_.length,w=typeof _[x-1]=="function";if(!w&&!c())throw new Error("Callback required as last argument");if(w){if(x<2)throw new Error("Too few arguments provided");x===2?(y=m,m=v,v=g=void 0):x===3&&(v.getContext&&typeof y>"u"?(y=g,g=void 0):(y=g,g=m,m=v,v=void 0))}else{if(x<1)throw new Error("Too few arguments provided");return x===1?(m=v,v=g=void 0):x===2&&!v.getContext&&(g=m,m=v,v=void 0),new Promise(function(S,E){try{const D=p.create(m,g);S(d(D,v,g))}catch(D){E(D)}})}try{const S=p.create(m,g);y(null,d(S,v,g))}catch(S){y(S)}}o.create=p.create,o.toCanvas=h.bind(null,l.render),o.toDataURL=h.bind(null,l.renderToDataURL),o.toString=h.bind(null,function(d,v,m){return f.render(d,m)})}),"../node_modules/qrcode/lib/can-promise.js":(u=>{u.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}}),"../node_modules/qrcode/lib/core/alignment-pattern.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js").getSymbolSize;o.getRowColCoords=function(l){if(l===1)return[];const f=Math.floor(l/7)+2,h=c(l),d=h===145?26:Math.ceil((h-13)/(2*f-2))*2,v=[h-7];for(let m=1;m<f-1;m++)v[m]=v[m-1]-d;return v.push(6),v.reverse()},o.getPositions=function(l){const f=[],h=o.getRowColCoords(l),d=h.length;for(let v=0;v<d;v++)for(let m=0;m<d;m++)v===0&&m===0||v===0&&m===d-1||v===d-1&&m===0||f.push([h[v],h[m]]);return f}}),"../node_modules/qrcode/lib/core/alphanumeric-data.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js"),p=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function l(f){this.mode=c.ALPHANUMERIC,this.data=f}l.getBitsLength=function(h){return 11*Math.floor(h/2)+6*(h%2)},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(h){let d;for(d=0;d+2<=this.data.length;d+=2){let v=p.indexOf(this.data[d])*45;v+=p.indexOf(this.data[d+1]),h.put(v,11)}this.data.length%2&&h.put(p.indexOf(this.data[d]),6)},u.exports=l}),"../node_modules/qrcode/lib/core/bit-buffer.js":(u=>{function o(){this.buffer=[],this.length=0}o.prototype={get:function(r){const c=Math.floor(r/8);return(this.buffer[c]>>>7-r%8&1)===1},put:function(r,c){for(let p=0;p<c;p++)this.putBit((r>>>c-p-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(r){const c=Math.floor(this.length/8);this.buffer.length<=c&&this.buffer.push(0),r&&(this.buffer[c]|=128>>>this.length%8),this.length++}},u.exports=o}),"../node_modules/qrcode/lib/core/bit-matrix.js":(u=>{function o(r){if(!r||r<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=r,this.data=new Uint8Array(r*r),this.reservedBit=new Uint8Array(r*r)}o.prototype.set=function(r,c,p,l){const f=r*this.size+c;this.data[f]=p,l&&(this.reservedBit[f]=!0)},o.prototype.get=function(r,c){return this.data[r*this.size+c]},o.prototype.xor=function(r,c,p){this.data[r*this.size+c]^=p},o.prototype.isReserved=function(r,c){return this.reservedBit[r*this.size+c]},u.exports=o}),"../node_modules/qrcode/lib/core/byte-data.js":((u,o,r)=>{const c=r("../node_modules/encode-utf8/index.js"),p=r("../node_modules/qrcode/lib/core/mode.js");function l(f){this.mode=p.BYTE,typeof f=="string"&&(f=c(f)),this.data=new Uint8Array(f)}l.getBitsLength=function(h){return h*8},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(f){for(let h=0,d=this.data.length;h<d;h++)f.put(this.data[h],8)},u.exports=l}),"../node_modules/qrcode/lib/core/error-correction-code.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/error-correction-level.js"),p=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],l=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];o.getBlocksCount=function(h,d){switch(d){case c.L:return p[(h-1)*4+0];case c.M:return p[(h-1)*4+1];case c.Q:return p[(h-1)*4+2];case c.H:return p[(h-1)*4+3];default:return}},o.getTotalCodewordsCount=function(h,d){switch(d){case c.L:return l[(h-1)*4+0];case c.M:return l[(h-1)*4+1];case c.Q:return l[(h-1)*4+2];case c.H:return l[(h-1)*4+3];default:return}}}),"../node_modules/qrcode/lib/core/error-correction-level.js":((u,o)=>{o.L={bit:1},o.M={bit:0},o.Q={bit:3},o.H={bit:2};function r(c){if(typeof c!="string")throw new Error("Param is not a string");switch(c.toLowerCase()){case"l":case"low":return o.L;case"m":case"medium":return o.M;case"q":case"quartile":return o.Q;case"h":case"high":return o.H;default:throw new Error("Unknown EC Level: "+c)}}o.isValid=function(p){return p&&typeof p.bit<"u"&&p.bit>=0&&p.bit<4},o.from=function(p,l){if(o.isValid(p))return p;try{return r(p)}catch{return l}}}),"../node_modules/qrcode/lib/core/finder-pattern.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js").getSymbolSize,p=7;o.getPositions=function(f){const h=c(f);return[[0,0],[h-p,0],[0,h-p]]}}),"../node_modules/qrcode/lib/core/format-info.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js"),p=1335,l=21522,f=c.getBCHDigit(p);o.getEncodedBits=function(d,v){const m=d.bit<<3|v;let g=m<<10;for(;c.getBCHDigit(g)-f>=0;)g^=p<<c.getBCHDigit(g)-f;return(m<<10|g)^l}}),"../node_modules/qrcode/lib/core/galois-field.js":((u,o)=>{const r=new Uint8Array(512),c=new Uint8Array(256);(function(){let l=1;for(let f=0;f<255;f++)r[f]=l,c[l]=f,l<<=1,l&256&&(l^=285);for(let f=255;f<512;f++)r[f]=r[f-255]})(),o.log=function(l){if(l<1)throw new Error("log("+l+")");return c[l]},o.exp=function(l){return r[l]},o.mul=function(l,f){return l===0||f===0?0:r[c[l]+c[f]]}}),"../node_modules/qrcode/lib/core/kanji-data.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js"),p=r("../node_modules/qrcode/lib/core/utils.js");function l(f){this.mode=c.KANJI,this.data=f}l.getBitsLength=function(h){return h*13},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(f){let h;for(h=0;h<this.data.length;h++){let d=p.toSJIS(this.data[h]);if(d>=33088&&d<=40956)d-=33088;else if(d>=57408&&d<=60351)d-=49472;else throw new Error("Invalid SJIS character: "+this.data[h]+`
Make sure your charset is UTF-8`);d=(d>>>8&255)*192+(d&255),f.put(d,13)}},u.exports=l}),"../node_modules/qrcode/lib/core/mask-pattern.js":((u,o)=>{o.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const r={N1:3,N2:3,N3:40,N4:10};o.isValid=function(l){return l!=null&&l!==""&&!isNaN(l)&&l>=0&&l<=7},o.from=function(l){return o.isValid(l)?parseInt(l,10):void 0},o.getPenaltyN1=function(l){const f=l.size;let h=0,d=0,v=0,m=null,g=null;for(let y=0;y<f;y++){d=v=0,m=g=null;for(let _=0;_<f;_++){let x=l.get(y,_);x===m?d++:(d>=5&&(h+=r.N1+(d-5)),m=x,d=1),x=l.get(_,y),x===g?v++:(v>=5&&(h+=r.N1+(v-5)),g=x,v=1)}d>=5&&(h+=r.N1+(d-5)),v>=5&&(h+=r.N1+(v-5))}return h},o.getPenaltyN2=function(l){const f=l.size;let h=0;for(let d=0;d<f-1;d++)for(let v=0;v<f-1;v++){const m=l.get(d,v)+l.get(d,v+1)+l.get(d+1,v)+l.get(d+1,v+1);(m===4||m===0)&&h++}return h*r.N2},o.getPenaltyN3=function(l){const f=l.size;let h=0,d=0,v=0;for(let m=0;m<f;m++){d=v=0;for(let g=0;g<f;g++)d=d<<1&2047|l.get(m,g),g>=10&&(d===1488||d===93)&&h++,v=v<<1&2047|l.get(g,m),g>=10&&(v===1488||v===93)&&h++}return h*r.N3},o.getPenaltyN4=function(l){let f=0;const h=l.data.length;for(let v=0;v<h;v++)f+=l.data[v];return Math.abs(Math.ceil(f*100/h/5)-10)*r.N4};function c(p,l,f){switch(p){case o.Patterns.PATTERN000:return(l+f)%2===0;case o.Patterns.PATTERN001:return l%2===0;case o.Patterns.PATTERN010:return f%3===0;case o.Patterns.PATTERN011:return(l+f)%3===0;case o.Patterns.PATTERN100:return(Math.floor(l/2)+Math.floor(f/3))%2===0;case o.Patterns.PATTERN101:return l*f%2+l*f%3===0;case o.Patterns.PATTERN110:return(l*f%2+l*f%3)%2===0;case o.Patterns.PATTERN111:return(l*f%3+(l+f)%2)%2===0;default:throw new Error("bad maskPattern:"+p)}}o.applyMask=function(l,f){const h=f.size;for(let d=0;d<h;d++)for(let v=0;v<h;v++)f.isReserved(v,d)||f.xor(v,d,c(l,v,d))},o.getBestMask=function(l,f){const h=Object.keys(o.Patterns).length;let d=0,v=1/0;for(let m=0;m<h;m++){f(m),o.applyMask(m,l);const g=o.getPenaltyN1(l)+o.getPenaltyN2(l)+o.getPenaltyN3(l)+o.getPenaltyN4(l);o.applyMask(m,l),g<v&&(v=g,d=m)}return d}}),"../node_modules/qrcode/lib/core/mode.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/version-check.js"),p=r("../node_modules/qrcode/lib/core/regex.js");o.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},o.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},o.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},o.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},o.MIXED={bit:-1},o.getCharCountIndicator=function(h,d){if(!h.ccBits)throw new Error("Invalid mode: "+h);if(!c.isValid(d))throw new Error("Invalid version: "+d);return d>=1&&d<10?h.ccBits[0]:d<27?h.ccBits[1]:h.ccBits[2]},o.getBestModeForData=function(h){return p.testNumeric(h)?o.NUMERIC:p.testAlphanumeric(h)?o.ALPHANUMERIC:p.testKanji(h)?o.KANJI:o.BYTE},o.toString=function(h){if(h&&h.id)return h.id;throw new Error("Invalid mode")},o.isValid=function(h){return h&&h.bit&&h.ccBits};function l(f){if(typeof f!="string")throw new Error("Param is not a string");switch(f.toLowerCase()){case"numeric":return o.NUMERIC;case"alphanumeric":return o.ALPHANUMERIC;case"kanji":return o.KANJI;case"byte":return o.BYTE;default:throw new Error("Unknown mode: "+f)}}o.from=function(h,d){if(o.isValid(h))return h;try{return l(h)}catch{return d}}}),"../node_modules/qrcode/lib/core/numeric-data.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js");function p(l){this.mode=c.NUMERIC,this.data=l.toString()}p.getBitsLength=function(f){return 10*Math.floor(f/3)+(f%3?f%3*3+1:0)},p.prototype.getLength=function(){return this.data.length},p.prototype.getBitsLength=function(){return p.getBitsLength(this.data.length)},p.prototype.write=function(f){let h,d,v;for(h=0;h+3<=this.data.length;h+=3)d=this.data.substr(h,3),v=parseInt(d,10),f.put(v,10);const m=this.data.length-h;m>0&&(d=this.data.substr(h),v=parseInt(d,10),f.put(v,m*3+1))},u.exports=p}),"../node_modules/qrcode/lib/core/polynomial.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/galois-field.js");o.mul=function(l,f){const h=new Uint8Array(l.length+f.length-1);for(let d=0;d<l.length;d++)for(let v=0;v<f.length;v++)h[d+v]^=c.mul(l[d],f[v]);return h},o.mod=function(l,f){let h=new Uint8Array(l);for(;h.length-f.length>=0;){const d=h[0];for(let m=0;m<f.length;m++)h[m]^=c.mul(f[m],d);let v=0;for(;v<h.length&&h[v]===0;)v++;h=h.slice(v)}return h},o.generateECPolynomial=function(l){let f=new Uint8Array([1]);for(let h=0;h<l;h++)f=o.mul(f,new Uint8Array([1,c.exp(h)]));return f}}),"../node_modules/qrcode/lib/core/qrcode.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js"),p=r("../node_modules/qrcode/lib/core/error-correction-level.js"),l=r("../node_modules/qrcode/lib/core/bit-buffer.js"),f=r("../node_modules/qrcode/lib/core/bit-matrix.js"),h=r("../node_modules/qrcode/lib/core/alignment-pattern.js"),d=r("../node_modules/qrcode/lib/core/finder-pattern.js"),v=r("../node_modules/qrcode/lib/core/mask-pattern.js"),m=r("../node_modules/qrcode/lib/core/error-correction-code.js"),g=r("../node_modules/qrcode/lib/core/reed-solomon-encoder.js"),y=r("../node_modules/qrcode/lib/core/version.js"),_=r("../node_modules/qrcode/lib/core/format-info.js"),x=r("../node_modules/qrcode/lib/core/mode.js"),w=r("../node_modules/qrcode/lib/core/segments.js");function S(A,R){const F=A.size,z=d.getPositions(R);for(let W=0;W<z.length;W++){const re=z[W][0],ae=z[W][1];for(let te=-1;te<=7;te++)if(!(re+te<=-1||F<=re+te))for(let le=-1;le<=7;le++)ae+le<=-1||F<=ae+le||(te>=0&&te<=6&&(le===0||le===6)||le>=0&&le<=6&&(te===0||te===6)||te>=2&&te<=4&&le>=2&&le<=4?A.set(re+te,ae+le,!0,!0):A.set(re+te,ae+le,!1,!0))}}function E(A){const R=A.size;for(let F=8;F<R-8;F++){const z=F%2===0;A.set(F,6,z,!0),A.set(6,F,z,!0)}}function D(A,R){const F=h.getPositions(R);for(let z=0;z<F.length;z++){const W=F[z][0],re=F[z][1];for(let ae=-2;ae<=2;ae++)for(let te=-2;te<=2;te++)ae===-2||ae===2||te===-2||te===2||ae===0&&te===0?A.set(W+ae,re+te,!0,!0):A.set(W+ae,re+te,!1,!0)}}function C(A,R){const F=A.size,z=y.getEncodedBits(R);let W,re,ae;for(let te=0;te<18;te++)W=Math.floor(te/3),re=te%3+F-8-3,ae=(z>>te&1)===1,A.set(W,re,ae,!0),A.set(re,W,ae,!0)}function b(A,R,F){const z=A.size,W=_.getEncodedBits(R,F);let re,ae;for(re=0;re<15;re++)ae=(W>>re&1)===1,re<6?A.set(re,8,ae,!0):re<8?A.set(re+1,8,ae,!0):A.set(z-15+re,8,ae,!0),re<8?A.set(8,z-re-1,ae,!0):re<9?A.set(8,15-re-1+1,ae,!0):A.set(8,15-re-1,ae,!0);A.set(z-8,8,1,!0)}function M(A,R){const F=A.size;let z=-1,W=F-1,re=7,ae=0;for(let te=F-1;te>0;te-=2)for(te===6&&te--;;){for(let le=0;le<2;le++)if(!A.isReserved(W,te-le)){let se=!1;ae<R.length&&(se=(R[ae]>>>re&1)===1),A.set(W,te-le,se),re--,re===-1&&(ae++,re=7)}if(W+=z,W<0||F<=W){W-=z,z=-z;break}}}function P(A,R,F){const z=new l;F.forEach(function(le){z.put(le.mode.bit,4),z.put(le.getLength(),x.getCharCountIndicator(le.mode,A)),le.write(z)});const W=c.getSymbolTotalCodewords(A),re=m.getTotalCodewordsCount(A,R),ae=(W-re)*8;for(z.getLengthInBits()+4<=ae&&z.put(0,4);z.getLengthInBits()%8!==0;)z.putBit(0);const te=(ae-z.getLengthInBits())/8;for(let le=0;le<te;le++)z.put(le%2?17:236,8);return U(z,A,R)}function U(A,R,F){const z=c.getSymbolTotalCodewords(R),W=m.getTotalCodewordsCount(R,F),re=z-W,ae=m.getBlocksCount(R,F),te=z%ae,le=ae-te,se=Math.floor(z/ae),pe=Math.floor(re/ae),k=pe+1,$=se-pe,oe=new g($);let ue=0;const ve=new Array(ae),B=new Array(ae);let N=0;const T=new Uint8Array(A.buffer);for(let ne=0;ne<ae;ne++){const Q=ne<le?pe:k;ve[ne]=T.slice(ue,ue+Q),B[ne]=oe.encode(ve[ne]),ue+=Q,N=Math.max(N,Q)}const K=new Uint8Array(z);let Y=0,q,ee;for(q=0;q<N;q++)for(ee=0;ee<ae;ee++)q<ve[ee].length&&(K[Y++]=ve[ee][q]);for(q=0;q<$;q++)for(ee=0;ee<ae;ee++)K[Y++]=B[ee][q];return K}function O(A,R,F,z){let W;if(Array.isArray(A))W=w.fromArray(A);else if(typeof A=="string"){let se=R;if(!se){const pe=w.rawSplit(A);se=y.getBestVersionForData(pe,F)}W=w.fromString(A,se||40)}else throw new Error("Invalid data");const re=y.getBestVersionForData(W,F);if(!re)throw new Error("The amount of data is too big to be stored in a QR Code");if(!R)R=re;else if(R<re)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+re+`.
`);const ae=P(R,F,W),te=c.getSymbolSize(R),le=new f(te);return S(le,R),E(le),D(le,R),b(le,F,0),R>=7&&C(le,R),M(le,ae),isNaN(z)&&(z=v.getBestMask(le,b.bind(null,le,F))),v.applyMask(z,le),b(le,F,z),{modules:le,version:R,errorCorrectionLevel:F,maskPattern:z,segments:W}}o.create=function(R,F){if(typeof R>"u"||R==="")throw new Error("No input text");let z=p.M,W,re;return typeof F<"u"&&(z=p.from(F.errorCorrectionLevel,p.M),W=y.from(F.version),re=v.from(F.maskPattern),F.toSJISFunc&&c.setToSJISFunction(F.toSJISFunc)),O(R,W,z,re)}}),"../node_modules/qrcode/lib/core/reed-solomon-encoder.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/polynomial.js");function p(l){this.genPoly=void 0,this.degree=l,this.degree&&this.initialize(this.degree)}p.prototype.initialize=function(f){this.degree=f,this.genPoly=c.generateECPolynomial(this.degree)},p.prototype.encode=function(f){if(!this.genPoly)throw new Error("Encoder not initialized");const h=new Uint8Array(f.length+this.degree);h.set(f);const d=c.mod(h,this.genPoly),v=this.degree-d.length;if(v>0){const m=new Uint8Array(this.degree);return m.set(d,v),m}return d},u.exports=p}),"../node_modules/qrcode/lib/core/regex.js":((u,o)=>{const r="[0-9]+",c="[A-Z $%*+\\-./:]+";let p="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";p=p.replace(/u/g,"\\u");const l="(?:(?![A-Z0-9 $%*+\\-./:]|"+p+`)(?:.|[\r
]))+`;o.KANJI=new RegExp(p,"g"),o.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),o.BYTE=new RegExp(l,"g"),o.NUMERIC=new RegExp(r,"g"),o.ALPHANUMERIC=new RegExp(c,"g");const f=new RegExp("^"+p+"$"),h=new RegExp("^"+r+"$"),d=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");o.testKanji=function(m){return f.test(m)},o.testNumeric=function(m){return h.test(m)},o.testAlphanumeric=function(m){return d.test(m)}}),"../node_modules/qrcode/lib/core/segments.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/mode.js"),p=r("../node_modules/qrcode/lib/core/numeric-data.js"),l=r("../node_modules/qrcode/lib/core/alphanumeric-data.js"),f=r("../node_modules/qrcode/lib/core/byte-data.js"),h=r("../node_modules/qrcode/lib/core/kanji-data.js"),d=r("../node_modules/qrcode/lib/core/regex.js"),v=r("../node_modules/qrcode/lib/core/utils.js"),m=r("../node_modules/dijkstrajs/dijkstra.js");function g(C){return unescape(encodeURIComponent(C)).length}function y(C,b,M){const P=[];let U;for(;(U=C.exec(M))!==null;)P.push({data:U[0],index:U.index,mode:b,length:U[0].length});return P}function _(C){const b=y(d.NUMERIC,c.NUMERIC,C),M=y(d.ALPHANUMERIC,c.ALPHANUMERIC,C);let P,U;return v.isKanjiModeEnabled()?(P=y(d.BYTE,c.BYTE,C),U=y(d.KANJI,c.KANJI,C)):(P=y(d.BYTE_KANJI,c.BYTE,C),U=[]),b.concat(M,P,U).sort(function(A,R){return A.index-R.index}).map(function(A){return{data:A.data,mode:A.mode,length:A.length}})}function x(C,b){switch(b){case c.NUMERIC:return p.getBitsLength(C);case c.ALPHANUMERIC:return l.getBitsLength(C);case c.KANJI:return h.getBitsLength(C);case c.BYTE:return f.getBitsLength(C)}}function w(C){return C.reduce(function(b,M){const P=b.length-1>=0?b[b.length-1]:null;return P&&P.mode===M.mode?(b[b.length-1].data+=M.data,b):(b.push(M),b)},[])}function S(C){const b=[];for(let M=0;M<C.length;M++){const P=C[M];switch(P.mode){case c.NUMERIC:b.push([P,{data:P.data,mode:c.ALPHANUMERIC,length:P.length},{data:P.data,mode:c.BYTE,length:P.length}]);break;case c.ALPHANUMERIC:b.push([P,{data:P.data,mode:c.BYTE,length:P.length}]);break;case c.KANJI:b.push([P,{data:P.data,mode:c.BYTE,length:g(P.data)}]);break;case c.BYTE:b.push([{data:P.data,mode:c.BYTE,length:g(P.data)}])}}return b}function E(C,b){const M={},P={start:{}};let U=["start"];for(let O=0;O<C.length;O++){const A=C[O],R=[];for(let F=0;F<A.length;F++){const z=A[F],W=""+O+F;R.push(W),M[W]={node:z,lastCount:0},P[W]={};for(let re=0;re<U.length;re++){const ae=U[re];M[ae]&&M[ae].node.mode===z.mode?(P[ae][W]=x(M[ae].lastCount+z.length,z.mode)-x(M[ae].lastCount,z.mode),M[ae].lastCount+=z.length):(M[ae]&&(M[ae].lastCount=z.length),P[ae][W]=x(z.length,z.mode)+4+c.getCharCountIndicator(z.mode,b))}}U=R}for(let O=0;O<U.length;O++)P[U[O]].end=0;return{map:P,table:M}}function D(C,b){let M;const P=c.getBestModeForData(C);if(M=c.from(b,P),M!==c.BYTE&&M.bit<P.bit)throw new Error('"'+C+'" cannot be encoded with mode '+c.toString(M)+`.
 Suggested mode is: `+c.toString(P));switch(M===c.KANJI&&!v.isKanjiModeEnabled()&&(M=c.BYTE),M){case c.NUMERIC:return new p(C);case c.ALPHANUMERIC:return new l(C);case c.KANJI:return new h(C);case c.BYTE:return new f(C)}}o.fromArray=function(b){return b.reduce(function(M,P){return typeof P=="string"?M.push(D(P,null)):P.data&&M.push(D(P.data,P.mode)),M},[])},o.fromString=function(b,M){const P=_(b,v.isKanjiModeEnabled()),U=S(P),O=E(U,M),A=m.find_path(O.map,"start","end"),R=[];for(let F=1;F<A.length-1;F++)R.push(O.table[A[F]].node);return o.fromArray(w(R))},o.rawSplit=function(b){return o.fromArray(_(b,v.isKanjiModeEnabled()))}}),"../node_modules/qrcode/lib/core/utils.js":((u,o)=>{let r;const c=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];o.getSymbolSize=function(l){if(!l)throw new Error('"version" cannot be null or undefined');if(l<1||l>40)throw new Error('"version" should be in range from 1 to 40');return l*4+17},o.getSymbolTotalCodewords=function(l){return c[l]},o.getBCHDigit=function(p){let l=0;for(;p!==0;)l++,p>>>=1;return l},o.setToSJISFunction=function(l){if(typeof l!="function")throw new Error('"toSJISFunc" is not a valid function.');r=l},o.isKanjiModeEnabled=function(){return typeof r<"u"},o.toSJIS=function(l){return r(l)}}),"../node_modules/qrcode/lib/core/version-check.js":((u,o)=>{o.isValid=function(c){return!isNaN(c)&&c>=1&&c<=40}}),"../node_modules/qrcode/lib/core/version.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/core/utils.js"),p=r("../node_modules/qrcode/lib/core/error-correction-code.js"),l=r("../node_modules/qrcode/lib/core/error-correction-level.js"),f=r("../node_modules/qrcode/lib/core/mode.js"),h=r("../node_modules/qrcode/lib/core/version-check.js"),d=7973,v=c.getBCHDigit(d);function m(x,w,S){for(let E=1;E<=40;E++)if(w<=o.getCapacity(E,S,x))return E}function g(x,w){return f.getCharCountIndicator(x,w)+4}function y(x,w){let S=0;return x.forEach(function(E){const D=g(E.mode,w);S+=D+E.getBitsLength()}),S}function _(x,w){for(let S=1;S<=40;S++)if(y(x,S)<=o.getCapacity(S,w,f.MIXED))return S}o.from=function(w,S){return h.isValid(w)?parseInt(w,10):S},o.getCapacity=function(w,S,E){if(!h.isValid(w))throw new Error("Invalid QR Code version");typeof E>"u"&&(E=f.BYTE);const D=c.getSymbolTotalCodewords(w),C=p.getTotalCodewordsCount(w,S),b=(D-C)*8;if(E===f.MIXED)return b;const M=b-g(E,w);switch(E){case f.NUMERIC:return Math.floor(M/10*3);case f.ALPHANUMERIC:return Math.floor(M/11*2);case f.KANJI:return Math.floor(M/13);case f.BYTE:default:return Math.floor(M/8)}},o.getBestVersionForData=function(w,S){let E;const D=l.from(S,l.M);if(Array.isArray(w)){if(w.length>1)return _(w,D);if(w.length===0)return 1;E=w[0]}else E=w;return m(E.mode,E.getLength(),D)},o.getEncodedBits=function(w){if(!h.isValid(w)||w<7)throw new Error("Invalid QR Code version");let S=w<<12;for(;c.getBCHDigit(S)-v>=0;)S^=d<<c.getBCHDigit(S)-v;return w<<12|S}}),"../node_modules/qrcode/lib/renderer/canvas.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/renderer/utils.js");function p(f,h,d){f.clearRect(0,0,h.width,h.height),h.style||(h.style={}),h.height=d,h.width=d,h.style.height=d+"px",h.style.width=d+"px"}function l(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}o.render=function(h,d,v){let m=v,g=d;typeof m>"u"&&(!d||!d.getContext)&&(m=d,d=void 0),d||(g=l()),m=c.getOptions(m);const y=c.getImageWidth(h.modules.size,m),_=g.getContext("2d"),x=_.createImageData(y,y);return c.qrToImageData(x.data,h,m),p(_,g,y),_.putImageData(x,0,0),g},o.renderToDataURL=function(h,d,v){let m=v;typeof m>"u"&&(!d||!d.getContext)&&(m=d,d=void 0),m||(m={});const g=o.render(h,d,m),y=m.type||"image/png",_=m.rendererOpts||{};return g.toDataURL(y,_.quality)}}),"../node_modules/qrcode/lib/renderer/svg-tag.js":((u,o,r)=>{const c=r("../node_modules/qrcode/lib/renderer/utils.js");function p(h,d){const v=h.a/255,m=d+'="'+h.hex+'"';return v<1?m+" "+d+'-opacity="'+v.toFixed(2).slice(1)+'"':m}function l(h,d,v){let m=h+d;return typeof v<"u"&&(m+=" "+v),m}function f(h,d,v){let m="",g=0,y=!1,_=0;for(let x=0;x<h.length;x++){const w=Math.floor(x%d),S=Math.floor(x/d);!w&&!y&&(y=!0),h[x]?(_++,x>0&&w>0&&h[x-1]||(m+=y?l("M",w+v,.5+S+v):l("m",g,0),g=0,y=!1),w+1<d&&h[x+1]||(m+=l("h",_),_=0)):g++}return m}o.render=function(d,v,m){const g=c.getOptions(v),y=d.modules.size,_=d.modules.data,x=y+g.margin*2,w=g.color.light.a?"<path "+p(g.color.light,"fill")+' d="M0 0h'+x+"v"+x+'H0z"/>':"",S="<path "+p(g.color.dark,"stroke")+' d="'+f(_,y,g.margin)+'"/>',E='viewBox="0 0 '+x+" "+x+'"',C='<svg xmlns="http://www.w3.org/2000/svg" '+(g.width?'width="'+g.width+'" height="'+g.width+'" ':"")+E+' shape-rendering="crispEdges">'+w+S+`</svg>
`;return typeof m=="function"&&m(null,C),C}}),"../node_modules/qrcode/lib/renderer/utils.js":((u,o)=>{function r(c){if(typeof c=="number"&&(c=c.toString()),typeof c!="string")throw new Error("Color should be defined as hex string");let p=c.slice().replace("#","").split("");if(p.length<3||p.length===5||p.length>8)throw new Error("Invalid hex color: "+c);(p.length===3||p.length===4)&&(p=Array.prototype.concat.apply([],p.map(function(f){return[f,f]}))),p.length===6&&p.push("F","F");const l=parseInt(p.join(""),16);return{r:l>>24&255,g:l>>16&255,b:l>>8&255,a:l&255,hex:"#"+p.slice(0,6).join("")}}o.getOptions=function(p){p||(p={}),p.color||(p.color={});const l=typeof p.margin>"u"||p.margin===null||p.margin<0?4:p.margin,f=p.width&&p.width>=21?p.width:void 0,h=p.scale||4;return{width:f,scale:f?4:h,margin:l,color:{dark:r(p.color.dark||"#000000ff"),light:r(p.color.light||"#ffffffff")},type:p.type,rendererOpts:p.rendererOpts||{}}},o.getScale=function(p,l){return l.width&&l.width>=p+l.margin*2?l.width/(p+l.margin*2):l.scale},o.getImageWidth=function(p,l){const f=o.getScale(p,l);return Math.floor((p+l.margin*2)*f)},o.qrToImageData=function(p,l,f){const h=l.modules.size,d=l.modules.data,v=o.getScale(h,f),m=Math.floor((h+f.margin*2)*v),g=f.margin*v,y=[f.color.light,f.color.dark];for(let _=0;_<m;_++)for(let x=0;x<m;x++){let w=(_*m+x)*4,S=f.color.light;if(_>=g&&x>=g&&_<m-g&&x<m-g){const E=Math.floor((_-g)/v),D=Math.floor((x-g)/v);S=y[d[E*h+D]?1:0]}p[w++]=S.r,p[w++]=S.g,p[w++]=S.b,p[w]=S.a}}}),"../node_modules/query-string/index.js":((u,o,r)=>{const c=r("../node_modules/strict-uri-encode/index.js"),p=r("../node_modules/decode-uri-component/index.js"),l=r("../node_modules/split-on-first/index.js"),f=r("../node_modules/filter-obj/index.js"),h=C=>C==null;function d(C){switch(C.arrayFormat){case"index":return b=>(M,P)=>{const U=M.length;return P===void 0||C.skipNull&&P===null||C.skipEmptyString&&P===""?M:P===null?[...M,[g(b,C),"[",U,"]"].join("")]:[...M,[g(b,C),"[",g(U,C),"]=",g(P,C)].join("")]};case"bracket":return b=>(M,P)=>P===void 0||C.skipNull&&P===null||C.skipEmptyString&&P===""?M:P===null?[...M,[g(b,C),"[]"].join("")]:[...M,[g(b,C),"[]=",g(P,C)].join("")];case"comma":case"separator":return b=>(M,P)=>P==null||P.length===0?M:M.length===0?[[g(b,C),"=",g(P,C)].join("")]:[[M,g(P,C)].join(C.arrayFormatSeparator)];default:return b=>(M,P)=>P===void 0||C.skipNull&&P===null||C.skipEmptyString&&P===""?M:P===null?[...M,g(b,C)]:[...M,[g(b,C),"=",g(P,C)].join("")]}}function v(C){let b;switch(C.arrayFormat){case"index":return(M,P,U)=>{if(b=/\[(\d*)\]$/.exec(M),M=M.replace(/\[\d*\]$/,""),!b){U[M]=P;return}U[M]===void 0&&(U[M]={}),U[M][b[1]]=P};case"bracket":return(M,P,U)=>{if(b=/(\[\])$/.exec(M),M=M.replace(/\[\]$/,""),!b){U[M]=P;return}if(U[M]===void 0){U[M]=[P];return}U[M]=[].concat(U[M],P)};case"comma":case"separator":return(M,P,U)=>{const O=typeof P=="string"&&P.includes(C.arrayFormatSeparator),A=typeof P=="string"&&!O&&y(P,C).includes(C.arrayFormatSeparator);P=A?y(P,C):P;const R=O||A?P.split(C.arrayFormatSeparator).map(F=>y(F,C)):P===null?P:y(P,C);U[M]=R};default:return(M,P,U)=>{if(U[M]===void 0){U[M]=P;return}U[M]=[].concat(U[M],P)}}}function m(C){if(typeof C!="string"||C.length!==1)throw new TypeError("arrayFormatSeparator must be single character string")}function g(C,b){return b.encode?b.strict?c(C):encodeURIComponent(C):C}function y(C,b){return b.decode?p(C):C}function _(C){return Array.isArray(C)?C.sort():typeof C=="object"?_(Object.keys(C)).sort((b,M)=>Number(b)-Number(M)).map(b=>C[b]):C}function x(C){const b=C.indexOf("#");return b!==-1&&(C=C.slice(0,b)),C}function w(C){let b="";const M=C.indexOf("#");return M!==-1&&(b=C.slice(M)),b}function S(C){C=x(C);const b=C.indexOf("?");return b===-1?"":C.slice(b+1)}function E(C,b){return b.parseNumbers&&!Number.isNaN(Number(C))&&typeof C=="string"&&C.trim()!==""?C=Number(C):b.parseBooleans&&C!==null&&(C.toLowerCase()==="true"||C.toLowerCase()==="false")&&(C=C.toLowerCase()==="true"),C}function D(C,b){b=Object.assign({decode:!0,sort:!0,arrayFormat:"none",arrayFormatSeparator:",",parseNumbers:!1,parseBooleans:!1},b),m(b.arrayFormatSeparator);const M=v(b),P=Object.create(null);if(typeof C!="string"||(C=C.trim().replace(/^[?#&]/,""),!C))return P;for(const U of C.split("&")){if(U==="")continue;let[O,A]=l(b.decode?U.replace(/\+/g," "):U,"=");A=A===void 0?null:["comma","separator"].includes(b.arrayFormat)?A:y(A,b),M(y(O,b),A,P)}for(const U of Object.keys(P)){const O=P[U];if(typeof O=="object"&&O!==null)for(const A of Object.keys(O))O[A]=E(O[A],b);else P[U]=E(O,b)}return b.sort===!1?P:(b.sort===!0?Object.keys(P).sort():Object.keys(P).sort(b.sort)).reduce((U,O)=>{const A=P[O];return A&&typeof A=="object"&&!Array.isArray(A)?U[O]=_(A):U[O]=A,U},Object.create(null))}o.extract=S,o.parse=D,o.stringify=(C,b)=>{if(!C)return"";b=Object.assign({encode:!0,strict:!0,arrayFormat:"none",arrayFormatSeparator:","},b),m(b.arrayFormatSeparator);const M=A=>b.skipNull&&h(C[A])||b.skipEmptyString&&C[A]==="",P=d(b),U={};for(const A of Object.keys(C))M(A)||(U[A]=C[A]);const O=Object.keys(U);return b.sort!==!1&&O.sort(b.sort),O.map(A=>{const R=C[A];return R===void 0?"":R===null?g(A,b):Array.isArray(R)?R.reduce(P(A),[]).join("&"):g(A,b)+"="+g(R,b)}).filter(A=>A.length>0).join("&")},o.parseUrl=(C,b)=>{b=Object.assign({decode:!0},b);const[M,P]=l(C,"#");return Object.assign({url:M.split("?")[0]||"",query:D(S(C),b)},b&&b.parseFragmentIdentifier&&P?{fragmentIdentifier:y(P,b)}:{})},o.stringifyUrl=(C,b)=>{b=Object.assign({encode:!0,strict:!0},b);const M=x(C.url).split("?")[0]||"",P=o.extract(C.url),U=o.parse(P,{sort:!1}),O=Object.assign(U,C.query);let A=o.stringify(O,b);A&&(A=`?${A}`);let R=w(C.url);return C.fragmentIdentifier&&(R=`#${g(C.fragmentIdentifier,b)}`),`${M}${A}${R}`},o.pick=(C,b,M)=>{M=Object.assign({parseFragmentIdentifier:!0},M);const{url:P,query:U,fragmentIdentifier:O}=o.parseUrl(C,M);return o.stringifyUrl({url:P,query:f(U,b),fragmentIdentifier:O},M)},o.exclude=(C,b,M)=>{const P=Array.isArray(b)?U=>!b.includes(U):(U,O)=>!b(U,O);return o.pick(C,P,M)}}),"../node_modules/split-on-first/index.js":(u=>{u.exports=(o,r)=>{if(!(typeof o=="string"&&typeof r=="string"))throw new TypeError("Expected the arguments to be of type `string`");if(r==="")return[o];const c=o.indexOf(r);return c===-1?[o]:[o.slice(0,c),o.slice(c+r.length)]}}),"../node_modules/strict-uri-encode/index.js":(u=>{u.exports=o=>encodeURIComponent(o).replace(/[!'()*]/g,r=>`%${r.charCodeAt(0).toString(16).toUpperCase()}`)}),"./src/debugging.ts":((u,o,r)=>{r.r(o),r.d(o,{DEV:()=>p});var c=r("../node_modules/loglevel/lib/loglevel.js");const p=!0;c.enableAll()}),"./src/defaultinput.ts":((u,o,r)=>{r.r(o),r.d(o,{DefaultInput:()=>f,DefaultInputReader:()=>h});var c=r("./src/types.ts"),p=r("./src/utils.ts"),l=r("./src/vec2.ts");class f extends c.NetplayInput{constructor(){super(...arguments),this.keysPressed={},this.keysHeld={},this.keysReleased={},this.touches=[]}arrowKeys(){return new l.Vec2((this.keysHeld.ArrowLeft?-1:0)+(this.keysHeld.ArrowRight?1:0),(this.keysHeld.ArrowDown?-1:0)+(this.keysHeld.ArrowUp?1:0))}wasd(){return new l.Vec2((this.keysHeld.a?-1:0)+(this.keysHeld.d?1:0),(this.keysHeld.s?-1:0)+(this.keysHeld.w?1:0))}}class h{getCanvasScale(){const v=this.canvas.getBoundingClientRect();return{x:this.canvas.width/v.width,y:this.canvas.height/v.height}}projectClientPosition(v,m){const g=this.canvas.getBoundingClientRect(),y=this.getCanvasScale();return{x:(v-g.left)*y.x,y:(m-g.top)*y.y}}constructor(v=document.body,m,g,y){this.keysPressed={},this.keysHeld={},this.keysReleased={},this.mousePosition=null,this.mouseDelta=null,this.touches=[],this.canvas=m,this.touchControls=y,v.addEventListener("keydown",_=>{this.keysHeld[_.key]=!0,this.keysPressed[_.key]=!0},!1),v.addEventListener("keyup",_=>{this.keysHeld[_.key]=!1,this.keysReleased[_.key]=!0},!1),m.addEventListener("mouseenter",_=>this.updateMousePosition(_),!1),m.addEventListener("mousemove",_=>this.updateMousePosition(_),!1),m.addEventListener("mouseleave",_=>{this.mousePosition=null},!1),m.addEventListener("touchstart",_=>this.updateTouches(_),!1),m.addEventListener("touchmove",_=>this.updateTouches(_),!1),m.addEventListener("touchend",_=>this.updateTouches(_),!1),m.addEventListener("mousedown",()=>{g&&m.requestPointerLock()})}updateMousePosition(v){if(document.pointerLockElement===this.canvas)if(!this.mousePosition)this.mousePosition=this.projectClientPosition(v.clientX,v.clientY);else{const m=this.getCanvasScale();this.mousePosition.x+=v.movementX*m.x,this.mousePosition.y+=v.movementY*m.y}else this.mousePosition=this.projectClientPosition(v.clientX,v.clientY)}updateTouches(v){this.touches.length=v.targetTouches.length;for(let m=0;m<v.targetTouches.length;++m)this.touches[m]=this.projectClientPosition(v.targetTouches[m].clientX,v.targetTouches[m].clientY)}getInput(){let v=new f;for(let m in this.keysPressed)this.keysPressed[m]&&(v.keysPressed[m]=!0,v.keysHeld[m]=!0);for(let m in this.keysHeld)this.keysHeld[m]&&(v.keysHeld[m]=!0);for(let m in this.keysReleased)this.keysReleased[m]&&(v.keysReleased[m]=!0);this.mousePosition&&(v.mousePosition=p.clone(this.mousePosition)),v.touches=p.clone(this.touches);for(let[m,g]of Object.entries(this.touchControls))v.touchControls=v.touchControls||{},v.touchControls[m]=p.clone(g.getValue());return this.keysPressed={},this.keysReleased={},v}}}),"./src/ewmasd.ts":((u,o,r)=>{r.r(o),r.d(o,{default:()=>c});class c{constructor(l){this.discount=l,this.est_average=0,this.est_variance=0,this.initialized=!1}update(l){if(!this.initialized)this.est_average=l,this.initialized=!0;else{let f=l-this.est_average;this.est_variance=(1-this.discount)*(this.est_variance+this.discount*f*f),this.est_average=this.discount*l+(1-this.discount)*this.est_average}}average(){return this.est_average}variance(){return this.est_variance}stddev(){return Math.sqrt(this.est_variance)}}}),"./src/game.ts":((u,o,r)=>{r.r(o),r.d(o,{Game:()=>p});var c=r("./src/types.ts");class p extends c.NetplayState{}}),"./src/matchmaking/client.ts":((u,o,r)=>{r.r(o),r.d(o,{DEFAULT_SERVER_URL:()=>h,MatchmakingClient:()=>v});var c=r("../node_modules/loglevel/lib/loglevel.js"),p=r.n(c),l=r("../netplayjs-common/typedevent.ts"),f=r("./src/matchmaking/peerconnection.ts");const h="https://netplayjs.varunramesh.net";function d(m){const g=new URL(m);if(g.protocol==="http:")return`ws://${g.hostname}/`;if(g.protocol==="https:")return`wss://${g.hostname}/`;throw new Error(`Unknown protocol: ${g.protocol}`)}class v{constructor(g=h){this.connections=new Map,this.onHostMatch=new l.TypedEvent,this.onJoinMatch=new l.TypedEvent,this.onConnection=new l.TypedEvent,this.onRegistered=new l.TypedEvent,this.serverURL=g,this.ws=new WebSocket(d(this.serverURL)),this.ws.onmessage=y=>{p().debug(`Server -> Client: ${y.data}`),this.onServerMessage(JSON.parse(y.data))}}send(g){const y=JSON.stringify(g);p().debug(`Client -> Server: ${y}`),this.ws.send(y)}onServerMessage(g){if(g.kind==="registration-success")this.clientID=g.clientID,this.iceServers=g.iceServers,this.onRegistered.emit(this.clientID);else if(g.kind==="peer-message"){if(!this.connections.has(g.sourceID)){const y=new f.PeerConnection(this,g.sourceID,!1);this.connections.set(g.sourceID,y),this.onConnection.emit(y)}this.connections.get(g.sourceID).onSignalingMessage(g.type,g.payload)}else g.kind==="host-match"?this.onHostMatch.emit({clientIDs:g.clientIDs}):g.kind==="join-match"&&this.onJoinMatch.emit({hostID:g.hostID})}connectPeer(g){const y=new f.PeerConnection(this,g,!0);return this.connections.set(g,y),this.onConnection.emit(y),y}sendMatchRequest(g,y,_){this.send({kind:"match-request",gameID:g,minPlayers:y,maxPlayers:_})}}}),"./src/matchmaking/peerconnection.ts":((u,o,r)=>{r.r(o),r.d(o,{PeerConnection:()=>m});var c=r("../node_modules/eventemitter3/index.mjs"),p=r("../node_modules/loglevel/lib/loglevel.js"),l=r.n(p),f=r("./node_modules/msgpack-lite/lib/browser.js"),h=r("./src/matchmaking/stats.ts"),d=r("../netplayjs-common/typedevent.ts"),v=function(g,y,_,x){function w(S){return S instanceof _?S:new _(function(E){E(S)})}return new(_||(_=Promise))(function(S,E){function D(M){try{b(x.next(M))}catch(P){E(P)}}function C(M){try{b(x.throw(M))}catch(P){E(P)}}function b(M){M.done?S(M.value):w(M.value).then(D,C)}b((x=x.apply(g,y||[])).next())})};class m extends c.default{constructor(y,_,x){super(),this.sendStats=new h.ConnectionStats,this.receiveStats=new h.ConnectionStats,this.onClose=new d.TypedEvent,this.closed=!1,this.client=y,this.peerID=_,this.peerConnection=new RTCPeerConnection({iceServers:y.iceServers}),window.addEventListener("beforeunload",w=>{var S;this.peerConnection.close(),(S=this.dataChannel)===null||S===void 0||S.close()}),this.peerConnection.onicecandidate=w=>{w.candidate&&this.client.send({kind:"send-message",type:"candidate",destinationID:_,payload:w.candidate})},this.peerConnection.onconnectionstatechange=w=>{l().debug(`ConnectionStateChange: ${this.peerConnection.connectionState}`),this.peerConnection.connectionState==="disconnected"&&this.close()},x?(this.peerConnection.onnegotiationneeded=()=>v(this,void 0,void 0,function*(){const w=yield this.peerConnection.createOffer();this.client.send({kind:"send-message",type:"offer",destinationID:_,payload:w}),yield this.peerConnection.setLocalDescription(w)}),this.setDataChannel(this.peerConnection.createDataChannel("data",{ordered:!0}))):this.peerConnection.ondatachannel=w=>{this.setDataChannel(w.channel)}}close(){var y;closed||(this.closed=!0,this.peerConnection.close(),(y=this.dataChannel)===null||y===void 0||y.close(),this.onClose.emit())}setDataChannel(y){this.dataChannel=y,this.dataChannel.binaryType="arraybuffer",this.dataChannel.onopen=_=>{this.emit("open")},this.dataChannel.onmessage=_=>{this.receiveStats.onMessage(_.data.byteLength),this.emit("data",f.decode(new Uint8Array(_.data)))},this.dataChannel.onclose=_=>{l().debug("Data channel closed..."),this.close()}}onSignalingMessage(y,_){return v(this,void 0,void 0,function*(){if(l().debug(`onSignalingMessage: ${y}, ${JSON.stringify(_)}`),y==="offer"){yield this.peerConnection.setRemoteDescription(_),l().debug("Generating answer...");const x=yield this.peerConnection.createAnswer();yield this.peerConnection.setLocalDescription(x),this.client.send({kind:"send-message",type:"answer",destinationID:this.peerID,payload:x})}else y==="answer"?yield this.peerConnection.setRemoteDescription(_):y==="candidate"&&(yield this.peerConnection.addIceCandidate(_))})}send(y){var _;if(((_=this.dataChannel)===null||_===void 0?void 0:_.readyState)!=="open")return;let x=f.encode(y);this.sendStats.onMessage(x.byteLength),this.dataChannel.send(x)}}}),"./src/matchmaking/stats.ts":((u,o,r)=>{r.r(o),r.d(o,{ConnectionStats:()=>c});class c{constructor(l=5e3){this.window=[],this.windowDuration=l}updateWindow(){const l=performance.now()-this.windowDuration;for(;this.window.length>0&&this.window[0].timestamp<l;)this.window.shift()}onMessage(l){this.window.push({timestamp:performance.now(),bytes:l}),this.updateWindow()}getPacketsPerSecond(){return this.updateWindow(),1e3*this.window.length/this.windowDuration}getAveragePacketSize(){return this.updateWindow(),this.window.reduce((f,h)=>f+h.bytes,0)/this.window.length}getBytesPerSecond(){return this.updateWindow(),1e3*this.window.reduce((f,h)=>f+h.bytes,0)/this.windowDuration}formatStats(){return`${this.getPacketsPerSecond().toFixed(2)} msgs/sec, ${this.getAveragePacketSize().toFixed(2)} bytes/msg, ${this.getBytesPerSecond()} bytes/sec`}}}),"./src/netcode/lockstep.ts":((u,o,r)=>{r.r(o),r.d(o,{LockstepNetcode:()=>f});var c=r("./src/debugging.ts"),p=r("../node_modules/chai/index.mjs"),l=r("./src/utils.ts");class f{constructor(d,v,m,g,y,_,x,w){this.frame=0,this.inputs=new Map,this.missedFrames=0,this.stateSyncsReceived=0,this.stateSyncsSent=0,this.isHost=d,this.state=v,this.players=m,this.timestep=g,this.pollInput=_,this.broadcastInput=x,this.stateSyncPeriod=y;for(let S of this.players)this.inputs.set(S,[]);if(this.isHost&&this.stateSyncPeriod>0)if(w)this.broadcastState=w;else throw new Error("Expected a broadcastState argument")}getLocalPlayer(){return this.players.filter(d=>d.isLocalPlayer())[0]}checkAllInputsReady(){for(let d of this.players)if((0,l.get)(this.inputs,d).length===0)return!1;return!0}tryAdvanceState(){if(!this.checkAllInputsReady()){this.missedFrames++;return}let d=new Map;for(let v of this.players){let m=(0,l.get)(this.inputs,v),g=(0,l.shift)(m);c.DEV&&p.assert.equal(g.frame,this.frame),d.set(v,g.input)}this.state.tick(d),this.frame++,this.tryStateSync(),this.processLocalInput()}start(){this.tryStateSync(),this.processLocalInput(),setInterval(()=>{this.tryAdvanceState()},this.timestep)}onStateSync(d,v){c.DEV&&p.assert.equal(d,this.frame,"Unexpected state sync frame."),this.state.deserialize(v),this.stateSyncsReceived++}tryStateSync(){this.isHost&&this.stateSyncPeriod>0&&this.frame%this.stateSyncPeriod==0&&(this.broadcastState(this.frame,this.state.serialize()),this.stateSyncsSent++)}processLocalInput(){let d=this.getLocalPlayer(),v=this.pollInput();c.DEV&&p.assert.isEmpty(this.inputs.get(d),"Local player already has input stored."),(0,l.get)(this.inputs,d).push({frame:this.frame,input:this.pollInput()}),this.broadcastInput(this.frame,v)}onRemoteInput(d,v,m){c.DEV&&p.assert.isTrue(v.isRemotePlayer(),"'player' must be remote.");const g=(0,l.get)(this.inputs,v),y=g.length===0?this.frame:g[g.length-1].frame+1;c.DEV&&p.assert.equal(d,y,"Unexpected Frame"),g.push({frame:d,input:m})}}}),"./src/netcode/rollback.ts":((u,o,r)=>{r.r(o),r.d(o,{RollbackNetcode:()=>d});var c=r("./src/utils.ts"),p=r("../node_modules/loglevel/lib/loglevel.js"),l=r("./src/debugging.ts"),f=r("../node_modules/chai/index.mjs");class h{constructor(m,g,y){this.frame=m,this.state=g,this.inputs=y}isPlayerInputPredicted(m){return(0,c.get)(this.inputs,m).isPrediction}anyInputPredicted(){for(const[m,{isPrediction:g}]of this.inputs.entries())if(g)return!0;return!1}allInputsSynced(){return!this.anyInputPredicted()}}class d{onStateSync(m,g){l.DEV&&f.assert.isFalse(this.isHost,"Only clients recieve state syncs.");let y=0;for(;this.history.length>1&&(l.DEV&&f.assert.isTrue(this.history[0].allInputsSynced()),this.history[0].frame<m);)(0,c.shift)(this.history),y++;l.DEV&&p.debug(`Cleaned up ${y} states.`),l.DEV&&f.assert.equal(this.history[0].frame,m),this.history[0].state=g,this.state.deserialize(g);for(let _=1;_<this.history.length;++_){let x=this.history[_];this.state.tick(this.getStateInputs(x.inputs)),x.state=(0,c.clone)(this.state.serialize())}l.DEV&&p.debug(`Resimulated ${this.history.length-1} states after state sync.`)}onRemoteInput(m,g,y){l.DEV&&f.assert.isTrue(g.isRemotePlayer(),"'player' must be a remote player."),l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty.");let _=(0,c.get)(this.highestFrameReceived,g)+1;if(l.DEV&&f.assert.equal(_,m),this.highestFrameReceived.set(g,_),m>this.history[this.history.length-1].frame){(0,c.get)(this.future,g).push({frame:m,input:y});return}let x=null;for(let S=0;S<this.history.length;++S)if(this.history[S].isPlayerInputPredicted(g)){x=S;break}l.DEV&&f.assert.exists(x),l.DEV&&f.assert.equal(this.history[x].frame,m);let w=this.history[x-1];this.state.deserialize(w.state);for(let S=x;S<this.history.length;++S){let E=this.history[S],D=(0,c.get)(E.inputs,g);if(l.DEV&&f.assert.isTrue(D.isPrediction),S===x)l.DEV&&f.assert.equal(E.frame,m),D.isPrediction=!1,D.input=y;else{let C=this.history[S-1],b=(0,c.get)(C.inputs,g);D.input=b.input.predictNext()}this.state.tick(this.getStateInputs(E.inputs)),E.state=(0,c.clone)(this.state.serialize())}if(l.DEV&&p.debug(`Resimulated ${this.history.length-x} states after rollback.`),this.isHost){let S=0;for(;this.history.length>=2;){let E=this.history[0],D=this.history[1];if(l.DEV&&f.assert.isTrue(E.allInputsSynced()),D.allInputsSynced()){let C=(0,c.shift)(this.history);S++,this.broadcastState(C.frame,C.state)}else break}l.DEV&&p.debug(`Cleaned up ${S} states.`)}}constructor(m,g,y,_,x,w,S,E,D,C){if(this.isHost=m,this.state=g,this.players=y,this.maxPredictedFrames=x,this.broadcastInput=D,this.pingMeasure=w,this.timestep=S,this.pollInput=E,m)if(C)this.broadcastState=C;else throw new Error("Expected a broadcast state function.");let b=new Map;for(const[M,P]of _.entries())b.set(M,{input:P,isPrediction:!1});this.history=[new h(0,(0,c.clone)(this.state.serialize()),b)],this.future=new Map,this.highestFrameReceived=new Map;for(let M of this.players)this.future.set(M,[]),this.highestFrameReceived.set(M,0)}currentFrame(){return l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.history[this.history.length-1].frame}largestFutureSize(){return Math.max(...Array.from(this.future.values()).map(m=>m.length))}predictedFrames(){for(let m=0;m<this.history.length;++m)if(!this.history[m].allInputsSynced())return this.history.length-m;return 0}shouldStall(){return this.predictedFrames()>this.maxPredictedFrames}tick(){if(l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.shouldStall())return;const m=this.history[this.history.length-1],g=new Map;for(const[y,_]of m.inputs.entries())if(y.isLocalPlayer()){let x=this.pollInput();g.set(y,{input:x,isPrediction:!1}),this.broadcastInput(m.frame+1,x)}else if((0,c.get)(this.future,y).length>0){let x=(0,c.shift)((0,c.get)(this.future,y));l.DEV&&f.assert.equal(m.frame+1,x.frame),g.set(y,{input:x.input,isPrediction:!1})}else g.set(y,{input:_.input.predictNext(),isPrediction:!0});this.state.tick(this.getStateInputs(g)),this.history.push(new h(m.frame+1,(0,c.clone)(this.state.serialize()),g))}getStateInputs(m){let g=new Map;for(const[y,{input:_}]of m.entries())g.set(y,_);return g}start(){setInterval(()=>{let m=1;this.largestFutureSize()>0&&(m=2);for(let g=0;g<m;++g)this.tick()},this.timestep)}}}),"./src/serialization/autoserialize.ts":((u,o,r)=>{r.r(o),r.d(o,{deserialize:()=>l,serialize:()=>p});var c=r("./src/serialization/serialize.ts");function p(f){const h={};for(let d of Object.keys(f))h[d]=c.serialize(f[d]);return h}function l(f,h){for(const[d,v]of Object.entries(f))h[d]=c.deserialize(f[d])}}),"./src/serialization/serialize.ts":((u,o,r)=>{r.r(o),r.d(o,{CUSTOM_TYPES:()=>c,deserialize:()=>f,registerCustomType:()=>p,serialize:()=>l});const c=[];function p(h,d,v,m){c.push({klass:h,typeName:d,serializer:v,deserializer:m})}function l(h){if(typeof h=="number"||typeof h=="string"||typeof h=="boolean"||h===null)return h;if(h===void 0)return{__type:"undefined"};if(Array.isArray(h))return h.map(l);if(typeof h=="object"){for(let v of c)if(h instanceof v.klass)return{__type:v.typeName,data:v.serializer(h)};const d={};for(let v of Object.keys(h))d[v]=l(h[v]);return d}else throw new Error("Failed to serialize unknown type.")}function f(h){if(typeof h=="number"||typeof h=="string"||typeof h=="boolean"||h===null)return h;if(Array.isArray(h))return h.map(f);if(typeof h=="object")if(h.__type){if(h.__type==="undefined")return;for(let d of c)if(h.__type===d.typeName)return d.deserializer(h.data)}else{const d={};for(let v of Object.keys(h))d[v]=f(h[v]);return d}else throw new Error("Failed to deserialize unknown type.")}}),"./src/touchcontrols.ts":((u,o,r)=>{r.r(o),r.d(o,{TouchControl:()=>c,VirtualJoystick:()=>p});class c{}class p extends c{constructor(){super(),this.value={x:0,y:0},this.base=document.createElement("div"),this.base.style.width="1.5in",this.base.style.height="1.5in",this.base.style.backgroundColor="rgba(255, 255, 255, 0.5)",this.base.style.zIndex="3",this.base.style.borderRadius="50%",this.base.style.position="absolute",this.base.style.left="10px",this.base.style.bottom="10px",this.base.style.display="none",this.nub=document.createElement("div"),this.nub.style.width="0.5in",this.nub.style.height="0.5in",this.nub.style.backgroundColor="rgba(255, 255, 255, 1.0)",this.nub.style.zIndex="4",this.nub.style.borderRadius="50%",this.nub.style.pointerEvents="none",this.nub.style.position="absolute",this.nub.style.transform="translate(-50%, -50%)",this.nub.style.display="none",document.body.appendChild(this.base),document.body.appendChild(this.nub),this.base.addEventListener("touchstart",f=>{let h=f.targetTouches[0];this.updateTouch(h)}),this.base.addEventListener("touchmove",f=>{let h=f.targetTouches[0];this.updateTouch(h)}),this.base.addEventListener("touchend",f=>{f.targetTouches[0],this.updateTouch()})}show(){this.base.style.display="inherit",this.nub.style.display="inherit",this.updateTouch()}updateTouch(f){let h=this.base.getBoundingClientRect();if(f){let d={x:2*((f.clientX-h.left)/h.width-.5),y:2*((f.clientY-h.top)/h.height-.5)},v=Math.sqrt(d.x*d.x+d.y*d.y);v>1&&(d.x=d.x/v,d.y=d.y/v),this.value={x:d.x,y:-d.y},this.nub.style.left=`${(d.x/2+.5)*h.width+h.left}px`,this.nub.style.top=`${(d.y/2+.5)*h.height+h.top}px`}else this.nub.style.left=`${.5*h.width+h.left}px`,this.nub.style.top=`${.5*h.height+h.top}px`,this.value={x:0,y:0}}getValue(){return this.value}}}),"./src/types.ts":((u,o,r)=>{r.r(o),r.d(o,{NetplayInput:()=>l,NetplayPlayer:()=>f,NetplayState:()=>p});var c=r("./src/serialization/autoserialize.ts");class p{serialize(){return c.serialize(this)}deserialize(d){c.deserialize(d,this)}}class l{predictNext(){return this}serialize(){return c.serialize(this)}deserialize(d){c.deserialize(d,this)}}class f{constructor(d,v,m){this.id=d,this.isLocal=v,this.isHost=m}isLocalPlayer(){return this.isLocal}isRemotePlayer(){return!this.isLocal}isServer(){return this.isHost}isClient(){return!this.isHost}getID(){return this.id}}}),"./src/ui/gamemenu.ts":((u,o,r)=>{r.r(o),r.d(o,{GameMenu:()=>d});var c=r("../node_modules/lit-html/development/lit-html.js"),p=r("./src/matchmaking/client.ts"),l=r("../node_modules/query-string/index.js"),f=r("../node_modules/qrcode/lib/browser.js"),h=r("../netplayjs-common/typedevent.ts");class d{connectToHost(m){this.updateState({kind:"connecting-to-host"});const g=this.matchmaker.connectPeer(m);g.on("open",()=>{this.onClientStart.emit(g),this.updateState({kind:"game-in-progress"}),g.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})}constructor(){this.state={kind:"connecting-to-server"},this.onClientStart=new h.TypedEvent,this.onHostStart=new h.TypedEvent,this.root=this.createRootElement(),this.gameURL=window.location.href.split("#")[0];const m=l.parse(window.location.hash),g=m.server||this.getLocalStorageServerOverride()||p.DEFAULT_SERVER_URL;this.matchmaker=new p.MatchmakingClient(g),this.matchmaker.onRegistered.once(()=>{if(m.room){const y=m.room;this.connectToHost(y)}else{const y=this.matchmaker.clientID,_=this.getJoinURL(y),x=document.createElement("canvas");f.toCanvas(x,_),this.updateState({kind:"registered",clientID:y,joinURL:_,qrCanvas:x}),this.startHostListening()}}),this.render()}startHostListening(){this.hostListeningHandle=this.matchmaker.onConnection.on(m=>{m.on("open",()=>{this.onHostStart.emit(m),this.updateState({kind:"game-in-progress"}),m.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})})}stopHostListening(){this.hostListeningHandle.dispose()}startMatchmaking(){this.stopHostListening(),this.matchmaker.sendMatchRequest(this.gameURL,2,2),this.updateState({kind:"searching-for-matches"}),this.matchmaker.onHostMatch.once(m=>{this.updateState({kind:"hosting-public-match"}),this.startHostListening()}),this.matchmaker.onJoinMatch.once(m=>{this.connectToHost(m.hostID)})}updateState(m){this.state=m,this.render()}getLocalStorageServerOverride(){try{return window.localStorage.getItem("NETPLAYJS_SERVER_OVERRIDE")}catch{return null}}getJoinURL(m){let g={room:m};return this.matchmaker.serverURL!==p.DEFAULT_SERVER_URL&&(g.server=this.matchmaker.serverURL),`${this.gameURL}#${l.stringify(g)}`}centeredText(m){return c.html`<div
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
      `,this.root),this.state.kind==="game-in-progress"?this.root.style.display="none":this.root.style.display="inherit"}createRootElement(){const m=document.createElement("div");return m.style.zIndex="1",m.style.position="absolute",m.style.backgroundColor="white",m.style.padding="10px",m.style.left="50%",m.style.top="50%",m.style.boxShadow="0px 0px 10px black",m.style.transform="translate(-50%, -50%)",m.style.boxSizing="border-box",m.style.borderRadius="5px",m.style.width="960px",m.style.height="400px",m.style.maxWidth="95%",m.style.maxHeight="95%",m.style.fontFamily="sans-serif",document.body.appendChild(m),m}}}),"./src/utils.ts":((u,o,r)=>{r.r(o),r.d(o,{clone:()=>p,createElementFromHTML:()=>f,get:()=>c,shift:()=>l});function c(h,d){let v=h.get(d);if(v!==void 0)return v;throw new Error(`Key ${String(d)} not in Map ${h.toString()}`)}function p(h){return JSON.parse(JSON.stringify(h))}function l(h){let d=h.shift();if(d!==void 0)return d;throw new Error(`Shift returned undefined from Array ${h.toString()}`)}function f(h){const d=document.createElement("div");return d.innerHTML=h,d.firstChild}}),"./src/vec2.ts":((u,o,r)=>{r.r(o),r.d(o,{Vec2:()=>p});var c=r("./src/serialization/serialize.ts");class p{constructor(f=0,h=0){this.x=f,this.y=h}multiplyScalar(f){return new p(this.x*f,this.y*f)}add(f){return new p(this.x+f.x,this.y+f.y)}subtract(f){return new p(this.x-f.x,this.y-f.y)}}c.registerCustomType(p,"netplayjs.Vec2",l=>[l.x,l.y],l=>new p(l[0],l[1]))}),"./src/wrappers/gamewrapper.ts":((u,o,r)=>{r.r(o),r.d(o,{GameWrapper:()=>m});var c=r("./src/defaultinput.ts"),p=r("./src/types.ts"),l=r("../node_modules/loglevel/lib/loglevel.js"),f=r("../node_modules/chai/index.mjs"),h=r("../node_modules/lit-html/development/lit-html.js"),d=r("./src/ui/gamemenu.ts"),v=function(g,y,_,x){function w(S){return S instanceof _?S:new _(function(E){E(S)})}return new(_||(_=Promise))(function(S,E){function D(M){try{b(x.next(M))}catch(P){E(P)}}function C(M){try{b(x.throw(M))}catch(P){E(P)}}function b(M){M.done?S(M.value):w(M.value).then(D,C)}b((x=x.apply(g,y||[])).next())})};class m{isChannelOrdered(y){return y.ordered}isChannelReliable(y){return y.maxPacketLifeTime===null&&y.maxRetransmits===null}checkChannel(y){f.assert.isTrue(this.isChannelOrdered(y),"Data Channel must be ordered."),f.assert.isTrue(this.isChannelReliable(y),"Channel must be reliable.")}constructor(y){if(this.gameClass=y,this.canvas=document.createElement("canvas"),this.canvas.width=y.canvasSize.width,this.canvas.height=y.canvasSize.height,this.canvas.style.backgroundColor="black",this.canvas.style.position="absolute",this.canvas.style.zIndex="0",this.canvas.style.boxShadow="0px 0px 10px black",this.resize(),window.addEventListener("resize",()=>this.resize()),document.body.appendChild(this.canvas),this.stats=document.createElement("div"),this.stats.style.zIndex="1",this.stats.style.position="absolute",this.stats.style.backgroundColor="rgba(0, 0, 0, 0.5)",this.stats.style.color="white",this.stats.style.padding="5px",this.stats.style.display="none",document.body.appendChild(this.stats),this.playerPausedIndicator=(()=>{const _=document.createElement("div");return _.style.zIndex="1",_.style.position="absolute",_.style.backgroundColor="rgba(0, 0, 0, 0.5)",_.style.color="white",_.style.padding="10px",_.style.left="50%",_.style.top="50%",_.style.transform="translate(-50%, -50%)",_.style.boxSizing="border-box",_.style.fontFamily="sans-serif",_.innerHTML=`
      <p align="center" style="margin: 3px">The other player has minimized or hidden their tab.</p>
      <p align="center" style="margin: 3px">The game may run slowly until they return.</p>
      `,_.style.display="none",document.body.appendChild(_),_})(),this.gameClass.touchControls&&window.navigator.userAgent.toLowerCase().includes("mobile"))for(let[_,x]of Object.entries(this.gameClass.touchControls))x.show();this.inputReader=new c.DefaultInputReader(document.body,this.canvas,this.gameClass.pointerLock||!1,this.gameClass.touchControls||{})}calculateLayout(y,_){const x=y.width/_.width,w=y.height/_.height,S=_.width*w>=y.width,E=S?x:w;let D=_.width*E,C=_.height*E,b=0,M=0;return S?M=y.height/2-C/2:b=y.width/2-D/2,{width:D,height:C,left:b,top:M}}resize(){const y=this.calculateLayout({width:window.innerWidth,height:window.innerHeight},this.gameClass.canvasSize);l.debug("Calculating new layout: %o",y),this.canvas.style.width=`${y.width}px`,this.canvas.style.height=`${y.height}px`,this.canvas.style.top=`${y.top}px`,this.canvas.style.left=`${y.left}px`}start(){return v(this,void 0,void 0,function*(){const y=new d.GameMenu;y.onClientStart.once(_=>{const x=[new p.NetplayPlayer(0,!1,!0),new p.NetplayPlayer(1,!0,!1)];this.watchRTCStats(_.peerConnection),this.startClient(x,_),this.startVisibilityWatcher(_)}),y.onHostStart.once(_=>{const x=[new p.NetplayPlayer(0,!0,!0),new p.NetplayPlayer(1,!1,!1)];this.watchRTCStats(_.peerConnection),this.startHost(x,_),this.startVisibilityWatcher(_)})})}startVisibilityWatcher(y){y.send({type:"visibility-state",value:document.visibilityState}),document.addEventListener("visibilitychange",()=>{l.debug(`My visibility state changed to: ${document.visibilityState}.`),y.send({type:"visibility-state",value:document.visibilityState})}),y.on("data",_=>{_.type==="visibility-state"&&(_.value==="hidden"?this.playerPausedIndicator.style.display="inherit":this.playerPausedIndicator.style.display="none")})}renderRTCStats(y){return h.html`
      <details>
        <summary>WebRTC Stats</summary>
        ${[...y.values()].map(_=>h.html`<div style="margin-left: 10px;">
            <details>
              <summary>${_.type}</summary>
              ${Object.entries(_).map(([x,w])=>{if(x!=="type")return h.html`<div style="margin-left: 10px;">${x}: ${_[x]}</div>`})}
            </details>
          </div>`)}
      </details>
    `}watchRTCStats(y){return v(this,void 0,void 0,function*(){const _=yield y.getStats();this.rtcStats=this.renderRTCStats(_),setTimeout(()=>v(this,void 0,void 0,function*(){yield this.watchRTCStats(y)}),1e3)})}}}),"./src/wrappers/localwrapper.ts":((u,o,r)=>{r.r(o),r.d(o,{LocalWrapper:()=>l});var c=r("./src/defaultinput.ts"),p=r("./src/types.ts");class l{getPlayers(h){return h==0?[new p.NetplayPlayer(0,!0,!0),new p.NetplayPlayer(1,!1,!1)]:[new p.NetplayPlayer(0,!1,!0),new p.NetplayPlayer(1,!0,!1)]}constructor(h){this.instances=[],this.gameClass=h,document.body.style.padding="5px";for(let d=0;d<2;++d){const v=document.createElement("canvas");v.width=h.canvasSize.width,v.height=h.canvasSize.height,v.tabIndex=0,v.style.backgroundColor="black",v.style.boxShadow="0px 0px 10px black",v.style.margin="5px",document.body.appendChild(v);const m=new c.DefaultInputReader(v,v,this.gameClass.pointerLock||!1,{}),g=this.getPlayers(d),y=new this.gameClass(v,g);this.instances.push({canvas:v,inputReader:m,game:y,players:g})}}start(){let h=performance.now(),d=v=>{if(v>=h+this.gameClass.timestep){let m=this.instances.map(g=>g.inputReader.getInput());for(let g of this.instances){let y=new Map;g.players.forEach((_,x)=>{y.set(_,m[x])}),g.game.tick(y),g.game.draw(g.canvas)}}requestAnimationFrame(d)};requestAnimationFrame(d)}}}),"./src/wrappers/lockstepwrapper.ts":((u,o,r)=>{r.r(o),r.d(o,{LockstepWrapper:()=>m});var c=r("./src/defaultinput.ts"),p=r("./src/ewmasd.ts"),l=r("./src/netcode/lockstep.ts"),f=r("../node_modules/loglevel/lib/loglevel.js"),h=r("./src/wrappers/gamewrapper.ts"),d=r("../node_modules/chai/index.mjs");const v=100;class m extends h.GameWrapper{constructor(y){super(y),this.pingMeasure=new p.default(.2)}getStateSyncPeriod(){return this.gameClass.deterministic?0:1}startHost(y,_){var x;(0,d.assert)(((x=_.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),f.info("Starting a lockstep host."),this.game=new this.gameClass(this.canvas,y),this.lockstepNetcode=new l.LockstepNetcode(!0,this.game,y,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(w,S)=>{_.send({type:"input",frame:w,input:S.serialize()})},(w,S)=>{_.send({type:"state",frame:w,state:S})}),_.on("data",w=>{if(w.type==="input"){let S=new c.DefaultInput;S.deserialize(w.input),this.lockstepNetcode.onRemoteInput(w.frame,y[1],S)}else w.type=="ping-req"?_.send({type:"ping-resp",sent_time:w.sent_time}):w.type=="ping-resp"&&this.pingMeasure.update(Date.now()-w.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{_.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startClient(y,_){var x;(0,d.assert)(((x=_.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),f.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,y),this.lockstepNetcode=new l.LockstepNetcode(!1,this.game,y,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(w,S)=>{_.send({type:"input",frame:w,input:S.serialize()})}),_.on("data",w=>{if(w.type==="input"){let S=new c.DefaultInput;S.deserialize(w.input),this.lockstepNetcode.onRemoteInput(w.frame,y[0],S)}else w.type==="state"?this.lockstepNetcode.onStateSync(w.frame,w.state):w.type=="ping-req"?_.send({type:"ping-resp",sent_time:w.sent_time}):w.type=="ping-resp"&&this.pingMeasure.update(Date.now()-w.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{_.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.lockstepNetcode.start();let y=_=>{this.game.draw(this.canvas),this.stats.innerHTML=`
      <div>Netcode Algorithm: Lockstep</div>
      <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
      <div>Frame Number: ${this.lockstepNetcode.frame}</div>
      <div>Missed Frames: ${this.lockstepNetcode.missedFrames}</div>

      <div>State Syncs: ${this.lockstepNetcode.stateSyncsSent} sent, ${this.lockstepNetcode.stateSyncsReceived} received</div>
      `,requestAnimationFrame(y)};requestAnimationFrame(y)}}}),"./src/wrappers/rollbackwrapper.ts":((u,o,r)=>{r.r(o),r.d(o,{RollbackWrapper:()=>g});var c=r("./src/defaultinput.ts"),p=r("./src/ewmasd.ts"),l=r("../node_modules/loglevel/lib/loglevel.js"),f=r("./src/wrappers/gamewrapper.ts"),h=r("./src/netcode/rollback.ts"),d=r("../node_modules/chai/index.mjs"),v=r("../node_modules/lit-html/development/lit-html.js");const m=100;class g extends f.GameWrapper{constructor(_){super(_),this.pingMeasure=new p.default(.2)}getInitialInputs(_){let x=new Map;for(let w of _)x.set(w,new c.DefaultInput);return x}startHost(_,x){var w;(0,d.assert)(((w=x.dataChannel)===null||w===void 0?void 0:w.readyState)==="open","DataChannel must be open."),l.info("Starting a lcokstep host."),this.game=new this.gameClass(this.canvas,_),this.rollbackNetcode=new h.RollbackNetcode(!0,this.game,_,this.getInitialInputs(_),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(S,E)=>{x.send({type:"input",frame:S,input:E.serialize()})},(S,E)=>{x.send({type:"state",frame:S,state:E})}),x.on("data",S=>{if(S.type==="input"){let E=new c.DefaultInput;E.deserialize(S.input),this.rollbackNetcode.onRemoteInput(S.frame,_[1],E)}else S.type=="ping-req"?x.send({type:"ping-resp",sent_time:S.sent_time}):S.type=="ping-resp"&&this.pingMeasure.update(Date.now()-S.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startClient(_,x){var w;(0,d.assert)(((w=x.dataChannel)===null||w===void 0?void 0:w.readyState)==="open","DataChannel must be open."),l.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,_),this.rollbackNetcode=new h.RollbackNetcode(!1,this.game,_,this.getInitialInputs(_),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(S,E)=>{x.send({type:"input",frame:S,input:E.serialize()})}),x.on("data",S=>{if(S.type==="input"){let E=new c.DefaultInput;E.deserialize(S.input),this.rollbackNetcode.onRemoteInput(S.frame,_[0],E)}else S.type==="state"?this.rollbackNetcode.onStateSync(S.frame,S.state):S.type=="ping-req"?x.send({type:"ping-resp",sent_time:S.sent_time}):S.type=="ping-resp"&&this.pingMeasure.update(Date.now()-S.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.rollbackNetcode.start();let _=x=>{this.game.draw(this.canvas);const w=v.html`
        <div>Netcode Algorithm: Rollback</div>
        <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
        <div>History Size: ${this.rollbackNetcode.history.length}</div>
        <div>Frame Number: ${this.rollbackNetcode.currentFrame()}</div>
        <div>Largest Future Size: ${this.rollbackNetcode.largestFutureSize()}</div>
        <div>Predicted Frames: ${this.rollbackNetcode.predictedFrames()}</div>
        <div title="If true, then the other player is running slow, so we wait for them.">Stalling: ${this.rollbackNetcode.shouldStall()}</div>
        ${this.rtcStats}`;v.render(w,this.stats),requestAnimationFrame(_)};requestAnimationFrame(_)}}}),"../netplayjs-common/typedevent.ts":((u,o,r)=>{r.r(o),r.d(o,{TypedEvent:()=>c});class c{constructor(){this.listeners=[],this.listenersOncer=[],this.on=l=>(this.listeners.push(l),{dispose:()=>this.off(l)}),this.once=l=>{this.listenersOncer.push(l)},this.off=l=>{var f=this.listeners.indexOf(l);f>-1&&this.listeners.splice(f,1)},this.emit=l=>{if(this.listeners.forEach(f=>f(l)),this.listenersOncer.length>0){const f=this.listenersOncer;this.listenersOncer=[],f.forEach(h=>h(l))}},this.pipe=l=>this.on(f=>l.emit(f))}}}),"../node_modules/type-detect/type-detect.js":(function(u,o,r){(function(c,p){u.exports=p()})(this,(function(){var c=typeof Promise=="function",p=typeof self=="object"?self:r.g,l=typeof Symbol<"u",f=typeof Map<"u",h=typeof Set<"u",d=typeof WeakMap<"u",v=typeof WeakSet<"u",m=typeof DataView<"u",g=l&&typeof Symbol.iterator<"u",y=l&&typeof Symbol.toStringTag<"u",_=h&&typeof Set.prototype.entries=="function",x=f&&typeof Map.prototype.entries=="function",w=_&&Object.getPrototypeOf(new Set().entries()),S=x&&Object.getPrototypeOf(new Map().entries()),E=g&&typeof Array.prototype[Symbol.iterator]=="function",D=E&&Object.getPrototypeOf([][Symbol.iterator]()),C=g&&typeof String.prototype[Symbol.iterator]=="function",b=C&&Object.getPrototypeOf(""[Symbol.iterator]()),M=8,P=-1;function U(O){var A=typeof O;if(A!=="object")return A;if(O===null)return"null";if(O===p)return"global";if(Array.isArray(O)&&(y===!1||!(Symbol.toStringTag in O)))return"Array";if(typeof window=="object"&&window!==null){if(typeof window.location=="object"&&O===window.location)return"Location";if(typeof window.document=="object"&&O===window.document)return"Document";if(typeof window.navigator=="object"){if(typeof window.navigator.mimeTypes=="object"&&O===window.navigator.mimeTypes)return"MimeTypeArray";if(typeof window.navigator.plugins=="object"&&O===window.navigator.plugins)return"PluginArray"}if((typeof window.HTMLElement=="function"||typeof window.HTMLElement=="object")&&O instanceof window.HTMLElement){if(O.tagName==="BLOCKQUOTE")return"HTMLQuoteElement";if(O.tagName==="TD")return"HTMLTableDataCellElement";if(O.tagName==="TH")return"HTMLTableHeaderCellElement"}}var R=y&&O[Symbol.toStringTag];if(typeof R=="string")return R;var F=Object.getPrototypeOf(O);return F===RegExp.prototype?"RegExp":F===Date.prototype?"Date":c&&F===Promise.prototype?"Promise":h&&F===Set.prototype?"Set":f&&F===Map.prototype?"Map":v&&F===WeakSet.prototype?"WeakSet":d&&F===WeakMap.prototype?"WeakMap":m&&F===DataView.prototype?"DataView":f&&F===S?"Map Iterator":h&&F===w?"Set Iterator":E&&F===D?"Array Iterator":C&&F===b?"String Iterator":F===null?"Object":Object.prototype.toString.call(O).slice(M,P)}return U}))}),"?9a07":(()=>{}),"../node_modules/chai/index.mjs":((u,o,r)=>{r.r(o),r.d(o,{Assertion:()=>f,AssertionError:()=>h,assert:()=>y,config:()=>v,core:()=>_,default:()=>x,expect:()=>p,should:()=>g,use:()=>m,util:()=>d,version:()=>l});var c=r("../node_modules/chai/index.js");const p=c.expect,l=c.version,f=c.Assertion,h=c.AssertionError,d=c.util,v=c.config,m=c.use,g=c.should,y=c.assert,_=c.core,x=c}),"../node_modules/eventemitter3/index.mjs":((u,o,r)=>{r.r(o),r.d(o,{EventEmitter:()=>c,default:()=>p});var c=r("../node_modules/eventemitter3/index.js");const p=c}),"../node_modules/lit-html/development/lit-html.js":((u,o,r)=>{r.r(o),r.d(o,{_$LH:()=>G,html:()=>me,noChange:()=>we,nothing:()=>Se,render:()=>be,svg:()=>Ie});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var c,p,l,f;const h=window,d=Me=>{h.emitLitDebugLogEvents&&h.dispatchEvent(new CustomEvent("lit-debug",{detail:Me}))};let v=0,m;(c=h.litIssuedWarnings)!==null&&c!==void 0||(h.litIssuedWarnings=new Set),m=(Me,j)=>{j+=Me?` See https://lit.dev/msg/${Me} for more information.`:"",h.litIssuedWarnings.has(j)||(console.warn(j),h.litIssuedWarnings.add(j))},m("dev-mode","Lit is in dev mode. Not recommended for production!");const g=!((p=h.ShadyDOM)===null||p===void 0)&&p.inUse&&((l=h.ShadyDOM)===null||l===void 0?void 0:l.noPatch)===!0?h.ShadyDOM.wrap:Me=>Me,y=h.trustedTypes,_=y?y.createPolicy("lit-html",{createHTML:Me=>Me}):void 0,x=Me=>Me,w=(Me,j,ge)=>x,S=Me=>{if(Re!==w)throw new Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");Re=Me},E=()=>{Re=w},D=(Me,j,ge)=>Re(Me,j,ge),C="$lit$",b=`lit$${String(Math.random()).slice(9)}$`,M="?"+b,P=`<${M}>`,U=document,O=()=>U.createComment(""),A=Me=>Me===null||typeof Me!="object"&&typeof Me!="function",R=Array.isArray,F=Me=>R(Me)||typeof(Me==null?void 0:Me[Symbol.iterator])=="function",z=`[ 	
\f\r]`,W=`[^ 	
\f\r"'\`<>=]`,re=`[^\\s"'>=/]`,ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,te=1,le=2,se=3,pe=/-->/g,k=/>/g,$=new RegExp(`>|${z}(?:(${re}+)(${z}*=${z}*(?:${W}|("|')|))|$)`,"g"),oe=0,ue=1,ve=2,B=3,N=/'/g,T=/"/g,K=/^(?:script|style|textarea|title)$/i,Y=1,q=2,ee=1,ne=2,Q=3,L=4,I=5,X=6,ie=7,fe=Me=>(j,...ge)=>(j.some(Te=>Te===void 0)&&console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`),{_$litType$:Me,strings:j,values:ge}),me=fe(Y),Ie=fe(q),we=Symbol.for("lit-noChange"),Se=Symbol.for("lit-nothing"),Oe=new WeakMap,Ee=U.createTreeWalker(U,129,null,!1);let Re=w;const Ge=(Me,j)=>{const ge=Me.length-1,Te=[];let De=j===q?"<svg>":"",He,Fe=ae;for(let qe=0;qe<ge;qe++){const st=Me[qe];let Tt=-1,Mt,dt=0,wt;for(;dt<st.length&&(Fe.lastIndex=dt,wt=Fe.exec(st),wt!==null);)if(dt=Fe.lastIndex,Fe===ae){if(wt[te]==="!--")Fe=pe;else if(wt[te]!==void 0)Fe=k;else if(wt[le]!==void 0)K.test(wt[le])&&(He=new RegExp(`</${wt[le]}`,"g")),Fe=$;else if(wt[se]!==void 0)throw new Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else Fe===$?wt[oe]===">"?(Fe=He??ae,Tt=-1):wt[ue]===void 0?Tt=-2:(Tt=Fe.lastIndex-wt[ve].length,Mt=wt[ue],Fe=wt[B]===void 0?$:wt[B]==='"'?T:N):Fe===T||Fe===N?Fe=$:Fe===pe||Fe===k?Fe=ae:(Fe=$,He=void 0);console.assert(Tt===-1||Fe===$||Fe===N||Fe===T,"unexpected parse state B");const Si=Fe===$&&Me[qe+1].startsWith("/>")?" ":"";De+=Fe===ae?st+P:Tt>=0?(Te.push(Mt),st.slice(0,Tt)+C+st.slice(Tt)+b+Si):st+b+(Tt===-2?(Te.push(void 0),qe):Si)}const at=De+(Me[ge]||"<?>")+(j===q?"</svg>":"");if(!Array.isArray(Me)||!Me.hasOwnProperty("raw")){let qe="invalid template strings array";throw qe=`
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
`),new Error(qe)}return[_!==void 0?_.createHTML(at):at,Te]};class We{constructor({strings:j,["_$litType$"]:ge},Te){this.parts=[];let De,He=0,Fe=0;const at=j.length-1,qe=this.parts,[st,Tt]=Ge(j,ge);if(this.el=We.createElement(st,Te),Ee.currentNode=this.el.content,ge===q){const Mt=this.el.content,dt=Mt.firstChild;dt.remove(),Mt.append(...dt.childNodes)}for(;(De=Ee.nextNode())!==null&&qe.length<at;){if(De.nodeType===1){{const Mt=De.localName;if(/^(?:textarea|template)$/i.test(Mt)&&De.innerHTML.includes(b)){const dt=`Expressions are not supported inside \`${Mt}\` elements. See https://lit.dev/msg/expression-in-${Mt} for more information.`;if(Mt==="template")throw new Error(dt);m("",dt)}}if(De.hasAttributes()){const Mt=[];for(const dt of De.getAttributeNames())if(dt.endsWith(C)||dt.startsWith(b)){const wt=Tt[Fe++];if(Mt.push(dt),wt!==void 0){const br=De.getAttribute(wt.toLowerCase()+C).split(b),wi=/([.?@])?(.*)/.exec(wt);qe.push({type:ee,index:He,name:wi[2],strings:br,ctor:wi[1]==="."?H:wi[1]==="?"?_e:wi[1]==="@"?de:Ce})}else qe.push({type:X,index:He})}for(const dt of Mt)De.removeAttribute(dt)}if(K.test(De.tagName)){const Mt=De.textContent.split(b),dt=Mt.length-1;if(dt>0){De.textContent=y?y.emptyScript:"";for(let wt=0;wt<dt;wt++)De.append(Mt[wt],O()),Ee.nextNode(),qe.push({type:ne,index:++He});De.append(Mt[dt],O())}}}else if(De.nodeType===8)if(De.data===M)qe.push({type:ne,index:He});else{let dt=-1;for(;(dt=De.data.indexOf(b,dt+1))!==-1;)qe.push({type:ie,index:He}),dt+=b.length-1}He++}d==null||d({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:j})}static createElement(j,ge){const Te=U.createElement("template");return Te.innerHTML=j,Te}}function Le(Me,j,ge=Me,Te){var De,He,Fe,at;if(j===we)return j;let qe=Te!==void 0?(De=ge.__directives)===null||De===void 0?void 0:De[Te]:ge.__directive;const st=A(j)?void 0:j._$litDirective$;return(qe==null?void 0:qe.constructor)!==st&&((He=qe==null?void 0:qe._$notifyDirectiveConnectionChanged)===null||He===void 0||He.call(qe,!1),st===void 0?qe=void 0:(qe=new st(Me),qe._$initialize(Me,ge,Te)),Te!==void 0?((Fe=(at=ge).__directives)!==null&&Fe!==void 0?Fe:at.__directives=[])[Te]=qe:ge.__directive=qe),qe!==void 0&&(j=Le(Me,qe._$resolve(Me,j.values),qe,Te)),j}class Ye{constructor(j,ge){this._parts=[],this._$disconnectableChildren=void 0,this._$template=j,this._$parent=ge}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(j){var ge;const{el:{content:Te},parts:De}=this._$template,He=((ge=j==null?void 0:j.creationScope)!==null&&ge!==void 0?ge:U).importNode(Te,!0);Ee.currentNode=He;let Fe=Ee.nextNode(),at=0,qe=0,st=De[0];for(;st!==void 0;){if(at===st.index){let Tt;st.type===ne?Tt=new Xe(Fe,Fe.nextSibling,this,j):st.type===ee?Tt=new st.ctor(Fe,st.name,st.strings,this,j):st.type===X&&(Tt=new Ne(Fe,this,j)),this._parts.push(Tt),st=De[++qe]}at!==(st==null?void 0:st.index)&&(Fe=Ee.nextNode(),at++)}return He}_update(j){let ge=0;for(const Te of this._parts)Te!==void 0&&(d==null||d({kind:"set part",part:Te,value:j[ge],valueIndex:ge,values:j,templateInstance:this}),Te.strings!==void 0?(Te._$setValue(j,Te,ge),ge+=Te.strings.length-2):Te._$setValue(j[ge])),ge++}}class Xe{constructor(j,ge,Te,De){var He;this.type=ne,this._$committedValue=Se,this._$disconnectableChildren=void 0,this._$startNode=j,this._$endNode=ge,this._$parent=Te,this.options=De,this.__isConnected=(He=De==null?void 0:De.isConnected)!==null&&He!==void 0?He:!0,this._textSanitizer=void 0}get _$isConnected(){var j,ge;return(ge=(j=this._$parent)===null||j===void 0?void 0:j._$isConnected)!==null&&ge!==void 0?ge:this.__isConnected}get parentNode(){let j=g(this._$startNode).parentNode;const ge=this._$parent;return ge!==void 0&&(j==null?void 0:j.nodeType)===11&&(j=ge.parentNode),j}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(j,ge=this){var Te;if(this.parentNode===null)throw new Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(j=Le(this,j,ge),A(j))j===Se||j==null||j===""?(this._$committedValue!==Se&&(d==null||d({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear()),this._$committedValue=Se):j!==this._$committedValue&&j!==we&&this._commitText(j);else if(j._$litType$!==void 0)this._commitTemplateResult(j);else if(j.nodeType!==void 0){if(((Te=this.options)===null||Te===void 0?void 0:Te.host)===j){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",j,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(j)}else F(j)?this._commitIterable(j):this._commitText(j)}_insert(j){return g(g(this._$startNode).parentNode).insertBefore(j,this._$endNode)}_commitNode(j){var ge;if(this._$committedValue!==j){if(this._$clear(),Re!==w){const Te=(ge=this._$startNode.parentNode)===null||ge===void 0?void 0:ge.nodeName;if(Te==="STYLE"||Te==="SCRIPT"){let De="Forbidden";throw Te==="STYLE"?De="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and make do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.":De="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.",new Error(De)}}d==null||d({kind:"commit node",start:this._$startNode,parent:this._$parent,value:j,options:this.options}),this._$committedValue=this._insert(j)}}_commitText(j){if(this._$committedValue!==Se&&A(this._$committedValue)){const ge=g(this._$startNode).nextSibling;this._textSanitizer===void 0&&(this._textSanitizer=D(ge,"data","property")),j=this._textSanitizer(j),d==null||d({kind:"commit text",node:ge,value:j,options:this.options}),ge.data=j}else{const ge=U.createTextNode("");this._commitNode(ge),this._textSanitizer===void 0&&(this._textSanitizer=D(ge,"data","property")),j=this._textSanitizer(j),d==null||d({kind:"commit text",node:ge,value:j,options:this.options}),ge.data=j}this._$committedValue=j}_commitTemplateResult(j){var ge;const{values:Te,["_$litType$"]:De}=j,He=typeof De=="number"?this._$getTemplate(j):(De.el===void 0&&(De.el=We.createElement(De.h,this.options)),De);if(((ge=this._$committedValue)===null||ge===void 0?void 0:ge._$template)===He)d==null||d({kind:"template updating",template:He,instance:this._$committedValue,parts:this._$committedValue._parts,options:this.options,values:Te}),this._$committedValue._update(Te);else{const Fe=new Ye(He,this),at=Fe._clone(this.options);d==null||d({kind:"template instantiated",template:He,instance:Fe,parts:Fe._parts,options:this.options,fragment:at,values:Te}),Fe._update(Te),d==null||d({kind:"template instantiated and updated",template:He,instance:Fe,parts:Fe._parts,options:this.options,fragment:at,values:Te}),this._commitNode(at),this._$committedValue=Fe}}_$getTemplate(j){let ge=Oe.get(j.strings);return ge===void 0&&Oe.set(j.strings,ge=new We(j)),ge}_commitIterable(j){R(this._$committedValue)||(this._$committedValue=[],this._$clear());const ge=this._$committedValue;let Te=0,De;for(const He of j)Te===ge.length?ge.push(De=new Xe(this._insert(O()),this._insert(O()),this,this.options)):De=ge[Te],De._$setValue(He),Te++;Te<ge.length&&(this._$clear(De&&g(De._$endNode).nextSibling,Te),ge.length=Te)}_$clear(j=g(this._$startNode).nextSibling,ge){var Te;for((Te=this._$notifyConnectionChanged)===null||Te===void 0||Te.call(this,!1,!0,ge);j&&j!==this._$endNode;){const De=g(j).nextSibling;g(j).remove(),j=De}}setConnected(j){var ge;if(this._$parent===void 0)this.__isConnected=j,(ge=this._$notifyConnectionChanged)===null||ge===void 0||ge.call(this,j);else throw new Error("part.setConnected() may only be called on a RootPart returned from render().")}}class Ce{constructor(j,ge,Te,De,He){this.type=ee,this._$committedValue=Se,this._$disconnectableChildren=void 0,this.element=j,this.name=ge,this._$parent=De,this.options=He,Te.length>2||Te[0]!==""||Te[1]!==""?(this._$committedValue=new Array(Te.length-1).fill(new String),this.strings=Te):this._$committedValue=Se,this._sanitizer=void 0}get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}_$setValue(j,ge=this,Te,De){const He=this.strings;let Fe=!1;if(He===void 0)j=Le(this,j,ge,0),Fe=!A(j)||j!==this._$committedValue&&j!==we,Fe&&(this._$committedValue=j);else{const at=j;j=He[0];let qe,st;for(qe=0;qe<He.length-1;qe++)st=Le(this,at[Te+qe],ge,qe),st===we&&(st=this._$committedValue[qe]),Fe||(Fe=!A(st)||st!==this._$committedValue[qe]),st===Se?j=Se:j!==Se&&(j+=(st??"")+He[qe+1]),this._$committedValue[qe]=st}Fe&&!De&&this._commitValue(j)}_commitValue(j){j===Se?g(this.element).removeAttribute(this.name):(this._sanitizer===void 0&&(this._sanitizer=Re(this.element,this.name,"attribute")),j=this._sanitizer(j??""),d==null||d({kind:"commit attribute",element:this.element,name:this.name,value:j,options:this.options}),g(this.element).setAttribute(this.name,j??""))}}class H extends Ce{constructor(){super(...arguments),this.type=Q}_commitValue(j){this._sanitizer===void 0&&(this._sanitizer=Re(this.element,this.name,"property")),j=this._sanitizer(j),d==null||d({kind:"commit property",element:this.element,name:this.name,value:j,options:this.options}),this.element[this.name]=j===Se?void 0:j}}const Ae=y?y.emptyScript:"";class _e extends Ce{constructor(){super(...arguments),this.type=L}_commitValue(j){d==null||d({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(j&&j!==Se),options:this.options}),j&&j!==Se?g(this.element).setAttribute(this.name,Ae):g(this.element).removeAttribute(this.name)}}class de extends Ce{constructor(j,ge,Te,De,He){if(super(j,ge,Te,De,He),this.type=I,this.strings!==void 0)throw new Error(`A \`<${j.localName}>\` has a \`@${ge}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(j,ge=this){var Te;if(j=(Te=Le(this,j,ge,0))!==null&&Te!==void 0?Te:Se,j===we)return;const De=this._$committedValue,He=j===Se&&De!==Se||j.capture!==De.capture||j.once!==De.once||j.passive!==De.passive,Fe=j!==Se&&(De===Se||He);d==null||d({kind:"commit event listener",element:this.element,name:this.name,value:j,options:this.options,removeListener:He,addListener:Fe,oldListener:De}),He&&this.element.removeEventListener(this.name,this,De),Fe&&this.element.addEventListener(this.name,this,j),this._$committedValue=j}handleEvent(j){var ge,Te;typeof this._$committedValue=="function"?this._$committedValue.call((Te=(ge=this.options)===null||ge===void 0?void 0:ge.host)!==null&&Te!==void 0?Te:this.element,j):this._$committedValue.handleEvent(j)}}class Ne{constructor(j,ge,Te){this.element=j,this.type=X,this._$disconnectableChildren=void 0,this._$parent=ge,this.options=Te}get _$isConnected(){return this._$parent._$isConnected}_$setValue(j){d==null||d({kind:"commit to element binding",element:this.element,value:j,options:this.options}),Le(this,j)}}const G={_boundAttributeSuffix:C,_marker:b,_markerMatch:M,_HTML_RESULT:Y,_getTemplateHtml:Ge,_TemplateInstance:Ye,_isIterable:F,_resolveDirective:Le,_ChildPart:Xe,_AttributePart:Ce,_BooleanAttributePart:_e,_EventPart:de,_PropertyPart:H,_ElementPart:Ne},Z=h.litHtmlPolyfillSupportDevMode;Z==null||Z(We,Xe),((f=h.litHtmlVersions)!==null&&f!==void 0?f:h.litHtmlVersions=[]).push("2.7.0"),h.litHtmlVersions.length>1&&m("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.");const be=(Me,j,ge)=>{var Te,De;if(j==null)throw new TypeError(`The container to render into may not be ${j}`);const He=v++,Fe=(Te=ge==null?void 0:ge.renderBefore)!==null&&Te!==void 0?Te:j;let at=Fe._$litPart$;if(d==null||d({kind:"begin render",id:He,value:Me,container:j,options:ge,part:at}),at===void 0){const qe=(De=ge==null?void 0:ge.renderBefore)!==null&&De!==void 0?De:null;Fe._$litPart$=at=new Xe(j.insertBefore(O(),qe),qe,void 0,ge??{})}return at._$setValue(Me),d==null||d({kind:"end render",id:He,value:Me,container:j,options:ge,part:at}),at};be.setSanitizer=S,be.createSanitizer=D,be._testOnlyClearSanitizerFactoryDoNotCallOrElse=E}),"./package.json":(u=>{u.exports=JSON.parse(`{"name":"netplayjs","version":"0.4.0","main":"dist/netplay.js","types":"./dist/types/index.d.ts","description":"A framework for making P2P multiplayer games in Javascript.","repository":{"type":"git","url":"https://github.com/rameshvarun/netplayjs.git"},"keywords":["multiplayer","webrtc","typescript","p2p","javascript","rtc"],"homepage":"https://rameshvarun.github.io/netplayjs/","dependencies":{"@types/msgpack-lite":"^0.1.8","@vramesh/netplayjs-common":"^0.0.1","chai":"^4.3.0","eventemitter3":"^5.0.0","lit-html":"^2.7.0","loglevel":"^1.7.1","msgpack-lite":"^0.1.26","qrcode":"^1.5.1","query-string":"^6.14.0","react":"^18.2.0","react-dom":"^18.2.0","type-fest":"^0.8.1"},"scripts":{"build":"rm -rf dist/ && npm run typegen && webpack --env production && webpack --env development","build:watch":"watch 'npm run build' src/","format":"prettier --write src/**/*.ts src/*.ts","typecheck":"tsc --noEmit","check-format":"prettier-check src/**/*.ts","test":"jest","typegen":"tsc --declaration --emitDeclarationOnly","prepublish":"cp ../README.md . && cp -r ../media ."},"license":"ISC","devDependencies":{"@types/chai":"^4.2.15","@types/jest":"^26.0.20","jest":"^26.6.3","madge":"^4.0.2","prettier":"^2.2.1","prettier-check":"^2.0.0","ts-jest":"^26.5.1","ts-loader":"^9.4.2","typescript":"^4.5.5","watch":"^1.0.2","webpack":"^5.77.0","webpack-cli":"^5.0.1","webpack-merge":"^5.8.0"}}`)})},i={};function s(u){var o=i[u];if(o!==void 0)return o.exports;var r=i[u]={exports:{}};return t[u].call(r.exports,r,r.exports,s),r.exports}s.n=u=>{var o=u&&u.__esModule?()=>u.default:()=>u;return s.d(o,{a:o}),o},s.d=(u,o)=>{for(var r in o)s.o(o,r)&&!s.o(u,r)&&Object.defineProperty(u,r,{enumerable:!0,get:o[r]})},s.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})(),s.o=(u,o)=>Object.prototype.hasOwnProperty.call(u,o),s.r=u=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(u,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(u,"__esModule",{value:!0})};var a={};return(()=>{/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/s.r(a),s.d(a,{DefaultInput:()=>o.DefaultInput,DefaultInputReader:()=>o.DefaultInputReader,Game:()=>l.Game,GameWrapper:()=>r.GameWrapper,LocalWrapper:()=>h.LocalWrapper,LockstepWrapper:()=>c.LockstepWrapper,NetplayInput:()=>u.NetplayInput,NetplayPlayer:()=>u.NetplayPlayer,NetplayState:()=>u.NetplayState,RollbackWrapper:()=>p.RollbackWrapper,TouchControl:()=>f.TouchControl,Vec2:()=>d.Vec2,VirtualJoystick:()=>f.VirtualJoystick});var u=s("./src/types.ts"),o=s("./src/defaultinput.ts"),r=s("./src/wrappers/gamewrapper.ts"),c=s("./src/wrappers/lockstepwrapper.ts"),p=s("./src/wrappers/rollbackwrapper.ts"),l=s("./src/game.ts"),f=s("./src/touchcontrols.ts"),h=s("./src/wrappers/localwrapper.ts"),d=s("./src/vec2.ts")})(),a})())})(Jl)),Jl.exports}var Fr=W1();const j1="wss://netplayjs.varunramesh.net/";class X1{constructor(e,t,i=V1()){ke(this,"wrapper");ke(this,"socket");ke(this,"peer");ke(this,"channel");ke(this,"credentialAbort",new AbortController);ke(this,"credentialTimer");ke(this,"remote","");ke(this,"self","");ke(this,"isHost",!0);ke(this,"candidates",[]);ke(this,"listeners",[]);ke(this,"timers",[]);ke(this,"libraryListeners",[]);ke(this,"timer");ke(this,"closed",!1);ke(this,"lastPacket",0);ke(this,"lastPing",0);ke(this,"update",{status:"offline",invite:"",message:"",localId:0,ping:0});ke(this,"simulation");ke(this,"confirmed");this.input=e,this.changed=t,this.ice=i}publish(e){Object.assign(this.update,e),this.changed({...this.update})}async connect(e="",t=""){this.isHost=!e,this.publish({status:"connecting",message:"Connecting to the signaling service…",localId:this.isHost?0:1});try{const i=this.ice.credentialsUrl?await H1(this.ice.credentialsUrl,t,this.credentialAbort.signal):void 0;if(this.closed)return;i&&(this.credentialTimer=setTimeout(()=>this.fail("Relay credentials expired. Return to the lobby and reconnect to continue."),Math.max(0,i.expiresAt-Date.now())));const s=this.socket=new WebSocket(j1);this.timer=setTimeout(()=>this.fail("The signaling service did not answer. Solo racing is available; retry or configure VITE_SIGNALING_URL."),15e3),s.onerror=()=>this.fail("Cannot reach the signaling service. Try again or play solo racing."),s.onclose=()=>{!this.closed&&this.update.status!=="connected"&&this.fail("The signaling service closed the connection.")},s.onmessage=async a=>{try{const u=JSON.parse(a.data);if(u.kind==="registration-success"){if(clearTimeout(this.timer),this.self=u.clientID,typeof this.self!="string")throw new Error("Invalid signaling registration");const o=(i==null?void 0:i.iceServers)??Yp(Array.isArray(u.iceServers)?u.iceServers:[]);if(this.ice.policy==="relay"&&!qp(o))throw new Error("Relay-only mode requires configured TURN credentials.");if(e){if(!/^[a-f0-9-]{36}$/i.test(e))throw new Error("Invalid invite room");this.remote=e,this.createPeer(o,!0),this.publish({status:"joining",message:"Establishing the peer connection…"}),await this.offer()}else{const r=new URL(location.href);r.hash=`room=${this.self}`,this.publish({status:"hosting",invite:r.href,message:"Share this invite with your opponent."}),this.createPeer(o,!1)}}else if(u.kind==="peer-message"){if(this.remote&&u.sourceID!==this.remote)return;if(!this.remote){if(u.type!=="offer"||!this.isHost)return;this.remote=u.sourceID,this.publish({status:"joining",message:"A player is joining…"})}await this.signal(u.type,u.payload)}else if(u.kind==="send-message-failure"||u.kind==="server-error")throw new Error(u.reason??"The invite is no longer available.")}catch(u){this.fail(u instanceof Error?u.message:"Connection setup failed.")}}}catch(i){this.closed||this.fail(i instanceof Error&&i.name!=="AbortError"&&i.name!=="TimeoutError"?i.message:"Relay connection setup was cancelled or timed out.")}}createPeer(e,t){const i=this.peer=new RTCPeerConnection({iceServers:e,iceTransportPolicy:this.ice.policy});i.onicecandidate=s=>{s.candidate&&this.sendSignal("candidate",s.candidate.toJSON())},i.ondatachannel=s=>this.attach(s.channel),i.onconnectionstatechange=()=>{i.connectionState==="connected"&&this.inspectRoute(),i.connectionState==="failed"&&this.fail("Peer-to-peer connection failed. Some networks require a TURN relay; rehost or use solo racing."),(i.connectionState==="disconnected"||i.connectionState==="closed")&&(this.closed||this.fail("The other player disconnected. The online round has ended; no winner was awarded."))},t&&this.attach(i.createDataChannel("diggity",{ordered:!0})),t&&(this.timer=setTimeout(()=>this.fail("Peer connection timed out. Check the invite, firewall, or TURN configuration."),45e3))}async offer(){const e=this.peer;await e.setLocalDescription(await e.createOffer()),this.sendSignal("offer",e.localDescription)}sendSignal(e,t){var i;((i=this.socket)==null?void 0:i.readyState)===WebSocket.OPEN&&this.remote&&this.socket.send(JSON.stringify({kind:"send-message",destinationID:this.remote,type:e,payload:t}))}async signal(e,t){const i=this.peer;if(i)if(e==="offer"){this.timer=setTimeout(()=>this.fail("The joining peer did not complete the connection."),45e3),await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[],await i.setLocalDescription(await i.createAnswer()),this.sendSignal("answer",i.localDescription)}else if(e==="answer"){await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[]}else e==="candidate"&&(i.remoteDescription?await i.addIceCandidate(t):this.candidates.push(t))}async inspectRoute(){try{if(this.peer){const e=G1(await this.peer.getStats());this.closed||this.publish({route:e})}}catch{}}attach(e){this.channel=e,e.onopen=()=>{this.inspectRoute(),clearTimeout(this.timer),this.lastPacket=performance.now(),this.beginRollback(),this.publish({status:"connected",message:"P2P connected. Both players must ready up."})},e.onclose=()=>{this.closed||this.fail("The peer connection closed. Return to the lobby to rehost.")},e.onerror=()=>this.fail("The peer data channel failed."),e.onmessage=t=>{try{if(typeof t.data!="string"||t.data.length>15e5)throw new Error("Invalid network packet");const i=JSON.parse(t.data);if(this.lastPacket=performance.now(),i.type==="ping"){this.send({type:"pong",time:i.time});return}if(i.type==="pong"){this.publish({ping:Math.max(0,Math.round(performance.now()-Number(i.time)))});return}for(const s of this.listeners)s(i)}catch{this.fail("Invalid peer data. The session was ended safely.")}}}send(e){var t;((t=this.channel)==null?void 0:t.readyState)==="open"&&this.channel.send(JSON.stringify(e))}beginRollback(){const e=this;class t extends Fr.Game{constructor(u,o){super();ke(this,"sim",new hc);e.simulation=this.sim}tick(u){var r;const o=[Bi(),Bi()];for(const[c,p]of u)o[c.getID()]=I0((r=p.touchControls)==null?void 0:r.diggity);this.sim.step(o)}serialize(){return this.sim.snapshot()}deserialize(u){this.sim.restore(u)}draw(){}}ke(t,"timestep",1e3/60),ke(t,"canvasSize",{width:1280,height:720}),ke(t,"deterministic",!0);class i extends Fr.RollbackWrapper{startGameLoop(){this.rollbackNetcode.start()}}this.trackLibraryLifecycle(()=>{const s=this.wrapper=new i(t);s.canvas.hidden=!0,s.canvas.style.display="none",s.stats.remove(),s.playerPausedIndicator.remove(),s.inputReader.getInput=()=>{const r=new Fr.DefaultInput;return r.touchControls={diggity:this.input()},r};const a=[new Fr.NetplayPlayer(0,this.isHost,!0),new Fr.NetplayPlayer(1,!this.isHost,!1)],u={dataChannel:this.channel,peerConnection:this.peer,on:(r,c)=>{this.listeners.push(c)},send:r=>this.send(r)};this.isHost?s.startHost(a,u):s.startClient(a,u);const o=s.rollbackNetcode;if(this.isHost&&o){const r=o.broadcastState;o.broadcastState=(c,p)=>{this.confirmed=p,c%6===0&&(r==null||r(c,p))}}else if(o){const r=o.onStateSync.bind(o);o.onStateSync=(c,p)=>{this.confirmed=p,r(c,p)}}})}trackLibraryLifecycle(e){const t=globalThis.setInterval,i=[window,document.body],s=i.map(a=>a.addEventListener);globalThis.setInterval=((...a)=>{const u=t(...a);return this.timers.push(u),u}),i.forEach((a,u)=>{a.addEventListener=((o,r,c)=>{r&&this.libraryListeners.push({target:a,type:o,callback:r,options:c}),s[u].call(a,o,r,c)})});try{e()}finally{globalThis.setInterval=t,i.forEach((a,u)=>a.addEventListener=s[u])}}advance(e){if(this.update.status==="connected"){if(performance.now()-this.lastPacket>2e4){this.fail("The other peer stopped responding. The match was ended without a result.");return}performance.now()-this.lastPing>1e3&&(this.lastPing=performance.now(),this.send({type:"ping",time:performance.now()}))}}fail(e){this.closed||(this.publish({status:"failed",message:e}),this.dispose(!1))}dispose(e=!0){var t,i,s,a,u,o;this.closed=!0,this.credentialAbort.abort(),clearTimeout(this.credentialTimer),clearTimeout(this.timer);for(const r of this.timers)clearInterval(r);this.timers=[];for(const r of this.libraryListeners)r.target.removeEventListener(r.type,r.callback,r.options);this.libraryListeners=[],(t=this.channel)==null||t.close(),(i=this.peer)==null||i.close(),(s=this.socket)==null||s.close(),this.listeners=[],(a=this.wrapper)==null||a.canvas.remove(),(u=this.wrapper)==null||u.stats.remove(),(o=this.wrapper)==null||o.playerPausedIndicator.remove(),e&&this.publish({status:"closed",message:"Disconnected."})}}const $1={class:"turn-access",role:"status","aria-live":"polite"},Y1=vd({__name:"TurnAccess",setup(n,{expose:e}){const t=un(),i=un(!1);let s,a,u,o;function r(){return window.turnstile?Promise.resolve():s||(s=new Promise((f,h)=>{const d=document.createElement("script");d.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",d.async=!0,d.defer=!0,d.onload=()=>f(),d.onerror=()=>{d.remove(),s=void 0,h(new Error("Connection verification could not load. Please try again."))},document.head.appendChild(d)}),s)}function c(){clearTimeout(o),a&&window.turnstile&&window.turnstile.remove(a),a=void 0,i.value=!1}function p(){u==null||u(new Error("Connection verification cancelled.")),u=void 0,c()}async function l(){p(),i.value=!0;const f=new Promise((h,d)=>{u=d});try{if(await Promise.race([f,r(),new Promise((d,v)=>{o=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),15e3)})]),clearTimeout(o),await ld(),!window.turnstile||!t.value)throw new Error("Connection verification is unavailable.");const h=void 0;if(!h)throw new Error("Online connection verification has not been configured.");return await Promise.race([f,new Promise((d,v)=>{o=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),12e4),a=window.turnstile.render(t.value,{sitekey:h,action:"royale-turn",theme:"dark",callback:d,"error-callback":()=>v(new Error("Connection verification failed. Please try again.")),"expired-callback":()=>v(new Error("Connection verification expired. Please try again."))})})])}finally{u=void 0,c()}}return pu(p),e({verify:l,cancel:p}),(f,h)=>Wm((nt(),it("div",$1,[h[0]||(h[0]=Pe("p",null,"CHECKING YOUR ONLINE CONNECTION…",-1)),Pe("div",{ref_key:"container",ref:t},null,512),Pe("button",{class:"secondary",onClick:p},"CANCEL")],512)),[[n0,i.value]])}}),q1=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},K1=q1(Y1,[["__scopeId","data-v-95de6459"]]),J1={class:"masthead"},Z1=["aria-pressed"],Q1={class:"mast-stat"},eS={class:"layout"},tS={class:"viewport","aria-label":"3D race view"},nS={key:0,class:"view-meta"},iS={key:1,class:"view-caption"},sS={class:"view-layout"},rS={key:2,class:"hud"},oS={key:0,class:"readout"},aS={key:1,class:"readout"},lS={key:2,class:"readout"},cS={key:3,class:"readout"},uS={class:"readout"},hS=["title"],fS={class:"readout speed"},dS={key:3,class:"recovery-status",role:"status"},pS={key:4,class:"countdown"},mS={key:5,class:"finish round-result",role:"status"},gS={class:"view-label"},vS=["disabled"],_S={key:7,class:"touch-controls"},yS={key:8,class:"finish"},xS={class:"view-label"},bS={key:0},MS={key:1},SS={key:2},wS=["disabled"],ES=["disabled"],TS={key:9,class:"error",role:"alert"},AS={class:"garage"},CS={class:"garage-head"},PS={class:"number","aria-hidden":"true"},RS={class:"tabs","aria-label":"Garage sections"},DS=["aria-pressed"],IS=["aria-pressed"],LS={key:0,class:"settings"},NS={class:"field"},US={class:"choices"},OS=["aria-pressed","disabled"],FS=["aria-pressed","disabled"],BS={class:"field"},zS={class:"choices"},kS=["aria-pressed","disabled"],VS=["aria-pressed","disabled"],HS={class:"field"},GS={class:"course-list"},WS=["aria-pressed","disabled","onClick"],jS={viewBox:"0 0 108 76","aria-hidden":"true"},XS={key:0,d:"M11 62 34 25l8 13 15-27 40 51zM26 39l8 7 8-8M49 25l8 9 14-10",fill:"none",stroke:"currentColor","stroke-width":"4"},$S=["points"],YS={key:0,class:"selection-dot","aria-label":"Selected"},qS={key:1,class:"settings topping-settings"},KS={class:"unlock"},JS={class:"course-list"},ZS=["aria-pressed","disabled","onClick"],QS={key:0,class:"selection-dot","aria-label":"Selected"},ew={class:"garage-actions"},tw={key:0,class:"network",role:"status"},nw={key:1,class:"invite"},iw=["value"],sw=["disabled"],rw={class:"live"},ow=["aria-label"],aw=["cx","cy","opacity"],lw=["points"],cw=["cx","cy","fill"],uw={key:0},hw=vd({__name:"App",setup(n){const e=un(),t=un(),i=un(0),s=un(!1),a=un(0),u=un(!1),o=un(!1),r=un("solo"),c=un("setup"),p=new URLSearchParams(location.hash.slice(1)).get("room")??"";p&&(r.value="friend");const l=un(0);try{l.value=Math.max(0,Number.parseInt(localStorage.getItem("diggity-wins")??"0",10)||0);const Ce=Number.parseInt(localStorage.getItem("diggity-topping")??"0",10);zn[Ce]&&l.value>=zn[Ce].wins&&(a.value=Ce)}catch{}const f=(Ce,H=!1)=>Ce*(H?35/pi:3.25/En)+54,h=(Ce,H=!1)=>Ce*(H?35/pi:3.9/En)+38,d=_u.map(Ce=>Ce.map(H=>[f(H.x),h(H.z)].join(",")).join(" ")),v=un({status:"offline",invite:"",message:"",localId:0,ping:0}),m=un(!1);let g;const y=un(""),_=un("Copy invite"),x=new Set,w=new Map;let S=!1,E=!1,D=0,C,b,M;const P=new hc,U=Im(P.snapshot());let O=0,A=0,R=0,F=0,z=-1,W="";const re=Gt(()=>v.value.status==="connected"?v.value.localId:0),ae=Gt(()=>U.value.course),te=Gt(()=>Hi[ae.value]),le=Gt(()=>ae.value===Wt),se=Gt(()=>U.value.terrainSeed),pe=Gt(()=>le.value?Array.from({length:169},(Ce,H)=>{const Ae=(H%13-6)*4.8,_e=(Math.floor(H/13)-6)*4.8,de=dn(se.value,Ae,_e);return{x:f(Ae,!0),z:h(_e,!0),opacity:Math.max(0,Math.min(.9,(de+2)/15)),inside:Math.hypot(Ae,_e)<pi}}).filter(Ce=>Ce.inside):[]),k=Gt(()=>U.value.phase!=="lobby"),$=Gt(()=>["connecting","hosting","joining","connected"].includes(v.value.status)),oe=Gt(()=>r.value==="friend"&&(!!p||v.value.localId===1)),ue=Gt(()=>!oe.value&&!u.value),ve=Gt(()=>U.value.cars[re.value]),B=Gt(()=>U.value.cars[1-re.value]),N=Gt(()=>A0(Math.hypot(ve.value.vx,ve.value.vz)).toFixed(1)),T=Gt(()=>ve.value.weaponLap),K=Gt(()=>ve.value.hitLap===ve.value.weaponLap),Y=Gt(()=>K.value?"Used":ve.value.weaponCooldown>0?"Cooling":"Ready"),q=Gt(()=>{const Ce=le.value?Math.max(0,(Zd-(U.value.phase==="countdown"?0:U.value.courseTime))/60):U.value.phase==="countdown"?0:U.value.courseTime/60;return Math.floor(Ce/60)+":"+(Ce%60).toFixed(2).padStart(5,"0")}),ee=Gt(()=>zn.find(Ce=>Ce.wins>l.value)),ne=Gt(()=>r.value==="solo"?le.value?"Start duel":"Start race":v.value.status==="connected"?u.value?"Unready":le.value?"Ready to duel":"Ready to race":$.value?"Waiting for opponent":oe.value?"Join race":"Create invite"),Q=Ce=>x.has(Ce)||Array.from(w.values()).includes(Ce);function L(){const Ce=S||Q("boost"),H=E||Q("fire");return S=!1,E=!1,{...Bi(),throttle:Number(Q("up"))-Number(Q("down")),steer:Number(Q("right"))-Number(Q("left")),brake:Q("brake"),boost:Ce,fire:H,ready:u.value,rematch:o.value,rear:s.value,course:i.value,topping:a.value,arenaSeed:D}}function I(Ce){if(!(l.value<zn[Ce].wins||u.value)){a.value=Ce;try{localStorage.setItem("diggity-topping",String(Ce))}catch{}}}function X(){l.value++;try{localStorage.setItem("diggity-wins",String(l.value))}catch{}}function ie(Ce){var _e;const H=A?Math.min((Ce-A)/1e3,.15):At;for(A=Ce,R+=H;R>=At;)M?M.step([L()]):b!=null&&b.simulation||P.step([{...L(),ready:!1}]),R-=At;b==null||b.advance(H),U.value=((b==null?void 0:b.simulation)??M??P).snapshot();const Ae=b?b.confirmed:U.value;g==null||g.update(U.value,b||M?Ae:void 0,re.value),(Ae==null?void 0:Ae.phase)==="lobby"&&(o.value=!1),((Ae==null?void 0:Ae.phase)==="countdown"||(Ae==null?void 0:Ae.phase)==="race")&&(u.value=!1),(Ae==null?void 0:Ae.phase)==="finished"&&Ae.resultFrame>z&&(z=Ae.resultFrame,W="",Ae.winner===re.value&&(X(),W=((_e=zn.find(de=>de.wins===l.value))==null?void 0:_e.name)??""));try{C==null||C.draw(U.value,re.value,Ce,v.value.status==="connected")}catch(de){y.value=de instanceof Error?de.message:"The 3D renderer stopped.",C==null||C.dispose(),C=void 0}O=requestAnimationFrame(ie)}const fe={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"brake",ShiftLeft:"boost",KeyE:"fire"};function me(Ce){!fe[Ce.code]||!k.value||Ce.target instanceof HTMLButtonElement&&Ce.code==="Space"||(Ce.preventDefault(),Ce.code==="ShiftLeft"&&!Ce.repeat&&(S=!0),Ce.code==="KeyE"&&!Ce.repeat&&(E=!0),x.add(fe[Ce.code]))}function Ie(Ce){x.delete(fe[Ce.code])}function we(){x.clear(),w.clear(),S=!1,E=!1}function Se(Ce,H){Ce.currentTarget.setPointerCapture(Ce.pointerId),H==="boost"&&(S=!0),H==="fire"&&(E=!0),w.set(Ce.pointerId,H)}function Oe(Ce){w.delete(Ce.pointerId)}xd(()=>{if(e.value)try{C=new k1(e.value)}catch{y.value="WebGL is unavailable. Enable hardware acceleration to race."}window.addEventListener("keydown",me),window.addEventListener("keyup",Ie),window.addEventListener("blur",we),O=requestAnimationFrame(ie)}),pu(()=>{cancelAnimationFrame(O),window.removeEventListener("keydown",me),window.removeEventListener("keyup",Ie),window.removeEventListener("blur",we),F++,b==null||b.dispose(),C==null||C.dispose(),g==null||g.dispose()});function Ee(){try{g??(g=new O0),g.resume(),g.mute(m.value)}catch{}}function Re(){m.value=!m.value,Ee()}async function Ge(){if(!C)return;if(Ee(),r.value==="solo"){z=-1,g==null||g.reset(),W="",M=new hc(!0),D=crypto.getRandomValues(new Uint32Array(1))[0],u.value=!0;return}if(v.value.status==="connected"){!u.value&&re.value===0&&(D=crypto.getRandomValues(new Uint32Array(1))[0]),u.value=!u.value;return}if($.value)return;z=-1,W="",_.value="Copy invite",g==null||g.reset();const Ce=++F;v.value={status:"connecting",invite:"",message:"Preparing online connection…",localId:p?1:0,ping:0};try{if(Ce!==F)return;b=new X1(L,_e=>{Ce===F&&(v.value=_e,_e.status==="failed"&&(b=void 0,u.value=!1,we()))}),await b.connect(p,"")}catch(Ae){if(Ce!==F)return;v.value={...v.value,status:"failed",message:Ae instanceof Error?Ae.message:"Online setup failed."}}}function We(){var Ce;F++,(Ce=t.value)==null||Ce.cancel(),b==null||b.dispose(),b=void 0,M=void 0,u.value=!1,o.value=!1,we(),v.value={status:"offline",invite:"",message:"",localId:0,ping:0}}function Le(){we(),b?o.value=!0:(M=void 0,u.value=!1)}function Ye(){i.value=(i.value+1)%Hi.length,Le()}async function Xe(){try{await navigator.clipboard.writeText(v.value.invite),_.value="Copied"}catch{_.value="Select and copy link"}}return(Ce,H)=>{var Ae,_e;return nt(),it("main",{class:to({racing:k.value})},[Pe("header",J1,[H[15]||(H[15]=Pe("a",{class:"brand",href:"./","aria-label":"Diggity home"},[Pe("span",{class:"brand-symbol","aria-hidden":"true"},"◒"),Bn(" DIGGITY"),Pe("span",{class:"brand-period"},".")],-1)),H[16]||(H[16]=Pe("span",{class:"mast-label"},"COUNTERTOP RACING",-1)),Pe("button",{class:"secondary sound-toggle","aria-pressed":m.value,onClick:Re},rt(m.value?"Sound off":"Sound on"),9,Z1),Pe("span",Q1,[H[14]||(H[14]=Pe("span",{"aria-hidden":"true"},"✦",-1)),Bn(" "+rt(l.value)+" "+rt(l.value===1?"win":"wins"),1)])]),Pe("div",eS,[Pe("section",tS,[Pe("div",{ref_key:"surface",ref:e,class:"surface"},null,512),H[28]||(H[28]=Pe("div",{class:"view-shade"},null,-1)),k.value?rn("",!0):(nt(),it("div",nS,[...H[17]||(H[17]=[Pe("span",{class:"view-label"},[Pe("i"),Bn(" GARAGE PREVIEW")],-1),Pe("h1",null,[Bn("Hot dog."),Pe("br"),Bn("Hot laps"),Pe("span",null,".")],-1)])])),k.value?rn("",!0):(nt(),it("div",iS,[Pe("span",null,[Pe("b",null,rt(te.value.name),1),Pe("small",null,rt(te.value.surface),1)]),Pe("span",sS,[Bn(rt(le.value?"DUEL":Qt(ba)+" LAPS")+" ",1),H[18]||(H[18]=Pe("span",null,"·",-1)),H[19]||(H[19]=Bn(" 1V1",-1))])])),k.value?(nt(),it("div",rS,[le.value?(nt(),it("div",oS,[H[20]||(H[20]=Pe("span",null,"ROUND",-1)),Pe("b",null,[Bn(rt(U.value.round),1),Pe("small",null," / "+rt(Qt(Jd)),1)])])):(nt(),it("div",aS,[H[21]||(H[21]=Pe("span",null,"LAP",-1)),Pe("b",null,[Bn(rt(T.value),1),Pe("small",null," / "+rt(Qt(ba)),1)])])),le.value?(nt(),it("div",lS,[H[22]||(H[22]=Pe("span",null,"SCORE",-1)),Pe("b",null,rt(U.value.score[re.value])+"–"+rt(U.value.score[1-re.value]),1)])):(nt(),it("div",cS,[H[23]||(H[23]=Pe("span",null,"POSITION",-1)),Pe("b",null,rt(ve.value.progress>=B.value.progress?"1st":"2nd"),1)])),Pe("div",uS,[H[24]||(H[24]=Pe("span",null,"TIME",-1)),Pe("b",null,rt(q.value),1)]),Pe("div",{class:to(["readout boost",{engaged:ve.value.boostTicks>0}])},[H[25]||(H[25]=Pe("span",null,"BOOST",-1)),Pe("b",null,rt(ve.value.boostTicks>0?"Active":ve.value.boostCooldown>0?"Cooling":"Ready"),1)],2),Pe("div",{class:"readout weapon",title:Qt(zn)[ve.value.topping].weapon.name},[H[26]||(H[26]=Pe("span",null,"TOPPING",-1)),Pe("b",null,rt(Y.value),1)],8,hS),Pe("div",fS,[H[27]||(H[27]=Pe("span",null,"KM/H",-1)),Pe("b",null,rt(N.value),1)])])):rn("",!0),U.value.phase==="race"&&ve.value.fallTicks?(nt(),it("div",dS,"Recovering…")):rn("",!0),U.value.phase==="countdown"?(nt(),it("div",pS,rt(Math.max(1,Math.ceil((180-U.value.courseTime)/60))),1)):rn("",!0),U.value.phase==="roundEnd"?(nt(),it("div",mS,[Pe("span",gS,"ROUND "+rt(U.value.round),1),Pe("h2",null,rt(U.value.roundWinner===null?"Round tied":U.value.roundWinner===re.value?"Round won":"Round lost"),1)])):rn("",!0),U.value.phase==="race"?(nt(),it("button",{key:6,class:"secondary fire-touch",disabled:Y.value!=="Ready",onPointerdown:H[0]||(H[0]=de=>Se(de,"fire")),onPointerup:Oe,onPointercancel:Oe,onLostpointercapture:Oe},"Fire topping",40,vS)):rn("",!0),U.value.phase==="race"?(nt(),it("div",_S,[Pe("div",null,[Pe("button",{"aria-label":"Steer left",onPointerdown:H[1]||(H[1]=de=>Se(de,"left")),onPointerup:Oe,onPointercancel:Oe,onLostpointercapture:Oe},"◀",32),Pe("button",{"aria-label":"Steer right",onPointerdown:H[2]||(H[2]=de=>Se(de,"right")),onPointerup:Oe,onPointercancel:Oe,onLostpointercapture:Oe},"▶",32)]),Pe("div",null,[Pe("button",{onPointerdown:H[3]||(H[3]=de=>Se(de,"down")),onPointerup:Oe,onPointercancel:Oe,onLostpointercapture:Oe},"Reverse",32),Pe("button",{onPointerdown:H[4]||(H[4]=de=>Se(de,"brake")),onPointerup:Oe,onPointercancel:Oe,onLostpointercapture:Oe},"Brake",32),Pe("button",{onPointerdown:H[5]||(H[5]=de=>Se(de,"boost")),onPointerup:Oe,onPointercancel:Oe,onLostpointercapture:Oe},"Boost",32),Pe("button",{onPointerdown:H[6]||(H[6]=de=>Se(de,"up")),onPointerup:Oe,onPointercancel:Oe,onLostpointercapture:Oe},"Gas",32)])])):rn("",!0),U.value.phase==="finished"?(nt(),it("div",yS,[Pe("span",xS,"FINISH · "+rt(te.value.name),1),Pe("h2",null,rt(U.value.winner===null?"Duel tied":U.value.winner===re.value?"You win!":le.value?"Duel lost":"Second place"),1),U.value.winner===re.value&&Qt(W)?(nt(),it("p",bS,"Unlocked "+rt(Qt(W))+".",1)):le.value?(nt(),it("p",MS,"Final score "+rt(U.value.score[re.value])+"–"+rt(U.value.score[1-re.value]),1)):(nt(),it("p",SS,"Race time "+rt(q.value),1)),oe.value?rn("",!0):(nt(),it("button",{key:3,class:"primary",disabled:!!Qt(b)&&((Ae=Qt(b).confirmed)==null?void 0:Ae.phase)!=="finished",onClick:Ye},"Next course",8,wS)),Pe("button",{class:"secondary",disabled:!!Qt(b)&&((_e=Qt(b).confirmed)==null?void 0:_e.phase)!=="finished",onClick:Le},"Back to garage",8,ES)])):rn("",!0),y.value?(nt(),it("div",TS,rt(y.value),1)):rn("",!0)]),Pe("aside",AS,[Pe("div",CS,[Pe("div",null,[H[29]||(H[29]=Pe("span",{class:"eyebrow"},"DIGGITY MOTOR CLUB",-1)),Pe("h2",null,rt(U.value.phase==="finished"?le.value?"Duel results":"Race results":k.value?le.value?"Lunar duel":"Race live":"The garage"),1)]),Pe("span",PS,"№"+rt(re.value+1),1)]),k.value?(nt(),it(tn,{key:1},[Pe("div",rw,[(nt(),it("svg",{viewBox:"0 0 108 76",role:"img","aria-label":te.value.name+" course map"},[le.value?(nt(),it(tn,{key:0},[H[33]||(H[33]=Pe("circle",{cx:"54",cy:"38",r:"35",fill:"#272833",stroke:"#97e0e3","stroke-width":"1.5"},null,-1)),(nt(!0),it(tn,null,bo(pe.value,de=>(nt(),it("circle",{key:de.x+","+de.z,cx:de.x,cy:de.z,r:"2.8",fill:"#bbb6c5",opacity:de.opacity},null,8,aw))),128))],64)):(nt(),it("polygon",{key:1,points:Qt(d)[ae.value]},null,8,lw)),(nt(!0),it(tn,null,bo(U.value.cars,(de,Ne)=>(nt(),it("circle",{key:Ne,cx:f(de.x,le.value),cy:h(de.z,le.value),r:"3.5",fill:Ne===re.value?"#ffba38":"#e5604e"},null,8,cw))),128))],8,ow)),Pe("h3",null,rt(te.value.name),1),Pe("p",null,rt(te.value.description),1),Qt(b)?(nt(),it("p",uw,rt(v.value.ping)+" ms · "+rt(v.value.route==="relay"?"Relay":"Peer connection"),1)):rn("",!0)]),Pe("button",{class:"secondary garage-exit",onClick:We},rt(Qt(b)?"Disconnect":le.value?"Quit duel":"Quit race"),1)],64)):(nt(),it(tn,{key:0},[Pe("div",RS,[Pe("button",{"aria-pressed":c.value==="setup",onClick:H[7]||(H[7]=de=>c.value="setup")},"Race setup",8,DS),Pe("button",{"aria-pressed":c.value==="toppings",onClick:H[8]||(H[8]=de=>c.value="toppings")},"Toppings",8,IS)]),c.value==="setup"?(nt(),it("div",LS,[Pe("div",NS,[H[30]||(H[30]=Pe("span",{class:"field-label"},"OPPONENT",-1)),Pe("div",US,[Pe("button",{"aria-pressed":r.value==="solo",disabled:$.value,onClick:H[9]||(H[9]=de=>r.value="solo")},"Bot race",8,OS),Pe("button",{"aria-pressed":r.value==="friend",disabled:$.value,onClick:H[10]||(H[10]=de=>r.value="friend")},"Online 1v1",8,FS)])]),Pe("div",BS,[H[31]||(H[31]=Pe("span",{class:"field-label"},"DRIVETRAIN",-1)),Pe("div",zS,[Pe("button",{"aria-pressed":!s.value,disabled:u.value,onClick:H[11]||(H[11]=de=>s.value=!1)},"Front-wheel",8,kS),Pe("button",{"aria-pressed":s.value,disabled:u.value,onClick:H[12]||(H[12]=de=>s.value=!0)},"Rear-wheel",8,VS)])]),Pe("div",HS,[H[32]||(H[32]=Pe("span",{class:"field-label"},"COURSE",-1)),Pe("div",GS,[(nt(!0),it(tn,null,bo(Qt(Hi),(de,Ne)=>(nt(),it("button",{key:de.name,"aria-pressed":ae.value===Ne,disabled:!ue.value,onClick:G=>i.value=Ne},[(nt(),it("svg",jS,[Ne===Qt(Wt)?(nt(),it("path",XS)):(nt(),it("polygon",{key:1,points:Qt(d)[Ne]},null,8,$S))])),Pe("span",null,[Bn(rt(de.name),1),Pe("small",null,rt(de.surface),1)]),ae.value===Ne?(nt(),it("span",YS)):rn("",!0)],8,WS))),128))])])])):(nt(),it("div",qS,[Pe("p",KS,rt(ee.value?"Win "+(ee.value.wins-l.value)+" more "+(ee.value.wins-l.value===1?"race":"races")+" to unlock "+ee.value.name+".":"All toppings unlocked."),1),Pe("div",JS,[(nt(!0),it(tn,null,bo(Qt(zn),(de,Ne)=>(nt(),it("button",{key:de.name,"aria-pressed":a.value===Ne,disabled:l.value<de.wins||u.value,onClick:G=>I(Ne)},[Pe("span",{class:"swatch",style:Oa({background:"#"+de.color.toString(16).padStart(6,"0")})},null,4),Pe("span",null,[Bn(rt(de.name),1),Pe("small",null,rt(l.value<de.wins?de.wins+" "+(de.wins===1?"win":"wins")+" to unlock":de.weapon.name),1)]),a.value===Ne?(nt(),it("span",QS)):rn("",!0)],8,ZS))),128))])])),Pe("div",ew,[ii(K1,{ref_key:"turn",ref:t},null,512),r.value==="friend"&&v.value.message?(nt(),it("div",tw,rt(v.value.message),1)):rn("",!0),r.value==="friend"&&v.value.invite&&["hosting","joining"].includes(v.value.status)?(nt(),it("div",nw,[Pe("input",{value:v.value.invite,readonly:"","aria-label":"Race invite link",onFocus:H[13]||(H[13]=de=>de.target.select())},null,40,iw),Pe("button",{class:"secondary",onClick:Xe},rt(_.value),1)])):rn("",!0),Pe("button",{class:"primary",disabled:!!y.value||$.value&&v.value.status!=="connected",onClick:Ge},rt(ne.value),9,sw),$.value?(nt(),it("button",{key:2,class:"secondary",onClick:We},"Disconnect")):rn("",!0)])],64))])]),H[34]||(H[34]=zg("<footer><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> <span>or arrow keys</span> Drive</span><span><kbd>Space</kbd> Brake</span><span><kbd>Left Shift</kbd> Boost</span><span><kbd>E</kbd> Fire topping</span></footer>",1))],2)}}});M0(hw).mount("#app");
