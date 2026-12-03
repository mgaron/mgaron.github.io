var im=Object.defineProperty;var sm=(n,e,t)=>e in n?im(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Le=(n,e,t)=>sm(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const u of r.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function au(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const Et={},Ss=[],fi=()=>{},Wf=()=>!1,Na=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Ua=n=>n.startsWith("onUpdate:"),Kt=Object.assign,lu=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},rm=Object.prototype.hasOwnProperty,dt=(n,e)=>rm.call(n,e),tt=Array.isArray,ts=n=>mo(n)==="[object Map]",da=n=>mo(n)==="[object Set]",Ju=n=>mo(n)==="[object Date]",it=n=>typeof n=="function",Bt=n=>typeof n=="string",di=n=>typeof n=="symbol",Mt=n=>n!==null&&typeof n=="object",jf=n=>(Mt(n)||it(n))&&it(n.then)&&it(n.catch),Xf=Object.prototype.toString,mo=n=>Xf.call(n),om=n=>mo(n).slice(8,-1),$f=n=>mo(n)==="[object Object]",cu=n=>Bt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Wr=au(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Oa=n=>{const e=Object.create(null);return(t=>e[t]||(e[t]=n(t)))},am=/-\w/g,ei=Oa(n=>n.replace(am,e=>e.slice(1).toUpperCase())),lm=/\B([A-Z])/g,Ds=Oa(n=>n.replace(lm,"-$1").toLowerCase()),Yf=Oa(n=>n.charAt(0).toUpperCase()+n.slice(1)),ol=Oa(n=>n?`on${Yf(n)}`:""),ci=(n,e)=>!Object.is(n,e),al=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Kf=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},cm=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let Zu;const Fa=()=>Zu||(Zu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function uu(n){if(tt(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Bt(i)?dm(i):uu(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Bt(n)||Mt(n))return n}const um=/;(?![^(]*\))/g,hm=/:([^]+)/,fm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function dm(n){const e={};return n.replace(fm,t=>t.startsWith("/*")?"":t).split(um).forEach(t=>{if(t){const i=t.split(hm);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function hu(n){let e="";if(Bt(n))e=n;else if(tt(n))for(let t=0;t<n.length;t++){const i=hu(n[t]);i&&(e+=i+" ")}else if(Mt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const pm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",mm=au(pm);function qf(n){return!!n||n===""}function gm(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Ba(n[s],e[s],t);return i}function Qu(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),s=new Uint8Array(i.length);for(const r of n){let u=-1;for(let a=0;a<i.length;a++)if(!s[a]&&Ba(r,i[a],t)){u=a;break}if(u<0)return!1;s[u]=1}return!0}function vm(n,e,t){let i=ts(n),s=ts(e);if(i||s||(i=da(n),s=da(e),i||s))return i&&s?Qu(n,e,t):!1;const r=Object.keys(n).length,u=Object.keys(e).length;if(r!==u)return!1;for(const a in n){const o=n.hasOwnProperty(a),c=e.hasOwnProperty(a);if(o&&!c||!o&&c||!Ba(n[a],e[a],t))return!1}return String(n)===String(e)}function eh(n,e,t,i){t||(t=[new Map,new Map]);const[s,r]=t;if(s.has(n)||r.has(e))return s.get(n)===e&&r.get(e)===n;s.set(n,e),r.set(e,n);const u=i(n,e,t);return s.delete(n),r.delete(e),u}function Ba(n,e,t){if(n===e)return!0;let i=Ju(n),s=Ju(e);return i||s?i&&s?n.getTime()===e.getTime():!1:(i=di(n),s=di(e),i||s?n===e:(i=tt(n),s=tt(e),i||s?i&&s?eh(n,e,t,gm):!1:(i=Mt(n),s=Mt(e),i||s?!i||!s?!1:eh(n,e,t,vm):String(n)===String(e))))}const Jf=n=>!!(n&&n.__v_isRef===!0),nc=n=>Bt(n)?n:n==null?"":tt(n)||Mt(n)&&(n.toString===Xf||!it(n.toString))?Jf(n)?nc(n.value):JSON.stringify(n,Zf,2):String(n),Zf=(n,e)=>Jf(e)?Zf(n,e.value):ts(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],r)=>(t[ll(i,r)+" =>"]=s,t),{})}:da(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>ll(t))}:di(e)?ll(e):Mt(e)&&!tt(e)&&!$f(e)?String(e):e,ll=(n,e="")=>{var t;return di(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let rn;class ym{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&rn&&(rn.active?(this.parent=rn,this.index=(rn.scopes||(rn.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const s=this.scopes.slice();for(e=0,t=s.length;e<t;e++)s[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=rn;try{return rn=this,e()}finally{rn=t}}}on(){++this._on===1&&(this.prevScope=rn,rn=this)}off(){if(this._on>0&&--this._on===0){if(rn===this)rn=this.prevScope;else{let e=rn;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(t=0,i=s.length;t<i;t++)s[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function _m(){return rn}let Pt;const cl=new WeakSet;class Qf{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,rn&&(rn.active?rn.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,cl.has(this)&&(cl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||td(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,th(this),nd(this);const e=Pt,t=ti;Pt=this,ti=!0;try{return this.fn()}finally{id(this),Pt=e,ti=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)pu(e);this.deps=this.depsTail=void 0,th(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?cl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ic(this)&&this.run()}get dirty(){return ic(this)}}let ed=0,jr,Xr;function td(n,e=!1){if(n.flags|=8,e){n.next=Xr,Xr=n;return}n.next=jr,jr=n}function fu(){ed++}function du(){if(--ed>0)return;if(Xr){let e=Xr;for(Xr=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;jr;){let e=jr;for(jr=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function nd(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function id(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),pu(i),xm(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function ic(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(sd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function sd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===io)||(n.globalVersion=io,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!ic(n))))return;n.flags|=2;const e=n.dep,t=Pt,i=ti;Pt=n,ti=!0;try{nd(n);const s=n.fn(n._value);(e.version===0||ci(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{Pt=t,ti=i,id(n),n.flags&=-3}}function pu(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let r=t.computed.deps;r;r=r.nextDep)pu(r,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function xm(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let ti=!0;const rd=[];function pi(){rd.push(ti),ti=!1}function mi(){const n=rd.pop();ti=n===void 0?!0:n}function th(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=Pt;Pt=void 0;try{e()}finally{Pt=t}}}let io=0;class bm{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class mu{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Pt||!ti||Pt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Pt)t=this.activeLink=new bm(Pt,this),Pt.deps?(t.prevDep=Pt.depsTail,Pt.depsTail.nextDep=t,Pt.depsTail=t):Pt.deps=Pt.depsTail=t,od(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=Pt.depsTail,t.nextDep=void 0,Pt.depsTail.nextDep=t,Pt.depsTail=t,Pt.deps===t&&(Pt.deps=i)}return t}trigger(e){this.version++,io++,this.notify(e)}notify(e){fu();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{du()}}}function od(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)od(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const sc=new WeakMap,Es=Symbol(""),rc=Symbol(""),so=Symbol("");function fn(n,e,t){if(ti&&Pt){let i=sc.get(n);i||sc.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new mu),s.map=i,s.key=t),s.track()}}function Li(n,e,t,i,s,r){const u=sc.get(n);if(!u){io++;return}const a=o=>{o&&o.trigger()};if(fu(),e==="clear")u.forEach(a);else{const o=tt(n),c=o&&cu(t);if(o&&t==="length"){const d=Number(i);u.forEach((l,f)=>{(f==="length"||f===so||!di(f)&&f>=d)&&a(l)})}else switch((t!==void 0||u.has(void 0))&&a(u.get(t)),c&&a(u.get(so)),e){case"add":o?c&&a(u.get("length")):(a(u.get(Es)),ts(n)&&a(u.get(rc)));break;case"delete":o||(a(u.get(Es)),ts(n)&&a(u.get(rc)));break;case"set":ts(n)&&a(u.get(Es));break}}du()}function Os(n){const e=yt(n);return e===n||(fn(e,"iterate",so),Hn(n))?e:gi(n)?ns(n)?e.map(t=>os(Wn(t))):e.map(os):e.map(Wn)}function za(n){return fn(n=yt(n),"iterate",so),n}function ri(n,e){return gi(n)?os(ns(n)?Wn(e):e):Wn(e)}const Mm={__proto__:null,[Symbol.iterator](){return ul(this,Symbol.iterator,n=>ri(this,n))},concat(...n){return Os(this).concat(...n.map(e=>tt(e)?Os(e):e))},entries(){return ul(this,"entries",n=>(n[1]=ri(this,n[1]),n))},every(n,e){return Mi(this,"every",n,e,void 0,arguments)},filter(n,e){return Mi(this,"filter",n,e,t=>t.map(i=>ri(this,i)),arguments)},find(n,e){return Mi(this,"find",n,e,t=>ri(this,t),arguments)},findIndex(n,e){return Mi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Mi(this,"findLast",n,e,t=>ri(this,t),arguments)},findLastIndex(n,e){return Mi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Mi(this,"forEach",n,e,void 0,arguments)},includes(...n){return hl(this,"includes",n)},indexOf(...n){return hl(this,"indexOf",n)},join(n){return Os(this).join(n)},lastIndexOf(...n){return hl(this,"lastIndexOf",n)},map(n,e){return Mi(this,"map",n,e,void 0,arguments)},pop(){return wr(this,"pop")},push(...n){return wr(this,"push",n)},reduce(n,...e){return ih(this,"reduce",n,e)},reduceRight(n,...e){return ih(this,"reduceRight",n,e)},shift(){return wr(this,"shift")},some(n,e){return Mi(this,"some",n,e,void 0,arguments)},splice(...n){return wr(this,"splice",n)},toReversed(){return Os(this).toReversed()},toSorted(n){return Os(this).toSorted(n)},toSpliced(...n){return Os(this).toSpliced(...n)},unshift(...n){return wr(this,"unshift",n)},values(){return ul(this,"values",n=>ri(this,n))}};function ul(n,e,t){const i=za(n),s=i[e],r=s.call(i);if(i!==n&&!Hn(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const u=Object.create(Object.getPrototypeOf(r));return u.next=()=>nh(r.next(),t),s!==ad[e]&&Object.defineProperties(u,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),u}r._next=r.next,r.next=()=>nh(r._next(),t)}return r}function nh(n,e){return n.done||(n.value=e(n.value)),n}const ad=Array.prototype;function Mi(n,e,t,i,s,r){const u=za(n),a=u!==n&&!Hn(n),o=u[e];if(o!==ad[e]){const l=o.apply(n,r);return a?Wn(l):l}let c=t;u!==n&&(a?c=function(l,f){return t.call(this,ri(n,l),f,n)}:t.length>2&&(c=function(l,f){return t.call(this,l,f,n)}));const d=o.call(u,c,i);return a&&s?s(d):d}function ih(n,e,t,i){const s=za(n),r=s!==n&&!Hn(n);let u=t,a=!1;s!==n&&(r?(a=i.length===0,u=function(c,d,l){return a&&(a=!1,c=ri(n,c)),t.call(this,c,ri(n,d),l,n)}):t.length>3&&(u=function(c,d,l){return t.call(this,c,d,l,n)}));const o=s[e](u,...i);return a?ri(n,o):o}function hl(n,e,t){const i=yt(n);fn(i,"iterate",so);const s=i[e](...t);return(s===-1||s===!1)&&_u(t[0])?(t[0]=yt(t[0]),i[e](...t)):s}function wr(n,e,t=[]){pi(),fu();const i=yt(n)[e].apply(n,t);return du(),mi(),i}const Sm=au("__proto__,__v_isRef,__isVue"),ld=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(di));function wm(n){di(n)||(n=String(n));const e=yt(this);return fn(e,"has",n),e.hasOwnProperty(n)}class cd{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return i===(s?r?Nm:dd:r?fd:hd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const u=tt(e);if(!s){let o;if(u&&(o=Mm[t]))return o;if(t==="hasOwnProperty")return wm}const a=Reflect.get(e,t,dn(e)?e:i);if((di(t)?ld.has(t):Sm(t))||(s||fn(e,"get",t),r))return a;if(dn(a)){const o=u&&cu(t)?a:a.value;return s&&Mt(o)?ac(o):o}return Mt(a)?s?ac(a):vu(a):a}}class ud extends cd{constructor(e=!1){super(!1,e)}set(e,t,i,s){let r=e[t];const u=tt(e)&&cu(t);if(!this._isShallow){const c=gi(r);if(!Hn(i)&&!gi(i)&&(r=yt(r),i=yt(i)),!u&&dn(r)&&!dn(i))return c||(r.value=i),!0}const a=u?Number(t)<e.length:dt(e,t),o=Reflect.set(e,t,i,dn(e)?e:s);return e===yt(s)&&o&&(a?ci(i,r)&&Li(e,"set",t,i):Li(e,"add",t,i)),o}deleteProperty(e,t){const i=dt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Li(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!di(t)||!ld.has(t))&&fn(e,"has",t),i}ownKeys(e){return fn(e,"iterate",tt(e)?"length":Es),Reflect.ownKeys(e)}}class Em extends cd{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Tm=new ud,Am=new Em,Cm=new ud(!0);const oc=n=>n,xo=n=>Reflect.getPrototypeOf(n);function Pm(n,e,t){return function(...i){const s=this.__v_raw,r=yt(s),u=ts(r),a=n==="entries"||n===Symbol.iterator&&u,o=n==="keys"&&u,c=s[n](...i),d=t?oc:e?os:Wn;return!e&&fn(r,"iterate",o?rc:Es),Kt(Object.create(c),{next(){const{value:l,done:f}=c.next();return f?{value:l,done:f}:{value:a?[d(l[0]),d(l[1])]:d(l),done:f}}})}}function bo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function Rm(n,e){const t={get(s){const r=this.__v_raw,u=yt(r),a=yt(s);n||(ci(s,a)&&fn(u,"get",s),fn(u,"get",a));const{has:o}=xo(u),c=e?oc:n?os:Wn;if(o.call(u,s))return c(r.get(s));if(o.call(u,a))return c(r.get(a));r!==u&&r.get(s)},get size(){const s=this.__v_raw;return!n&&fn(yt(s),"iterate",Es),s.size},has(s){const r=this.__v_raw,u=yt(r),a=yt(s);return n||(ci(s,a)&&fn(u,"has",s),fn(u,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const u=this,a=u.__v_raw,o=yt(a),c=e?oc:n?os:Wn;return!n&&fn(o,"iterate",Es),a.forEach((d,l)=>s.call(r,c(d),c(l),u))}};return Kt(t,n?{add:bo("add"),set:bo("set"),delete:bo("delete"),clear:bo("clear")}:{add(s){const r=yt(this),u=xo(r),a=yt(s),o=!e&&!Hn(s)&&!gi(s)?a:s;return u.has.call(r,o)||ci(s,o)&&u.has.call(r,s)||ci(a,o)&&u.has.call(r,a)||(r.add(o),Li(r,"add",o,o)),this},set(s,r){!e&&!Hn(r)&&!gi(r)&&(r=yt(r));const u=yt(this),{has:a,get:o}=xo(u);let c=a.call(u,s);c||(s=yt(s),c=a.call(u,s));const d=o.call(u,s);return u.set(s,r),c?ci(r,d)&&Li(u,"set",s,r):Li(u,"add",s,r),this},delete(s){const r=yt(this),{has:u,get:a}=xo(r);let o=u.call(r,s);o||(s=yt(s),o=u.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return o&&Li(r,"delete",s,void 0),c},clear(){const s=yt(this),r=s.size!==0,u=s.clear();return r&&Li(s,"clear",void 0,void 0),u}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=Pm(s,n,e)}),t}function gu(n,e){const t=Rm(n,e);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?e:s==="__v_raw"?i:Reflect.get(dt(t,s)&&s in i?t:i,s,r)}const Dm={get:gu(!1,!1)},Im={get:gu(!1,!0)},Lm={get:gu(!0,!1)};const hd=new WeakMap,fd=new WeakMap,dd=new WeakMap,Nm=new WeakMap;function Um(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function vu(n){return gi(n)?n:yu(n,!1,Tm,Dm,hd)}function Om(n){return yu(n,!1,Cm,Im,fd)}function ac(n){return yu(n,!0,Am,Lm,dd)}function yu(n,e,t,i,s){if(!Mt(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const u=Um(om(n));if(u===0)return n;const a=new Proxy(n,u===2?i:t);return s.set(n,a),a}function ns(n){return gi(n)?ns(n.__v_raw):!!(n&&n.__v_isReactive)}function gi(n){return!!(n&&n.__v_isReadonly)}function Hn(n){return!!(n&&n.__v_isShallow)}function _u(n){return n?!!n.__v_raw:!1}function yt(n){const e=n&&n.__v_raw;return e?yt(e):n}function Fm(n){return!dt(n,"__v_skip")&&Object.isExtensible(n)&&Kf(n,"__v_skip",!0),n}const Wn=n=>Mt(n)?vu(n):n,os=n=>Mt(n)?ac(n):n;function dn(n){return n?n.__v_isRef===!0:!1}function hn(n){return pd(n,!1)}function sh(n){return pd(n,!0)}function pd(n,e){return dn(n)?n:new Bm(n,e)}class Bm{constructor(e,t){this.dep=new mu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:yt(e),this._value=t?e:Wn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Hn(e)||gi(e);e=i?e:yt(e),ci(e,t)&&(this._rawValue=e,this._value=i?e:Wn(e),this.dep.trigger())}}function Qs(n){return dn(n)?n.value:n}const zm={get:(n,e,t)=>e==="__v_raw"?n:Qs(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return dn(s)&&!dn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function md(n){return ns(n)?n:new Proxy(n,zm)}class km{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new mu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=io-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Pt!==this)return td(this,!0),!0}get value(){const e=this.dep.track();return sd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Vm(n,e,t=!1){let i,s;return it(n)?i=n:(i=n.get,s=n.set),new km(i,s,t)}const Mo={},pa=new WeakMap;let _s;function Hm(n,e=!1,t=_s){if(t){let i=pa.get(t);i||pa.set(t,i=[]),i.push(n)}}function Gm(n,e,t=Et){const{immediate:i,deep:s,once:r,scheduler:u,augmentJob:a,call:o}=t,c=x=>s?x:Hn(x)||s===!1||s===0?Ni(x,1):Ni(x);let d,l,f,h,p=!1,v=!1;if(dn(n)?(l=()=>n.value,p=Hn(n)):ns(n)?(l=()=>c(n),p=!0):tt(n)?(v=!0,p=n.some(x=>ns(x)||Hn(x)),l=()=>n.map(x=>{if(dn(x))return x.value;if(ns(x))return c(x);if(it(x))return o?o(x,2):x()})):it(n)?e?l=o?()=>o(n,2):n:l=()=>{if(f){pi();try{f()}finally{mi()}}const x=_s;_s=d;try{return o?o(n,3,[h]):n(h)}finally{_s=x}}:l=fi,e&&s){const x=l,E=s===!0?1/0:s;l=()=>Ni(x(),E)}const m=_m(),g=()=>{d.stop(),m&&m.active&&lu(m.effects,d)};if(r&&e){const x=e;e=(...E)=>{try{return x(...E)}finally{g()}}}let _=v?new Array(n.length).fill(Mo):Mo;const y=x=>{if(!(!(d.flags&1)||!d.dirty&&!x))if(e){const E=d.run();if(x||s||p||(v?E.some((S,w)=>ci(S,_[w])):ci(E,_))){const S=_s;pi();try{f&&f(),_s=d;const w=[E,_===Mo?void 0:v&&_[0]===Mo?[]:_,h];_=E,o?o(e,3,w):e(...w)}finally{_s=S,mi()}}}else d.run()};return a&&a(y),d=new Qf(l),d.scheduler=u?()=>u(y,!1):y,h=x=>Hm(x,!1,d),f=d.onStop=()=>{const x=pa.get(d);if(x){if(o)o(x,4);else for(const E of x)E();pa.delete(d)}},e?i?y(!0):_=d.run():u?u(y.bind(null,!0),!0):d.run(),g.pause=d.pause.bind(d),g.resume=d.resume.bind(d),g.stop=g,g}function Ni(n,e=1/0,t){if(e<=0||!Mt(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,dn(n))Ni(n.value,e,t);else if(tt(n))for(let i=0;i<n.length;i++)Ni(n[i],e,t);else if(da(n)||ts(n))n.forEach(i=>{Ni(i,e,t)});else if($f(n)){for(const i in n)Ni(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Ni(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function go(n,e,t,i){try{return i?n(...i):n()}catch(s){ka(s,e,t)}}function ni(n,e,t,i){if(it(n)){const s=go(n,e,t,i);return s&&jf(s)&&s.catch(r=>{ka(r,e,t,void 0,!0)}),s}if(tt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(ni(n[r],e,t,i));return s}}function ka(n,e,t,i=!0,s=!1){const r=e?e.vnode:null,{errorHandler:u,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Et;if(e){let o=e.parent;const c=e.proxy,d=`https://vuejs.org/error-reference/#runtime-${t}`;for(;o;){const l=o.ec;if(l&&!o.isUnmounted&&(!s||o.scope.active)){for(let f=0;f<l.length;f++)if(l[f](n,c,d)===!1)return}o=o.parent}if(u){pi(),go(u,null,10,[n,c,d]),mi();return}}Wm(n,t,r,i,a)}function Wm(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const yn=[];let qn=-1;const oi=[];let Ji=null,er=0;const gd=Promise.resolve();let ma=null;function vd(n){const e=ma||gd;return n?e.then(this?n.bind(this):n):e}function jm(n){let e=qn+1,t=yn.length;for(;e<t;){const i=e+t>>>1,s=yn[i],r=ro(s);r<n||r===n&&s.flags&2?e=i+1:t=i}return e}function xu(n){if(!(n.flags&1)){const e=ro(n),t=yn[yn.length-1];!t||!(n.flags&2)&&e>=ro(t)?yn.push(n):yn.splice(jm(e),0,n),n.flags|=1,yd()}}function yd(){ma||(ma=gd.then(bd))}function Xm(n){if(!tt(n))Ji&&n.id===-1?Ji.splice(er+1,0,n):n.flags&1||(oi.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)oi.push(n[e]);yd()}function _d(n,e,t,i=qn+1){for(;i<yn.length;i++){const s=yn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||e!==void 0&&!(s.id>=e))continue;yn.splice(i,1),i=n?i-1:qn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function xd(n,e,t=0){if(oi.length){let i=oi,s=0;if(e){i=[];for(let u=0;u<oi.length;u++){const a=oi[u];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?oi[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((u,a)=>ro(u)-ro(a));if(oi.length=s,Ji){for(let u=0;u<r.length;u++)Ji.push(r[u]);return}for(Ji=r,er=0;er<Ji.length;er++){const u=Ji[er];u.flags&4&&(u.flags&=-2),u.flags&8||u(),u.flags&=-2}Ji=null,er=0}}let fl=!1;function $m(n,e){if(fl){n();return}const t=e===void 0?void 0:new Set(oi);n(),fl=!0;try{_d(void 0,e),xd(void 0,t,e)}finally{fl=!1}}const ro=n=>n.id==null?n.flags&2?-1:1/0:n.id;function bd(n){try{for(qn=0;qn<yn.length;qn++){const e=yn[qn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),go(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;qn<yn.length;qn++){const e=yn[qn];e&&(e.flags&=-2)}qn=-1,yn.length=0,xd(),ma=null,(yn.length||oi.length)&&bd()}}let kn=null,Md=null;function ga(n){const e=kn;return kn=n,Md=n&&n.type.__scopeId||null,e}function Ym(n,e=kn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&mh(-1);const r=ga(e),u=Ts.length;let a;try{a=n(...s)}finally{for(let o=Ts.length;o>u;o--)$d();ga(r),i._d&&mh(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function Km(n,e){if(kn===null)return n;const t=Wa(kn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[r,u,a,o=Et]=e[s];r&&(it(r)&&(r={mounted:r,updated:r}),r.deep&&Ni(u),i.push({dir:r,instance:t,value:u,oldValue:void 0,arg:a,modifiers:o}))}return n}function us(n,e,t,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,u=e&&e.dirs;for(let a=0;a<r.length;a++){let o=r[a];u?o.oldValue=u[a].value:i==="mounted"&&o.oldValue!==void 0&&(o=Kt({},o,{oldValue:void 0}));let c=o.dir[i];c&&(pi(),ni(c,t,8,[n.el,o,s,e]),mi())}}function qm(n,e){if(xn){let t=xn.provides;const i=xn.parent&&xn.parent.provides;i===t&&(t=xn.provides=Object.create(i)),t[n]=e}}function ta(n,e,t=!1){const i=qg();if(i||ir){let s=ir?ir._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&it(e)?e.call(i&&i.proxy):e}}const Jm=Symbol.for("v-scx"),Zm=()=>ta(Jm);function dl(n,e,t){return Sd(n,e,t)}function Sd(n,e,t=Et){const{immediate:i,deep:s,flush:r,once:u}=t,a=Kt({},t),o=e&&i||!e&&r!=="post";let c;if(co){if(r==="sync"){const h=Zm();c=h.__watcherHandles||(h.__watcherHandles=[])}else if(!o){const h=()=>{};return h.stop=fi,h.resume=fi,h.pause=fi,h}}const d=xn;a.call=(h,p,v)=>ni(h,d,p,v);let l=!1;r==="post"?a.scheduler=h=>{h.i=d,gn(h,d&&d.suspense)}:r!=="sync"&&(l=!0,a.scheduler=(h,p)=>{p?h():xu(h)}),a.augmentJob=h=>{e&&(h.flags|=4),l&&(h.flags|=2,d&&(h.id=d.uid,h.i=d))};const f=Gm(n,e,a);return co&&(c?c.push(f):o&&f()),f}function Qm(n,e,t){const i=this.proxy,s=Bt(n)?n.includes(".")?wd(i,n):()=>i[n]:n.bind(i,i);let r;it(e)?r=e:(r=e.handler,t=e);const u=vo(this),a=Sd(s,r.bind(i),t);return u(),a}function wd(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const eg=Symbol("_vte"),Va=n=>n.__isTeleport,pl=Symbol("_leaveCb");function tg(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Vi){e=t;break}}return e}function Ed(n){if(!bu(n))return Va(n.type)&&n.children?tg(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&it(t.default))return t.default()}}function $r(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;$r(Va(t.type)&&Ed(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&$r(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===zn&&tt(n.children)){const t=Nd(n.children,!1);t&&$r(t,e)}}function lc(n){if(n.component)return lc(n.component.subTree);if(n.type===zn){const e=tt(n.children)&&Nd(n.children,!1);return e?lc(e):void 0}if(n.type!==Vi)return n}function Td(n,e){return it(n)?Kt({name:n.name},e,{setup:n}):n}function Ad(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function rh(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const va=new WeakMap;function Yr(n,e,t,i,s=!1){if(tt(n)){n.forEach((v,m)=>Yr(v,e&&(tt(e)?e[m]:e),t,i,s));return}if(Kr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Yr(n,e,t,i.component.subTree);return}const r=i.shapeFlag&4?Wa(i.component):i.el,u=s?null:r,{i:a,r:o}=n,c=e&&e.r,d=a.refs===Et?a.refs={}:a.refs,l=a.setupState,f=yt(l),h=l===Et?Wf:v=>rh(d,v)?!1:dt(f,v),p=(v,m)=>!(m&&rh(d,m));if(c!=null&&c!==o){if(oh(e),Bt(c))d[c]=null,h(c)&&(l[c]=null);else if(dn(c)){const v=e;p(c,v.k)&&(c.value=null),v.k&&(d[v.k]=null)}}if(it(o))go(o,a,12,[u,d]);else{const v=Bt(o),m=dn(o);if(v||m){const g=()=>{if(n.f){const _=v?h(o)?l[o]:d[o]:p()||!n.k?o.value:d[n.k];if(s)tt(_)&&lu(_,r);else if(tt(_))_.includes(r)||_.push(r);else if(v)d[o]=[r],h(o)&&(l[o]=d[o]);else{const y=[r];p(o,n.k)&&(o.value=y),n.k&&(d[n.k]=y)}}else v?(d[o]=u,h(o)&&(l[o]=u)):m&&(p(o,n.k)&&(o.value=u),n.k&&(d[n.k]=u))};if(u){const _=()=>{g(),va.delete(n)};_.id=-1,va.set(n,_),gn(_,t)}else oh(n),g()}}}function oh(n){const e=va.get(n);e&&(e.flags|=8,va.delete(n))}Fa().requestIdleCallback;Fa().cancelIdleCallback;const Kr=n=>!!n.type.__asyncLoader,bu=n=>n.type.__isKeepAlive;function ng(n,e){Cd(n,"a",e)}function ig(n,e){Cd(n,"da",e)}function Cd(n,e,t=xn){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(oo(e,i,t),t){let s=t.parent;for(;s&&s.parent;)bu(s.parent.vnode)&&sg(i,e,t,s),s=s.parent}}function sg(n,e,t,i){const s=oo(e,n,i,!0),r=oo("um",()=>lu(i[e],s),t);r.flags=16}function oo(n,e,t=xn,i=!1){if(t){const s=t[n]||(t[n]=[]),r=e.__weh||(e.__weh=(...u)=>{pi();const a=vo(t),o=ni(e,t,n,u);return a(),mi(),o});return i?s.unshift(r):s.push(r),r}}const Hi=n=>(e,t=xn)=>{(!co||n==="sp")&&oo(n,(...i)=>e(...i),t)},rg=Hi("bm"),Pd=Hi("m"),og=Hi("bu"),ag=Hi("u"),Mu=Hi("bum"),lg=Hi("um"),cg=Hi("sp"),ug=Hi("rtg"),hg=Hi("rtc");function fg(n,e=xn){oo("ec",n,e)}const dg=Symbol.for("v-ndc");function pg(n,e,t,i){let s;const r=t,u=tt(n);if(u||Bt(n)){const a=u&&ns(n);let o=!1,c=!1;a&&(o=!Hn(n),c=gi(n),n=za(n)),s=new Array(n.length);for(let d=0,l=n.length;d<l;d++)s[d]=e(o?c?os(Wn(n[d])):Wn(n[d]):n[d],d,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,r)}else if(Mt(n))if(n[Symbol.iterator])s=Array.from(n,(a,o)=>e(a,o,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let o=0,c=a.length;o<c;o++){const d=a[o];s[o]=e(n[d],d,o,r)}}else s=[];return s}const cc=n=>n?qd(n)?Wa(n):cc(n.parent):null,qr=Kt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>cc(n.parent),$root:n=>cc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Dd(n),$forceUpdate:n=>n.f||(n.f=()=>{xu(n.update)}),$nextTick:n=>n.n||(n.n=vd.bind(n.proxy)),$watch:n=>Qm.bind(n)}),ml=(n,e)=>n!==Et&&!n.__isScriptSetup&&dt(n,e),mg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:r,accessCache:u,type:a,appContext:o}=n;if(e[0]!=="$"){const f=u[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return r[e]}else{if(ml(i,e))return u[e]=1,i[e];if(s!==Et&&dt(s,e))return u[e]=2,s[e];if(dt(r,e))return u[e]=3,r[e];if(t!==Et&&dt(t,e))return u[e]=4,t[e];uc&&(u[e]=0)}}const c=qr[e];let d,l;if(c)return e==="$attrs"&&fn(n.attrs,"get",""),c(n);if((d=a.__cssModules)&&(d=d[e]))return d;if(t!==Et&&dt(t,e))return u[e]=4,t[e];if(l=o.config.globalProperties,dt(l,e))return l[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:r}=n;return ml(s,e)?(s[e]=t,!0):i!==Et&&dt(i,e)?(i[e]=t,!0):dt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(r[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:r,type:u}},a){let o;return!!(t[a]||n!==Et&&a[0]!=="$"&&dt(n,a)||ml(e,a)||dt(r,a)||dt(i,a)||dt(qr,a)||dt(s.config.globalProperties,a)||(o=u.__cssModules)&&o[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:dt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function ah(n){return tt(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let uc=!0;function gg(n){const e=Dd(n),t=n.proxy,i=n.ctx;uc=!1,e.beforeCreate&&lh(e.beforeCreate,n,"bc");const{data:s,computed:r,methods:u,watch:a,provide:o,inject:c,created:d,beforeMount:l,mounted:f,beforeUpdate:h,updated:p,activated:v,deactivated:m,beforeDestroy:g,beforeUnmount:_,destroyed:y,unmounted:x,render:E,renderTracked:S,renderTriggered:w,errorCaptured:R,serverPrefetch:P,expose:b,inheritAttrs:M,components:A,directives:O,filters:U}=e;if(c&&vg(c,i,null),u)for(const F in u){const z=u[F];it(z)&&(i[F]=z.bind(t))}if(s){const F=s.call(t,t);Mt(F)&&(n.data=vu(F))}if(uc=!0,r)for(const F in r){const z=r[F],G=it(z)?z.bind(t,t):it(z.get)?z.get.bind(t,t):fi,ae=!it(z)&&it(z.set)?z.set.bind(t):fi,oe=Kn({get:G,set:ae});Object.defineProperty(i,F,{enumerable:!0,configurable:!0,get:()=>oe.value,set:ee=>oe.value=ee})}if(a)for(const F in a)Rd(a[F],i,t,F);if(o){const F=it(o)?o.call(t):o;Reflect.ownKeys(F).forEach(z=>{qm(z,F[z])})}d&&lh(d,n,"c");function D(F,z){tt(z)?z.forEach(G=>F(G.bind(t))):z&&F(z.bind(t))}if(D(rg,l),D(Pd,f),D(og,h),D(ag,p),D(ng,v),D(ig,m),D(fg,R),D(hg,S),D(ug,w),D(Mu,_),D(lg,x),D(cg,P),tt(b))if(b.length){const F=n.exposed||(n.exposed={});b.forEach(z=>{Object.defineProperty(F,z,{get:()=>t[z],set:G=>t[z]=G,enumerable:!0})})}else n.exposed||(n.exposed={});E&&n.render===fi&&(n.render=E),M!=null&&(n.inheritAttrs=M),A&&(n.components=A),O&&(n.directives=O),P&&Ad(n)}function vg(n,e,t=fi){tt(n)&&(n=hc(n));for(const i in n){const s=n[i];let r;Mt(s)?"default"in s?r=ta(s.from||i,s.default,!0):r=ta(s.from||i):r=ta(s),dn(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:u=>r.value=u}):e[i]=r}}function lh(n,e,t){ni(tt(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Rd(n,e,t,i){let s=i.includes(".")?wd(t,i):()=>t[i];if(Bt(n)){const r=e[n];it(r)&&dl(s,r)}else if(it(n))dl(s,n.bind(t));else if(Mt(n))if(tt(n))n.forEach(r=>Rd(r,e,t,i));else{const r=it(n.handler)?n.handler.bind(t):e[n.handler];it(r)&&dl(s,r,n)}}function Dd(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:u}}=n.appContext,a=r.get(e);let o;return a?o=a:!s.length&&!t&&!i?o=e:(o={},s.length&&s.forEach(c=>ya(o,c,u,!0)),ya(o,e,u)),Mt(e)&&r.set(e,o),o}function ya(n,e,t,i=!1){const{mixins:s,extends:r}=e;r&&ya(n,r,t,!0),s&&s.forEach(u=>ya(n,u,t,!0));for(const u in e)if(!(i&&u==="expose")){const a=yg[u]||t&&t[u];n[u]=a?a(n[u],e[u]):e[u]}return n}const yg={data:ch,props:uh,emits:uh,methods:kr,computed:kr,beforeCreate:pn,created:pn,beforeMount:pn,mounted:pn,beforeUpdate:pn,updated:pn,beforeDestroy:pn,beforeUnmount:pn,destroyed:pn,unmounted:pn,activated:pn,deactivated:pn,errorCaptured:pn,serverPrefetch:pn,components:kr,directives:kr,watch:xg,provide:ch,inject:_g};function ch(n,e){return e?n?function(){return Kt(it(n)?n.call(this,this):n,it(e)?e.call(this,this):e)}:e:n}function _g(n,e){return kr(hc(n),hc(e))}function hc(n){if(tt(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function pn(n,e){return n?[...new Set([].concat(n,e))]:e}function kr(n,e){return n?Kt(Object.create(null),n,e):e}function uh(n,e){return n?tt(n)&&tt(e)?[...new Set([...n,...e])]:Kt(Object.create(null),ah(n),ah(e??{})):e}function xg(n,e){if(!n)return e;if(!e)return n;const t=Kt(Object.create(null),n);for(const i in e)t[i]=pn(n[i],e[i]);return t}function Id(){return{app:null,config:{isNativeTag:Wf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let bg=0;function Mg(n,e){return function(i,s=null){it(i)||(i=Kt({},i)),s!=null&&!Mt(s)&&(s=null);const r=Id(),u=new WeakSet,a=[];let o=!1;const c=r.app={_uid:bg++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:n0,get config(){return r.config},set config(d){},use(d,...l){return u.has(d)||(d&&it(d.install)?(u.add(d),d.install(c,...l)):it(d)&&(u.add(d),d(c,...l))),c},mixin(d){return r.mixins.includes(d)||r.mixins.push(d),c},component(d,l){return l?(r.components[d]=l,c):r.components[d]},directive(d,l){return l?(r.directives[d]=l,c):r.directives[d]},mount(d,l,f){if(!o){const h=c._ceVNode||is(i,s);return h.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(h,d,f),o=!0,c._container=d,d.__vue_app__=c,Wa(h.component)}},onUnmount(d){a.push(d)},unmount(){o&&(ni(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(d,l){return r.provides[d]=l,c},runWithContext(d){const l=ir;ir=c;try{return d()}finally{ir=l}}};return c}}let ir=null;const Sg=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${ei(e)}Modifiers`]||n[`${Ds(e)}Modifiers`];function wg(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||Et;let s=t;const r=e.startsWith("update:"),u=r&&Sg(i,e.slice(7));u&&(u.trim&&(s=t.map(d=>Bt(d)?d.trim():d)),u.number&&(s=s.map(cm)));let a,o=i[a=ol(e)]||i[a=ol(ei(e))];!o&&r&&(o=i[a=ol(Ds(e))]),o&&ni(o,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,ni(c,n,6,s)}}const Eg=new WeakMap;function Ld(n,e,t=!1){const i=t?Eg:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let u={},a=!1;if(!it(n)){const o=c=>{const d=Ld(c,e,!0);d&&(a=!0,Kt(u,d))};!t&&e.mixins.length&&e.mixins.forEach(o),n.extends&&o(n.extends),n.mixins&&n.mixins.forEach(o)}return!r&&!a?(Mt(n)&&i.set(n,null),null):(tt(r)?r.forEach(o=>u[o]=null):Kt(u,r),Mt(n)&&i.set(n,u),u)}function Ha(n,e){return!n||!Na(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),dt(n,e[0].toLowerCase()+e.slice(1))||dt(n,Ds(e))||dt(n,e))}function hh(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[r],slots:u,attrs:a,emit:o,render:c,renderCache:d,props:l,data:f,setupState:h,ctx:p,inheritAttrs:v}=n,m=ga(n);let g,_;try{if(t.shapeFlag&4){const x=s||i,E=x;g=ai(c.call(E,x,d,l,h,f,p)),_=a}else{const x=e;g=ai(x.length>1?x(l,{attrs:a,slots:u,emit:o}):x(l,null)),_=e.props?a:Tg(a)}}catch(x){Ts.length=0,ka(x,n,1),g=is(Vi)}let y=g;if(_&&v!==!1){const x=Object.keys(_),{shapeFlag:E}=y;x.length&&E&7&&(r&&x.some(Ua)&&(_=Ag(_,r)),y=ar(y,_,!1,!0))}if(t.dirs&&(y=ar(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(t.dirs):t.dirs),t.transition){const x=Va(y.type)&&Ed(y)||y;$r(x,t.transition)}return g=y,ga(m),g}function Nd(n,e=!0){let t;for(let i=0;i<n.length;i++){const s=n[i];if(Eu(s)){if(s.type!==Vi||s.children==="v-if"){if(t)return;t=s}}else return}return t}const Tg=n=>{let e;for(const t in n)(t==="class"||t==="style"||Na(t))&&((e||(e={}))[t]=n[t]);return e},Ag=(n,e)=>{const t={};for(const i in n)(!Ua(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Cg(n,e,t){const{props:i,children:s,component:r}=n,{props:u,children:a,patchFlag:o}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&o>=0){if(o&1024)return!0;if(o&16)return i?fh(i,u,c):!!u;if(o&8){const d=e.dynamicProps;for(let l=0;l<d.length;l++){const f=d[l];if(Ud(u,i,f)&&!Ha(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===u?!1:i?u?fh(i,u,c):!0:!!u;return!1}function fh(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!dt(n,r)||Ud(e,n,r)&&!Ha(t,r))return!0}return!1}function Ud(n,e,t){const i=n[t],s=e[t];return t==="style"&&Mt(i)&&Mt(s)?!Ba(i,s):i!==s}function Pg({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Od={},Fd=()=>Object.create(Od),Bd=n=>Object.getPrototypeOf(n)===Od;function Rg(n,e,t,i=!1){const s={},r=Fd();n.propsDefaults=Object.create(null),zd(n,e,s,r);for(const u in n.propsOptions[0])u in s||(s[u]=void 0);t?n.props=i?s:Om(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function Dg(n,e,t,i){const{props:s,attrs:r,vnode:{patchFlag:u}}=n,a=yt(s),[o]=n.propsOptions;let c=!1;if((i||u>0)&&!(u&16)){if(u&8){const d=n.vnode.dynamicProps;for(let l=0;l<d.length;l++){let f=d[l];if(Ha(n.emitsOptions,f))continue;const h=e[f];if(o)if(dt(r,f))h!==r[f]&&(r[f]=h,c=!0);else{const p=ei(f);s[p]=fc(o,a,p,h,n,!1)}else h!==r[f]&&(r[f]=h,c=!0)}}}else{zd(n,e,s,r)&&(c=!0);let d;for(const l in a)(!e||!dt(e,l)&&((d=Ds(l))===l||!dt(e,d)))&&(o?t&&(t[l]!==void 0||t[d]!==void 0)&&(s[l]=fc(o,a,l,void 0,n,!0)):delete s[l]);if(r!==a)for(const l in r)(!e||!dt(e,l))&&(delete r[l],c=!0)}c&&Li(n.attrs,"set","")}function zd(n,e,t,i){const[s,r]=n.propsOptions;let u=!1,a;if(e)for(let o in e){if(Wr(o))continue;const c=e[o];let d;s&&dt(s,d=ei(o))?!r||!r.includes(d)?t[d]=c:(a||(a={}))[d]=c:Ha(n.emitsOptions,o)||(!(o in i)||c!==i[o])&&(i[o]=c,u=!0)}if(r){const o=yt(t),c=a||Et;for(let d=0;d<r.length;d++){const l=r[d];t[l]=fc(s,o,l,c[l],n,!dt(c,l))}}return u}function fc(n,e,t,i,s,r){const u=n[t];if(u!=null){const a=dt(u,"default");if(a&&i===void 0){const o=u.default;if(u.type!==Function&&!u.skipFactory&&it(o)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const d=vo(s);i=c[t]=o.call(null,e),d()}}else i=o;s.ce&&s.ce._setProp(t,i)}u[0]&&(r&&!a?i=!1:u[1]&&(i===""||i===Ds(t))&&(i=!0))}return i}const Ig=new WeakMap;function kd(n,e,t=!1){const i=t?Ig:e.propsCache,s=i.get(n);if(s)return s;const r=n.props,u={},a=[];let o=!1;if(!it(n)){const d=l=>{o=!0;const[f,h]=kd(l,e,!0);Kt(u,f),h&&a.push(...h)};!t&&e.mixins.length&&e.mixins.forEach(d),n.extends&&d(n.extends),n.mixins&&n.mixins.forEach(d)}if(!r&&!o)return Mt(n)&&i.set(n,Ss),Ss;if(tt(r))for(let d=0;d<r.length;d++){const l=ei(r[d]);dh(l)&&(u[l]=Et)}else if(r)for(const d in r){const l=ei(d);if(dh(l)){const f=r[d],h=u[l]=tt(f)||it(f)?{type:f}:Kt({},f),p=h.type;let v=!1,m=!0;if(tt(p))for(let g=0;g<p.length;++g){const _=p[g],y=it(_)&&_.name;if(y==="Boolean"){v=!0;break}else y==="String"&&(m=!1)}else v=it(p)&&p.name==="Boolean";h[0]=v,h[1]=m,(v||dt(h,"default"))&&a.push(l)}}const c=[u,a];return Mt(n)&&i.set(n,c),c}function dh(n){return n[0]!=="$"&&!Wr(n)}const Su=n=>n==="_"||n==="_ctx"||n==="$stable",wu=n=>tt(n)?n.map(ai):[ai(n)],Lg=(n,e,t)=>{if(e._n)return e;const i=Ym((...s)=>wu(e(...s)),t);return i._c=!1,i},Vd=(n,e,t)=>{const i=n._ctx;for(const s in n){if(Su(s))continue;const r=n[s];if(it(r))e[s]=Lg(s,r,i);else if(r!=null){const u=wu(r);e[s]=()=>u}}},Hd=(n,e)=>{const t=wu(e);n.slots.default=()=>t},Gd=(n,e,t)=>{for(const i in e)(t||!Su(i))&&(n[i]=e[i])},Ng=(n,e,t)=>{const i=n.slots=Fd();if(n.vnode.shapeFlag&32){const s=e._;s?(Gd(i,e,t),t&&Kf(i,"_",s,!0)):Vd(e,i)}else e&&Hd(n,e)},Ug=(n,e,t)=>{const{vnode:i,slots:s}=n;let r=!0,u=Et;if(i.shapeFlag&32){const a=e._;a?t&&a===1?r=!1:Gd(s,e,t):(r=!e.$stable,Vd(e,s)),u=e}else e&&(Hd(n,e),u={default:1});if(r)for(const a in s)!Su(a)&&u[a]==null&&delete s[a]},gn=Vg;function Og(n){return Fg(n)}function Fg(n,e){const t=Fa();t.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:u,createText:a,createComment:o,setText:c,setElementText:d,parentNode:l,nextSibling:f,setScopeId:h=fi,insertStaticContent:p}=n,v=(B,N,T,K=null,$=null,Y=null,Z=void 0,te=null,Q=!!N.dynamicChildren)=>{if(B===N)return;B&&!Er(B,N)&&(K=X(B),ee(B,$,Y,!0),B=null),N.patchFlag===-2&&(Q=!1,N.dynamicChildren=null),N.dynamicChildren&&B&&B.dynamicChildren&&B.dynamicChildren.hasOnce&&(N.dynamicChildren===Ss&&(N.dynamicChildren=[]),N.dynamicChildren.hasOnce=!0);const{type:L,ref:I,shapeFlag:j}=N;switch(L){case Ga:m(B,N,T,K);break;case Vi:g(B,N,T,K);break;case vl:B==null&&_(N,T,K,Z);break;case zn:A(B,N,T,K,$,Y,Z,te,Q);break;default:j&1?E(B,N,T,K,$,Y,Z,te,Q):j&6?O(B,N,T,K,$,Y,Z,te,Q):(j&64||j&128)&&L.process(B,N,T,K,$,Y,Z,te,Q,he)}I!=null&&$?Yr(I,B&&B.ref,Y,N||B,!N):I==null&&B&&B.ref!=null&&Yr(B.ref,null,Y,B,!0)},m=(B,N,T,K)=>{if(B==null)i(N.el=a(N.children),T,K);else{const $=N.el=B.el;N.children!==B.children&&c($,N.children)}},g=(B,N,T,K)=>{B==null?i(N.el=o(N.children||""),T,K):N.el=B.el},_=(B,N,T,K)=>{[B.el,B.anchor]=p(B.children,N,T,K,B.el,B.anchor)},y=({el:B,anchor:N},T,K)=>{let $;for(;B&&B!==N;)$=f(B),i(B,T,K),B=$;i(N,T,K)},x=({el:B,anchor:N})=>{let T;for(;B&&B!==N;)T=f(B),s(B),B=T;s(N)},E=(B,N,T,K,$,Y,Z,te,Q)=>{if(N.type==="svg"?Z="svg":N.type==="math"&&(Z="mathml"),B==null)S(N,T,K,$,Y,Z,te,Q);else{const L=B.el&&B.el._isVueCE?B.el:null;try{L&&L._beginPatch(),P(B,N,$,Y,Z,te,Q)}finally{L&&L._endPatch()}}},S=(B,N,T,K,$,Y,Z,te)=>{let Q,L;const{props:I,shapeFlag:j,transition:ie,dirs:de}=B;if(Q=B.el=u(B.type,Y,I&&I.is,I),j&8?d(Q,B.children):j&16&&R(B.children,Q,null,K,$,gl(B,Y),Z,te),de&&us(B,null,K,"created"),w(Q,B,B.scopeId,Z,K),I){for(const Re in I)Re!=="value"&&!Wr(Re)&&r(Q,Re,null,I[Re],Y,K);"value"in I&&r(Q,"value",null,I.value,Y),(L=I.onVnodeBeforeMount)&&ii(L,K,B)}de&&us(B,null,K,"beforeMount");const pe=Bg($,ie);pe?ie.beforeEnter(Q):ie&&!ie.persisted&&(Q[kg]=!0),i(Q,N,T),((L=I&&I.onVnodeMounted)||pe||de)&&gn(()=>{try{L&&ii(L,K,B),pe&&ie.enter(Q),de&&us(B,null,K,"mounted")}finally{}},$)},w=(B,N,T,K,$)=>{if(T&&h(B,T),K)for(let Y=0;Y<K.length;Y++)h(B,K[Y]);if($){let Y=$.subTree;if(N===Y||Xd(Y.type)&&(Y.ssContent===N||Y.ssFallback===N)){const Z=$.vnode;w(B,Z,Z.scopeId,Z.slotScopeIds,$.parent)}}},R=(B,N,T,K,$,Y,Z,te,Q=0)=>{for(let L=Q;L<B.length;L++){const I=B[L]=te?Ii(B[L]):ai(B[L]);v(null,I,N,T,K,$,Y,Z,te)}},P=(B,N,T,K,$,Y,Z)=>{const te=N.el=B.el;let{patchFlag:Q,dynamicChildren:L,dirs:I}=N;Q|=B.patchFlag&16;const j=B.props||Et,ie=N.props||Et;let de;if(T&&hs(T,!1),(de=ie.onVnodeBeforeUpdate)&&ii(de,T,N,B),I&&us(N,B,T,"beforeUpdate"),T&&hs(T,!0),L&&(!B.dynamicChildren||B.dynamicChildren.length!==L.length)&&(Q=0,Z=!1,L=null),(j.innerHTML&&ie.innerHTML==null||j.textContent&&ie.textContent==null)&&d(te,""),L?b(B.dynamicChildren,L,te,T,K,gl(N,$),Y):Z||z(B,N,te,null,T,K,gl(N,$),Y,!1),Q>0){if(Q&16)M(te,j,ie,T,$);else if(Q&2&&j.class!==ie.class&&r(te,"class",null,ie.class,$),Q&4&&r(te,"style",j.style,ie.style,$),Q&8){const pe=N.dynamicProps;for(let Re=0;Re<pe.length;Re++){const Se=pe[Re],Te=j[Se],je=ie[Se];(je!==Te||Se==="value")&&r(te,Se,Te,je,$,T)}}Q&1&&B.children!==N.children&&d(te,N.children)}else!Z&&L==null&&M(te,j,ie,T,$);((de=ie.onVnodeUpdated)||I)&&gn(()=>{de&&ii(de,T,N,B),I&&us(N,B,T,"updated")},K)},b=(B,N,T,K,$,Y,Z)=>{for(let te=0;te<N.length;te++){const Q=B[te],L=N[te],I=Q.el||Jr(Q),j=I&&(Q.type===zn||!Er(Q,L)||Q.shapeFlag&198)?l(I):T;v(Q,L,j,null,K,$,Y,Z,!0)}},M=(B,N,T,K,$)=>{if(N!==T){if(N!==Et)for(const Y in N)!Wr(Y)&&!(Y in T)&&r(B,Y,N[Y],null,$,K);for(const Y in T){if(Wr(Y))continue;const Z=T[Y],te=N[Y];Z!==te&&Y!=="value"&&r(B,Y,te,Z,$,K)}"value"in T&&r(B,"value",N.value,T.value,$)}},A=(B,N,T,K,$,Y,Z,te,Q)=>{const L=N.el=B?B.el:a(""),I=N.anchor=B?B.anchor:a("");let{patchFlag:j,dynamicChildren:ie,slotScopeIds:de}=N;de&&(te=te?te.concat(de):de),B==null?(i(L,T,K),i(I,T,K),R(N.children||[],T,I,$,Y,Z,te,Q)):j>0&&j&64&&ie&&B.dynamicChildren&&B.dynamicChildren.length===ie.length?(b(B.dynamicChildren,ie,T,$,Y,Z,te),(N.key!=null||$&&N===$.subTree)&&Wd(B,N,!0)):z(B,N,T,I,$,Y,Z,te,Q)},O=(B,N,T,K,$,Y,Z,te,Q)=>{N.slotScopeIds=te,B==null?N.shapeFlag&512?$.ctx.activate(N,T,K,Z,Q):U(N,T,K,$,Y,Z,Q):C(B,N,Q)},U=(B,N,T,K,$,Y,Z)=>{const te=B.component=Kg(B,K,$);if(bu(B)&&(te.ctx.renderer=he),Jg(te,!1,Z),te.asyncDep){if($&&$.registerDep(te,D,Z,Y),!B.el){const Q=te.subTree=is(Vi);g(null,Q,N,T),B.placeholder=Q.el}}else D(te,B,N,T,$,Y,Z)},C=(B,N,T)=>{const K=N.component=B.component;if(Cg(B,N,T))if(K.asyncDep&&!K.asyncResolved){N.el=B.el,N.placeholder=B.placeholder,F(K,N,T);return}else K.next=N,K.update();else N.el=B.el,N.placeholder=B.placeholder,K.vnode=N},D=(B,N,T,K,$,Y,Z)=>{const te=()=>{if(B.isMounted){let{next:j,bu:ie,u:de,parent:pe,vnode:Re}=B;{const Ce=jd(B);if(Ce){j&&(j.el=Re.el,F(B,j,Z)),Ce.asyncDep.then(()=>{const Ge=()=>{B.job.flags&8||($&&$.pendingBranch?gn(Ge,$):L())};Ge.flags=48,gn(Ge,$)});return}}let Se=j,Te;hs(B,!1),j?(j.el=Re.el,F(B,j,Z)):j=Re,ie&&al(ie),(Te=j.props&&j.props.onVnodeBeforeUpdate)&&ii(Te,pe,j,Re),hs(B,!0);const je=hh(B),Ae=B.subTree;B.subTree=je,v(Ae,je,l(Ae.el||Jr(Ae)),X(Ae),B,$,Y),j.el=je.el,Se===null&&Pg(B,je.el),de&&gn(de,$),(Te=j.props&&j.props.onVnodeUpdated)&&gn(()=>ii(Te,pe,j,Re),$)}else{let j;const{el:ie,props:de}=N,{bm:pe,m:Re,parent:Se,root:Te,type:je}=B,Ae=Kr(N);hs(B,!1),pe&&al(pe),!Ae&&(j=de&&de.onVnodeBeforeMount)&&ii(j,Se,N),hs(B,!0);{Te.ce&&Te.ce._hasShadowRoot()&&Te.ce._injectChildStyle(je,B.parent?B.parent.type:void 0);const Ce=B.subTree=hh(B);v(null,Ce,T,K,B,$,Y),N.el=Ce.el}if(Re&&gn(Re,$),!Ae&&(j=de&&de.onVnodeMounted)){const Ce=N;gn(()=>ii(j,Se,Ce),$)}(N.shapeFlag&256||Se&&Kr(Se.vnode)&&Se.vnode.shapeFlag&256)&&B.a&&gn(B.a,$),B.isMounted=!0,N=T=K=null}};B.scope.on();const Q=B.effect=new Qf(te);B.scope.off();const L=B.update=Q.run.bind(Q),I=B.job=Q.runIfDirty.bind(Q);I.i=B,I.id=B.uid,Q.scheduler=()=>xu(I),hs(B,!0),L()},F=(B,N,T)=>{N.component=B;const K=B.vnode.props;B.vnode=N,B.next=null,Dg(B,N.props,K,T),Ug(B,N.children,T),pi(),_d(B),mi()},z=(B,N,T,K,$,Y,Z,te,Q=!1)=>{const L=B&&B.children,I=B?B.shapeFlag:0,j=N.children,{patchFlag:ie,shapeFlag:de}=N;if(ie>0){if(ie&128){ae(L,j,T,K,$,Y,Z,te,Q);return}else if(ie&256){G(L,j,T,K,$,Y,Z,te,Q);return}}de&8?(I&16&&k(L,$,Y),j!==L&&d(T,j)):I&16?de&16?ae(L,j,T,K,$,Y,Z,te,Q):k(L,$,Y,!0):(I&8&&d(T,""),de&16&&R(j,T,K,$,Y,Z,te,Q))},G=(B,N,T,K,$,Y,Z,te,Q)=>{B=B||Ss,N=N||Ss;const L=B.length,I=N.length,j=Math.min(L,I);let ie;for(ie=0;ie<j;ie++){const de=N[ie]=Q?Ii(N[ie]):ai(N[ie]);v(B[ie],de,T,null,$,Y,Z,te,Q)}L>I?k(B,$,Y,!0,!1,j):R(N,T,K,$,Y,Z,te,Q,j)},ae=(B,N,T,K,$,Y,Z,te,Q)=>{let L=0;const I=N.length;let j=B.length-1,ie=I-1;for(;L<=j&&L<=ie;){const de=B[L],pe=N[L]=Q?Ii(N[L]):ai(N[L]);if(Er(de,pe))v(de,pe,T,null,$,Y,Z,te,Q);else break;L++}for(;L<=j&&L<=ie;){const de=B[j],pe=N[ie]=Q?Ii(N[ie]):ai(N[ie]);if(Er(de,pe))v(de,pe,T,null,$,Y,Z,te,Q);else break;j--,ie--}if(L>j){if(L<=ie){const de=ie+1,pe=de<I?N[de].el:K;for(;L<=ie;)v(null,N[L]=Q?Ii(N[L]):ai(N[L]),T,pe,$,Y,Z,te,Q),L++}}else if(L>ie)for(;L<=j;)ee(B[L],$,Y,!0),L++;else{const de=L,pe=L,Re=new Map;for(L=pe;L<=ie;L++){const De=N[L]=Q?Ii(N[L]):ai(N[L]);De.key!=null&&Re.set(De.key,L)}let Se,Te=0;const je=ie-pe+1;let Ae=!1,Ce=0;const Ge=new Array(je);for(L=0;L<je;L++)Ge[L]=0;for(L=de;L<=j;L++){const De=B[L];if(Te>=je){ee(De,$,Y,!0);continue}let ye;if(De.key!=null)ye=Re.get(De.key);else for(Se=pe;Se<=ie;Se++)if(Ge[Se-pe]===0&&Er(De,N[Se])){ye=Se;break}ye===void 0?ee(De,$,Y,!0):(Ge[ye-pe]=L+1,ye>=Ce?Ce=ye:Ae=!0,v(De,N[ye],T,null,$,Y,Z,te,Q),Te++)}const Xe=Ae?zg(Ge):Ss;for(Se=Xe.length-1,L=je-1;L>=0;L--){const De=pe+L,ye=N[De],Ie=N[De+1],Ne=De+1<I?Ie.el||Jr(Ie):K;Ge[L]===0?v(null,ye,T,Ne,$,Y,Z,te,Q):Ae&&(Se<0||L!==Xe[Se]?oe(ye,T,Ne,2):Se--)}}},oe=(B,N,T,K,$=null)=>{const{el:Y,type:Z,transition:te,children:Q,shapeFlag:L}=B;if(L&6){oe(B.component.subTree,N,T,K);return}if(L&128){B.suspense.move(N,T,K);return}if(L&64){Z.move(B,N,T,he);return}if(Z===zn){i(Y,N,T);for(let j=0;j<Q.length;j++)oe(Q[j],N,T,K);i(B.anchor,N,T);return}if(Z===vl){y(B,N,T);return}if(K!==2&&L&1&&te)if(K===0)te.persisted&&!Y[pl]?i(Y,N,T):(te.beforeEnter(Y),i(Y,N,T),gn(()=>te.enter(Y),$));else{const{leave:j,delayLeave:ie,afterLeave:de}=te,pe=()=>{B.ctx.isUnmounted?s(Y):i(Y,N,T)},Re=()=>{const Se=Y._isLeaving||!!Y[pl];Y._isLeaving&&Y[pl](!0),te.persisted&&!Se?pe():j(Y,()=>{pe(),de&&de()})};ie?ie(Y,pe,Re):Re()}else i(Y,N,T)},ee=(B,N,T,K=!1,$=!1)=>{const{type:Y,props:Z,ref:te,children:Q,dynamicChildren:L,shapeFlag:I,patchFlag:j,dirs:ie,cacheIndex:de,memo:pe}=B;if((j===-2||L&&L.hasOnce)&&($=!1),te!=null&&(pi(),Yr(te,null,T,B,!0),mi()),de!=null&&(!B.ctx||B.ctx===N)&&(N.renderCache[de]=void 0),I&256&&N.ctx.deactivate(B))return;const Re=I&1&&ie,Se=!Kr(B);let Te;if(Se&&(Te=Z&&Z.onVnodeBeforeUnmount)&&ii(Te,N,B),I&6)ce(B.component,T,K);else{if(I&128){B.suspense.unmount(T,K);return}Re&&us(B,null,N,"beforeUnmount"),I&64?B.type.remove(B,N,T,he,K):L&&!L.hasOnce&&(Y!==zn||j>0&&j&64)?k(L,N,T,!1,!0):(Y===zn&&j&384||!$&&I&16)&&k(Q,N,T),K&&ue(B)}const je=pe!=null&&de==null;(Se&&(Te=Z&&Z.onVnodeUnmounted)||Re||je)&&gn(()=>{Te&&ii(Te,N,B),Re&&us(B,null,N,"unmounted"),je&&(B.el=null)},T)},ue=B=>{const{type:N,el:T,anchor:K,transition:$}=B,Y=N===zn;if(Y&&!$){se(T,K);return}if(N===vl){x(B),$&&!$.persisted&&$.afterLeave&&$.afterLeave();return}const Z=Y?lc(B):B,te=()=>{Y?l(T)&&se(T,K):s(T),$&&!$.persisted&&$.afterLeave&&$.afterLeave()};if(Z&&Z.shapeFlag&1&&$&&!$.persisted){const{leave:Q,delayLeave:L}=$,I=Z.el,j=()=>Q(I,te);L?L(I,te,j):j()}else te()},se=(B,N)=>{let T;for(;B!==N;)T=f(B),s(B),B=T;s(N)},ce=(B,N,T)=>{const{bum:K,scope:$,job:Y,subTree:Z,um:te,m:Q,a:L}=B;ph(Q),ph(L),K&&al(K),$.stop(),Y?(Y.flags|=8,ee(Z,B,N,T)):Z&&(Z.transition=B.vnode.transition,ee(Z,B,N,T)),te&&gn(te,N);const I=()=>{B.isUnmounted=!0};I.flags=16,gn(I,N)},k=(B,N,T,K=!1,$=!1,Y=0)=>{for(let Z=Y;Z<B.length;Z++)ee(B[Z],N,T,K,$)},X=B=>{if(B.shapeFlag&6)return X(B.component.subTree);if(B.shapeFlag&128)return B.suspense.next();const N=f(B.anchor||B.el),T=N&&N[eg];return T?f(T):N},re=(B,N,T)=>{const K=B&&N._vnode?void 0:B&&B.component?B.component.uid:Yg();$m(()=>{B==null?N._vnode&&ee(N._vnode,null,null,!0):v(N._vnode||null,B,N,null,null,null,T),N._vnode=B},K)},he={p:v,um:ee,m:oe,r:ue,mt:U,mc:R,pc:z,pbc:b,n:X,o:n};return{render:re,hydrate:void 0,createApp:Mg(re)}}function gl({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function hs({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Bg(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Wd(n,e,t=!1){const i=n.children,s=e.children;if(tt(i)&&tt(s))for(let r=0;r<i.length;r++){const u=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Ii(s[r]),a.el=u.el),!t&&a.patchFlag!==-2&&Wd(u,a)),a.type===Ga&&(a.patchFlag===-1&&(a=s[r]=Ii(a)),a.el=u.el),a.type===Vi&&!a.el&&(a.el=u.el)}}function zg(n){const e=n.slice(),t=[0];let i,s,r,u,a;const o=n.length;for(i=0;i<o;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(r=0,u=t.length-1;r<u;)a=r+u>>1,n[t[a]]<c?r=a+1:u=a;c<n[t[r]]&&(r>0&&(e[i]=t[r-1]),t[r]=i)}}for(r=t.length,u=t[r-1];r-- >0;)t[r]=u,u=e[u];return t}function jd(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:jd(e)}function ph(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Jr(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return Jr(e.subTree);const t=n.suspense;return t&&t.activeBranch?Jr(t.activeBranch):null}const Xd=n=>n.__isSuspense,kg=Symbol("_deferredEnter");function Vg(n,e){e&&e.pendingBranch?tt(n)?e.effects.push(...n):e.effects.push(n):Xm(n)}const zn=Symbol.for("v-fgt"),Ga=Symbol.for("v-txt"),Vi=Symbol.for("v-cmt"),vl=Symbol.for("v-stc"),Ts=[];let Dn=null;function na(n=!1){Ts.push(Dn=n?null:[])}function $d(){Ts.pop(),Dn=Ts[Ts.length-1]||null}let ao=1;function mh(n,e=!1){ao+=n,n<0&&Dn&&e&&(Dn.hasOnce=!0)}function Hg(n){return n.dynamicChildren=ao>0?Dn||Ss:null,$d(),ao>0&&Dn&&Dn.push(n),n}function ia(n,e,t,i,s,r){return Hg(Fi(n,e,t,i,s,r,!0))}function Eu(n){return n?n.__v_isVNode===!0:!1}function Er(n,e){return n.type===e.type&&n.key===e.key}const Yd=({key:n})=>n??null,sa=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Bt(n)||dn(n)||it(n)?{i:kn,r:n,k:e,f:!!t}:n:null);function Fi(n,e=null,t=null,i=0,s=null,r=n===zn?0:1,u=!1,a=!1){const o={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Yd(e),ref:e&&sa(e),scopeId:Md,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:kn};return a?(_a(o,t),r&128&&n.normalize(o)):t&&(o.shapeFlag|=Bt(t)?8:16),ao>0&&!u&&Dn&&(o.patchFlag>0||r&6)&&o.patchFlag!==32&&Dn.push(o),o}const is=Gg;function Gg(n,e=null,t=null,i=0,s=null,r=!1){if((!n||n===dg)&&(n=Vi),Eu(n)){const a=ar(n,e,!0);return t&&_a(a,t),ao>0&&!r&&Dn&&(a.shapeFlag&6?Dn[Dn.indexOf(n)]=a:Dn.push(a)),a.patchFlag=-2,a}if(t0(n)&&(n=n.__vccOpts),e){e=Wg(e);let{class:a,style:o}=e;a&&!Bt(a)&&(e.class=hu(a)),Mt(o)&&(_u(o)&&!tt(o)&&(o=Kt({},o)),e.style=uu(o))}const u=Bt(n)?1:Xd(n)?128:Va(n)?64:Mt(n)?4:it(n)?2:0;return Fi(n,e,t,i,s,u,r,!0)}function Wg(n){return n?_u(n)?Kt({},n):Bd(n)?Kt({},n[Zd]||n):n:null}function ar(n,e,t=!1,i=!1){const{props:s,ref:r,patchFlag:u,children:a,transition:o}=n,c=e?Xg(s||{},e):s,d={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Yd(c),ref:e&&e.ref?t&&r?tt(r)?r.concat(sa(e)):[r,sa(e)]:sa(e):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==zn?u===-1?16:u|16:u,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:o,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ar(n.ssContent),ssFallback:n.ssFallback&&ar(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return o&&i&&$r(d,o.clone(d)),d}function jg(n=" ",e=0){return is(Ga,null,n,e)}function ai(n){return n==null||typeof n=="boolean"?is(Vi):tt(n)?is(zn,null,n.slice()):Eu(n)?Ii(n):is(Ga,null,String(n))}function Ii(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ar(n)}function _a(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(tt(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),_a(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!Bd(e)?e._ctx=kn:s===3&&kn&&(kn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(it(e)){if(i&65){_a(n,{default:e});return}e={default:e,_ctx:kn},t=32}else e=String(e),i&64?(t=16,e=[jg(e)]):t=8;n.children=e,n.shapeFlag|=t}function Xg(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=hu([e.class,i.class]));else if(s==="style")e.style=uu([e.style,i.style]);else if(Na(s)){const r=e[s],u=i[s];u&&r!==u&&!(tt(r)&&r.includes(u))?e[s]=r?[].concat(r,u):u:u==null&&r==null&&!Ua(s)&&(e[s]=u)}else s!==""&&(e[s]=i[s])}return e}function ii(n,e,t,i=null){ni(n,e,7,[t,i])}const $g=Id();let Kd=0;function Yg(){return Kd}function Kg(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||$g,r={uid:Kd++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ym(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:kd(i,s),emitsOptions:Ld(i,s),emit:null,emitted:null,propsDefaults:Et,inheritAttrs:i.inheritAttrs,ctx:Et,data:Et,props:Et,attrs:Et,slots:Et,refs:Et,setupState:Et,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=wg.bind(null,r),n.ce&&n.ce(r),r}let xn=null;const qg=()=>xn||kn;let xa,lo;{const n=Fa(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),r=>{s.length>1?s.forEach(u=>u(r)):s[0](r)}};xa=e("__VUE_INSTANCE_SETTERS__",t=>xn=t),lo=e("__VUE_SSR_SETTERS__",t=>co=t)}const vo=n=>{const e=xn;return xa(n),n.scope.on(),()=>{n.scope.off(),xa(e)}},gh=()=>{xn&&xn.scope.off(),xa(null)};function qd(n){return n.vnode.shapeFlag&4}let co=!1;function Jg(n,e=!1,t=!1){e&&lo(e);const{props:i,children:s}=n.vnode,r=qd(n);Rg(n,i,r,e),Ng(n,s,t||e);const u=r?Zg(n,e):void 0;return e&&lo(!1),u}function Zg(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,mg);const{setup:i}=t;if(i){pi();const s=n.setupContext=i.length>1?e0(n):null,r=vo(n),u=go(i,n,0,[n.props,s]),a=jf(u);if(mi(),r(),(a||n.sp)&&!Kr(n)&&Ad(n),a){if(u.then(gh,gh),e)return u.then(o=>{lo(!0);try{vh(n,o,e)}finally{lo(!1)}}).catch(o=>{ka(o,n,0,void 0,!0),n.ssrRender=(c,d)=>d("<!---->")});n.asyncDep=u}else vh(n,u)}else Jd(n)}function vh(n,e,t){it(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:Mt(e)&&(n.setupState=md(e)),Jd(n)}function Jd(n,e,t){const i=n.type;n.render||(n.render=i.render||fi);{const s=vo(n);pi();try{gg(n)}finally{mi(),s()}}}const Zd=Symbol(),Qg={get(n,e){return fn(n,"get",""),e===Zd?n:n[e]}};function e0(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Qg),slots:n.slots,emit:n.emit,expose:e}}function Wa(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(md(Fm(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in qr)return qr[t](n)},has(e,t){return t in e||t in qr}})):n.proxy}function t0(n){return it(n)&&"__vccOpts"in n}const Kn=(n,e)=>Vm(n,e,co),n0="3.5.45";/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let dc;const yh=typeof window<"u"&&window.trustedTypes;if(yh)try{dc=yh.createPolicy("vue",{createHTML:n=>n})}catch{}const Qd=dc?n=>dc.createHTML(n):n=>n,i0="http://www.w3.org/2000/svg",s0="http://www.w3.org/1998/Math/MathML",Di=typeof document<"u"?document:null,_h=Di&&Di.createElement("template"),r0={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?Di.createElementNS(i0,n):e==="mathml"?Di.createElementNS(s0,n):t?Di.createElement(n,{is:t}):Di.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Di.createTextNode(n),createComment:n=>Di.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Di.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,r){const u=t?t.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===r||!(s=s.nextSibling)););else{_h.innerHTML=Qd(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=_h.content;if(i==="svg"||i==="mathml"){const o=a.firstChild;for(;o.firstChild;)a.appendChild(o.firstChild);a.removeChild(o)}e.insertBefore(a,t)}return[u?u.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},o0=Symbol("_vtc");function a0(n,e,t){const i=n[o0];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const ba=Symbol("_vod"),ep=Symbol("_vsh"),l0={name:"show",beforeMount(n,{value:e},{transition:t}){n[ba]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):Tr(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),Tr(n,!0),i.enter(n)):i.leave(n,()=>{Tr(n,!1)}):Tr(n,e))},beforeUnmount(n,{value:e}){Tr(n,e)}};function Tr(n,e){n.style.display=e?n[ba]:"none",n[ep]=!e}const c0=Symbol(""),u0=/(?:^|;)\s*display\s*:/;function h0(n,e,t){const i=n.style,s=Bt(t);let r=!1;if(t&&!s){if(e)if(Bt(e))for(const u of e.split(";")){const a=u.slice(0,u.indexOf(":")).trim();t[a]==null&&Vr(i,a,"")}else for(const u in e)t[u]==null&&Vr(i,u,"");for(const u in t){u==="display"&&(r=!0);const a=t[u];a!=null?d0(n,u,!Bt(e)&&e?e[u]:void 0,a)||Vr(i,u,a):Vr(i,u,"")}}else if(s){if(e!==t){const u=i[c0];u&&(t+=";"+u),i.cssText=t,r=u0.test(t)}}else e&&n.removeAttribute("style");ba in n&&((!s||e!==t)&&(n[ba]=r?i.display:""),n[ep]&&(i.display="none"))}const So=/\s*!important$/;function Vr(n,e,t){if(tt(t))t.forEach(i=>Vr(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))So.test(t)?n.setProperty(e,t.replace(So,""),"important"):n.setProperty(e,t);else{const i=f0(n,e);So.test(t)?n.setProperty(Ds(i),t.replace(So,""),"important"):n[i]=t}}const xh=["Webkit","Moz","ms"],yl={};function f0(n,e){const t=yl[e];if(t)return t;let i=ei(e);if(i!=="filter"&&i in n)return yl[e]=i;i=Yf(i);for(let s=0;s<xh.length;s++){const r=xh[s]+i;if(r in n)return yl[e]=r}return e}function d0(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Bt(i)&&t===i}const bh="http://www.w3.org/1999/xlink";function Mh(n,e,t,i,s,r=mm(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(bh,e.slice(6,e.length)):n.setAttributeNS(bh,e,t):t==null||r&&!qf(t)?n.removeAttribute(e):n.setAttribute(e,r?"":di(t)?String(t):t)}function Sh(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Qd(t):t);return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,o=t==null?n.type==="checkbox"?"on":"":String(t);(a!==o||!("_value"in n))&&(n.value=o),t==null&&n.removeAttribute(e),n._value=t;return}let u=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=qf(t):t==null&&a==="string"?(t="",u=!0):a==="number"&&(t=0,u=!0)}try{n[e]=t}catch{}u&&n.removeAttribute(s||e)}function p0(n,e,t,i){n.addEventListener(e,t,i)}function m0(n,e,t,i){n.removeEventListener(e,t,i)}const wh=Symbol("_vei");function g0(n,e,t,i,s=null){const r=n[wh]||(n[wh]={}),u=r[e];if(i&&u)u.value=i;else{const[a,o]=_0(e);if(i){const c=r[e]=M0(i,s);p0(n,a,c,o)}else u&&(m0(n,a,u,o),r[e]=void 0)}}const v0=/(Once|Passive|Capture)$/,y0=/^on:?(?:Once|Passive|Capture)$/;function _0(n){let e,t;for(;(t=n.match(v0))&&!y0.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Ds(n.slice(2)),e]}let _l=0;const x0=Promise.resolve(),b0=()=>_l||(x0.then(()=>_l=0),_l=Date.now());function M0(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const s=t.value;if(tt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const u=s.slice(),a=[i];for(let o=0;o<u.length&&!i._stopped;o++){const c=u[o];c&&ni(c,e,5,a)}}else ni(s,e,5,[i])};return t.value=n,t.attached=b0(),t}const Eh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,S0=(n,e,t,i,s,r)=>{const u=s==="svg";e==="class"?a0(n,i,u):e==="style"?h0(n,t,i):Na(e)?Ua(e)||g0(n,e,t,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):w0(n,e,i,u))?(Sh(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Mh(n,e,i,u,r,e!=="value")):n._isVueCE&&(E0(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Bt(i)))?Sh(n,ei(e),i,r,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Mh(n,e,i,u))};function w0(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Eh(e)&&it(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Eh(e)&&Bt(t)?!1:e in n}function E0(n,e){const t=n._def.props;if(!t)return!1;const i=ei(e);return Array.isArray(t)?t.some(s=>ei(s)===i):Object.keys(t).some(s=>ei(s)===i)}const T0=Kt({patchProp:S0},r0);let Th;function A0(){return Th||(Th=Og(T0))}const C0=((...n)=>{const e=A0().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=R0(i);if(!s)return;const r=e._component;!it(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const u=t(s,!1,P0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),u},e});function P0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function R0(n){return Bt(n)?document.querySelector(n):n}const ft=1.12,Sn=1.28,tp=.244,np=1.77,D0=6,I0=.0254,Pn=D0*I0/((np+2*tp)*ft),Ma=1.44*ft,Sa=.46*ft,ip=.24*ft;function Ah(n){return n*Pn*3.6}const L0=[{name:"Dirty Sink",surface:"Stainless steel",description:"Soapy bends around the drain.",color:7900308,accent:10345962,grip:.74,width:3.6,rx:11,rz:7.8,bend:1.3,hill:.28,ramps:[{crest:14,height:.68},{crest:86,height:.56}]},{name:"Charcuterie Board",surface:"End-grain wood",description:"Fast sweepers between the cheese and crackers.",color:10249016,accent:16104310,grip:1.02,width:3.8,rx:12.4,rz:7.3,bend:2,hill:.4,ramps:[{crest:24,height:.73},{crest:145,height:.64}]},{name:"Electric Grill",surface:"Ribbed cast iron",description:"Tight corners and greasy rollers.",color:4931905,accent:16742730,grip:.86,width:3.25,rx:10.2,rz:7.5,bend:2.7,hill:.55,ramps:[{crest:12,height:.62},{crest:137,height:.77}]}],sp=L0.map(n=>({...n,width:n.width*Sn,rx:n.rx*Sn,rz:n.rz*Sn,bend:n.bend*Sn,hill:n.hill*Sn,ramps:n.ramps.map(e=>({...e,height:e.height*Sn}))})),wn=[...sp,{name:"Lunar",surface:"Mountain arena",description:"Roam the ridges and land the first topping hit in each round.",color:7829122,accent:9953507,grip:1.65,width:0,rx:0,rz:0,bend:0,hill:0,ramps:[]}],Lt=160,wa=2,pc=7,mc=5,vt=(n,e,t)=>Math.max(e,Math.min(t,n)),Ea=n=>(n%Lt+Lt)%Lt,On=n=>Math.atan2(Math.sin(n),Math.cos(n));function N0(n){return Array.from({length:Lt},(e,t)=>{const i=t/Lt*Math.PI*2;let s=0;for(const r of n.ramps){const u=t-r.crest;s+=r.height*Math.max(0,1+u/(u<0?pc:-mc))}return{x:n.rx*Math.sin(i)+n.bend*Math.sin(i*2),z:n.rz*Math.cos(i)+n.bend*.37*Math.sin(i*3),y:s+.24+n.hill*(.5+.5*Math.sin(i*3-.7))}})}const Tu=sp.map(N0);function Ut(n,e){const t=Tu[n],i=Ea(e),s=Math.floor(i),r=i-s,u=t[s],a=t[(s+1)%Lt],o=Math.atan2(a.z-u.z,a.x-u.x);return{x:u.x+(a.x-u.x)*r,z:u.z+(a.z-u.z)*r,y:u.y+(a.y-u.y)*r,heading:o}}function bs(n,e,t){const i=Tu[n];let s=1/0,r=0,u=0;for(let a=0;a<Lt;a++){const o=i[a],c=i[(a+1)%Lt],d=c.x-o.x,l=c.z-o.z,f=vt(((e-o.x)*d+(t-o.z)*l)/(d*d+l*l),0,1),h=e-o.x-d*f,p=t-o.z-l*f,v=h*h+p*p;v>=s||(s=v,r=a+f,u=(p*d-h*l)/Math.hypot(d,l))}return{distance:Math.sqrt(s),index:Ea(r),offset:u}}const wt=3,It=1.5,hi=31*It,Wt=192,lr=88*It,Ch=8.2,rp=11.6,op=3,ap=2400,U0=72,Ta=[{x:-20.4,z:9.6,heading:-.25},{x:20.4,z:-9.6,heading:Math.PI-.25}],Ar=new Map;function O0(n){let e=n>>>0;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),i=Array.from({length:11},(r,u)=>{const a=u<7?17+t()*9:4+t()*8,o=u*Math.PI*2/7+t()*.6;return{x:Math.cos(o)*a,z:Math.sin(o)*a,radius:3.8+t()*7.3,height:8+t()*10,rotation:t()*Math.PI}}),s=new Float32Array((Wt+1)**2);for(let r=0;r<=Wt;r++)for(let u=0;u<=Wt;u++){const a=(u/Wt-.5)*lr/It,o=(r/Wt-.5)*lr/It,c=Math.hypot(a,o),d=-2.8*Math.exp(-((a-2)**2+(o+5)**2)/88);let l=1.1*Math.sin(a*.26+o*.1)*Math.cos(o*.33)+d;for(const f of i){const h=a-f.x,p=o-f.z,v=Math.cos(f.rotation),m=Math.sin(f.rotation),g=Math.hypot((h*v+p*m)*1.15,(-h*m+p*v)*.66)/f.radius;l+=f.height*Math.exp(-(g**1.68)*2)}l+=.44*Math.sin(a*.95+Math.sin(o*.57))*Math.cos(o*.78)+.23*Math.sin(a*1.78-o*1.1)*Math.cos(o*1.46+a*.6);for(const f of Ta){const h=Math.hypot(a-f.x/It,o-f.z/It),p=Math.max(0,Math.min(1,(h-2.5)/5.1));l=5.3+(l-5.3)*p*p*(3-2*p)}s[r*(Wt+1)+u]=(l-Math.max(0,c-33)*.95)*It}return s}function lp(n){const e=Ar.get(n);if(e)return e;const t=O0(n);return Ar.size>=6&&Ar.delete(Ar.keys().next().value),Ar.set(n,t),t}function Yt(n,e,t){const i=lp(n),s=Math.max(0,Math.min(Wt-.001,(e/lr+.5)*Wt)),r=Math.max(0,Math.min(Wt-.001,(t/lr+.5)*Wt)),u=Math.floor(s),a=Math.floor(r),o=s-u,c=r-a,d=a*(Wt+1)+u,l=d+Wt+1;return o+c<=1?i[d]+o*(i[d+1]-i[d])+c*(i[l]-i[d]):i[l+1]+(1-o)*(i[l]-i[l+1])+(1-c)*(i[d+1]-i[l+1])}function ws(n,e,t,i,s){const r=Math.cos(i)*s,u=Math.sin(i)*s;return(Yt(n,e+r,t+u)-Yt(n,e-r,t-u))/(2*s)}const In=[{name:"Classic mustard",color:16760086,wins:0,weapon:{name:"Mustard squirt",speed:22,radius:.1,drag:.09,lift:.08}},{name:"Ketchup",color:12854297,wins:0,weapon:{name:"Ketchup splat",speed:18,radius:.21,drag:.14,lift:.12}},{name:"Pickle relish",color:6521131,wins:1,weapon:{name:"Relish clump",speed:17,radius:.25,drag:.13,lift:.24}},{name:"Crispy onions",color:14260816,wins:2,weapon:{name:"Crispy onion burst",speed:20,radius:.22,drag:.11,lift:.15}},{name:"Chili crunch",color:7740688,wins:4,weapon:{name:"Chili crunch lob",speed:16,radius:.25,drag:.16,lift:.52}},{name:"Jalapeños",color:4293160,wins:6,weapon:{name:"Jalapeño ring",speed:23,radius:.14,drag:.12,lift:.18}}],Ui=()=>({throttle:0,steer:0,brake:!1,boost:!1,fire:!1,ready:!1,rematch:!1,rear:!1,course:0,topping:0,arenaSeed:0});function F0(n){if(!n||typeof n!="object")return Ui();const e=n,t=i=>typeof i=="number"&&Number.isFinite(i)?vt(i,-1,1):0;return{throttle:t(e.throttle),steer:t(e.steer),brake:e.brake===!0,boost:e.boost===!0,fire:e.fire===!0,ready:e.ready===!0,rematch:e.rematch===!0,rear:e.rear===!0,topping:Number.isInteger(e.topping)?vt(e.topping,0,In.length-1):0,arenaSeed:Number.isInteger(e.arenaSeed)?e.arenaSeed>>>0:0,course:Number.isInteger(e.course)?vt(e.course,0,wn.length-1):0}}const At=1/60,B0=36,z0=150,fs=1.25,k0=46,Ph=37,wo=9.81,Zr=58;function Cr(n,e,t=0,i=1){const s=n===wt,r=Ta[(e+i-1)%2],u=s?{...r,y:Yt(t,r.x,r.z)}:Ut(n,-4),a=s?0:(e===0?-.83:.83)*ft;return{x:u.x-Math.sin(u.heading)*a,z:u.z+Math.cos(u.heading)*a,heading:u.heading,vx:0,vz:0,yaw:0,steer:0,wheel:0,boostTicks:0,boostCooldown:0,boostHeld:!1,hop:0,hopVelocity:0,topping:e,airborne:!1,airY:u.y,airVY:0,takeoffFrame:0,landingFrame:0,shot:null,weaponLap:1,hitLap:0,weaponCooldown:0,fireHeld:!1,shotFrame:0,weaponImpactFrame:0,fallTicks:0,safeIndex:Lt-4,fallFrame:0,recoveryFrame:0,impactFrame:0,boostFrame:0,progress:-4,lastIndex:Lt-4,rear:!1,ready:!1,finish:null}}function Rh(n){return{...n,shot:n.shot?{...n.shot}:null}}class gc{constructor(e=!1){Le(this,"state",{course:0,phase:"lobby",frame:0,courseTime:0,cars:[Cr(0,0),Cr(0,1)],winner:null,resultFrame:0,terrainSeed:0,round:1,score:[0,0],roundWinner:null,pauseTicks:0});this.solo=e}snapshot(){return{...this.state,cars:this.state.cars.map(Rh),score:[...this.state.score]}}restore(e){this.state={...e,cars:e.cars.map(Rh),score:[...e.score]}}step(e){const t=this.state;t.frame++;const i=e[0]??Ui(),s=this.solo?{...Ui(),ready:!0,rear:!0,topping:1}:e[1]??Ui();if(t.phase==="lobby"){t.course!==i.course&&(t.course=i.course,this.resetMatch());for(const[u,a]of[i,s].entries()){const o=t.cars[u];o.ready=a.ready,o.rear=a.rear,o.topping=a.topping}if(t.cars.every(u=>u.ready)){if(t.course===wt&&i.arenaSeed){t.terrainSeed=i.arenaSeed;for(const[u,a]of t.cars.entries())a.airY=Yt(t.terrainSeed,Ta[u].x,Ta[u].z)}t.phase="countdown"}return}if(t.phase==="countdown"){++t.courseTime>=180&&(t.phase="race",t.courseTime=0);return}if(t.phase==="roundEnd"){if(--t.pauseTicks===0)if(t.score.some(a=>a===2)||t.round>=op){const[a,o]=t.score;t.winner=a===o?null:a>o?0:1,t.phase="finished",t.resultFrame=t.frame}else t.round++,t.phase="countdown",t.courseTime=0,t.cars=t.cars.map((a,o)=>({...Cr(wt,o,t.terrainSeed,t.round),rear:a.rear,topping:a.topping,weaponLap:t.round}));return}if(t.phase==="finished"){(i.rematch||s.rematch&&!this.solo)&&(t.phase="lobby",this.resetMatch());return}t.courseTime++,this.drive(t.cars[0],i);const r=this.solo?t.course===wt?this.duelBot(t.cars[1],t.cars[0]):this.bot(t.cars[1],t.cars[0]):s;if(this.drive(t.cars[1],r),this.collide(t.cars[0],t.cars[1]),t.course===wt){for(const d of t.cars)this.lunarBoundary(d);this.volley(i,r);const[u,a]=t.cars,o=u.hitLap===t.round,c=a.hitLap===t.round;(o||c||t.courseTime>=ap)&&(t.roundWinner=o===c?null:o?0:1,t.roundWinner!==null&&t.score[t.roundWinner]++,t.phase="roundEnd",t.pauseTicks=U0);return}for(const[u,a]of t.cars.entries()){if(a.fallTicks||a.recoveryFrame===t.frame)continue;const o=bs(t.course,a.x,a.z),c=(o.index-a.lastIndex+Lt*1.5)%Lt-Lt/2;o.distance<=wn[t.course].width/2&&Math.abs(c)<10&&(a.lastIndex=o.index,a.safeIndex=o.index,a.progress+=c);const d=vt(Math.floor(a.progress/Lt)+1,1,wa);d>a.weaponLap&&(a.weaponLap=d,a.shot=null,a.weaponCooldown=0),a.progress>=Lt*wa&&(a.finish=t.courseTime,(t.winner===null||a.progress>t.cars[t.winner].progress)&&(t.winner=u))}t.winner!==null?(t.phase="finished",t.resultFrame=t.frame):this.volley(i,r)}resetMatch(){const e=this.state;e.terrainSeed=e.course===wt?83917+Math.imul(e.frame,7919)>>>0:0,e.cars=[Cr(e.course,0,e.terrainSeed),Cr(e.course,1,e.terrainSeed)],e.round=1,e.score=[0,0],e.roundWinner=null,e.pauseTicks=0,e.courseTime=0,e.winner=null}volley(e,t){const[i,s]=this.state.cars;this.fire(i,s,e.fire),this.fire(s,i,t.fire),this.updateShot(i,s),this.updateShot(s,i)}duelBot(e,t){const i=t.x-e.x,s=t.z-e.z,r=Math.hypot(i,s),u=r<5?.12:.24,a=Math.atan2(s+t.vz*u,i+t.vx*u),o=On(a-e.heading),c=r<2.8?On(a+.87-e.heading):o,d=Math.hypot(e.vx,e.vz),l=!e.fireHeld&&!e.weaponCooldown&&r>2.8&&r<9&&Math.abs(o)<.2;return{...Ui(),fire:l,steer:vt(c*1.85-e.yaw*.1,-1,1),throttle:Math.abs(c)>1.65&&r<4?-.52:Math.abs(c)>.95?.48:.83,brake:d>Ch*.81&&Math.abs(c)>.7}}lunarBoundary(e){const t=Math.hypot(e.x,e.z);if(t<=hi)return;const i=e.x/t,s=e.z/t;e.x=i*hi,e.z=s*hi;const r=Math.max(0,e.vx*i+e.vz*s);e.vx-=i*r*1.24,e.vz-=s*r*1.24}bot(e,t){const i=Math.hypot(e.vx,e.vz),s=Ut(this.state.course,e.lastIndex+5+i*.62),r=Math.atan2(s.z-e.z,s.x-e.x),u=On(r-e.heading),a=Ut(this.state.course,e.lastIndex+15),o=Math.abs(On(a.heading-s.heading)),c=vt(9.3-o*5.8,3.7,9.3),d=t.x-e.x,l=t.z-e.z,f=Math.abs(On(Math.atan2(l,d)-e.heading)),h=!e.fireHeld&&!e.weaponCooldown&&f<.12&&Math.hypot(d,l)>2.8&&Math.hypot(d,l)<6.5;return{...Ui(),fire:h,steer:vt(u*2.3-e.yaw*.11,-1,1),throttle:i>c?.12:.84,brake:i>c+.7}}height(e){return this.state.course===wt?Yt(this.state.terrainSeed,e.x,e.z):e.airborne?e.airY:Ut(this.state.course,e.lastIndex).y}fire(e,t,i){e.weaponCooldown>0&&e.weaponCooldown--;const s=i&&!e.fireHeld;if(e.fireHeld=i,!s||e.fallTicks||e.weaponCooldown||e.shot||e.hitLap===e.weaponLap)return;const r=In[e.topping].weapon,u=t.x-e.x,a=t.z-e.z,o=On(Math.atan2(a,u)-e.heading),c=Math.abs(o)<.26,d=e.heading+(c?o:0),l=Math.cos(d),f=Math.sin(d),h=r.speed+Math.max(0,e.vx*l+e.vz*f)*.62,p=1.16*ft,v=e.x+l*p,m=e.z+f*p;let g=this.height(e)+.77*ft,_=r.lift;if(this.state.course===wt){const y=this.state.terrainSeed;g=Yt(y,v,m)+.68*ft;const x=Math.hypot(u,a);if(c&&x>p&&x<h*Ph*At+p){const E=Math.max(At,(x-p)/h);_=vt((this.height(t)+ft*.66-g)/E+2*E,-h*1.5,h*1.5)}else _+=vt(ws(y,e.x,e.z,d,.85),-1.5,1.5)*h}e.shot={x:v,y:g,z:m,vx:l*h,vy:_,vz:f*h,ticks:Ph},e.shotFrame=this.state.frame,e.weaponCooldown=k0}updateShot(e,t){const i=e.shot;if(!i)return;if(--i.ticks<=0){e.shot=null;return}const s=In[e.topping].weapon,r=i.vx*At,u=i.vz*At,a=i.vy*At;if(!t.fallTicks&&e.hitLap!==e.weaponLap){const c=Math.cos(t.heading),d=Math.sin(t.heading);for(const l of[-.5,.5]){const f=t.x+c*l*ft-i.x,h=t.z+d*l*ft-i.z,p=vt((f*r+h*u)/(r*r+u*u),0,1),v=.51*ft+s.radius,m=Math.hypot(f-r*p,h-u*p),g=i.y+a*p-this.height(t);if(!(m>v||g<.14||g>1.16*ft)){e.shot=null,e.hitLap=e.weaponLap,t.weaponImpactFrame=this.state.frame,t.vx*=1-s.drag,t.vz*=1-s.drag,t.yaw+=vt((c*i.vz-d*i.vx)*.035,-.9,.9),t.hopVelocity=Math.max(t.hopVelocity,2.8+s.radius*4);return}}}if(i.x+=r,i.z+=u,i.y+=a,i.vy-=4*At,this.state.course===wt){(Math.hypot(i.x,i.z)>hi+1||i.y<Yt(this.state.terrainSeed,i.x,i.z)+.1)&&(e.shot=null);return}const o=bs(this.state.course,i.x,i.z);o.distance<=wn[this.state.course].width/2&&i.y<Ut(this.state.course,o.index).y&&(e.shot=null)}drive(e,t){if(e.boostCooldown>0&&e.boostCooldown--,e.boostTicks>0&&e.boostTicks--,e.fallTicks){e.boostHeld=t.boost,this.dragBack(e);return}t.boost&&!e.airborne&&!e.boostHeld&&e.boostCooldown===0&&!t.brake&&(e.boostFrame=this.state.frame,e.boostTicks=B0,e.boostCooldown=z0),e.boostHeld=t.boost,(e.hop>0||e.hopVelocity>0)&&(e.hopVelocity-=wo*2.8*At,e.hop=Math.max(0,e.hop+e.hopVelocity*At),e.hop===0&&(e.hopVelocity=0));const i=e.boostTicks>0&&!t.brake,s=i?1:t.throttle,r=this.state.course,u=r===wt,{index:a,distance:o}=u?{index:0,distance:0}:bs(r,e.x,e.z),c=wn[r];if(e.airborne){e.x+=e.vx*At,e.z+=e.vz*At,e.heading=On(e.heading+e.yaw*At),e.airVY-=wo*At,e.airY+=e.airVY*At;const S=bs(r,e.x,e.z),w=Ut(r,S.index).y;e.airY<=w&&(e.airborne=!1,e.airY=w,S.distance>c.width/2+.62?this.startRecovery(e):(e.landingFrame=this.state.frame,e.hopVelocity=Math.max(e.hopVelocity,vt(-e.airVY*.66,0,2.8))),e.airVY=0);return}const d=o>c.width/2,l=Math.cos(e.heading),f=Math.sin(e.heading),h=e.vx*l+e.vz*f,p=-e.vx*f+e.vz*l;e.steer+=(t.steer*(.65-.24*vt(Math.abs(h)/14,0,1))-e.steer)*.24;let v=-h*(d?2.1:.115)-h*Math.abs(h)*.012,m=-p*.24;i&&(v+=u?3.75:6.4);let g=0;const _=u?i?16:11:i?31:23,y=t.brake?.17:s*(i?.145:.11);for(const S of[1,-1]){const w=S===1?e.steer:0,R=Math.cos(w),P=Math.sin(w),b=S*Ma/2;for(const M of[-1,1]){const A=M*Sa,O=h-e.yaw*A,U=p+e.yaw*b,C=O*R+U*P,D=-O*P+U*R,F=fs*wo*(.25-S*y/2)*c.grip*(d?.55:1.98);let G=S===-1===e.rear?s*(i?13.5:8.6)*(u?.91:1)*vt(1-Math.abs(C)/_,0,1):0;t.brake&&(G=-vt(C*8,-F,F));let ae=-D*6.8;const oe=Math.hypot(G,ae);oe>F&&(G*=F/oe,ae*=F/oe);const ee=G*R-ae*P,ue=G*P+ae*R;v+=ee,m+=ue,g+=b*ue-A*ee}}if(u){const S=this.state.terrainSeed,w=ws(S,e.x,e.z,e.heading,.7),R=ws(S,e.x,e.z,e.heading+Math.PI/2,.7);v-=fs*vt(w*1.3,-1.8,1.8),m-=fs*vt(R*.8,-1.05,1.05)}else{const S=Ut(r,a-1),w=Ut(r,a+1),R=Math.hypot(w.x-S.x,w.z-S.z),P=-wo*(w.y-S.y)/R,b=On(w.heading-e.heading);v+=fs*P*Math.cos(b),m+=fs*P*Math.sin(b)}if(e.vx+=(v*l-m*f)/fs*At,e.vz+=(v*f+m*l)/fs*At,u){const S=Math.hypot(e.vx,e.vz),w=i?rp:Ch;if(S>w){const R=i?.22:.09,P=1-(S-w)/S*R;e.vx*=P,e.vz*=P}}if(e.yaw+=g/(.42*ft**2)*At,e.heading=On(e.heading+e.yaw*At),e.x+=e.vx*At,e.z+=e.vz*At,e.wheel=(e.wheel+h/ip*At)%(2*Math.PI),u)return;const x=bs(r,e.x,e.z),E=(x.index-e.lastIndex+Lt*1.5)%Lt-Lt/2;if(x.distance>c.width/2+.62||Math.abs(E)>=10){this.startRecovery(e);return}for(const S of c.ramps){if(d||a>=S.crest||x.index<S.crest||x.index-a>3)continue;const w=Ut(r,S.crest),R=Ut(r,S.crest-3),P=(w.y-R.y)/Math.hypot(w.x-R.x,w.z-R.z),b=e.vx*Math.cos(w.heading)+e.vz*Math.sin(w.heading);if(!(b<3)){e.airborne=!0,e.airY=w.y,e.airVY=b*P,e.takeoffFrame=this.state.frame;break}}}startRecovery(e){e.fallTicks=Zr,e.fallFrame=this.state.frame,e.boostTicks=0,e.airborne=!1}dragBack(e){const t=Ut(this.state.course,e.safeIndex),i=--e.fallTicks,s=Zr-i;if(s<=9){e.x+=e.vx*At*.38,e.z+=e.vz*At*.38,e.vx*=.81,e.vz*=.81,e.heading=On(e.heading+(e.yaw+1.25)*At);return}const r=.42+.58*Math.sin(s*.48)**2,u=vt(r/(Math.max(1,i)*.62),0,1);e.x+=(t.x-e.x)*u,e.z+=(t.z-e.z)*u;const a=Math.sin(s*.33)*.53*i/Zr;e.heading=On(e.heading+On(t.heading+a-e.heading)*Math.max(.08,u)),e.vx=0,e.vz=0,e.yaw=0,e.hop=0,e.hopVelocity=0,e.steer=0,i===0&&(e.x=t.x,e.z=t.z,e.heading=t.heading,e.recoveryFrame=this.state.frame)}collide(e,t){if(e.fallTicks||t.fallTicks||e.recoveryFrame===this.state.frame||t.recoveryFrame===this.state.frame||(this.state.course===wt||e.airborne||t.airborne)&&Math.abs(this.height(e)-this.height(t))>.8)return;const i=.51*ft;for(const s of[-.49*ft,.49*ft])for(const r of[-.49*ft,.49*ft]){const u=t.x+Math.cos(t.heading)*r-e.x-Math.cos(e.heading)*s,a=t.z+Math.sin(t.heading)*r-e.z-Math.sin(e.heading)*s,o=Math.hypot(u,a);if(o>=i*2)continue;const c=o>1e-6?u/o:1,d=o>1e-6?a/o:0,l=(i*2-o)*.5;e.x-=c*l,e.z-=d*l,t.x+=c*l,t.z+=d*l;const f=(e.vx-t.vx)*c+(e.vz-t.vz)*d;if(f<=0)continue;const h=f*.62;if(h>.29){e.impactFrame=t.impactFrame=this.state.frame;const p=vt(2.35+h*.85,2.6,5.45);e.hopVelocity=Math.max(e.hopVelocity,p),t.hopVelocity=Math.max(t.hopVelocity,p)}e.vx-=c*h,e.vz-=d*h,t.vx+=c*h,t.vz+=d*h,e.yaw-=s*h*(Math.cos(e.heading)*d-Math.sin(e.heading)*c),t.yaw+=r*h*(Math.cos(t.heading)*d-Math.sin(t.heading)*c)}}}const Dh=[["boost","boostFrame"],["impact","impactFrame"],["fall","fallFrame"],["recovery","recoveryFrame"],["takeoff","takeoffFrame"],["landing","landingFrame"],["shot","shotFrame"],["splat","weaponImpactFrame"]];class V0{constructor(){Le(this,"context");Le(this,"bus");Le(this,"noise");Le(this,"motor");Le(this,"motorGain");Le(this,"grit");Le(this,"gritFilter");Le(this,"heard",Dh.map(()=>0));Le(this,"countdown",0);Le(this,"lastFrame",0);Le(this,"lastPhase","lobby");Le(this,"lap",0);const e=this.context=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-16,this.bus=e.createGain(),this.bus.gain.value=.55,this.bus.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);const i=this.noise.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;this.motor=e.createOscillator(),this.motor.type="triangle",this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motor.connect(this.motorGain).connect(this.bus),this.motor.start();const s=e.createBufferSource();s.buffer=this.noise,s.loop=!0,this.grit=e.createGain(),this.grit.gain.value=0,this.gritFilter=e.createBiquadFilter(),this.gritFilter.type="bandpass",s.connect(this.gritFilter).connect(this.grit).connect(this.bus),s.start()}resume(){this.context.resume().catch(()=>{})}mute(e){this.bus.gain.setTargetAtTime(e?0:.55,this.context.currentTime,.035)}reset(){this.heard.fill(0),this.lastFrame=0,this.lastPhase="lobby",this.countdown=0,this.lap=0}update(e,t,i){if(this.context.state!=="running")return;const s=this.context.currentTime,r=e.cars[i],u=e.phase==="race"&&r.fallTicks>0,a=e.phase==="race"&&!u,o=a?Math.hypot(r.vx,r.vz):0,c=Math.abs(-r.vx*Math.sin(r.heading)+r.vz*Math.cos(r.heading));if(this.motor.frequency.setTargetAtTime(69+o*14+(r.boostTicks?44:0),s,.045),this.motorGain.gain.setTargetAtTime(a?.019+Math.min(o*.008,.11):0,s,.09),this.gritFilter.frequency.setTargetAtTime(u?560+Math.abs(Math.sin(r.fallTicks*.48))*640:360+o*52+c*80,s,.07),this.grit.gain.setTargetAtTime(u?.043+Math.abs(Math.sin(r.fallTicks*.48))*.11:a?Math.min(o*.005+c*.032,.22):0,s,.055),!!t){if(t.frame<this.lastFrame&&this.reset(),t.phase==="countdown"){const d=Math.max(1,Math.ceil((180-t.courseTime)/60));d!==this.countdown&&(this.tone(440,440,.14,.25,"square"),this.countdown=d)}else t.phase==="race"&&this.lastPhase==="countdown"&&this.tone(880,880,.3,.23,"square"),this.countdown=0;if(t.phase==="race"&&t.course!==wt){const d=Math.max(0,Math.floor(t.cars[i].progress/Lt));d>this.lap&&(this.tone(430,630,.16,.13,"triangle"),this.tone(620,940,.17,.11,"triangle",.11),this.lap=d)}else t.phase==="lobby"&&(this.lap=0);this.lastPhase=t.phase,this.lastFrame=t.frame;for(const[d,[l,f]]of Dh.entries()){const h=Math.max(...t.cars.map(g=>g[f]));if(h<=this.heard[d]||(this.heard[d]=h,t.frame-h>45))continue;const p=t.cars[i][f]===h?1:.48,v=t.cars.findIndex(g=>g[f]===h),m=t.cars[l==="splat"?1-v:v].topping;this.play(l,vt(p,0,1),t.course,m)}}}tone(e,t,i,s,r,u=0){const a=this.context,o=a.currentTime+u,c=a.createOscillator(),d=a.createGain();c.type=r,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(t,o+i),d.gain.setValueAtTime(Math.max(.001,s),o),d.gain.exponentialRampToValueAtTime(.001,o+i),c.connect(d).connect(this.bus),c.start(o),c.stop(o+i)}burst(e,t,i,s=0){const r=this.context,u=r.currentTime+s,a=r.createBufferSource(),o=r.createBiquadFilter(),c=r.createGain();a.buffer=this.noise,o.type="bandpass",o.frequency.value=e,o.Q.value=.8,c.gain.setValueAtTime(i,u),c.gain.exponentialRampToValueAtTime(.001,u+t),a.connect(o).connect(c).connect(this.bus),a.start(u,Math.random()*.2,t)}play(e,t,i,s){const r=[1250,490,1680,690][i];switch(e){case"boost":this.tone(78,365,.48,.22*t,"sawtooth"),this.tone(430,780,.19,.11*t,"triangle",.1),this.burst(930,.29,.27*t);break;case"impact":this.tone(162,51,.23,.32*t,"triangle"),this.burst(r,.16,.58*t),this.tone(710,230,.14,.12*t,"square",.045),this.tone(260,430,.1,.09*t,"sine",.14);break;case"fall":this.burst(r,.17,.38*t),this.tone(175,76,.16,.2*t,"triangle"),this.burst(r*.65,.17,.21*t,.2);break;case"takeoff":this.tone(210,510,.18,.13*t,"triangle"),this.burst(1600,.12,.13*t);break;case"landing":this.tone(110,47,.19,.22*t,"triangle"),this.burst(r,.14,.32*t);break;case"shot":{const u=[620,260,480,710,340,860][s];this.tone(u,u*(s===4?1.48:.58),.17,.17*t,"triangle"),this.burst(700+170*s,.105,.23*t);break}case"splat":this.burst(450+150*s,.19,.42*t),this.tone(124+s*24,57,.21,.25*t,"triangle");break;case"recovery":this.burst(660,.13,.31*t),this.tone(150,310,.17,.27*t,"triangle"),this.tone(480,750,.16,.16*t,"square",.08);break}}dispose(){this.context.close().catch(()=>{})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Au="169",H0=0,Ih=1,G0=2,cp=1,up=2,Ri=3,as=0,Mn=1,Jn=2,Qt=0,sr=1,Lh=2,Nh=3,Uh=4,hp=5,Zn=100,W0=101,j0=102,X0=103,$0=104,Hr=200,Y0=201,K0=202,q0=203,vc=204,yc=205,_c=206,J0=207,xc=208,Z0=209,Q0=210,ev=211,tv=212,nv=213,iv=214,bc=0,Mc=1,Sc=2,cr=3,wc=4,Ec=5,Tc=6,Ac=7,fp=0,sv=1,rv=2,ss=0,dp=1,pp=2,mp=3,Cu=4,ov=5,gp=6,vp=7,yp=300,ur=301,hr=302,uo=303,Cc=304,ja=306,ls=1e3,Bi=1001,Pc=1002,nn=1003,av=1004,Eo=1005,tn=1006,xl=1007,es=1008,vi=1009,_p=1010,xp=1011,ho=1012,Pu=1013,Cs=1014,Ln=1015,bn=1016,Ru=1017,Du=1018,Ps=1020,bp=35902,Mp=1021,Sp=1022,Vn=1023,wp=1024,Ep=1025,rr=1026,Rs=1027,Iu=1028,Lu=1029,Tp=1030,Nu=1031,Uu=1033,ra=33776,oa=33777,aa=33778,la=33779,Rc=35840,Dc=35841,Ic=35842,Lc=35843,Nc=36196,Uc=37492,Oc=37496,Fc=37808,Bc=37809,zc=37810,kc=37811,Vc=37812,Hc=37813,Gc=37814,Wc=37815,jc=37816,Xc=37817,$c=37818,Yc=37819,Kc=37820,qc=37821,ca=36492,Jc=36494,Zc=36495,Ap=36283,Qc=36284,eu=36285,tu=36286,lv=3200,Ou=3201,Fu=0,cv=1,Qi="",Rn="srgb",Gi="srgb-linear",Bu="display-p3",Xa="display-p3-linear",Aa="linear",Ct="srgb",Ca="rec709",Pa="p3",Fs=7680,Oh=519,uv=512,hv=513,fv=514,Cp=515,dv=516,pv=517,mv=518,gv=519,Fh=35044,Bh="300 es",zi=2e3,Ra=2001;class vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,u=s.length;r<u;r++)s[r].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zh=1234567;const Qr=Math.PI/180,fr=180/Math.PI;function yr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function jt(n,e,t){return Math.max(e,Math.min(t,n))}function zu(n,e){return(n%e+e)%e}function vv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function yv(n,e,t){return n!==e?(t-n)/(e-n):0}function eo(n,e,t){return(1-t)*n+t*e}function _v(n,e,t,i){return eo(n,e,1-Math.exp(-t*i))}function xv(n,e=1){return e-Math.abs(zu(n,e*2)-e)}function bv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wv(n,e){return n+Math.random()*(e-n)}function Ev(n){return n*(.5-Math.random())}function Tv(n){n!==void 0&&(zh=n);let e=zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Av(n){return n*Qr}function Cv(n){return n*fr}function Pv(n){return(n&n-1)===0&&n!==0}function Rv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Iv(n,e,t,i,s){const r=Math.cos,u=Math.sin,a=r(t/2),o=u(t/2),c=r((e+i)/2),d=u((e+i)/2),l=r((e-i)/2),f=u((e-i)/2),h=r((i-e)/2),p=u((i-e)/2);switch(s){case"XYX":n.set(a*d,o*l,o*f,a*c);break;case"YZY":n.set(o*f,a*d,o*l,a*c);break;case"ZXZ":n.set(o*l,o*f,a*d,a*c);break;case"XZX":n.set(a*d,o*p,o*h,a*c);break;case"YXY":n.set(o*h,a*d,o*p,a*c);break;case"ZYZ":n.set(o*p,o*h,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Lv={DEG2RAD:Qr,RAD2DEG:fr,generateUUID:yr,clamp:jt,euclideanModulo:zu,mapLinear:vv,inverseLerp:yv,lerp:eo,damp:_v,pingpong:xv,smoothstep:bv,smootherstep:Mv,randInt:Sv,randFloat:wv,randFloatSpread:Ev,seededRandom:Tv,degToRad:Av,radToDeg:Cv,isPowerOfTwo:Pv,ceilPowerOfTwo:Rv,floorPowerOfTwo:Dv,setQuaternionFromProperEuler:Iv,normalize:mn,denormalize:tr};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,u=this.y-e.y;return this.x=r*i-u*s+e.x,this.y=r*s+u*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,i,s,r,u,a,o,c){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,u,a,o,c)}set(e,t,i,s,r,u,a,o,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=o,d[6]=i,d[7]=u,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,u=i[0],a=i[3],o=i[6],c=i[1],d=i[4],l=i[7],f=i[2],h=i[5],p=i[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],x=s[7],E=s[2],S=s[5],w=s[8];return r[0]=u*v+a*_+o*E,r[3]=u*m+a*y+o*S,r[6]=u*g+a*x+o*w,r[1]=c*v+d*_+l*E,r[4]=c*m+d*y+l*S,r[7]=c*g+d*x+l*w,r[2]=f*v+h*_+p*E,r[5]=f*m+h*y+p*S,r[8]=f*g+h*x+p*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],u=e[4],a=e[5],o=e[6],c=e[7],d=e[8];return t*u*d-t*a*c-i*r*d+i*a*o+s*r*c-s*u*o}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],u=e[4],a=e[5],o=e[6],c=e[7],d=e[8],l=d*u-a*c,f=a*o-d*r,h=c*r-u*o,p=t*l+i*f+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=l*v,e[1]=(s*c-d*i)*v,e[2]=(a*i-s*u)*v,e[3]=f*v,e[4]=(d*t-s*o)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(i*o-c*t)*v,e[8]=(u*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,u,a){const o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*u+c*a)+u+e,-s*c,s*o,-s*(-c*u+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new ot;function Pp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nv(){const n=fo("canvas");return n.style.display="block",n}const kh={};function ua(n){n in kh||(kh[n]=!0,console.warn(n))}function Uv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ov(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fv(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Vh=new ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hh=new ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pr={[Gi]:{transfer:Aa,primaries:Ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Rn]:{transfer:Ct,primaries:Ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Xa]:{transfer:Aa,primaries:Pa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Hh),fromReference:n=>n.applyMatrix3(Vh)},[Bu]:{transfer:Ct,primaries:Pa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Hh),fromReference:n=>n.applyMatrix3(Vh).convertLinearToSRGB()}},Bv=new Set([Gi,Xa]),pt={enabled:!0,_workingColorSpace:Gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Bv.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Pr[e].toReference,s=Pr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Pr[n].primaries},getTransfer:function(n){return n===Qi?Aa:Pr[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Pr[e].luminanceCoefficients)}};function or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ml(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bs;class zv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=fo("canvas")),Bs.width=e.width,Bs.height=e.height;const i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let u=0;u<r.length;u++)r[u]=or(r[u]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kv=0;class Rp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let u=0,a=s.length;u<a;u++)s[u].isDataTexture?r.push(Sl(s[u].image)):r.push(Sl(s[u]))}else r=Sl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vv=0;class an extends vr{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,i=Bi,s=Bi,r=tn,u=es,a=Vn,o=vi,c=an.DEFAULT_ANISOTROPY,d=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=yr(),this.name="",this.source=new Rp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=u,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=yp;an.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,i=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,u=e.elements;return this.x=u[0]*t+u[4]*i+u[8]*s+u[12]*r,this.y=u[1]*t+u[5]*i+u[9]*s+u[13]*r,this.z=u[2]*t+u[6]*i+u[10]*s+u[14]*r,this.w=u[3]*t+u[7]*i+u[11]*s+u[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const o=e.elements,c=o[0],d=o[4],l=o[8],f=o[1],h=o[5],p=o[9],v=o[2],m=o[6],g=o[10];if(Math.abs(d-f)<.01&&Math.abs(l-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(l+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(h+1)/2,E=(g+1)/2,S=(d+f)/4,w=(l+v)/4,R=(p+m)/4;return y>x&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=w/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=R/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=R/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(l-v)*(l-v)+(f-d)*(f-d));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(l-v)/_,this.z=(f-d)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hv extends vr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const u=i.count;for(let a=0;a<u;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Rp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Hv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Dp extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gv extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yo{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,u,a){let o=i[s+0],c=i[s+1],d=i[s+2],l=i[s+3];const f=r[u+0],h=r[u+1],p=r[u+2],v=r[u+3];if(a===0){e[t+0]=o,e[t+1]=c,e[t+2]=d,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=p,e[t+3]=v;return}if(l!==v||o!==f||c!==h||d!==p){let m=1-a;const g=o*f+c*h+d*p+l*v,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){const E=Math.sqrt(y),S=Math.atan2(E,g*_);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E}const x=a*_;if(o=o*m+f*x,c=c*m+h*x,d=d*m+p*x,l=l*m+v*x,m===1-a){const E=1/Math.sqrt(o*o+c*c+d*d+l*l);o*=E,c*=E,d*=E,l*=E}}e[t]=o,e[t+1]=c,e[t+2]=d,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,s,r,u){const a=i[s],o=i[s+1],c=i[s+2],d=i[s+3],l=r[u],f=r[u+1],h=r[u+2],p=r[u+3];return e[t]=a*p+d*l+o*h-c*f,e[t+1]=o*p+d*f+c*l-a*h,e[t+2]=c*p+d*h+a*f-o*l,e[t+3]=d*p-a*l-o*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,u=e._order,a=Math.cos,o=Math.sin,c=a(i/2),d=a(s/2),l=a(r/2),f=o(i/2),h=o(s/2),p=o(r/2);switch(u){case"XYZ":this._x=f*d*l+c*h*p,this._y=c*h*l-f*d*p,this._z=c*d*p+f*h*l,this._w=c*d*l-f*h*p;break;case"YXZ":this._x=f*d*l+c*h*p,this._y=c*h*l-f*d*p,this._z=c*d*p-f*h*l,this._w=c*d*l+f*h*p;break;case"ZXY":this._x=f*d*l-c*h*p,this._y=c*h*l+f*d*p,this._z=c*d*p+f*h*l,this._w=c*d*l-f*h*p;break;case"ZYX":this._x=f*d*l-c*h*p,this._y=c*h*l+f*d*p,this._z=c*d*p-f*h*l,this._w=c*d*l+f*h*p;break;case"YZX":this._x=f*d*l+c*h*p,this._y=c*h*l+f*d*p,this._z=c*d*p-f*h*l,this._w=c*d*l-f*h*p;break;case"XZY":this._x=f*d*l-c*h*p,this._y=c*h*l-f*d*p,this._z=c*d*p+f*h*l,this._w=c*d*l+f*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],u=t[1],a=t[5],o=t[9],c=t[2],d=t[6],l=t[10],f=i+a+l;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-o)*h,this._y=(r-c)*h,this._z=(u-s)*h}else if(i>a&&i>l){const h=2*Math.sqrt(1+i-a-l);this._w=(d-o)/h,this._x=.25*h,this._y=(s+u)/h,this._z=(r+c)/h}else if(a>l){const h=2*Math.sqrt(1+a-i-l);this._w=(r-c)/h,this._x=(s+u)/h,this._y=.25*h,this._z=(o+d)/h}else{const h=2*Math.sqrt(1+l-i-a);this._w=(u-s)/h,this._x=(r+c)/h,this._y=(o+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,u=e._w,a=t._x,o=t._y,c=t._z,d=t._w;return this._x=i*d+u*a+s*c-r*o,this._y=s*d+u*o+r*a-i*c,this._z=r*d+u*c+i*o-s*a,this._w=u*d-i*a-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,u=this._w;let a=u*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=u,this._x=i,this._y=s,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const h=1-t;return this._w=h*u+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(o),d=Math.atan2(c,a),l=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=u*l+this._w*f,this._x=i*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,i=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,u=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*u,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*u,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*u,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,u=e.y,a=e.z,o=e.w,c=2*(u*s-a*i),d=2*(a*t-r*s),l=2*(r*i-u*t);return this.x=t+o*c+u*l-a*d,this.y=i+o*d+a*c-r*l,this.z=s+o*l+r*d-u*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,u=t.x,a=t.y,o=t.z;return this.x=s*o-r*a,this.y=r*u-i*o,this.z=i*a-s*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new q,Gh=new yo;class Is{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let u=0,a=r.count;u<a;u++)e.isMesh===!0?e.getVertexPosition(u,Xn):Xn.fromBufferAttribute(r,u),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}const s=e.children;for(let r=0,u=s.length;r<u;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),Ao.subVectors(this.max,Rr),zs.subVectors(e.a,Rr),ks.subVectors(e.b,Rr),Vs.subVectors(e.c,Rr),ji.subVectors(ks,zs),Xi.subVectors(Vs,ks),ds.subVectors(zs,Vs);let t=[0,-ji.z,ji.y,0,-Xi.z,Xi.y,0,-ds.z,ds.y,ji.z,0,-ji.x,Xi.z,0,-Xi.x,ds.z,0,-ds.x,-ji.y,ji.x,0,-Xi.y,Xi.x,0,-ds.y,ds.x,0];return!El(t,zs,ks,Vs,Ao)||(t=[1,0,0,0,1,0,0,0,1],!El(t,zs,ks,Vs,Ao))?!1:(Co.crossVectors(ji,Xi),t=[Co.x,Co.y,Co.z],El(t,zs,ks,Vs,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Si=[new q,new q,new q,new q,new q,new q,new q,new q],Xn=new q,To=new Is,zs=new q,ks=new q,Vs=new q,ji=new q,Xi=new q,ds=new q,Rr=new q,Ao=new q,Co=new q,ps=new q;function El(n,e,t,i,s){for(let r=0,u=n.length-3;r<=u;r+=3){ps.fromArray(n,r);const a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),o=e.dot(ps),c=t.dot(ps),d=i.dot(ps);if(Math.max(-Math.max(o,c,d),Math.min(o,c,d))>a)return!1}return!0}const Wv=new Is,Dr=new q,Tl=new q;class _r{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Wv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,u=e.length;r<u;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);const t=Dr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Tl)),this.expandByPoint(Dr.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new q,Al=new q,Po=new q,$i=new q,Cl=new q,Ro=new q,Pl=new q;class Ip{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Al.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Al);const r=e.distanceTo(t)*.5,u=-this.direction.dot(Po),a=$i.dot(this.direction),o=-$i.dot(Po),c=$i.lengthSq(),d=Math.abs(1-u*u);let l,f,h,p;if(d>0)if(l=u*o-a,f=u*a-o,p=r*d,l>=0)if(f>=-p)if(f<=p){const v=1/d;l*=v,f*=v,h=l*(l+u*f+2*a)+f*(u*l+f+2*o)+c}else f=r,l=Math.max(0,-(u*f+a)),h=-l*l+f*(f+2*o)+c;else f=-r,l=Math.max(0,-(u*f+a)),h=-l*l+f*(f+2*o)+c;else f<=-p?(l=Math.max(0,-(-u*r+a)),f=l>0?-r:Math.min(Math.max(-r,-o),r),h=-l*l+f*(f+2*o)+c):f<=p?(l=0,f=Math.min(Math.max(-r,-o),r),h=f*(f+2*o)+c):(l=Math.max(0,-(u*r+a)),f=l>0?r:Math.min(Math.max(-r,-o),r),h=-l*l+f*(f+2*o)+c);else f=u>0?-r:r,l=Math.max(0,-(u*f+a)),h=-l*l+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Al).addScaledVector(Po,f),h}intersectSphere(e,t){wi.subVectors(e.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;const u=Math.sqrt(r-s),a=i-u,o=i+u;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,u,a,o;const c=1/this.direction.x,d=1/this.direction.y,l=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,u=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,u=(e.min.y-f.y)*d),i>u||r>s||((r>i||isNaN(i))&&(i=r),(u<s||isNaN(s))&&(s=u),l>=0?(a=(e.min.z-f.z)*l,o=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,o=(e.min.z-f.z)*l),i>o||a>s)||((a>i||i!==i)&&(i=a),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){Cl.subVectors(t,e),Ro.subVectors(i,e),Pl.crossVectors(Cl,Ro);let u=this.direction.dot(Pl),a;if(u>0){if(s)return null;a=1}else if(u<0)a=-1,u=-u;else return null;$i.subVectors(this.origin,e);const o=a*this.direction.dot(Ro.crossVectors($i,Ro));if(o<0)return null;const c=a*this.direction.dot(Cl.cross($i));if(c<0||o+c>u)return null;const d=-a*$i.dot(Pl);return d<0?null:this.at(d/u,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,s,r,u,a,o,c,d,l,f,h,p,v,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,u,a,o,c,d,l,f,h,p,v,m)}set(e,t,i,s,r,u,a,o,c,d,l,f,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=u,g[9]=a,g[13]=o,g[2]=c,g[6]=d,g[10]=l,g[14]=f,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),u=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*u,t[9]=i[9]*u,t[10]=i[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,u=Math.cos(i),a=Math.sin(i),o=Math.cos(s),c=Math.sin(s),d=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const f=u*d,h=u*l,p=a*d,v=a*l;t[0]=o*d,t[4]=-o*l,t[8]=c,t[1]=h+p*c,t[5]=f-v*c,t[9]=-a*o,t[2]=v-f*c,t[6]=p+h*c,t[10]=u*o}else if(e.order==="YXZ"){const f=o*d,h=o*l,p=c*d,v=c*l;t[0]=f+v*a,t[4]=p*a-h,t[8]=u*c,t[1]=u*l,t[5]=u*d,t[9]=-a,t[2]=h*a-p,t[6]=v+f*a,t[10]=u*o}else if(e.order==="ZXY"){const f=o*d,h=o*l,p=c*d,v=c*l;t[0]=f-v*a,t[4]=-u*l,t[8]=p+h*a,t[1]=h+p*a,t[5]=u*d,t[9]=v-f*a,t[2]=-u*c,t[6]=a,t[10]=u*o}else if(e.order==="ZYX"){const f=u*d,h=u*l,p=a*d,v=a*l;t[0]=o*d,t[4]=p*c-h,t[8]=f*c+v,t[1]=o*l,t[5]=v*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*o,t[10]=u*o}else if(e.order==="YZX"){const f=u*o,h=u*c,p=a*o,v=a*c;t[0]=o*d,t[4]=v-f*l,t[8]=p*l+h,t[1]=l,t[5]=u*d,t[9]=-a*d,t[2]=-c*d,t[6]=h*l+p,t[10]=f-v*l}else if(e.order==="XZY"){const f=u*o,h=u*c,p=a*o,v=a*c;t[0]=o*d,t[4]=-l,t[8]=c*d,t[1]=f*l+v,t[5]=u*d,t[9]=h*l-p,t[2]=p*l-h,t[6]=a*d,t[10]=v*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jv,e,Xv)}lookAt(e,t,i){const s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Yi.crossVectors(i,An),Yi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Yi.crossVectors(i,An)),Yi.normalize(),Do.crossVectors(An,Yi),s[0]=Yi.x,s[4]=Do.x,s[8]=An.x,s[1]=Yi.y,s[5]=Do.y,s[9]=An.y,s[2]=Yi.z,s[6]=Do.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,u=i[0],a=i[4],o=i[8],c=i[12],d=i[1],l=i[5],f=i[9],h=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],y=i[7],x=i[11],E=i[15],S=s[0],w=s[4],R=s[8],P=s[12],b=s[1],M=s[5],A=s[9],O=s[13],U=s[2],C=s[6],D=s[10],F=s[14],z=s[3],G=s[7],ae=s[11],oe=s[15];return r[0]=u*S+a*b+o*U+c*z,r[4]=u*w+a*M+o*C+c*G,r[8]=u*R+a*A+o*D+c*ae,r[12]=u*P+a*O+o*F+c*oe,r[1]=d*S+l*b+f*U+h*z,r[5]=d*w+l*M+f*C+h*G,r[9]=d*R+l*A+f*D+h*ae,r[13]=d*P+l*O+f*F+h*oe,r[2]=p*S+v*b+m*U+g*z,r[6]=p*w+v*M+m*C+g*G,r[10]=p*R+v*A+m*D+g*ae,r[14]=p*P+v*O+m*F+g*oe,r[3]=_*S+y*b+x*U+E*z,r[7]=_*w+y*M+x*C+E*G,r[11]=_*R+y*A+x*D+E*ae,r[15]=_*P+y*O+x*F+E*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],u=e[1],a=e[5],o=e[9],c=e[13],d=e[2],l=e[6],f=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+r*o*l-s*c*l-r*a*f+i*c*f+s*a*h-i*o*h)+v*(+t*o*h-t*c*f+r*u*f-s*u*h+s*c*d-r*o*d)+m*(+t*c*l-t*a*h-r*u*l+i*u*h+r*a*d-i*c*d)+g*(-s*a*d-t*o*l+t*a*f+s*u*l-i*u*f+i*o*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],u=e[4],a=e[5],o=e[6],c=e[7],d=e[8],l=e[9],f=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=l*m*c-v*f*c+v*o*h-a*m*h-l*o*g+a*f*g,y=p*f*c-d*m*c-p*o*h+u*m*h+d*o*g-u*f*g,x=d*v*c-p*l*c+p*a*h-u*v*h-d*a*g+u*l*g,E=p*l*o-d*v*o-p*a*f+u*v*f+d*a*m-u*l*m,S=t*_+i*y+s*x+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return e[0]=_*w,e[1]=(v*f*r-l*m*r-v*s*h+i*m*h+l*s*g-i*f*g)*w,e[2]=(a*m*r-v*o*r+v*s*c-i*m*c-a*s*g+i*o*g)*w,e[3]=(l*o*r-a*f*r-l*s*c+i*f*c+a*s*h-i*o*h)*w,e[4]=y*w,e[5]=(d*m*r-p*f*r+p*s*h-t*m*h-d*s*g+t*f*g)*w,e[6]=(p*o*r-u*m*r-p*s*c+t*m*c+u*s*g-t*o*g)*w,e[7]=(u*f*r-d*o*r+d*s*c-t*f*c-u*s*h+t*o*h)*w,e[8]=x*w,e[9]=(p*l*r-d*v*r-p*i*h+t*v*h+d*i*g-t*l*g)*w,e[10]=(u*v*r-p*a*r+p*i*c-t*v*c-u*i*g+t*a*g)*w,e[11]=(d*a*r-u*l*r-d*i*c+t*l*c+u*i*h-t*a*h)*w,e[12]=E*w,e[13]=(d*v*s-p*l*s+p*i*f-t*v*f-d*i*m+t*l*m)*w,e[14]=(p*a*s-u*v*s-p*i*o+t*v*o+u*i*m-t*a*m)*w,e[15]=(u*l*s-d*a*s+d*i*o-t*l*o-u*i*f+t*a*f)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,u=e.x,a=e.y,o=e.z,c=r*u,d=r*a;return this.set(c*u+i,c*a-s*o,c*o+s*a,0,c*a+s*o,d*a+i,d*o-s*u,0,c*o-s*a,d*o+s*u,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,u){return this.set(1,i,r,0,e,1,u,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,u=t._y,a=t._z,o=t._w,c=r+r,d=u+u,l=a+a,f=r*c,h=r*d,p=r*l,v=u*d,m=u*l,g=a*l,_=o*c,y=o*d,x=o*l,E=i.x,S=i.y,w=i.z;return s[0]=(1-(v+g))*E,s[1]=(h+x)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(h-x)*S,s[5]=(1-(f+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+y)*w,s[9]=(m-_)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Hs.set(s[0],s[1],s[2]).length();const u=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);const c=1/r,d=1/u,l=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=d,$n.elements[5]*=d,$n.elements[6]*=d,$n.elements[8]*=l,$n.elements[9]*=l,$n.elements[10]*=l,t.setFromRotationMatrix($n),i.x=r,i.y=u,i.z=a,this}makePerspective(e,t,i,s,r,u,a=zi){const o=this.elements,c=2*r/(t-e),d=2*r/(i-s),l=(t+e)/(t-e),f=(i+s)/(i-s);let h,p;if(a===zi)h=-(u+r)/(u-r),p=-2*u*r/(u-r);else if(a===Ra)h=-u/(u-r),p=-u*r/(u-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=l,o[12]=0,o[1]=0,o[5]=d,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=h,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,u,a=zi){const o=this.elements,c=1/(t-e),d=1/(i-s),l=1/(u-r),f=(t+e)*c,h=(i+s)*d;let p,v;if(a===zi)p=(u+r)*l,v=-2*l;else if(a===Ra)p=r*l,v=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*d,o[9]=0,o[13]=-h,o[2]=0,o[6]=0,o[10]=v,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Hs=new q,$n=new ht,jv=new q(0,0,0),Xv=new q(1,1,1),Yi=new q,Do=new q,An=new q,Wh=new ht,jh=new yo;class yi{constructor(e=0,t=0,i=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],u=s[4],a=s[8],o=s[1],c=s[5],d=s[9],l=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-u,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,h),this._z=Math.atan2(-u,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-u,c));break;case"YZX":this._z=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Lp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $v=0;const Xh=new q,Gs=new yo,Ei=new ht,Io=new q,Ir=new q,Yv=new q,Kv=new yo,$h=new q(1,0,0),Yh=new q(0,1,0),Kh=new q(0,0,1),qh={type:"added"},qv={type:"removed"},Ws={type:"childadded",child:null},Rl={type:"childremoved",child:null};class Ot extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new q,t=new yi,i=new yo,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function u(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new ot}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Io.copy(e):Io.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ir,Io,this.up):Ei.lookAt(Io,Ir,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qv),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const u=this.children[i].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,u=s.length;r<u;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,Yv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Kv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,u=s.length;r<u;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const o=a.shapes;if(Array.isArray(o))for(let c=0,d=o.length;c<d;c++){const l=o[c];r(e.shapes,l)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(r(e.materials,this.material[o]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const o=this.animations[a];s.animations.push(r(e.animations,o))}}if(t){const a=u(e.geometries),o=u(e.materials),c=u(e.textures),d=u(e.images),l=u(e.shapes),f=u(e.skeletons),h=u(e.animations),p=u(e.nodes);a.length>0&&(i.geometries=a),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function u(a){const o=[];for(const c in a){const d=a[c];delete d.metadata,o.push(d)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new q(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new q,Ti=new q,Dl=new q,Ai=new q,js=new q,Xs=new q,Jh=new q,Il=new q,Ll=new q,Nl=new q,Ul=new _t,Ol=new _t,Fl=new _t;class Qn{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),Ti.subVectors(i,t),Dl.subVectors(e,t);const u=Yn.dot(Yn),a=Yn.dot(Ti),o=Yn.dot(Dl),c=Ti.dot(Ti),d=Ti.dot(Dl),l=u*c-a*a;if(l===0)return r.set(0,0,0),null;const f=1/l,h=(c*o-a*d)*f,p=(u*d-a*o)*f;return r.set(1-h-p,p,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,u,a,o){return this.getBarycoord(e,t,i,s,Ai)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ai.x),o.addScaledVector(u,Ai.y),o.addScaledVector(a,Ai.z),o)}static getInterpolatedAttribute(e,t,i,s,r,u){return Ul.setScalar(0),Ol.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,i),Fl.fromBufferAttribute(e,s),u.setScalar(0),u.addScaledVector(Ul,r.x),u.addScaledVector(Ol,r.y),u.addScaledVector(Fl,r.z),u}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),Ti.subVectors(e,t),Yn.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Yn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let u,a;js.subVectors(s,i),Xs.subVectors(r,i),Il.subVectors(e,i);const o=js.dot(Il),c=Xs.dot(Il);if(o<=0&&c<=0)return t.copy(i);Ll.subVectors(e,s);const d=js.dot(Ll),l=Xs.dot(Ll);if(d>=0&&l<=d)return t.copy(s);const f=o*l-d*c;if(f<=0&&o>=0&&d<=0)return u=o/(o-d),t.copy(i).addScaledVector(js,u);Nl.subVectors(e,r);const h=js.dot(Nl),p=Xs.dot(Nl);if(p>=0&&h<=p)return t.copy(r);const v=h*c-o*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Xs,a);const m=d*p-h*l;if(m<=0&&l-d>=0&&h-p>=0)return Jh.subVectors(r,s),a=(l-d)/(l-d+(h-p)),t.copy(s).addScaledVector(Jh,a);const g=1/(m+v+f);return u=v*g,a=f*g,t.copy(i).addScaledVector(js,u).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Bl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=zu(e,1),t=jt(t,0,1),i=jt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,u=2*i-r;this.r=Bl(u,r,e+1/3),this.g=Bl(u,r,e),this.b=Bl(u,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const u=s[1],a=s[2];switch(u){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],u=r.length;if(u===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=Np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=Ml(e.r),this.g=Ml(e.g),this.b=Ml(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return pt.fromWorkingColorSpace(cn.copy(this),e),Math.round(jt(cn.r*255,0,255))*65536+Math.round(jt(cn.g*255,0,255))*256+Math.round(jt(cn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(cn.copy(this),t);const i=cn.r,s=cn.g,r=cn.b,u=Math.max(i,s,r),a=Math.min(i,s,r);let o,c;const d=(a+u)/2;if(a===u)o=0,c=0;else{const l=u-a;switch(c=d<=.5?l/(u+a):l/(2-u-a),u){case i:o=(s-r)/l+(s<r?6:0);break;case s:o=(r-i)/l+2;break;case r:o=(i-s)/l+4;break}o/=6}return e.h=o,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Rn){pt.fromWorkingColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,s=cn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Lo);const i=eo(Ki.h,Lo.h,t),s=eo(Ki.s,Lo.s,t),r=eo(Ki.l,Lo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ze;Ze.NAMES=Np;let Jv=0;class Ls extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=sr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==yc&&(i.blendDst=this.blendDst),this.blendEquation!==Zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const u=[];for(const a in r){const o=r[a];delete o.metadata,u.push(o)}return u}if(t){const r=s(e.textures),u=s(e.images);r.length>0&&(i.textures=r),u.length>0&&(i.images=u)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class cs extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Oi=Zv();function Zv(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){const c=o-127;c<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}const r=new Uint32Array(2048),u=new Uint32Array(64),a=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,r[o]=c|d}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)u[o]=o<<23;u[31]=1199570944,u[32]=2147483648;for(let o=33;o<63;++o)u[o]=2147483648+(o-32<<23);u[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(a[o]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:u,offsetTable:a}}function Qv(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=jt(n,-65504,65504),Oi.floatView[0]=n;const e=Oi.uint32View[0],t=e>>23&511;return Oi.baseTable[t]+((e&8388607)>>Oi.shiftTable[t])}function ey(n){const e=n>>10;return Oi.uint32View[0]=Oi.mantissaTable[Oi.offsetTable[e]+(n&1023)]+Oi.exponentTable[e],Oi.floatView[0]}const No={toHalfFloat:Qv,fromHalfFloat:ey},Ht=new q,Uo=new ke;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fh,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=tr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fh&&(e.usage=this.usage),e}}class Up extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Op extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ty=0;const Fn=new ht,zl=new Ot,$s=new q,Cn=new Is,Lr=new Is,Zt=new q;class Vt extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?Op:Up)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new at(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,u=t.length;r<u;r++){const a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Cn.min,Lr.min),Cn.expandByPoint(Zt),Zt.addVectors(Cn.max,Lr.max),Cn.expandByPoint(Zt)):(Cn.expandByPoint(Lr.min),Cn.expandByPoint(Lr.max))}Cn.getCenter(i);let s=0;for(let r=0,u=e.count;r<u;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let r=0,u=t.length;r<u;r++){const a=t[r],o=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Zt.fromBufferAttribute(a,c),o&&($s.fromBufferAttribute(e,c),Zt.add($s)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const u=this.getAttribute("tangent"),a=[],o=[];for(let R=0;R<i.count;R++)a[R]=new q,o[R]=new q;const c=new q,d=new q,l=new q,f=new ke,h=new ke,p=new ke,v=new q,m=new q;function g(R,P,b){c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),l.fromBufferAttribute(i,b),f.fromBufferAttribute(r,R),h.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),d.sub(c),l.sub(c),h.sub(f),p.sub(f);const M=1/(h.x*p.y-p.x*h.y);isFinite(M)&&(v.copy(d).multiplyScalar(p.y).addScaledVector(l,-h.y).multiplyScalar(M),m.copy(l).multiplyScalar(h.x).addScaledVector(d,-p.x).multiplyScalar(M),a[R].add(v),a[P].add(v),a[b].add(v),o[R].add(m),o[P].add(m),o[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,P=_.length;R<P;++R){const b=_[R],M=b.start,A=b.count;for(let O=M,U=M+A;O<U;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new q,x=new q,E=new q,S=new q;function w(R){E.fromBufferAttribute(s,R),S.copy(E);const P=a[R];y.copy(P),y.sub(E.multiplyScalar(E.dot(P))).normalize(),x.crossVectors(S,P);const M=x.dot(o[R])<0?-1:1;u.setXYZW(R,y.x,y.y,y.z,M)}for(let R=0,P=_.length;R<P;++R){const b=_[R],M=b.start,A=b.count;for(let O=M,U=M+A;O<U;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const s=new q,r=new q,u=new q,a=new q,o=new q,c=new q,d=new q,l=new q;if(e)for(let f=0,h=e.count;f<h;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),u.fromBufferAttribute(t,m),d.subVectors(u,r),l.subVectors(s,r),d.cross(l),a.fromBufferAttribute(i,p),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(d),o.add(d),c.add(d),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),u.fromBufferAttribute(t,f+2),d.subVectors(u,r),l.subVectors(s,r),d.cross(l),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,o){const c=a.array,d=a.itemSize,l=a.normalized,f=new c.constructor(o.length*d);let h=0,p=0;for(let v=0,m=o.length;v<m;v++){a.isInterleavedBufferAttribute?h=o[v]*a.data.stride+a.offset:h=o[v]*d;for(let g=0;g<d;g++)f[p++]=c[h++]}return new Gn(f,d,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,s=this.attributes;for(const a in s){const o=s[a],c=e(o,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const o=[],c=r[a];for(let d=0,l=c.length;d<l;d++){const f=c[d],h=e(f,i);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let a=0,o=u.length;a<o;a++){const c=u[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const o in i){const c=i[o];e.data.attributes[o]=c.toJSON(e.data)}const s={};let r=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],d=[];for(let l=0,f=c.length;l<f;l++){const h=c[l];d.push(h.toJSON(e.data))}d.length>0&&(s[o]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],l=r[c];for(let f=0,h=l.length;f<h;f++)d.push(l[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let c=0,d=u.length;c<d;c++){const l=u[c];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zh=new ht,ms=new Ip,Oo=new _r,Qh=new q,Fo=new q,Bo=new q,zo=new q,kl=new q,ko=new q,ef=new q,Vo=new q;class ct extends Ot{constructor(e=new Vt,t=new cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,u=s.length;r<u;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,u=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let o=0,c=r.length;o<c;o++){const d=a[o],l=r[o];d!==0&&(kl.fromBufferAttribute(l,e),u?ko.addScaledVector(kl,d):ko.addScaledVector(kl.sub(t),d))}t.add(ko)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Oo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Oo,Qh)===null||ms.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(Zh.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Zh),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s;const r=this.geometry,u=this.material,a=r.index,o=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,l=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(u))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=u[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,E=y;x<E;x+=3){const S=a.getX(x),w=a.getX(x+1),R=a.getX(x+2);s=Ho(this,g,e,i,c,d,l,S,w,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Ho(this,u,e,i,c,d,l,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(u))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=u[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,E=y;x<E;x+=3){const S=x,w=x+1,R=x+2;s=Ho(this,g,e,i,c,d,l,S,w,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const _=m,y=m+1,x=m+2;s=Ho(this,u,e,i,c,d,l,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function ny(n,e,t,i,s,r,u,a){let o;if(e.side===Mn?o=i.intersectTriangle(u,r,s,!0,a):o=i.intersectTriangle(s,r,u,e.side===as,a),o===null)return null;Vo.copy(a),Vo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:n}}function Ho(n,e,t,i,s,r,u,a,o,c){n.getVertexPosition(a,Fo),n.getVertexPosition(o,Bo),n.getVertexPosition(c,zo);const d=ny(n,e,t,i,Fo,Bo,zo,ef);if(d){const l=new q;Qn.getBarycoord(ef,Fo,Bo,zo,l),s&&(d.uv=Qn.getInterpolatedAttribute(s,a,o,c,l,new ke)),r&&(d.uv1=Qn.getInterpolatedAttribute(r,a,o,c,l,new ke)),u&&(d.normal=Qn.getInterpolatedAttribute(u,a,o,c,l,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:o,c,normal:new q,materialIndex:0};Qn.getNormal(Fo,Bo,zo,f.normal),d.face=f,d.barycoord=l}return d}class kt extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:u};const a=this;s=Math.floor(s),r=Math.floor(r),u=Math.floor(u);const o=[],c=[],d=[],l=[];let f=0,h=0;p("z","y","x",-1,-1,i,t,e,u,r,0),p("z","y","x",1,-1,i,t,-e,u,r,1),p("x","z","y",1,1,e,i,t,s,u,2),p("x","z","y",1,-1,e,i,-t,s,u,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(l,2));function p(v,m,g,_,y,x,E,S,w,R,P){const b=x/w,M=E/R,A=x/2,O=E/2,U=S/2,C=w+1,D=R+1;let F=0,z=0;const G=new q;for(let ae=0;ae<D;ae++){const oe=ae*M-O;for(let ee=0;ee<C;ee++){const ue=ee*b-A;G[v]=ue*_,G[m]=oe*y,G[g]=U,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[g]=S>0?1:-1,d.push(G.x,G.y,G.z),l.push(ee/w),l.push(1-ae/R),F+=1}}for(let ae=0;ae<R;ae++)for(let oe=0;oe<w;oe++){const ee=f+oe+C*ae,ue=f+oe+C*(ae+1),se=f+(oe+1)+C*(ae+1),ce=f+(oe+1)+C*ae;o.push(ee,ue,ce),o.push(ue,se,ce),z+=6}a.addGroup(h,z,P),h+=z,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){const e={};for(let t=0;t<n.length;t++){const i=dr(n[t]);for(const s in i)e[s]=i[s]}return e}function iy(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const ui={clone:dr,merge:vn};var sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sy,this.fragmentShader=ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=iy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const u=this.uniforms[s].value;u&&u.isTexture?t.uniforms[s]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[s]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[s]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[s]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[s]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[s]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[s]={type:"m4",value:u.toArray()}:t.uniforms[s]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Bp extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new q,tf=new ke,nf=new ke;class _n extends Bp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,i,s,r,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const u=this.view;if(this.view!==null&&this.view.enabled){const o=u.fullWidth,c=u.fullHeight;r+=u.offsetX*s/o,t-=u.offsetY*i/c,s*=u.width/o,i*=u.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,Ks=1;class oy extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Ys,Ks,e,t);s.layers=this.layers,this.add(s);const r=new _n(Ys,Ks,e,t);r.layers=this.layers,this.add(r);const u=new _n(Ys,Ks,e,t);u.layers=this.layers,this.add(u);const a=new _n(Ys,Ks,e,t);a.layers=this.layers,this.add(a);const o=new _n(Ys,Ks,e,t);o.layers=this.layers,this.add(o);const c=new _n(Ys,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,u,a,o]=t;for(const c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,u,a,o,c,d]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,u),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,o),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(l,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class zp extends an{constructor(e,t,i,s,r,u,a,o,c,d){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,i,s,r,u,a,o,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ay extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new zp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Qt});r.uniforms.tEquirect.value=t;const u=new ct(s,r),a=t.minFilter;return t.minFilter===es&&(t.minFilter=tn),new oy(1,10,this).update(e,u),t.minFilter=a,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,i,s);e.setRenderTarget(r)}}const Vl=new q,ly=new q,cy=new ot;class Zi{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Vl.subVectors(i,t).cross(ly.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Vl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cy.getNormalMatrix(e),s=this.coplanarPoint(Vl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new _r,Go=new q;class ku{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,u=new Zi){this.planes=[e,t,i,s,r,u]}set(e,t,i,s,r,u){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(u),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi){const i=this.planes,s=e.elements,r=s[0],u=s[1],a=s[2],o=s[3],c=s[4],d=s[5],l=s[6],f=s[7],h=s[8],p=s[9],v=s[10],m=s[11],g=s[12],_=s[13],y=s[14],x=s[15];if(i[0].setComponents(o-r,f-c,m-h,x-g).normalize(),i[1].setComponents(o+r,f+c,m+h,x+g).normalize(),i[2].setComponents(o+u,f+d,m+p,x+_).normalize(),i[3].setComponents(o-u,f-d,m-p,x-_).normalize(),i[4].setComponents(o-a,f-l,m-v,x-y).normalize(),t===zi)i[5].setComponents(o+a,f+l,m+v,x+y).normalize();else if(t===Ra)i[5].setComponents(a,l,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kp(){let n=null,e=!1,t=null,i=null;function s(r,u){t(r,u),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function uy(n){const e=new WeakMap;function t(a,o){const c=a.array,d=a.usage,l=c.byteLength,f=n.createBuffer();n.bindBuffer(o,f),n.bufferData(o,c,d),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:l}}function i(a,o,c){const d=o.array,l=o.updateRanges;if(n.bindBuffer(c,a),l.length===0)n.bufferSubData(c,0,d);else{l.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<l.length;h++){const p=l[f],v=l[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,l[f]=v)}l.length=f+1;for(let h=0,p=l.length;h<p;h++){const v=l[h];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const o=e.get(a);o&&(n.deleteBuffer(o.buffer),e.delete(a))}function u(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,o));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,o),c.version=a.version}}return{get:s,remove:r,update:u}}class pr extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,u=t/2,a=Math.floor(i),o=Math.floor(s),c=a+1,d=o+1,l=e/a,f=t/o,h=[],p=[],v=[],m=[];for(let g=0;g<d;g++){const _=g*f-u;for(let y=0;y<c;y++){const x=y*l-r;p.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let _=0;_<a;_++){const y=_+c*g,x=_+c*(g+1),E=_+1+c*(g+1),S=_+1+c*g;h.push(y,x,S),h.push(x,E,S)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.width,e.height,e.widthSegments,e.heightSegments)}}var hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,my=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vy=`#ifdef USE_AOMAP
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
#endif`,yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
#endif`,xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,by=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ey=`#ifdef USE_BUMPMAP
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
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ry=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Iy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ny=`#define PI 3.141592653589793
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
} // validated`,Uy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Oy=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,By=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`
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
}`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$y=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zy=`#ifdef USE_GRADIENTMAP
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
}`,Qy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n_=`uniform bool receiveShadow;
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
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,c_=`struct PhysicalMaterial {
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
}`,u_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,_x=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,Fx=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:hy,alphahash_pars_fragment:fy,alphamap_fragment:dy,alphamap_pars_fragment:py,alphatest_fragment:my,alphatest_pars_fragment:gy,aomap_fragment:vy,aomap_pars_fragment:yy,batching_pars_vertex:_y,batching_vertex:xy,begin_vertex:by,beginnormal_vertex:My,bsdfs:Sy,iridescence_fragment:wy,bumpmap_pars_fragment:Ey,clipping_planes_fragment:Ty,clipping_planes_pars_fragment:Ay,clipping_planes_pars_vertex:Cy,clipping_planes_vertex:Py,color_fragment:Ry,color_pars_fragment:Dy,color_pars_vertex:Iy,color_vertex:Ly,common:Ny,cube_uv_reflection_fragment:Uy,defaultnormal_vertex:Oy,displacementmap_pars_vertex:Fy,displacementmap_vertex:By,emissivemap_fragment:zy,emissivemap_pars_fragment:ky,colorspace_fragment:Vy,colorspace_pars_fragment:Hy,envmap_fragment:Gy,envmap_common_pars_fragment:Wy,envmap_pars_fragment:jy,envmap_pars_vertex:Xy,envmap_physical_pars_fragment:i_,envmap_vertex:$y,fog_vertex:Yy,fog_pars_vertex:Ky,fog_fragment:qy,fog_pars_fragment:Jy,gradientmap_pars_fragment:Zy,lightmap_pars_fragment:Qy,lights_lambert_fragment:e_,lights_lambert_pars_fragment:t_,lights_pars_begin:n_,lights_toon_fragment:s_,lights_toon_pars_fragment:r_,lights_phong_fragment:o_,lights_phong_pars_fragment:a_,lights_physical_fragment:l_,lights_physical_pars_fragment:c_,lights_fragment_begin:u_,lights_fragment_maps:h_,lights_fragment_end:f_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:p_,logdepthbuf_pars_vertex:m_,logdepthbuf_vertex:g_,map_fragment:v_,map_pars_fragment:y_,map_particle_fragment:__,map_particle_pars_fragment:x_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:M_,morphinstance_vertex:S_,morphcolor_vertex:w_,morphnormal_vertex:E_,morphtarget_pars_vertex:T_,morphtarget_vertex:A_,normal_fragment_begin:C_,normal_fragment_maps:P_,normal_pars_fragment:R_,normal_pars_vertex:D_,normal_vertex:I_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:F_,opaque_fragment:B_,packing:z_,premultiplied_alpha_fragment:k_,project_vertex:V_,dithering_fragment:H_,dithering_pars_fragment:G_,roughnessmap_fragment:W_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:$_,shadowmap_vertex:Y_,shadowmask_pars_fragment:K_,skinbase_vertex:q_,skinning_pars_vertex:J_,skinning_vertex:Z_,skinnormal_vertex:Q_,specularmap_fragment:ex,specularmap_pars_fragment:tx,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:sx,transmission_pars_fragment:rx,uv_pars_fragment:ox,uv_pars_vertex:ax,uv_vertex:lx,worldpos_vertex:cx,background_vert:ux,background_frag:hx,backgroundCube_vert:fx,backgroundCube_frag:dx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:vx,distanceRGBA_vert:yx,distanceRGBA_frag:_x,equirect_vert:xx,equirect_frag:bx,linedashed_vert:Mx,linedashed_frag:Sx,meshbasic_vert:wx,meshbasic_frag:Ex,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Cx,meshmatcap_frag:Px,meshnormal_vert:Rx,meshnormal_frag:Dx,meshphong_vert:Ix,meshphong_frag:Lx,meshphysical_vert:Nx,meshphysical_frag:Ux,meshtoon_vert:Ox,meshtoon_frag:Fx,points_vert:Bx,points_frag:zx,shadow_vert:kx,shadow_frag:Vx,sprite_vert:Hx,sprite_frag:Gx},Be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},li={basic:{uniforms:vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:vn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:vn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:vn([Be.points,Be.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:vn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:vn([Be.common,Be.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:vn([Be.sprite,Be.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:vn([Be.common,Be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:vn([Be.lights,Be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};li.physical={uniforms:vn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Wo={r:0,b:0,g:0},vs=new yi,Wx=new ht;function jx(n,e,t,i,s,r,u){const a=new Ze(0);let o=r===!0?0:1,c,d,l=null,f=0,h=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1;const x=p(_);x===null?g(a,o):x&&x.isColor&&(g(x,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,u):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,y){const x=p(y);x&&(x.isCubeTexture||x.mapping===ja)?(d===void 0&&(d=new ct(new kt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:dr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),vs.copy(y.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(vs)),d.material.toneMapped=pt.getTransfer(x.colorSpace)!==Ct,(l!==x||f!==x.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,l=x,f=x.version,h=n.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ct(new pr(2,2),new $t({name:"BackgroundMaterial",uniforms:dr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,l=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,y){_.getRGB(Wo,Fp(n)),i.buffers.color.setClear(Wo.r,Wo.g,Wo.b,y,u)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:v,addToRenderList:m}}function Xx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,u=!1;function a(b,M,A,O,U){let C=!1;const D=l(O,A,M);r!==D&&(r=D,c(r.object)),C=h(b,O,A,U),C&&p(b,O,A,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(C||u)&&(u=!1,x(b,M,A,O),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function d(b){return n.deleteVertexArray(b)}function l(b,M,A){const O=A.wireframe===!0;let U=i[b.id];U===void 0&&(U={},i[b.id]=U);let C=U[M.id];C===void 0&&(C={},U[M.id]=C);let D=C[O];return D===void 0&&(D=f(o()),C[O]=D),D}function f(b){const M=[],A=[],O=[];for(let U=0;U<t;U++)M[U]=0,A[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:A,attributeDivisors:O,object:b,attributes:{},index:null}}function h(b,M,A,O){const U=r.attributes,C=M.attributes;let D=0;const F=A.getAttributes();for(const z in F)if(F[z].location>=0){const ae=U[z];let oe=C[z];if(oe===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),ae===void 0||ae.attribute!==oe||oe&&ae.data!==oe.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function p(b,M,A,O){const U={},C=M.attributes;let D=0;const F=A.getAttributes();for(const z in F)if(F[z].location>=0){let ae=C[z];ae===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));const oe={};oe.attribute=ae,ae&&ae.data&&(oe.data=ae.data),U[z]=oe,D++}r.attributes=U,r.attributesNum=D,r.index=O}function v(){const b=r.newAttributes;for(let M=0,A=b.length;M<A;M++)b[M]=0}function m(b){g(b,0)}function g(b,M){const A=r.newAttributes,O=r.enabledAttributes,U=r.attributeDivisors;A[b]=1,O[b]===0&&(n.enableVertexAttribArray(b),O[b]=1),U[b]!==M&&(n.vertexAttribDivisor(b,M),U[b]=M)}function _(){const b=r.newAttributes,M=r.enabledAttributes;for(let A=0,O=M.length;A<O;A++)M[A]!==b[A]&&(n.disableVertexAttribArray(A),M[A]=0)}function y(b,M,A,O,U,C,D){D===!0?n.vertexAttribIPointer(b,M,A,U,C):n.vertexAttribPointer(b,M,A,O,U,C)}function x(b,M,A,O){v();const U=O.attributes,C=A.getAttributes(),D=M.defaultAttributeValues;for(const F in C){const z=C[F];if(z.location>=0){let G=U[F];if(G===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),G!==void 0){const ae=G.normalized,oe=G.itemSize,ee=e.get(G);if(ee===void 0)continue;const ue=ee.buffer,se=ee.type,ce=ee.bytesPerElement,k=se===n.INT||se===n.UNSIGNED_INT||G.gpuType===Pu;if(G.isInterleavedBufferAttribute){const X=G.data,re=X.stride,he=G.offset;if(X.isInstancedInterleavedBuffer){for(let ve=0;ve<z.locationSize;ve++)g(z.location+ve,X.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ve=0;ve<z.locationSize;ve++)m(z.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let ve=0;ve<z.locationSize;ve++)y(z.location+ve,oe/z.locationSize,se,ae,re*ce,(he+oe/z.locationSize*ve)*ce,k)}else{if(G.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)g(z.location+X,G.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let X=0;X<z.locationSize;X++)m(z.location+X);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let X=0;X<z.locationSize;X++)y(z.location+X,oe/z.locationSize,se,ae,oe*ce,oe/z.locationSize*X*ce,k)}}else if(D!==void 0){const ae=D[F];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(z.location,ae);break;case 3:n.vertexAttrib3fv(z.location,ae);break;case 4:n.vertexAttrib4fv(z.location,ae);break;default:n.vertexAttrib1fv(z.location,ae)}}}}_()}function E(){R();for(const b in i){const M=i[b];for(const A in M){const O=M[A];for(const U in O)d(O[U].object),delete O[U];delete M[A]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;const M=i[b.id];for(const A in M){const O=M[A];for(const U in O)d(O[U].object),delete O[U];delete M[A]}delete i[b.id]}function w(b){for(const M in i){const A=i[M];if(A[b.id]===void 0)continue;const O=A[b.id];for(const U in O)d(O[U].object),delete O[U];delete A[b.id]}}function R(){P(),u=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function $x(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function u(c,d,l){l!==0&&(n.drawArraysInstanced(i,c,d,l),t.update(d,i,l))}function a(c,d,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,l);let h=0;for(let p=0;p<l;p++)h+=d[p];t.update(h,i,1)}function o(c,d,l,f){if(l===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<c.length;p++)u(c[p],d[p],f[p]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,l);let p=0;for(let v=0;v<l;v++)p+=d[v];for(let v=0;v<f.length;v++)t.update(p,i,f[v])}}this.setMode=s,this.render=r,this.renderInstances=u,this.renderMultiDraw=a,this.renderMultiDrawInstances=o}function Yx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(w){return!(w!==Vn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==vi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ln&&!R)}function o(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=o(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const l=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const w=e.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:u,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:S}}function Kx(n){const e=this;let t=null,i=0,s=!1,r=!1;const u=new Zi,a=new ot,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const h=l.length!==0||f||i!==0||s;return s=f,i=l.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=d(l,f,0)},this.setState=function(l,f,h){const p=l.clippingPlanes,v=l.clipIntersection,m=l.clipShadows,g=n.get(l);if(!s||p===null||p.length===0||r&&!m)r?d(null):c();else{const _=r?0:i,y=_*4;let x=g.clippingState||null;o.value=x,x=d(p,f,y,h);for(let E=0;E!==y;++E)x[E]=t[E];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(l,f,h,p){const v=l!==null?l.length:0;let m=null;if(v!==0){if(m=o.value,p!==!0||m===null){const g=h+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=h;y!==v;++y,x+=4)u.copy(l[y]).applyMatrix4(_,a),u.normal.toArray(m,x),m[x+3]=u.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function qx(n){let e=new WeakMap;function t(u,a){return a===uo?u.mapping=ur:a===Cc&&(u.mapping=hr),u}function i(u){if(u&&u.isTexture){const a=u.mapping;if(a===uo||a===Cc)if(e.has(u)){const o=e.get(u).texture;return t(o,u.mapping)}else{const o=u.image;if(o&&o.height>0){const c=new ay(o.height);return c.fromEquirectangularTexture(n,u),e.set(u,c),u.addEventListener("dispose",s),t(c.texture,u.mapping)}else return null}}return u}function s(u){const a=u.target;a.removeEventListener("dispose",s);const o=e.get(a);o!==void 0&&(e.delete(a),o.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class $a extends Bp{constructor(e=-1,t=1,i=1,s=-1,r=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,u=i+e,a=s+t,o=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,u=r+c*this.view.width,a-=d*this.view.offsetY,o=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,u,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const nr=4,sf=[.125,.215,.35,.446,.526,.582],Ms=20,Hl=new $a,rf=new Ze;let Gl=null,Wl=0,jl=0,Xl=!1;const xs=(1+Math.sqrt(5))/2,qs=1/xs,of=[new q(-xs,qs,0),new q(xs,qs,0),new q(-qs,0,xs),new q(qs,0,xs),new q(0,xs,-qs),new q(0,xs,qs),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class nu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gl,Wl,jl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:bn,format:Vn,colorSpace:Gi,depthBuffer:!1},s=af(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=Zx(r,e,t)}return s}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,i,s){const a=new _n(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,l=d.autoClear,f=d.toneMapping;d.getClearColor(rf),d.toneMapping=ss,d.autoClear=!1;const h=new cs({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),p=new ct(new kt,h);let v=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,v=!0):(h.color.copy(rf),v=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(a.up.set(0,o[g],0),a.lookAt(c[g],0,0)):_===1?(a.up.set(0,0,o[g]),a.lookAt(0,c[g],0)):(a.up.set(0,o[g],0),a.lookAt(0,0,c[g]));const y=this._cubeSize;jo(s,_*y,g>2?y:0,y,y),d.setRenderTarget(s),v&&d.render(p,a),d.render(e,a)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=f,d.autoClear=l,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ur||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());const r=s?this._cubemapMaterial:this._equirectMaterial,u=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const o=this._cubeSize;jo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(u,Hl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const u=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=of[(s-r-1)%of.length];this._blur(e,r-1,r,u,a)}t.autoClear=i}_blur(e,t,i,s,r){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,i,s,"latitudinal",r),this._halfBlur(u,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,u,a){const o=this._renderer,c=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,l=new ct(this._lodPlanes[s],c),f=c.uniforms,h=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ms-1),v=r/p,m=isFinite(r)?1+Math.floor(d*v):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);const g=[];let _=0;for(let w=0;w<Ms;++w){const R=w/v,P=Math.exp(-R*R/2);g.push(P),w===0?_+=P:w<m&&(_+=2*P)}for(let w=0;w<g.length;w++)g[w]=g[w]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=u==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;const x=this._sizeLods[s],E=3*x*(s>y-nr?s-y+nr:0),S=4*(this._cubeSize-x);jo(t,E,S,3*x,2*x),o.setRenderTarget(t),o.render(l,Hl)}}function Jx(n){const e=[],t=[],i=[];let s=n;const r=n-nr+1+sf.length;for(let u=0;u<r;u++){const a=Math.pow(2,s);t.push(a);let o=1/a;u>n-nr?o=sf[u-n+nr-1]:u===0&&(o=0),i.push(o);const c=1/(a-2),d=-c,l=1+c,f=[d,d,l,d,l,l,d,d,l,l,d,l],h=6,p=6,v=3,m=2,g=1,_=new Float32Array(v*p*h),y=new Float32Array(m*p*h),x=new Float32Array(g*p*h);for(let S=0;S<h;S++){const w=S%3*2/3-1,R=S>2?0:-1,P=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];_.set(P,v*p*S),y.set(f,m*p*S);const b=[S,S,S,S,S,S];x.set(b,g*p*S)}const E=new Vt;E.setAttribute("position",new Gn(_,v)),E.setAttribute("uv",new Gn(y,m)),E.setAttribute("faceIndex",new Gn(x,g)),e.push(E),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function af(n,e,t){const i=new Nn(n,e,t);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Zx(n,e,t){const i=new Float32Array(Ms),s=new q(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function lf(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function cf(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function Qx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const o=a.mapping,c=o===uo||o===Cc,d=o===ur||o===hr;if(c||d){let l=e.get(a);const f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nu(n)),l=c?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const h=a.image;return c&&h&&h.height>0||d&&h&&s(h)?(t===null&&(t=new nu(n)),l=c?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let o=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&o++;return o===c}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:u}}function e1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ua("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function t1(n,e,t,i){const s={},r=new WeakMap;function u(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}f.removeEventListener("dispose",u),delete s[f.id];const h=r.get(f);h&&(e.remove(h),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",u),s[f.id]=!0,t.memory.geometries++),f}function o(l){const f=l.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER);const h=l.morphAttributes;for(const p in h){const v=h[p];for(let m=0,g=v.length;m<g;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(l){const f=[],h=l.index,p=l.attributes.position;let v=0;if(h!==null){const _=h.array;v=h.version;for(let y=0,x=_.length;y<x;y+=3){const E=_[y+0],S=_[y+1],w=_[y+2];f.push(E,S,S,w,w,E)}}else if(p!==void 0){const _=p.array;v=p.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const E=y+0,S=y+1,w=y+2;f.push(E,S,S,w,w,E)}}else return;const m=new(Pp(f)?Op:Up)(f,1);m.version=v;const g=r.get(l);g&&e.remove(g),r.set(l,m)}function d(l){const f=r.get(l);if(f){const h=l.index;h!==null&&f.version<h.version&&c(l)}else c(l);return r.get(l)}return{get:a,update:o,getWireframeAttribute:d}}function n1(n,e,t){let i;function s(f){i=f}let r,u;function a(f){r=f.type,u=f.bytesPerElement}function o(f,h){n.drawElements(i,h,r,f*u),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,f*u,p),t.update(h,i,p))}function d(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=h[g];t.update(m,i,1)}function l(f,h,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/u,h[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,f,0,v,0,p);let g=0;for(let _=0;_<p;_++)g+=h[_];for(let _=0;_<v.length;_++)t.update(g,i,v[_])}}this.setMode=s,this.setIndex=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function i1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,u,a){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function s1(n,e,t){const i=new WeakMap,s=new _t;function r(u,a,o){const c=u.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=d!==void 0?d.length:0;let f=i.get(a);if(f===void 0||f.count!==l){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var h=b;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let E=a.attributes.position.count*x,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const w=new Float32Array(E*S*4*l),R=new Dp(w,E,S,l);R.type=Ln,R.needsUpdate=!0;const P=x*4;for(let M=0;M<l;M++){const A=g[M],O=_[M],U=y[M],C=E*S*4*M;for(let D=0;D<A.count;D++){const F=D*P;p===!0&&(s.fromBufferAttribute(A,D),w[C+F+0]=s.x,w[C+F+1]=s.y,w[C+F+2]=s.z,w[C+F+3]=0),v===!0&&(s.fromBufferAttribute(O,D),w[C+F+4]=s.x,w[C+F+5]=s.y,w[C+F+6]=s.z,w[C+F+7]=0),m===!0&&(s.fromBufferAttribute(U,D),w[C+F+8]=s.x,w[C+F+9]=s.y,w[C+F+10]=s.z,w[C+F+11]=U.itemSize===4?s.w:1)}}f={count:l,texture:R,size:new ke(E,S)},i.set(a,f),a.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",v),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function r1(n,e,t,i){let s=new WeakMap;function r(o){const c=i.render.frame,d=o.geometry,l=e.get(o,d);if(s.get(l)!==c&&(e.update(l),s.set(l,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==c&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){const f=o.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return l}function u(){s=new WeakMap}function a(o){const c=o.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:u}}class Hu extends an{constructor(e,t,i,s,r,u,a,o,c,d=rr){if(d!==rr&&d!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===rr&&(i=Cs),i===void 0&&d===Rs&&(i=Ps),super(null,s,r,u,a,o,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:nn,this.minFilter=o!==void 0?o:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Vp=new an,uf=new Hu(1,1),Hp=new Dp,Gp=new Gv,Wp=new zp,hf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function xr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),e!==0){i.toArray(r,0);for(let u=1,a=0;u!==e;++u)a+=t,n[u].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ya(n,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function o1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function a1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function l1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function c1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function u1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(qt(t,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),Jt(t,i)}}function h1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(qt(t,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),Jt(t,i)}}function f1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(qt(t,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),Jt(t,i)}}function d1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function p1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function m1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function g1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function v1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function _1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function x1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function b1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(uf.compareFunction=Cp,r=uf):r=Vp,t.setTexture2D(e||r,s)}function M1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gp,s)}function S1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wp,s)}function w1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hp,s)}function E1(n){switch(n){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return u1;case 35675:return h1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return v1;case 36294:return y1;case 36295:return _1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return w1}}function T1(n,e){n.uniform1fv(this.addr,e)}function A1(n,e){const t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function C1(n,e){const t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function P1(n,e){const t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function R1(n,e){const t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function D1(n,e){const t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function I1(n,e){const t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L1(n,e){n.uniform1iv(this.addr,e)}function N1(n,e){n.uniform2iv(this.addr,e)}function U1(n,e){n.uniform3iv(this.addr,e)}function O1(n,e){n.uniform4iv(this.addr,e)}function F1(n,e){n.uniform1uiv(this.addr,e)}function B1(n,e){n.uniform2uiv(this.addr,e)}function z1(n,e){n.uniform3uiv(this.addr,e)}function k1(n,e){n.uniform4uiv(this.addr,e)}function V1(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let u=0;u!==s;++u)t.setTexture2D(e[u]||Vp,r[u])}function H1(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let u=0;u!==s;++u)t.setTexture3D(e[u]||Gp,r[u])}function G1(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let u=0;u!==s;++u)t.setTextureCube(e[u]||Wp,r[u])}function W1(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let u=0;u!==s;++u)t.setTexture2DArray(e[u]||Hp,r[u])}function j1(n){switch(n){case 5126:return T1;case 35664:return A1;case 35665:return C1;case 35666:return P1;case 35674:return R1;case 35675:return D1;case 35676:return I1;case 5124:case 35670:return L1;case 35667:case 35671:return N1;case 35668:case 35672:return U1;case 35669:case 35673:return O1;case 5125:return F1;case 36294:return B1;case 36295:return z1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}class X1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=E1(t.type)}}class $1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j1(t.type)}}class Y1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,u=s.length;r!==u;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function gf(n,e){n.seq.push(e),n.map[e.id]=e}function K1(n,e,t){const i=n.name,s=i.length;for($l.lastIndex=0;;){const r=$l.exec(i),u=$l.lastIndex;let a=r[1];const o=r[2]==="]",c=r[3];if(o&&(a=a|0),c===void 0||c==="["&&u+2===s){gf(t,c===void 0?new X1(a,n,e):new $1(a,n,e));break}else{let l=t.map[a];l===void 0&&(l=new Y1(a),gf(t,l)),t=l}}}class ha{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),u=e.getUniformLocation(t,r.name);K1(r,u,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,u=t.length;r!==u;++r){const a=t[r],o=i[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const u=e[s];u.id in t&&i.push(u)}return i}}function vf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const q1=37297;let J1=0;function Z1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let u=s;u<r;u++){const a=u+1;i.push(`${a===e?">":" "} ${a}: ${t[u]}`)}return i.join(`
`)}function Q1(n){const e=pt.getPrimaries(pt.workingColorSpace),t=pt.getPrimaries(n);let i;switch(e===t?i="":e===Pa&&t===Ca?i="LinearDisplayP3ToLinearSRGB":e===Ca&&t===Pa&&(i="LinearSRGBToLinearDisplayP3"),n){case Gi:case Xa:return[i,"LinearTransferOETF"];case Rn:case Bu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function yf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const u=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Z1(n.getShaderSource(e),u)}else return s}function eb(n,e){const t=Q1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function tb(n,e){let t;switch(e){case dp:t="Linear";break;case pp:t="Reinhard";break;case mp:t="Cineon";break;case Cu:t="ACESFilmic";break;case gp:t="AgX";break;case vp:t="Neutral";break;case ov:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xo=new q;function nb(){pt.getLuminanceCoefficients(Xo);const n=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function sb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),u=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[u]={type:r.type,location:n.getAttribLocation(e,u),locationSize:a}}return t}function Gr(n){return n!==""}function _f(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(ob,lb)}const ab=new Map;function lb(n,e){let t=rt[e];if(t===void 0){const i=ab.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return iu(t)}const cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(cb,ub)}function ub(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function hb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===up?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function fb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case hr:e="ENVMAP_TYPE_CUBE";break;case ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function db(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hr:e="ENVMAP_MODE_REFRACTION";break}return e}function pb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fp:e="ENVMAP_BLENDING_MULTIPLY";break;case sv:e="ENVMAP_BLENDING_MIX";break;case rv:e="ENVMAP_BLENDING_ADD";break}return e}function mb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gb(n,e,t,i){const s=n.getContext(),r=t.defines;let u=t.vertexShader,a=t.fragmentShader;const o=hb(t),c=fb(t),d=db(t),l=pb(t),f=mb(t),h=ib(t),p=sb(r),v=s.createProgram();let m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gr).join(`
`),g.length>0&&(g+=`
`)):(m=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),g=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?rt.tonemapping_pars_fragment:"",t.toneMapping!==ss?tb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,eb("linearToOutputTexel",t.outputColorSpace),nb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),u=iu(u),u=_f(u,t),u=xf(u,t),a=iu(a),a=_f(a,t),a=xf(a,t),u=bf(u),a=bf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=_+m+u,x=_+g+a,E=vf(s,s.VERTEX_SHADER,y),S=vf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(M){if(n.debug.checkShaderErrors){const A=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(E).trim(),U=s.getShaderInfoLog(S).trim();let C=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,S);else{const F=yf(s,E,"vertex"),z=yf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+A+`
`+F+`
`+z)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(O===""||U==="")&&(D=!1);D&&(M.diagnostics={runnable:C,programLog:A,vertexShader:{log:O,prefix:m},fragmentShader:{log:U,prefix:g}})}s.deleteShader(E),s.deleteShader(S),R=new ha(s,v),P=rb(s,v)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let P;this.getAttributes=function(){return P===void 0&&w(this),P};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,q1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}let vb=0;class yb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),u=this._getShaderCacheForMaterial(e);return u.has(s)===!1&&(u.add(s),s.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new _b(e),t.set(e,i)),i}}class _b{constructor(e){this.id=vb++,this.code=e,this.usedTimes=0}}function xb(n,e,t,i,s,r,u){const a=new Lp,o=new yb,c=new Set,d=[],l=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,h=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,A,O,U){const C=O.fog,D=U.geometry,F=b.isMeshStandardMaterial?O.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),G=z&&z.mapping===ja?z.image.height:null,ae=v[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const oe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=oe!==void 0?oe.length:0;let ue=0;D.morphAttributes.position!==void 0&&(ue=1),D.morphAttributes.normal!==void 0&&(ue=2),D.morphAttributes.color!==void 0&&(ue=3);let se,ce,k,X;if(ae){const me=li[ae];se=me.vertexShader,ce=me.fragmentShader}else se=b.vertexShader,ce=b.fragmentShader,o.update(b),k=o.getVertexShaderID(b),X=o.getFragmentShaderID(b);const re=n.getRenderTarget(),he=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,B=!!b.map,N=!!b.matcap,T=!!z,K=!!b.aoMap,$=!!b.lightMap,Y=!!b.bumpMap,Z=!!b.normalMap,te=!!b.displacementMap,Q=!!b.emissiveMap,L=!!b.metalnessMap,I=!!b.roughnessMap,j=b.anisotropy>0,ie=b.clearcoat>0,de=b.dispersion>0,pe=b.iridescence>0,Re=b.sheen>0,Se=b.transmission>0,Te=j&&!!b.anisotropyMap,je=ie&&!!b.clearcoatMap,Ae=ie&&!!b.clearcoatNormalMap,Ce=ie&&!!b.clearcoatRoughnessMap,Ge=pe&&!!b.iridescenceMap,Xe=pe&&!!b.iridescenceThicknessMap,De=Re&&!!b.sheenColorMap,ye=Re&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,Ne=!!b.specularColorMap,ne=!!b.specularIntensityMap,Oe=Se&&!!b.transmissionMap,xe=Se&&!!b.thicknessMap,we=!!b.gradientMap,ze=!!b.alphaMap,H=b.alphaTest>0,J=!!b.alphaHash,be=!!b.extensions;let Me=ss;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Me=n.toneMapping);const W={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:se,fragmentShader:ce,defines:b.defines,customVertexShaderID:k,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ve,batchingColor:ve&&U._colorsTexture!==null,instancing:he,instancingColor:he&&U.instanceColor!==null,instancingMorph:he&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Gi,alphaToCoverage:!!b.alphaToCoverage,map:B,matcap:N,envMap:T,envMapMode:T&&z.mapping,envMapCubeUVHeight:G,aoMap:K,lightMap:$,bumpMap:Y,normalMap:Z,displacementMap:h&&te,emissiveMap:Q,normalMapObjectSpace:Z&&b.normalMapType===cv,normalMapTangentSpace:Z&&b.normalMapType===Fu,metalnessMap:L,roughnessMap:I,anisotropy:j,anisotropyMap:Te,clearcoat:ie,clearcoatMap:je,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Ce,dispersion:de,iridescence:pe,iridescenceMap:Ge,iridescenceThicknessMap:Xe,sheen:Re,sheenColorMap:De,sheenRoughnessMap:ye,specularMap:Ie,specularColorMap:Ne,specularIntensityMap:ne,transmission:Se,transmissionMap:Oe,thicknessMap:xe,gradientMap:we,opaque:b.transparent===!1&&b.blending===sr&&b.alphaToCoverage===!1,alphaMap:ze,alphaTest:H,alphaHash:J,combine:b.combine,mapUv:B&&m(b.map.channel),aoMapUv:K&&m(b.aoMap.channel),lightMapUv:$&&m(b.lightMap.channel),bumpMapUv:Y&&m(b.bumpMap.channel),normalMapUv:Z&&m(b.normalMap.channel),displacementMapUv:te&&m(b.displacementMap.channel),emissiveMapUv:Q&&m(b.emissiveMap.channel),metalnessMapUv:L&&m(b.metalnessMap.channel),roughnessMapUv:I&&m(b.roughnessMap.channel),anisotropyMapUv:Te&&m(b.anisotropyMap.channel),clearcoatMapUv:je&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:ye&&m(b.sheenRoughnessMap.channel),specularMapUv:Ie&&m(b.specularMap.channel),specularColorMapUv:Ne&&m(b.specularColorMap.channel),specularIntensityMapUv:ne&&m(b.specularIntensityMap.channel),transmissionMapUv:Oe&&m(b.transmissionMap.channel),thicknessMapUv:xe&&m(b.thicknessMap.channel),alphaMapUv:ze&&m(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Z||j),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(B||ze),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:B&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Jn,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:be&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W}function _(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),b.push(a.mask)}function E(b){const M=v[b.type];let A;if(M){const O=li[M];A=ui.clone(O.uniforms)}else A=b.uniforms;return A}function S(b,M){let A;for(let O=0,U=d.length;O<U;O++){const C=d[O];if(C.cacheKey===M){A=C,++A.usedTimes;break}}return A===void 0&&(A=new gb(n,M,b,r),d.push(A)),A}function w(b){if(--b.usedTimes===0){const M=d.indexOf(b);d[M]=d[d.length-1],d.pop(),b.destroy()}}function R(b){o.remove(b)}function P(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:E,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:d,dispose:P}}function bb(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let a=n.get(u);return a===void 0&&(a={},n.set(u,a)),a}function i(u){n.delete(u)}function s(u,a,o){n.get(u)[a]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Mb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function u(l,f,h,p,v,m){let g=n[e];return g===void 0?(g={id:l.id,object:l,geometry:f,material:h,groupOrder:p,renderOrder:l.renderOrder,z:v,group:m},n[e]=g):(g.id=l.id,g.object=l,g.geometry=f,g.material=h,g.groupOrder=p,g.renderOrder=l.renderOrder,g.z=v,g.group=m),e++,g}function a(l,f,h,p,v,m){const g=u(l,f,h,p,v,m);h.transmission>0?i.push(g):h.transparent===!0?s.push(g):t.push(g)}function o(l,f,h,p,v,m){const g=u(l,f,h,p,v,m);h.transmission>0?i.unshift(g):h.transparent===!0?s.unshift(g):t.unshift(g)}function c(l,f){t.length>1&&t.sort(l||Mb),i.length>1&&i.sort(f||Sf),s.length>1&&s.sort(f||Sf)}function d(){for(let l=e,f=n.length;l<f;l++){const h=n[l];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:o,finish:d,sort:c}}function Sb(){let n=new WeakMap;function e(i,s){const r=n.get(i);let u;return r===void 0?(u=new wf,n.set(i,[u])):s>=r.length?(u=new wf,r.push(u)):u=r[s],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function wb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Ze};break;case"SpotLight":t={position:new q,direction:new q,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function Eb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Tb=0;function Ab(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cb(n){const e=new wb,t=Eb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,r=new ht,u=new ht;function a(c){let d=0,l=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,_=0,y=0,x=0,E=0,S=0,w=0;c.sort(Ab);for(let P=0,b=c.length;P<b;P++){const M=c[P],A=M.color,O=M.intensity,U=M.distance,C=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)d+=A.r*O,l+=A.g*O,f+=A.b*O;else if(M.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(M.sh.coefficients[D],O);w++}else if(M.isDirectionalLight){const D=e.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const F=M.shadow,z=t.get(M);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.directionalShadow[h]=z,i.directionalShadowMap[h]=C,i.directionalShadowMatrix[h]=M.shadow.matrix,_++}i.directional[h]=D,h++}else if(M.isSpotLight){const D=e.get(M);D.position.setFromMatrixPosition(M.matrixWorld),D.color.copy(A).multiplyScalar(O),D.distance=U,D.coneCos=Math.cos(M.angle),D.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),D.decay=M.decay,i.spot[v]=D;const F=M.shadow;if(M.map&&(i.spotLightMap[E]=M.map,E++,F.updateMatrices(M),M.castShadow&&S++),i.spotLightMatrix[v]=F.matrix,M.castShadow){const z=t.get(M);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=C,x++}v++}else if(M.isRectAreaLight){const D=e.get(M);D.color.copy(A).multiplyScalar(O),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=D,m++}else if(M.isPointLight){const D=e.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),D.distance=M.distance,D.decay=M.decay,M.castShadow){const F=M.shadow,z=t.get(M);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=C,i.pointShadowMatrix[p]=M.shadow.matrix,y++}i.point[p]=D,p++}else if(M.isHemisphereLight){const D=e.get(M);D.skyColor.copy(M.color).multiplyScalar(O),D.groundColor.copy(M.groundColor).multiplyScalar(O),i.hemi[g]=D,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=l,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==h||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==E||R.numLightProbes!==w)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,R.directionalLength=h,R.pointLength=p,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=E,R.numLightProbes=w,i.version=Tb++)}function o(c,d){let l=0,f=0,h=0,p=0,v=0;const m=d.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){const y=c[g];if(y.isDirectionalLight){const x=i.directional[l];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),l++}else if(y.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isRectAreaLight){const x=i.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u.identity(),r.copy(y.matrixWorld),r.premultiply(m),u.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(u),x.halfHeight.applyMatrix4(u),p++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:o,state:i}}function Ef(n){const e=new Cb(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function u(d){i.push(d)}function a(){e.setup(t)}function o(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:o,pushLight:r,pushShadow:u}}function Pb(n){let e=new WeakMap;function t(s,r=0){const u=e.get(s);let a;return u===void 0?(a=new Ef(n),e.set(s,[a])):r>=u.length?(a=new Ef(n),u.push(a)):a=u[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class Gu extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rb extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ib=`uniform sampler2D shadow_pass;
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
}`;function Lb(n,e,t){let i=new ku;const s=new ke,r=new ke,u=new _t,a=new Gu({depthPacking:Ou}),o=new Rb,c={},d=t.maxTextureSize,l={[as]:Mn,[Mn]:as,[Jn]:Jn},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Db,fragmentShader:Ib}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const p=new Vt;p.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ct(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cp;let g=this.type;this.render=function(S,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const P=n.getRenderTarget(),b=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Qt),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const O=g!==Ri&&this.type===Ri,U=g===Ri&&this.type!==Ri;for(let C=0,D=S.length;C<D;C++){const F=S[C],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const G=z.getFrameExtents();if(s.multiply(G),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/G.y),s.y=r.y*G.y,z.mapSize.y=r.y)),z.map===null||O===!0||U===!0){const oe=this.type!==Ri?{minFilter:nn,magFilter:nn}:{};z.map!==null&&z.map.dispose(),z.map=new Nn(s.x,s.y,oe),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const ae=z.getViewportCount();for(let oe=0;oe<ae;oe++){const ee=z.getViewport(oe);u.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),A.viewport(u),z.updateMatrices(F,oe),i=z.getFrustum(),x(w,R,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===Ri&&_(z,R),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,b,M)};function _(S,w){const R=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Nn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,R,h,v,null)}function y(S,w,R,P){let b=null;const M=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)b=M;else if(b=R.isPointLight===!0?o:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const A=b.uuid,O=w.uuid;let U=c[A];U===void 0&&(U={},c[A]=U);let C=U[O];C===void 0&&(C=b.clone(),U[O]=C,w.addEventListener("dispose",E)),b=C}if(b.visible=w.visible,b.wireframe=w.wireframe,P===Ri?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:l[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const A=n.properties.get(b);A.light=R}return b}function x(S,w,R,P,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Ri)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const O=e.update(S),U=S.material;if(Array.isArray(U)){const C=O.groups;for(let D=0,F=C.length;D<F;D++){const z=C[D],G=U[z.materialIndex];if(G&&G.visible){const ae=y(S,G,P,b);S.onBeforeShadow(n,S,w,R,O,ae,z),n.renderBufferDirect(R,null,O,ae,S,z),S.onAfterShadow(n,S,w,R,O,ae,z)}}}else if(U.visible){const C=y(S,U,P,b);S.onBeforeShadow(n,S,w,R,O,C,null),n.renderBufferDirect(R,null,O,C,S,null),S.onAfterShadow(n,S,w,R,O,C,null)}}const A=S.children;for(let O=0,U=A.length;O<U;O++)x(A[O],w,R,P,b)}function E(S){S.target.removeEventListener("dispose",E);for(const R in c){const P=c[R],b=S.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}const Nb={[bc]:Mc,[Sc]:Tc,[wc]:Ac,[cr]:Ec,[Mc]:bc,[Tc]:Sc,[Ac]:wc,[Ec]:cr};function Ub(n){function e(){let ne=!1;const Oe=new _t;let xe=null;const we=new _t(0,0,0,0);return{setMask:function(ze){xe!==ze&&!ne&&(n.colorMask(ze,ze,ze,ze),xe=ze)},setLocked:function(ze){ne=ze},setClear:function(ze,H,J,be,Me){Me===!0&&(ze*=be,H*=be,J*=be),Oe.set(ze,H,J,be),we.equals(Oe)===!1&&(n.clearColor(ze,H,J,be),we.copy(Oe))},reset:function(){ne=!1,xe=null,we.set(-1,0,0,0)}}}function t(){let ne=!1,Oe=!1,xe=null,we=null,ze=null;return{setReversed:function(H){Oe=H},setTest:function(H){H?k(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(H){xe!==H&&!ne&&(n.depthMask(H),xe=H)},setFunc:function(H){if(Oe&&(H=Nb[H]),we!==H){switch(H){case bc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case wc:n.depthFunc(n.EQUAL);break;case Ec:n.depthFunc(n.GEQUAL);break;case Tc:n.depthFunc(n.GREATER);break;case Ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=H}},setLocked:function(H){ne=H},setClear:function(H){ze!==H&&(n.clearDepth(H),ze=H)},reset:function(){ne=!1,xe=null,we=null,ze=null}}}function i(){let ne=!1,Oe=null,xe=null,we=null,ze=null,H=null,J=null,be=null,Me=null;return{setTest:function(W){ne||(W?k(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(W){Oe!==W&&!ne&&(n.stencilMask(W),Oe=W)},setFunc:function(W,me,Ee){(xe!==W||we!==me||ze!==Ee)&&(n.stencilFunc(W,me,Ee),xe=W,we=me,ze=Ee)},setOp:function(W,me,Ee){(H!==W||J!==me||be!==Ee)&&(n.stencilOp(W,me,Ee),H=W,J=me,be=Ee)},setLocked:function(W){ne=W},setClear:function(W){Me!==W&&(n.clearStencil(W),Me=W)},reset:function(){ne=!1,Oe=null,xe=null,we=null,ze=null,H=null,J=null,be=null,Me=null}}}const s=new e,r=new t,u=new i,a=new WeakMap,o=new WeakMap;let c={},d={},l=new WeakMap,f=[],h=null,p=!1,v=null,m=null,g=null,_=null,y=null,x=null,E=null,S=new Ze(0,0,0),w=0,R=!1,P=null,b=null,M=null,A=null,O=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,D=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),C=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),C=D>=2);let z=null,G={};const ae=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),ee=new _t().fromArray(ae),ue=new _t().fromArray(oe);function se(ne,Oe,xe,we){const ze=new Uint8Array(4),H=n.createTexture();n.bindTexture(ne,H),n.texParameteri(ne,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ne,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<xe;J++)ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?n.texImage3D(Oe,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(Oe+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return H}const ce={};ce[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),u.setClear(0),k(n.DEPTH_TEST),r.setFunc(cr),$(!1),Y(Ih),k(n.CULL_FACE),T(Qt);function k(ne){c[ne]!==!0&&(n.enable(ne),c[ne]=!0)}function X(ne){c[ne]!==!1&&(n.disable(ne),c[ne]=!1)}function re(ne,Oe){return d[ne]!==Oe?(n.bindFramebuffer(ne,Oe),d[ne]=Oe,ne===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Oe),ne===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Oe),!0):!1}function he(ne,Oe){let xe=f,we=!1;if(ne){xe=l.get(Oe),xe===void 0&&(xe=[],l.set(Oe,xe));const ze=ne.textures;if(xe.length!==ze.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let H=0,J=ze.length;H<J;H++)xe[H]=n.COLOR_ATTACHMENT0+H;xe.length=ze.length,we=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,we=!0);we&&n.drawBuffers(xe)}function ve(ne){return h!==ne?(n.useProgram(ne),h=ne,!0):!1}const B={[Zn]:n.FUNC_ADD,[W0]:n.FUNC_SUBTRACT,[j0]:n.FUNC_REVERSE_SUBTRACT};B[X0]=n.MIN,B[$0]=n.MAX;const N={[Hr]:n.ZERO,[Y0]:n.ONE,[K0]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[Q0]:n.SRC_ALPHA_SATURATE,[xc]:n.DST_COLOR,[_c]:n.DST_ALPHA,[q0]:n.ONE_MINUS_SRC_COLOR,[yc]:n.ONE_MINUS_SRC_ALPHA,[Z0]:n.ONE_MINUS_DST_COLOR,[J0]:n.ONE_MINUS_DST_ALPHA,[ev]:n.CONSTANT_COLOR,[tv]:n.ONE_MINUS_CONSTANT_COLOR,[nv]:n.CONSTANT_ALPHA,[iv]:n.ONE_MINUS_CONSTANT_ALPHA};function T(ne,Oe,xe,we,ze,H,J,be,Me,W){if(ne===Qt){p===!0&&(X(n.BLEND),p=!1);return}if(p===!1&&(k(n.BLEND),p=!0),ne!==hp){if(ne!==v||W!==R){if((m!==Zn||y!==Zn)&&(n.blendEquation(n.FUNC_ADD),m=Zn,y=Zn),W)switch(ne){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}g=null,_=null,x=null,E=null,S.set(0,0,0),w=0,v=ne,R=W}return}ze=ze||Oe,H=H||xe,J=J||we,(Oe!==m||ze!==y)&&(n.blendEquationSeparate(B[Oe],B[ze]),m=Oe,y=ze),(xe!==g||we!==_||H!==x||J!==E)&&(n.blendFuncSeparate(N[xe],N[we],N[H],N[J]),g=xe,_=we,x=H,E=J),(be.equals(S)===!1||Me!==w)&&(n.blendColor(be.r,be.g,be.b,Me),S.copy(be),w=Me),v=ne,R=!1}function K(ne,Oe){ne.side===Jn?X(n.CULL_FACE):k(n.CULL_FACE);let xe=ne.side===Mn;Oe&&(xe=!xe),$(xe),ne.blending===sr&&ne.transparent===!1?T(Qt):T(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),r.setFunc(ne.depthFunc),r.setTest(ne.depthTest),r.setMask(ne.depthWrite),s.setMask(ne.colorWrite);const we=ne.stencilWrite;u.setTest(we),we&&(u.setMask(ne.stencilWriteMask),u.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),u.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),te(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(ne){P!==ne&&(ne?n.frontFace(n.CW):n.frontFace(n.CCW),P=ne)}function Y(ne){ne!==H0?(k(n.CULL_FACE),ne!==b&&(ne===Ih?n.cullFace(n.BACK):ne===G0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),b=ne}function Z(ne){ne!==M&&(C&&n.lineWidth(ne),M=ne)}function te(ne,Oe,xe){ne?(k(n.POLYGON_OFFSET_FILL),(A!==Oe||O!==xe)&&(n.polygonOffset(Oe,xe),A=Oe,O=xe)):X(n.POLYGON_OFFSET_FILL)}function Q(ne){ne?k(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function L(ne){ne===void 0&&(ne=n.TEXTURE0+U-1),z!==ne&&(n.activeTexture(ne),z=ne)}function I(ne,Oe,xe){xe===void 0&&(z===null?xe=n.TEXTURE0+U-1:xe=z);let we=G[xe];we===void 0&&(we={type:void 0,texture:void 0},G[xe]=we),(we.type!==ne||we.texture!==Oe)&&(z!==xe&&(n.activeTexture(xe),z=xe),n.bindTexture(ne,Oe||ce[ne]),we.type=ne,we.texture=Oe)}function j(){const ne=G[z];ne!==void 0&&ne.type!==void 0&&(n.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function de(){try{n.compressedTexImage3D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ae(){try{n.texStorage3D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Xe(ne){ee.equals(ne)===!1&&(n.scissor(ne.x,ne.y,ne.z,ne.w),ee.copy(ne))}function De(ne){ue.equals(ne)===!1&&(n.viewport(ne.x,ne.y,ne.z,ne.w),ue.copy(ne))}function ye(ne,Oe){let xe=o.get(Oe);xe===void 0&&(xe=new WeakMap,o.set(Oe,xe));let we=xe.get(ne);we===void 0&&(we=n.getUniformBlockIndex(Oe,ne.name),xe.set(ne,we))}function Ie(ne,Oe){const we=o.get(Oe).get(ne);a.get(Oe)!==we&&(n.uniformBlockBinding(Oe,we,ne.__bindingPointIndex),a.set(Oe,we))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},z=null,G={},d={},l=new WeakMap,f=[],h=null,p=!1,v=null,m=null,g=null,_=null,y=null,x=null,E=null,S=new Ze(0,0,0),w=0,R=!1,P=null,b=null,M=null,A=null,O=null,ee.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),u.reset()}return{buffers:{color:s,depth:r,stencil:u},enable:k,disable:X,bindFramebuffer:re,drawBuffers:he,useProgram:ve,setBlending:T,setMaterial:K,setFlipSided:$,setCullFace:Y,setLineWidth:Z,setPolygonOffset:te,setScissorTest:Q,activeTexture:L,bindTexture:I,unbindTexture:j,compressedTexImage2D:ie,compressedTexImage3D:de,texImage2D:Ce,texImage3D:Ge,updateUBOMapping:ye,uniformBlockBinding:Ie,texStorage2D:je,texStorage3D:Ae,texSubImage2D:pe,texSubImage3D:Re,compressedTexSubImage2D:Se,compressedTexSubImage3D:Te,scissor:Xe,viewport:De,reset:Ne}}function Tf(n,e,t,i){const s=Ob(i);switch(t){case Mp:return n*e;case wp:return n*e;case Ep:return n*e*2;case Iu:return n*e/s.components*s.byteLength;case Lu:return n*e/s.components*s.byteLength;case Tp:return n*e*2/s.components*s.byteLength;case Nu:return n*e*2/s.components*s.byteLength;case Sp:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case Uu:return n*e*4/s.components*s.byteLength;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case aa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Lc:return Math.max(n,16)*Math.max(e,8)/4;case Rc:case Ic:return Math.max(n,8)*Math.max(e,8)/2;case Nc:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ca:case Jc:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ap:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ob(n){switch(n){case vi:case _p:return{byteLength:1,components:1};case ho:case xp:case bn:return{byteLength:2,components:1};case Ru:case Du:return{byteLength:2,components:4};case Cs:case Pu:case Ln:return{byteLength:4,components:1};case bp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Fb(n,e,t,i,s,r,u){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,d=new WeakMap;let l;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,I){return h?new OffscreenCanvas(L,I):fo("canvas")}function v(L,I,j){let ie=1;const de=Q(L);if((de.width>j||de.height>j)&&(ie=j/Math.max(de.width,de.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const pe=Math.floor(ie*de.width),Re=Math.floor(ie*de.height);l===void 0&&(l=p(pe,Re));const Se=I?p(pe,Re):l;return Se.width=pe,Se.height=Re,Se.getContext("2d").drawImage(L,0,0,pe,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+pe+"x"+Re+")."),Se}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==nn&&L.minFilter!==tn}function g(L){n.generateMipmap(L)}function _(L,I,j,ie,de=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe=I;if(I===n.RED&&(j===n.FLOAT&&(pe=n.R32F),j===n.HALF_FLOAT&&(pe=n.R16F),j===n.UNSIGNED_BYTE&&(pe=n.R8)),I===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(pe=n.R8UI),j===n.UNSIGNED_SHORT&&(pe=n.R16UI),j===n.UNSIGNED_INT&&(pe=n.R32UI),j===n.BYTE&&(pe=n.R8I),j===n.SHORT&&(pe=n.R16I),j===n.INT&&(pe=n.R32I)),I===n.RG&&(j===n.FLOAT&&(pe=n.RG32F),j===n.HALF_FLOAT&&(pe=n.RG16F),j===n.UNSIGNED_BYTE&&(pe=n.RG8)),I===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(pe=n.RG8UI),j===n.UNSIGNED_SHORT&&(pe=n.RG16UI),j===n.UNSIGNED_INT&&(pe=n.RG32UI),j===n.BYTE&&(pe=n.RG8I),j===n.SHORT&&(pe=n.RG16I),j===n.INT&&(pe=n.RG32I)),I===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),j===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),j===n.UNSIGNED_INT&&(pe=n.RGB32UI),j===n.BYTE&&(pe=n.RGB8I),j===n.SHORT&&(pe=n.RGB16I),j===n.INT&&(pe=n.RGB32I)),I===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),j===n.UNSIGNED_INT&&(pe=n.RGBA32UI),j===n.BYTE&&(pe=n.RGBA8I),j===n.SHORT&&(pe=n.RGBA16I),j===n.INT&&(pe=n.RGBA32I)),I===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),I===n.RGBA){const Re=de?Aa:pt.getTransfer(ie);j===n.FLOAT&&(pe=n.RGBA32F),j===n.HALF_FLOAT&&(pe=n.RGBA16F),j===n.UNSIGNED_BYTE&&(pe=Re===Ct?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(L,I){let j;return L?I===null||I===Cs||I===Ps?j=n.DEPTH24_STENCIL8:I===Ln?j=n.DEPTH32F_STENCIL8:I===ho&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Cs||I===Ps?j=n.DEPTH_COMPONENT24:I===Ln?j=n.DEPTH_COMPONENT32F:I===ho&&(j=n.DEPTH_COMPONENT16),j}function x(L,I){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==tn?Math.log2(Math.max(I.width,I.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?I.mipmaps.length:1}function E(L){const I=L.target;I.removeEventListener("dispose",E),w(I),I.isVideoTexture&&d.delete(I)}function S(L){const I=L.target;I.removeEventListener("dispose",S),P(I)}function w(L){const I=i.get(L);if(I.__webglInit===void 0)return;const j=L.source,ie=f.get(j);if(ie){const de=ie[I.__cacheKey];de.usedTimes--,de.usedTimes===0&&R(L),Object.keys(ie).length===0&&f.delete(j)}i.remove(L)}function R(L){const I=i.get(L);n.deleteTexture(I.__webglTexture);const j=L.source,ie=f.get(j);delete ie[I.__cacheKey],u.memory.textures--}function P(L){const I=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(I.__webglFramebuffer[ie]))for(let de=0;de<I.__webglFramebuffer[ie].length;de++)n.deleteFramebuffer(I.__webglFramebuffer[ie][de]);else n.deleteFramebuffer(I.__webglFramebuffer[ie]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ie])}else{if(Array.isArray(I.__webglFramebuffer))for(let ie=0;ie<I.__webglFramebuffer.length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[ie]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ie=0;ie<I.__webglColorRenderbuffer.length;ie++)I.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ie]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const j=L.textures;for(let ie=0,de=j.length;ie<de;ie++){const pe=i.get(j[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),u.memory.textures--),i.remove(j[ie])}i.remove(L)}let b=0;function M(){b=0}function A(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function O(L){const I=[];return I.push(L.wrapS),I.push(L.wrapT),I.push(L.wrapR||0),I.push(L.magFilter),I.push(L.minFilter),I.push(L.anisotropy),I.push(L.internalFormat),I.push(L.format),I.push(L.type),I.push(L.generateMipmaps),I.push(L.premultiplyAlpha),I.push(L.flipY),I.push(L.unpackAlignment),I.push(L.colorSpace),I.join()}function U(L,I){const j=i.get(L);if(L.isVideoTexture&&Z(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){const ie=L.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(j,L,I);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+I)}function C(L,I){const j=i.get(L);if(L.version>0&&j.__version!==L.version){ue(j,L,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+I)}function D(L,I){const j=i.get(L);if(L.version>0&&j.__version!==L.version){ue(j,L,I);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+I)}function F(L,I){const j=i.get(L);if(L.version>0&&j.__version!==L.version){se(j,L,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+I)}const z={[ls]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Pc]:n.MIRRORED_REPEAT},G={[nn]:n.NEAREST,[av]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},ae={[uv]:n.NEVER,[gv]:n.ALWAYS,[hv]:n.LESS,[Cp]:n.LEQUAL,[fv]:n.EQUAL,[mv]:n.GEQUAL,[dv]:n.GREATER,[pv]:n.NOTEQUAL};function oe(L,I){if(I.type===Ln&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===tn||I.magFilter===xl||I.magFilter===Eo||I.magFilter===es||I.minFilter===tn||I.minFilter===xl||I.minFilter===Eo||I.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,z[I.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,G[I.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,G[I.minFilter]),I.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ae[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===nn||I.minFilter!==Eo&&I.minFilter!==es||I.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ee(L,I){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,I.addEventListener("dispose",E));const ie=I.source;let de=f.get(ie);de===void 0&&(de={},f.set(ie,de));const pe=O(I);if(pe!==L.__cacheKey){de[pe]===void 0&&(de[pe]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,j=!0),de[pe].usedTimes++;const Re=de[L.__cacheKey];Re!==void 0&&(de[L.__cacheKey].usedTimes--,Re.usedTimes===0&&R(I)),L.__cacheKey=pe,L.__webglTexture=de[pe].texture}return j}function ue(L,I,j){let ie=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ie=n.TEXTURE_3D);const de=ee(L,I),pe=I.source;t.bindTexture(ie,L.__webglTexture,n.TEXTURE0+j);const Re=i.get(pe);if(pe.version!==Re.__version||de===!0){t.activeTexture(n.TEXTURE0+j);const Se=pt.getPrimaries(pt.workingColorSpace),Te=I.colorSpace===Qi?null:pt.getPrimaries(I.colorSpace),je=I.colorSpace===Qi||Se===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let Ae=v(I.image,!1,s.maxTextureSize);Ae=te(I,Ae);const Ce=r.convert(I.format,I.colorSpace),Ge=r.convert(I.type);let Xe=_(I.internalFormat,Ce,Ge,I.colorSpace,I.isVideoTexture);oe(ie,I);let De;const ye=I.mipmaps,Ie=I.isVideoTexture!==!0,Ne=Re.__version===void 0||de===!0,ne=pe.dataReady,Oe=x(I,Ae);if(I.isDepthTexture)Xe=y(I.format===Rs,I.type),Ne&&(Ie?t.texStorage2D(n.TEXTURE_2D,1,Xe,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,Xe,Ae.width,Ae.height,0,Ce,Ge,null));else if(I.isDataTexture)if(ye.length>0){Ie&&Ne&&t.texStorage2D(n.TEXTURE_2D,Oe,Xe,ye[0].width,ye[0].height);for(let xe=0,we=ye.length;xe<we;xe++)De=ye[xe],Ie?ne&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,De.width,De.height,Ce,Ge,De.data):t.texImage2D(n.TEXTURE_2D,xe,Xe,De.width,De.height,0,Ce,Ge,De.data);I.generateMipmaps=!1}else Ie?(Ne&&t.texStorage2D(n.TEXTURE_2D,Oe,Xe,Ae.width,Ae.height),ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Ce,Ge,Ae.data)):t.texImage2D(n.TEXTURE_2D,0,Xe,Ae.width,Ae.height,0,Ce,Ge,Ae.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ie&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Xe,ye[0].width,ye[0].height,Ae.depth);for(let xe=0,we=ye.length;xe<we;xe++)if(De=ye[xe],I.format!==Vn)if(Ce!==null)if(Ie){if(ne)if(I.layerUpdates.size>0){const ze=Tf(De.width,De.height,I.format,I.type);for(const H of I.layerUpdates){const J=De.data.subarray(H*ze/De.data.BYTES_PER_ELEMENT,(H+1)*ze/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,H,De.width,De.height,1,Ce,J,0,0)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,De.width,De.height,Ae.depth,Ce,De.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,Xe,De.width,De.height,Ae.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,De.width,De.height,Ae.depth,Ce,Ge,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,Xe,De.width,De.height,Ae.depth,0,Ce,Ge,De.data)}else{Ie&&Ne&&t.texStorage2D(n.TEXTURE_2D,Oe,Xe,ye[0].width,ye[0].height);for(let xe=0,we=ye.length;xe<we;xe++)De=ye[xe],I.format!==Vn?Ce!==null?Ie?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,De.width,De.height,Ce,De.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,Xe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?ne&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,De.width,De.height,Ce,Ge,De.data):t.texImage2D(n.TEXTURE_2D,xe,Xe,De.width,De.height,0,Ce,Ge,De.data)}else if(I.isDataArrayTexture)if(Ie){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Xe,Ae.width,Ae.height,Ae.depth),ne)if(I.layerUpdates.size>0){const xe=Tf(Ae.width,Ae.height,I.format,I.type);for(const we of I.layerUpdates){const ze=Ae.data.subarray(we*xe/Ae.data.BYTES_PER_ELEMENT,(we+1)*xe/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,Ae.width,Ae.height,1,Ce,Ge,ze)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ce,Ge,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Xe,Ae.width,Ae.height,Ae.depth,0,Ce,Ge,Ae.data);else if(I.isData3DTexture)Ie?(Ne&&t.texStorage3D(n.TEXTURE_3D,Oe,Xe,Ae.width,Ae.height,Ae.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ce,Ge,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,Xe,Ae.width,Ae.height,Ae.depth,0,Ce,Ge,Ae.data);else if(I.isFramebufferTexture){if(Ne)if(Ie)t.texStorage2D(n.TEXTURE_2D,Oe,Xe,Ae.width,Ae.height);else{let xe=Ae.width,we=Ae.height;for(let ze=0;ze<Oe;ze++)t.texImage2D(n.TEXTURE_2D,ze,Xe,xe,we,0,Ce,Ge,null),xe>>=1,we>>=1}}else if(ye.length>0){if(Ie&&Ne){const xe=Q(ye[0]);t.texStorage2D(n.TEXTURE_2D,Oe,Xe,xe.width,xe.height)}for(let xe=0,we=ye.length;xe<we;xe++)De=ye[xe],Ie?ne&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Ce,Ge,De):t.texImage2D(n.TEXTURE_2D,xe,Xe,Ce,Ge,De);I.generateMipmaps=!1}else if(Ie){if(Ne){const xe=Q(Ae);t.texStorage2D(n.TEXTURE_2D,Oe,Xe,xe.width,xe.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Ge,Ae)}else t.texImage2D(n.TEXTURE_2D,0,Xe,Ce,Ge,Ae);m(I)&&g(ie),Re.__version=pe.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function se(L,I,j){if(I.image.length!==6)return;const ie=ee(L,I),de=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+j);const pe=i.get(de);if(de.version!==pe.__version||ie===!0){t.activeTexture(n.TEXTURE0+j);const Re=pt.getPrimaries(pt.workingColorSpace),Se=I.colorSpace===Qi?null:pt.getPrimaries(I.colorSpace),Te=I.colorSpace===Qi||Re===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const je=I.isCompressedTexture||I.image[0].isCompressedTexture,Ae=I.image[0]&&I.image[0].isDataTexture,Ce=[];for(let we=0;we<6;we++)!je&&!Ae?Ce[we]=v(I.image[we],!0,s.maxCubemapSize):Ce[we]=Ae?I.image[we].image:I.image[we],Ce[we]=te(I,Ce[we]);const Ge=Ce[0],Xe=r.convert(I.format,I.colorSpace),De=r.convert(I.type),ye=_(I.internalFormat,Xe,De,I.colorSpace),Ie=I.isVideoTexture!==!0,Ne=pe.__version===void 0||ie===!0,ne=de.dataReady;let Oe=x(I,Ge);oe(n.TEXTURE_CUBE_MAP,I);let xe;if(je){Ie&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,ye,Ge.width,Ge.height);for(let we=0;we<6;we++){xe=Ce[we].mipmaps;for(let ze=0;ze<xe.length;ze++){const H=xe[ze];I.format!==Vn?Xe!==null?Ie?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze,0,0,H.width,H.height,Xe,H.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze,ye,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze,0,0,H.width,H.height,Xe,De,H.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze,ye,H.width,H.height,0,Xe,De,H.data)}}}else{if(xe=I.mipmaps,Ie&&Ne){xe.length>0&&Oe++;const we=Q(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,ye,we.width,we.height)}for(let we=0;we<6;we++)if(Ae){Ie?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ce[we].width,Ce[we].height,Xe,De,Ce[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,Ce[we].width,Ce[we].height,0,Xe,De,Ce[we].data);for(let ze=0;ze<xe.length;ze++){const J=xe[ze].image[we].image;Ie?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze+1,0,0,J.width,J.height,Xe,De,J.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze+1,ye,J.width,J.height,0,Xe,De,J.data)}}else{Ie?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Xe,De,Ce[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,Xe,De,Ce[we]);for(let ze=0;ze<xe.length;ze++){const H=xe[ze];Ie?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze+1,0,0,Xe,De,H.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze+1,ye,Xe,De,H.image[we])}}}m(I)&&g(n.TEXTURE_CUBE_MAP),pe.__version=de.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function ce(L,I,j,ie,de,pe){const Re=r.convert(j.format,j.colorSpace),Se=r.convert(j.type),Te=_(j.internalFormat,Re,Se,j.colorSpace);if(!i.get(I).__hasExternalTextures){const Ae=Math.max(1,I.width>>pe),Ce=Math.max(1,I.height>>pe);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,pe,Te,Ae,Ce,I.depth,0,Re,Se,null):t.texImage2D(de,pe,Te,Ae,Ce,0,Re,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Y(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,de,i.get(j).__webglTexture,0,$(I)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,de,i.get(j).__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function k(L,I,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),I.depthBuffer){const ie=I.depthTexture,de=ie&&ie.isDepthTexture?ie.type:null,pe=y(I.stencilBuffer,de),Re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=$(I);Y(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,pe,I.width,I.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,pe,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,L)}else{const ie=I.textures;for(let de=0;de<ie.length;de++){const pe=ie[de],Re=r.convert(pe.format,pe.colorSpace),Se=r.convert(pe.type),Te=_(pe.internalFormat,Re,Se,pe.colorSpace),je=$(I);j&&Y(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Te,I.width,I.height):Y(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,Te,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Te,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(L,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);const ie=i.get(I.depthTexture).__webglTexture,de=$(I);if(I.depthTexture.format===rr)Y(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(I.depthTexture.format===Rs)Y(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function re(L){const I=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==L.depthTexture){const ie=L.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ie){const de=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ie.removeEventListener("dispose",de)};ie.addEventListener("dispose",de),I.__depthDisposeCallback=de}I.__boundDepthTexture=ie}if(L.depthTexture&&!I.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");X(I.__webglFramebuffer,L)}else if(j){I.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ie]),I.__webglDepthbuffer[ie]===void 0)I.__webglDepthbuffer[ie]=n.createRenderbuffer(),k(I.__webglDepthbuffer[ie],L,!1);else{const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=I.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),k(I.__webglDepthbuffer,L,!1);else{const ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(L,I,j){const ie=i.get(L);I!==void 0&&ce(ie.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&re(L)}function ve(L){const I=L.texture,j=i.get(L),ie=i.get(I);L.addEventListener("dispose",S);const de=L.textures,pe=L.isWebGLCubeRenderTarget===!0,Re=de.length>1;if(Re||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=I.version,u.memory.textures++),pe){j.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer[Se]=[];for(let Te=0;Te<I.mipmaps.length;Te++)j.__webglFramebuffer[Se][Te]=n.createFramebuffer()}else j.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer=[];for(let Se=0;Se<I.mipmaps.length;Se++)j.__webglFramebuffer[Se]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Re)for(let Se=0,Te=de.length;Se<Te;Se++){const je=i.get(de[Se]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&Y(L)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Se=0;Se<de.length;Se++){const Te=de[Se];j.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Se]);const je=r.convert(Te.format,Te.colorSpace),Ae=r.convert(Te.type),Ce=_(Te.internalFormat,je,Ae,Te.colorSpace,L.isXRRenderTarget===!0),Ge=$(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ce,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,j.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),k(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),oe(n.TEXTURE_CUBE_MAP,I);for(let Se=0;Se<6;Se++)if(I.mipmaps&&I.mipmaps.length>0)for(let Te=0;Te<I.mipmaps.length;Te++)ce(j.__webglFramebuffer[Se][Te],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te);else ce(j.__webglFramebuffer[Se],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(I)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let Se=0,Te=de.length;Se<Te;Se++){const je=de[Se],Ae=i.get(je);t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture),oe(n.TEXTURE_2D,je),ce(j.__webglFramebuffer,L,je,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),m(je)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,ie.__webglTexture),oe(Se,I),I.mipmaps&&I.mipmaps.length>0)for(let Te=0;Te<I.mipmaps.length;Te++)ce(j.__webglFramebuffer[Te],L,I,n.COLOR_ATTACHMENT0,Se,Te);else ce(j.__webglFramebuffer,L,I,n.COLOR_ATTACHMENT0,Se,0);m(I)&&g(Se),t.unbindTexture()}L.depthBuffer&&re(L)}function B(L){const I=L.textures;for(let j=0,ie=I.length;j<ie;j++){const de=I[j];if(m(de)){const pe=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Re=i.get(de).__webglTexture;t.bindTexture(pe,Re),g(pe),t.unbindTexture()}}}const N=[],T=[];function K(L){if(L.samples>0){if(Y(L)===!1){const I=L.textures,j=L.width,ie=L.height;let de=n.COLOR_BUFFER_BIT;const pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(L),Se=I.length>1;if(Se)for(let Te=0;Te<I.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<I.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const je=i.get(I[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,j,ie,0,0,j,ie,de,n.NEAREST),o===!0&&(N.length=0,T.length=0,N.push(n.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.resolveDepthBuffer===!1&&(N.push(pe),T.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Te=0;Te<I.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const je=i.get(I[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&o){const I=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function $(L){return Math.min(s.maxSamples,L.samples)}function Y(L){const I=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Z(L){const I=u.render.frame;d.get(L)!==I&&(d.set(L,I),L.update())}function te(L,I){const j=L.colorSpace,ie=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Gi&&j!==Qi&&(pt.getTransfer(j)===Ct?(ie!==Vn||de!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),I}function Q(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=M,this.setTexture2D=U,this.setTexture2DArray=C,this.setTexture3D=D,this.setTextureCube=F,this.rebindTextures=he,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Y}function Bb(n,e){function t(i,s=Qi){let r;const u=pt.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===Ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_p)return n.BYTE;if(i===xp)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===Pu)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===bn)return n.HALF_FLOAT;if(i===Mp)return n.ALPHA;if(i===Sp)return n.RGB;if(i===Vn)return n.RGBA;if(i===wp)return n.LUMINANCE;if(i===Ep)return n.LUMINANCE_ALPHA;if(i===rr)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===Iu)return n.RED;if(i===Lu)return n.RED_INTEGER;if(i===Tp)return n.RG;if(i===Nu)return n.RG_INTEGER;if(i===Uu)return n.RGBA_INTEGER;if(i===ra||i===oa||i===aa||i===la)if(u===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Dc||i===Ic||i===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===Uc||i===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nc||i===Uc)return u===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fc||i===Bc||i===zc||i===kc||i===Vc||i===Hc||i===Gc||i===Wc||i===jc||i===Xc||i===$c||i===Yc||i===Kc||i===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return u===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===Jc||i===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ca)return u===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ap||i===Qc||i===eu||i===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ca)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class zb extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class en extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kb={type:"move"};class Yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,u=null;const a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){u=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const d=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],f=d.position.distanceTo(l.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kb)))}return a!==null&&(a.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new en;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`;class Gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new an,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $t({vertexShader:Vb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wb extends vr{constructor(e,t){super();const i=this;let s=null,r=1,u=null,a="local-floor",o=1,c=null,d=null,l=null,f=null,h=null,p=null;const v=new Gb,m=t.getContextAttributes();let g=null,_=null;const y=[],x=[],E=new ke;let S=null;const w=new _n;w.layers.enable(1),w.viewport=new _t;const R=new _n;R.layers.enable(2),R.viewport=new _t;const P=[w,R],b=new zb;b.layers.enable(1),b.layers.enable(2);let M=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ce=y[se];return ce===void 0&&(ce=new Yl,y[se]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(se){let ce=y[se];return ce===void 0&&(ce=new Yl,y[se]=ce),ce.getGripSpace()},this.getHand=function(se){let ce=y[se];return ce===void 0&&(ce=new Yl,y[se]=ce),ce.getHandSpace()};function O(se){const ce=x.indexOf(se.inputSource);if(ce===-1)return;const k=y[ce];k!==void 0&&(k.update(se.inputSource,se.frame,c||u),k.dispatchEvent({type:se.type,data:se.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",C);for(let se=0;se<y.length;se++){const ce=x[se];ce!==null&&(x[se]=null,y[se].disconnect(ce))}M=null,A=null,v.reset(),e.setRenderTarget(g),h=null,f=null,l=null,s=null,_=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||u},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){const ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Nn(h.framebufferWidth,h.framebufferHeight,{format:Vn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ce=null,k=null,X=null;m.depth&&(X=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?Rs:rr,k=m.stencil?Ps:Cs);const re={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};l=new XRWebGLBinding(s,t),f=l.createProjectionLayer(re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Nn(f.textureWidth,f.textureHeight,{format:Vn,type:vi,depthTexture:new Hu(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),c=null,u=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function C(se){for(let ce=0;ce<se.removed.length;ce++){const k=se.removed[ce],X=x.indexOf(k);X>=0&&(x[X]=null,y[X].disconnect(k))}for(let ce=0;ce<se.added.length;ce++){const k=se.added[ce];let X=x.indexOf(k);if(X===-1){for(let he=0;he<y.length;he++)if(he>=x.length){x.push(k),X=he;break}else if(x[he]===null){x[he]=k,X=he;break}if(X===-1)break}const re=y[X];re&&re.connect(k)}}const D=new q,F=new q;function z(se,ce,k){D.setFromMatrixPosition(ce.matrixWorld),F.setFromMatrixPosition(k.matrixWorld);const X=D.distanceTo(F),re=ce.projectionMatrix.elements,he=k.projectionMatrix.elements,ve=re[14]/(re[10]-1),B=re[14]/(re[10]+1),N=(re[9]+1)/re[5],T=(re[9]-1)/re[5],K=(re[8]-1)/re[0],$=(he[8]+1)/he[0],Y=ve*K,Z=ve*$,te=X/(-K+$),Q=te*-K;if(ce.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Q),se.translateZ(te),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),re[10]===-1)se.projectionMatrix.copy(ce.projectionMatrix),se.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const L=ve+te,I=B+te,j=Y-Q,ie=Z+(X-Q),de=N*B/I*L,pe=T*B/I*L;se.projectionMatrix.makePerspective(j,ie,de,pe,L,I),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function G(se,ce){ce===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ce.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ce=se.near,k=se.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(k=v.depthFar)),b.near=R.near=w.near=ce,b.far=R.far=w.far=k,(M!==b.near||A!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,A=b.far);const X=se.parent,re=b.cameras;G(b,X);for(let he=0;he<re.length;he++)G(re[he],X);re.length===2?z(b,w,R):b.projectionMatrix.copy(w.projectionMatrix),ae(se,b,X)};function ae(se,ce,k){k===null?se.matrix.copy(ce.matrixWorld):(se.matrix.copy(k.matrixWorld),se.matrix.invert(),se.matrix.multiply(ce.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ce.projectionMatrix),se.projectionMatrixInverse.copy(ce.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=fr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&h===null))return o},this.setFoveation=function(se){o=se,f!==null&&(f.fixedFoveation=se),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let oe=null;function ee(se,ce){if(d=ce.getViewerPose(c||u),p=ce,d!==null){const k=d.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let X=!1;k.length!==b.cameras.length&&(b.cameras.length=0,X=!0);for(let he=0;he<k.length;he++){const ve=k[he];let B=null;if(h!==null)B=h.getViewport(ve);else{const T=l.getViewSubImage(f,ve);B=T.viewport,he===0&&(e.setRenderTargetTextures(_,T.colorTexture,f.ignoreDepthValues?void 0:T.depthStencilTexture),e.setRenderTarget(_))}let N=P[he];N===void 0&&(N=new _n,N.layers.enable(he),N.viewport=new _t,P[he]=N),N.matrix.fromArray(ve.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(ve.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(B.x,B.y,B.width,B.height),he===0&&(b.matrix.copy(N.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),X===!0&&b.cameras.push(N)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")){const he=l.getDepthInformation(k[0]);he&&he.isValid&&he.texture&&v.init(e,he,s.renderState)}}for(let k=0;k<y.length;k++){const X=x[k],re=y[k];X!==null&&re!==void 0&&re.update(X,ce,c||u)}oe&&oe(se,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),p=null}const ue=new kp;ue.setAnimationLoop(ee),this.setAnimationLoop=function(se){oe=se},this.dispose=function(){}}}const ys=new yi,jb=new ht;function Xb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Fp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),l(m,g)):g.isMeshPhongMaterial?(r(m,g),d(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(u(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?o(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,ys.copy(x),ys.x*=-1,ys.y*=-1,ys.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(jb.makeRotationFromEuler(ys)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function l(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $b(n,e,t,i){let s={},r={},u=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(_,y){const x=y.program;i.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(p(_),x=d(_),s[_.id]=x,_.addEventListener("dispose",m));const E=y.program;i.updateUBOMapping(_,E);const S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function d(_){const y=l();_.__bindingPointIndex=y;const x=n.createBuffer(),E=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function l(){for(let _=0;_<a;_++)if(u.indexOf(_)===-1)return u.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,w=x.length;S<w;S++){const R=Array.isArray(x[S])?x[S]:[x[S]];for(let P=0,b=R.length;P<b;P++){const M=R[P];if(h(M,S,P,E)===!0){const A=M.__offset,O=Array.isArray(M.value)?M.value:[M.value];let U=0;for(let C=0;C<O.length;C++){const D=O[C],F=v(D);typeof D=="number"||typeof D=="boolean"?(M.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,A+U,M.__data)):D.isMatrix3?(M.__data[0]=D.elements[0],M.__data[1]=D.elements[1],M.__data[2]=D.elements[2],M.__data[3]=0,M.__data[4]=D.elements[3],M.__data[5]=D.elements[4],M.__data[6]=D.elements[5],M.__data[7]=0,M.__data[8]=D.elements[6],M.__data[9]=D.elements[7],M.__data[10]=D.elements[8],M.__data[11]=0):(D.toArray(M.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,x,E){const S=_.value,w=y+"_"+x;if(E[w]===void 0)return typeof S=="number"||typeof S=="boolean"?E[w]=S:E[w]=S.clone(),!0;{const R=E[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[w]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function p(_){const y=_.uniforms;let x=0;const E=16;for(let w=0,R=y.length;w<R;w++){const P=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,M=P.length;b<M;b++){const A=P[b],O=Array.isArray(A.value)?A.value:[A.value];for(let U=0,C=O.length;U<C;U++){const D=O[U],F=v(D),z=x%E,G=z%F.boundary,ae=z+G;x+=G,ae!==0&&E-ae<F.storage&&(x+=E-ae),A.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=x,x+=F.storage}}}const S=x%E;return S>0&&(x+=E-S),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=u.indexOf(y.__bindingPointIndex);u.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const _ in s)n.deleteBuffer(s[_]);u=[],s={},r={}}return{bind:o,update:c,dispose:g}}class Yb{constructor(e={}){const{canvas:t=Nv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:u=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=u;const h=new Uint32Array(4),p=new Int32Array(4);let v=null,m=null;const g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=ss,this.toneMappingExposure=1;const y=this;let x=!1,E=0,S=0,w=null,R=-1,P=null;const b=new _t,M=new _t;let A=null;const O=new Ze(0);let U=0,C=t.width,D=t.height,F=1,z=null,G=null;const ae=new _t(0,0,C,D),oe=new _t(0,0,C,D);let ee=!1;const ue=new ku;let se=!1,ce=!1;const k=new ht,X=new ht,re=new q,he=new _t,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function N(){return w===null?F:1}let T=i;function K(V,le){return t.getContext(V,le)}try{const V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Au}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",H,!1),T===null){const le="webgl2";if(T=K(le,V),T===null)throw K(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let $,Y,Z,te,Q,L,I,j,ie,de,pe,Re,Se,Te,je,Ae,Ce,Ge,Xe,De,ye,Ie,Ne,ne;function Oe(){$=new e1(T),$.init(),Ie=new Bb(T,$),Y=new Yx(T,$,e,Ie),Z=new Ub(T),Y.reverseDepthBuffer&&Z.buffers.depth.setReversed(!0),te=new i1(T),Q=new bb,L=new Fb(T,$,Z,Q,Y,Ie,te),I=new qx(y),j=new Qx(y),ie=new uy(T),Ne=new Xx(T,ie),de=new t1(T,ie,te,Ne),pe=new r1(T,de,ie,te),Xe=new s1(T,Y,L),Ae=new Kx(Q),Re=new xb(y,I,j,$,Y,Ne,Ae),Se=new Xb(y,Q),Te=new Sb,je=new Pb($),Ge=new jx(y,I,j,Z,pe,f,o),Ce=new Lb(y,pe,Y),ne=new $b(T,te,Y,Z),De=new $x(T,$,te),ye=new n1(T,$,te),te.programs=Re.programs,y.capabilities=Y,y.extensions=$,y.properties=Q,y.renderLists=Te,y.shadowMap=Ce,y.state=Z,y.info=te}Oe();const xe=new Wb(y,T);this.xr=xe,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const V=$.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){const V=$.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(V){V!==void 0&&(F=V,this.setSize(C,D,!1))},this.getSize=function(V){return V.set(C,D)},this.setSize=function(V,le,ge=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=V,D=le,t.width=Math.floor(V*F),t.height=Math.floor(le*F),ge===!0&&(t.style.width=V+"px",t.style.height=le+"px"),this.setViewport(0,0,V,le)},this.getDrawingBufferSize=function(V){return V.set(C*F,D*F).floor()},this.setDrawingBufferSize=function(V,le,ge){C=V,D=le,F=ge,t.width=Math.floor(V*ge),t.height=Math.floor(le*ge),this.setViewport(0,0,V,le)},this.getCurrentViewport=function(V){return V.copy(b)},this.getViewport=function(V){return V.copy(ae)},this.setViewport=function(V,le,ge,_e){V.isVector4?ae.set(V.x,V.y,V.z,V.w):ae.set(V,le,ge,_e),Z.viewport(b.copy(ae).multiplyScalar(F).round())},this.getScissor=function(V){return V.copy(oe)},this.setScissor=function(V,le,ge,_e){V.isVector4?oe.set(V.x,V.y,V.z,V.w):oe.set(V,le,ge,_e),Z.scissor(M.copy(oe).multiplyScalar(F).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(V){Z.setScissorTest(ee=V)},this.setOpaqueSort=function(V){z=V},this.setTransparentSort=function(V){G=V},this.getClearColor=function(V){return V.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(V=!0,le=!0,ge=!0){let _e=0;if(V){let fe=!1;if(w!==null){const Ue=w.texture.format;fe=Ue===Uu||Ue===Nu||Ue===Lu}if(fe){const Ue=w.texture.type,Ve=Ue===vi||Ue===Cs||Ue===ho||Ue===Ps||Ue===Ru||Ue===Du,$e=Ge.getClearColor(),Ye=Ge.getClearAlpha(),Qe=$e.r,et=$e.g,qe=$e.b;Ve?(h[0]=Qe,h[1]=et,h[2]=qe,h[3]=Ye,T.clearBufferuiv(T.COLOR,0,h)):(p[0]=Qe,p[1]=et,p[2]=qe,p[3]=Ye,T.clearBufferiv(T.COLOR,0,p))}else _e|=T.COLOR_BUFFER_BIT}le&&(_e|=T.DEPTH_BUFFER_BIT,T.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ge&&(_e|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",H,!1),Te.dispose(),je.dispose(),Q.dispose(),I.dispose(),j.dispose(),pe.dispose(),Ne.dispose(),ne.dispose(),Re.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Pe),xe.removeEventListener("sessionend",He),Fe.stop()};function we(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const V=te.autoReset,le=Ce.enabled,ge=Ce.autoUpdate,_e=Ce.needsUpdate,fe=Ce.type;Oe(),te.autoReset=V,Ce.enabled=le,Ce.autoUpdate=ge,Ce.needsUpdate=_e,Ce.type=fe}function H(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function J(V){const le=V.target;le.removeEventListener("dispose",J),be(le)}function be(V){Me(V),Q.remove(V)}function Me(V){const le=Q.get(V).programs;le!==void 0&&(le.forEach(function(ge){Re.releaseProgram(ge)}),V.isShaderMaterial&&Re.releaseShaderCache(V))}this.renderBufferDirect=function(V,le,ge,_e,fe,Ue){le===null&&(le=ve);const Ve=fe.isMesh&&fe.matrixWorld.determinant()<0,$e=Sr(V,le,ge,_e,fe);Z.setMaterial(_e,Ve);let Ye=ge.index,Qe=1;if(_e.wireframe===!0){if(Ye=de.getWireframeAttribute(ge),Ye===void 0)return;Qe=2}const et=ge.drawRange,qe=ge.attributes.position;let xt=et.start*Qe,Rt=(et.start+et.count)*Qe;Ue!==null&&(xt=Math.max(xt,Ue.start*Qe),Rt=Math.min(Rt,(Ue.start+Ue.count)*Qe)),Ye!==null?(xt=Math.max(xt,0),Rt=Math.min(Rt,Ye.count)):qe!=null&&(xt=Math.max(xt,0),Rt=Math.min(Rt,qe.count));const Ft=Rt-xt;if(Ft<0||Ft===1/0)return;Ne.setup(fe,_e,$e,ge,Ye);let En,mt=De;if(Ye!==null&&(En=ie.get(Ye),mt=ye,mt.setIndex(En)),fe.isMesh)_e.wireframe===!0?(Z.setLineWidth(_e.wireframeLinewidth*N()),mt.setMode(T.LINES)):mt.setMode(T.TRIANGLES);else if(fe.isLine){let Je=_e.linewidth;Je===void 0&&(Je=1),Z.setLineWidth(Je*N()),fe.isLineSegments?mt.setMode(T.LINES):fe.isLineLoop?mt.setMode(T.LINE_LOOP):mt.setMode(T.LINE_STRIP)}else fe.isPoints?mt.setMode(T.POINTS):fe.isSprite&&mt.setMode(T.TRIANGLES);if(fe.isBatchedMesh)if(fe._multiDrawInstances!==null)mt.renderMultiDrawInstances(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount,fe._multiDrawInstances);else if($.get("WEBGL_multi_draw"))mt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{const Je=fe._multiDrawStarts,sn=fe._multiDrawCounts,gt=fe._multiDrawCount,jn=Ye?ie.get(Ye).bytesPerElement:1,Us=Q.get(_e).currentProgram.getUniforms();for(let Tn=0;Tn<gt;Tn++)Us.setValue(T,"_gl_DrawID",Tn),mt.render(Je[Tn]/jn,sn[Tn])}else if(fe.isInstancedMesh)mt.renderInstances(xt,Ft,fe.count);else if(ge.isInstancedBufferGeometry){const Je=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,sn=Math.min(ge.instanceCount,Je);mt.renderInstances(xt,Ft,sn)}else mt.render(xt,Ft)};function W(V,le,ge){V.transparent===!0&&V.side===Jn&&V.forceSinglePass===!1?(V.side=Mn,V.needsUpdate=!0,ut(V,le,ge),V.side=as,V.needsUpdate=!0,ut(V,le,ge),V.side=Jn):ut(V,le,ge)}this.compile=function(V,le,ge=null){ge===null&&(ge=V),m=je.get(ge),m.init(le),_.push(m),ge.traverseVisible(function(fe){fe.isLight&&fe.layers.test(le.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))}),V!==ge&&V.traverseVisible(function(fe){fe.isLight&&fe.layers.test(le.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))}),m.setupLights();const _e=new Set;return V.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;const Ue=fe.material;if(Ue)if(Array.isArray(Ue))for(let Ve=0;Ve<Ue.length;Ve++){const $e=Ue[Ve];W($e,ge,fe),_e.add($e)}else W(Ue,ge,fe),_e.add(Ue)}),_.pop(),m=null,_e},this.compileAsync=function(V,le,ge=null){const _e=this.compile(V,le,ge);return new Promise(fe=>{function Ue(){if(_e.forEach(function(Ve){Q.get(Ve).currentProgram.isReady()&&_e.delete(Ve)}),_e.size===0){fe(V);return}setTimeout(Ue,10)}$.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let me=null;function Ee(V){me&&me(V)}function Pe(){Fe.stop()}function He(){Fe.start()}const Fe=new kp;Fe.setAnimationLoop(Ee),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(V){me=V,xe.setAnimationLoop(V),V===null?Fe.stop():Fe.start()},xe.addEventListener("sessionstart",Pe),xe.addEventListener("sessionend",He),this.render=function(V,le){if(le!==void 0&&le.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(le),le=xe.getCamera()),V.isScene===!0&&V.onBeforeRender(y,V,le,w),m=je.get(V,_.length),m.init(le),_.push(m),X.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),ue.setFromProjectionMatrix(X),ce=this.localClippingEnabled,se=Ae.init(this.clippingPlanes,ce),v=Te.get(V,g.length),v.init(),g.push(v),xe.enabled===!0&&xe.isPresenting===!0){const Ue=y.xr.getDepthSensingMesh();Ue!==null&&st(Ue,le,-1/0,y.sortObjects)}st(V,le,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(z,G),B=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,B&&Ge.addToRenderList(v,V),this.info.render.frame++,se===!0&&Ae.beginShadows();const ge=m.state.shadowsArray;Ce.render(ge,V,le),se===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const _e=v.opaque,fe=v.transmissive;if(m.setupLights(),le.isArrayCamera){const Ue=le.cameras;if(fe.length>0)for(let Ve=0,$e=Ue.length;Ve<$e;Ve++){const Ye=Ue[Ve];nt(_e,fe,V,Ye)}B&&Ge.render(V);for(let Ve=0,$e=Ue.length;Ve<$e;Ve++){const Ye=Ue[Ve];Ke(v,V,Ye,Ye.viewport)}}else fe.length>0&&nt(_e,fe,V,le),B&&Ge.render(V),Ke(v,V,le);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),V.isScene===!0&&V.onAfterRender(y,V,le),Ne.resetDefaultState(),R=-1,P=null,_.pop(),_.length>0?(m=_[_.length-1],se===!0&&Ae.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function st(V,le,ge,_e){if(V.visible===!1)return;if(V.layers.test(le.layers)){if(V.isGroup)ge=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(le);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||ue.intersectsSprite(V)){_e&&he.setFromMatrixPosition(V.matrixWorld).applyMatrix4(X);const Ve=pe.update(V),$e=V.material;$e.visible&&v.push(V,Ve,$e,ge,he.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||ue.intersectsObject(V))){const Ve=pe.update(V),$e=V.material;if(_e&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),he.copy(V.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),he.copy(Ve.boundingSphere.center)),he.applyMatrix4(V.matrixWorld).applyMatrix4(X)),Array.isArray($e)){const Ye=Ve.groups;for(let Qe=0,et=Ye.length;Qe<et;Qe++){const qe=Ye[Qe],xt=$e[qe.materialIndex];xt&&xt.visible&&v.push(V,Ve,xt,ge,he.z,qe)}}else $e.visible&&v.push(V,Ve,$e,ge,he.z,null)}}const Ue=V.children;for(let Ve=0,$e=Ue.length;Ve<$e;Ve++)st(Ue[Ve],le,ge,_e)}function Ke(V,le,ge,_e){const fe=V.opaque,Ue=V.transmissive,Ve=V.transparent;m.setupLightsView(ge),se===!0&&Ae.setGlobalState(y.clippingPlanes,ge),_e&&Z.viewport(b.copy(_e)),fe.length>0&&Tt(fe,le,ge),Ue.length>0&&Tt(Ue,le,ge),Ve.length>0&&Tt(Ve,le,ge),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function nt(V,le,ge,_e){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_e.id]===void 0&&(m.state.transmissionRenderTarget[_e.id]=new Nn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?bn:vi,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const Ue=m.state.transmissionRenderTarget[_e.id],Ve=_e.viewport||b;Ue.setSize(Ve.z,Ve.w);const $e=y.getRenderTarget();y.setRenderTarget(Ue),y.getClearColor(O),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),B&&Ge.render(ge);const Ye=y.toneMapping;y.toneMapping=ss;const Qe=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),m.setupLightsView(_e),se===!0&&Ae.setGlobalState(y.clippingPlanes,_e),Tt(V,ge,_e),L.updateMultisampleRenderTarget(Ue),L.updateRenderTargetMipmap(Ue),$.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let qe=0,xt=le.length;qe<xt;qe++){const Rt=le[qe],Ft=Rt.object,En=Rt.geometry,mt=Rt.material,Je=Rt.group;if(mt.side===Jn&&Ft.layers.test(_e.layers)){const sn=mt.side;mt.side=Mn,mt.needsUpdate=!0,bt(Ft,ge,_e,En,mt,Je),mt.side=sn,mt.needsUpdate=!0,et=!0}}et===!0&&(L.updateMultisampleRenderTarget(Ue),L.updateRenderTargetMipmap(Ue))}y.setRenderTarget($e),y.setClearColor(O,U),Qe!==void 0&&(_e.viewport=Qe),y.toneMapping=Ye}function Tt(V,le,ge){const _e=le.isScene===!0?le.overrideMaterial:null;for(let fe=0,Ue=V.length;fe<Ue;fe++){const Ve=V[fe],$e=Ve.object,Ye=Ve.geometry,Qe=_e===null?Ve.material:_e,et=Ve.group;$e.layers.test(ge.layers)&&bt($e,le,ge,Ye,Qe,et)}}function bt(V,le,ge,_e,fe,Ue){V.onBeforeRender(y,le,ge,_e,fe,Ue),V.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),fe.onBeforeRender(y,le,ge,_e,V,Ue),fe.transparent===!0&&fe.side===Jn&&fe.forceSinglePass===!1?(fe.side=Mn,fe.needsUpdate=!0,y.renderBufferDirect(ge,le,_e,fe,V,Ue),fe.side=as,fe.needsUpdate=!0,y.renderBufferDirect(ge,le,_e,fe,V,Ue),fe.side=Jn):y.renderBufferDirect(ge,le,_e,fe,V,Ue),V.onAfterRender(y,le,ge,_e,fe,Ue)}function ut(V,le,ge){le.isScene!==!0&&(le=ve);const _e=Q.get(V),fe=m.state.lights,Ue=m.state.shadowsArray,Ve=fe.state.version,$e=Re.getParameters(V,fe.state,Ue,le,ge),Ye=Re.getProgramCacheKey($e);let Qe=_e.programs;_e.environment=V.isMeshStandardMaterial?le.environment:null,_e.fog=le.fog,_e.envMap=(V.isMeshStandardMaterial?j:I).get(V.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&V.envMap===null?le.environmentRotation:V.envMapRotation,Qe===void 0&&(V.addEventListener("dispose",J),Qe=new Map,_e.programs=Qe);let et=Qe.get(Ye);if(et!==void 0){if(_e.currentProgram===et&&_e.lightsStateVersion===Ve)return xi(V,$e),et}else $e.uniforms=Re.getUniforms(V),V.onBeforeCompile($e,y),et=Re.acquireProgram($e,Ye),Qe.set(Ye,et),_e.uniforms=$e.uniforms;const qe=_e.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(qe.clippingPlanes=Ae.uniform),xi(V,$e),_e.needsLights=nl(V),_e.lightsStateVersion=Ve,_e.needsLights&&(qe.ambientLightColor.value=fe.state.ambient,qe.lightProbe.value=fe.state.probe,qe.directionalLights.value=fe.state.directional,qe.directionalLightShadows.value=fe.state.directionalShadow,qe.spotLights.value=fe.state.spot,qe.spotLightShadows.value=fe.state.spotShadow,qe.rectAreaLights.value=fe.state.rectArea,qe.ltc_1.value=fe.state.rectAreaLTC1,qe.ltc_2.value=fe.state.rectAreaLTC2,qe.pointLights.value=fe.state.point,qe.pointLightShadows.value=fe.state.pointShadow,qe.hemisphereLights.value=fe.state.hemi,qe.directionalShadowMap.value=fe.state.directionalShadowMap,qe.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,qe.spotShadowMap.value=fe.state.spotShadowMap,qe.spotLightMatrix.value=fe.state.spotLightMatrix,qe.spotLightMap.value=fe.state.spotLightMap,qe.pointShadowMap.value=fe.state.pointShadowMap,qe.pointShadowMatrix.value=fe.state.pointShadowMatrix),_e.currentProgram=et,_e.uniformsList=null,et}function St(V){if(V.uniformsList===null){const le=V.currentProgram.getUniforms();V.uniformsList=ha.seqWithValue(le.seq,V.uniforms)}return V.uniformsList}function xi(V,le){const ge=Q.get(V);ge.outputColorSpace=le.outputColorSpace,ge.batching=le.batching,ge.batchingColor=le.batchingColor,ge.instancing=le.instancing,ge.instancingColor=le.instancingColor,ge.instancingMorph=le.instancingMorph,ge.skinning=le.skinning,ge.morphTargets=le.morphTargets,ge.morphNormals=le.morphNormals,ge.morphColors=le.morphColors,ge.morphTargetsCount=le.morphTargetsCount,ge.numClippingPlanes=le.numClippingPlanes,ge.numIntersection=le.numClipIntersection,ge.vertexAlphas=le.vertexAlphas,ge.vertexTangents=le.vertexTangents,ge.toneMapping=le.toneMapping}function Sr(V,le,ge,_e,fe){le.isScene!==!0&&(le=ve),L.resetTextureUnits();const Ue=le.fog,Ve=_e.isMeshStandardMaterial?le.environment:null,$e=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Gi,Ye=(_e.isMeshStandardMaterial?j:I).get(_e.envMap||Ve),Qe=_e.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,et=!!ge.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),qe=!!ge.morphAttributes.position,xt=!!ge.morphAttributes.normal,Rt=!!ge.morphAttributes.color;let Ft=ss;_e.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ft=y.toneMapping);const En=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,mt=En!==void 0?En.length:0,Je=Q.get(_e),sn=m.state.lights;if(se===!0&&(ce===!0||V!==P)){const Un=V===P&&_e.id===R;Ae.setState(_e,V,Un)}let gt=!1;_e.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==sn.state.version||Je.outputColorSpace!==$e||fe.isBatchedMesh&&Je.batching===!1||!fe.isBatchedMesh&&Je.batching===!0||fe.isBatchedMesh&&Je.batchingColor===!0&&fe.colorTexture===null||fe.isBatchedMesh&&Je.batchingColor===!1&&fe.colorTexture!==null||fe.isInstancedMesh&&Je.instancing===!1||!fe.isInstancedMesh&&Je.instancing===!0||fe.isSkinnedMesh&&Je.skinning===!1||!fe.isSkinnedMesh&&Je.skinning===!0||fe.isInstancedMesh&&Je.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&Je.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&Je.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&Je.instancingMorph===!1&&fe.morphTexture!==null||Je.envMap!==Ye||_e.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ae.numPlanes||Je.numIntersection!==Ae.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==et||Je.morphTargets!==qe||Je.morphNormals!==xt||Je.morphColors!==Rt||Je.toneMapping!==Ft||Je.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,Je.__version=_e.version);let jn=Je.currentProgram;gt===!0&&(jn=ut(_e,le,fe));let Us=!1,Tn=!1,il=!1;const zt=jn.getUniforms(),Wi=Je.uniforms;if(Z.useProgram(jn.program)&&(Us=!0,Tn=!0,il=!0),_e.id!==R&&(R=_e.id,Tn=!0),Us||P!==V){Y.reverseDepthBuffer?(k.copy(V.projectionMatrix),Ov(k),Fv(k),zt.setValue(T,"projectionMatrix",k)):zt.setValue(T,"projectionMatrix",V.projectionMatrix),zt.setValue(T,"viewMatrix",V.matrixWorldInverse);const Un=zt.map.cameraPosition;Un!==void 0&&Un.setValue(T,re.setFromMatrixPosition(V.matrixWorld)),Y.logarithmicDepthBuffer&&zt.setValue(T,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&zt.setValue(T,"isOrthographic",V.isOrthographicCamera===!0),P!==V&&(P=V,Tn=!0,il=!0)}if(fe.isSkinnedMesh){zt.setOptional(T,fe,"bindMatrix"),zt.setOptional(T,fe,"bindMatrixInverse");const Un=fe.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),zt.setValue(T,"boneTexture",Un.boneTexture,L))}fe.isBatchedMesh&&(zt.setOptional(T,fe,"batchingTexture"),zt.setValue(T,"batchingTexture",fe._matricesTexture,L),zt.setOptional(T,fe,"batchingIdTexture"),zt.setValue(T,"batchingIdTexture",fe._indirectTexture,L),zt.setOptional(T,fe,"batchingColorTexture"),fe._colorsTexture!==null&&zt.setValue(T,"batchingColorTexture",fe._colorsTexture,L));const sl=ge.morphAttributes;if((sl.position!==void 0||sl.normal!==void 0||sl.color!==void 0)&&Xe.update(fe,ge,jn),(Tn||Je.receiveShadow!==fe.receiveShadow)&&(Je.receiveShadow=fe.receiveShadow,zt.setValue(T,"receiveShadow",fe.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(Wi.envMap.value=Ye,Wi.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&le.environment!==null&&(Wi.envMapIntensity.value=le.environmentIntensity),Tn&&(zt.setValue(T,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&bi(Wi,il),Ue&&_e.fog===!0&&Se.refreshFogUniforms(Wi,Ue),Se.refreshMaterialUniforms(Wi,_e,F,D,m.state.transmissionRenderTarget[V.id]),ha.upload(T,St(Je),Wi,L)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(ha.upload(T,St(Je),Wi,L),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&zt.setValue(T,"center",fe.center),zt.setValue(T,"modelViewMatrix",fe.modelViewMatrix),zt.setValue(T,"normalMatrix",fe.normalMatrix),zt.setValue(T,"modelMatrix",fe.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){const Un=_e.uniformsGroups;for(let rl=0,nm=Un.length;rl<nm;rl++){const qu=Un[rl];ne.update(qu,jn),ne.bind(qu,jn)}}return jn}function bi(V,le){V.ambientLightColor.needsUpdate=le,V.lightProbe.needsUpdate=le,V.directionalLights.needsUpdate=le,V.directionalLightShadows.needsUpdate=le,V.pointLights.needsUpdate=le,V.pointLightShadows.needsUpdate=le,V.spotLights.needsUpdate=le,V.spotLightShadows.needsUpdate=le,V.rectAreaLights.needsUpdate=le,V.hemisphereLights.needsUpdate=le}function nl(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(V,le,ge){Q.get(V.texture).__webglTexture=le,Q.get(V.depthTexture).__webglTexture=ge;const _e=Q.get(V);_e.__hasExternalTextures=!0,_e.__autoAllocateDepthBuffer=ge===void 0,_e.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_e.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(V,le){const ge=Q.get(V);ge.__webglFramebuffer=le,ge.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(V,le=0,ge=0){w=V,E=le,S=ge;let _e=!0,fe=null,Ue=!1,Ve=!1;if(V){const Ye=Q.get(V);if(Ye.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(T.FRAMEBUFFER,null),_e=!1;else if(Ye.__webglFramebuffer===void 0)L.setupRenderTarget(V);else if(Ye.__hasExternalTextures)L.rebindTextures(V,Q.get(V.texture).__webglTexture,Q.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){const qe=V.depthTexture;if(Ye.__boundDepthTexture!==qe){if(qe!==null&&Q.has(qe)&&(V.width!==qe.image.width||V.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(V)}}const Qe=V.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ve=!0);const et=Q.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(et[le])?fe=et[le][ge]:fe=et[le],Ue=!0):V.samples>0&&L.useMultisampledRTT(V)===!1?fe=Q.get(V).__webglMultisampledFramebuffer:Array.isArray(et)?fe=et[ge]:fe=et,b.copy(V.viewport),M.copy(V.scissor),A=V.scissorTest}else b.copy(ae).multiplyScalar(F).floor(),M.copy(oe).multiplyScalar(F).floor(),A=ee;if(Z.bindFramebuffer(T.FRAMEBUFFER,fe)&&_e&&Z.drawBuffers(V,fe),Z.viewport(b),Z.scissor(M),Z.setScissorTest(A),Ue){const Ye=Q.get(V.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye.__webglTexture,ge)}else if(Ve){const Ye=Q.get(V.texture),Qe=le||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ye.__webglTexture,ge||0,Qe)}R=-1},this.readRenderTargetPixels=function(V,le,ge,_e,fe,Ue,Ve){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Q.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ve!==void 0&&($e=$e[Ve]),$e){Z.bindFramebuffer(T.FRAMEBUFFER,$e);try{const Ye=V.texture,Qe=Ye.format,et=Ye.type;if(!Y.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=V.width-_e&&ge>=0&&ge<=V.height-fe&&T.readPixels(le,ge,_e,fe,Ie.convert(Qe),Ie.convert(et),Ue)}finally{const Ye=w!==null?Q.get(w).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(V,le,ge,_e,fe,Ue,Ve){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Q.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ve!==void 0&&($e=$e[Ve]),$e){const Ye=V.texture,Qe=Ye.format,et=Ye.type;if(!Y.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(le>=0&&le<=V.width-_e&&ge>=0&&ge<=V.height-fe){Z.bindFramebuffer(T.FRAMEBUFFER,$e);const qe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,qe),T.bufferData(T.PIXEL_PACK_BUFFER,Ue.byteLength,T.STREAM_READ),T.readPixels(le,ge,_e,fe,Ie.convert(Qe),Ie.convert(et),0);const xt=w!==null?Q.get(w).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,xt);const Rt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Uv(T,Rt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,qe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Ue),T.deleteBuffer(qe),T.deleteSync(Rt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(V,le=null,ge=0){V.isTexture!==!0&&(ua("WebGLRenderer: copyFramebufferToTexture function signature has changed."),le=arguments[0]||null,V=arguments[1]);const _e=Math.pow(2,-ge),fe=Math.floor(V.image.width*_e),Ue=Math.floor(V.image.height*_e),Ve=le!==null?le.x:0,$e=le!==null?le.y:0;L.setTexture2D(V,0),T.copyTexSubImage2D(T.TEXTURE_2D,ge,0,0,Ve,$e,fe,Ue),Z.unbindTexture()},this.copyTextureToTexture=function(V,le,ge=null,_e=null,fe=0){V.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture function signature has changed."),_e=arguments[0]||null,V=arguments[1],le=arguments[2],fe=arguments[3]||0,ge=null);let Ue,Ve,$e,Ye,Qe,et;ge!==null?(Ue=ge.max.x-ge.min.x,Ve=ge.max.y-ge.min.y,$e=ge.min.x,Ye=ge.min.y):(Ue=V.image.width,Ve=V.image.height,$e=0,Ye=0),_e!==null?(Qe=_e.x,et=_e.y):(Qe=0,et=0);const qe=Ie.convert(le.format),xt=Ie.convert(le.type);L.setTexture2D(le,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,le.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,le.unpackAlignment);const Rt=T.getParameter(T.UNPACK_ROW_LENGTH),Ft=T.getParameter(T.UNPACK_IMAGE_HEIGHT),En=T.getParameter(T.UNPACK_SKIP_PIXELS),mt=T.getParameter(T.UNPACK_SKIP_ROWS),Je=T.getParameter(T.UNPACK_SKIP_IMAGES),sn=V.isCompressedTexture?V.mipmaps[fe]:V.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,sn.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,sn.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,$e),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ye),V.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,fe,Qe,et,Ue,Ve,qe,xt,sn.data):V.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,fe,Qe,et,sn.width,sn.height,qe,sn.data):T.texSubImage2D(T.TEXTURE_2D,fe,Qe,et,Ue,Ve,qe,xt,sn),T.pixelStorei(T.UNPACK_ROW_LENGTH,Rt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ft),T.pixelStorei(T.UNPACK_SKIP_PIXELS,En),T.pixelStorei(T.UNPACK_SKIP_ROWS,mt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Je),fe===0&&le.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(V,le,ge=null,_e=null,fe=0){V.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ge=arguments[0]||null,_e=arguments[1]||null,V=arguments[2],le=arguments[3],fe=arguments[4]||0);let Ue,Ve,$e,Ye,Qe,et,qe,xt,Rt;const Ft=V.isCompressedTexture?V.mipmaps[fe]:V.image;ge!==null?(Ue=ge.max.x-ge.min.x,Ve=ge.max.y-ge.min.y,$e=ge.max.z-ge.min.z,Ye=ge.min.x,Qe=ge.min.y,et=ge.min.z):(Ue=Ft.width,Ve=Ft.height,$e=Ft.depth,Ye=0,Qe=0,et=0),_e!==null?(qe=_e.x,xt=_e.y,Rt=_e.z):(qe=0,xt=0,Rt=0);const En=Ie.convert(le.format),mt=Ie.convert(le.type);let Je;if(le.isData3DTexture)L.setTexture3D(le,0),Je=T.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)L.setTexture2DArray(le,0),Je=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,le.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,le.unpackAlignment);const sn=T.getParameter(T.UNPACK_ROW_LENGTH),gt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),jn=T.getParameter(T.UNPACK_SKIP_PIXELS),Us=T.getParameter(T.UNPACK_SKIP_ROWS),Tn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ft.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ft.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ye),T.pixelStorei(T.UNPACK_SKIP_ROWS,Qe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,et),V.isDataTexture||V.isData3DTexture?T.texSubImage3D(Je,fe,qe,xt,Rt,Ue,Ve,$e,En,mt,Ft.data):le.isCompressedArrayTexture?T.compressedTexSubImage3D(Je,fe,qe,xt,Rt,Ue,Ve,$e,En,Ft.data):T.texSubImage3D(Je,fe,qe,xt,Rt,Ue,Ve,$e,En,mt,Ft),T.pixelStorei(T.UNPACK_ROW_LENGTH,sn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,gt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,jn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Us),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Tn),fe===0&&le.generateMipmaps&&T.generateMipmap(Je),Z.unbindTexture()},this.initRenderTarget=function(V){Q.get(V).__webglFramebuffer===void 0&&L.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?L.setTextureCube(V,0):V.isData3DTexture?L.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?L.setTexture2DArray(V,0):L.setTexture2D(V,0),Z.unbindTexture()},this.resetState=function(){E=0,S=0,w=null,Z.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Bu?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===Xa?"display-p3":"srgb"}}class su extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ka extends an{constructor(e=null,t=1,i=1,s,r,u,a,o,c=nn,d=nn,l,f){super(null,u,a,o,c,d,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Af extends Gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new ht,Cf=new ht,$o=[],Pf=new Is,Kb=new ht,Nr=new ct,Ur=new _r;class Da extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Af(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Kb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Pf.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Pf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Ur.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,u=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[u+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Cf.multiplyMatrices(i,Js),Nr.matrixWorld=Cf,Nr.raycast(e,$o);for(let u=0,a=$o.length;u<a;u++){const o=$o[u];o.instanceId=r,o.object=this,t.push(o)}$o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Af(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Iu,Ln));const r=this.morphTexture.source.data.data;let u=0;for(let c=0;c<i.length;c++)u+=i[c];const a=this.geometry.morphTargetsRelative?1:1-u,o=s*e;r[o]=a,r.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qb extends Ls{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rf=new ht,ru=new Ip,Yo=new _r,Ko=new q;class jp extends Ot{constructor(e=new Vt,t=new qb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,u=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;Rf.copy(s).invert(),ru.copy(e.ray).applyMatrix4(Rf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=i.index,l=i.attributes.position;if(c!==null){const f=Math.max(0,u.start),h=Math.min(c.count,u.start+u.count);for(let p=f,v=h;p<v;p++){const m=c.getX(p);Ko.fromBufferAttribute(l,m),Df(Ko,m,o,s,e,t,this)}}else{const f=Math.max(0,u.start),h=Math.min(l.count,u.start+u.count);for(let p=f,v=h;p<v;p++)Ko.fromBufferAttribute(l,p),Df(Ko,p,o,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,u=s.length;r<u;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Df(n,e,t,i,s,r,u){const a=ru.distanceSqToPoint(n);if(a<t){const o=new q;ru.closestPointToPoint(n,o),o.applyMatrix4(i);const c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Wu extends an{constructor(e,t,i,s,r,u,a,o,c){super(e,t,i,s,r,u,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let u=1;u<=e;u++)i=this.getPoint(u/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let u;t?u=t:u=e*i[r-1];let a=0,o=r-1,c;for(;a<=o;)if(s=Math.floor(a+(o-a)/2),c=i[s]-u,c<0)a=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===u)return s/(r-1);const d=i[s],f=i[s+1]-d,h=(u-d)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const u=this.getPoint(s),a=this.getPoint(r),o=t||(u.isVector2?new ke:new q);return o.copy(a).sub(u).normalize(),o}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new q,s=[],r=[],u=[],a=new q,o=new ht;for(let h=0;h<=e;h++){const p=h/e;s[h]=this.getTangentAt(p,new q)}r[0]=new q,u[0]=new q;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),l<=c&&(c=l,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),u[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),u[h]=u[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(jt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(o.makeRotationAxis(a,p))}u[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(jt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],h*p)),u[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ju extends _i{constructor(e=0,t=0,i=1,s=1,r=0,u=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=u,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ke){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const u=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(u?r=0:r=s),this.aClockwise===!0&&!u&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=o-this.aX,h=c-this.aY;o=f*d-h*l+this.aX,c=f*l+h*d+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jb extends ju{constructor(e,t,i,s,r,u){super(e,t,i,i,s,r,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Xu(){let n=0,e=0,t=0,i=0;function s(r,u,a,o){n=r,e=a,t=-3*r+3*u-2*a-o,i=2*r-2*u+a+o}return{initCatmullRom:function(r,u,a,o,c){s(u,a,c*(a-r),c*(o-u))},initNonuniformCatmullRom:function(r,u,a,o,c,d,l){let f=(u-r)/c-(a-r)/(c+d)+(a-u)/d,h=(a-u)/d-(o-u)/(d+l)+(o-a)/l;f*=d,h*=d,s(u,a,f,h)},calc:function(r){const u=r*r,a=u*r;return n+e*r+t*u+i*a}}}const qo=new q,Kl=new Xu,ql=new Xu,Jl=new Xu;class po extends _i{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new q){const i=t,s=this.points,r=s.length,u=(r-(this.closed?0:1))*e;let a=Math.floor(u),o=u-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);const l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(l),h),v=Math.pow(l.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(d),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Kl.initNonuniformCatmullRom(c.x,l.x,f.x,d.x,p,v,m),ql.initNonuniformCatmullRom(c.y,l.y,f.y,d.y,p,v,m),Jl.initNonuniformCatmullRom(c.z,l.z,f.z,d.z,p,v,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,l.x,f.x,d.x,this.tension),ql.initCatmullRom(c.y,l.y,f.y,d.y,this.tension),Jl.initCatmullRom(c.z,l.z,f.z,d.z,this.tension));return i.set(Kl.calc(o),ql.calc(o),Jl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function If(n,e,t,i,s){const r=(i-e)*.5,u=(s-t)*.5,a=n*n,o=n*a;return(2*t-2*i+r+u)*o+(-3*t+3*i-2*r-u)*a+r*n+t}function Zb(n,e){const t=1-n;return t*t*e}function Qb(n,e){return 2*(1-n)*n*e}function eM(n,e){return n*n*e}function to(n,e,t,i){return Zb(n,e)+Qb(n,t)+eM(n,i)}function tM(n,e){const t=1-n;return t*t*t*e}function nM(n,e){const t=1-n;return 3*t*t*n*e}function iM(n,e){return 3*(1-n)*n*n*e}function sM(n,e){return n*n*n*e}function no(n,e,t,i,s){return tM(n,e)+nM(n,t)+iM(n,i)+sM(n,s)}class Xp extends _i{constructor(e=new ke,t=new ke,i=new ke,s=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ke){const i=t,s=this.v0,r=this.v1,u=this.v2,a=this.v3;return i.set(no(e,s.x,r.x,u.x,a.x),no(e,s.y,r.y,u.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rM extends _i{constructor(e=new q,t=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new q){const i=t,s=this.v0,r=this.v1,u=this.v2,a=this.v3;return i.set(no(e,s.x,r.x,u.x,a.x),no(e,s.y,r.y,u.y,a.y),no(e,s.z,r.z,u.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $p extends _i{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oM extends _i{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yp extends _i{constructor(e=new ke,t=new ke,i=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ke){const i=t,s=this.v0,r=this.v1,u=this.v2;return i.set(to(e,s.x,r.x,u.x),to(e,s.y,r.y,u.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kp extends _i{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){const i=t,s=this.v0,r=this.v1,u=this.v2;return i.set(to(e,s.x,r.x,u.x),to(e,s.y,r.y,u.y),to(e,s.z,r.z,u.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qp extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){const i=t,s=this.points,r=(s.length-1)*e,u=Math.floor(r),a=r-u,o=s[u===0?u:u-1],c=s[u],d=s[u>s.length-2?s.length-1:u+1],l=s[u>s.length-3?s.length-1:u+2];return i.set(If(a,o.x,c.x,d.x,l.x),If(a,o.y,c.y,d.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ke().fromArray(s))}return this}}var ou=Object.freeze({__proto__:null,ArcCurve:Jb,CatmullRomCurve3:po,CubicBezierCurve:Xp,CubicBezierCurve3:rM,EllipseCurve:ju,LineCurve:$p,LineCurve3:oM,QuadraticBezierCurve:Yp,QuadraticBezierCurve3:Kp,SplineCurve:qp});class aM extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ou[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const u=s[r]-i,a=this.curves[r],o=a.getLength(),c=o===0?0:1-u/o;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const u=r[s],a=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,o=u.getPoints(a);for(let c=0;c<o.length;c++){const d=o[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new ou[s.type]().fromJSON(s))}return this}}class lM extends aM{constructor(e){super(),this.type="Path",this.currentPoint=new ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new $p(this.currentPoint.clone(),new ke(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Yp(this.currentPoint.clone(),new ke(e,t),new ke(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,u){const a=new Xp(this.currentPoint.clone(),new ke(e,t),new ke(i,s),new ke(r,u));return this.curves.push(a),this.currentPoint.set(r,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new qp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,u){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,i,s,r,u),this}absarc(e,t,i,s,r,u){return this.absellipse(e,t,i,i,s,r,u),this}ellipse(e,t,i,s,r,u,a,o){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,u,a,o),this}absellipse(e,t,i,s,r,u,a,o){const c=new ju(e,t,i,s,r,u,a,o);if(this.curves.length>0){const l=c.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $u extends Vt{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=jt(s,0,Math.PI*2);const r=[],u=[],a=[],o=[],c=[],d=1/t,l=new q,f=new ke,h=new q,p=new q,v=new q;let m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),o.push(h.x,h.y,h.z);break;case e.length-1:o.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),o.push(h.x,h.y,h.z),v.copy(p)}for(let _=0;_<=t;_++){const y=i+_*d*s,x=Math.sin(y),E=Math.cos(y);for(let S=0;S<=e.length-1;S++){l.x=e[S].x*x,l.y=e[S].y,l.z=e[S].x*E,u.push(l.x,l.y,l.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);const w=o[3*S+0]*x,R=o[3*S+1],P=o[3*S+0]*E;c.push(w,R,P)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const x=y+_*e.length,E=x,S=x+e.length,w=x+e.length+1,R=x+1;r.push(E,S,R),r.push(w,R,S)}this.setIndex(r),this.setAttribute("position",new at(u,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $u(e.points,e.segments,e.phiStart,e.phiLength)}}class qa extends $u{constructor(e=1,t=1,i=4,s=8){const r=new lM;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new qa(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ia extends Vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],u=[],a=[],o=[],c=new q,d=new ke;u.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const h=i+l/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),u.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(u[f]/e+1)/2,d.y=(u[f+1]/e+1)/2,o.push(d.x,d.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class on extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,u=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:u,thetaStart:a,thetaLength:o};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],l=[],f=[],h=[];let p=0;const v=[],m=i/2;let g=0;_(),u===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(h,2));function _(){const x=new q,E=new q;let S=0;const w=(t-e)/i;for(let R=0;R<=r;R++){const P=[],b=R/r,M=b*(t-e)+e;for(let A=0;A<=s;A++){const O=A/s,U=O*o+a,C=Math.sin(U),D=Math.cos(U);E.x=M*C,E.y=-b*i+m,E.z=M*D,l.push(E.x,E.y,E.z),x.set(C,w,D).normalize(),f.push(x.x,x.y,x.z),h.push(O,1-b),P.push(p++)}v.push(P)}for(let R=0;R<s;R++)for(let P=0;P<r;P++){const b=v[P][R],M=v[P+1][R],A=v[P+1][R+1],O=v[P][R+1];e>0&&(d.push(b,M,O),S+=3),t>0&&(d.push(M,A,O),S+=3)}c.addGroup(g,S,0),g+=S}function y(x){const E=p,S=new ke,w=new q;let R=0;const P=x===!0?e:t,b=x===!0?1:-1;for(let A=1;A<=s;A++)l.push(0,m*b,0),f.push(0,b,0),h.push(.5,.5),p++;const M=p;for(let A=0;A<=s;A++){const U=A/s*o+a,C=Math.cos(U),D=Math.sin(U);w.x=P*D,w.y=m*b,w.z=P*C,l.push(w.x,w.y,w.z),f.push(0,b,0),S.x=C*.5+.5,S.y=D*.5*b+.5,h.push(S.x,S.y),p++}for(let A=0;A<s;A++){const O=E+A,U=M+A;x===!0?d.push(U,U+1,O):d.push(U+1,U,O),R+=3}c.addGroup(g,R,x===!0?1:2),g+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ja extends Vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],u=[];a(s),c(i),d(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(u,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new q,x=new q,E=new q;for(let S=0;S<t.length;S+=3)h(t[S+0],y),h(t[S+1],x),h(t[S+2],E),o(y,x,E,_)}function o(_,y,x,E){const S=E+1,w=[];for(let R=0;R<=S;R++){w[R]=[];const P=_.clone().lerp(x,R/S),b=y.clone().lerp(x,R/S),M=S-R;for(let A=0;A<=M;A++)A===0&&R===S?w[R][A]=P:w[R][A]=P.clone().lerp(b,A/M)}for(let R=0;R<S;R++)for(let P=0;P<2*(S-R)-1;P++){const b=Math.floor(P/2);P%2===0?(f(w[R][b+1]),f(w[R+1][b]),f(w[R][b])):(f(w[R][b+1]),f(w[R+1][b+1]),f(w[R+1][b]))}}function c(_){const y=new q;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function d(){const _=new q;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;u.push(x,1-E)}p(),l()}function l(){for(let _=0;_<u.length;_+=6){const y=u[_+0],x=u[_+2],E=u[_+4],S=Math.max(y,x,E),w=Math.min(y,x,E);S>.9&&w<.1&&(y<.2&&(u[_+0]+=1),x<.2&&(u[_+2]+=1),E<.2&&(u[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function h(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){const _=new q,y=new q,x=new q,E=new q,S=new ke,w=new ke,R=new ke;for(let P=0,b=0;P<r.length;P+=9,b+=6){_.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),S.set(u[b+0],u[b+1]),w.set(u[b+2],u[b+3]),R.set(u[b+4],u[b+5]),E.copy(_).add(y).add(x).divideScalar(3);const M=m(E);v(S,b+0,_,M),v(w,b+2,y,M),v(R,b+4,x,M)}}function v(_,y,x,E){E<0&&_.x===1&&(u[y]=_.x-1),x.x===0&&x.z===0&&(u[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.vertices,e.indices,e.radius,e.details)}}class br extends Ja{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,u,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new br(e.radius,e.detail)}}class Za extends Ja{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Za(e.radius,e.detail)}}class Yu extends Vt{constructor(e=.5,t=1,i=32,s=1,r=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:u},i=Math.max(3,i),s=Math.max(1,s);const a=[],o=[],c=[],d=[];let l=e;const f=(t-e)/s,h=new q,p=new ke;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const g=r+m/i*u;h.x=l*Math.cos(g),h.y=l*Math.sin(g),o.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,d.push(p.x,p.y)}l+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let g=0;g<i;g++){const _=g+m,y=_,x=_+i+1,E=_+i+2,S=_+1;a.push(y,x,S),a.push(x,E,S)}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ki extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,u=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:u,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const o=Math.min(u+a,Math.PI);let c=0;const d=[],l=new q,f=new q,h=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){const _=[],y=g/i;let x=0;g===0&&u===0?x=.5/t:g===i&&o===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const S=E/t;l.x=-e*Math.cos(s+S*r)*Math.sin(u+y*a),l.y=e*Math.cos(u+y*a),l.z=e*Math.sin(s+S*r)*Math.sin(u+y*a),p.push(l.x,l.y,l.z),f.copy(l).normalize(),v.push(f.x,f.y,f.z),m.push(S+x,1-y),_.push(c++)}d.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){const y=d[g][_+1],x=d[g][_],E=d[g+1][_],S=d[g+1][_+1];(g!==0||u>0)&&h.push(y,x,S),(g!==i-1||o<Math.PI)&&h.push(x,E,S)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mr extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const u=[],a=[],o=[],c=[],d=new q,l=new q,f=new q;for(let h=0;h<=i;h++)for(let p=0;p<=s;p++){const v=p/s*r,m=h/i*Math.PI*2;l.x=(e+t*Math.cos(m))*Math.cos(v),l.y=(e+t*Math.cos(m))*Math.sin(v),l.z=t*Math.sin(m),a.push(l.x,l.y,l.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(l,d).normalize(),o.push(f.x,f.y,f.z),c.push(p/s),c.push(h/i)}for(let h=1;h<=i;h++)for(let p=1;p<=s;p++){const v=(s+1)*h+p-1,m=(s+1)*(h-1)+p-1,g=(s+1)*(h-1)+p,_=(s+1)*h+p;u.push(v,m,_),u.push(m,g,_)}this.setIndex(u),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class gr extends Vt{constructor(e=new Kp(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const u=e.computeFrenetFrames(t,r);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const a=new q,o=new q,c=new ke;let d=new q;const l=[],f=[],h=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(h,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),g()}function m(y){d=e.getPointAt(y/t,d);const x=u.normals[y],E=u.binormals[y];for(let S=0;S<=s;S++){const w=S/s*Math.PI*2,R=Math.sin(w),P=-Math.cos(w);o.x=P*x.x+R*E.x,o.y=P*x.y+R*E.y,o.z=P*x.z+R*E.z,o.normalize(),f.push(o.x,o.y,o.z),a.x=d.x+i*o.x,a.y=d.y+i*o.y,a.z=d.z+i*o.z,l.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){const E=(s+1)*(y-1)+(x-1),S=(s+1)*y+(x-1),w=(s+1)*y+x,R=(s+1)*(y-1)+x;p.push(E,S,R),p.push(S,w,R)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new gr(new ou[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class cM extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xt extends Ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class As extends Xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class uM extends Ls{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}const La={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class hM{constructor(e,t,i){const s=this;let r=!1,u=0,a=0,o;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,u,a),r=!0},this.itemEnd=function(d){u++,s.onProgress!==void 0&&s.onProgress(d,u,a),u===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return o?o(d):d},this.setURLModifier=function(d){return o=d,this},this.addHandler=function(d,l){return c.push(d,l),this},this.removeHandler=function(d){const l=c.indexOf(d);return l!==-1&&c.splice(l,2),this},this.getHandler=function(d){for(let l=0,f=c.length;l<f;l+=2){const h=c[l],p=c[l+1];if(h.global&&(h.lastIndex=0),h.test(d))return p}return null}}}const fM=new hM;class _o{constructor(e){this.manager=e!==void 0?e:fM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}_o.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ci={};class dM extends Error{constructor(e,t){super(e),this.response=t}}class pM extends _o{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=La.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:i,onError:s});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:i,onError:s});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(u).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Ci[e],l=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=f?parseInt(f):0,p=h!==0;let v=0;const m=new ReadableStream({start(g){_();function _(){l.read().then(({done:y,value:x})=>{if(y)g.close();else{v+=x.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:h});for(let S=0,w=d.length;S<w;S++){const R=d[S];R.onProgress&&R.onProgress(E)}g.enqueue(x),_()}},y=>{g.error(y)})}}});return new Response(m)}else throw new dM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a===void 0)return c.text();{const l=/charset="?([^;"\s]*)"?/i.exec(a),f=l&&l[1]?l[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(p=>h.decode(p))}}}).then(c=>{La.add(e,c);const d=Ci[e];delete Ci[e];for(let l=0,f=d.length;l<f;l++){const h=d[l];h.onLoad&&h.onLoad(c)}}).catch(c=>{const d=Ci[e];if(d===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let l=0,f=d.length;l<f;l++){const h=d[l];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class mM extends _o{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,u=La.get(e);if(u!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(u),r.manager.itemEnd(e)},0),u;const a=fo("img");function o(){d(),La.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(l){d(),s&&s(l),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class gM extends _o{constructor(e){super(e)}load(e,t,i,s){const r=this,u=new Ka,a=new pM(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(o){let c;try{c=r.parse(o)}catch(d){if(s!==void 0)s(d);else{console.error(d);return}}c.image!==void 0?u.image=c.image:c.data!==void 0&&(u.image.width=c.width,u.image.height=c.height,u.image.data=c.data),u.wrapS=c.wrapS!==void 0?c.wrapS:Bi,u.wrapT=c.wrapT!==void 0?c.wrapT:Bi,u.magFilter=c.magFilter!==void 0?c.magFilter:tn,u.minFilter=c.minFilter!==void 0?c.minFilter:tn,u.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(u.colorSpace=c.colorSpace),c.flipY!==void 0&&(u.flipY=c.flipY),c.format!==void 0&&(u.format=c.format),c.type!==void 0&&(u.type=c.type),c.mipmaps!==void 0&&(u.mipmaps=c.mipmaps,u.minFilter=es),c.mipmapCount===1&&(u.minFilter=tn),c.generateMipmaps!==void 0&&(u.generateMipmaps=c.generateMipmaps),u.needsUpdate=!0,t&&t(u,c)},i,s),u}}class vM extends _o{constructor(e){super(e)}load(e,t,i,s){const r=new an,u=new mM(this.manager);return u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Qa extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yM extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Zl=new ht,Lf=new q,Nf=new q;class Ku{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ku,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _M extends Ku{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class xM extends Qa{constructor(e,t,i=0,s=Math.PI/3,r=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=i,this.angle=s,this.penumbra=r,this.decay=u,this.map=null,this.shadow=new _M}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Uf=new ht,Or=new q,Ql=new q;class bM extends Ku{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Or.setFromMatrixPosition(e.matrixWorld),i.position.copy(Or),Ql.copy(i.position),Ql.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ql),i.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),Uf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf)}}class MM extends Qa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class SM extends Ku{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wM extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new SM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class EM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Of(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Of();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Of(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Au);const fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ns{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const TM=new $a(-1,1,1,-1,0,1);class AM extends Vt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const CM=new AM;class el{constructor(e){this._mesh=new ct(CM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,TM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Jp extends Ns{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ui.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new el(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ff extends Ns{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let u,a;this.inverse?(u=0,a=1):(u=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,u,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class PM extends Ns{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class RM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ke);this._width=i.width,this._height=i.height,t=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jp(fa),this.copyPass.material.blending=Qt,this.clock=new EM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const u=this.passes[s];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),u.needsSwap){if(i){const a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ff!==void 0&&(u instanceof Ff?i=!0:u instanceof PM&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class DM extends Ns{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ze}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=s}}const IM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class LM extends Ns{constructor(){super();const e=IM;this.uniforms=ui.clone(e.uniforms),this.material=new cM({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new el(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Jo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ke},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ht},cameraProjectionMatrixInverse:{value:new ht},cameraWorldMatrix:{value:new ht},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new q(-1,-1,-1)},sceneBoxMax:{value:new q(1,1,1)}},vertexShader:`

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
		}`},Zo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ec={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function NM(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=UM(e),i=t.length,s=new Uint8Array(i*4);for(let u=0;u<i;++u){const a=t[u],o=2*Math.PI*a/i,c=new q(Math.cos(o),Math.sin(o),0).normalize();s[u*4]=(c.x*.5+.5)*255,s[u*4+1]=(c.y*.5+.5)*255,s[u*4+2]=127,s[u*4+3]=255}const r=new Ka(s,e,e);return r.wrapS=ls,r.wrapT=ls,r.needsUpdate=!0,r}function UM(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let u=1;u<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=u++;r++,s--}return i}const Qo={defines:{SAMPLES:16,SAMPLE_VECTORS:Zp(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ke},cameraProjectionMatrixInverse:{value:new ht},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Zp(n,e,t){const i=OM(n,e,t);let s="vec3[SAMPLES](";for(let r=0;r<n;r++){const u=i[r];s+=`vec3(${u.x}, ${u.y}, ${u.z})${r<n-1?",":")"}`}return s}function OM(n,e,t){const i=[];for(let s=0;s<n;s++){const r=2*Math.PI*e*s/n,u=Math.pow(s/(n-1),t);i.push(new q(Math.cos(r),Math.sin(r),u))}return i}class FM{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,i){return e[0]*t+e[1]*i}dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}noise(e,t){let i,s,r;const u=.5*(Math.sqrt(3)-1),a=(e+t)*u,o=Math.floor(e+a),c=Math.floor(t+a),d=(3-Math.sqrt(3))/6,l=(o+c)*d,f=o-l,h=c-l,p=e-f,v=t-h;let m,g;p>v?(m=1,g=0):(m=0,g=1);const _=p-m+d,y=v-g+d,x=p-1+2*d,E=v-1+2*d,S=o&255,w=c&255,R=this.perm[S+this.perm[w]]%12,P=this.perm[S+m+this.perm[w+g]]%12,b=this.perm[S+1+this.perm[w+1]]%12;let M=.5-p*p-v*v;M<0?i=0:(M*=M,i=M*M*this.dot(this.grad3[R],p,v));let A=.5-_*_-y*y;A<0?s=0:(A*=A,s=A*A*this.dot(this.grad3[P],_,y));let O=.5-x*x-E*E;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[b],x,E)),70*(i+s+r)}noise3d(e,t,i){let s,r,u,a;const c=(e+t+i)*.3333333333333333,d=Math.floor(e+c),l=Math.floor(t+c),f=Math.floor(i+c),h=1/6,p=(d+l+f)*h,v=d-p,m=l-p,g=f-p,_=e-v,y=t-m,x=i-g;let E,S,w,R,P,b;_>=y?y>=x?(E=1,S=0,w=0,R=1,P=1,b=0):_>=x?(E=1,S=0,w=0,R=1,P=0,b=1):(E=0,S=0,w=1,R=1,P=0,b=1):y<x?(E=0,S=0,w=1,R=0,P=1,b=1):_<x?(E=0,S=1,w=0,R=0,P=1,b=1):(E=0,S=1,w=0,R=1,P=1,b=0);const M=_-E+h,A=y-S+h,O=x-w+h,U=_-R+2*h,C=y-P+2*h,D=x-b+2*h,F=_-1+3*h,z=y-1+3*h,G=x-1+3*h,ae=d&255,oe=l&255,ee=f&255,ue=this.perm[ae+this.perm[oe+this.perm[ee]]]%12,se=this.perm[ae+E+this.perm[oe+S+this.perm[ee+w]]]%12,ce=this.perm[ae+R+this.perm[oe+P+this.perm[ee+b]]]%12,k=this.perm[ae+1+this.perm[oe+1+this.perm[ee+1]]]%12;let X=.6-_*_-y*y-x*x;X<0?s=0:(X*=X,s=X*X*this.dot3(this.grad3[ue],_,y,x));let re=.6-M*M-A*A-O*O;re<0?r=0:(re*=re,r=re*re*this.dot3(this.grad3[se],M,A,O));let he=.6-U*U-C*C-D*D;he<0?u=0:(he*=he,u=he*he*this.dot3(this.grad3[ce],U,C,D));let ve=.6-F*F-z*z-G*G;return ve<0?a=0:(ve*=ve,a=ve*ve*this.dot3(this.grad3[k],F,z,G)),32*(s+r+u+a)}noise4d(e,t,i,s){const r=this.grad4,u=this.simplex,a=this.perm,o=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let d,l,f,h,p;const v=(e+t+i+s)*o,m=Math.floor(e+v),g=Math.floor(t+v),_=Math.floor(i+v),y=Math.floor(s+v),x=(m+g+_+y)*c,E=m-x,S=g-x,w=_-x,R=y-x,P=e-E,b=t-S,M=i-w,A=s-R,O=P>b?32:0,U=P>M?16:0,C=b>M?8:0,D=P>A?4:0,F=b>A?2:0,z=M>A?1:0,G=O+U+C+D+F+z,ae=u[G][0]>=3?1:0,oe=u[G][1]>=3?1:0,ee=u[G][2]>=3?1:0,ue=u[G][3]>=3?1:0,se=u[G][0]>=2?1:0,ce=u[G][1]>=2?1:0,k=u[G][2]>=2?1:0,X=u[G][3]>=2?1:0,re=u[G][0]>=1?1:0,he=u[G][1]>=1?1:0,ve=u[G][2]>=1?1:0,B=u[G][3]>=1?1:0,N=P-ae+c,T=b-oe+c,K=M-ee+c,$=A-ue+c,Y=P-se+2*c,Z=b-ce+2*c,te=M-k+2*c,Q=A-X+2*c,L=P-re+3*c,I=b-he+3*c,j=M-ve+3*c,ie=A-B+3*c,de=P-1+4*c,pe=b-1+4*c,Re=M-1+4*c,Se=A-1+4*c,Te=m&255,je=g&255,Ae=_&255,Ce=y&255,Ge=a[Te+a[je+a[Ae+a[Ce]]]]%32,Xe=a[Te+ae+a[je+oe+a[Ae+ee+a[Ce+ue]]]]%32,De=a[Te+se+a[je+ce+a[Ae+k+a[Ce+X]]]]%32,ye=a[Te+re+a[je+he+a[Ae+ve+a[Ce+B]]]]%32,Ie=a[Te+1+a[je+1+a[Ae+1+a[Ce+1]]]]%32;let Ne=.6-P*P-b*b-M*M-A*A;Ne<0?d=0:(Ne*=Ne,d=Ne*Ne*this.dot4(r[Ge],P,b,M,A));let ne=.6-N*N-T*T-K*K-$*$;ne<0?l=0:(ne*=ne,l=ne*ne*this.dot4(r[Xe],N,T,K,$));let Oe=.6-Y*Y-Z*Z-te*te-Q*Q;Oe<0?f=0:(Oe*=Oe,f=Oe*Oe*this.dot4(r[De],Y,Z,te,Q));let xe=.6-L*L-I*I-j*j-ie*ie;xe<0?h=0:(xe*=xe,h=xe*xe*this.dot4(r[ye],L,I,j,ie));let we=.6-de*de-pe*pe-Re*Re-Se*Se;return we<0?p=0:(we*=we,p=we*we*this.dot4(r[Ie],de,pe,Re,Se)),27*(d+l+f+h+p)}}class si extends Ns{constructor(e,t,i,s,r,u,a){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=NM(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Nn(this.width,this.height,{type:bn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new $t({defines:Object.assign({},Jo.defines),uniforms:ui.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,blending:Qt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new uM,this.normalMaterial.blending=Qt,this.pdMaterial=new $t({defines:Object.assign({},Qo.defines),uniforms:ui.clone(Qo.uniforms),vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new $t({defines:Object.assign({},Zo.defines),uniforms:ui.clone(Zo.uniforms),vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,blending:Qt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new $t({uniforms:ui.clone(fa.uniforms),vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:xc,blendDst:Hr,blendEquation:Zn,blendSrcAlpha:_c,blendDstAlpha:Hr,blendEquationAlpha:Zn}),this.blendMaterial=new $t({uniforms:ui.clone(ec.uniforms),vertexShader:ec.vertexShader,fragmentShader:ec.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:hp,blendSrc:xc,blendDst:Hr,blendEquation:Zn,blendSrcAlpha:_c,blendDstAlpha:Hr,blendEquationAlpha:Zn}),this.fsQuad=new el(null),this.originalClearColor=new Ze,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),u!==void 0&&this.updateGtaoMaterial(u),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Hu,this.depthTexture.format=Rs,this.depthTexture.type=Ps,this.normalRenderTarget=new Nn(this.width,this.height,{minFilter:nn,magFilter:nn,type:bn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Zp(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case si.OUTPUT.Off:break;case si.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case si.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case si.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case si.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case si.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case si.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Qt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,i,s,r){e.getClearColor(this.originalClearColor);const u=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(u)}renderOverride(e,t,i,s,r){e.getClearColor(this.originalClearColor);const u=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(u)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){t.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){const s=t.get(i);i.visible=s}),t.clear()}generateNoise(e=64){const t=new FM,i=e*e*4,s=new Uint8Array(i);for(let u=0;u<e;u++)for(let a=0;a<e;a++){const o=u,c=a;s[(u*e+a)*4]=(t.noise(o,c)*.5+.5)*255,s[(u*e+a)*4+1]=(t.noise(o+e,c)*.5+.5)*255,s[(u*e+a)*4+2]=(t.noise(o,c+e)*.5+.5)*255,s[(u*e+a)*4+3]=(t.noise(o+e,c+e)*.5+.5)*255}const r=new Ka(s,e,e,Vn,vi);return r.wrapS=ls,r.wrapT=ls,r.needsUpdate=!0,r}}si.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const BM={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class zM extends Ns{constructor(e,t,i){super(),this.scene=e,this.camera=t;const s=i.focus!==void 0?i.focus:1,r=i.aperture!==void 0?i.aperture:.025,u=i.maxblur!==void 0?i.maxblur:1;this.renderTargetDepth=new Nn(1,1,{minFilter:nn,magFilter:nn,type:bn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Gu,this.materialDepth.depthPacking=Ou,this.materialDepth.blending=Qt;const a=BM,o=ui.clone(a.uniforms);o.tDepth.value=this.renderTargetDepth.texture,o.focus.value=s,o.aspect.value=t.aspect,o.aperture.value=r,o.maxblur.value=u,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new $t({defines:Object.assign({},a.defines),uniforms:o,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=o,this.fsQuad=new el(this.materialBokeh),this._oldClearColor=new Ze}render(e,t,i){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const s=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}class kM extends su{constructor(){super();const e=new kt;e.deleteAttribute("uv");const t=new Xt({side:Mn}),i=new Xt,s=new MM(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const u=new ct(e,i);u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),this.add(u);const a=new ct(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const o=new ct(e,i);o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),this.add(o);const c=new ct(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const d=new ct(e,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const l=new ct(e,i);l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),this.add(l);const f=new ct(e,Zs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const h=new ct(e,Zs(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const p=new ct(e,Zs(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const v=new ct(e,Zs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new ct(e,Zs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new ct(e,Zs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Zs(n){const e=new cs;return e.color.setScalar(n),e}function Mr(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function Nt(n,e,t=0,i=1,s=1,r="generic"){const a=Array.from({length:3},()=>Object.assign(document.createElement("canvas"),{width:256,height:256})),o=a.map(w=>w.getContext("2d")),[c,d,l]=o.map(w=>w.createImageData(256,256)),f=new Float32Array(256*256),h=Mr(n),p=[n>>16,n>>8&255,n&255],v=Array.from({length:1024},()=>[h(),h(),h()]),m=(w,R)=>{const P=w/8,b=R/8,M=Math.floor(P),A=Math.floor(b);let O=0;for(let U=-1;U<=1;U++)for(let C=-1;C<=1;C++){const[D,F,z]=v[(M+U+32)%32*32+(A+C+32)%32],G=Math.hypot(P-M-U-D,b-A-C-F);O=Math.max(O,1-G/(.14+z*.37))}return O};for(let w=0;w<256;w++)for(let R=0;R<256;R++){const P=h()-.5,b=Math.sin(R/9+Math.sin(w/(12*s))*1.4)*4+Math.sin(R/2.8+w/(23*s))*2,M=Math.sin(R*.076+Math.sin(w*.093)*2.4)*Math.sin(w*.068)+Math.sin(R*.039-w*.056)*.42;let A=(P*33+b)*i,O=128+P*28*i+b*i,U=e*245+P*20;if(r==="crumb"||r==="crust"){const D=m(R,w);A=M*(r==="crust"?24:8)-D*(r==="crust"?49:64)+P*7,O=144-D*112+M*7,U+=D*36}else if(r==="frank"){const D=Math.max(0,(Math.sin(w*.22+Math.sin(R*.21)*.42)-.72)*3.2)*Math.max(0,M+.64);A=M*25-D*46+P*5,O=132+M*7+P*7-D*5,U+=D*65+M*25}else if(r==="steel"||r==="iron"){const D=Math.sin(R*2.7+Math.sin(w*.02)*1.1)*.21+Math.sin(R*.51)*.13;A=M*5+D*12,O=128+D*13+P*5,U+=D*38+M*23}else if(r==="wood"){const D=Math.sin(R*.78+Math.sin(w*.032)*2+M)*.44+Math.sin(R*.21+M)*.62;A=D*17+M*17,O=128+D*17,U+=D*9+M*15}else(r==="sauce"||r==="rubber")&&(A=M*8+P*5,O=126+M*(r==="sauce"?6:15)+P*12,U+=M*13);const C=(w*256+R)*4;for(let D=0;D<3;D++)c.data[C+D]=p[D]+A*(D===2?.92:1),l.data[C+D]=U;f[w*256+R]=O,c.data[C+3]=l.data[C+3]=255}const g=(w,R)=>f[(R+256)%256*256+(w+256)%256],_=r==="crumb"?.013:r==="crust"?.01:.007;for(let w=0;w<256;w++)for(let R=0;R<256;R++){const P=(g(R-1,w)-g(R+1,w))*_,b=(g(R,w+1)-g(R,w-1))*_,M=1/Math.hypot(P,b,1),A=(w*256+R)*4;d.data[A]=127.5+P*M*127.5,d.data[A+1]=127.5+b*M*127.5,d.data[A+2]=127.5+M*127.5,d.data[A+3]=255}const y=a.map((w,R)=>{o[R].putImageData([c,d,l][R],0,0);const P=new Wu(w);return P.wrapS=P.wrapT=ls,P.anisotropy=8,P}),[x,E,S]=y;return x.colorSpace=Rn,r==="frank"||r==="sauce"?new As({map:x,normalMap:E,roughnessMap:S,roughness:.94,metalness:t,clearcoat:r==="sauce"?.63:.31,clearcoatRoughness:.24}):new Xt({map:x,normalMap:E,roughnessMap:S,roughness:1,metalness:t})}function VM(){const n=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=n.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(11,8,5,.95)"),t.addColorStop(.5,"rgba(11,8,5,.55)"),t.addColorStop(1,"rgba(11,8,5,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Wu(n)}class HM extends gM{constructor(e){super(e),this.type=bn}parse(e){const u=function(R,P){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(P||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(P||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(P||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(P||""))}},l=function(R,P,b){P=P||1024;let A=R.pos,O=-1,U=0,C="",D=String.fromCharCode.apply(null,new Uint16Array(R.subarray(A,A+128)));for(;0>(O=D.indexOf(`
`))&&U<P&&A<R.byteLength;)C+=D,U+=D.length,A+=128,D+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(A,A+128)));return-1<O?(R.pos+=U+O+1,C+D.slice(0,O)):!1},f=function(R){const P=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let C,D;for((R.pos>=R.byteLength||!(C=l(R)))&&u(1,"no header found"),(D=C.match(P))||u(3,"bad initial token"),U.valid|=1,U.programtype=D[1],U.string+=C+`
`;C=l(R),C!==!1;){if(U.string+=C+`
`,C.charAt(0)==="#"){U.comments+=C+`
`;continue}if((D=C.match(b))&&(U.gamma=parseFloat(D[1])),(D=C.match(M))&&(U.exposure=parseFloat(D[1])),(D=C.match(A))&&(U.valid|=2,U.format=D[1]),(D=C.match(O))&&(U.valid|=4,U.height=parseInt(D[1],10),U.width=parseInt(D[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||u(3,"missing format specifier"),U.valid&4||u(3,"missing image size specifier"),U},h=function(R,P,b){const M=P;if(M<8||M>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);M!==(R[2]<<8|R[3])&&u(3,"wrong scanline width");const A=new Uint8Array(4*P*b);A.length||u(4,"unable to allocate buffer space");let O=0,U=0;const C=4*M,D=new Uint8Array(4),F=new Uint8Array(C);let z=b;for(;z>0&&U<R.byteLength;){U+4>R.byteLength&&u(1),D[0]=R[U++],D[1]=R[U++],D[2]=R[U++],D[3]=R[U++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=M)&&u(3,"bad rgbe scanline format");let G=0,ae;for(;G<C&&U<R.byteLength;){ae=R[U++];const ee=ae>128;if(ee&&(ae-=128),(ae===0||G+ae>C)&&u(3,"bad scanline data"),ee){const ue=R[U++];for(let se=0;se<ae;se++)F[G++]=ue}else F.set(R.subarray(U,U+ae),G),G+=ae,U+=ae}const oe=M;for(let ee=0;ee<oe;ee++){let ue=0;A[O]=F[ee+ue],ue+=M,A[O+1]=F[ee+ue],ue+=M,A[O+2]=F[ee+ue],ue+=M,A[O+3]=F[ee+ue],O+=4}z--}return A},p=function(R,P,b,M){const A=R[P+3],O=Math.pow(2,A-128)/255;b[M+0]=R[P+0]*O,b[M+1]=R[P+1]*O,b[M+2]=R[P+2]*O,b[M+3]=1},v=function(R,P,b,M){const A=R[P+3],O=Math.pow(2,A-128)/255;b[M+0]=No.toHalfFloat(Math.min(R[P+0]*O,65504)),b[M+1]=No.toHalfFloat(Math.min(R[P+1]*O,65504)),b[M+2]=No.toHalfFloat(Math.min(R[P+2]*O,65504)),b[M+3]=No.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const g=f(m),_=g.width,y=g.height,x=h(m.subarray(m.pos),_,y);let E,S,w;switch(this.type){case Ln:w=x.length/4;const R=new Float32Array(w*4);for(let b=0;b<w;b++)p(x,b*4,R,b*4);E=R,S=Ln;break;case bn:w=x.length/4;const P=new Uint16Array(w*4);for(let b=0;b<w;b++)v(x,b*4,P,b*4);E=P,S=bn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:y,data:E,header:g.string,gamma:g.gamma,exposure:g.exposure,type:S}}setDataType(e){return this.type=e,this}load(e,t,i,s){function r(u,a){switch(u.type){case Ln:case bn:u.colorSpace=Gi,u.minFilter=tn,u.magFilter=tn,u.generateMipmaps=!1,u.flipY=!0;break}t&&t(u,a)}return super.load(e,r,i,s)}}const GM=[{asset:"kiara_interior",rotation:2.55,background:.83,environment:.9,light:16773080,power:2.1},{asset:"warm_restaurant",rotation:1.03,background:.79,environment:.85,light:16765347,power:2.25},{asset:"gear_store",rotation:-.36,background:.74,environment:.92,light:14675455,power:1.95}];class WM{constructor(e,t,i,s){Le(this,"loader",new HM);Le(this,"textures",new Map);Le(this,"sky");Le(this,"request",0);Le(this,"disposed",!1);this.scene=e,this.key=t,this.fill=i,this.fallback=s}select(e){const t=++this.request;if(e===wt){this.scene.background=this.sky??new Ze(197383),this.scene.backgroundBlurriness=0,this.scene.backgroundIntensity=1,this.scene.backgroundRotation.set(.42,-.63,-.52),this.scene.environment=null,this.scene.environmentIntensity=0,this.key.color.setHex(16774885),this.key.intensity=3.85,this.key.position.set(-7.4,5.4,-3.1),this.fill.color.setHex(13489382),this.fill.groundColor.setHex(7829368),this.fill.intensity=.18,this.sky||new vM().load("./environments/milky-way.jpg",u=>{if(this.disposed||t!==this.request){u.dispose();return}u.mapping=uo,u.colorSpace=Rn,this.sky=u,this.scene.background=u},void 0,()=>{});return}this.fill.color.setHex(14938367),this.fill.groundColor.setHex(9263938),this.fill.intensity=.61;const i=GM[e];this.key.color.setHex(i.light),this.key.intensity=i.power,this.key.position.set(-.8,1.55,.7).applyAxisAngle(new q(0,1,0),i.rotation-1.2),this.scene.backgroundRotation.set(0,i.rotation,0),this.scene.environmentRotation.y=i.rotation,this.scene.backgroundBlurriness=.065,this.scene.backgroundIntensity=i.background,this.scene.environmentIntensity=i.environment;const s=u=>{t!==this.request||this.disposed||(this.scene.background=u,this.scene.environment=u)},r=this.textures.get(e);if(r){s(r);return}this.scene.background=new Ze(3420980),this.scene.environment=this.fallback,this.loader.load("./environments/"+i.asset+".hdr",u=>{if(this.disposed||t!==this.request){u.dispose();return}u.mapping=uo,this.textures.set(e,u),s(u)},void 0,()=>{})}dispose(){var e;this.disposed=!0,(e=this.sky)==null||e.dispose();for(const t of this.textures.values())t.dispose()}}function jM(n,e){const t=lp(e),i=Mr(e),s=[],r=[],u=[],a=[],o=new Ze(5591893),c=new Ze(10592155),d=new Ze(6841703),l=new Ze;for(let E=0;E<=Wt;E++)for(let S=0;S<=Wt;S++){const w=(S/Wt-.5)*lr,R=(E/Wt-.5)*lr,P=E*(Wt+1)+S,b=t[P];if(s.push(w,b,R),u.push(w*.19,R*.19),l.copy(o).lerp(c,Lv.clamp(.24+b/(23*It),0,1)).lerp(d,i()*.29),r.push(l.r,l.g,l.b),E===Wt||S===Wt)continue;const M=P+Wt+1;a.push(P,M,P+1,P+1,M,M+1)}const f=new Vt;f.setAttribute("position",new at(s,3)),f.setAttribute("color",new at(r,3)),f.setAttribute("uv",new at(u,2)),f.setIndex(a),f.computeVertexNormals();const h=Nt(12038572,.96,0,1.65,1,"iron");h.vertexColors=!0;const p=new ct(f,h);p.castShadow=!0,p.receiveShadow=!0,n.add(p);const v=new Xt({color:7828603,roughness:.91}),m=new Da(new br(1,0),v,248),g=new Ot;for(let E=0;E<m.count;E++){const S=i()*Math.PI*2,w=Math.sqrt(i())*hi,R=Math.cos(S)*w,P=Math.sin(S)*w,b=.05+i()**2*.29;g.position.set(R,Yt(e,R,P)-b*.21,P),g.rotation.set(i()*4,i()*4,i()*4),g.scale.set(b*1.6,b*.7,b),g.updateMatrix(),m.setMatrixAt(E,g.matrix)}m.receiveShadow=!0,n.add(m);const _=new cs({color:9493989,transparent:!0,opacity:.75}),y=new Da(new on(.045,.082,.64,5),_,128);for(let E=0;E<y.count;E++){const S=E/y.count*Math.PI*2,w=Math.cos(S)*hi,R=Math.sin(S)*hi;g.position.set(w,Yt(e,w,R)+.28,R),g.rotation.set(0,0,0),g.scale.setScalar(1),g.updateMatrix(),y.setMatrixAt(E,g.matrix)}n.add(y);const x=new ct(new ki(22,40,24),new $t({vertexShader:`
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
      `}));x.position.set(114,94,-238),n.add(x)}const Bf=12,XM=[new qa(.1,.37,6,12).rotateZ(Math.PI/2),new ki(.21,14,10).scale(1.2,.67,.92),new br(.24,1),new mr(.18,.045,6,14),new Za(.25,1).scale(1.2,.9,1),new mr(.15,.034,8,18)],zf=In.map(n=>new Ze(n.color));class kf{constructor(){Le(this,"group",new en);Le(this,"projectiles",XM.map((e,t)=>{const i=new ct(e.clone(),new As({color:zf[t],roughness:t<2?.34:.67,clearcoat:t<2?.55:.22}));return this.group.add(i),i}));Le(this,"fragments",new Da(new Za(1,0),new Xt({roughness:.62}),Bf));Le(this,"fragment",new Ot);this.fragments.frustumCulled=!1,this.group.add(this.fragments)}draw(e,t,i,s,r,u){const a=e.shot;for(const[d,l]of this.projectiles.entries())l.visible=u&&!!a&&d===e.topping,!(!l.visible||!a)&&(l.position.set(a.x,a.y,a.z),l.rotation.set(d===0?0:r*.23,-Math.atan2(a.vz,a.vx),d<2?0:r*.32));const o=r-t.weaponImpactFrame;if(this.fragments.visible=u&&t.weaponImpactFrame>0&&o<20,!this.fragments.visible)return;const c=i===wt?Yt(s,t.x,t.z):t.airborne?t.airY:Ut(i,t.lastIndex).y;for(let d=0;d<Bf;d++){const l=d*2.39996,f=.041+d%4*.017;this.fragment.position.set(t.x+Math.cos(l)*(.24+o*f),c+ft*.8+Math.sin(o*.13)*(.16+d%3*.14),t.z+Math.sin(l)*(.24+o*f)),this.fragment.scale.setScalar((.035+d%3*.025)*vt(1-o/20,0,1)),this.fragment.rotation.set(o*.19,l,o*.13),this.fragment.updateMatrix(),this.fragments.setMatrixAt(d,this.fragment.matrix),this.fragments.setColorAt(d,zf[e.topping])}this.fragments.instanceMatrix.needsUpdate=!0,this.fragments.instanceColor&&(this.fragments.instanceColor.needsUpdate=!0)}}const Fr=new q;function Bn(n,e,t,i,s,r){const u=2*Math.PI*s/4,a=Math.max(r-2*s,0),o=Math.PI/4;Fr.copy(e),Fr[i]=0,Fr.normalize();const c=.5*u/(u+a),d=1-Fr.angleTo(n)/o;return Math.sign(Fr[t])===1?d*c:a/(u+a)+c+c*(1-d)}class Pi extends kt{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const a=new q,o=new q,c=new q(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,l=this.attributes.normal.array,f=this.attributes.uv.array,h=d.length/6,p=new q,v=.5/s;for(let m=0,g=0;m<d.length;m+=3,g+=2)switch(a.fromArray(d,m),o.copy(a),o.x-=Math.sign(o.x)*v,o.y-=Math.sign(o.y)*v,o.z-=Math.sign(o.z)*v,o.normalize(),d[m+0]=c.x*Math.sign(a.x)+o.x*r,d[m+1]=c.y*Math.sign(a.y)+o.y*r,d[m+2]=c.z*Math.sign(a.z)+o.z*r,l[m+0]=o.x,l[m+1]=o.y,l[m+2]=o.z,Math.floor(m/h)){case 0:p.set(1,0,0),f[g+0]=Bn(p,o,"z","y",r,i),f[g+1]=1-Bn(p,o,"y","z",r,t);break;case 1:p.set(-1,0,0),f[g+0]=1-Bn(p,o,"z","y",r,i),f[g+1]=1-Bn(p,o,"y","z",r,t);break;case 2:p.set(0,1,0),f[g+0]=1-Bn(p,o,"x","z",r,e),f[g+1]=Bn(p,o,"z","x",r,i);break;case 3:p.set(0,-1,0),f[g+0]=1-Bn(p,o,"x","z",r,e),f[g+1]=1-Bn(p,o,"z","x",r,i);break;case 4:p.set(0,0,1),f[g+0]=1-Bn(p,o,"x","y",r,e),f[g+1]=1-Bn(p,o,"y","x",r,t);break;case 5:p.set(0,0,-1),f[g+0]=Bn(p,o,"x","y",r,e),f[g+1]=1-Bn(p,o,"y","x",r,t);break}}}class tl extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new _n;const i=this,s=t.color!==void 0?new Ze(t.color):new Ze(8355711),r=t.textureWidth||512,u=t.textureHeight||512,a=t.clipBias||0,o=t.shader||tl.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,d=new Zi,l=new q,f=new q,h=new q,p=new ht,v=new q(0,0,-1),m=new _t,g=new q,_=new q,y=new _t,x=new ht,E=this.camera,S=new Nn(r,u,{samples:c,type:bn}),w=new $t({name:o.name!==void 0?o.name:"unspecified",uniforms:ui.clone(o.uniforms),fragmentShader:o.fragmentShader,vertexShader:o.vertexShader});w.uniforms.tDiffuse.value=S.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=x,this.material=w,this.onBeforeRender=function(R,P,b){if(f.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(b.matrixWorld),p.extractRotation(i.matrixWorld),l.set(0,0,1),l.applyMatrix4(p),g.subVectors(f,h),g.dot(l)>0)return;g.reflect(l).negate(),g.add(f),p.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(h),_.subVectors(f,v),_.reflect(l).negate(),_.add(f),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(p),E.up.reflect(l),E.lookAt(_),E.far=b.far,E.updateMatrixWorld(),E.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(E.projectionMatrix),x.multiply(E.matrixWorldInverse),x.multiply(i.matrixWorld),d.setFromNormalAndCoplanarPoint(l,f),d.applyMatrix4(E.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const M=E.projectionMatrix;y.x=(Math.sign(m.x)+M.elements[8])/M.elements[0],y.y=(Math.sign(m.y)+M.elements[9])/M.elements[5],y.z=-1,y.w=(1+M.elements[10])/M.elements[14],m.multiplyScalar(2/m.dot(y)),M.elements[2]=m.x,M.elements[6]=m.y,M.elements[10]=m.z+1-a,M.elements[14]=m.w,i.visible=!1;const A=R.getRenderTarget(),O=R.xr.enabled,U=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(P,E),R.xr.enabled=O,R.shadowMap.autoUpdate=U,R.setRenderTarget(A);const C=b.viewport;C!==void 0&&R.state.viewport(C),i.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}}tl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function $M(n,e){const t=Mr(294+e),i=-.11,s=new Xt({color:e===0?12896447:e===1?6639938:9408912,roughness:.72}),r=new Xt({color:7037786,roughness:.86}),u=Nt(10198683,.43,.78,1,3,"steel"),a=Nt(9067323,.76,0,1,4,"wood"),o=(h,p,v,m,g,_=!0)=>{const y=new ct(h,p);return y.position.set(v,m,g),y.castShadow=_,y.receiveShadow=!0,n.add(y),y};if(e===0){o(new kt(41,6.2,.4),r,0,2.4,-15.8);const h=new Pi(3.25,1.44,.23,2,.07);for(let m=0;m<4;m++)for(let g=-6;g<=6;g++)o(h,s,g*3.36+1.65*(m%2),m*1.57+.19,-15.58,!1);for(const m of[-1,1])o(new Pi(30.5,.27,.6,3,.13),u,0,.88,m*11);const p=new As({color:5471079,roughness:.32,clearcoat:.58}),v=o(new Pi(1.9,3.9,1.5,3,.34),p,-8.2,1.75,-12.7);v.rotation.y=.18,o(new on(.49,.61,.62,24),u,-8.2,3.9,-12.7),o(new Pi(1.33,.24,.55,3,.1),s,-7.86,4.28,-12.7)}else if(e===1){for(const g of[-1,1])o(new Pi(30.5,.38,.7,3,.18),a,0,-.32,g*10.85);const h=o(new Pi(5.6,.07,1.02,3,.03),u,4.9,-.03,-12);h.rotation.y=.19,o(new Pi(2.7,.26,.54,3,.12),r,8.8,.025,-12.74).rotation.y=h.rotation.y;const p=new br(1,0),v=new Da(p,Nt(13539167,.86,0,1,1,"crumb"),75),m=new Ot;for(let g=0;g<v.count;g++){const _=t()*6.283,y=.4+t()*2.9,x=.023+t()*.09;m.position.set(-3.8+Math.cos(_)*y,i+x*.7,1.8+Math.sin(_)*y),m.scale.set(x*1.45,x*.7,x),m.rotation.set(t()*2,t()*3,t()*4),m.updateMatrix(),v.setMatrixAt(g,m.matrix)}v.receiveShadow=!0,n.add(v)}else{o(new Pi(28,.58,.46,3,.19),u,0,.22,-11.03),o(new Pi(28,.58,.46,3,.19),u,0,.22,11.03);const h=new Xt({color:10593954,metalness:.75,roughness:.38});for(const v of[-12,12])o(new on(.16,.16,5,12),h,v,2.2,-10.9);const p=new As({color:12838094,roughness:.14,transparent:!0,opacity:.12,depthWrite:!1});o(new kt(24,2.55,.07),p,0,3.4,-10.9,!1)}if(e!==0)return;const c=new As({color:5727836,roughness:.24,metalness:.52,clearcoat:.7,transparent:!0,opacity:.64,depthWrite:!1});for(const[h,p,v,m]of[[3.2,2.4,2,.79],[-4.9,-2.25,2.15,.92],[6.8,-2.45,1.65,.54]]){const g=o(new Ia(1,38),c,h,i+.01,p,!1);g.rotation.x=-Math.PI/2,g.scale.set(v,m,1)}const d=new tl(new Ia(1,38),{color:7962230,textureWidth:256,textureHeight:128,clipBias:.003,multisample:0});d.position.set(3.2,i+.011,2.4),d.rotation.x=-Math.PI/2,d.scale.set(1.8,.66,1);const l=d.material;l.transparent=!0,l.depthWrite=!1,l.fragmentShader=l.fragmentShader.replace("), 1.0 );","), 0.51 );");const f=d.onBeforeRender;return d.onBeforeRender=function(h,p,v,m,g,_){p.overrideMaterial||f.call(this,h,p,v,m,g,_)},n.add(d),d}function YM(n){if(n===1)return;const e=n===0?38:41,t=new Vt,i=new Float32Array(e*3);t.setAttribute("position",new Gn(i,3));const s=Mr(771+n),r=Array.from({length:e},()=>[s(),s(),s()]),u=new $t({transparent:!0,depthWrite:!1,uniforms:{warm:{value:n===2?1:0}},vertexShader:`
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
    `}),a=new jp(t,u);a.frustumCulled=!1;function o(c){for(let d=0;d<e;d++){const[l,f,h]=r[d],p=(c*(n===0?38e-5:13e-5)+l)%1,v=d*3;i[v]=n===0?3+Math.sin(p*8+h*7)*f*.58:(f-.5)*18+Math.sin(p*6+h*5)*.2,i[v+1]=n===0?3.9*(1-p)**1.55:.4+p*3,i[v+2]=n===0?-7.15+(h-.5)*p*1.25:(h-.5)*11+Math.sin(p*4+f*7)*.19}t.attributes.position.needsUpdate=!0}return{points:a,update:o,dispose:()=>{t.dispose(),u.dispose()}}}function lt(n,e,t,i=0,s=0,r=0,u=!0){const a=new ct(e,t);return a.position.set(i,s,r),a.castShadow=u,a.receiveShadow=!0,n.add(a),a}const Qp=new Xt({color:2368290,roughness:.79}),rs=new Xt({color:11449789,roughness:.3,metalness:.85});function KM(n){const e={value:0},t=new Set,i=new Set,s=new Gu({depthPacking:Ou});n.updateMatrixWorld(!0),n.traverse(r=>{r instanceof ct&&(i.add(r.geometry),r.geometry=r.geometry.clone().applyMatrix4(r.matrixWorld),r.position.set(0,0,0),r.rotation.set(0,0,0),r.scale.set(1,1,1),r.customDepthMaterial=s,t.add(r.material))});for(const r of i)r.dispose();t.add(s);for(const r of t)r.onBeforeCompile=u=>{u.uniforms.foodBend=e,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float foodBend;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          objectNormal.x -= 2.0 * foodBend * position.x * objectNormal.z;
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.z += foodBend * (position.x * position.x - 0.36);
        `)};return e}function qM(n){const e=new en;e.visible=!1,n.add(e);const t=new on(.101,.112,.13,20).rotateZ(Math.PI/2),i=new ki(.082,20,12).scale(.27,1,1),s=new Xt({color:13560831,emissive:11000319,emissiveIntensity:2.3,roughness:.25});for(const u of[-1,1]){const a=u*.34*ft,o=.38*ft;lt(e,t,rs,1.16*ft,o,a,!1),lt(e,i,s,1.232*ft,o,a,!1)}const r=new xM(13428479,.52,24*Pn,.32,.58,2);return r.position.set(1.31*ft,.38*ft,0),r.target.position.set(15,-1.3,0),r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.025,r.shadow.bias=-3e-4,r.shadow.normalBias=.004,e.add(r,r.target),{assembly:e,beam:r}}function Vf(n){const e=new en,t=new en,i=new en;t.add(i);const s=Nt(12024120,.77,0,1.45,1,"crust"),r=Nt(15912091,.94,0,1.6,1,"crumb"),u=Nt(11423538,.43,0,.56,1,"frank"),a=Nt(6369825,.78,0,.95,1,"frank"),o=new As({color:n===0?16759833:13708577,roughness:.31,clearcoat:.55}),c=(x,E,S,w,R,P=1)=>{const b=new qa(x,E,14,48),M=b.getAttribute("uv"),A=b.getAttribute("position");for(let U=0;U<M.count;U++){const C=A.getY(U);M.setY(U,(C+E/2+x)/(E+2*x));const D=Math.atan2(A.getZ(U),A.getX(U)),z=1+(S===u?.012:.041)*(Math.sin(D*3+C*9)+.42*Math.sin(C*23+D*5));A.setX(U,A.getX(U)*z),A.setZ(U,A.getZ(U)*z)}b.computeVertexNormals();const O=lt(S===u?i:t,b,S,0,w,R);O.rotation.z=Math.PI/2,O.scale.x=P};c(.32,1.58,s,.49,-.218,.91),c(.32,1.58,s,.49,.218,.91),c(.255,1.51,r,.56,-.17,.77),c(.255,1.51,r,.56,.17,.77),c(tp,np,u,.72,0,.95);const d=Mr(37),l=new ki(1,6,4);for(let x=0;x<29;x++){const E=(d()-.5)*1.9,S=x%2===0?1:-1;lt(t,l,x%3===0?r:s,E,.75+d()*.035,S*(.19+d()*.25),!1).scale.set(.009+d()*.012,.004,.007+d()*.01)}for(let x=0;x<6;x++){const E=Array.from({length:9},(S,w)=>{const R=(w-4)*.18;return new q(-.67+x*.26+R*.09,.72+Math.cos(R)*.236,Math.sin(R)*.244)});lt(i,new gr(new po(E),12,.009,5,!1),a,0,0,0,!1)}const f=Array.from({length:90},(x,E)=>{const S=-.91+1.82*E/89,w=.143*Math.sin(E*.49);return new q(S,.72+Math.sqrt(.247**2-w*w)*.95,w)}),h=In.map((x,E)=>{const S=new en;i.add(S);const w=Nt(x.color,E<2?.37:.66,0,1.2,1,E<2?"sauce":"generic");if(E<2)lt(S,new gr(new po(f),150,.032,10,!1),w);else{const R=E===5?new mr(.071,.019,8,16):new br(.047,0);for(let P=0;P<(E===5?10:55);P++){const b=(d()-.5)*1.88,M=(d()-.5)*.27,A=lt(S,R,w,b,.72+Math.sqrt(.24**2-M*M)*.95,M,!1);A.rotation.set(-Math.PI/2+d()*.5,d()*.6,d()*6),A.scale.set(.6+d()*.72,E===3?.49:.83,.5+d()*.42)}}return S}),p=KM(t);e.add(t);const v=lt(e,new kt(1.82,.12,.62),rs,0,.32*ft,0),m=[],g=new cs({color:10527392,transparent:!0,opacity:0,depthWrite:!1,side:Jn}),_=new Yu(.055,.124,36),y=Nt(2433825,.84,0,1,1,"rubber");for(const x of[-Ma/2,Ma/2])for(const E of[-Sa,Sa]){const S=new en,w=new en,R=new en;w.add(R),S.position.set(x,ip,E),e.add(S),w.scale.setScalar(ft),S.add(w),lt(w,new on(.24,.24,.16,32),y).rotation.x=Math.PI/2,lt(w,new mr(.133,.032,10,28),rs,0,0,Math.sign(E)*.083),lt(w,new on(.052,.052,.045,14),o,0,0,Math.sign(E)*.094).rotation.x=Math.PI/2;for(let b=0;b<5;b++){const M=b*Math.PI*2/5,A=lt(R,new kt(.105,.022,.025),rs,Math.cos(M)*.076,Math.sin(M)*.076,Math.sign(E)*.084,!1);A.rotation.z=M}for(let b=0;b<18;b++){const M=b*Math.PI/9,A=lt(R,new kt(.035,.012,.146),Qp,Math.sin(M)*.238,Math.cos(M)*.238,0,!1);A.rotation.z=-M}const P=lt(w,_,g,0,0,Math.sign(E)*.096,!1);m.push({pivot:S,tire:w,spokes:R,blur:P,front:x>0})}return t.scale.setScalar(ft),v.scale.setScalar(ft),{group:e,wheels:m,toppingsMeshes:h,sausage:i,bend:p,bendVelocity:0,headlights:qM(e)}}function Br(n){const e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(!(!(s instanceof ct)&&!(s instanceof jp))){t.add(s.geometry),s instanceof ct&&s.customDepthMaterial&&e.add(s.customDepthMaterial);for(const r of[s.material].flat())r!==Qp&&r!==rs&&e.add(r)}});for(const s of e)(s instanceof Xt||s instanceof cs)&&s.map&&i.add(s.map),s instanceof Xt&&(s.normalMap&&i.add(s.normalMap),s.roughnessMap&&i.add(s.roughnessMap)),s.dispose();for(const s of i)s.dispose();for(const s of t)s.dispose()}class JM{constructor(e,t){Le(this,"scene",new su);Le(this,"overlay",new su);Le(this,"overlayCamera",new $a(-1,1,1,-1,0,2));Le(this,"overlayTexture");Le(this,"overlayQuad");Le(this,"camera",new _n(44,1,.11*Pn,140*Pn));Le(this,"renderer");Le(this,"environment");Le(this,"room");Le(this,"key");Le(this,"reflection");Le(this,"particles");Le(this,"composer");Le(this,"ao");Le(this,"dof");Le(this,"output");Le(this,"heat");Le(this,"shadowTexture",VM());Le(this,"shadows",this.modelsForShadows());Le(this,"course",new en);Le(this,"models",[Vf(0),Vf(1)]);Le(this,"toppingEffects",[new kf,new kf]);Le(this,"selected",-1);Le(this,"terrainSeed",-1);Le(this,"lunarGarageAngle",0);Le(this,"racing",!1);Le(this,"localId",-1);Le(this,"previousTime",0);Le(this,"look",new q);Le(this,"position",new q);Le(this,"observer");this.host=e,this.overlayTexture=new Wu(t),this.overlayTexture.colorSpace=Rn,this.overlayTexture.generateMipmaps=!1,this.overlayTexture.minFilter=tn,this.overlayTexture.magFilter=tn,this.overlayQuad=new ct(new pr(2,2),new cs({map:this.overlayTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.overlayQuad.position.z=-1,this.overlayQuad.frustumCulled=!1,this.overlay.add(this.overlayQuad),this.renderer=new Yb({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)),this.renderer.toneMapping=Cu,this.renderer.toneMappingExposure=1.11,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=up,this.renderer.domElement.setAttribute("aria-hidden","true"),e.appendChild(this.renderer.domElement);const i=new nu(this.renderer),s=new kM;this.environment=i.fromScene(s,.06),this.scene.environment=this.environment.texture,s.dispose(),i.dispose(),this.scene.background=new Ze(2303274);const r=this.key=new wM(16770503,3.15);r.position.set(-8,16,9).multiplyScalar(Pn*Sn),r.castShadow=!0,r.shadow.mapSize.set(1536,1536),r.shadow.normalBias=.025*Pn,r.shadow.bias=-1e-4;const u=new yM(14938367,9263938,.61),a=new en;if(a.scale.setScalar(Pn),a.add(this.course,...this.models.map(o=>o.group),...this.shadows.flat(),...this.toppingEffects.map(o=>o.group)),this.scene.add(r,u,a),this.room=new WM(this.scene,r,u,this.environment.texture),matchMedia("(pointer:fine) and (min-width:800px)").matches){const o=new Nn(1,1,{type:bn,samples:2});this.composer=new RM(this.renderer,o),this.composer.setPixelRatio(Math.min(devicePixelRatio,1.2)),this.composer.addPass(new DM(this.scene,this.camera)),this.ao=new si(this.scene,this.camera,1,1),this.ao.updateGtaoMaterial({radius:.075,samples:8,thickness:.042}),this.ao.blendIntensity=.34,this.composer.addPass(this.ao),this.dof=new zM(this.scene,this.camera,{focus:.36,aperture:.018,maxblur:.005}),this.composer.addPass(this.dof),this.heat=new Jp({uniforms:{tDiffuse:{value:null},time:{value:0},center:{value:new ke}},vertexShader:`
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
        `}),this.composer.addPass(this.heat),this.output=new LM,this.composer.addPass(this.output)}this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.resize()}modelsForShadows(){const e=new pr(1,1);return[0,1].map(()=>Array.from({length:5},()=>{const t=new cs({map:this.shadowTexture,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),i=new ct(e,t);return i.rotation.order="YXZ",i.renderOrder=1,i}))}resize(){var i;const e=this.host.clientWidth,t=this.host.clientHeight;!e||!t||(this.renderer.setSize(e,t),(i=this.composer)==null||i.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}load(e,t){var R,P,b;(R=this.reflection)==null||R.dispose(),(P=this.particles)==null||P.points.removeFromParent(),(b=this.particles)==null||b.dispose(),Br(this.course),this.course.clear(),this.reflection=void 0,this.particles=void 0,this.room.select(e);const i=Pn*Sn,s=e===wt?3.3*It:21*i;if(Object.assign(this.key.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:i,far:e===wt?19:60*i}),this.key.shadow.camera.updateProjectionMatrix(),this.camera.fov=e===wt?51:44,this.camera.far=(e===wt?370:140)*Pn,this.camera.updateProjectionMatrix(),this.selected=e,this.terrainSeed=t,e===wt){jM(this.course,t);return}const r=wn[e],u=Mr(175+e),a=Nt(r.color,e===0?.36:.73,e===0?.76:e===2?.38:.08,1.4,3,e===0?"steel":e===1?"wood":"iron"),o=Nt(e===0?7502459:e===1?7684384:3156009,.58,e===0?.79:.16,1.35,4,e===0?"steel":e===1?"wood":"iron"),c=new Xt({color:r.accent,roughness:.6}),d=new Xt({color:2565156,roughness:.65}),l=new en;l.scale.set(Sn,1,Sn),this.course.add(l),lt(l,new kt(45,.56,34),Nt(e===0?7169629:4865332,.82,0,1.8),0,-.84,0),lt(l,new kt(30,.45,22),o,0,-.34,0);const f=[],h=[],p=[];for(let M=0;M<=Lt;M++){const A=Ut(e,M),O=Ut(e,M-.5).heading;for(const U of[-1,1])f.push(A.x-Math.sin(O)*U*r.width/2,A.y,A.z+Math.cos(O)*U*r.width/2),h.push(U===-1?0:2,M/6);if(M<Lt){const U=M*2;p.push(U,U+1,U+2,U+1,U+3,U+2)}}const v=new Vt;v.setAttribute("position",new at(f,3)),v.setAttribute("uv",new at(h,2)),v.setIndex(p),v.computeVertexNormals();const m=Nt(e===0?7118504:e===1?11564089:7359036,.66,e===1?.04:.45),g=new Xt({color:r.accent,roughness:.7}),_=new Xt({color:3156e3,roughness:.8});for(let M=0;M<Lt;M++){const A=r.ramps.find(C=>M>=C.crest-pc&&M<C.crest+mc),O=A?M===A.crest-1||M===A.crest-3?2:1:0,U=v.groups.at(-1);(U==null?void 0:U.materialIndex)===O?U.count+=6:v.addGroup(M*6,6,O)}const y=new ct(v,[a,m,g]);y.receiveShadow=!0,this.course.add(y);for(const M of r.ramps)for(const A of[-1,1]){const O=[],U=[];for(let D=M.crest-pc;D<=M.crest+mc;D++){const F=Ut(e,D),z=Ut(e,D-.5).heading,G=F.x-Math.sin(z)*A*r.width/2,ae=F.z+Math.cos(z)*A*r.width/2,oe=O.length/3;O.push(G,F.y,ae,G,-.11,ae),oe>0&&U.push(oe-2,oe-1,oe,oe-1,oe+1,oe)}const C=new Vt;C.setAttribute("position",new at(O,3)),C.setIndex(U),C.computeVertexNormals(),_.side=Jn,lt(this.course,C,_)}for(const M of[-1,1]){const A=Array.from({length:Lt},(O,U)=>{const C=Ut(e,U);return new q(C.x-Math.sin(C.heading)*M*r.width/2,C.y+.009,C.z+Math.cos(C.heading)*M*r.width/2)});lt(this.course,new gr(new po(A,!0),Lt*2,.047,5,!0),c,0,0,0,!1)}const x=Ut(e,0),E=new Xt({color:15985623,roughness:.8}),S=new en;S.position.set(x.x,x.y+.025,x.z),S.rotation.y=-x.heading,this.course.add(S);const w=r.width/12;for(let M=0;M<2;M++)for(let A=0;A<12;A++)lt(S,new kt(w,.019,w),(M+A)%2?d:E,(M-.5)*w,0,(A-5.5)*w,!1);if(e===0){for(const D of[-1,1])lt(l,new kt(30,1.12,.55),o,0,.28,D*11),lt(l,new kt(.55,1.12,22),o,D*15,.28,0);lt(l,new on(1.65,1.65,.11,48),rs,0,-.065,0),lt(l,new on(1.16,1.16,.12,48),d,0,-.04,0);for(let D=0;D<8;D++){const F=D*Math.PI/4;lt(l,new on(.15,.15,.05,14),rs,Math.cos(F)*.72,.032,Math.sin(F)*.72)}const M=Nt(12822057,.97,0,3),A=Nt(3231287,.98,0,2);for(const[D,F,z]of[[M,.25,.65],[A,.63,.15]]){const G=lt(l,new kt(3.3,z,2.2),D,-5,F,.9);G.rotation.y=.24}const O=[new q(3,-.1,-10),new q(3,3,-10),new q(3,5.2,-9.5),new q(3,5,-7.7),new q(3,4.15,-7.15)];lt(l,new gr(new po(O),28,.26,12,!1),rs);const U=new As({color:14282480,roughness:.19,metalness:.08,transparent:!0,opacity:.68,iridescence:.65}),C=new ki(1,10,7);for(let D=0;D<73;D++){const F=(u()-.5)*24,z=(u()-.5)*19;if(bs(e,F*Sn,z*Sn).distance<r.width/2+.35)continue;const G=.035+u()*.18;lt(l,C,U,F,-.07+G*.55,z,!1).scale.set(G,G*.7,G)}}else if(e===1){const M=Nt(15644750,.74,0,1.6),A=Nt(16309670,.88,0,1.6),O=Nt(10042679,.69,0,2.2),U=Nt(15972506,.78),C=Nt(13341770,.88,0,2.7),D=Nt(4732238,.49,0,.65);for(let F=0;F<5;F++){const z=lt(l,new on(1.4,1.4,.34,3),F%2?M:A,1+F*.65,.08+F*.035,.8+Math.sin(F));z.rotation.y=F*.34}for(let F=0;F<7;F++){const z=-4+F*.69,G=-1.6+Math.sin(F*.55)*.7,ae=.015+F*.021;lt(l,new on(.91,.91,.13,26),O,z,ae,G);for(let oe=0;oe<15;oe++){const ee=u()*Math.PI*2,ue=u()*.76;lt(l,new ki(.025+u()*.06,7,4),U,z+Math.sin(ee)*ue,ae+.067,G+Math.cos(ee)*ue,!1).scale.y=.19}}for(let F=0;F<14;F++){const z=1.7+u()*2.6,G=-2.3+u()*1.5,ae=.17+u()*.34;lt(l,new ki(.36+u()*.1,16,12),D,z,ae,G).scale.y=1.12}for(let F=0;F<7;F++){const z=lt(l,new on(.72,.72,.1,8),C,-5+F*.57,.05+F*.047,1.8);z.rotation.z=.15}}else{const M=new Xt({color:12403490,emissive:10692618,emissiveIntensity:.86,roughness:.54}),A=Nt(4867652,.46,.72,1.25,3,"iron");for(let O=0;O<12;O++){const U=lt(l,new on(.42,.42,23,20),A,0,-.38,(O-5.5)*1.55);U.rotation.z=Math.PI/2;for(const C of[-1,1]){const D=lt(l,new on(.28,.28,.25,16),M,C*11.62,-.28,(O-5.5)*1.55);D.rotation.z=Math.PI/2}}for(const O of[-1,1])lt(l,new kt(2,1.03,21),o,O*13.3,.3,0),lt(l,new kt(.09,.08,19.8),M,O*12.43,.82,0);for(let O=0;O<3;O++){const U=lt(l,new on(.49,.49,.34,20),d,-2.2+O*1.65,.1,11.45);U.rotation.x=Math.PI/2,lt(l,new kt(.065,.33,.05),c,-2.2+O*1.65,.12,11.64)}}this.reflection=$M(l,e),this.particles=YM(e),this.particles&&l.add(this.particles.points),this.selected=e}chooseLunarGarageAngle(e,t){let i=0,s=1/0;for(let r=0;r<16;r++){const u=r*Math.PI/8,a=Math.cos(u),o=Math.sin(u),c=t.x-a*4.85,d=t.z-o*4.85,l=Math.max(t.y+2,Yt(e,c,d)+1.15);let f=-1;for(const m of[4,7,10,15,21,29,40]){const g=Yt(e,t.x+a*m,t.z+o*m);f=Math.max(f,(g-l)/(m+4.85))}const h=Yt(e,t.x-a*2.4,t.z-o*2.4),p=Math.max(0,h-t.y-.45),v=f+.27*(l-t.y-2)+.38*p-.03*a-.01*o;v<s&&(i=u,s=v)}return i}draw(e,t,i,s,r){var y,x;const u=vt((i-this.previousTime)/1e3,0,.031);this.previousTime=i;const a=e.course===wt,o=e.course!==this.selected||a&&e.terrainSeed!==this.terrainSeed;o&&this.load(e.course,e.terrainSeed);const c=e.phase!=="lobby",d=!!(!c&&!a&&this.composer);this.reflection&&(this.reflection.visible=d),(y=this.particles)==null||y.update(i);for(const[E,S]of this.models.entries()){S.group.visible=c||s||E===t,S.headlights.assembly.visible=a;const w=e.cars[E],R=a?{y:Yt(e.terrainSeed,w.x,w.z),heading:w.heading}:Ut(e.course,w.lastIndex),P=Zr-w.fallTicks,b=w.fallTicks?Math.sin(Math.PI*P/Zr):0;if(S.group.position.set(w.x,w.airborne?w.airY:R.y+.1*b,w.z),S.group.rotation.x=b*(.21+.13*Math.sin(P*.73)),S.group.rotation.y=-w.heading,a){S.group.rotation.order="YXZ";const A=ws(e.terrainSeed,w.x,w.z,w.heading,Ma/2),O=ws(e.terrainSeed,w.x,w.z,w.heading+Math.PI/2,Sa);S.group.rotation.z=Math.atan(A),S.group.rotation.x=-Math.atan(O)}else{S.group.rotation.order="XYZ";const A=Ut(e.course,Ea(w.lastIndex-2)),O=Ut(e.course,Ea(w.lastIndex+2));S.group.rotation.z=w.airborne?Math.atan2(w.airVY,Math.max(2,Math.hypot(w.vx,w.vz))):Math.atan2(O.y-A.y,Math.hypot(O.x-A.x,O.z-A.z))*Math.cos(w.heading-R.heading)}if(c&&this.racing&&!o){const A=w.vx*Math.cos(w.heading)+w.vz*Math.sin(w.heading),O=A*w.yaw,U=w.hopVelocity*.022,C=Math.sin(i*.023)*Math.min(Math.abs(A)*.0038,.052),D=vt(-O*.075-w.steer*.24+U+C,-.5,.5);S.bendVelocity+=(117*(D-S.bend.value)-8.5*S.bendVelocity)*u,S.bend.value+=S.bendVelocity*u}else S.bend.value=0,S.bendVelocity=0;S.sausage.position.y=w.hop/ft+b*Math.abs(Math.sin(P*.64))*.15,S.toppingsMeshes.forEach((A,O)=>{A.visible=O===w.topping});const M=vt((Math.hypot(w.vx,w.vz)-4.8)/6.2,0,.77);for(const A of S.wheels)A.pivot.rotation.y=A.front?-w.steer:0,A.tire.rotation.z=-w.wheel,A.spokes.visible=M<.59,A.blur.material.opacity=M,A.blur.visible=M>.05;for(const[A,O]of this.shadows[E].entries()){const U=(x=S.wheels[A])==null?void 0:x.pivot.position,C=Math.cos(w.heading),D=Math.sin(w.heading),F=U?w.x+U.x*C-U.z*D:w.x,z=U?w.z+U.x*D+U.z*C:w.z,G=a?void 0:bs(e.course,F,z),ae=!!(G&&G.distance<wn[e.course].width/2),oe=G?Ut(e.course,G.index):{x:F,z,y:Yt(e.terrainSeed,F,z),heading:w.heading},ee=ae||a?oe.y:-.105,ue=Math.max(0,S.group.position.y-ee);if(O.visible=S.group.visible&&ue<2.4,O.position.set(F,ee+.017,z),a){const ce=ws(e.terrainSeed,F,z,0,.25),k=ws(e.terrainSeed,F,z,Math.PI/2,.25);O.quaternion.setFromUnitVectors(new q(0,0,1),new q(-ce,1,-k).normalize())}else{const ce=Ut(e.course,G.index+.5),k=ae?Math.atan2(ce.y-oe.y,Math.hypot(ce.x-oe.x,ce.z-oe.z)):0;O.rotation.set(-Math.PI/2,-oe.heading,k)}const se=1+ue*.64;O.scale.set((U?.64:2.58)*se,(U?.41:1.33)*se,1),O.material.opacity=(U?.48:.3)*Math.exp(-ue*1.65)}}this.toppingEffects.forEach((E,S)=>E.draw(e.cars[S],e.cars[1-S],e.course,e.terrainSeed,e.frame,c));const l=e.cars[t],f=this.models[t].group.position,h=new q(Math.cos(l.heading),0,Math.sin(l.heading)),p=new q(-h.z,0,h.x),v=f.clone(),m=f.clone();if(c)v.addScaledVector(h,2.9).y+=.56,m.addScaledVector(h,-7.8).y+=4.9;else{const E=Math.sin(i*33e-5)*.46;v.addScaledVector(p,.33).y+=.63,m.addScaledVector(p,4.25).addScaledVector(h,2.4+E).y+=2.15}if(a){if(c)v.addScaledVector(h,1.7),v.y=f.y+1.4,m.addScaledVector(h,-.8);else{(o||this.racing||this.localId!==t)&&(this.lunarGarageAngle=this.chooseLunarGarageAngle(e.terrainSeed,f));const S=new q(Math.cos(this.lunarGarageAngle),0,Math.sin(this.lunarGarageAngle));m.copy(f).addScaledVector(S,-4.85),m.y=f.y+2.1,v.copy(f).addScaledVector(S,.62),v.y+=1.47}v.y=Math.max(v.y,Yt(e.terrainSeed,v.x,v.z)+.72);const E=f.y+.65;for(const S of[.35,.58,.8,1]){const w=f.x+(m.x-f.x)*S,R=f.z+(m.z-f.z)*S,P=Yt(e.terrainSeed,w,R)+.24+S*.85;m.y=Math.max(m.y,E+(P-E)/S)}}if(!c){const E=v.clone().sub(m),S=new q(-E.z,0,E.x).normalize();this.host.clientWidth>=795?v.addScaledVector(S,-.95):v.y-=.69}const g=o||this.racing!==c||this.localId!==t;if(this.look.lerp(v,g?1:.11),this.position.lerp(m,g?1:.09),a&&(this.position.y=Math.max(this.position.y,Yt(e.terrainSeed,this.position.x,this.position.z)+1.2)),this.racing=c,this.localId=t,this.camera.position.copy(this.position).multiplyScalar(Pn),this.camera.lookAt(this.look.clone().multiplyScalar(Pn)),this.composer&&(d||e.course===2)){if(this.ao.enabled=d,this.dof.enabled=d,this.heat.enabled=e.course===2,d&&(this.dof.materialBokeh.uniforms.focus.value=this.camera.position.distanceTo(f.clone().add(new q(0,.66,0)).multiplyScalar(Pn))),this.heat.enabled){const E=new q(0,1.55,0).multiplyScalar(Pn).project(this.camera);this.heat.uniforms.center.value.set(E.x*.5+.5,E.y*.5+.5),this.heat.uniforms.time.value=i/1e3}this.composer.render()}else this.renderer.render(this.scene,this.camera);r&&(this.overlayTexture.needsUpdate=!0);const _=this.renderer.autoClear;this.renderer.autoClear=!1,this.renderer.render(this.overlay,this.overlayCamera),this.renderer.autoClear=_}dispose(){var t,i,s,r,u,a,o;this.observer.disconnect(),this.overlayTexture.dispose(),this.overlayQuad.geometry.dispose(),this.overlayQuad.material.dispose(),this.room.dispose(),(t=this.reflection)==null||t.dispose(),(i=this.particles)==null||i.dispose(),(s=this.ao)==null||s.dispose(),(r=this.dof)==null||r.dispose(),(u=this.output)==null||u.dispose(),(a=this.heat)==null||a.dispose(),(o=this.composer)==null||o.dispose();const e=new en;e.add(...this.shadows.flat()),Br(e),Br(this.course);for(const c of this.models)c.headlights.beam.shadow.dispose(),Br(c.group);for(const c of this.toppingEffects)Br(c.group);this.environment.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const We={white:"#f7f5ed",muted:"#b6c1c9",cyan:"#83e6ef",ice:"#d7f7fa",amber:"#ffc467",panel:"rgba(12,20,27,.92)",edge:"rgba(197,229,235,.35)",ink:"#101a22",red:"#ff947f"},Gt="ui-monospace, SFMono-Regular, Menlo, monospace",un="system-ui, -apple-system, Segoe UI, sans-serif",Dt=(n,e,t,i)=>({x:n,y:e,w:t,h:i}),ZM=(n,e)=>vt(Math.min(1,e/626,n/350),.55,1),QM=n=>"#"+n.toString(16).padStart(6,"0"),ea=n=>{const e=n.race.cars[n.localId];return e.hitLap===e.weaponLap?"Spent":e.weaponCooldown?"Cooling":"Ready"};function Hf(n){const e=n.phase==="countdown"?0:n.courseTime/60,t=n.course===wt?Math.max(0,ap/60-e):e;return Math.floor(t/60)+":"+(t%60).toFixed(2).padStart(5,"0")}class eS{constructor(){Le(this,"canvas",document.createElement("canvas"));Le(this,"ctx",this.canvas.getContext("2d"));Le(this,"hits",[]);Le(this,"width",0);Le(this,"height",0);Le(this,"scale",1);Le(this,"dpr",1);Le(this,"updated",-1/0);Le(this,"pointer",{x:-1,y:-1});Le(this,"focused");Le(this,"signature","");Le(this,"reliefSeed",-1);Le(this,"relief",[]);Le(this,"controls",[])}resize(e,t){const i=Math.min(devicePixelRatio||1,1.35);this.width===e&&this.height===t&&this.dpr===i||(this.width=e,this.height=t,this.scale=ZM(e,t),this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(t*i)),this.invalidate())}invalidate(){this.updated=-1/0}hover(e,t){e===this.pointer.x&&t===this.pointer.y||(this.pointer={x:e,y:t},this.invalidate())}focus(e){this.focused=e,this.invalidate()}hit(e,t){e/=this.scale,t/=this.scale;for(let i=this.hits.length-1;i>=0;i--){const s=this.hits[i];if(!s.disabled&&e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return s}}draw(e,t){if(t-this.updated<31||!this.width||!this.height)return!1;this.updated=t;const i=this.ctx,s=this.width/this.scale,r=this.height/this.scale;if(i.setTransform(this.dpr*this.scale,0,0,this.dpr*this.scale,0,0),i.clearRect(0,0,s,r),this.hits=[],e.race.phase==="lobby"?this.garage(e,s,r):this.race(e,s,r),e.error){const o=Math.min(s-32,560),c=(s-o)/2,d=r*.47;this.panel(Dt(c,d,o,86),"#211619","#b66058"),this.text("Graphics unavailable",c+18,d+26,20,We.white,750),this.multiline(e.error,c+18,d+53,o-36,14,We.red,17,2)}const u=this.hits.map(({id:o,label:c,disabled:d,selected:l,drive:f})=>({id:o,label:c,disabled:d,selected:l,drive:f})),a=JSON.stringify(u);return a!==this.signature&&(this.signature=a,this.controls=u),!0}panel(e,t=We.panel,i=We.edge,s=9){const r=this.ctx,{x:u,y:a,w:o,h:c}=e;s=Math.min(s,o/6,c/4),r.beginPath(),r.moveTo(u+s,a),r.lineTo(u+o,a),r.lineTo(u+o,a+c-s),r.lineTo(u+o-s,a+c),r.lineTo(u,a+c),r.lineTo(u,a+s),r.closePath(),r.fillStyle=t,r.fill(),i&&(r.strokeStyle=i,r.lineWidth=1,r.stroke())}text(e,t,i,s,r=We.white,u=650,a="left",o=un,c,d=!1){const l=this.ctx;l.font=(d?"italic ":"")+u+" "+s+"px "+o,l.textBaseline="middle",l.textAlign=a,l.fillStyle=r,c?l.fillText(e,t,i,c):l.fillText(e,t,i)}multiline(e,t,i,s,r,u=We.muted,a=17,o=3){this.ctx.font="550 "+r+"px "+un;const c=[];let d="";for(const l of e.split(" ")){const f=d?d+" "+l:l;d&&this.ctx.measureText(f).width>s?(c.push(d),d=l):d=f}d&&c.push(d),c.slice(0,o).forEach((l,f)=>this.text(f===o-1&&c.length>o?l+"…":l,t,i+f*a,r,u,550,"left",un,s))}rule(e,t,i,s=We.edge){const r=this.ctx;r.fillStyle=s,r.fillRect(e,t,i,1)}button(e,t,i={}){this.hits.push({...e,...t});const s=this.pointer,r=s.x/this.scale,u=s.y/this.scale,a=!e.disabled&&r>=t.x&&r<t.x+t.w&&u>=t.y&&u<t.y+t.h,o=!!(e.selected||i.active),c=this.focused===e.id,d=e.disabled?"rgba(20,29,36,.76)":i.primary?a?"#ffda92":We.amber:o?"rgba(29,74,87,.96)":a?"rgba(31,52,63,.96)":"rgba(13,24,32,.91)",l=c?We.amber:o?We.cyan:a?We.ice:We.edge,f=e.disabled?"#a0aab0":i.primary?We.ink:o?We.ice:We.white;this.panel(t,d,l,7),c&&this.rule(t.x+8,t.y+t.h-3,t.w-16,We.amber),i.draw?i.draw(f):this.text(i.text??e.label,t.x+t.w/2,t.y+t.h/2,i.size??14,f,i.primary?850:650,"center",un,t.w-14)}shade(e,t,i,s){const r=this.ctx;if(i&&!s){const o=r.createLinearGradient(0,0,e*.69,0);o.addColorStop(0,"rgba(5,10,16,.96)"),o.addColorStop(.49,"rgba(5,10,16,.76)"),o.addColorStop(1,"rgba(5,10,16,0)"),r.fillStyle=o,r.fillRect(0,0,e,t)}const u=r.createLinearGradient(0,0,0,i?144:166);u.addColorStop(0,"rgba(4,10,14,.91)"),u.addColorStop(1,"rgba(4,10,14,0)"),r.fillStyle=u,r.fillRect(0,0,e,i?144:166);const a=r.createLinearGradient(0,t-(i?248:215),0,t);a.addColorStop(0,"rgba(4,10,14,0)"),a.addColorStop(1,"rgba(4,10,14,.96)"),r.fillStyle=a,r.fillRect(0,t-(i?248:215),e,i?248:215)}garage(e,t,i){const s=t<795,r=e.race.course,u=s?15:34;this.shade(t,i,!0,s),this.text("DIGGITY.",u,36,s?32:39,We.white,950,"left",un,void 0,!0),this.rule(u+2,58,s?29:39,We.cyan);const a=s?91:108;this.button({id:"sound",label:e.muted?"Sound off":"Sound on",selected:!e.muted},Dt(t-u-a,21,a,34),{text:e.muted?"Sound off":"Sound on",size:13});const o=e.wins+" "+(e.wins===1?"WIN":"WINS");!s||t>=415?this.text(o,t-u-a-13,38,12,We.amber,750,"right",Gt):this.text(o,t-u,82,11,We.amber,750,"right",Gt);const c=s?u:Math.max(190,t*.215),d=s?68:20;if(this.button({id:"setup",label:"Race setup",selected:e.tab==="setup"},Dt(c,d,s?106:132,s?34:37)),this.button({id:"toppings",label:"Toppings",selected:e.tab==="toppings"},Dt(c+(s?112:139),d,s?99:119,s?34:37)),s?this.compactGarage(e,t,i,u):this.desktopGarage(e,t,i,u),!s){this.text("WASD / ARROWS  Drive     SPACE  Brake     L-SHIFT  Boost     E  Fire",u,i-18,11,We.muted,600,"left",Gt);const l=r===wt?"DUEL  /  1V1":wa+" LAPS  /  1V1";this.text(l,t-u,i-18,11,We.cyan,750,"right",Gt)}}choices(e,t,i,s){const r=(s-7)/2;this.text("OPPONENT",t,i,11,We.muted,750,"left",Gt),this.button({id:"solo",label:"Bot opponent",selected:e.mode==="solo",disabled:e.busy},Dt(t,i+15,r,38),{text:"Bot opponent",size:13}),this.button({id:"friend",label:"Online 1v1",selected:e.mode==="friend",disabled:e.busy},Dt(t+r+7,i+15,r,38),{size:13}),this.text("DRIVETRAIN",t,i+72,11,We.muted,750,"left",Gt),this.button({id:"front",label:"Front-wheel drive",selected:!e.rear,disabled:e.ready},Dt(t,i+87,r,38),{text:"Front-wheel",size:13}),this.button({id:"rear",label:"Rear-wheel drive",selected:e.rear,disabled:e.ready},Dt(t+r+7,i+87,r,38),{text:"Rear-wheel",size:13})}available(e,t,i,s,r,u){const o=(s-(r-1)*6)/r;for(const[c,d]of In.entries()){const l=Math.floor(c/r),f=c%r,h=Dt(t+f*(o+6),i+l*(u+5),o,u),p=e.wins<d.wins;this.button({id:`topping-${c}`,label:d.name+(p?", "+d.wins+" wins to unlock":""),selected:e.topping===c,disabled:p||e.ready},h,{draw:v=>{const m=this.ctx;m.fillStyle=QM(d.color),m.beginPath(),m.arc(h.x+17,h.y+h.h/2,6,0,Math.PI*2),m.fill(),this.text(d.name,h.x+31,h.y+h.h/2-7,13,v,730,"left",un,h.w-36),this.text(p?d.wins+" "+(d.wins===1?"win":"wins")+" to unlock":d.weapon.name,h.x+31,h.y+h.h/2+9,10,p?We.muted:We.cyan,550,"left",un,h.w-36)}})}}desktopGarage(e,t,i,s){const r=e.race.course,u=wn[r],a=Math.min(t*.3,328),o=115;this.text(e.tab==="setup"?u.name:"Toppings",s,o+37,vt(t*.045,35,62),We.white,900,"left",un,a+35,!0),this.text(e.tab==="setup"?u.surface.toUpperCase():In[e.topping].name.toUpperCase(),s,o+80,12,We.cyan,750,"left",Gt),this.rule(s,o+103,a),e.tab==="setup"?(this.multiline(u.description,s,o+129,a-3,14,We.muted,18,3),this.choices(e,s,o+182,a)):this.available(e,s,o+119,a,1,41);const c=Dt(s,i-86,a,42);this.actions(e,c);const d=s+a+31;this.text("SELECT COURSE",d,i-139,11,We.cyan,750,"left",Gt),this.courses(e,d,i-121,t-d-s,4,78)}compactGarage(e,t,i,s){const r=wn[e.race.course];this.text(r.name,s,130,29,We.white,900,"left",un,t-2*s,!0),this.text(r.surface.toUpperCase(),s,154,11,We.cyan,750,"left",Gt);const u=Dt(s,i-52,t-2*s,40),a=i-(e.invite?386:350);this.panel(Dt(8,a-15,t-16,358),"rgba(7,13,20,.88)",We.edge,9),e.tab==="setup"?(this.choices(e,s,a,t-2*s),this.text("SELECT COURSE",s,a+142,11,We.cyan,750,"left",Gt),this.courses(e,s,a+158,t-2*s,2,43)):(this.text("EQUIP A TOPPING",s,a+8,11,We.cyan,750,"left",Gt),this.available(e,s,a+25,t-2*s,2,48),this.text(In[e.topping].weapon.name,s,a+200,16,We.white,750)),this.actions(e,u)}actions(e,t){const i=Math.min(92,t.w*.29);if(e.network){const s=t.y-(e.invite?48:20);this.multiline(e.network,t.x,s,t.w,12,We.ice,14,e.invite?1:2)}e.invite&&this.button({id:"invite",label:e.inviteLabel},Dt(t.x,t.y-29,t.w,24),{size:12}),this.button({id:"start",label:e.primary,disabled:!!(e.error||e.busy&&!e.connected)},Dt(t.x,t.y,t.w-(e.busy?i+6:0),t.h),{primary:!0,size:16}),e.busy&&this.button({id:"leave",label:"Disconnect"},Dt(t.x+t.w-i,t.y,i,t.h),{text:e.connected?"Disconnect":"Cancel",size:12})}courses(e,t,i,s,r,u){const o=(s-7*(r-1))/r;for(const[c,d]of wn.entries()){const l=Dt(t+c%r*(o+7),i+Math.floor(c/r)*(u+5),o,u);this.button({id:`course-${c}`,label:d.name,selected:e.race.course===c,disabled:!e.canSelectCourse},l,{draw:f=>{const h=u<60,p=h?30:44;this.map(Dt(l.x+9,l.y+7,p,h?27:34),c,e.race.terrainSeed);const v=h?l.x+47:l.x+9;this.text(d.name,v,h?l.y+16:l.y+52,h?13:14,f,760,"left",un,l.x+l.w-v-5),this.text(d.surface,v,h?l.y+31:l.y+67,10,We.muted,550,"left",un,l.x+l.w-v-5)}})}}map(e,t,i,s){const r=this.ctx,u=t===wt,a=c=>e.x+e.w/2+c*(u?e.w/(hi*2.12):e.w/(35*Sn)),o=c=>e.y+e.h/2+c*(u?e.h/(hi*2.12):e.h/(24*Sn));if(r.strokeStyle=We.cyan,r.lineWidth=s?2.1:1.45,r.lineJoin="round",r.beginPath(),u)if(r.ellipse(a(0),o(0),e.w/2.12,e.h/2.12,0,0,Math.PI*2),r.stroke(),s){if(this.reliefSeed!==i){this.reliefSeed=i,this.relief=[];for(let c=-26;c<=26;c+=5.2)for(let d=-26;d<=26;d+=5.2)Math.hypot(c,d)*It<hi&&this.relief.push({x:c*It,z:d*It,height:Yt(i,c*It,d*It)/It})}for(const c of this.relief)r.fillStyle="rgba(158,211,221,"+vt((c.height+2)/33,0,.6)+")",r.fillRect(a(c.x)-1.8,o(c.z)-1.8,3.6,3.6)}else r.beginPath(),r.moveTo(a(-20*It),o(11*It)),r.lineTo(a(-9*It),o(-9*It)),r.lineTo(a(-3*It),o(It)),r.lineTo(a(8*It),o(-18*It)),r.lineTo(a(21*It),o(13*It)),r.stroke();else Tu[t].forEach((d,l)=>l?r.lineTo(a(d.x),o(d.z)):r.moveTo(a(d.x),o(d.z))),r.closePath(),r.stroke();s&&s.race.cars.forEach((c,d)=>{r.fillStyle=d===s.localId?We.amber:We.red,r.beginPath(),r.arc(a(c.x),o(c.z),4,0,Math.PI*2),r.fill()})}race(e,t,i){const{race:s,localId:r}=e,u=s.cars[r],a=s.course===wt,o=t<700,c=o?13:30;this.shade(t,i,!1,o);const d=a?"ROUND "+s.round+" / "+op:"LAP "+u.weaponLap+" / "+wa,l=a?s.score[r]+"–"+s.score[1-r]:u.progress>=s.cars[1-r].progress?"1 / 2":"2 / 2";this.text(a?"SCORE":"POSITION",c,27,11,We.cyan,750,"left",Gt),this.text(l,c-1,57,o?30:37,We.white,900,"left",un,void 0,!0),this.text(d,t/2,26,12,We.cyan,750,"center",Gt),this.text(Hf(s),t/2,55,o?23:29,We.white,780,"center",Gt),this.button({id:"leave",label:e.connected?"Disconnect":a?"Quit duel":"Quit race"},Dt(t-c-(o?82:105),20,o?82:105,34),{text:"Exit",size:13}),o||(this.text(wn[s.course].name,c,85,14,We.white,720),e.ping!==void 0&&this.text(e.ping+" ms",t-c,70,11,We.muted,650,"right",Gt));const f=o?80:128,h=o?68:99,p=o?106:158,v=i-(e.touch?98:23);if(this.panel(Dt(c,v-h-12,f+16,h+12),"rgba(9,18,26,.75)",We.edge,10),this.map(Dt(c+8,v-h-6,f,h),s.course,s.terrainSeed,e),this.gauge(e,t-c-p/2,v-p/2+6,p/2),o?this.text(ea(e)==="Ready"?"TOPPING READY":"TOPPING "+ea(e).toUpperCase(),t/2,82,10,We.ice,650,"center",Gt):this.text(In[u.topping].weapon.name+"   ·   "+ea(e),t/2,i-26,13,We.ice,650,"center"),s.phase==="countdown"){const m=Math.max(1,Math.ceil((180-s.courseTime)/60));this.banner(String(m),a?"LUNAR DUEL":wn[s.course].name.toUpperCase(),t,i)}else s.phase==="roundEnd"?this.banner(s.roundWinner===null?"Round tied":s.roundWinner===r?"Round won":"Round lost","ROUND "+s.round,t,i):s.phase==="finished"?this.results(e,t,i):u.fallTicks&&this.banner("Recovering","",t,i);e.touch&&s.phase==="race"&&this.touchButtons(e,t,i)}gauge(e,t,i,s){const r=this.ctx,u=e.race.cars[e.localId],a=Ah(Math.hypot(u.vx,u.vz)),o=Math.PI*.78,c=Math.PI*1.44,d=e.race.course===wt?Ah(rp):5.4;r.beginPath(),r.arc(t,i,s,0,Math.PI*2),r.fillStyle="rgba(9,18,26,.77)",r.fill();for(let f=0;f<=20;f++){const h=o+f/20*c,p=f/20<=a/d,v=f%5===0;r.strokeStyle=p?f>16?We.amber:We.cyan:"rgba(211,234,237,.36)",r.lineWidth=v?2.2:1,r.beginPath(),r.moveTo(t+Math.cos(h)*(s-7),i+Math.sin(h)*(s-7)),r.lineTo(t+Math.cos(h)*(s-(v?19:13)),i+Math.sin(h)*(s-(v?19:13))),r.stroke()}const l=u.boostTicks?u.boostTicks/36:1-u.boostCooldown/150;r.beginPath(),r.arc(t,i,s-25,o,o+c*vt(l,0,1)),r.strokeStyle=u.boostTicks?We.amber:We.cyan,r.lineWidth=2,r.stroke(),this.text(a.toFixed(1),t,i-3,s*.57,We.white,900,"center",un,void 0,!0),this.text("KM/H",t,i+s*.3,10,We.ice,750,"center",Gt),this.text(u.boostTicks?"BOOST":u.boostCooldown?"CHARGING":"BOOST READY",t,i+s*.77,9,We.amber,750,"center",Gt,s*1.5)}banner(e,t,i,s){const r=e.length===1,u=r?Math.min(136,i*.26):Math.min(45,i*.105),a=r?132:Math.min(365,i-32),o=r?148:89,c=Dt((i-a)/2,s*.45-o/2,a,o);this.panel(c,"rgba(7,18,26,.75)",We.edge,13),this.text(e,i/2,c.y+o*(r?.47:.52),u,We.white,900,"center",un,a-12,!0),t&&this.text(t,i/2,c.y+o-12,10,We.amber,750,"center",Gt,a-13)}results(e,t,i){const{race:s,localId:r}=e,u=s.course===wt,a=s.winner===r,o=Math.min(460,t-28),c=(t-o)/2,d=(i-198)/2;this.panel(Dt(c,d,o,198),"rgba(7,15,23,.95)",We.cyan,13),this.text(wn[s.course].name.toUpperCase(),c+23,d+26,12,We.cyan,750,"left",Gt),this.text(s.winner===null?"Duel tied":a?"You win!":u?"Duel lost":"Second place",c+23,d+72,vt(t*.09,30,49),We.white,900,"left",un,o-44,!0);const l=u?"Final score "+s.score[r]+"–"+s.score[1-r]:"Race time "+Hf(s);this.text(e.unlocked?"Unlocked "+e.unlocked:l,c+23,d+113,15,We.amber,680,"left",un,o-44);const f=d+144,h=o-44;e.guest||this.button({id:"next",label:"Next course",disabled:!e.mayReturn},Dt(c+22,f,(h-7)/2,37),{primary:!0}),this.button({id:"garage",label:"Back to garage",disabled:!e.mayReturn},Dt(e.guest?c+22:c+22+(h+7)/2,f,e.guest?h:(h-7)/2,37))}touchButtons(e,t,i){const s=Math.min(51,(t-65)/6),r=i-s-14,u=[["left","Steer left","‹",12,r],["right","Steer right","›",18+s,r],["down","Reverse","Rev",t-18-s*3,r],["brake","Brake","Brake",t-13-s*2,r],["up","Accelerate","Gas",t-8-s,r],["boost","Boost","Boost",t-13-s*2,r-s-6],["fire","Fire topping","Fire",t-8-s,r-s-6]];for(const[a,o,c,d,l]of u)this.button({id:`drive-${a}`,label:o,drive:a,disabled:a==="fire"&&ea(e)!=="Ready"},Dt(d,l,s,s),{text:c,size:a==="left"||a==="right"?25:11,active:e.driving(a)})}}function tS(){return{credentialsUrl:"",policy:"all"}}function em(n){if(!Array.isArray(n)||n.length>16)throw new Error("Invalid relay configuration.");return n.map(e=>{if(!e||typeof e!="object")throw new Error("Invalid relay configuration.");const t=e,i=Array.isArray(t.urls)?t.urls:[t.urls];if(!i.length||i.length>16||i.some(u=>typeof u!="string"||u.length>512||!/^(?:stun|stuns|turn|turns):[a-zA-Z0-9.\[\]:-]+(?:\?transport=(?:udp|tcp))?$/.test(u)))throw new Error("Invalid relay configuration.");const s=i.filter(u=>!/:53(?:\?|$)/.test(u)),r=s.some(u=>/^turns?:/.test(u));if(r&&(typeof t.username!="string"||!t.username||t.username.length>4096||typeof t.credential!="string"||!t.credential||t.credential.length>4096))throw new Error("Invalid relay credentials.");return{urls:s,...r?{username:t.username,credential:t.credential}:{}}}).filter(e=>e.urls.length>0)}function tm(n){return n.some(e=>(Array.isArray(e.urls)?e.urls:[e.urls]).some(t=>/^turns?:/.test(t)))}async function nS(n,e,t,i=fetch){const s=new URL(n);if(s.username||s.password||s.protocol!=="https:"&&!(s.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(s.hostname)))throw new Error("Relay credentials require an HTTPS endpoint.");if(!e)throw new Error("Connection verification is required.");const r=Date.now(),u=AbortSignal.timeout(12e3),a=await i(s.href,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:e}),credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.any([t,u])});if(!a.ok)throw new Error(a.status===429?"Too many connection attempts. Wait a minute and try again.":a.status===403?"Connection verification failed. Please try again.":"The relay credential service is unavailable. Please try again.");const o=await a.json(),c=em(o.iceServers),d=Number(o.ttlSeconds);if(!tm(c)||!Number.isInteger(d)||d<600||d>3600)throw new Error("Invalid relay configuration.");const l=r+d*1e3-3e4;if(l<=Date.now())throw new Error("Relay credentials expired. Please reconnect.");return{iceServers:c,expiresAt:l}}function iS(n){let e,t;if(n.forEach(r=>{r.type==="transport"&&r.selectedCandidatePairId&&(e=r.selectedCandidatePairId)}),e&&(t=n.get(e)),t||n.forEach(r=>{r.type==="candidate-pair"&&r.state==="succeeded"&&r.nominated&&(t=r)}),!t)return"unknown";const i=t,s=[n.get(i.localCandidateId??""),n.get(i.remoteCandidateId??"")];return s.some(r=>(r==null?void 0:r.candidateType)==="relay")?"relay":s.some(Boolean)?"direct":"unknown"}var tc={exports:{}},Gf;function sS(){return Gf||(Gf=1,(function(n,e){(function(i,s){n.exports=s()})(self,()=>(()=>{var t={"./node_modules/event-lite/event-lite.js":(u=>{/**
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
 */function a(){if(!(this instanceof a))return new a}(function(o){u.exports=o;var c="listeners",d={on:f,once:h,off:p,emit:v};l(o.prototype),o.mixin=l;function l(g){for(var _ in d)g[_]=d[_];return g}function f(g,_){return m(this,g).push(_),this}function h(g,_){var y=this;return x.originalListener=_,m(y,g).push(x),y;function x(){p.call(y,g,x),_.apply(this,arguments)}}function p(g,_){var y=this,x;if(!arguments.length)delete y[c];else if(_){if(x=m(y,g,!0),x){if(x=x.filter(E),!x.length)return p.call(y,g);y[c][g]=x}}else if(x=y[c],x&&(delete x[g],!Object.keys(x).length))return p.call(y);return y;function E(S){return S!==_&&S.originalListener!==_}}function v(g,_){var y=this,x=m(y,g,!0);if(!x)return!1;var E=arguments.length;if(E===1)x.forEach(w);else if(E===2)x.forEach(R);else{var S=Array.prototype.slice.call(arguments,1);x.forEach(P)}return!!x.length;function w(b){b.call(y)}function R(b){b.call(y,_)}function P(b){b.apply(y,S)}}function m(g,_,y){if(!(y&&!g[c])){var x=g[c]||(g[c]={});return x[_]||(x[_]=[])}}})(a)}),"./node_modules/ieee754/index.js":((u,a)=>{a.read=function(o,c,d,l,f){var h,p,v=f*8-l-1,m=(1<<v)-1,g=m>>1,_=-7,y=d?f-1:0,x=d?-1:1,E=o[c+y];for(y+=x,h=E&(1<<-_)-1,E>>=-_,_+=v;_>0;h=h*256+o[c+y],y+=x,_-=8);for(p=h&(1<<-_)-1,h>>=-_,_+=l;_>0;p=p*256+o[c+y],y+=x,_-=8);if(h===0)h=1-g;else{if(h===m)return p?NaN:(E?-1:1)*(1/0);p=p+Math.pow(2,l),h=h-g}return(E?-1:1)*p*Math.pow(2,h-l)},a.write=function(o,c,d,l,f,h){var p,v,m,g=h*8-f-1,_=(1<<g)-1,y=_>>1,x=f===23?Math.pow(2,-24)-Math.pow(2,-77):0,E=l?0:h-1,S=l?1:-1,w=c<0||c===0&&1/c<0?1:0;for(c=Math.abs(c),isNaN(c)||c===1/0?(v=isNaN(c)?1:0,p=_):(p=Math.floor(Math.log(c)/Math.LN2),c*(m=Math.pow(2,-p))<1&&(p--,m*=2),p+y>=1?c+=x/m:c+=x*Math.pow(2,1-y),c*m>=2&&(p++,m/=2),p+y>=_?(v=0,p=_):p+y>=1?(v=(c*m-1)*Math.pow(2,f),p=p+y):(v=c*Math.pow(2,y-1)*Math.pow(2,f),p=0));f>=8;o[d+E]=v&255,E+=S,v/=256,f-=8);for(p=p<<f|v,g+=f;g>0;o[d+E]=p&255,E+=S,p/=256,g-=8);o[d+E-S]|=w*128}}),"./node_modules/int64-buffer/int64-buffer.js":(function(u,a){(function(o){var c="undefined",d=c!==typeof Buffer&&Buffer,l=c!==typeof Uint8Array&&Uint8Array,f=c!==typeof ArrayBuffer&&ArrayBuffer,h=[0,0,0,0,0,0,0,0],p=Array.isArray||O,v=4294967296,m=16777216,g;_("Uint64BE",!0,!0),_("Int64BE",!0,!1),_("Uint64LE",!1,!0),_("Int64LE",!1,!1);function _(U,C,D){var F=C?0:4,z=C?4:0,G=C?0:3,ae=C?1:2,oe=C?2:1,ee=C?3:0,ue=C?P:M,se=C?b:A,ce=re.prototype,k="is"+U,X="_"+k;return ce.buffer=void 0,ce.offset=0,ce[X]=!0,ce.toNumber=N,ce.toString=T,ce.toJSON=N,ce.toArray=y,d&&(ce.toBuffer=x),l&&(ce.toArrayBuffer=E),re[k]=he,o[U]=re,re;function re(Y,Z,te,Q){return this instanceof re?ve(this,Y,Z,te,Q):new re(Y,Z,te,Q)}function he(Y){return!!(Y&&Y[X])}function ve(Y,Z,te,Q,L){if(l&&f&&(Z instanceof f&&(Z=new l(Z)),Q instanceof f&&(Q=new l(Q))),!Z&&!te&&!Q&&!g){Y.buffer=R(h,0);return}if(!S(Z,te)){var I=g||Array;L=te,Q=Z,te=0,Z=new I(8)}Y.buffer=Z,Y.offset=te|=0,c!==typeof Q&&(typeof Q=="string"?B(Z,te,Q,L||10):S(Q,L)?w(Z,te,Q,L):typeof L=="number"?(K(Z,te+F,Q),K(Z,te+z,L)):Q>0?ue(Z,te,Q):Q<0?se(Z,te,Q):w(Z,te,h,0))}function B(Y,Z,te,Q){var L=0,I=te.length,j=0,ie=0;te[0]==="-"&&L++;for(var de=L;L<I;){var pe=parseInt(te[L++],Q);if(!(pe>=0))break;ie=ie*Q+pe,j=j*Q+Math.floor(ie/v),ie%=v}de&&(j=~j,ie?ie=v-ie:j++),K(Y,Z+F,j),K(Y,Z+z,ie)}function N(){var Y=this.buffer,Z=this.offset,te=$(Y,Z+F),Q=$(Y,Z+z);return D||(te|=0),te?te*v+Q:Q}function T(Y){var Z=this.buffer,te=this.offset,Q=$(Z,te+F),L=$(Z,te+z),I="",j=!D&&Q&2147483648;for(j&&(Q=~Q,L=v-L),Y=Y||10;;){var ie=Q%Y*v+L;if(Q=Math.floor(Q/Y),L=Math.floor(ie/Y),I=(ie%Y).toString(Y)+I,!Q&&!L)break}return j&&(I="-"+I),I}function K(Y,Z,te){Y[Z+ee]=te&255,te=te>>8,Y[Z+oe]=te&255,te=te>>8,Y[Z+ae]=te&255,te=te>>8,Y[Z+G]=te&255}function $(Y,Z){return Y[Z+G]*m+(Y[Z+ae]<<16)+(Y[Z+oe]<<8)+Y[Z+ee]}}function y(U){var C=this.buffer,D=this.offset;return g=null,U!==!1&&D===0&&C.length===8&&p(C)?C:R(C,D)}function x(U){var C=this.buffer,D=this.offset;if(g=d,U!==!1&&D===0&&C.length===8&&Buffer.isBuffer(C))return C;var F=new d(8);return w(F,0,C,D),F}function E(U){var C=this.buffer,D=this.offset,F=C.buffer;if(g=l,U!==!1&&D===0&&F instanceof f&&F.byteLength===8)return F;var z=new l(8);return w(z,0,C,D),z.buffer}function S(U,C){var D=U&&U.length;return C|=0,D&&C+8<=D&&typeof U[C]!="string"}function w(U,C,D,F){C|=0,F|=0;for(var z=0;z<8;z++)U[C++]=D[F++]&255}function R(U,C){return Array.prototype.slice.call(U,C,C+8)}function P(U,C,D){for(var F=C+8;F>C;)U[--F]=D&255,D/=256}function b(U,C,D){var F=C+8;for(D++;F>C;)U[--F]=-D&255^255,D/=256}function M(U,C,D){for(var F=C+8;C<F;)U[C++]=D&255,D/=256}function A(U,C,D){var F=C+8;for(D++;C<F;)U[C++]=-D&255^255,D/=256}function O(U){return!!U&&Object.prototype.toString.call(U)=="[object Array]"}})(typeof a.nodeName!="string"?a:this||{})}),"./node_modules/msgpack-lite/lib/browser.js":((u,a,o)=>{a.encode=o("./node_modules/msgpack-lite/lib/encode.js").encode,a.decode=o("./node_modules/msgpack-lite/lib/decode.js").decode,a.Encoder=o("./node_modules/msgpack-lite/lib/encoder.js").Encoder,a.Decoder=o("./node_modules/msgpack-lite/lib/decoder.js").Decoder,a.createCodec=o("./node_modules/msgpack-lite/lib/ext.js").createCodec,a.codec=o("./node_modules/msgpack-lite/lib/codec.js").codec}),"./node_modules/msgpack-lite/lib/buffer-global.js":(function(u){u.exports=a(typeof Buffer<"u"&&Buffer)||a(this.Buffer)||a(typeof window<"u"&&window.Buffer)||this.Buffer;function a(o){return o&&o.isBuffer&&o}}),"./node_modules/msgpack-lite/lib/buffer-lite.js":((u,a)=>{a.copy=d,a.toString=c,a.write=o;function o(l,f){for(var h=this,p=f||(f|=0),v=l.length,m=0,g=0;g<v;)m=l.charCodeAt(g++),m<128?h[p++]=m:m<2048?(h[p++]=192|m>>>6,h[p++]=128|m&63):m<55296||m>57343?(h[p++]=224|m>>>12,h[p++]=128|m>>>6&63,h[p++]=128|m&63):(m=(m-55296<<10|l.charCodeAt(g++)-56320)+65536,h[p++]=240|m>>>18,h[p++]=128|m>>>12&63,h[p++]=128|m>>>6&63,h[p++]=128|m&63);return p-f}function c(l,f,h){var p=this,v=f|0;h||(h=p.length);for(var m="",g=0;v<h;){if(g=p[v++],g<128){m+=String.fromCharCode(g);continue}(g&224)===192?g=(g&31)<<6|p[v++]&63:(g&240)===224?g=(g&15)<<12|(p[v++]&63)<<6|p[v++]&63:(g&248)===240&&(g=(g&7)<<18|(p[v++]&63)<<12|(p[v++]&63)<<6|p[v++]&63),g>=65536?(g-=65536,m+=String.fromCharCode((g>>>10)+55296,(g&1023)+56320)):m+=String.fromCharCode(g)}return m}function d(l,f,h,p){var v;h||(h=0),!p&&p!==0&&(p=this.length),f||(f=0);var m=p-h;if(l===this&&h<f&&f<p)for(v=m-1;v>=0;v--)l[v+f]=this[v+h];else for(v=0;v<m;v++)l[v+f]=this[v+h];return m}}),"./node_modules/msgpack-lite/lib/bufferish-array.js":((u,a,o)=>{var c=o("./node_modules/msgpack-lite/lib/bufferish.js"),d=u.exports=l(0);d.alloc=l,d.concat=c.concat,d.from=f;function l(h){return new Array(h)}function f(h){if(!c.isBuffer(h)&&c.isView(h))h=c.Uint8Array.from(h);else if(c.isArrayBuffer(h))h=new Uint8Array(h);else{if(typeof h=="string")return c.from.call(d,h);if(typeof h=="number")throw new TypeError('"value" argument must not be a number')}return Array.prototype.slice.call(h)}}),"./node_modules/msgpack-lite/lib/bufferish-buffer.js":((u,a,o)=>{var c=o("./node_modules/msgpack-lite/lib/bufferish.js"),d=c.global,l=u.exports=c.hasBuffer?f(0):[];l.alloc=c.hasBuffer&&d.alloc||f,l.concat=c.concat,l.from=h;function f(p){return new d(p)}function h(p){if(!c.isBuffer(p)&&c.isView(p))p=c.Uint8Array.from(p);else if(c.isArrayBuffer(p))p=new Uint8Array(p);else{if(typeof p=="string")return c.from.call(l,p);if(typeof p=="number")throw new TypeError('"value" argument must not be a number')}return d.from&&d.from.length!==1?d.from(p):new d(p)}}),"./node_modules/msgpack-lite/lib/bufferish-proto.js":((u,a,o)=>{var c=o("./node_modules/msgpack-lite/lib/buffer-lite.js");a.copy=p,a.slice=v,a.toString=m,a.write=g("write");var d=o("./node_modules/msgpack-lite/lib/bufferish.js"),l=d.global,f=d.hasBuffer&&"TYPED_ARRAY_SUPPORT"in l,h=f&&!l.TYPED_ARRAY_SUPPORT;function p(_,y,x,E){var S=d.isBuffer(this),w=d.isBuffer(_);if(S&&w)return this.copy(_,y,x,E);if(!h&&!S&&!w&&d.isView(this)&&d.isView(_)){var R=x||E!=null?v.call(this,x,E):this;return _.set(R,y),R.length}else return c.copy.call(this,_,y,x,E)}function v(_,y){var x=this.slice||!h&&this.subarray;if(x)return x.call(this,_,y);var E=d.alloc.call(this,y-_);return p.call(this,E,0,_,y),E}function m(_,y,x){var E=!f&&d.isBuffer(this)?this.toString:c.toString;return E.apply(this,arguments)}function g(_){return y;function y(){var x=this[_]||c[_];return x.apply(this,arguments)}}}),"./node_modules/msgpack-lite/lib/bufferish-uint8array.js":((u,a,o)=>{var c=o("./node_modules/msgpack-lite/lib/bufferish.js"),d=u.exports=c.hasArrayBuffer?l(0):[];d.alloc=l,d.concat=c.concat,d.from=f;function l(h){return new Uint8Array(h)}function f(h){if(c.isView(h)){var p=h.byteOffset,v=h.byteLength;h=h.buffer,h.byteLength!==v&&(h.slice?h=h.slice(p,p+v):(h=new Uint8Array(h),h.byteLength!==v&&(h=Array.prototype.slice.call(h,p,p+v))))}else{if(typeof h=="string")return c.from.call(d,h);if(typeof h=="number")throw new TypeError('"value" argument must not be a number')}return new Uint8Array(h)}}),"./node_modules/msgpack-lite/lib/bufferish.js":((u,a,o)=>{var c=a.global=o("./node_modules/msgpack-lite/lib/buffer-global.js"),d=a.hasBuffer=c&&!!c.isBuffer,l=a.hasArrayBuffer=typeof ArrayBuffer<"u",f=a.isArray=o("../node_modules/isarray/index.js");a.isArrayBuffer=l?w:b;var h=a.isBuffer=d?c.isBuffer:b,p=a.isView=l?ArrayBuffer.isView||M("ArrayBuffer","buffer"):b;a.alloc=x,a.concat=E,a.from=y;var v=a.Array=o("./node_modules/msgpack-lite/lib/bufferish-array.js"),m=a.Buffer=o("./node_modules/msgpack-lite/lib/bufferish-buffer.js"),g=a.Uint8Array=o("./node_modules/msgpack-lite/lib/bufferish-uint8array.js"),_=a.prototype=o("./node_modules/msgpack-lite/lib/bufferish-proto.js");function y(A){return typeof A=="string"?R.call(this,A):P(this).from(A)}function x(A){return P(this).alloc(A)}function E(A,O){O||(O=0,Array.prototype.forEach.call(A,F));var U=this!==a&&this||A[0],C=x.call(U,O),D=0;return Array.prototype.forEach.call(A,z),C;function F(G){O+=G.length}function z(G){D+=_.copy.call(G,C,D)}}var S=M("ArrayBuffer");function w(A){return A instanceof ArrayBuffer||S(A)}function R(A){var O=A.length*3,U=x.call(this,O),C=_.write.call(U,A);return O!==C&&(U=_.slice.call(U,0,C)),U}function P(A){return h(A)?m:p(A)?g:f(A)?v:d?m:l?g:v}function b(){return!1}function M(A,O){return A="[object "+A+"]",function(U){return U!=null&&{}.toString.call(O?U[O]:U)===A}}}),"./node_modules/msgpack-lite/lib/codec-base.js":((u,a,o)=>{var c=o("../node_modules/isarray/index.js");a.createCodec=m,a.install=f,a.filter=v;var d=o("./node_modules/msgpack-lite/lib/bufferish.js");function l(g){if(!(this instanceof l))return new l(g);this.options=g,this.init()}l.prototype.init=function(){var g=this.options;return g&&g.uint8array&&(this.bufferish=d.Uint8Array),this};function f(g){for(var _ in g)l.prototype[_]=h(l.prototype[_],g[_])}function h(g,_){return g&&_?y:g||_;function y(){return g.apply(this,arguments),_.apply(this,arguments)}}function p(g){return g=g.slice(),function(y){return g.reduce(_,y)};function _(y,x){return x(y)}}function v(g){return c(g)?p(g):g}function m(g){return new l(g)}a.preset=m({preset:!0})}),"./node_modules/msgpack-lite/lib/codec.js":((u,a,o)=>{o("./node_modules/msgpack-lite/lib/read-core.js"),o("./node_modules/msgpack-lite/lib/write-core.js"),a.codec={preset:o("./node_modules/msgpack-lite/lib/codec-base.js").preset}}),"./node_modules/msgpack-lite/lib/decode-buffer.js":((u,a,o)=>{a.DecodeBuffer=l;var c=o("./node_modules/msgpack-lite/lib/read-core.js").preset,d=o("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexDecoder;d.mixin(l.prototype);function l(f){if(!(this instanceof l))return new l(f);if(f&&(this.options=f,f.codec)){var h=this.codec=f.codec;h.bufferish&&(this.bufferish=h.bufferish)}}l.prototype.codec=c,l.prototype.fetch=function(){return this.codec.decode(this)}}),"./node_modules/msgpack-lite/lib/decode.js":((u,a,o)=>{a.decode=d;var c=o("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function d(l,f){var h=new c(f);return h.write(l),h.read()}}),"./node_modules/msgpack-lite/lib/decoder.js":((u,a,o)=>{a.Decoder=l;var c=o("./node_modules/event-lite/event-lite.js"),d=o("./node_modules/msgpack-lite/lib/decode-buffer.js").DecodeBuffer;function l(f){if(!(this instanceof l))return new l(f);d.call(this,f)}l.prototype=new d,c.mixin(l.prototype),l.prototype.decode=function(f){arguments.length&&this.write(f),this.flush()},l.prototype.push=function(f){this.emit("data",f)},l.prototype.end=function(f){this.decode(f),this.emit("end")}}),"./node_modules/msgpack-lite/lib/encode-buffer.js":((u,a,o)=>{a.EncodeBuffer=l;var c=o("./node_modules/msgpack-lite/lib/write-core.js").preset,d=o("./node_modules/msgpack-lite/lib/flex-buffer.js").FlexEncoder;d.mixin(l.prototype);function l(f){if(!(this instanceof l))return new l(f);if(f&&(this.options=f,f.codec)){var h=this.codec=f.codec;h.bufferish&&(this.bufferish=h.bufferish)}}l.prototype.codec=c,l.prototype.write=function(f){this.codec.encode(this,f)}}),"./node_modules/msgpack-lite/lib/encode.js":((u,a,o)=>{a.encode=d;var c=o("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function d(l,f){var h=new c(f);return h.write(l),h.read()}}),"./node_modules/msgpack-lite/lib/encoder.js":((u,a,o)=>{a.Encoder=l;var c=o("./node_modules/event-lite/event-lite.js"),d=o("./node_modules/msgpack-lite/lib/encode-buffer.js").EncodeBuffer;function l(f){if(!(this instanceof l))return new l(f);d.call(this,f)}l.prototype=new d,c.mixin(l.prototype),l.prototype.encode=function(f){this.write(f),this.emit("data",this.read())},l.prototype.end=function(f){arguments.length&&this.encode(f),this.flush(),this.emit("end")}}),"./node_modules/msgpack-lite/lib/ext-buffer.js":((u,a,o)=>{a.ExtBuffer=d;var c=o("./node_modules/msgpack-lite/lib/bufferish.js");function d(l,f){if(!(this instanceof d))return new d(l,f);this.buffer=c.from(l),this.type=f}}),"./node_modules/msgpack-lite/lib/ext-packer.js":((u,a,o)=>{a.setExtPackers=p;var c=o("./node_modules/msgpack-lite/lib/bufferish.js"),d=c.global,l=c.Uint8Array.from,f,h={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function p(y){y.addExtPacker(14,Error,[_,v]),y.addExtPacker(1,EvalError,[_,v]),y.addExtPacker(2,RangeError,[_,v]),y.addExtPacker(3,ReferenceError,[_,v]),y.addExtPacker(4,SyntaxError,[_,v]),y.addExtPacker(5,TypeError,[_,v]),y.addExtPacker(6,URIError,[_,v]),y.addExtPacker(10,RegExp,[g,v]),y.addExtPacker(11,Boolean,[m,v]),y.addExtPacker(12,String,[m,v]),y.addExtPacker(13,Date,[Number,v]),y.addExtPacker(15,Number,[m,v]),typeof Uint8Array<"u"&&(y.addExtPacker(17,Int8Array,l),y.addExtPacker(18,Uint8Array,l),y.addExtPacker(19,Int16Array,l),y.addExtPacker(20,Uint16Array,l),y.addExtPacker(21,Int32Array,l),y.addExtPacker(22,Uint32Array,l),y.addExtPacker(23,Float32Array,l),typeof Float64Array<"u"&&y.addExtPacker(24,Float64Array,l),typeof Uint8ClampedArray<"u"&&y.addExtPacker(25,Uint8ClampedArray,l),y.addExtPacker(26,ArrayBuffer,l),y.addExtPacker(29,DataView,l)),c.hasBuffer&&y.addExtPacker(27,d,c.from)}function v(y){return f||(f=o("./node_modules/msgpack-lite/lib/encode.js").encode),f(y)}function m(y){return y.valueOf()}function g(y){y=RegExp.prototype.toString.call(y).split("/"),y.shift();var x=[y.pop()];return x.unshift(y.join("/")),x}function _(y){var x={};for(var E in h)x[E]=y[E];return x}}),"./node_modules/msgpack-lite/lib/ext-unpacker.js":((u,a,o)=>{a.setExtUnpackers=h;var c=o("./node_modules/msgpack-lite/lib/bufferish.js"),d=c.global,l,f={name:1,message:1,stack:1,columnNumber:1,fileName:1,lineNumber:1};function h(y){y.addExtUnpacker(14,[p,m(Error)]),y.addExtUnpacker(1,[p,m(EvalError)]),y.addExtUnpacker(2,[p,m(RangeError)]),y.addExtUnpacker(3,[p,m(ReferenceError)]),y.addExtUnpacker(4,[p,m(SyntaxError)]),y.addExtUnpacker(5,[p,m(TypeError)]),y.addExtUnpacker(6,[p,m(URIError)]),y.addExtUnpacker(10,[p,v]),y.addExtUnpacker(11,[p,g(Boolean)]),y.addExtUnpacker(12,[p,g(String)]),y.addExtUnpacker(13,[p,g(Date)]),y.addExtUnpacker(15,[p,g(Number)]),typeof Uint8Array<"u"&&(y.addExtUnpacker(17,g(Int8Array)),y.addExtUnpacker(18,g(Uint8Array)),y.addExtUnpacker(19,[_,g(Int16Array)]),y.addExtUnpacker(20,[_,g(Uint16Array)]),y.addExtUnpacker(21,[_,g(Int32Array)]),y.addExtUnpacker(22,[_,g(Uint32Array)]),y.addExtUnpacker(23,[_,g(Float32Array)]),typeof Float64Array<"u"&&y.addExtUnpacker(24,[_,g(Float64Array)]),typeof Uint8ClampedArray<"u"&&y.addExtUnpacker(25,g(Uint8ClampedArray)),y.addExtUnpacker(26,_),y.addExtUnpacker(29,[_,g(DataView)])),c.hasBuffer&&y.addExtUnpacker(27,g(d))}function p(y){return l||(l=o("./node_modules/msgpack-lite/lib/decode.js").decode),l(y)}function v(y){return RegExp.apply(null,y)}function m(y){return function(x){var E=new y;for(var S in f)E[S]=x[S];return E}}function g(y){return function(x){return new y(x)}}function _(y){return new Uint8Array(y).buffer}}),"./node_modules/msgpack-lite/lib/ext.js":((u,a,o)=>{o("./node_modules/msgpack-lite/lib/read-core.js"),o("./node_modules/msgpack-lite/lib/write-core.js"),a.createCodec=o("./node_modules/msgpack-lite/lib/codec-base.js").createCodec}),"./node_modules/msgpack-lite/lib/flex-buffer.js":((u,a,o)=>{a.FlexDecoder=h,a.FlexEncoder=p;var c=o("./node_modules/msgpack-lite/lib/bufferish.js"),d=2048,l=65536,f="BUFFER_SHORTAGE";function h(){if(!(this instanceof h))return new h}function p(){if(!(this instanceof p))return new p}h.mixin=S(v()),h.mixin(h.prototype),p.mixin=S(m()),p.mixin(p.prototype);function v(){return{bufferish:c,write:w,fetch:_,flush:R,push:x,pull:E,read:y,reserve:P,offset:0};function w(b){var M=this.offset?c.prototype.slice.call(this.buffer,this.offset):this.buffer;this.buffer=M?b?this.bufferish.concat([M,b]):M:b,this.offset=0}function R(){for(;this.offset<this.buffer.length;){var b=this.offset,M;try{M=this.fetch()}catch(A){if(A&&A.message!=f)throw A;this.offset=b;break}this.push(M)}}function P(b){var M=this.offset,A=M+b;if(A>this.buffer.length)throw new Error(f);return this.offset=A,M}}function m(){return{bufferish:c,write:g,fetch:w,flush:R,push:x,pull:P,read:y,reserve:b,send:M,maxBufferSize:l,minBufferSize:d,offset:0,start:0};function w(){var A=this.start;if(A<this.offset){var O=this.start=this.offset;return c.prototype.slice.call(this.buffer,A,O)}}function R(){for(;this.start<this.offset;){var A=this.fetch();A&&this.push(A)}}function P(){var A=this.buffers||(this.buffers=[]),O=A.length>1?this.bufferish.concat(A):A[0];return A.length=0,O}function b(A){var O=A|0;if(this.buffer){var U=this.buffer.length,C=this.offset|0,D=C+O;if(D<U)return this.offset=D,C;this.flush(),A=Math.max(A,Math.min(U*2,this.maxBufferSize))}return A=Math.max(A,this.minBufferSize),this.buffer=this.bufferish.alloc(A),this.start=0,this.offset=O,0}function M(A){var O=A.length;if(O>this.minBufferSize)this.flush(),this.push(A);else{var U=this.reserve(O);c.prototype.copy.call(A,this.buffer,U)}}}function g(){throw new Error("method not implemented: write()")}function _(){throw new Error("method not implemented: fetch()")}function y(){var w=this.buffers&&this.buffers.length;return w?(this.flush(),this.pull()):this.fetch()}function x(w){var R=this.buffers||(this.buffers=[]);R.push(w)}function E(){var w=this.buffers||(this.buffers=[]);return w.shift()}function S(w){return R;function R(P){for(var b in w)P[b]=w[b];return P}}}),"./node_modules/msgpack-lite/lib/read-core.js":((u,a,o)=>{var c=o("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,d=o("./node_modules/msgpack-lite/lib/ext-unpacker.js"),l=o("./node_modules/msgpack-lite/lib/read-format.js").readUint8,f=o("./node_modules/msgpack-lite/lib/read-token.js"),h=o("./node_modules/msgpack-lite/lib/codec-base.js");h.install({addExtUnpacker:m,getExtUnpacker:g,init:v}),a.preset=v.call(h.preset);function p(_){var y=f.getReadToken(_);return x;function x(E){var S=l(E),w=y[S];if(!w)throw new Error("Invalid type: "+(S&&"0x"+S.toString(16)));return w(E)}}function v(){var _=this.options;return this.decode=p(_),_&&_.preset&&d.setExtUnpackers(this),this}function m(_,y){var x=this.extUnpackers||(this.extUnpackers=[]);x[_]=h.filter(y)}function g(_){var y=this.extUnpackers||(this.extUnpackers=[]);return y[_]||x;function x(E){return new c(E,_)}}}),"./node_modules/msgpack-lite/lib/read-format.js":((u,a,o)=>{var c=o("./node_modules/ieee754/index.js"),d=o("./node_modules/int64-buffer/int64-buffer.js"),l=d.Uint64BE,f=d.Int64BE;a.getReadFormat=g,a.readUint8=P;var h=o("./node_modules/msgpack-lite/lib/bufferish.js"),p=o("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=typeof Map<"u",m=!0;function g(ee){var ue=h.hasArrayBuffer&&ee&&ee.binarraybuffer,se=ee&&ee.int64,ce=v&&ee&&ee.usemap,k={map:ce?y:_,array:x,str:E,bin:ue?w:S,ext:R,uint8:P,uint16:M,uint32:O,uint64:C(8,se?z:D),int8:b,int16:A,int32:U,int64:C(8,se?G:F),float32:C(4,ae),float64:C(8,oe)};return k}function _(ee,ue){var se={},ce,k=new Array(ue),X=new Array(ue),re=ee.codec.decode;for(ce=0;ce<ue;ce++)k[ce]=re(ee),X[ce]=re(ee);for(ce=0;ce<ue;ce++)se[k[ce]]=X[ce];return se}function y(ee,ue){var se=new Map,ce,k=new Array(ue),X=new Array(ue),re=ee.codec.decode;for(ce=0;ce<ue;ce++)k[ce]=re(ee),X[ce]=re(ee);for(ce=0;ce<ue;ce++)se.set(k[ce],X[ce]);return se}function x(ee,ue){for(var se=new Array(ue),ce=ee.codec.decode,k=0;k<ue;k++)se[k]=ce(ee);return se}function E(ee,ue){var se=ee.reserve(ue),ce=se+ue;return p.toString.call(ee.buffer,"utf-8",se,ce)}function S(ee,ue){var se=ee.reserve(ue),ce=se+ue,k=p.slice.call(ee.buffer,se,ce);return h.from(k)}function w(ee,ue){var se=ee.reserve(ue),ce=se+ue,k=p.slice.call(ee.buffer,se,ce);return h.Uint8Array.from(k).buffer}function R(ee,ue){var se=ee.reserve(ue+1),ce=ee.buffer[se++],k=se+ue,X=ee.codec.getExtUnpacker(ce);if(!X)throw new Error("Invalid ext type: "+(ce&&"0x"+ce.toString(16)));var re=p.slice.call(ee.buffer,se,k);return X(re)}function P(ee){var ue=ee.reserve(1);return ee.buffer[ue]}function b(ee){var ue=ee.reserve(1),se=ee.buffer[ue];return se&128?se-256:se}function M(ee){var ue=ee.reserve(2),se=ee.buffer;return se[ue++]<<8|se[ue]}function A(ee){var ue=ee.reserve(2),se=ee.buffer,ce=se[ue++]<<8|se[ue];return ce&32768?ce-65536:ce}function O(ee){var ue=ee.reserve(4),se=ee.buffer;return se[ue++]*16777216+(se[ue++]<<16)+(se[ue++]<<8)+se[ue]}function U(ee){var ue=ee.reserve(4),se=ee.buffer;return se[ue++]<<24|se[ue++]<<16|se[ue++]<<8|se[ue]}function C(ee,ue){return function(se){var ce=se.reserve(ee);return ue.call(se.buffer,ce,m)}}function D(ee){return new l(this,ee).toNumber()}function F(ee){return new f(this,ee).toNumber()}function z(ee){return new l(this,ee)}function G(ee){return new f(this,ee)}function ae(ee){return c.read(this,ee,!1,23,4)}function oe(ee){return c.read(this,ee,!1,52,8)}}),"./node_modules/msgpack-lite/lib/read-token.js":((u,a,o)=>{var c=o("./node_modules/msgpack-lite/lib/read-format.js");a.getReadToken=d;function d(m){var g=c.getReadFormat(m);return m&&m.useraw?f(g):l(g)}function l(m){var g,_=new Array(256);for(g=0;g<=127;g++)_[g]=h(g);for(g=128;g<=143;g++)_[g]=v(g-128,m.map);for(g=144;g<=159;g++)_[g]=v(g-144,m.array);for(g=160;g<=191;g++)_[g]=v(g-160,m.str);for(_[192]=h(null),_[193]=null,_[194]=h(!1),_[195]=h(!0),_[196]=p(m.uint8,m.bin),_[197]=p(m.uint16,m.bin),_[198]=p(m.uint32,m.bin),_[199]=p(m.uint8,m.ext),_[200]=p(m.uint16,m.ext),_[201]=p(m.uint32,m.ext),_[202]=m.float32,_[203]=m.float64,_[204]=m.uint8,_[205]=m.uint16,_[206]=m.uint32,_[207]=m.uint64,_[208]=m.int8,_[209]=m.int16,_[210]=m.int32,_[211]=m.int64,_[212]=v(1,m.ext),_[213]=v(2,m.ext),_[214]=v(4,m.ext),_[215]=v(8,m.ext),_[216]=v(16,m.ext),_[217]=p(m.uint8,m.str),_[218]=p(m.uint16,m.str),_[219]=p(m.uint32,m.str),_[220]=p(m.uint16,m.array),_[221]=p(m.uint32,m.array),_[222]=p(m.uint16,m.map),_[223]=p(m.uint32,m.map),g=224;g<=255;g++)_[g]=h(g-256);return _}function f(m){var g,_=l(m).slice();for(_[217]=_[196],_[218]=_[197],_[219]=_[198],g=160;g<=191;g++)_[g]=v(g-160,m.bin);return _}function h(m){return function(){return m}}function p(m,g){return function(_){var y=m(_);return g(_,y)}}function v(m,g){return function(_){return g(_,m)}}}),"./node_modules/msgpack-lite/lib/write-core.js":((u,a,o)=>{var c=o("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,d=o("./node_modules/msgpack-lite/lib/ext-packer.js"),l=o("./node_modules/msgpack-lite/lib/write-type.js"),f=o("./node_modules/msgpack-lite/lib/codec-base.js");f.install({addExtPacker:v,getExtPacker:m,init:p}),a.preset=p.call(f.preset);function h(g){var _=l.getWriteType(g);return y;function y(x,E){var S=_[typeof E];if(!S)throw new Error('Unsupported type "'+typeof E+'": '+E);S(x,E)}}function p(){var g=this.options;return this.encode=h(g),g&&g.preset&&d.setExtPackers(this),this}function v(g,_,y){y=f.filter(y);var x=_.name;if(x&&x!=="Object"){var E=this.extPackers||(this.extPackers={});E[x]=w}else{var S=this.extEncoderList||(this.extEncoderList=[]);S.unshift([_,w])}function w(R){return y&&(R=y(R)),new c(R,g)}}function m(g){var _=this.extPackers||(this.extPackers={}),y=g.constructor,x=y&&y.name&&_[y.name];if(x)return x;for(var E=this.extEncoderList||(this.extEncoderList=[]),S=E.length,w=0;w<S;w++){var R=E[w];if(y===R[0])return R[1]}}}),"./node_modules/msgpack-lite/lib/write-token.js":((u,a,o)=>{var c=o("./node_modules/ieee754/index.js"),d=o("./node_modules/int64-buffer/int64-buffer.js"),l=d.Uint64BE,f=d.Int64BE,h=o("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,p=o("./node_modules/msgpack-lite/lib/bufferish.js"),v=p.global,m=p.hasBuffer&&"TYPED_ARRAY_SUPPORT"in v,g=m&&!v.TYPED_ARRAY_SUPPORT,_=p.hasBuffer&&v.prototype||{};a.getWriteToken=y;function y(C){return C&&C.uint8array?x():g||p.hasBuffer&&C&&C.safe?S():E()}function x(){var C=E();return C[202]=b(202,4,O),C[203]=b(203,8,U),C}function E(){var C=h.slice();return C[196]=w(196),C[197]=R(197),C[198]=P(198),C[199]=w(199),C[200]=R(200),C[201]=P(201),C[202]=b(202,4,_.writeFloatBE||O,!0),C[203]=b(203,8,_.writeDoubleBE||U,!0),C[204]=w(204),C[205]=R(205),C[206]=P(206),C[207]=b(207,8,M),C[208]=w(208),C[209]=R(209),C[210]=P(210),C[211]=b(211,8,A),C[217]=w(217),C[218]=R(218),C[219]=P(219),C[220]=R(220),C[221]=P(221),C[222]=R(222),C[223]=P(223),C}function S(){var C=h.slice();return C[196]=b(196,1,v.prototype.writeUInt8),C[197]=b(197,2,v.prototype.writeUInt16BE),C[198]=b(198,4,v.prototype.writeUInt32BE),C[199]=b(199,1,v.prototype.writeUInt8),C[200]=b(200,2,v.prototype.writeUInt16BE),C[201]=b(201,4,v.prototype.writeUInt32BE),C[202]=b(202,4,v.prototype.writeFloatBE),C[203]=b(203,8,v.prototype.writeDoubleBE),C[204]=b(204,1,v.prototype.writeUInt8),C[205]=b(205,2,v.prototype.writeUInt16BE),C[206]=b(206,4,v.prototype.writeUInt32BE),C[207]=b(207,8,M),C[208]=b(208,1,v.prototype.writeInt8),C[209]=b(209,2,v.prototype.writeInt16BE),C[210]=b(210,4,v.prototype.writeInt32BE),C[211]=b(211,8,A),C[217]=b(217,1,v.prototype.writeUInt8),C[218]=b(218,2,v.prototype.writeUInt16BE),C[219]=b(219,4,v.prototype.writeUInt32BE),C[220]=b(220,2,v.prototype.writeUInt16BE),C[221]=b(221,4,v.prototype.writeUInt32BE),C[222]=b(222,2,v.prototype.writeUInt16BE),C[223]=b(223,4,v.prototype.writeUInt32BE),C}function w(C){return function(D,F){var z=D.reserve(2),G=D.buffer;G[z++]=C,G[z]=F}}function R(C){return function(D,F){var z=D.reserve(3),G=D.buffer;G[z++]=C,G[z++]=F>>>8,G[z]=F}}function P(C){return function(D,F){var z=D.reserve(5),G=D.buffer;G[z++]=C,G[z++]=F>>>24,G[z++]=F>>>16,G[z++]=F>>>8,G[z]=F}}function b(C,D,F,z){return function(G,ae){var oe=G.reserve(D+1);G.buffer[oe++]=C,F.call(G.buffer,ae,oe,z)}}function M(C,D){new l(this,D,C)}function A(C,D){new f(this,D,C)}function O(C,D){c.write(this,C,D,!1,23,4)}function U(C,D){c.write(this,C,D,!1,52,8)}}),"./node_modules/msgpack-lite/lib/write-type.js":((u,a,o)=>{var c=o("../node_modules/isarray/index.js"),d=o("./node_modules/int64-buffer/int64-buffer.js"),l=d.Uint64BE,f=d.Int64BE,h=o("./node_modules/msgpack-lite/lib/bufferish.js"),p=o("./node_modules/msgpack-lite/lib/bufferish-proto.js"),v=o("./node_modules/msgpack-lite/lib/write-token.js"),m=o("./node_modules/msgpack-lite/lib/write-uint8.js").uint8,g=o("./node_modules/msgpack-lite/lib/ext-buffer.js").ExtBuffer,_=typeof Uint8Array<"u",y=typeof Map<"u",x=[];x[1]=212,x[2]=213,x[4]=214,x[8]=215,x[16]=216,a.getWriteType=E;function E(S){var w=v.getWriteToken(S),R=S&&S.useraw,P=_&&S&&S.binarraybuffer,b=P?h.isArrayBuffer:h.isBuffer,M=P?X:k,A=y&&S&&S.usemap,O=A?ve:he,U={boolean:C,function:se,number:D,object:R?ue:ee,string:oe(R?ae:G),symbol:se,undefined:se};return U;function C(N,T){var K=T?195:194;w[K](N,T)}function D(N,T){var K=T|0,$;if(T!==K){$=203,w[$](N,T);return}else-32<=K&&K<=127?$=K&255:0<=K?$=K<=255?204:K<=65535?205:206:$=-128<=K?208:-32768<=K?209:210;w[$](N,K)}function F(N,T){var K=207;w[K](N,T.toArray())}function z(N,T){var K=211;w[K](N,T.toArray())}function G(N){return N<32?1:N<=255?2:N<=65535?3:5}function ae(N){return N<32?1:N<=65535?3:5}function oe(N){return T;function T(K,$){var Y=$.length,Z=5+Y*3;K.offset=K.reserve(Z);var te=K.buffer,Q=N(Y),L=K.offset+Q;Y=p.write.call(te,$,L);var I=N(Y);if(Q!==I){var j=L+I-Q,ie=L+Y;p.copy.call(te,te,j,L,ie)}var de=I===1?160+Y:I<=3?215+I:219;w[de](K,Y),K.offset+=Y}}function ee(N,T){if(T===null)return se(N,T);if(b(T))return M(N,T);if(c(T))return ce(N,T);if(l.isUint64BE(T))return F(N,T);if(f.isInt64BE(T))return z(N,T);var K=N.codec.getExtPacker(T);if(K&&(T=K(T)),T instanceof g)return re(N,T);O(N,T)}function ue(N,T){if(b(T))return B(N,T);ee(N,T)}function se(N,T){var K=192;w[K](N,T)}function ce(N,T){var K=T.length,$=K<16?144+K:K<=65535?220:221;w[$](N,K);for(var Y=N.codec.encode,Z=0;Z<K;Z++)Y(N,T[Z])}function k(N,T){var K=T.length,$=K<255?196:K<=65535?197:198;w[$](N,K),N.send(T)}function X(N,T){k(N,new Uint8Array(T))}function re(N,T){var K=T.buffer,$=K.length,Y=x[$]||($<255?199:$<=65535?200:201);w[Y](N,$),m[T.type](N),N.send(K)}function he(N,T){var K=Object.keys(T),$=K.length,Y=$<16?128+$:$<=65535?222:223;w[Y](N,$);var Z=N.codec.encode;K.forEach(function(te){Z(N,te),Z(N,T[te])})}function ve(N,T){if(!(T instanceof Map))return he(N,T);var K=T.size,$=K<16?128+K:K<=65535?222:223;w[$](N,K);var Y=N.codec.encode;T.forEach(function(Z,te,Q){Y(N,te),Y(N,Z)})}function B(N,T){var K=T.length,$=K<32?160+K:K<=65535?218:219;w[$](N,K),N.send(T)}}}),"./node_modules/msgpack-lite/lib/write-uint8.js":((u,a)=>{for(var o=a.uint8=new Array(256),c=0;c<=255;c++)o[c]=d(c);function d(l){return function(f){var h=f.reserve(1);f.buffer[h]=l}}}),"../node_modules/assertion-error/index.js":(u=>{/*!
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
 */function a(){var c=[].slice.call(arguments);function d(l,f){Object.keys(f).forEach(function(h){~c.indexOf(h)||(l[h]=f[h])})}return function(){for(var f=[].slice.call(arguments),h=0,p={};h<f.length;h++)d(p,f[h]);return p}}/*!
 * Primary Exports
 */u.exports=o;function o(c,d,l){var f=a("name","message","stack","constructor","toJSON"),h=f(d||{});this.message=c||"Unspecified AssertionError",this.showDiff=!1;for(var p in h)this[p]=h[p];if(l=l||o,Error.captureStackTrace)Error.captureStackTrace(this,l);else try{throw new Error}catch(v){this.stack=v.stack}}/*!
 * Inherit from Error.prototype
 */o.prototype=Object.create(Error.prototype);/*!
 * Statically set name
 */o.prototype.name="AssertionError";/*!
 * Ensure correct constructor
 */o.prototype.constructor=o,o.prototype.toJSON=function(c){var d=a("constructor","toJSON","stack"),l=d({name:this.name},this);return c!==!1&&this.stack&&(l.stack=this.stack),l}}),"../node_modules/chai/index.js":((u,a,o)=>{u.exports=o("../node_modules/chai/lib/chai.js")}),"../node_modules/chai/lib/chai.js":((u,a,o)=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=[];/*!
 * Chai version
 */a.version="4.3.3";/*!
 * Assertion Error
 */a.AssertionError=o("../node_modules/assertion-error/index.js");/*!
 * Utils for plugins (not exported)
 */var d=o("../node_modules/chai/lib/chai/utils/index.js");a.use=function(g){return~c.indexOf(g)||(g(a,d),c.push(g)),a};/*!
 * Utility Functions
 */a.util=d;/*!
 * Configuration
 */var l=o("../node_modules/chai/lib/chai/config.js");a.config=l;/*!
 * Primary `Assertion` prototype
 */var f=o("../node_modules/chai/lib/chai/assertion.js");a.use(f);/*!
 * Core Assertions
 */var h=o("../node_modules/chai/lib/chai/core/assertions.js");a.use(h);/*!
 * Expect interface
 */var p=o("../node_modules/chai/lib/chai/interface/expect.js");a.use(p);/*!
 * Should interface
 */var v=o("../node_modules/chai/lib/chai/interface/should.js");a.use(v);/*!
 * Assert interface
 */var m=o("../node_modules/chai/lib/chai/interface/assert.js");a.use(m)}),"../node_modules/chai/lib/chai/assertion.js":((u,a,o)=>{/*!
 * chai
 * http://chaijs.com
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/chai/lib/chai/config.js");u.exports=function(d,l){/*!
 * Module dependencies.
 */var f=d.AssertionError,h=l.flag;/*!
 * Module export.
 */d.Assertion=p;/*!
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
 */function p(v,m,g,_){return h(this,"ssfi",g||p),h(this,"lockSsfi",_),h(this,"object",v),h(this,"message",m),l.proxify(this)}Object.defineProperty(p,"includeStack",{get:function(){return console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack},set:function(v){console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead."),c.includeStack=v}}),Object.defineProperty(p,"showDiff",{get:function(){return console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff},set:function(v){console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead."),c.showDiff=v}}),p.addProperty=function(v,m){l.addProperty(this.prototype,v,m)},p.addMethod=function(v,m){l.addMethod(this.prototype,v,m)},p.addChainableMethod=function(v,m,g){l.addChainableMethod(this.prototype,v,m,g)},p.overwriteProperty=function(v,m){l.overwriteProperty(this.prototype,v,m)},p.overwriteMethod=function(v,m){l.overwriteMethod(this.prototype,v,m)},p.overwriteChainableMethod=function(v,m,g){l.overwriteChainableMethod(this.prototype,v,m,g)},p.prototype.assert=function(v,m,g,_,y,x){var E=l.test(this,arguments);if(x!==!1&&(x=!0),_===void 0&&y===void 0&&(x=!1),c.showDiff!==!0&&(x=!1),!E){m=l.getMessage(this,arguments);var S=l.getActual(this,arguments),w={actual:S,expected:_,showDiff:x},R=l.getOperator(this,arguments);throw R&&(w.operator=R),new f(m,w,c.includeStack?this.assert:h(this,"ssfi"))}};/*!
 * ### ._obj
 *
 * Quick reference to stored `actual` value for plugin developers.
 *
 * @api private
 */Object.defineProperty(p.prototype,"_obj",{get:function(){return h(this,"object")},set:function(v){h(this,"object",v)}})}}),"../node_modules/chai/lib/chai/config.js":(u=>{u.exports={includeStack:!1,showDiff:!0,truncateThreshold:40,useProxy:!0,proxyExcludedKeys:["then","catch","inspect","toJSON"]}}),"../node_modules/chai/lib/chai/core/assertions.js":(u=>{/*!
 * chai
 * http://chaijs.com
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,o){var c=a.Assertion,d=a.AssertionError,l=o.flag;["to","be","been","is","and","has","have","with","that","which","at","of","same","but","does","still","also"].forEach(function(k){c.addProperty(k)}),c.addProperty("not",function(){l(this,"negate",!0)}),c.addProperty("deep",function(){l(this,"deep",!0)}),c.addProperty("nested",function(){l(this,"nested",!0)}),c.addProperty("own",function(){l(this,"own",!0)}),c.addProperty("ordered",function(){l(this,"ordered",!0)}),c.addProperty("any",function(){l(this,"any",!0),l(this,"all",!1)}),c.addProperty("all",function(){l(this,"all",!0),l(this,"any",!1)});function f(k,X){X&&l(this,"message",X),k=k.toLowerCase();var re=l(this,"object"),he=~["a","e","i","o","u"].indexOf(k.charAt(0))?"an ":"a ";this.assert(k===o.type(re).toLowerCase(),"expected #{this} to be "+he+k,"expected #{this} not to be "+he+k)}c.addChainableMethod("an",f),c.addChainableMethod("a",f);function h(k,X){return o.isNaN(k)&&o.isNaN(X)||k===X}function p(){l(this,"contains",!0)}function v(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=o.type(re).toLowerCase(),ve=l(this,"message"),B=l(this,"negate"),N=l(this,"ssfi"),T=l(this,"deep"),K=T?"deep ":"";ve=ve?ve+": ":"";var $=!1;switch(he){case"string":$=re.indexOf(k)!==-1;break;case"weakset":if(T)throw new d(ve+"unable to use .deep.include with WeakSet",void 0,N);$=re.has(k);break;case"map":var Y=T?o.eql:h;re.forEach(function(L){$=$||Y(L,k)});break;case"set":T?re.forEach(function(L){$=$||o.eql(L,k)}):$=re.has(k);break;case"array":T?$=re.some(function(L){return o.eql(L,k)}):$=re.indexOf(k)!==-1;break;default:if(k!==Object(k))throw new d(ve+"the given combination of arguments ("+he+" and "+o.type(k).toLowerCase()+") is invalid for this assertion. You can use an array, a map, an object, a set, a string, or a weakset instead of a "+o.type(k).toLowerCase(),void 0,N);var Z=Object.keys(k),te=null,Q=0;if(Z.forEach(function(L){var I=new c(re);if(o.transferFlags(this,I,!0),l(I,"lockSsfi",!0),!B||Z.length===1){I.property(L,k[L]);return}try{I.property(L,k[L])}catch(j){if(!o.checkError.compatibleConstructor(j,d))throw j;te===null&&(te=j),Q++}},this),B&&Z.length>1&&Q===Z.length)throw te;return}this.assert($,"expected #{this} to "+K+"include "+o.inspect(k),"expected #{this} to not "+K+"include "+o.inspect(k))}c.addChainableMethod("include",v,p),c.addChainableMethod("contain",v,p),c.addChainableMethod("contains",v,p),c.addChainableMethod("includes",v,p),c.addProperty("ok",function(){this.assert(l(this,"object"),"expected #{this} to be truthy","expected #{this} to be falsy")}),c.addProperty("true",function(){this.assert(l(this,"object")===!0,"expected #{this} to be true","expected #{this} to be false",!l(this,"negate"))}),c.addProperty("false",function(){this.assert(l(this,"object")===!1,"expected #{this} to be false","expected #{this} to be true",!!l(this,"negate"))}),c.addProperty("null",function(){this.assert(l(this,"object")===null,"expected #{this} to be null","expected #{this} not to be null")}),c.addProperty("undefined",function(){this.assert(l(this,"object")===void 0,"expected #{this} to be undefined","expected #{this} not to be undefined")}),c.addProperty("NaN",function(){this.assert(o.isNaN(l(this,"object")),"expected #{this} to be NaN","expected #{this} not to be NaN")});function m(){var k=l(this,"object");this.assert(k!=null,"expected #{this} to exist","expected #{this} to not exist")}c.addProperty("exist",m),c.addProperty("exists",m),c.addProperty("empty",function(){var k=l(this,"object"),X=l(this,"ssfi"),re=l(this,"message"),he;switch(re=re?re+": ":"",o.type(k).toLowerCase()){case"array":case"string":he=k.length;break;case"map":case"set":he=k.size;break;case"weakmap":case"weakset":throw new d(re+".empty was passed a weak collection",void 0,X);case"function":var ve=re+".empty was passed a function "+o.getName(k);throw new d(ve.trim(),void 0,X);default:if(k!==Object(k))throw new d(re+".empty was passed non-string primitive "+o.inspect(k),void 0,X);he=Object.keys(k).length}this.assert(he===0,"expected #{this} to be empty","expected #{this} not to be empty")});function g(){var k=l(this,"object"),X=o.type(k);this.assert(X==="Arguments","expected #{this} to be arguments but got "+X,"expected #{this} to not be arguments")}c.addProperty("arguments",g),c.addProperty("Arguments",g);function _(k,X){X&&l(this,"message",X);var re=l(this,"object");if(l(this,"deep")){var he=l(this,"lockSsfi");l(this,"lockSsfi",!0),this.eql(k),l(this,"lockSsfi",he)}else this.assert(k===re,"expected #{this} to equal #{exp}","expected #{this} to not equal #{exp}",k,this._obj,!0)}c.addMethod("equal",_),c.addMethod("equals",_),c.addMethod("eq",_);function y(k,X){X&&l(this,"message",X),this.assert(o.eql(k,l(this,"object")),"expected #{this} to deeply equal #{exp}","expected #{this} to not deeply equal #{exp}",k,this._obj,!0)}c.addMethod("eql",y),c.addMethod("eqls",y);function x(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=o.type(re).toLowerCase(),K=o.type(k).toLowerCase(),$,Y=!0;if(he&&T!=="map"&&T!=="set"&&new c(re,ve,N,!0).to.have.property("length"),!he&&T==="date"&&K!=="date")$=B+"the argument to above must be a date";else if(K!=="number"&&(he||T==="number"))$=B+"the argument to above must be a number";else if(!he&&T!=="date"&&T!=="number"){var Z=T==="string"?"'"+re+"'":re;$=B+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new d($,void 0,N);if(he){var te="length",Q;T==="map"||T==="set"?(te="size",Q=re.size):Q=re.length,this.assert(Q>k,"expected #{this} to have a "+te+" above #{exp} but got #{act}","expected #{this} to not have a "+te+" above #{exp}",k,Q)}else this.assert(re>k,"expected #{this} to be above #{exp}","expected #{this} to be at most #{exp}",k)}c.addMethod("above",x),c.addMethod("gt",x),c.addMethod("greaterThan",x);function E(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=o.type(re).toLowerCase(),K=o.type(k).toLowerCase(),$,Y=!0;if(he&&T!=="map"&&T!=="set"&&new c(re,ve,N,!0).to.have.property("length"),!he&&T==="date"&&K!=="date")$=B+"the argument to least must be a date";else if(K!=="number"&&(he||T==="number"))$=B+"the argument to least must be a number";else if(!he&&T!=="date"&&T!=="number"){var Z=T==="string"?"'"+re+"'":re;$=B+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new d($,void 0,N);if(he){var te="length",Q;T==="map"||T==="set"?(te="size",Q=re.size):Q=re.length,this.assert(Q>=k,"expected #{this} to have a "+te+" at least #{exp} but got #{act}","expected #{this} to have a "+te+" below #{exp}",k,Q)}else this.assert(re>=k,"expected #{this} to be at least #{exp}","expected #{this} to be below #{exp}",k)}c.addMethod("least",E),c.addMethod("gte",E),c.addMethod("greaterThanOrEqual",E);function S(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=o.type(re).toLowerCase(),K=o.type(k).toLowerCase(),$,Y=!0;if(he&&T!=="map"&&T!=="set"&&new c(re,ve,N,!0).to.have.property("length"),!he&&T==="date"&&K!=="date")$=B+"the argument to below must be a date";else if(K!=="number"&&(he||T==="number"))$=B+"the argument to below must be a number";else if(!he&&T!=="date"&&T!=="number"){var Z=T==="string"?"'"+re+"'":re;$=B+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new d($,void 0,N);if(he){var te="length",Q;T==="map"||T==="set"?(te="size",Q=re.size):Q=re.length,this.assert(Q<k,"expected #{this} to have a "+te+" below #{exp} but got #{act}","expected #{this} to not have a "+te+" below #{exp}",k,Q)}else this.assert(re<k,"expected #{this} to be below #{exp}","expected #{this} to be at least #{exp}",k)}c.addMethod("below",S),c.addMethod("lt",S),c.addMethod("lessThan",S);function w(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"doLength"),ve=l(this,"message"),B=ve?ve+": ":"",N=l(this,"ssfi"),T=o.type(re).toLowerCase(),K=o.type(k).toLowerCase(),$,Y=!0;if(he&&T!=="map"&&T!=="set"&&new c(re,ve,N,!0).to.have.property("length"),!he&&T==="date"&&K!=="date")$=B+"the argument to most must be a date";else if(K!=="number"&&(he||T==="number"))$=B+"the argument to most must be a number";else if(!he&&T!=="date"&&T!=="number"){var Z=T==="string"?"'"+re+"'":re;$=B+"expected "+Z+" to be a number or a date"}else Y=!1;if(Y)throw new d($,void 0,N);if(he){var te="length",Q;T==="map"||T==="set"?(te="size",Q=re.size):Q=re.length,this.assert(Q<=k,"expected #{this} to have a "+te+" at most #{exp} but got #{act}","expected #{this} to have a "+te+" above #{exp}",k,Q)}else this.assert(re<=k,"expected #{this} to be at most #{exp}","expected #{this} to be above #{exp}",k)}c.addMethod("most",w),c.addMethod("lte",w),c.addMethod("lessThanOrEqual",w),c.addMethod("within",function(k,X,re){re&&l(this,"message",re);var he=l(this,"object"),ve=l(this,"doLength"),B=l(this,"message"),N=B?B+": ":"",T=l(this,"ssfi"),K=o.type(he).toLowerCase(),$=o.type(k).toLowerCase(),Y=o.type(X).toLowerCase(),Z,te=!0,Q=$==="date"&&Y==="date"?k.toISOString()+".."+X.toISOString():k+".."+X;if(ve&&K!=="map"&&K!=="set"&&new c(he,B,T,!0).to.have.property("length"),!ve&&K==="date"&&($!=="date"||Y!=="date"))Z=N+"the arguments to within must be dates";else if(($!=="number"||Y!=="number")&&(ve||K==="number"))Z=N+"the arguments to within must be numbers";else if(!ve&&K!=="date"&&K!=="number"){var L=K==="string"?"'"+he+"'":he;Z=N+"expected "+L+" to be a number or a date"}else te=!1;if(te)throw new d(Z,void 0,T);if(ve){var I="length",j;K==="map"||K==="set"?(I="size",j=he.size):j=he.length,this.assert(j>=k&&j<=X,"expected #{this} to have a "+I+" within "+Q,"expected #{this} to not have a "+I+" within "+Q)}else this.assert(he>=k&&he<=X,"expected #{this} to be within "+Q,"expected #{this} to not be within "+Q)});function R(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"ssfi"),ve=l(this,"message");try{var B=re instanceof k}catch(T){throw T instanceof TypeError?(ve=ve?ve+": ":"",new d(ve+"The instanceof assertion needs a constructor but "+o.type(k)+" was given.",void 0,he)):T}var N=o.getName(k);N===null&&(N="an unnamed constructor"),this.assert(B,"expected #{this} to be an instance of "+N,"expected #{this} to not be an instance of "+N)}c.addMethod("instanceof",R),c.addMethod("instanceOf",R);function P(k,X,re){re&&l(this,"message",re);var he=l(this,"nested"),ve=l(this,"own"),B=l(this,"message"),N=l(this,"object"),T=l(this,"ssfi"),K=typeof k;if(B=B?B+": ":"",he){if(K!=="string")throw new d(B+"the argument to property must be a string when using nested syntax",void 0,T)}else if(K!=="string"&&K!=="number"&&K!=="symbol")throw new d(B+"the argument to property must be a string, number, or symbol",void 0,T);if(he&&ve)throw new d(B+'The "nested" and "own" flags cannot be combined.',void 0,T);if(N==null)throw new d(B+"Target cannot be null or undefined.",void 0,T);var $=l(this,"deep"),Y=l(this,"negate"),Z=he?o.getPathInfo(N,k):null,te=he?Z.value:N[k],Q="";$&&(Q+="deep "),ve&&(Q+="own "),he&&(Q+="nested "),Q+="property ";var L;ve?L=Object.prototype.hasOwnProperty.call(N,k):he?L=Z.exists:L=o.hasProperty(N,k),(!Y||arguments.length===1)&&this.assert(L,"expected #{this} to have "+Q+o.inspect(k),"expected #{this} to not have "+Q+o.inspect(k)),arguments.length>1&&this.assert(L&&($?o.eql(X,te):X===te),"expected #{this} to have "+Q+o.inspect(k)+" of #{exp}, but got #{act}","expected #{this} to not have "+Q+o.inspect(k)+" of #{act}",X,te),l(this,"object",te)}c.addMethod("property",P);function b(k,X,re){l(this,"own",!0),P.apply(this,arguments)}c.addMethod("ownProperty",b),c.addMethod("haveOwnProperty",b);function M(k,X,re){typeof X=="string"&&(re=X,X=null),re&&l(this,"message",re);var he=l(this,"object"),ve=Object.getOwnPropertyDescriptor(Object(he),k);ve&&X?this.assert(o.eql(X,ve),"expected the own property descriptor for "+o.inspect(k)+" on #{this} to match "+o.inspect(X)+", got "+o.inspect(ve),"expected the own property descriptor for "+o.inspect(k)+" on #{this} to not match "+o.inspect(X),X,ve,!0):this.assert(ve,"expected #{this} to have an own property descriptor for "+o.inspect(k),"expected #{this} to not have an own property descriptor for "+o.inspect(k)),l(this,"object",ve)}c.addMethod("ownPropertyDescriptor",M),c.addMethod("haveOwnPropertyDescriptor",M);function A(){l(this,"doLength",!0)}function O(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=o.type(re).toLowerCase(),ve=l(this,"message"),B=l(this,"ssfi"),N="length",T;switch(he){case"map":case"set":N="size",T=re.size;break;default:new c(re,ve,B,!0).to.have.property("length"),T=re.length}this.assert(T==k,"expected #{this} to have a "+N+" of #{exp} but got #{act}","expected #{this} to not have a "+N+" of #{act}",k,T)}c.addChainableMethod("length",O,A),c.addChainableMethod("lengthOf",O,A);function U(k,X){X&&l(this,"message",X);var re=l(this,"object");this.assert(k.exec(re),"expected #{this} to match "+k,"expected #{this} not to match "+k)}c.addMethod("match",U),c.addMethod("matches",U),c.addMethod("string",function(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"message"),ve=l(this,"ssfi");new c(re,he,ve,!0).is.a("string"),this.assert(~re.indexOf(k),"expected #{this} to contain "+o.inspect(k),"expected #{this} to not contain "+o.inspect(k))});function C(k){var X=l(this,"object"),re=o.type(X),he=o.type(k),ve=l(this,"ssfi"),B=l(this,"deep"),N,T="",K,$=!0,Y=l(this,"message");Y=Y?Y+": ":"";var Z=Y+"when testing keys against an object or an array you must give a single Array|Object|String argument or multiple String arguments";if(re==="Map"||re==="Set")T=B?"deeply ":"",K=[],X.forEach(function(ie,de){K.push(de)}),he!=="Array"&&(k=Array.prototype.slice.call(arguments));else{switch(K=o.getOwnEnumerableProperties(X),he){case"Array":if(arguments.length>1)throw new d(Z,void 0,ve);break;case"Object":if(arguments.length>1)throw new d(Z,void 0,ve);k=Object.keys(k);break;default:k=Array.prototype.slice.call(arguments)}k=k.map(function(ie){return typeof ie=="symbol"?ie:String(ie)})}if(!k.length)throw new d(Y+"keys required",void 0,ve);var te=k.length,Q=l(this,"any"),L=l(this,"all"),I=k;if(!Q&&!L&&(L=!0),Q&&($=I.some(function(ie){return K.some(function(de){return B?o.eql(ie,de):ie===de})})),L&&($=I.every(function(ie){return K.some(function(de){return B?o.eql(ie,de):ie===de})}),l(this,"contains")||($=$&&k.length==K.length)),te>1){k=k.map(function(ie){return o.inspect(ie)});var j=k.pop();L&&(N=k.join(", ")+", and "+j),Q&&(N=k.join(", ")+", or "+j)}else N=o.inspect(k[0]);N=(te>1?"keys ":"key ")+N,N=(l(this,"contains")?"contain ":"have ")+N,this.assert($,"expected #{this} to "+T+N,"expected #{this} to not "+T+N,I.slice(0).sort(o.compareByInspect),K.sort(o.compareByInspect),!0)}c.addMethod("keys",C),c.addMethod("key",C);function D(k,X,re){re&&l(this,"message",re);var he=l(this,"object"),ve=l(this,"ssfi"),B=l(this,"message"),N=l(this,"negate")||!1;new c(he,B,ve,!0).is.a("function"),(k instanceof RegExp||typeof k=="string")&&(X=k,k=null);var T;try{he()}catch(ie){T=ie}var K=k===void 0&&X===void 0,$=!!(k&&X),Y=!1,Z=!1;if(K||!K&&!N){var te="an error";k instanceof Error?te="#{exp}":k&&(te=o.checkError.getConstructorName(k)),this.assert(T,"expected #{this} to throw "+te,"expected #{this} to not throw an error but #{act} was thrown",k&&k.toString(),T instanceof Error?T.toString():typeof T=="string"?T:T&&o.checkError.getConstructorName(T))}if(k&&T){if(k instanceof Error){var Q=o.checkError.compatibleInstance(T,k);Q===N&&($&&N?Y=!0:this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(T&&!N?" but #{act} was thrown":""),k.toString(),T.toString()))}var L=o.checkError.compatibleConstructor(T,k);L===N&&($&&N?Y=!0:this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(T?" but #{act} was thrown":""),k instanceof Error?k.toString():k&&o.checkError.getConstructorName(k),T instanceof Error?T.toString():T&&o.checkError.getConstructorName(T)))}if(T&&X!==void 0&&X!==null){var I="including";X instanceof RegExp&&(I="matching");var j=o.checkError.compatibleMessage(T,X);j===N&&($&&N?Z=!0:this.assert(N,"expected #{this} to throw error "+I+" #{exp} but got #{act}","expected #{this} to throw error not "+I+" #{exp}",X,o.checkError.getMessage(T)))}Y&&Z&&this.assert(N,"expected #{this} to throw #{exp} but #{act} was thrown","expected #{this} to not throw #{exp}"+(T?" but #{act} was thrown":""),k instanceof Error?k.toString():k&&o.checkError.getConstructorName(k),T instanceof Error?T.toString():T&&o.checkError.getConstructorName(T)),l(this,"object",T)}c.addMethod("throw",D),c.addMethod("throws",D),c.addMethod("Throw",D);function F(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"itself"),ve=typeof re=="function"&&!he?re.prototype[k]:re[k];this.assert(typeof ve=="function","expected #{this} to respond to "+o.inspect(k),"expected #{this} to not respond to "+o.inspect(k))}c.addMethod("respondTo",F),c.addMethod("respondsTo",F),c.addProperty("itself",function(){l(this,"itself",!0)});function z(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=k(re);this.assert(he,"expected #{this} to satisfy "+o.objDisplay(k),"expected #{this} to not satisfy"+o.objDisplay(k),!l(this,"negate"),he)}c.addMethod("satisfy",z),c.addMethod("satisfies",z);function G(k,X,re){re&&l(this,"message",re);var he=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");if(new c(he,ve,B,!0).is.a("number"),typeof k!="number"||typeof X!="number"){ve=ve?ve+": ":"";var N=X===void 0?", and a delta is required":"";throw new d(ve+"the arguments to closeTo or approximately must be numbers"+N,void 0,B)}this.assert(Math.abs(he-k)<=X,"expected #{this} to be close to "+k+" +/- "+X,"expected #{this} not to be close to "+k+" +/- "+X)}c.addMethod("closeTo",G),c.addMethod("approximately",G);function ae(k,X,re,he,ve){if(!he){if(k.length!==X.length)return!1;X=X.slice()}return k.every(function(B,N){if(ve)return re?re(B,X[N]):B===X[N];if(!re){var T=X.indexOf(B);return T===-1?!1:(he||X.splice(T,1),!0)}return X.some(function(K,$){return re(B,K)?(he||X.splice($,1),!0):!1})})}c.addMethod("members",function(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"message"),ve=l(this,"ssfi");new c(re,he,ve,!0).to.be.an("array"),new c(k,he,ve,!0).to.be.an("array");var B=l(this,"contains"),N=l(this,"ordered"),T,K,$;B?(T=N?"an ordered superset":"a superset",K="expected #{this} to be "+T+" of #{exp}",$="expected #{this} to not be "+T+" of #{exp}"):(T=N?"ordered members":"members",K="expected #{this} to have the same "+T+" as #{exp}",$="expected #{this} to not have the same "+T+" as #{exp}");var Y=l(this,"deep")?o.eql:void 0;this.assert(ae(k,re,Y,B,N),K,$,k,re,!0)});function oe(k,X){X&&l(this,"message",X);var re=l(this,"object"),he=l(this,"message"),ve=l(this,"ssfi"),B=l(this,"contains"),N=l(this,"deep");new c(k,he,ve,!0).to.be.an("array"),B?this.assert(k.some(function(T){return re.indexOf(T)>-1}),"expected #{this} to contain one of #{exp}","expected #{this} to not contain one of #{exp}",k,re):N?this.assert(k.some(function(T){return o.eql(re,T)}),"expected #{this} to deeply equal one of #{exp}","expected #{this} to deeply equal one of #{exp}",k,re):this.assert(k.indexOf(re)>-1,"expected #{this} to be one of #{exp}","expected #{this} to not be one of #{exp}",k,re)}c.addMethod("oneOf",oe);function ee(k,X,re){re&&l(this,"message",re);var he=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");new c(he,ve,B,!0).is.a("function");var N;X?(new c(k,ve,B,!0).to.have.property(X),N=k[X]):(new c(k,ve,B,!0).is.a("function"),N=k()),he();var T=X==null?k():k[X],K=X==null?N:"."+X;l(this,"deltaMsgObj",K),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",T),l(this,"deltaBehavior","change"),l(this,"realDelta",T!==N),this.assert(N!==T,"expected "+K+" to change","expected "+K+" to not change")}c.addMethod("change",ee),c.addMethod("changes",ee);function ue(k,X,re){re&&l(this,"message",re);var he=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");new c(he,ve,B,!0).is.a("function");var N;X?(new c(k,ve,B,!0).to.have.property(X),N=k[X]):(new c(k,ve,B,!0).is.a("function"),N=k()),new c(N,ve,B,!0).is.a("number"),he();var T=X==null?k():k[X],K=X==null?N:"."+X;l(this,"deltaMsgObj",K),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",T),l(this,"deltaBehavior","increase"),l(this,"realDelta",T-N),this.assert(T-N>0,"expected "+K+" to increase","expected "+K+" to not increase")}c.addMethod("increase",ue),c.addMethod("increases",ue);function se(k,X,re){re&&l(this,"message",re);var he=l(this,"object"),ve=l(this,"message"),B=l(this,"ssfi");new c(he,ve,B,!0).is.a("function");var N;X?(new c(k,ve,B,!0).to.have.property(X),N=k[X]):(new c(k,ve,B,!0).is.a("function"),N=k()),new c(N,ve,B,!0).is.a("number"),he();var T=X==null?k():k[X],K=X==null?N:"."+X;l(this,"deltaMsgObj",K),l(this,"initialDeltaValue",N),l(this,"finalDeltaValue",T),l(this,"deltaBehavior","decrease"),l(this,"realDelta",N-T),this.assert(T-N<0,"expected "+K+" to decrease","expected "+K+" to not decrease")}c.addMethod("decrease",se),c.addMethod("decreases",se);function ce(k,X){X&&l(this,"message",X);var re=l(this,"deltaMsgObj"),he=l(this,"initialDeltaValue"),ve=l(this,"finalDeltaValue"),B=l(this,"deltaBehavior"),N=l(this,"realDelta"),T;B==="change"?T=Math.abs(ve-he)===Math.abs(k):T=N===Math.abs(k),this.assert(T,"expected "+re+" to "+B+" by "+k,"expected "+re+" to not "+B+" by "+k)}c.addMethod("by",ce),c.addProperty("extensible",function(){var k=l(this,"object"),X=k===Object(k)&&Object.isExtensible(k);this.assert(X,"expected #{this} to be extensible","expected #{this} to not be extensible")}),c.addProperty("sealed",function(){var k=l(this,"object"),X=k===Object(k)?Object.isSealed(k):!0;this.assert(X,"expected #{this} to be sealed","expected #{this} to not be sealed")}),c.addProperty("frozen",function(){var k=l(this,"object"),X=k===Object(k)?Object.isFrozen(k):!0;this.assert(X,"expected #{this} to be frozen","expected #{this} to not be frozen")}),c.addProperty("finite",function(k){var X=l(this,"object");this.assert(typeof X=="number"&&isFinite(X),"expected #{this} to be a finite number","expected #{this} to not be a finite number")})}}),"../node_modules/chai/lib/chai/interface/assert.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,o){/*!
 * Chai dependencies.
 */var c=a.Assertion,d=o.flag;/*!
 * Module export.
 */var l=a.assert=function(f,h){var p=new c(null,null,a.assert,!0);p.assert(f,h,"[ negation message unavailable ]")};l.fail=function(f,h,p,v){throw arguments.length<2&&(p=f,f=void 0),p=p||"assert.fail()",new a.AssertionError(p,{actual:f,expected:h,operator:v},l.fail)},l.isOk=function(f,h){new c(f,h,l.isOk,!0).is.ok},l.isNotOk=function(f,h){new c(f,h,l.isNotOk,!0).is.not.ok},l.equal=function(f,h,p){var v=new c(f,p,l.equal,!0);v.assert(h==d(v,"object"),"expected #{this} to equal #{exp}","expected #{this} to not equal #{act}",h,f,!0)},l.notEqual=function(f,h,p){var v=new c(f,p,l.notEqual,!0);v.assert(h!=d(v,"object"),"expected #{this} to not equal #{exp}","expected #{this} to equal #{act}",h,f,!0)},l.strictEqual=function(f,h,p){new c(f,p,l.strictEqual,!0).to.equal(h)},l.notStrictEqual=function(f,h,p){new c(f,p,l.notStrictEqual,!0).to.not.equal(h)},l.deepEqual=l.deepStrictEqual=function(f,h,p){new c(f,p,l.deepEqual,!0).to.eql(h)},l.notDeepEqual=function(f,h,p){new c(f,p,l.notDeepEqual,!0).to.not.eql(h)},l.isAbove=function(f,h,p){new c(f,p,l.isAbove,!0).to.be.above(h)},l.isAtLeast=function(f,h,p){new c(f,p,l.isAtLeast,!0).to.be.least(h)},l.isBelow=function(f,h,p){new c(f,p,l.isBelow,!0).to.be.below(h)},l.isAtMost=function(f,h,p){new c(f,p,l.isAtMost,!0).to.be.most(h)},l.isTrue=function(f,h){new c(f,h,l.isTrue,!0).is.true},l.isNotTrue=function(f,h){new c(f,h,l.isNotTrue,!0).to.not.equal(!0)},l.isFalse=function(f,h){new c(f,h,l.isFalse,!0).is.false},l.isNotFalse=function(f,h){new c(f,h,l.isNotFalse,!0).to.not.equal(!1)},l.isNull=function(f,h){new c(f,h,l.isNull,!0).to.equal(null)},l.isNotNull=function(f,h){new c(f,h,l.isNotNull,!0).to.not.equal(null)},l.isNaN=function(f,h){new c(f,h,l.isNaN,!0).to.be.NaN},l.isNotNaN=function(f,h){new c(f,h,l.isNotNaN,!0).not.to.be.NaN},l.exists=function(f,h){new c(f,h,l.exists,!0).to.exist},l.notExists=function(f,h){new c(f,h,l.notExists,!0).to.not.exist},l.isUndefined=function(f,h){new c(f,h,l.isUndefined,!0).to.equal(void 0)},l.isDefined=function(f,h){new c(f,h,l.isDefined,!0).to.not.equal(void 0)},l.isFunction=function(f,h){new c(f,h,l.isFunction,!0).to.be.a("function")},l.isNotFunction=function(f,h){new c(f,h,l.isNotFunction,!0).to.not.be.a("function")},l.isObject=function(f,h){new c(f,h,l.isObject,!0).to.be.a("object")},l.isNotObject=function(f,h){new c(f,h,l.isNotObject,!0).to.not.be.a("object")},l.isArray=function(f,h){new c(f,h,l.isArray,!0).to.be.an("array")},l.isNotArray=function(f,h){new c(f,h,l.isNotArray,!0).to.not.be.an("array")},l.isString=function(f,h){new c(f,h,l.isString,!0).to.be.a("string")},l.isNotString=function(f,h){new c(f,h,l.isNotString,!0).to.not.be.a("string")},l.isNumber=function(f,h){new c(f,h,l.isNumber,!0).to.be.a("number")},l.isNotNumber=function(f,h){new c(f,h,l.isNotNumber,!0).to.not.be.a("number")},l.isFinite=function(f,h){new c(f,h,l.isFinite,!0).to.be.finite},l.isBoolean=function(f,h){new c(f,h,l.isBoolean,!0).to.be.a("boolean")},l.isNotBoolean=function(f,h){new c(f,h,l.isNotBoolean,!0).to.not.be.a("boolean")},l.typeOf=function(f,h,p){new c(f,p,l.typeOf,!0).to.be.a(h)},l.notTypeOf=function(f,h,p){new c(f,p,l.notTypeOf,!0).to.not.be.a(h)},l.instanceOf=function(f,h,p){new c(f,p,l.instanceOf,!0).to.be.instanceOf(h)},l.notInstanceOf=function(f,h,p){new c(f,p,l.notInstanceOf,!0).to.not.be.instanceOf(h)},l.include=function(f,h,p){new c(f,p,l.include,!0).include(h)},l.notInclude=function(f,h,p){new c(f,p,l.notInclude,!0).not.include(h)},l.deepInclude=function(f,h,p){new c(f,p,l.deepInclude,!0).deep.include(h)},l.notDeepInclude=function(f,h,p){new c(f,p,l.notDeepInclude,!0).not.deep.include(h)},l.nestedInclude=function(f,h,p){new c(f,p,l.nestedInclude,!0).nested.include(h)},l.notNestedInclude=function(f,h,p){new c(f,p,l.notNestedInclude,!0).not.nested.include(h)},l.deepNestedInclude=function(f,h,p){new c(f,p,l.deepNestedInclude,!0).deep.nested.include(h)},l.notDeepNestedInclude=function(f,h,p){new c(f,p,l.notDeepNestedInclude,!0).not.deep.nested.include(h)},l.ownInclude=function(f,h,p){new c(f,p,l.ownInclude,!0).own.include(h)},l.notOwnInclude=function(f,h,p){new c(f,p,l.notOwnInclude,!0).not.own.include(h)},l.deepOwnInclude=function(f,h,p){new c(f,p,l.deepOwnInclude,!0).deep.own.include(h)},l.notDeepOwnInclude=function(f,h,p){new c(f,p,l.notDeepOwnInclude,!0).not.deep.own.include(h)},l.match=function(f,h,p){new c(f,p,l.match,!0).to.match(h)},l.notMatch=function(f,h,p){new c(f,p,l.notMatch,!0).to.not.match(h)},l.property=function(f,h,p){new c(f,p,l.property,!0).to.have.property(h)},l.notProperty=function(f,h,p){new c(f,p,l.notProperty,!0).to.not.have.property(h)},l.propertyVal=function(f,h,p,v){new c(f,v,l.propertyVal,!0).to.have.property(h,p)},l.notPropertyVal=function(f,h,p,v){new c(f,v,l.notPropertyVal,!0).to.not.have.property(h,p)},l.deepPropertyVal=function(f,h,p,v){new c(f,v,l.deepPropertyVal,!0).to.have.deep.property(h,p)},l.notDeepPropertyVal=function(f,h,p,v){new c(f,v,l.notDeepPropertyVal,!0).to.not.have.deep.property(h,p)},l.ownProperty=function(f,h,p){new c(f,p,l.ownProperty,!0).to.have.own.property(h)},l.notOwnProperty=function(f,h,p){new c(f,p,l.notOwnProperty,!0).to.not.have.own.property(h)},l.ownPropertyVal=function(f,h,p,v){new c(f,v,l.ownPropertyVal,!0).to.have.own.property(h,p)},l.notOwnPropertyVal=function(f,h,p,v){new c(f,v,l.notOwnPropertyVal,!0).to.not.have.own.property(h,p)},l.deepOwnPropertyVal=function(f,h,p,v){new c(f,v,l.deepOwnPropertyVal,!0).to.have.deep.own.property(h,p)},l.notDeepOwnPropertyVal=function(f,h,p,v){new c(f,v,l.notDeepOwnPropertyVal,!0).to.not.have.deep.own.property(h,p)},l.nestedProperty=function(f,h,p){new c(f,p,l.nestedProperty,!0).to.have.nested.property(h)},l.notNestedProperty=function(f,h,p){new c(f,p,l.notNestedProperty,!0).to.not.have.nested.property(h)},l.nestedPropertyVal=function(f,h,p,v){new c(f,v,l.nestedPropertyVal,!0).to.have.nested.property(h,p)},l.notNestedPropertyVal=function(f,h,p,v){new c(f,v,l.notNestedPropertyVal,!0).to.not.have.nested.property(h,p)},l.deepNestedPropertyVal=function(f,h,p,v){new c(f,v,l.deepNestedPropertyVal,!0).to.have.deep.nested.property(h,p)},l.notDeepNestedPropertyVal=function(f,h,p,v){new c(f,v,l.notDeepNestedPropertyVal,!0).to.not.have.deep.nested.property(h,p)},l.lengthOf=function(f,h,p){new c(f,p,l.lengthOf,!0).to.have.lengthOf(h)},l.hasAnyKeys=function(f,h,p){new c(f,p,l.hasAnyKeys,!0).to.have.any.keys(h)},l.hasAllKeys=function(f,h,p){new c(f,p,l.hasAllKeys,!0).to.have.all.keys(h)},l.containsAllKeys=function(f,h,p){new c(f,p,l.containsAllKeys,!0).to.contain.all.keys(h)},l.doesNotHaveAnyKeys=function(f,h,p){new c(f,p,l.doesNotHaveAnyKeys,!0).to.not.have.any.keys(h)},l.doesNotHaveAllKeys=function(f,h,p){new c(f,p,l.doesNotHaveAllKeys,!0).to.not.have.all.keys(h)},l.hasAnyDeepKeys=function(f,h,p){new c(f,p,l.hasAnyDeepKeys,!0).to.have.any.deep.keys(h)},l.hasAllDeepKeys=function(f,h,p){new c(f,p,l.hasAllDeepKeys,!0).to.have.all.deep.keys(h)},l.containsAllDeepKeys=function(f,h,p){new c(f,p,l.containsAllDeepKeys,!0).to.contain.all.deep.keys(h)},l.doesNotHaveAnyDeepKeys=function(f,h,p){new c(f,p,l.doesNotHaveAnyDeepKeys,!0).to.not.have.any.deep.keys(h)},l.doesNotHaveAllDeepKeys=function(f,h,p){new c(f,p,l.doesNotHaveAllDeepKeys,!0).to.not.have.all.deep.keys(h)},l.throws=function(f,h,p,v){(typeof h=="string"||h instanceof RegExp)&&(p=h,h=null);var m=new c(f,v,l.throws,!0).to.throw(h,p);return d(m,"object")},l.doesNotThrow=function(f,h,p,v){(typeof h=="string"||h instanceof RegExp)&&(p=h,h=null),new c(f,v,l.doesNotThrow,!0).to.not.throw(h,p)},l.operator=function(f,h,p,v){var m;switch(h){case"==":m=f==p;break;case"===":m=f===p;break;case">":m=f>p;break;case">=":m=f>=p;break;case"<":m=f<p;break;case"<=":m=f<=p;break;case"!=":m=f!=p;break;case"!==":m=f!==p;break;default:throw v=v&&v+": ",new a.AssertionError(v+'Invalid operator "'+h+'"',void 0,l.operator)}var g=new c(m,v,l.operator,!0);g.assert(d(g,"object")===!0,"expected "+o.inspect(f)+" to be "+h+" "+o.inspect(p),"expected "+o.inspect(f)+" to not be "+h+" "+o.inspect(p))},l.closeTo=function(f,h,p,v){new c(f,v,l.closeTo,!0).to.be.closeTo(h,p)},l.approximately=function(f,h,p,v){new c(f,v,l.approximately,!0).to.be.approximately(h,p)},l.sameMembers=function(f,h,p){new c(f,p,l.sameMembers,!0).to.have.same.members(h)},l.notSameMembers=function(f,h,p){new c(f,p,l.notSameMembers,!0).to.not.have.same.members(h)},l.sameDeepMembers=function(f,h,p){new c(f,p,l.sameDeepMembers,!0).to.have.same.deep.members(h)},l.notSameDeepMembers=function(f,h,p){new c(f,p,l.notSameDeepMembers,!0).to.not.have.same.deep.members(h)},l.sameOrderedMembers=function(f,h,p){new c(f,p,l.sameOrderedMembers,!0).to.have.same.ordered.members(h)},l.notSameOrderedMembers=function(f,h,p){new c(f,p,l.notSameOrderedMembers,!0).to.not.have.same.ordered.members(h)},l.sameDeepOrderedMembers=function(f,h,p){new c(f,p,l.sameDeepOrderedMembers,!0).to.have.same.deep.ordered.members(h)},l.notSameDeepOrderedMembers=function(f,h,p){new c(f,p,l.notSameDeepOrderedMembers,!0).to.not.have.same.deep.ordered.members(h)},l.includeMembers=function(f,h,p){new c(f,p,l.includeMembers,!0).to.include.members(h)},l.notIncludeMembers=function(f,h,p){new c(f,p,l.notIncludeMembers,!0).to.not.include.members(h)},l.includeDeepMembers=function(f,h,p){new c(f,p,l.includeDeepMembers,!0).to.include.deep.members(h)},l.notIncludeDeepMembers=function(f,h,p){new c(f,p,l.notIncludeDeepMembers,!0).to.not.include.deep.members(h)},l.includeOrderedMembers=function(f,h,p){new c(f,p,l.includeOrderedMembers,!0).to.include.ordered.members(h)},l.notIncludeOrderedMembers=function(f,h,p){new c(f,p,l.notIncludeOrderedMembers,!0).to.not.include.ordered.members(h)},l.includeDeepOrderedMembers=function(f,h,p){new c(f,p,l.includeDeepOrderedMembers,!0).to.include.deep.ordered.members(h)},l.notIncludeDeepOrderedMembers=function(f,h,p){new c(f,p,l.notIncludeDeepOrderedMembers,!0).to.not.include.deep.ordered.members(h)},l.oneOf=function(f,h,p){new c(f,p,l.oneOf,!0).to.be.oneOf(h)},l.changes=function(f,h,p,v){arguments.length===3&&typeof h=="function"&&(v=p,p=null),new c(f,v,l.changes,!0).to.change(h,p)},l.changesBy=function(f,h,p,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=p,m=g}else arguments.length===3&&(v=p,p=null);new c(f,m,l.changesBy,!0).to.change(h,p).by(v)},l.doesNotChange=function(f,h,p,v){return arguments.length===3&&typeof h=="function"&&(v=p,p=null),new c(f,v,l.doesNotChange,!0).to.not.change(h,p)},l.changesButNotBy=function(f,h,p,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=p,m=g}else arguments.length===3&&(v=p,p=null);new c(f,m,l.changesButNotBy,!0).to.change(h,p).but.not.by(v)},l.increases=function(f,h,p,v){return arguments.length===3&&typeof h=="function"&&(v=p,p=null),new c(f,v,l.increases,!0).to.increase(h,p)},l.increasesBy=function(f,h,p,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=p,m=g}else arguments.length===3&&(v=p,p=null);new c(f,m,l.increasesBy,!0).to.increase(h,p).by(v)},l.doesNotIncrease=function(f,h,p,v){return arguments.length===3&&typeof h=="function"&&(v=p,p=null),new c(f,v,l.doesNotIncrease,!0).to.not.increase(h,p)},l.increasesButNotBy=function(f,h,p,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=p,m=g}else arguments.length===3&&(v=p,p=null);new c(f,m,l.increasesButNotBy,!0).to.increase(h,p).but.not.by(v)},l.decreases=function(f,h,p,v){return arguments.length===3&&typeof h=="function"&&(v=p,p=null),new c(f,v,l.decreases,!0).to.decrease(h,p)},l.decreasesBy=function(f,h,p,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=p,m=g}else arguments.length===3&&(v=p,p=null);new c(f,m,l.decreasesBy,!0).to.decrease(h,p).by(v)},l.doesNotDecrease=function(f,h,p,v){return arguments.length===3&&typeof h=="function"&&(v=p,p=null),new c(f,v,l.doesNotDecrease,!0).to.not.decrease(h,p)},l.doesNotDecreaseBy=function(f,h,p,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=p,m=g}else arguments.length===3&&(v=p,p=null);return new c(f,m,l.doesNotDecreaseBy,!0).to.not.decrease(h,p).by(v)},l.decreasesButNotBy=function(f,h,p,v,m){if(arguments.length===4&&typeof h=="function"){var g=v;v=p,m=g}else arguments.length===3&&(v=p,p=null);new c(f,m,l.decreasesButNotBy,!0).to.decrease(h,p).but.not.by(v)};/*!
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
 */(function f(h,p){return l[p]=l[h],f})("isOk","ok")("isNotOk","notOk")("throws","throw")("throws","Throw")("isExtensible","extensible")("isNotExtensible","notExtensible")("isSealed","sealed")("isNotSealed","notSealed")("isFrozen","frozen")("isNotFrozen","notFrozen")("isEmpty","empty")("isNotEmpty","notEmpty")}}),"../node_modules/chai/lib/chai/interface/expect.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,o){a.expect=function(c,d){return new a.Assertion(c,d)},a.expect.fail=function(c,d,l,f){throw arguments.length<2&&(l=c,c=void 0),l=l||"expect.fail()",new a.AssertionError(l,{actual:c,expected:d,operator:f},a.expect.fail)}}}),"../node_modules/chai/lib/chai/interface/should.js":(u=>{/*!
 * chai
 * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(a,o){var c=a.Assertion;function d(){function l(){return this instanceof String||this instanceof Number||this instanceof Boolean||typeof Symbol=="function"&&this instanceof Symbol||typeof BigInt=="function"&&this instanceof BigInt?new c(this.valueOf(),null,l):new c(this,null,l)}function f(p){Object.defineProperty(this,"should",{value:p,enumerable:!0,configurable:!0,writable:!0})}Object.defineProperty(Object.prototype,"should",{set:f,get:l,configurable:!0});var h={};return h.fail=function(p,v,m,g){throw arguments.length<2&&(m=p,p=void 0),m=m||"should.fail()",new a.AssertionError(m,{actual:p,expected:v,operator:g},h.fail)},h.equal=function(p,v,m){new c(p,m).to.equal(v)},h.Throw=function(p,v,m,g){new c(p,g).to.Throw(v,m)},h.exist=function(p,v){new c(p,v).to.exist},h.not={},h.not.equal=function(p,v,m){new c(p,m).to.not.equal(v)},h.not.Throw=function(p,v,m,g){new c(p,g).to.not.Throw(v,m)},h.not.exist=function(p,v){new c(p,v).to.not.exist},h.throw=h.Throw,h.not.throw=h.not.Throw,h}a.should=d,a.Should=d}}),"../node_modules/chai/lib/chai/utils/addChainableMethod.js":((u,a,o)=>{/*!
 * Chai - addChainingMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=o("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),d=o("../node_modules/chai/lib/chai.js"),l=o("../node_modules/chai/lib/chai/utils/flag.js"),f=o("../node_modules/chai/lib/chai/utils/proxify.js"),h=o("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Module variables
 */var p=typeof Object.setPrototypeOf=="function",v=function(){},m=Object.getOwnPropertyNames(v).filter(function(y){var x=Object.getOwnPropertyDescriptor(v,y);return typeof x!="object"?!0:!x.configurable}),g=Function.prototype.call,_=Function.prototype.apply;u.exports=function(x,E,S,w){typeof w!="function"&&(w=function(){});var R={method:S,chainingBehavior:w};x.__methods||(x.__methods={}),x.__methods[E]=R,Object.defineProperty(x,E,{get:function(){R.chainingBehavior.call(this);var b=function(){l(this,"lockSsfi")||l(this,"ssfi",b);var O=R.method.apply(this,arguments);if(O!==void 0)return O;var U=new d.Assertion;return h(this,U),U};if(c(b,E,!0),p){var M=Object.create(this);M.call=g,M.apply=_,Object.setPrototypeOf(b,M)}else{var A=Object.getOwnPropertyNames(x);A.forEach(function(O){if(m.indexOf(O)===-1){var U=Object.getOwnPropertyDescriptor(x,O);Object.defineProperty(b,O,U)}})}return h(this,b),f(b)},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/addLengthGuard.js":(u=>{var a=Object.getOwnPropertyDescriptor(function(){},"length");/*!
 * Chai - addLengthGuard utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(c,d,l){return a.configurable&&Object.defineProperty(c,"length",{get:function(){throw Error(l?"Invalid Chai property: "+d+'.length. Due to a compatibility issue, "length" cannot directly follow "'+d+'". Use "'+d+'.lengthOf" instead.':"Invalid Chai property: "+d+'.length. See docs for proper usage of "'+d+'".')}}),c}}),"../node_modules/chai/lib/chai/utils/addMethod.js":((u,a,o)=>{/*!
 * Chai - addMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),d=o("../node_modules/chai/lib/chai.js"),l=o("../node_modules/chai/lib/chai/utils/flag.js"),f=o("../node_modules/chai/lib/chai/utils/proxify.js"),h=o("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(v,m,g){var _=function(){l(this,"lockSsfi")||l(this,"ssfi",_);var y=g.apply(this,arguments);if(y!==void 0)return y;var x=new d.Assertion;return h(this,x),x};c(_,m,!1),v[m]=f(_,m)}}),"../node_modules/chai/lib/chai/utils/addProperty.js":((u,a,o)=>{/*!
 * Chai - addProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/chai/lib/chai.js"),d=o("../node_modules/chai/lib/chai/utils/flag.js"),l=o("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),f=o("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(p,v,m){m=m===void 0?function(){}:m,Object.defineProperty(p,v,{get:function g(){!l()&&!d(this,"lockSsfi")&&d(this,"ssfi",g);var _=m.call(this);if(_!==void 0)return _;var y=new c.Assertion;return f(this,y),y},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/compareByInspect.js":((u,a,o)=>{/*!
 * Chai - compareByInspect utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=o("../node_modules/chai/lib/chai/utils/inspect.js");u.exports=function(l,f){return c(l)<c(f)?-1:1}}),"../node_modules/chai/lib/chai/utils/expectTypes.js":((u,a,o)=>{/*!
 * Chai - expectTypes utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/assertion-error/index.js"),d=o("../node_modules/chai/lib/chai/utils/flag.js"),l=o("../node_modules/type-detect/type-detect.js");u.exports=function(h,p){var v=d(h,"message"),m=d(h,"ssfi");v=v?v+": ":"",h=d(h,"object"),p=p.map(function(y){return y.toLowerCase()}),p.sort();var g=p.map(function(y,x){var E=~["a","e","i","o","u"].indexOf(y.charAt(0))?"an":"a",S=p.length>1&&x===p.length-1?"or ":"";return S+E+" "+y}).join(", "),_=l(h).toLowerCase();if(!p.some(function(y){return _===y}))throw new c(v+"object tested must be "+g+", but "+_+" given",void 0,m)}}),"../node_modules/chai/lib/chai/utils/flag.js":(u=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(o,c,d){var l=o.__flags||(o.__flags=Object.create(null));if(arguments.length===3)l[c]=d;else return l[c]}}),"../node_modules/chai/lib/chai/utils/getActual.js":(u=>{/*!
 * Chai - getActual utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(o,c){return c.length>4?c[4]:o._obj}}),"../node_modules/chai/lib/chai/utils/getMessage.js":((u,a,o)=>{/*!
 * Chai - message composition utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=o("../node_modules/chai/lib/chai/utils/flag.js"),d=o("../node_modules/chai/lib/chai/utils/getActual.js"),l=o("../node_modules/chai/lib/chai/utils/objDisplay.js");u.exports=function(h,p){var v=c(h,"negate"),m=c(h,"object"),g=p[3],_=d(h,p),y=v?p[2]:p[1],x=c(h,"message");return typeof y=="function"&&(y=y()),y=y||"",y=y.replace(/#\{this\}/g,function(){return l(m)}).replace(/#\{act\}/g,function(){return l(_)}).replace(/#\{exp\}/g,function(){return l(g)}),x?x+": "+y:y}}),"../node_modules/chai/lib/chai/utils/getOperator.js":((u,a,o)=>{var c=o("../node_modules/type-detect/type-detect.js"),d=o("../node_modules/chai/lib/chai/utils/flag.js");function l(f){var h=c(f),p=["Array","Object","function"];return p.indexOf(h)!==-1}u.exports=function(h,p){var v=d(h,"operator"),m=d(h,"negate"),g=p[3],_=m?p[2]:p[1];if(v)return v;if(typeof _=="function"&&(_=_()),_=_||"",!!_&&!/\shave\s/.test(_)){var y=l(g);return/\snot\s/.test(_)?y?"notDeepStrictEqual":"notStrictEqual":y?"deepStrictEqual":"strictEqual"}}}),"../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js":((u,a,o)=>{/*!
 * Chai - getOwnEnumerableProperties utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=o("../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js");u.exports=function(l){return Object.keys(l).concat(c(l))}}),"../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js":(u=>{/*!
 * Chai - getOwnEnumerablePropertySymbols utility
 * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(o){return typeof Object.getOwnPropertySymbols!="function"?[]:Object.getOwnPropertySymbols(o).filter(function(c){return Object.getOwnPropertyDescriptor(o,c).enumerable})}}),"../node_modules/chai/lib/chai/utils/getProperties.js":(u=>{/*!
 * Chai - getProperties utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(o){var c=Object.getOwnPropertyNames(o);function d(f){c.indexOf(f)===-1&&c.push(f)}for(var l=Object.getPrototypeOf(o);l!==null;)Object.getOwnPropertyNames(l).forEach(d),l=Object.getPrototypeOf(l);return c}}),"../node_modules/chai/lib/chai/utils/index.js":((u,a,o)=>{/*!
 * chai
 * Copyright(c) 2011 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Dependencies that are used for multiple exports are required here only once
 */var c=o("../node_modules/pathval/index.js");/*!
 * test utility
 */a.test=o("../node_modules/chai/lib/chai/utils/test.js");/*!
 * type utility
 */a.type=o("../node_modules/type-detect/type-detect.js");/*!
 * expectTypes utility
 */a.expectTypes=o("../node_modules/chai/lib/chai/utils/expectTypes.js");/*!
 * message utility
 */a.getMessage=o("../node_modules/chai/lib/chai/utils/getMessage.js");/*!
 * actual utility
 */a.getActual=o("../node_modules/chai/lib/chai/utils/getActual.js");/*!
 * Inspect util
 */a.inspect=o("../node_modules/chai/lib/chai/utils/inspect.js");/*!
 * Object Display util
 */a.objDisplay=o("../node_modules/chai/lib/chai/utils/objDisplay.js");/*!
 * Flag utility
 */a.flag=o("../node_modules/chai/lib/chai/utils/flag.js");/*!
 * Flag transferring utility
 */a.transferFlags=o("../node_modules/chai/lib/chai/utils/transferFlags.js");/*!
 * Deep equal utility
 */a.eql=o("../node_modules/deep-eql/index.js");/*!
 * Deep path info
 */a.getPathInfo=c.getPathInfo;/*!
 * Check if a property exists
 */a.hasProperty=c.hasProperty;/*!
 * Function name
 */a.getName=o("../node_modules/get-func-name/index.js");/*!
 * add Property
 */a.addProperty=o("../node_modules/chai/lib/chai/utils/addProperty.js");/*!
 * add Method
 */a.addMethod=o("../node_modules/chai/lib/chai/utils/addMethod.js");/*!
 * overwrite Property
 */a.overwriteProperty=o("../node_modules/chai/lib/chai/utils/overwriteProperty.js");/*!
 * overwrite Method
 */a.overwriteMethod=o("../node_modules/chai/lib/chai/utils/overwriteMethod.js");/*!
 * Add a chainable method
 */a.addChainableMethod=o("../node_modules/chai/lib/chai/utils/addChainableMethod.js");/*!
 * Overwrite chainable method
 */a.overwriteChainableMethod=o("../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js");/*!
 * Compare by inspect method
 */a.compareByInspect=o("../node_modules/chai/lib/chai/utils/compareByInspect.js");/*!
 * Get own enumerable property symbols method
 */a.getOwnEnumerablePropertySymbols=o("../node_modules/chai/lib/chai/utils/getOwnEnumerablePropertySymbols.js");/*!
 * Get own enumerable properties method
 */a.getOwnEnumerableProperties=o("../node_modules/chai/lib/chai/utils/getOwnEnumerableProperties.js");/*!
 * Checks error against a given set of criteria
 */a.checkError=o("../node_modules/check-error/index.js");/*!
 * Proxify util
 */a.proxify=o("../node_modules/chai/lib/chai/utils/proxify.js");/*!
 * addLengthGuard util
 */a.addLengthGuard=o("../node_modules/chai/lib/chai/utils/addLengthGuard.js");/*!
 * isProxyEnabled helper
 */a.isProxyEnabled=o("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * isNaN method
 */a.isNaN=o("../node_modules/chai/lib/chai/utils/isNaN.js");/*!
 * getOperator method
 */a.getOperator=o("../node_modules/chai/lib/chai/utils/getOperator.js")}),"../node_modules/chai/lib/chai/utils/inspect.js":((u,a,o)=>{o("../node_modules/get-func-name/index.js");var c=o("../node_modules/loupe/loupe.js"),d=o("../node_modules/chai/lib/chai/config.js");u.exports=l;function l(f,h,p,v){var m={colors:v,depth:typeof p>"u"?2:p,showHidden:h,truncate:d.truncateThreshold?d.truncateThreshold:1/0};return c.inspect(f,m)}}),"../node_modules/chai/lib/chai/utils/isNaN.js":(u=>{/*!
 * Chai - isNaN utility
 * Copyright(c) 2012-2015 Sakthipriyan Vairamani <thechargingvolcano@gmail.com>
 * MIT Licensed
 */function a(o){return o!==o}u.exports=Number.isNaN||a}),"../node_modules/chai/lib/chai/utils/isProxyEnabled.js":((u,a,o)=>{var c=o("../node_modules/chai/lib/chai/config.js");/*!
 * Chai - isProxyEnabled helper
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(){return c.useProxy&&typeof Proxy<"u"&&typeof Reflect<"u"}}),"../node_modules/chai/lib/chai/utils/objDisplay.js":((u,a,o)=>{/*!
 * Chai - flag utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=o("../node_modules/chai/lib/chai/utils/inspect.js"),d=o("../node_modules/chai/lib/chai/config.js");u.exports=function(f){var h=c(f),p=Object.prototype.toString.call(f);if(d.truncateThreshold&&h.length>=d.truncateThreshold){if(p==="[object Function]")return!f.name||f.name===""?"[Function]":"[Function: "+f.name+"]";if(p==="[object Array]")return"[ Array("+f.length+") ]";if(p==="[object Object]"){var v=Object.keys(f),m=v.length>2?v.splice(0,2).join(", ")+", ...":v.join(", ");return"{ Object ("+m+") }"}else return h}else return h}}),"../node_modules/chai/lib/chai/utils/overwriteChainableMethod.js":((u,a,o)=>{/*!
 * Chai - overwriteChainableMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/chai/lib/chai.js"),d=o("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(f,h,p,v){var m=f.__methods[h],g=m.chainingBehavior;m.chainingBehavior=function(){var x=v(g).call(this);if(x!==void 0)return x;var E=new c.Assertion;return d(this,E),E};var _=m.method;m.method=function(){var x=p(_).apply(this,arguments);if(x!==void 0)return x;var E=new c.Assertion;return d(this,E),E}}}),"../node_modules/chai/lib/chai/utils/overwriteMethod.js":((u,a,o)=>{/*!
 * Chai - overwriteMethod utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/chai/lib/chai/utils/addLengthGuard.js"),d=o("../node_modules/chai/lib/chai.js"),l=o("../node_modules/chai/lib/chai/utils/flag.js"),f=o("../node_modules/chai/lib/chai/utils/proxify.js"),h=o("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(v,m,g){var _=v[m],y=function(){throw new Error(m+" is not a function")};_&&typeof _=="function"&&(y=_);var x=function(){l(this,"lockSsfi")||l(this,"ssfi",x);var E=l(this,"lockSsfi");l(this,"lockSsfi",!0);var S=g(y).apply(this,arguments);if(l(this,"lockSsfi",E),S!==void 0)return S;var w=new d.Assertion;return h(this,w),w};c(x,m,!1),v[m]=f(x,m)}}),"../node_modules/chai/lib/chai/utils/overwriteProperty.js":((u,a,o)=>{/*!
 * Chai - overwriteProperty utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/chai/lib/chai.js"),d=o("../node_modules/chai/lib/chai/utils/flag.js"),l=o("../node_modules/chai/lib/chai/utils/isProxyEnabled.js"),f=o("../node_modules/chai/lib/chai/utils/transferFlags.js");u.exports=function(p,v,m){var g=Object.getOwnPropertyDescriptor(p,v),_=function(){};g&&typeof g.get=="function"&&(_=g.get),Object.defineProperty(p,v,{get:function y(){!l()&&!d(this,"lockSsfi")&&d(this,"ssfi",y);var x=d(this,"lockSsfi");d(this,"lockSsfi",!0);var E=m(_).call(this);if(d(this,"lockSsfi",x),E!==void 0)return E;var S=new c.Assertion;return f(this,S),S},configurable:!0})}}),"../node_modules/chai/lib/chai/utils/proxify.js":((u,a,o)=>{var c=o("../node_modules/chai/lib/chai/config.js"),d=o("../node_modules/chai/lib/chai/utils/flag.js"),l=o("../node_modules/chai/lib/chai/utils/getProperties.js"),f=o("../node_modules/chai/lib/chai/utils/isProxyEnabled.js");/*!
 * Chai - proxify utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var h=["__flags","__methods","_obj","assert"];u.exports=function(m,g){return f()?new Proxy(m,{get:function _(y,x){if(typeof x=="string"&&c.proxyExcludedKeys.indexOf(x)===-1&&!Reflect.has(y,x)){if(g)throw Error("Invalid Chai property: "+g+"."+x+'. See docs for proper usage of "'+g+'".');var E=null,S=4;throw l(y).forEach(function(w){if(!Object.prototype.hasOwnProperty(w)&&h.indexOf(w)===-1){var R=p(x,w,S);R<S&&(E=w,S=R)}}),Error(E!==null?"Invalid Chai property: "+x+'. Did you mean "'+E+'"?':"Invalid Chai property: "+x)}return h.indexOf(x)===-1&&!d(y,"lockSsfi")&&d(y,"ssfi",_),Reflect.get(y,x)}}):m};function p(v,m,g){if(Math.abs(v.length-m.length)>=g)return g;for(var _=[],y=0;y<=v.length;y++)_[y]=Array(m.length+1).fill(0),_[y][0]=y;for(var x=0;x<m.length;x++)_[0][x]=x;for(var y=1;y<=v.length;y++)for(var E=v.charCodeAt(y-1),x=1;x<=m.length;x++){if(Math.abs(y-x)>=g){_[y][x]=g;continue}_[y][x]=Math.min(_[y-1][x]+1,_[y][x-1]+1,_[y-1][x-1]+(E===m.charCodeAt(x-1)?0:1))}return _[v.length][m.length]}}),"../node_modules/chai/lib/chai/utils/test.js":((u,a,o)=>{/*!
 * Chai - test utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 *//*!
 * Module dependencies
 */var c=o("../node_modules/chai/lib/chai/utils/flag.js");u.exports=function(l,f){var h=c(l,"negate"),p=f[0];return h?!p:p}}),"../node_modules/chai/lib/chai/utils/transferFlags.js":(u=>{/*!
 * Chai - transferFlags utility
 * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */u.exports=function(o,c,d){var l=o.__flags||(o.__flags=Object.create(null));c.__flags||(c.__flags=Object.create(null)),d=arguments.length===3?d:!0;for(var f in l)(d||f!=="object"&&f!=="ssfi"&&f!=="lockSsfi"&&f!="message")&&(c.__flags[f]=l[f])}}),"../node_modules/check-error/index.js":(u=>{function a(p,v){return v instanceof Error&&p===v}function o(p,v){return v instanceof Error?p.constructor===v.constructor||p instanceof v.constructor:v.prototype instanceof Error||v===Error?p.constructor===v||p instanceof v:!1}function c(p,v){var m=typeof p=="string"?p:p.message;return v instanceof RegExp?v.test(m):typeof v=="string"?m.indexOf(v)!==-1:!1}var d=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\(\/]+)/;function l(p){var v="";if(typeof p.name>"u"){var m=String(p).match(d);m&&(v=m[1])}else v=p.name;return v}function f(p){var v=p;return p instanceof Error?v=l(p.constructor):typeof p=="function"&&(v=l(p).trim()||l(new p)),v}function h(p){var v="";return p&&p.message?v=p.message:typeof p=="string"&&(v=p),v}u.exports={compatibleInstance:a,compatibleConstructor:o,compatibleMessage:c,getMessage:h,getConstructorName:f}}),"../node_modules/decode-uri-component/index.js":(u=>{var a="%[a-f0-9]{2}",o=new RegExp("("+a+")|([^%]+?)","gi"),c=new RegExp("("+a+")+","gi");function d(h,p){try{return[decodeURIComponent(h.join(""))]}catch{}if(h.length===1)return h;p=p||1;var v=h.slice(0,p),m=h.slice(p);return Array.prototype.concat.call([],d(v),d(m))}function l(h){try{return decodeURIComponent(h)}catch{for(var p=h.match(o)||[],v=1;v<p.length;v++)h=d(p,v).join(""),p=h.match(o)||[];return h}}function f(h){for(var p={"%FE%FF":"��","%FF%FE":"��"},v=c.exec(h);v;){try{p[v[0]]=decodeURIComponent(v[0])}catch{var m=l(v[0]);m!==v[0]&&(p[v[0]]=m)}v=c.exec(h)}p["%C2"]="�";for(var g=Object.keys(p),_=0;_<g.length;_++){var y=g[_];h=h.replace(new RegExp(y,"g"),p[y])}return h}u.exports=function(h){if(typeof h!="string")throw new TypeError("Expected `encodedURI` to be of type `string`, got `"+typeof h+"`");try{return h=h.replace(/\+/g," "),decodeURIComponent(h)}catch{return f(h)}}}),"../node_modules/deep-eql/index.js":((u,a,o)=>{/*!
 * deep-eql
 * Copyright(c) 2013 Jake Luer <jake@alogicalparadox.com>
 * MIT Licensed
 */var c=o("../node_modules/type-detect/type-detect.js");function d(){this._key="chai/deep-eql__"+Math.random()+Date.now()}d.prototype={get:function(D){return D[this._key]},set:function(D,F){Object.isExtensible(D)&&Object.defineProperty(D,this._key,{value:F,configurable:!0})}};var l=typeof WeakMap=="function"?WeakMap:d;/*!
 * Check to see if the MemoizeMap has recorded a result of the two operands
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @returns {Boolean|null} result
*/function f(C,D,F){if(!F||O(C)||O(D))return null;var z=F.get(C);if(z){var G=z.get(D);if(typeof G=="boolean")return G}return null}/*!
 * Set the result of the equality into the MemoizeMap
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {MemoizeMap} memoizeMap
 * @param {Boolean} result
*/function h(C,D,F,z){if(!(!F||O(C)||O(D))){var G=F.get(C);G?G.set(D,z):(G=new l,G.set(D,z),F.set(C,G))}}/*!
 * Primary Export
 */u.exports=p,u.exports.MemoizeMap=l;function p(C,D,F){if(F&&F.comparator)return m(C,D,F);var z=v(C,D);return z!==null?z:m(C,D,F)}function v(C,D){return C===D?C!==0||1/C===1/D:C!==C&&D!==D?!0:O(C)||O(D)?!1:null}/*!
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
*/function m(C,D,F){F=F||{},F.memoize=F.memoize===!1?!1:F.memoize||new l;var z=F&&F.comparator,G=f(C,D,F.memoize);if(G!==null)return G;var ae=f(D,C,F.memoize);if(ae!==null)return ae;if(z){var oe=z(C,D);if(oe===!1||oe===!0)return h(C,D,F.memoize,oe),oe;var ee=v(C,D);if(ee!==null)return ee}var ue=c(C);if(ue!==c(D))return h(C,D,F.memoize,!1),!1;h(C,D,F.memoize,!0);var se=g(C,D,ue,F);return h(C,D,F.memoize,se),se}function g(C,D,F,z){switch(F){case"String":case"Number":case"Boolean":case"Date":return p(C.valueOf(),D.valueOf());case"Promise":case"Symbol":case"function":case"WeakMap":case"WeakSet":return C===D;case"Error":return M(C,D,["name","message","code"],z);case"Arguments":case"Int8Array":case"Uint8Array":case"Uint8ClampedArray":case"Int16Array":case"Uint16Array":case"Int32Array":case"Uint32Array":case"Float32Array":case"Float64Array":case"Array":return x(C,D,z);case"RegExp":return _(C,D);case"Generator":return E(C,D,z);case"DataView":return x(new Uint8Array(C.buffer),new Uint8Array(D.buffer),z);case"ArrayBuffer":return x(new Uint8Array(C),new Uint8Array(D),z);case"Set":return y(C,D,z);case"Map":return y(C,D,z);case"Temporal.PlainDate":case"Temporal.PlainTime":case"Temporal.PlainDateTime":case"Temporal.Instant":case"Temporal.ZonedDateTime":case"Temporal.PlainYearMonth":case"Temporal.PlainMonthDay":return C.equals(D);case"Temporal.Duration":return C.total("nanoseconds")===D.total("nanoseconds");case"Temporal.TimeZone":case"Temporal.Calendar":return C.toString()===D.toString();default:return A(C,D,z)}}/*!
 * Compare two Regular Expressions for equality.
 *
 * @param {RegExp} leftHandOperand
 * @param {RegExp} rightHandOperand
 * @return {Boolean} result
 */function _(C,D){return C.toString()===D.toString()}/*!
 * Compare two Sets/Maps for equality. Faster than other equality functions.
 *
 * @param {Set} leftHandOperand
 * @param {Set} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function y(C,D,F){if(C.size!==D.size)return!1;if(C.size===0)return!0;var z=[],G=[];return C.forEach(function(oe,ee){z.push([oe,ee])}),D.forEach(function(oe,ee){G.push([oe,ee])}),x(z.sort(),G.sort(),F)}/*!
 * Simple equality for flat iterable objects such as Arrays, TypedArrays or Node.js buffers.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function x(C,D,F){var z=C.length;if(z!==D.length)return!1;if(z===0)return!0;for(var G=-1;++G<z;)if(p(C[G],D[G],F)===!1)return!1;return!0}/*!
 * Simple equality for generator objects such as those returned by generator functions.
 *
 * @param {Iterable} leftHandOperand
 * @param {Iterable} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function E(C,D,F){return x(R(C),R(D),F)}/*!
 * Determine if the given object has an @@iterator function.
 *
 * @param {Object} target
 * @return {Boolean} `true` if the object has an @@iterator function.
 */function S(C){return typeof Symbol<"u"&&typeof C=="object"&&typeof Symbol.iterator<"u"&&typeof C[Symbol.iterator]=="function"}/*!
 * Gets all iterator entries from the given Object. If the Object has no @@iterator function, returns an empty array.
 * This will consume the iterator - which could have side effects depending on the @@iterator implementation.
 *
 * @param {Object} target
 * @returns {Array} an array of entries from the @@iterator function
 */function w(C){if(S(C))try{return R(C[Symbol.iterator]())}catch{return[]}return[]}/*!
 * Gets all entries from a Generator. This will consume the generator - which could have side effects.
 *
 * @param {Generator} target
 * @returns {Array} an array of entries from the Generator.
 */function R(C){for(var D=C.next(),F=[D.value];D.done===!1;)D=C.next(),F.push(D.value);return F}/*!
 * Gets all own and inherited enumerable keys from a target.
 *
 * @param {Object} target
 * @returns {Array} an array of own and inherited enumerable keys from the target.
 */function P(C){var D=[];for(var F in C)D.push(F);return D}function b(C){for(var D=[],F=Object.getOwnPropertySymbols(C),z=0;z<F.length;z+=1){var G=F[z];Object.getOwnPropertyDescriptor(C,G).enumerable&&D.push(G)}return D}/*!
 * Determines if two objects have matching values, given a set of keys. Defers to deepEqual for the equality check of
 * each key. If any value of the given key is not equal, the function will return false (early).
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Array} keys An array of keys to compare the values of leftHandOperand and rightHandOperand against
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function M(C,D,F,z){var G=F.length;if(G===0)return!0;for(var ae=0;ae<G;ae+=1)if(p(C[F[ae]],D[F[ae]],z)===!1)return!1;return!0}/*!
 * Recursively check the equality of two Objects. Once basic sameness has been established it will defer to `deepEqual`
 * for each enumerable key in the object.
 *
 * @param {Mixed} leftHandOperand
 * @param {Mixed} rightHandOperand
 * @param {Object} [options] (Optional)
 * @return {Boolean} result
 */function A(C,D,F){var z=P(C),G=P(D),ae=b(C),oe=b(D);if(z=z.concat(ae),G=G.concat(oe),z.length&&z.length===G.length)return x(U(z).sort(),U(G).sort())===!1?!1:M(C,D,z,F);var ee=w(C),ue=w(D);return ee.length&&ee.length===ue.length?(ee.sort(),ue.sort(),x(ee,ue,F)):z.length===0&&ee.length===0&&G.length===0&&ue.length===0}/*!
 * Returns true if the argument is a primitive.
 *
 * This intentionally returns true for all objects that can be compared by reference,
 * including functions and symbols.
 *
 * @param {Mixed} value
 * @return {Boolean} result
 */function O(C){return C===null||typeof C!="object"}function U(C){return C.map(function(F){return typeof F=="symbol"?F.toString():F})}}),"../node_modules/dijkstrajs/dijkstra.js":(u=>{var a={single_source_shortest_paths:function(o,c,d){var l={},f={};f[c]=0;var h=a.PriorityQueue.make();h.push(c,0);for(var p,v,m,g,_,y,x,E,S;!h.empty();){p=h.pop(),v=p.value,g=p.cost,_=o[v]||{};for(m in _)_.hasOwnProperty(m)&&(y=_[m],x=g+y,E=f[m],S=typeof f[m]>"u",(S||E>x)&&(f[m]=x,h.push(m,x),l[m]=v))}if(typeof d<"u"&&typeof f[d]>"u"){var w=["Could not find a path from ",c," to ",d,"."].join("");throw new Error(w)}return l},extract_shortest_path_from_predecessor_list:function(o,c){for(var d=[],l=c;l;)d.push(l),o[l],l=o[l];return d.reverse(),d},find_path:function(o,c,d){var l=a.single_source_shortest_paths(o,c,d);return a.extract_shortest_path_from_predecessor_list(l,d)},PriorityQueue:{make:function(o){var c=a.PriorityQueue,d={},l;o=o||{};for(l in c)c.hasOwnProperty(l)&&(d[l]=c[l]);return d.queue=[],d.sorter=o.sorter||c.default_sorter,d},default_sorter:function(o,c){return o.cost-c.cost},push:function(o,c){var d={value:o,cost:c};this.queue.push(d),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};u.exports=a}),"../node_modules/encode-utf8/index.js":(u=>{u.exports=function(o){for(var c=[],d=o.length,l=0;l<d;l++){var f=o.charCodeAt(l);if(f>=55296&&f<=56319&&d>l+1){var h=o.charCodeAt(l+1);h>=56320&&h<=57343&&(f=(f-55296)*1024+h-56320+65536,l+=1)}if(f<128){c.push(f);continue}if(f<2048){c.push(f>>6|192),c.push(f&63|128);continue}if(f<55296||f>=57344&&f<65536){c.push(f>>12|224),c.push(f>>6&63|128),c.push(f&63|128);continue}if(f>=65536&&f<=1114111){c.push(f>>18|240),c.push(f>>12&63|128),c.push(f>>6&63|128),c.push(f&63|128);continue}c.push(239,191,189)}return new Uint8Array(c).buffer}}),"../node_modules/eventemitter3/index.js":(u=>{var a=Object.prototype.hasOwnProperty,o="~";function c(){}Object.create&&(c.prototype=Object.create(null),new c().__proto__||(o=!1));function d(p,v,m){this.fn=p,this.context=v,this.once=m||!1}function l(p,v,m,g,_){if(typeof m!="function")throw new TypeError("The listener must be a function");var y=new d(m,g||p,_),x=o?o+v:v;return p._events[x]?p._events[x].fn?p._events[x]=[p._events[x],y]:p._events[x].push(y):(p._events[x]=y,p._eventsCount++),p}function f(p,v){--p._eventsCount===0?p._events=new c:delete p._events[v]}function h(){this._events=new c,this._eventsCount=0}h.prototype.eventNames=function(){var v=[],m,g;if(this._eventsCount===0)return v;for(g in m=this._events)a.call(m,g)&&v.push(o?g.slice(1):g);return Object.getOwnPropertySymbols?v.concat(Object.getOwnPropertySymbols(m)):v},h.prototype.listeners=function(v){var m=o?o+v:v,g=this._events[m];if(!g)return[];if(g.fn)return[g.fn];for(var _=0,y=g.length,x=new Array(y);_<y;_++)x[_]=g[_].fn;return x},h.prototype.listenerCount=function(v){var m=o?o+v:v,g=this._events[m];return g?g.fn?1:g.length:0},h.prototype.emit=function(v,m,g,_,y,x){var E=o?o+v:v;if(!this._events[E])return!1;var S=this._events[E],w=arguments.length,R,P;if(S.fn){switch(S.once&&this.removeListener(v,S.fn,void 0,!0),w){case 1:return S.fn.call(S.context),!0;case 2:return S.fn.call(S.context,m),!0;case 3:return S.fn.call(S.context,m,g),!0;case 4:return S.fn.call(S.context,m,g,_),!0;case 5:return S.fn.call(S.context,m,g,_,y),!0;case 6:return S.fn.call(S.context,m,g,_,y,x),!0}for(P=1,R=new Array(w-1);P<w;P++)R[P-1]=arguments[P];S.fn.apply(S.context,R)}else{var b=S.length,M;for(P=0;P<b;P++)switch(S[P].once&&this.removeListener(v,S[P].fn,void 0,!0),w){case 1:S[P].fn.call(S[P].context);break;case 2:S[P].fn.call(S[P].context,m);break;case 3:S[P].fn.call(S[P].context,m,g);break;case 4:S[P].fn.call(S[P].context,m,g,_);break;default:if(!R)for(M=1,R=new Array(w-1);M<w;M++)R[M-1]=arguments[M];S[P].fn.apply(S[P].context,R)}}return!0},h.prototype.on=function(v,m,g){return l(this,v,m,g,!1)},h.prototype.once=function(v,m,g){return l(this,v,m,g,!0)},h.prototype.removeListener=function(v,m,g,_){var y=o?o+v:v;if(!this._events[y])return this;if(!m)return f(this,y),this;var x=this._events[y];if(x.fn)x.fn===m&&(!_||x.once)&&(!g||x.context===g)&&f(this,y);else{for(var E=0,S=[],w=x.length;E<w;E++)(x[E].fn!==m||_&&!x[E].once||g&&x[E].context!==g)&&S.push(x[E]);S.length?this._events[y]=S.length===1?S[0]:S:f(this,y)}return this},h.prototype.removeAllListeners=function(v){var m;return v?(m=o?o+v:v,this._events[m]&&f(this,m)):(this._events=new c,this._eventsCount=0),this},h.prototype.off=h.prototype.removeListener,h.prototype.addListener=h.prototype.on,h.prefixed=o,h.EventEmitter=h,u.exports=h}),"../node_modules/filter-obj/index.js":(u=>{u.exports=function(a,o){for(var c={},d=Object.keys(a),l=Array.isArray(o),f=0;f<d.length;f++){var h=d[f],p=a[h];(l?o.indexOf(h)!==-1:o(h,p,a))&&(c[h]=p)}return c}}),"../node_modules/get-func-name/index.js":(u=>{var a=Function.prototype.toString,o=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function c(d){if(typeof d!="function")return null;var l="";if(typeof Function.prototype.name>"u"&&typeof d.name>"u"){var f=a.call(d).match(o);f&&(l=f[1])}else l=d.name;return l}u.exports=c}),"../node_modules/isarray/index.js":(u=>{var a={}.toString;u.exports=Array.isArray||function(o){return a.call(o)=="[object Array]"}}),"../node_modules/loglevel/lib/loglevel.js":(function(u,a,o){var c,d;(function(l,f){c=f,d=typeof c=="function"?c.call(a,o,a,u):c,d!==void 0&&(u.exports=d)})(this,function(){var l=function(){},f="undefined",h=typeof window!==f&&typeof window.navigator!==f&&/Trident\/|MSIE /.test(window.navigator.userAgent),p=["trace","debug","info","warn","error"];function v(P,b){var M=P[b];if(typeof M.bind=="function")return M.bind(P);try{return Function.prototype.bind.call(M,P)}catch{return function(){return Function.prototype.apply.apply(M,[P,arguments])}}}function m(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function g(P){return P==="debug"&&(P="log"),typeof console===f?!1:P==="trace"&&h?m:console[P]!==void 0?v(console,P):console.log!==void 0?v(console,"log"):l}function _(P,b){for(var M=0;M<p.length;M++){var A=p[M];this[A]=M<P?l:this.methodFactory(A,P,b)}this.log=this.debug}function y(P,b,M){return function(){typeof console!==f&&(_.call(this,b,M),this[P].apply(this,arguments))}}function x(P,b,M){return g(P)||y.apply(this,arguments)}function E(P,b,M){var A=this,O;b=b??"WARN";var U="loglevel";typeof P=="string"?U+=":"+P:typeof P=="symbol"&&(U=void 0);function C(G){var ae=(p[G]||"silent").toUpperCase();if(!(typeof window===f||!U)){try{window.localStorage[U]=ae;return}catch{}try{window.document.cookie=encodeURIComponent(U)+"="+ae+";"}catch{}}}function D(){var G;if(!(typeof window===f||!U)){try{G=window.localStorage[U]}catch{}if(typeof G===f)try{var ae=window.document.cookie,oe=ae.indexOf(encodeURIComponent(U)+"=");oe!==-1&&(G=/^([^;]+)/.exec(ae.slice(oe))[1])}catch{}return A.levels[G]===void 0&&(G=void 0),G}}function F(){if(!(typeof window===f||!U)){try{window.localStorage.removeItem(U);return}catch{}try{window.document.cookie=encodeURIComponent(U)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}A.name=P,A.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},A.methodFactory=M||x,A.getLevel=function(){return O},A.setLevel=function(G,ae){if(typeof G=="string"&&A.levels[G.toUpperCase()]!==void 0&&(G=A.levels[G.toUpperCase()]),typeof G=="number"&&G>=0&&G<=A.levels.SILENT){if(O=G,ae!==!1&&C(G),_.call(A,G,P),typeof console===f&&G<A.levels.SILENT)return"No console available for logging"}else throw"log.setLevel() called with invalid level: "+G},A.setDefaultLevel=function(G){b=G,D()||A.setLevel(G,!1)},A.resetLevel=function(){A.setLevel(b,!1),F()},A.enableAll=function(G){A.setLevel(A.levels.TRACE,G)},A.disableAll=function(G){A.setLevel(A.levels.SILENT,G)};var z=D();z==null&&(z=b),A.setLevel(z,!1)}var S=new E,w={};S.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var M=w[b];return M||(M=w[b]=new E(b,S.getLevel(),S.methodFactory)),M};var R=typeof window!==f?window.log:void 0;return S.noConflict=function(){return typeof window!==f&&window.log===S&&(window.log=R),S},S.getLoggers=function(){return w},S.default=S,S})}),"../node_modules/loupe/loupe.js":(function(u,a,o){(function(c,d){d(a)})(this,(function(c){function d(H){"@babel/helpers - typeof";return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?d=function(J){return typeof J}:d=function(J){return J&&typeof Symbol=="function"&&J.constructor===Symbol&&J!==Symbol.prototype?"symbol":typeof J},d(H)}function l(H,J){return f(H)||h(H,J)||p(H,J)||m()}function f(H){if(Array.isArray(H))return H}function h(H,J){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(H)))){var be=[],Me=!0,W=!1,me=void 0;try{for(var Ee=H[Symbol.iterator](),Pe;!(Me=(Pe=Ee.next()).done)&&(be.push(Pe.value),!(J&&be.length===J));Me=!0);}catch(He){W=!0,me=He}finally{try{!Me&&Ee.return!=null&&Ee.return()}finally{if(W)throw me}}return be}}function p(H,J){if(H){if(typeof H=="string")return v(H,J);var be=Object.prototype.toString.call(H).slice(8,-1);if(be==="Object"&&H.constructor&&(be=H.constructor.name),be==="Map"||be==="Set")return Array.from(H);if(be==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(be))return v(H,J)}}function v(H,J){(J==null||J>H.length)&&(J=H.length);for(var be=0,Me=new Array(J);be<J;be++)Me[be]=H[be];return Me}function m(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var g={bold:["1","22"],dim:["2","22"],italic:["3","23"],underline:["4","24"],inverse:["7","27"],hidden:["8","28"],strike:["9","29"],black:["30","39"],red:["31","39"],green:["32","39"],yellow:["33","39"],blue:["34","39"],magenta:["35","39"],cyan:["36","39"],white:["37","39"],brightblack:["30;1","39"],brightred:["31;1","39"],brightgreen:["32;1","39"],brightyellow:["33;1","39"],brightblue:["34;1","39"],brightmagenta:["35;1","39"],brightcyan:["36;1","39"],brightwhite:["37;1","39"],grey:["90","39"]},_={special:"cyan",number:"yellow",bigint:"yellow",boolean:"yellow",undefined:"grey",null:"bold",string:"green",symbol:"green",date:"magenta",regexp:"red"},y="…";function x(H,J){var be=g[_[J]]||g[J];return be?"\x1B[".concat(be[0],"m").concat(String(H),"\x1B[").concat(be[1],"m"):String(H)}function E(){var H=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},J=H.showHidden,be=J===void 0?!1:J,Me=H.depth,W=Me===void 0?2:Me,me=H.colors,Ee=me===void 0?!1:me,Pe=H.customInspect,He=Pe===void 0?!0:Pe,Fe=H.showProxy,st=Fe===void 0?!1:Fe,Ke=H.maxArrayLength,nt=Ke===void 0?1/0:Ke,Tt=H.breakLength,bt=Tt===void 0?1/0:Tt,ut=H.seen,St=ut===void 0?[]:ut,xi=H.truncate,Sr=xi===void 0?1/0:xi,bi=H.stylize,nl=bi===void 0?String:bi,V={showHidden:!!be,depth:Number(W),colors:!!Ee,customInspect:!!He,showProxy:!!st,maxArrayLength:Number(nt),breakLength:Number(bt),truncate:Number(Sr),seen:St,stylize:nl};return V.colors&&(V.stylize=x),V}function S(H,J){var be=arguments.length>2&&arguments[2]!==void 0?arguments[2]:y;H=String(H);var Me=be.length,W=H.length;return Me>J&&W>Me?be:W>J&&W>Me?"".concat(H.slice(0,J-Me)).concat(be):H}function w(H,J,be){var Me=arguments.length>3&&arguments[3]!==void 0?arguments[3]:", ";be=be||J.inspect;var W=H.length;if(W===0)return"";for(var me=J.truncate,Ee="",Pe="",He="",Fe=0;Fe<W;Fe+=1){var st=Fe+1===H.length,Ke=Fe+2===H.length;He="".concat(y,"(").concat(H.length-Fe,")");var nt=H[Fe];J.truncate=me-Ee.length-(st?0:Me.length);var Tt=Pe||be(nt,J)+(st?"":Me),bt=Ee.length+Tt.length,ut=bt+He.length;if(st&&bt>me&&Ee.length+He.length<=me||!st&&!Ke&&ut>me||(Pe=st?"":be(H[Fe+1],J)+(Ke?"":Me),!st&&Ke&&ut>me&&bt+Pe.length>me))break;if(Ee+=Tt,!st&&!Ke&&bt+Pe.length>=me){He="".concat(y,"(").concat(H.length-Fe-1,")");break}He=""}return"".concat(Ee).concat(He)}function R(H){return H.match(/^[a-zA-Z_][a-zA-Z_0-9]*$/)?H:JSON.stringify(H).replace(/'/g,"\\'").replace(/\\"/g,'"').replace(/(^"|"$)/g,"'")}function P(H,J){var be=l(H,2),Me=be[0],W=be[1];return J.truncate-=2,typeof Me=="string"?Me=R(Me):typeof Me!="number"&&(Me="[".concat(J.inspect(Me,J),"]")),J.truncate-=Me.length,W=J.inspect(W,J),"".concat(Me,": ").concat(W)}function b(H,J){var be=Object.keys(H).slice(H.length);if(!H.length&&!be.length)return"[]";J.truncate-=4;var Me=w(H,J);J.truncate-=Me.length;var W="";return be.length&&(W=w(be.map(function(me){return[me,H[me]]}),J,P)),"[ ".concat(Me).concat(W?", ".concat(W):""," ]")}var M=Function.prototype.toString,A=/\s*function(?:\s|\s*\/\*[^(?:*\/)]+\*\/\s*)*([^\s\(\/]+)/;function O(H){if(typeof H!="function")return null;var J="";if(typeof Function.prototype.name>"u"&&typeof H.name>"u"){var be=M.call(H).match(A);be&&(J=be[1])}else J=H.name;return J}var U=O,C=function(J){return typeof Buffer=="function"&&J instanceof Buffer?"Buffer":J[Symbol.toStringTag]?J[Symbol.toStringTag]:U(J.constructor)};function D(H,J){var be=C(H);J.truncate-=be.length+4;var Me=Object.keys(H).slice(H.length);if(!H.length&&!Me.length)return"".concat(be,"[]");for(var W="",me=0;me<H.length;me++){var Ee="".concat(J.stylize(S(H[me],J.truncate),"number")).concat(me===H.length-1?"":", ");if(J.truncate-=Ee.length,H[me]!==H.length&&J.truncate<=3){W+="".concat(y,"(").concat(H.length-H[me]+1,")");break}W+=Ee}var Pe="";return Me.length&&(Pe=w(Me.map(function(He){return[He,H[He]]}),J,P)),"".concat(be,"[ ").concat(W).concat(Pe?", ".concat(Pe):""," ]")}function F(H,J){var be=H.toJSON();if(be===null)return"Invalid Date";var Me=be.split("T"),W=Me[0];return J.stylize("".concat(W,"T").concat(S(Me[1],J.truncate-W.length-1)),"date")}function z(H,J){var be=U(H);return be?J.stylize("[Function ".concat(S(be,J.truncate-11),"]"),"special"):J.stylize("[Function]","special")}function G(H,J){var be=l(H,2),Me=be[0],W=be[1];return J.truncate-=4,Me=J.inspect(Me,J),J.truncate-=Me.length,W=J.inspect(W,J),"".concat(Me," => ").concat(W)}function ae(H){var J=[];return H.forEach(function(be,Me){J.push([Me,be])}),J}function oe(H,J){var be=H.size-1;return be<=0?"Map{}":(J.truncate-=7,"Map{ ".concat(w(ae(H),J,G)," }"))}var ee=Number.isNaN||function(H){return H!==H};function ue(H,J){return ee(H)?J.stylize("NaN","number"):H===1/0?J.stylize("Infinity","number"):H===-1/0?J.stylize("-Infinity","number"):H===0?J.stylize(1/H===1/0?"+0":"-0","number"):J.stylize(S(H,J.truncate),"number")}function se(H,J){var be=S(H.toString(),J.truncate-1);return be!==y&&(be+="n"),J.stylize(be,"bigint")}function ce(H,J){var be=H.toString().split("/")[2],Me=J.truncate-(2+be.length),W=H.source;return J.stylize("/".concat(S(W,Me),"/").concat(be),"regexp")}function k(H){var J=[];return H.forEach(function(be){J.push(be)}),J}function X(H,J){return H.size===0?"Set{}":(J.truncate-=7,"Set{ ".concat(w(k(H),J)," }"))}var re=new RegExp("['\\u0000-\\u001f\\u007f-\\u009f\\u00ad\\u0600-\\u0604\\u070f\\u17b4\\u17b5\\u200c-\\u200f\\u2028-\\u202f\\u2060-\\u206f\\ufeff\\ufff0-\\uffff]","g"),he={"\b":"\\b","	":"\\t","\n":"\\n","\f":"\\f","\r":"\\r","'":"\\'","\\":"\\\\"},ve=16;function B(H){return he[H]||"\\u".concat("0000".concat(H.charCodeAt(0).toString(ve)).slice(-4))}function N(H,J){return re.test(H)&&(H=H.replace(re,B)),J.stylize("'".concat(S(H,J.truncate-2),"'"),"string")}function T(H){return"description"in Symbol.prototype?H.description?"Symbol(".concat(H.description,")"):"Symbol()":H.toString()}var K=function(){return"Promise{…}"};try{var $=process.binding("util"),Y=$.getPromiseDetails,Z=$.kPending,te=$.kRejected;Array.isArray(Y(Promise.resolve()))&&(K=function(J,be){var Me=Y(J),W=l(Me,2),me=W[0],Ee=W[1];return me===Z?"Promise{<pending>}":"Promise".concat(me===te?"!":"","{").concat(be.inspect(Ee,be),"}")})}catch{}var Q=K;function L(H,J){var be=Object.getOwnPropertyNames(H),Me=Object.getOwnPropertySymbols?Object.getOwnPropertySymbols(H):[];if(be.length===0&&Me.length===0)return"{}";if(J.truncate-=4,J.seen=J.seen||[],J.seen.indexOf(H)>=0)return"[Circular]";J.seen.push(H);var W=w(be.map(function(Pe){return[Pe,H[Pe]]}),J,P),me=w(Me.map(function(Pe){return[Pe,H[Pe]]}),J,P);J.seen.pop();var Ee="";return W&&me&&(Ee=", "),"{ ".concat(W).concat(Ee).concat(me," }")}var I=typeof Symbol<"u"&&Symbol.toStringTag?Symbol.toStringTag:!1;function j(H,J){var be="";return I&&I in H&&(be=H[I]),be=be||U(H.constructor),(!be||be==="_class")&&(be="<Anonymous Class>"),J.truncate-=be.length,"".concat(be).concat(L(H,J))}function ie(H,J){return H.length===0?"Arguments[]":(J.truncate-=13,"Arguments[ ".concat(w(H,J)," ]"))}var de=["stack","line","column","name","message","fileName","lineNumber","columnNumber","number","description"];function pe(H,J){var be=Object.getOwnPropertyNames(H).filter(function(Ee){return de.indexOf(Ee)===-1}),Me=H.name;J.truncate-=Me.length;var W="";typeof H.message=="string"?W=S(H.message,J.truncate):be.unshift("message"),W=W?": ".concat(W):"",J.truncate-=W.length+5;var me=w(be.map(function(Ee){return[Ee,H[Ee]]}),J,P);return"".concat(Me).concat(W).concat(me?" { ".concat(me," }"):"")}function Re(H,J){var be=l(H,2),Me=be[0],W=be[1];return J.truncate-=3,W?"".concat(J.stylize(Me,"yellow"),"=").concat(J.stylize('"'.concat(W,'"'),"string")):"".concat(J.stylize(Me,"yellow"))}function Se(H,J){return w(H,J,Te,`
`)}function Te(H,J){var be=H.getAttributeNames(),Me=H.tagName.toLowerCase(),W=J.stylize("<".concat(Me),"special"),me=J.stylize(">","special"),Ee=J.stylize("</".concat(Me,">"),"special");J.truncate-=Me.length*2+5;var Pe="";be.length>0&&(Pe+=" ",Pe+=w(be.map(function(st){return[st,H.getAttribute(st)]}),J,Re," ")),J.truncate-=Pe.length;var He=J.truncate,Fe=Se(H.children,J);return Fe&&Fe.length>He&&(Fe="".concat(y,"(").concat(H.children.length,")")),"".concat(W).concat(Pe).concat(me).concat(Fe).concat(Ee)}var je=typeof Symbol=="function"&&typeof Symbol.for=="function",Ae=je?Symbol.for("chai/inspect"):"@@chai/inspect",Ce=!1;try{var Ge=o("?9a07");Ce=Ge.inspect?Ge.inspect.custom:!1}catch{Ce=!1}function Xe(){this.key="chai/loupe__"+Math.random()+Date.now()}Xe.prototype={get:function(J){return J[this.key]},has:function(J){return this.key in J},set:function(J,be){Object.isExtensible(J)&&Object.defineProperty(J,this.key,{value:be,configurable:!0})}};var De=new(typeof WeakMap=="function"?WeakMap:Xe),ye={},Ie={undefined:function(J,be){return be.stylize("undefined","undefined")},null:function(J,be){return be.stylize(null,"null")},boolean:function(J,be){return be.stylize(J,"boolean")},Boolean:function(J,be){return be.stylize(J,"boolean")},number:ue,Number:ue,bigint:se,BigInt:se,string:N,String:N,function:z,Function:z,symbol:T,Symbol:T,Array:b,Date:F,Map:oe,Set:X,RegExp:ce,Promise:Q,WeakSet:function(J,be){return be.stylize("WeakSet{…}","special")},WeakMap:function(J,be){return be.stylize("WeakMap{…}","special")},Arguments:ie,Int8Array:D,Uint8Array:D,Uint8ClampedArray:D,Int16Array:D,Uint16Array:D,Int32Array:D,Uint32Array:D,Float32Array:D,Float64Array:D,Generator:function(){return""},DataView:function(){return""},ArrayBuffer:function(){return""},Error:pe,HTMLCollection:Se,NodeList:Se},Ne=function(J,be,Me){return Ae in J&&typeof J[Ae]=="function"?J[Ae](be):Ce&&Ce in J&&typeof J[Ce]=="function"?J[Ce](be.depth,be):"inspect"in J&&typeof J.inspect=="function"?J.inspect(be.depth,be):"constructor"in J&&De.has(J.constructor)?De.get(J.constructor)(J,be):ye[Me]?ye[Me](J,be):""},ne=Object.prototype.toString;function Oe(H,J){J=E(J),J.inspect=Oe;var be=J,Me=be.customInspect,W=H===null?"null":d(H);if(W==="object"&&(W=ne.call(H).slice(8,-1)),Ie[W])return Ie[W](H,J);if(Me&&H){var me=Ne(H,J,W);if(me)return typeof me=="string"?me:Oe(me,J)}var Ee=H?Object.getPrototypeOf(H):!1;return Ee===Object.prototype||Ee===null?L(H,J):H&&typeof HTMLElement=="function"&&H instanceof HTMLElement?Te(H,J):"constructor"in H?H.constructor!==Object?j(H,J):L(H,J):H===Object(H)?L(H,J):J.stylize(String(H),W)}function xe(H,J){return De.has(H)?!1:(De.set(H,J),!0)}function we(H,J){return H in ye?!1:(ye[H]=J,!0)}var ze=Ae;c.custom=ze,c.default=Oe,c.inspect=Oe,c.registerConstructor=xe,c.registerStringTag=we,Object.defineProperty(c,"__esModule",{value:!0})}))}),"../node_modules/pathval/index.js":(u=>{function a(p,v){return typeof p>"u"||p===null?!1:v in Object(p)}function o(p){var v=p.replace(/([^\\])\[/g,"$1.["),m=v.match(/(\\\.|[^.]+?)+/g);return m.map(function(_){if(_==="constructor"||_==="__proto__"||_==="prototype")return{};var y=/^\[(\d+)\]$/,x=y.exec(_),E=null;return x?E={i:parseFloat(x[1])}:E={p:_.replace(/\\([.[\]])/g,"$1")},E})}function c(p,v,m){var g=p,_=null;m=typeof m>"u"?v.length:m;for(var y=0;y<m;y++){var x=v[y];g&&(typeof x.p>"u"?g=g[x.i]:g=g[x.p],y===m-1&&(_=g))}return _}function d(p,v,m){for(var g=p,_=m.length,y=null,x=0;x<_;x++){var E=null,S=null;if(y=m[x],x===_-1)E=typeof y.p>"u"?y.i:y.p,g[E]=v;else if(typeof y.p<"u"&&g[y.p])g=g[y.p];else if(typeof y.i<"u"&&g[y.i])g=g[y.i];else{var w=m[x+1];E=typeof y.p>"u"?y.i:y.p,S=typeof w.p>"u"?[]:{},g[E]=S,g=g[E]}}}function l(p,v){var m=o(v),g=m[m.length-1],_={parent:m.length>1?c(p,m,m.length-1):p,name:g.p||g.i,value:c(p,m)};return _.exists=a(_.parent,_.name),_}function f(p,v){var m=l(p,v);return m.value}function h(p,v,m){var g=o(v);return d(p,m,g),p}u.exports={hasProperty:a,getPathInfo:l,getPathValue:f,setPathValue:h}}),"../node_modules/qrcode/lib/browser.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/can-promise.js"),d=o("../node_modules/qrcode/lib/core/qrcode.js"),l=o("../node_modules/qrcode/lib/renderer/canvas.js"),f=o("../node_modules/qrcode/lib/renderer/svg-tag.js");function h(p,v,m,g,_){const y=[].slice.call(arguments,1),x=y.length,E=typeof y[x-1]=="function";if(!E&&!c())throw new Error("Callback required as last argument");if(E){if(x<2)throw new Error("Too few arguments provided");x===2?(_=m,m=v,v=g=void 0):x===3&&(v.getContext&&typeof _>"u"?(_=g,g=void 0):(_=g,g=m,m=v,v=void 0))}else{if(x<1)throw new Error("Too few arguments provided");return x===1?(m=v,v=g=void 0):x===2&&!v.getContext&&(g=m,m=v,v=void 0),new Promise(function(S,w){try{const R=d.create(m,g);S(p(R,v,g))}catch(R){w(R)}})}try{const S=d.create(m,g);_(null,p(S,v,g))}catch(S){_(S)}}a.create=d.create,a.toCanvas=h.bind(null,l.render),a.toDataURL=h.bind(null,l.renderToDataURL),a.toString=h.bind(null,function(p,v,m){return f.render(p,m)})}),"../node_modules/qrcode/lib/can-promise.js":(u=>{u.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}}),"../node_modules/qrcode/lib/core/alignment-pattern.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/utils.js").getSymbolSize;a.getRowColCoords=function(l){if(l===1)return[];const f=Math.floor(l/7)+2,h=c(l),p=h===145?26:Math.ceil((h-13)/(2*f-2))*2,v=[h-7];for(let m=1;m<f-1;m++)v[m]=v[m-1]-p;return v.push(6),v.reverse()},a.getPositions=function(l){const f=[],h=a.getRowColCoords(l),p=h.length;for(let v=0;v<p;v++)for(let m=0;m<p;m++)v===0&&m===0||v===0&&m===p-1||v===p-1&&m===0||f.push([h[v],h[m]]);return f}}),"../node_modules/qrcode/lib/core/alphanumeric-data.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/mode.js"),d=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function l(f){this.mode=c.ALPHANUMERIC,this.data=f}l.getBitsLength=function(h){return 11*Math.floor(h/2)+6*(h%2)},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(h){let p;for(p=0;p+2<=this.data.length;p+=2){let v=d.indexOf(this.data[p])*45;v+=d.indexOf(this.data[p+1]),h.put(v,11)}this.data.length%2&&h.put(d.indexOf(this.data[p]),6)},u.exports=l}),"../node_modules/qrcode/lib/core/bit-buffer.js":(u=>{function a(){this.buffer=[],this.length=0}a.prototype={get:function(o){const c=Math.floor(o/8);return(this.buffer[c]>>>7-o%8&1)===1},put:function(o,c){for(let d=0;d<c;d++)this.putBit((o>>>c-d-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(o){const c=Math.floor(this.length/8);this.buffer.length<=c&&this.buffer.push(0),o&&(this.buffer[c]|=128>>>this.length%8),this.length++}},u.exports=a}),"../node_modules/qrcode/lib/core/bit-matrix.js":(u=>{function a(o){if(!o||o<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=o,this.data=new Uint8Array(o*o),this.reservedBit=new Uint8Array(o*o)}a.prototype.set=function(o,c,d,l){const f=o*this.size+c;this.data[f]=d,l&&(this.reservedBit[f]=!0)},a.prototype.get=function(o,c){return this.data[o*this.size+c]},a.prototype.xor=function(o,c,d){this.data[o*this.size+c]^=d},a.prototype.isReserved=function(o,c){return this.reservedBit[o*this.size+c]},u.exports=a}),"../node_modules/qrcode/lib/core/byte-data.js":((u,a,o)=>{const c=o("../node_modules/encode-utf8/index.js"),d=o("../node_modules/qrcode/lib/core/mode.js");function l(f){this.mode=d.BYTE,typeof f=="string"&&(f=c(f)),this.data=new Uint8Array(f)}l.getBitsLength=function(h){return h*8},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(f){for(let h=0,p=this.data.length;h<p;h++)f.put(this.data[h],8)},u.exports=l}),"../node_modules/qrcode/lib/core/error-correction-code.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/error-correction-level.js"),d=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],l=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];a.getBlocksCount=function(h,p){switch(p){case c.L:return d[(h-1)*4+0];case c.M:return d[(h-1)*4+1];case c.Q:return d[(h-1)*4+2];case c.H:return d[(h-1)*4+3];default:return}},a.getTotalCodewordsCount=function(h,p){switch(p){case c.L:return l[(h-1)*4+0];case c.M:return l[(h-1)*4+1];case c.Q:return l[(h-1)*4+2];case c.H:return l[(h-1)*4+3];default:return}}}),"../node_modules/qrcode/lib/core/error-correction-level.js":((u,a)=>{a.L={bit:1},a.M={bit:0},a.Q={bit:3},a.H={bit:2};function o(c){if(typeof c!="string")throw new Error("Param is not a string");switch(c.toLowerCase()){case"l":case"low":return a.L;case"m":case"medium":return a.M;case"q":case"quartile":return a.Q;case"h":case"high":return a.H;default:throw new Error("Unknown EC Level: "+c)}}a.isValid=function(d){return d&&typeof d.bit<"u"&&d.bit>=0&&d.bit<4},a.from=function(d,l){if(a.isValid(d))return d;try{return o(d)}catch{return l}}}),"../node_modules/qrcode/lib/core/finder-pattern.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/utils.js").getSymbolSize,d=7;a.getPositions=function(f){const h=c(f);return[[0,0],[h-d,0],[0,h-d]]}}),"../node_modules/qrcode/lib/core/format-info.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/utils.js"),d=1335,l=21522,f=c.getBCHDigit(d);a.getEncodedBits=function(p,v){const m=p.bit<<3|v;let g=m<<10;for(;c.getBCHDigit(g)-f>=0;)g^=d<<c.getBCHDigit(g)-f;return(m<<10|g)^l}}),"../node_modules/qrcode/lib/core/galois-field.js":((u,a)=>{const o=new Uint8Array(512),c=new Uint8Array(256);(function(){let l=1;for(let f=0;f<255;f++)o[f]=l,c[l]=f,l<<=1,l&256&&(l^=285);for(let f=255;f<512;f++)o[f]=o[f-255]})(),a.log=function(l){if(l<1)throw new Error("log("+l+")");return c[l]},a.exp=function(l){return o[l]},a.mul=function(l,f){return l===0||f===0?0:o[c[l]+c[f]]}}),"../node_modules/qrcode/lib/core/kanji-data.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/mode.js"),d=o("../node_modules/qrcode/lib/core/utils.js");function l(f){this.mode=c.KANJI,this.data=f}l.getBitsLength=function(h){return h*13},l.prototype.getLength=function(){return this.data.length},l.prototype.getBitsLength=function(){return l.getBitsLength(this.data.length)},l.prototype.write=function(f){let h;for(h=0;h<this.data.length;h++){let p=d.toSJIS(this.data[h]);if(p>=33088&&p<=40956)p-=33088;else if(p>=57408&&p<=60351)p-=49472;else throw new Error("Invalid SJIS character: "+this.data[h]+`
Make sure your charset is UTF-8`);p=(p>>>8&255)*192+(p&255),f.put(p,13)}},u.exports=l}),"../node_modules/qrcode/lib/core/mask-pattern.js":((u,a)=>{a.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const o={N1:3,N2:3,N3:40,N4:10};a.isValid=function(l){return l!=null&&l!==""&&!isNaN(l)&&l>=0&&l<=7},a.from=function(l){return a.isValid(l)?parseInt(l,10):void 0},a.getPenaltyN1=function(l){const f=l.size;let h=0,p=0,v=0,m=null,g=null;for(let _=0;_<f;_++){p=v=0,m=g=null;for(let y=0;y<f;y++){let x=l.get(_,y);x===m?p++:(p>=5&&(h+=o.N1+(p-5)),m=x,p=1),x=l.get(y,_),x===g?v++:(v>=5&&(h+=o.N1+(v-5)),g=x,v=1)}p>=5&&(h+=o.N1+(p-5)),v>=5&&(h+=o.N1+(v-5))}return h},a.getPenaltyN2=function(l){const f=l.size;let h=0;for(let p=0;p<f-1;p++)for(let v=0;v<f-1;v++){const m=l.get(p,v)+l.get(p,v+1)+l.get(p+1,v)+l.get(p+1,v+1);(m===4||m===0)&&h++}return h*o.N2},a.getPenaltyN3=function(l){const f=l.size;let h=0,p=0,v=0;for(let m=0;m<f;m++){p=v=0;for(let g=0;g<f;g++)p=p<<1&2047|l.get(m,g),g>=10&&(p===1488||p===93)&&h++,v=v<<1&2047|l.get(g,m),g>=10&&(v===1488||v===93)&&h++}return h*o.N3},a.getPenaltyN4=function(l){let f=0;const h=l.data.length;for(let v=0;v<h;v++)f+=l.data[v];return Math.abs(Math.ceil(f*100/h/5)-10)*o.N4};function c(d,l,f){switch(d){case a.Patterns.PATTERN000:return(l+f)%2===0;case a.Patterns.PATTERN001:return l%2===0;case a.Patterns.PATTERN010:return f%3===0;case a.Patterns.PATTERN011:return(l+f)%3===0;case a.Patterns.PATTERN100:return(Math.floor(l/2)+Math.floor(f/3))%2===0;case a.Patterns.PATTERN101:return l*f%2+l*f%3===0;case a.Patterns.PATTERN110:return(l*f%2+l*f%3)%2===0;case a.Patterns.PATTERN111:return(l*f%3+(l+f)%2)%2===0;default:throw new Error("bad maskPattern:"+d)}}a.applyMask=function(l,f){const h=f.size;for(let p=0;p<h;p++)for(let v=0;v<h;v++)f.isReserved(v,p)||f.xor(v,p,c(l,v,p))},a.getBestMask=function(l,f){const h=Object.keys(a.Patterns).length;let p=0,v=1/0;for(let m=0;m<h;m++){f(m),a.applyMask(m,l);const g=a.getPenaltyN1(l)+a.getPenaltyN2(l)+a.getPenaltyN3(l)+a.getPenaltyN4(l);a.applyMask(m,l),g<v&&(v=g,p=m)}return p}}),"../node_modules/qrcode/lib/core/mode.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/version-check.js"),d=o("../node_modules/qrcode/lib/core/regex.js");a.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},a.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},a.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},a.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},a.MIXED={bit:-1},a.getCharCountIndicator=function(h,p){if(!h.ccBits)throw new Error("Invalid mode: "+h);if(!c.isValid(p))throw new Error("Invalid version: "+p);return p>=1&&p<10?h.ccBits[0]:p<27?h.ccBits[1]:h.ccBits[2]},a.getBestModeForData=function(h){return d.testNumeric(h)?a.NUMERIC:d.testAlphanumeric(h)?a.ALPHANUMERIC:d.testKanji(h)?a.KANJI:a.BYTE},a.toString=function(h){if(h&&h.id)return h.id;throw new Error("Invalid mode")},a.isValid=function(h){return h&&h.bit&&h.ccBits};function l(f){if(typeof f!="string")throw new Error("Param is not a string");switch(f.toLowerCase()){case"numeric":return a.NUMERIC;case"alphanumeric":return a.ALPHANUMERIC;case"kanji":return a.KANJI;case"byte":return a.BYTE;default:throw new Error("Unknown mode: "+f)}}a.from=function(h,p){if(a.isValid(h))return h;try{return l(h)}catch{return p}}}),"../node_modules/qrcode/lib/core/numeric-data.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/mode.js");function d(l){this.mode=c.NUMERIC,this.data=l.toString()}d.getBitsLength=function(f){return 10*Math.floor(f/3)+(f%3?f%3*3+1:0)},d.prototype.getLength=function(){return this.data.length},d.prototype.getBitsLength=function(){return d.getBitsLength(this.data.length)},d.prototype.write=function(f){let h,p,v;for(h=0;h+3<=this.data.length;h+=3)p=this.data.substr(h,3),v=parseInt(p,10),f.put(v,10);const m=this.data.length-h;m>0&&(p=this.data.substr(h),v=parseInt(p,10),f.put(v,m*3+1))},u.exports=d}),"../node_modules/qrcode/lib/core/polynomial.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/galois-field.js");a.mul=function(l,f){const h=new Uint8Array(l.length+f.length-1);for(let p=0;p<l.length;p++)for(let v=0;v<f.length;v++)h[p+v]^=c.mul(l[p],f[v]);return h},a.mod=function(l,f){let h=new Uint8Array(l);for(;h.length-f.length>=0;){const p=h[0];for(let m=0;m<f.length;m++)h[m]^=c.mul(f[m],p);let v=0;for(;v<h.length&&h[v]===0;)v++;h=h.slice(v)}return h},a.generateECPolynomial=function(l){let f=new Uint8Array([1]);for(let h=0;h<l;h++)f=a.mul(f,new Uint8Array([1,c.exp(h)]));return f}}),"../node_modules/qrcode/lib/core/qrcode.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/utils.js"),d=o("../node_modules/qrcode/lib/core/error-correction-level.js"),l=o("../node_modules/qrcode/lib/core/bit-buffer.js"),f=o("../node_modules/qrcode/lib/core/bit-matrix.js"),h=o("../node_modules/qrcode/lib/core/alignment-pattern.js"),p=o("../node_modules/qrcode/lib/core/finder-pattern.js"),v=o("../node_modules/qrcode/lib/core/mask-pattern.js"),m=o("../node_modules/qrcode/lib/core/error-correction-code.js"),g=o("../node_modules/qrcode/lib/core/reed-solomon-encoder.js"),_=o("../node_modules/qrcode/lib/core/version.js"),y=o("../node_modules/qrcode/lib/core/format-info.js"),x=o("../node_modules/qrcode/lib/core/mode.js"),E=o("../node_modules/qrcode/lib/core/segments.js");function S(C,D){const F=C.size,z=p.getPositions(D);for(let G=0;G<z.length;G++){const ae=z[G][0],oe=z[G][1];for(let ee=-1;ee<=7;ee++)if(!(ae+ee<=-1||F<=ae+ee))for(let ue=-1;ue<=7;ue++)oe+ue<=-1||F<=oe+ue||(ee>=0&&ee<=6&&(ue===0||ue===6)||ue>=0&&ue<=6&&(ee===0||ee===6)||ee>=2&&ee<=4&&ue>=2&&ue<=4?C.set(ae+ee,oe+ue,!0,!0):C.set(ae+ee,oe+ue,!1,!0))}}function w(C){const D=C.size;for(let F=8;F<D-8;F++){const z=F%2===0;C.set(F,6,z,!0),C.set(6,F,z,!0)}}function R(C,D){const F=h.getPositions(D);for(let z=0;z<F.length;z++){const G=F[z][0],ae=F[z][1];for(let oe=-2;oe<=2;oe++)for(let ee=-2;ee<=2;ee++)oe===-2||oe===2||ee===-2||ee===2||oe===0&&ee===0?C.set(G+oe,ae+ee,!0,!0):C.set(G+oe,ae+ee,!1,!0)}}function P(C,D){const F=C.size,z=_.getEncodedBits(D);let G,ae,oe;for(let ee=0;ee<18;ee++)G=Math.floor(ee/3),ae=ee%3+F-8-3,oe=(z>>ee&1)===1,C.set(G,ae,oe,!0),C.set(ae,G,oe,!0)}function b(C,D,F){const z=C.size,G=y.getEncodedBits(D,F);let ae,oe;for(ae=0;ae<15;ae++)oe=(G>>ae&1)===1,ae<6?C.set(ae,8,oe,!0):ae<8?C.set(ae+1,8,oe,!0):C.set(z-15+ae,8,oe,!0),ae<8?C.set(8,z-ae-1,oe,!0):ae<9?C.set(8,15-ae-1+1,oe,!0):C.set(8,15-ae-1,oe,!0);C.set(z-8,8,1,!0)}function M(C,D){const F=C.size;let z=-1,G=F-1,ae=7,oe=0;for(let ee=F-1;ee>0;ee-=2)for(ee===6&&ee--;;){for(let ue=0;ue<2;ue++)if(!C.isReserved(G,ee-ue)){let se=!1;oe<D.length&&(se=(D[oe]>>>ae&1)===1),C.set(G,ee-ue,se),ae--,ae===-1&&(oe++,ae=7)}if(G+=z,G<0||F<=G){G-=z,z=-z;break}}}function A(C,D,F){const z=new l;F.forEach(function(ue){z.put(ue.mode.bit,4),z.put(ue.getLength(),x.getCharCountIndicator(ue.mode,C)),ue.write(z)});const G=c.getSymbolTotalCodewords(C),ae=m.getTotalCodewordsCount(C,D),oe=(G-ae)*8;for(z.getLengthInBits()+4<=oe&&z.put(0,4);z.getLengthInBits()%8!==0;)z.putBit(0);const ee=(oe-z.getLengthInBits())/8;for(let ue=0;ue<ee;ue++)z.put(ue%2?17:236,8);return O(z,C,D)}function O(C,D,F){const z=c.getSymbolTotalCodewords(D),G=m.getTotalCodewordsCount(D,F),ae=z-G,oe=m.getBlocksCount(D,F),ee=z%oe,ue=oe-ee,se=Math.floor(z/oe),ce=Math.floor(ae/oe),k=ce+1,X=se-ce,re=new g(X);let he=0;const ve=new Array(oe),B=new Array(oe);let N=0;const T=new Uint8Array(C.buffer);for(let te=0;te<oe;te++){const Q=te<ue?ce:k;ve[te]=T.slice(he,he+Q),B[te]=re.encode(ve[te]),he+=Q,N=Math.max(N,Q)}const K=new Uint8Array(z);let $=0,Y,Z;for(Y=0;Y<N;Y++)for(Z=0;Z<oe;Z++)Y<ve[Z].length&&(K[$++]=ve[Z][Y]);for(Y=0;Y<X;Y++)for(Z=0;Z<oe;Z++)K[$++]=B[Z][Y];return K}function U(C,D,F,z){let G;if(Array.isArray(C))G=E.fromArray(C);else if(typeof C=="string"){let se=D;if(!se){const ce=E.rawSplit(C);se=_.getBestVersionForData(ce,F)}G=E.fromString(C,se||40)}else throw new Error("Invalid data");const ae=_.getBestVersionForData(G,F);if(!ae)throw new Error("The amount of data is too big to be stored in a QR Code");if(!D)D=ae;else if(D<ae)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+ae+`.
`);const oe=A(D,F,G),ee=c.getSymbolSize(D),ue=new f(ee);return S(ue,D),w(ue),R(ue,D),b(ue,F,0),D>=7&&P(ue,D),M(ue,oe),isNaN(z)&&(z=v.getBestMask(ue,b.bind(null,ue,F))),v.applyMask(z,ue),b(ue,F,z),{modules:ue,version:D,errorCorrectionLevel:F,maskPattern:z,segments:G}}a.create=function(D,F){if(typeof D>"u"||D==="")throw new Error("No input text");let z=d.M,G,ae;return typeof F<"u"&&(z=d.from(F.errorCorrectionLevel,d.M),G=_.from(F.version),ae=v.from(F.maskPattern),F.toSJISFunc&&c.setToSJISFunction(F.toSJISFunc)),U(D,G,z,ae)}}),"../node_modules/qrcode/lib/core/reed-solomon-encoder.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/polynomial.js");function d(l){this.genPoly=void 0,this.degree=l,this.degree&&this.initialize(this.degree)}d.prototype.initialize=function(f){this.degree=f,this.genPoly=c.generateECPolynomial(this.degree)},d.prototype.encode=function(f){if(!this.genPoly)throw new Error("Encoder not initialized");const h=new Uint8Array(f.length+this.degree);h.set(f);const p=c.mod(h,this.genPoly),v=this.degree-p.length;if(v>0){const m=new Uint8Array(this.degree);return m.set(p,v),m}return p},u.exports=d}),"../node_modules/qrcode/lib/core/regex.js":((u,a)=>{const o="[0-9]+",c="[A-Z $%*+\\-./:]+";let d="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";d=d.replace(/u/g,"\\u");const l="(?:(?![A-Z0-9 $%*+\\-./:]|"+d+`)(?:.|[\r
]))+`;a.KANJI=new RegExp(d,"g"),a.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),a.BYTE=new RegExp(l,"g"),a.NUMERIC=new RegExp(o,"g"),a.ALPHANUMERIC=new RegExp(c,"g");const f=new RegExp("^"+d+"$"),h=new RegExp("^"+o+"$"),p=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");a.testKanji=function(m){return f.test(m)},a.testNumeric=function(m){return h.test(m)},a.testAlphanumeric=function(m){return p.test(m)}}),"../node_modules/qrcode/lib/core/segments.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/mode.js"),d=o("../node_modules/qrcode/lib/core/numeric-data.js"),l=o("../node_modules/qrcode/lib/core/alphanumeric-data.js"),f=o("../node_modules/qrcode/lib/core/byte-data.js"),h=o("../node_modules/qrcode/lib/core/kanji-data.js"),p=o("../node_modules/qrcode/lib/core/regex.js"),v=o("../node_modules/qrcode/lib/core/utils.js"),m=o("../node_modules/dijkstrajs/dijkstra.js");function g(P){return unescape(encodeURIComponent(P)).length}function _(P,b,M){const A=[];let O;for(;(O=P.exec(M))!==null;)A.push({data:O[0],index:O.index,mode:b,length:O[0].length});return A}function y(P){const b=_(p.NUMERIC,c.NUMERIC,P),M=_(p.ALPHANUMERIC,c.ALPHANUMERIC,P);let A,O;return v.isKanjiModeEnabled()?(A=_(p.BYTE,c.BYTE,P),O=_(p.KANJI,c.KANJI,P)):(A=_(p.BYTE_KANJI,c.BYTE,P),O=[]),b.concat(M,A,O).sort(function(C,D){return C.index-D.index}).map(function(C){return{data:C.data,mode:C.mode,length:C.length}})}function x(P,b){switch(b){case c.NUMERIC:return d.getBitsLength(P);case c.ALPHANUMERIC:return l.getBitsLength(P);case c.KANJI:return h.getBitsLength(P);case c.BYTE:return f.getBitsLength(P)}}function E(P){return P.reduce(function(b,M){const A=b.length-1>=0?b[b.length-1]:null;return A&&A.mode===M.mode?(b[b.length-1].data+=M.data,b):(b.push(M),b)},[])}function S(P){const b=[];for(let M=0;M<P.length;M++){const A=P[M];switch(A.mode){case c.NUMERIC:b.push([A,{data:A.data,mode:c.ALPHANUMERIC,length:A.length},{data:A.data,mode:c.BYTE,length:A.length}]);break;case c.ALPHANUMERIC:b.push([A,{data:A.data,mode:c.BYTE,length:A.length}]);break;case c.KANJI:b.push([A,{data:A.data,mode:c.BYTE,length:g(A.data)}]);break;case c.BYTE:b.push([{data:A.data,mode:c.BYTE,length:g(A.data)}])}}return b}function w(P,b){const M={},A={start:{}};let O=["start"];for(let U=0;U<P.length;U++){const C=P[U],D=[];for(let F=0;F<C.length;F++){const z=C[F],G=""+U+F;D.push(G),M[G]={node:z,lastCount:0},A[G]={};for(let ae=0;ae<O.length;ae++){const oe=O[ae];M[oe]&&M[oe].node.mode===z.mode?(A[oe][G]=x(M[oe].lastCount+z.length,z.mode)-x(M[oe].lastCount,z.mode),M[oe].lastCount+=z.length):(M[oe]&&(M[oe].lastCount=z.length),A[oe][G]=x(z.length,z.mode)+4+c.getCharCountIndicator(z.mode,b))}}O=D}for(let U=0;U<O.length;U++)A[O[U]].end=0;return{map:A,table:M}}function R(P,b){let M;const A=c.getBestModeForData(P);if(M=c.from(b,A),M!==c.BYTE&&M.bit<A.bit)throw new Error('"'+P+'" cannot be encoded with mode '+c.toString(M)+`.
 Suggested mode is: `+c.toString(A));switch(M===c.KANJI&&!v.isKanjiModeEnabled()&&(M=c.BYTE),M){case c.NUMERIC:return new d(P);case c.ALPHANUMERIC:return new l(P);case c.KANJI:return new h(P);case c.BYTE:return new f(P)}}a.fromArray=function(b){return b.reduce(function(M,A){return typeof A=="string"?M.push(R(A,null)):A.data&&M.push(R(A.data,A.mode)),M},[])},a.fromString=function(b,M){const A=y(b,v.isKanjiModeEnabled()),O=S(A),U=w(O,M),C=m.find_path(U.map,"start","end"),D=[];for(let F=1;F<C.length-1;F++)D.push(U.table[C[F]].node);return a.fromArray(E(D))},a.rawSplit=function(b){return a.fromArray(y(b,v.isKanjiModeEnabled()))}}),"../node_modules/qrcode/lib/core/utils.js":((u,a)=>{let o;const c=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];a.getSymbolSize=function(l){if(!l)throw new Error('"version" cannot be null or undefined');if(l<1||l>40)throw new Error('"version" should be in range from 1 to 40');return l*4+17},a.getSymbolTotalCodewords=function(l){return c[l]},a.getBCHDigit=function(d){let l=0;for(;d!==0;)l++,d>>>=1;return l},a.setToSJISFunction=function(l){if(typeof l!="function")throw new Error('"toSJISFunc" is not a valid function.');o=l},a.isKanjiModeEnabled=function(){return typeof o<"u"},a.toSJIS=function(l){return o(l)}}),"../node_modules/qrcode/lib/core/version-check.js":((u,a)=>{a.isValid=function(c){return!isNaN(c)&&c>=1&&c<=40}}),"../node_modules/qrcode/lib/core/version.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/core/utils.js"),d=o("../node_modules/qrcode/lib/core/error-correction-code.js"),l=o("../node_modules/qrcode/lib/core/error-correction-level.js"),f=o("../node_modules/qrcode/lib/core/mode.js"),h=o("../node_modules/qrcode/lib/core/version-check.js"),p=7973,v=c.getBCHDigit(p);function m(x,E,S){for(let w=1;w<=40;w++)if(E<=a.getCapacity(w,S,x))return w}function g(x,E){return f.getCharCountIndicator(x,E)+4}function _(x,E){let S=0;return x.forEach(function(w){const R=g(w.mode,E);S+=R+w.getBitsLength()}),S}function y(x,E){for(let S=1;S<=40;S++)if(_(x,S)<=a.getCapacity(S,E,f.MIXED))return S}a.from=function(E,S){return h.isValid(E)?parseInt(E,10):S},a.getCapacity=function(E,S,w){if(!h.isValid(E))throw new Error("Invalid QR Code version");typeof w>"u"&&(w=f.BYTE);const R=c.getSymbolTotalCodewords(E),P=d.getTotalCodewordsCount(E,S),b=(R-P)*8;if(w===f.MIXED)return b;const M=b-g(w,E);switch(w){case f.NUMERIC:return Math.floor(M/10*3);case f.ALPHANUMERIC:return Math.floor(M/11*2);case f.KANJI:return Math.floor(M/13);case f.BYTE:default:return Math.floor(M/8)}},a.getBestVersionForData=function(E,S){let w;const R=l.from(S,l.M);if(Array.isArray(E)){if(E.length>1)return y(E,R);if(E.length===0)return 1;w=E[0]}else w=E;return m(w.mode,w.getLength(),R)},a.getEncodedBits=function(E){if(!h.isValid(E)||E<7)throw new Error("Invalid QR Code version");let S=E<<12;for(;c.getBCHDigit(S)-v>=0;)S^=p<<c.getBCHDigit(S)-v;return E<<12|S}}),"../node_modules/qrcode/lib/renderer/canvas.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/renderer/utils.js");function d(f,h,p){f.clearRect(0,0,h.width,h.height),h.style||(h.style={}),h.height=p,h.width=p,h.style.height=p+"px",h.style.width=p+"px"}function l(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}a.render=function(h,p,v){let m=v,g=p;typeof m>"u"&&(!p||!p.getContext)&&(m=p,p=void 0),p||(g=l()),m=c.getOptions(m);const _=c.getImageWidth(h.modules.size,m),y=g.getContext("2d"),x=y.createImageData(_,_);return c.qrToImageData(x.data,h,m),d(y,g,_),y.putImageData(x,0,0),g},a.renderToDataURL=function(h,p,v){let m=v;typeof m>"u"&&(!p||!p.getContext)&&(m=p,p=void 0),m||(m={});const g=a.render(h,p,m),_=m.type||"image/png",y=m.rendererOpts||{};return g.toDataURL(_,y.quality)}}),"../node_modules/qrcode/lib/renderer/svg-tag.js":((u,a,o)=>{const c=o("../node_modules/qrcode/lib/renderer/utils.js");function d(h,p){const v=h.a/255,m=p+'="'+h.hex+'"';return v<1?m+" "+p+'-opacity="'+v.toFixed(2).slice(1)+'"':m}function l(h,p,v){let m=h+p;return typeof v<"u"&&(m+=" "+v),m}function f(h,p,v){let m="",g=0,_=!1,y=0;for(let x=0;x<h.length;x++){const E=Math.floor(x%p),S=Math.floor(x/p);!E&&!_&&(_=!0),h[x]?(y++,x>0&&E>0&&h[x-1]||(m+=_?l("M",E+v,.5+S+v):l("m",g,0),g=0,_=!1),E+1<p&&h[x+1]||(m+=l("h",y),y=0)):g++}return m}a.render=function(p,v,m){const g=c.getOptions(v),_=p.modules.size,y=p.modules.data,x=_+g.margin*2,E=g.color.light.a?"<path "+d(g.color.light,"fill")+' d="M0 0h'+x+"v"+x+'H0z"/>':"",S="<path "+d(g.color.dark,"stroke")+' d="'+f(y,_,g.margin)+'"/>',w='viewBox="0 0 '+x+" "+x+'"',P='<svg xmlns="http://www.w3.org/2000/svg" '+(g.width?'width="'+g.width+'" height="'+g.width+'" ':"")+w+' shape-rendering="crispEdges">'+E+S+`</svg>
`;return typeof m=="function"&&m(null,P),P}}),"../node_modules/qrcode/lib/renderer/utils.js":((u,a)=>{function o(c){if(typeof c=="number"&&(c=c.toString()),typeof c!="string")throw new Error("Color should be defined as hex string");let d=c.slice().replace("#","").split("");if(d.length<3||d.length===5||d.length>8)throw new Error("Invalid hex color: "+c);(d.length===3||d.length===4)&&(d=Array.prototype.concat.apply([],d.map(function(f){return[f,f]}))),d.length===6&&d.push("F","F");const l=parseInt(d.join(""),16);return{r:l>>24&255,g:l>>16&255,b:l>>8&255,a:l&255,hex:"#"+d.slice(0,6).join("")}}a.getOptions=function(d){d||(d={}),d.color||(d.color={});const l=typeof d.margin>"u"||d.margin===null||d.margin<0?4:d.margin,f=d.width&&d.width>=21?d.width:void 0,h=d.scale||4;return{width:f,scale:f?4:h,margin:l,color:{dark:o(d.color.dark||"#000000ff"),light:o(d.color.light||"#ffffffff")},type:d.type,rendererOpts:d.rendererOpts||{}}},a.getScale=function(d,l){return l.width&&l.width>=d+l.margin*2?l.width/(d+l.margin*2):l.scale},a.getImageWidth=function(d,l){const f=a.getScale(d,l);return Math.floor((d+l.margin*2)*f)},a.qrToImageData=function(d,l,f){const h=l.modules.size,p=l.modules.data,v=a.getScale(h,f),m=Math.floor((h+f.margin*2)*v),g=f.margin*v,_=[f.color.light,f.color.dark];for(let y=0;y<m;y++)for(let x=0;x<m;x++){let E=(y*m+x)*4,S=f.color.light;if(y>=g&&x>=g&&y<m-g&&x<m-g){const w=Math.floor((y-g)/v),R=Math.floor((x-g)/v);S=_[p[w*h+R]?1:0]}d[E++]=S.r,d[E++]=S.g,d[E++]=S.b,d[E]=S.a}}}),"../node_modules/query-string/index.js":((u,a,o)=>{const c=o("../node_modules/strict-uri-encode/index.js"),d=o("../node_modules/decode-uri-component/index.js"),l=o("../node_modules/split-on-first/index.js"),f=o("../node_modules/filter-obj/index.js"),h=P=>P==null;function p(P){switch(P.arrayFormat){case"index":return b=>(M,A)=>{const O=M.length;return A===void 0||P.skipNull&&A===null||P.skipEmptyString&&A===""?M:A===null?[...M,[g(b,P),"[",O,"]"].join("")]:[...M,[g(b,P),"[",g(O,P),"]=",g(A,P)].join("")]};case"bracket":return b=>(M,A)=>A===void 0||P.skipNull&&A===null||P.skipEmptyString&&A===""?M:A===null?[...M,[g(b,P),"[]"].join("")]:[...M,[g(b,P),"[]=",g(A,P)].join("")];case"comma":case"separator":return b=>(M,A)=>A==null||A.length===0?M:M.length===0?[[g(b,P),"=",g(A,P)].join("")]:[[M,g(A,P)].join(P.arrayFormatSeparator)];default:return b=>(M,A)=>A===void 0||P.skipNull&&A===null||P.skipEmptyString&&A===""?M:A===null?[...M,g(b,P)]:[...M,[g(b,P),"=",g(A,P)].join("")]}}function v(P){let b;switch(P.arrayFormat){case"index":return(M,A,O)=>{if(b=/\[(\d*)\]$/.exec(M),M=M.replace(/\[\d*\]$/,""),!b){O[M]=A;return}O[M]===void 0&&(O[M]={}),O[M][b[1]]=A};case"bracket":return(M,A,O)=>{if(b=/(\[\])$/.exec(M),M=M.replace(/\[\]$/,""),!b){O[M]=A;return}if(O[M]===void 0){O[M]=[A];return}O[M]=[].concat(O[M],A)};case"comma":case"separator":return(M,A,O)=>{const U=typeof A=="string"&&A.includes(P.arrayFormatSeparator),C=typeof A=="string"&&!U&&_(A,P).includes(P.arrayFormatSeparator);A=C?_(A,P):A;const D=U||C?A.split(P.arrayFormatSeparator).map(F=>_(F,P)):A===null?A:_(A,P);O[M]=D};default:return(M,A,O)=>{if(O[M]===void 0){O[M]=A;return}O[M]=[].concat(O[M],A)}}}function m(P){if(typeof P!="string"||P.length!==1)throw new TypeError("arrayFormatSeparator must be single character string")}function g(P,b){return b.encode?b.strict?c(P):encodeURIComponent(P):P}function _(P,b){return b.decode?d(P):P}function y(P){return Array.isArray(P)?P.sort():typeof P=="object"?y(Object.keys(P)).sort((b,M)=>Number(b)-Number(M)).map(b=>P[b]):P}function x(P){const b=P.indexOf("#");return b!==-1&&(P=P.slice(0,b)),P}function E(P){let b="";const M=P.indexOf("#");return M!==-1&&(b=P.slice(M)),b}function S(P){P=x(P);const b=P.indexOf("?");return b===-1?"":P.slice(b+1)}function w(P,b){return b.parseNumbers&&!Number.isNaN(Number(P))&&typeof P=="string"&&P.trim()!==""?P=Number(P):b.parseBooleans&&P!==null&&(P.toLowerCase()==="true"||P.toLowerCase()==="false")&&(P=P.toLowerCase()==="true"),P}function R(P,b){b=Object.assign({decode:!0,sort:!0,arrayFormat:"none",arrayFormatSeparator:",",parseNumbers:!1,parseBooleans:!1},b),m(b.arrayFormatSeparator);const M=v(b),A=Object.create(null);if(typeof P!="string"||(P=P.trim().replace(/^[?#&]/,""),!P))return A;for(const O of P.split("&")){if(O==="")continue;let[U,C]=l(b.decode?O.replace(/\+/g," "):O,"=");C=C===void 0?null:["comma","separator"].includes(b.arrayFormat)?C:_(C,b),M(_(U,b),C,A)}for(const O of Object.keys(A)){const U=A[O];if(typeof U=="object"&&U!==null)for(const C of Object.keys(U))U[C]=w(U[C],b);else A[O]=w(U,b)}return b.sort===!1?A:(b.sort===!0?Object.keys(A).sort():Object.keys(A).sort(b.sort)).reduce((O,U)=>{const C=A[U];return C&&typeof C=="object"&&!Array.isArray(C)?O[U]=y(C):O[U]=C,O},Object.create(null))}a.extract=S,a.parse=R,a.stringify=(P,b)=>{if(!P)return"";b=Object.assign({encode:!0,strict:!0,arrayFormat:"none",arrayFormatSeparator:","},b),m(b.arrayFormatSeparator);const M=C=>b.skipNull&&h(P[C])||b.skipEmptyString&&P[C]==="",A=p(b),O={};for(const C of Object.keys(P))M(C)||(O[C]=P[C]);const U=Object.keys(O);return b.sort!==!1&&U.sort(b.sort),U.map(C=>{const D=P[C];return D===void 0?"":D===null?g(C,b):Array.isArray(D)?D.reduce(A(C),[]).join("&"):g(C,b)+"="+g(D,b)}).filter(C=>C.length>0).join("&")},a.parseUrl=(P,b)=>{b=Object.assign({decode:!0},b);const[M,A]=l(P,"#");return Object.assign({url:M.split("?")[0]||"",query:R(S(P),b)},b&&b.parseFragmentIdentifier&&A?{fragmentIdentifier:_(A,b)}:{})},a.stringifyUrl=(P,b)=>{b=Object.assign({encode:!0,strict:!0},b);const M=x(P.url).split("?")[0]||"",A=a.extract(P.url),O=a.parse(A,{sort:!1}),U=Object.assign(O,P.query);let C=a.stringify(U,b);C&&(C=`?${C}`);let D=E(P.url);return P.fragmentIdentifier&&(D=`#${g(P.fragmentIdentifier,b)}`),`${M}${C}${D}`},a.pick=(P,b,M)=>{M=Object.assign({parseFragmentIdentifier:!0},M);const{url:A,query:O,fragmentIdentifier:U}=a.parseUrl(P,M);return a.stringifyUrl({url:A,query:f(O,b),fragmentIdentifier:U},M)},a.exclude=(P,b,M)=>{const A=Array.isArray(b)?O=>!b.includes(O):(O,U)=>!b(O,U);return a.pick(P,A,M)}}),"../node_modules/split-on-first/index.js":(u=>{u.exports=(a,o)=>{if(!(typeof a=="string"&&typeof o=="string"))throw new TypeError("Expected the arguments to be of type `string`");if(o==="")return[a];const c=a.indexOf(o);return c===-1?[a]:[a.slice(0,c),a.slice(c+o.length)]}}),"../node_modules/strict-uri-encode/index.js":(u=>{u.exports=a=>encodeURIComponent(a).replace(/[!'()*]/g,o=>`%${o.charCodeAt(0).toString(16).toUpperCase()}`)}),"./src/debugging.ts":((u,a,o)=>{o.r(a),o.d(a,{DEV:()=>d});var c=o("../node_modules/loglevel/lib/loglevel.js");const d=!0;c.enableAll()}),"./src/defaultinput.ts":((u,a,o)=>{o.r(a),o.d(a,{DefaultInput:()=>f,DefaultInputReader:()=>h});var c=o("./src/types.ts"),d=o("./src/utils.ts"),l=o("./src/vec2.ts");class f extends c.NetplayInput{constructor(){super(...arguments),this.keysPressed={},this.keysHeld={},this.keysReleased={},this.touches=[]}arrowKeys(){return new l.Vec2((this.keysHeld.ArrowLeft?-1:0)+(this.keysHeld.ArrowRight?1:0),(this.keysHeld.ArrowDown?-1:0)+(this.keysHeld.ArrowUp?1:0))}wasd(){return new l.Vec2((this.keysHeld.a?-1:0)+(this.keysHeld.d?1:0),(this.keysHeld.s?-1:0)+(this.keysHeld.w?1:0))}}class h{getCanvasScale(){const v=this.canvas.getBoundingClientRect();return{x:this.canvas.width/v.width,y:this.canvas.height/v.height}}projectClientPosition(v,m){const g=this.canvas.getBoundingClientRect(),_=this.getCanvasScale();return{x:(v-g.left)*_.x,y:(m-g.top)*_.y}}constructor(v=document.body,m,g,_){this.keysPressed={},this.keysHeld={},this.keysReleased={},this.mousePosition=null,this.mouseDelta=null,this.touches=[],this.canvas=m,this.touchControls=_,v.addEventListener("keydown",y=>{this.keysHeld[y.key]=!0,this.keysPressed[y.key]=!0},!1),v.addEventListener("keyup",y=>{this.keysHeld[y.key]=!1,this.keysReleased[y.key]=!0},!1),m.addEventListener("mouseenter",y=>this.updateMousePosition(y),!1),m.addEventListener("mousemove",y=>this.updateMousePosition(y),!1),m.addEventListener("mouseleave",y=>{this.mousePosition=null},!1),m.addEventListener("touchstart",y=>this.updateTouches(y),!1),m.addEventListener("touchmove",y=>this.updateTouches(y),!1),m.addEventListener("touchend",y=>this.updateTouches(y),!1),m.addEventListener("mousedown",()=>{g&&m.requestPointerLock()})}updateMousePosition(v){if(document.pointerLockElement===this.canvas)if(!this.mousePosition)this.mousePosition=this.projectClientPosition(v.clientX,v.clientY);else{const m=this.getCanvasScale();this.mousePosition.x+=v.movementX*m.x,this.mousePosition.y+=v.movementY*m.y}else this.mousePosition=this.projectClientPosition(v.clientX,v.clientY)}updateTouches(v){this.touches.length=v.targetTouches.length;for(let m=0;m<v.targetTouches.length;++m)this.touches[m]=this.projectClientPosition(v.targetTouches[m].clientX,v.targetTouches[m].clientY)}getInput(){let v=new f;for(let m in this.keysPressed)this.keysPressed[m]&&(v.keysPressed[m]=!0,v.keysHeld[m]=!0);for(let m in this.keysHeld)this.keysHeld[m]&&(v.keysHeld[m]=!0);for(let m in this.keysReleased)this.keysReleased[m]&&(v.keysReleased[m]=!0);this.mousePosition&&(v.mousePosition=d.clone(this.mousePosition)),v.touches=d.clone(this.touches);for(let[m,g]of Object.entries(this.touchControls))v.touchControls=v.touchControls||{},v.touchControls[m]=d.clone(g.getValue());return this.keysPressed={},this.keysReleased={},v}}}),"./src/ewmasd.ts":((u,a,o)=>{o.r(a),o.d(a,{default:()=>c});class c{constructor(l){this.discount=l,this.est_average=0,this.est_variance=0,this.initialized=!1}update(l){if(!this.initialized)this.est_average=l,this.initialized=!0;else{let f=l-this.est_average;this.est_variance=(1-this.discount)*(this.est_variance+this.discount*f*f),this.est_average=this.discount*l+(1-this.discount)*this.est_average}}average(){return this.est_average}variance(){return this.est_variance}stddev(){return Math.sqrt(this.est_variance)}}}),"./src/game.ts":((u,a,o)=>{o.r(a),o.d(a,{Game:()=>d});var c=o("./src/types.ts");class d extends c.NetplayState{}}),"./src/matchmaking/client.ts":((u,a,o)=>{o.r(a),o.d(a,{DEFAULT_SERVER_URL:()=>h,MatchmakingClient:()=>v});var c=o("../node_modules/loglevel/lib/loglevel.js"),d=o.n(c),l=o("../netplayjs-common/typedevent.ts"),f=o("./src/matchmaking/peerconnection.ts");const h="https://netplayjs.varunramesh.net";function p(m){const g=new URL(m);if(g.protocol==="http:")return`ws://${g.hostname}/`;if(g.protocol==="https:")return`wss://${g.hostname}/`;throw new Error(`Unknown protocol: ${g.protocol}`)}class v{constructor(g=h){this.connections=new Map,this.onHostMatch=new l.TypedEvent,this.onJoinMatch=new l.TypedEvent,this.onConnection=new l.TypedEvent,this.onRegistered=new l.TypedEvent,this.serverURL=g,this.ws=new WebSocket(p(this.serverURL)),this.ws.onmessage=_=>{d().debug(`Server -> Client: ${_.data}`),this.onServerMessage(JSON.parse(_.data))}}send(g){const _=JSON.stringify(g);d().debug(`Client -> Server: ${_}`),this.ws.send(_)}onServerMessage(g){if(g.kind==="registration-success")this.clientID=g.clientID,this.iceServers=g.iceServers,this.onRegistered.emit(this.clientID);else if(g.kind==="peer-message"){if(!this.connections.has(g.sourceID)){const _=new f.PeerConnection(this,g.sourceID,!1);this.connections.set(g.sourceID,_),this.onConnection.emit(_)}this.connections.get(g.sourceID).onSignalingMessage(g.type,g.payload)}else g.kind==="host-match"?this.onHostMatch.emit({clientIDs:g.clientIDs}):g.kind==="join-match"&&this.onJoinMatch.emit({hostID:g.hostID})}connectPeer(g){const _=new f.PeerConnection(this,g,!0);return this.connections.set(g,_),this.onConnection.emit(_),_}sendMatchRequest(g,_,y){this.send({kind:"match-request",gameID:g,minPlayers:_,maxPlayers:y})}}}),"./src/matchmaking/peerconnection.ts":((u,a,o)=>{o.r(a),o.d(a,{PeerConnection:()=>m});var c=o("../node_modules/eventemitter3/index.mjs"),d=o("../node_modules/loglevel/lib/loglevel.js"),l=o.n(d),f=o("./node_modules/msgpack-lite/lib/browser.js"),h=o("./src/matchmaking/stats.ts"),p=o("../netplayjs-common/typedevent.ts"),v=function(g,_,y,x){function E(S){return S instanceof y?S:new y(function(w){w(S)})}return new(y||(y=Promise))(function(S,w){function R(M){try{b(x.next(M))}catch(A){w(A)}}function P(M){try{b(x.throw(M))}catch(A){w(A)}}function b(M){M.done?S(M.value):E(M.value).then(R,P)}b((x=x.apply(g,_||[])).next())})};class m extends c.default{constructor(_,y,x){super(),this.sendStats=new h.ConnectionStats,this.receiveStats=new h.ConnectionStats,this.onClose=new p.TypedEvent,this.closed=!1,this.client=_,this.peerID=y,this.peerConnection=new RTCPeerConnection({iceServers:_.iceServers}),window.addEventListener("beforeunload",E=>{var S;this.peerConnection.close(),(S=this.dataChannel)===null||S===void 0||S.close()}),this.peerConnection.onicecandidate=E=>{E.candidate&&this.client.send({kind:"send-message",type:"candidate",destinationID:y,payload:E.candidate})},this.peerConnection.onconnectionstatechange=E=>{l().debug(`ConnectionStateChange: ${this.peerConnection.connectionState}`),this.peerConnection.connectionState==="disconnected"&&this.close()},x?(this.peerConnection.onnegotiationneeded=()=>v(this,void 0,void 0,function*(){const E=yield this.peerConnection.createOffer();this.client.send({kind:"send-message",type:"offer",destinationID:y,payload:E}),yield this.peerConnection.setLocalDescription(E)}),this.setDataChannel(this.peerConnection.createDataChannel("data",{ordered:!0}))):this.peerConnection.ondatachannel=E=>{this.setDataChannel(E.channel)}}close(){var _;closed||(this.closed=!0,this.peerConnection.close(),(_=this.dataChannel)===null||_===void 0||_.close(),this.onClose.emit())}setDataChannel(_){this.dataChannel=_,this.dataChannel.binaryType="arraybuffer",this.dataChannel.onopen=y=>{this.emit("open")},this.dataChannel.onmessage=y=>{this.receiveStats.onMessage(y.data.byteLength),this.emit("data",f.decode(new Uint8Array(y.data)))},this.dataChannel.onclose=y=>{l().debug("Data channel closed..."),this.close()}}onSignalingMessage(_,y){return v(this,void 0,void 0,function*(){if(l().debug(`onSignalingMessage: ${_}, ${JSON.stringify(y)}`),_==="offer"){yield this.peerConnection.setRemoteDescription(y),l().debug("Generating answer...");const x=yield this.peerConnection.createAnswer();yield this.peerConnection.setLocalDescription(x),this.client.send({kind:"send-message",type:"answer",destinationID:this.peerID,payload:x})}else _==="answer"?yield this.peerConnection.setRemoteDescription(y):_==="candidate"&&(yield this.peerConnection.addIceCandidate(y))})}send(_){var y;if(((y=this.dataChannel)===null||y===void 0?void 0:y.readyState)!=="open")return;let x=f.encode(_);this.sendStats.onMessage(x.byteLength),this.dataChannel.send(x)}}}),"./src/matchmaking/stats.ts":((u,a,o)=>{o.r(a),o.d(a,{ConnectionStats:()=>c});class c{constructor(l=5e3){this.window=[],this.windowDuration=l}updateWindow(){const l=performance.now()-this.windowDuration;for(;this.window.length>0&&this.window[0].timestamp<l;)this.window.shift()}onMessage(l){this.window.push({timestamp:performance.now(),bytes:l}),this.updateWindow()}getPacketsPerSecond(){return this.updateWindow(),1e3*this.window.length/this.windowDuration}getAveragePacketSize(){return this.updateWindow(),this.window.reduce((f,h)=>f+h.bytes,0)/this.window.length}getBytesPerSecond(){return this.updateWindow(),1e3*this.window.reduce((f,h)=>f+h.bytes,0)/this.windowDuration}formatStats(){return`${this.getPacketsPerSecond().toFixed(2)} msgs/sec, ${this.getAveragePacketSize().toFixed(2)} bytes/msg, ${this.getBytesPerSecond()} bytes/sec`}}}),"./src/netcode/lockstep.ts":((u,a,o)=>{o.r(a),o.d(a,{LockstepNetcode:()=>f});var c=o("./src/debugging.ts"),d=o("../node_modules/chai/index.mjs"),l=o("./src/utils.ts");class f{constructor(p,v,m,g,_,y,x,E){this.frame=0,this.inputs=new Map,this.missedFrames=0,this.stateSyncsReceived=0,this.stateSyncsSent=0,this.isHost=p,this.state=v,this.players=m,this.timestep=g,this.pollInput=y,this.broadcastInput=x,this.stateSyncPeriod=_;for(let S of this.players)this.inputs.set(S,[]);if(this.isHost&&this.stateSyncPeriod>0)if(E)this.broadcastState=E;else throw new Error("Expected a broadcastState argument")}getLocalPlayer(){return this.players.filter(p=>p.isLocalPlayer())[0]}checkAllInputsReady(){for(let p of this.players)if((0,l.get)(this.inputs,p).length===0)return!1;return!0}tryAdvanceState(){if(!this.checkAllInputsReady()){this.missedFrames++;return}let p=new Map;for(let v of this.players){let m=(0,l.get)(this.inputs,v),g=(0,l.shift)(m);c.DEV&&d.assert.equal(g.frame,this.frame),p.set(v,g.input)}this.state.tick(p),this.frame++,this.tryStateSync(),this.processLocalInput()}start(){this.tryStateSync(),this.processLocalInput(),setInterval(()=>{this.tryAdvanceState()},this.timestep)}onStateSync(p,v){c.DEV&&d.assert.equal(p,this.frame,"Unexpected state sync frame."),this.state.deserialize(v),this.stateSyncsReceived++}tryStateSync(){this.isHost&&this.stateSyncPeriod>0&&this.frame%this.stateSyncPeriod==0&&(this.broadcastState(this.frame,this.state.serialize()),this.stateSyncsSent++)}processLocalInput(){let p=this.getLocalPlayer(),v=this.pollInput();c.DEV&&d.assert.isEmpty(this.inputs.get(p),"Local player already has input stored."),(0,l.get)(this.inputs,p).push({frame:this.frame,input:this.pollInput()}),this.broadcastInput(this.frame,v)}onRemoteInput(p,v,m){c.DEV&&d.assert.isTrue(v.isRemotePlayer(),"'player' must be remote.");const g=(0,l.get)(this.inputs,v),_=g.length===0?this.frame:g[g.length-1].frame+1;c.DEV&&d.assert.equal(p,_,"Unexpected Frame"),g.push({frame:p,input:m})}}}),"./src/netcode/rollback.ts":((u,a,o)=>{o.r(a),o.d(a,{RollbackNetcode:()=>p});var c=o("./src/utils.ts"),d=o("../node_modules/loglevel/lib/loglevel.js"),l=o("./src/debugging.ts"),f=o("../node_modules/chai/index.mjs");class h{constructor(m,g,_){this.frame=m,this.state=g,this.inputs=_}isPlayerInputPredicted(m){return(0,c.get)(this.inputs,m).isPrediction}anyInputPredicted(){for(const[m,{isPrediction:g}]of this.inputs.entries())if(g)return!0;return!1}allInputsSynced(){return!this.anyInputPredicted()}}class p{onStateSync(m,g){l.DEV&&f.assert.isFalse(this.isHost,"Only clients recieve state syncs.");let _=0;for(;this.history.length>1&&(l.DEV&&f.assert.isTrue(this.history[0].allInputsSynced()),this.history[0].frame<m);)(0,c.shift)(this.history),_++;l.DEV&&d.debug(`Cleaned up ${_} states.`),l.DEV&&f.assert.equal(this.history[0].frame,m),this.history[0].state=g,this.state.deserialize(g);for(let y=1;y<this.history.length;++y){let x=this.history[y];this.state.tick(this.getStateInputs(x.inputs)),x.state=(0,c.clone)(this.state.serialize())}l.DEV&&d.debug(`Resimulated ${this.history.length-1} states after state sync.`)}onRemoteInput(m,g,_){l.DEV&&f.assert.isTrue(g.isRemotePlayer(),"'player' must be a remote player."),l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty.");let y=(0,c.get)(this.highestFrameReceived,g)+1;if(l.DEV&&f.assert.equal(y,m),this.highestFrameReceived.set(g,y),m>this.history[this.history.length-1].frame){(0,c.get)(this.future,g).push({frame:m,input:_});return}let x=null;for(let S=0;S<this.history.length;++S)if(this.history[S].isPlayerInputPredicted(g)){x=S;break}l.DEV&&f.assert.exists(x),l.DEV&&f.assert.equal(this.history[x].frame,m);let E=this.history[x-1];this.state.deserialize(E.state);for(let S=x;S<this.history.length;++S){let w=this.history[S],R=(0,c.get)(w.inputs,g);if(l.DEV&&f.assert.isTrue(R.isPrediction),S===x)l.DEV&&f.assert.equal(w.frame,m),R.isPrediction=!1,R.input=_;else{let P=this.history[S-1],b=(0,c.get)(P.inputs,g);R.input=b.input.predictNext()}this.state.tick(this.getStateInputs(w.inputs)),w.state=(0,c.clone)(this.state.serialize())}if(l.DEV&&d.debug(`Resimulated ${this.history.length-x} states after rollback.`),this.isHost){let S=0;for(;this.history.length>=2;){let w=this.history[0],R=this.history[1];if(l.DEV&&f.assert.isTrue(w.allInputsSynced()),R.allInputsSynced()){let P=(0,c.shift)(this.history);S++,this.broadcastState(P.frame,P.state)}else break}l.DEV&&d.debug(`Cleaned up ${S} states.`)}}constructor(m,g,_,y,x,E,S,w,R,P){if(this.isHost=m,this.state=g,this.players=_,this.maxPredictedFrames=x,this.broadcastInput=R,this.pingMeasure=E,this.timestep=S,this.pollInput=w,m)if(P)this.broadcastState=P;else throw new Error("Expected a broadcast state function.");let b=new Map;for(const[M,A]of y.entries())b.set(M,{input:A,isPrediction:!1});this.history=[new h(0,(0,c.clone)(this.state.serialize()),b)],this.future=new Map,this.highestFrameReceived=new Map;for(let M of this.players)this.future.set(M,[]),this.highestFrameReceived.set(M,0)}currentFrame(){return l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.history[this.history.length-1].frame}largestFutureSize(){return Math.max(...Array.from(this.future.values()).map(m=>m.length))}predictedFrames(){for(let m=0;m<this.history.length;++m)if(!this.history[m].allInputsSynced())return this.history.length-m;return 0}shouldStall(){return this.predictedFrames()>this.maxPredictedFrames}tick(){if(l.DEV&&f.assert.isNotEmpty(this.history,"'history' cannot be empty."),this.shouldStall())return;const m=this.history[this.history.length-1],g=new Map;for(const[_,y]of m.inputs.entries())if(_.isLocalPlayer()){let x=this.pollInput();g.set(_,{input:x,isPrediction:!1}),this.broadcastInput(m.frame+1,x)}else if((0,c.get)(this.future,_).length>0){let x=(0,c.shift)((0,c.get)(this.future,_));l.DEV&&f.assert.equal(m.frame+1,x.frame),g.set(_,{input:x.input,isPrediction:!1})}else g.set(_,{input:y.input.predictNext(),isPrediction:!0});this.state.tick(this.getStateInputs(g)),this.history.push(new h(m.frame+1,(0,c.clone)(this.state.serialize()),g))}getStateInputs(m){let g=new Map;for(const[_,{input:y}]of m.entries())g.set(_,y);return g}start(){setInterval(()=>{let m=1;this.largestFutureSize()>0&&(m=2);for(let g=0;g<m;++g)this.tick()},this.timestep)}}}),"./src/serialization/autoserialize.ts":((u,a,o)=>{o.r(a),o.d(a,{deserialize:()=>l,serialize:()=>d});var c=o("./src/serialization/serialize.ts");function d(f){const h={};for(let p of Object.keys(f))h[p]=c.serialize(f[p]);return h}function l(f,h){for(const[p,v]of Object.entries(f))h[p]=c.deserialize(f[p])}}),"./src/serialization/serialize.ts":((u,a,o)=>{o.r(a),o.d(a,{CUSTOM_TYPES:()=>c,deserialize:()=>f,registerCustomType:()=>d,serialize:()=>l});const c=[];function d(h,p,v,m){c.push({klass:h,typeName:p,serializer:v,deserializer:m})}function l(h){if(typeof h=="number"||typeof h=="string"||typeof h=="boolean"||h===null)return h;if(h===void 0)return{__type:"undefined"};if(Array.isArray(h))return h.map(l);if(typeof h=="object"){for(let v of c)if(h instanceof v.klass)return{__type:v.typeName,data:v.serializer(h)};const p={};for(let v of Object.keys(h))p[v]=l(h[v]);return p}else throw new Error("Failed to serialize unknown type.")}function f(h){if(typeof h=="number"||typeof h=="string"||typeof h=="boolean"||h===null)return h;if(Array.isArray(h))return h.map(f);if(typeof h=="object")if(h.__type){if(h.__type==="undefined")return;for(let p of c)if(h.__type===p.typeName)return p.deserializer(h.data)}else{const p={};for(let v of Object.keys(h))p[v]=f(h[v]);return p}else throw new Error("Failed to deserialize unknown type.")}}),"./src/touchcontrols.ts":((u,a,o)=>{o.r(a),o.d(a,{TouchControl:()=>c,VirtualJoystick:()=>d});class c{}class d extends c{constructor(){super(),this.value={x:0,y:0},this.base=document.createElement("div"),this.base.style.width="1.5in",this.base.style.height="1.5in",this.base.style.backgroundColor="rgba(255, 255, 255, 0.5)",this.base.style.zIndex="3",this.base.style.borderRadius="50%",this.base.style.position="absolute",this.base.style.left="10px",this.base.style.bottom="10px",this.base.style.display="none",this.nub=document.createElement("div"),this.nub.style.width="0.5in",this.nub.style.height="0.5in",this.nub.style.backgroundColor="rgba(255, 255, 255, 1.0)",this.nub.style.zIndex="4",this.nub.style.borderRadius="50%",this.nub.style.pointerEvents="none",this.nub.style.position="absolute",this.nub.style.transform="translate(-50%, -50%)",this.nub.style.display="none",document.body.appendChild(this.base),document.body.appendChild(this.nub),this.base.addEventListener("touchstart",f=>{let h=f.targetTouches[0];this.updateTouch(h)}),this.base.addEventListener("touchmove",f=>{let h=f.targetTouches[0];this.updateTouch(h)}),this.base.addEventListener("touchend",f=>{f.targetTouches[0],this.updateTouch()})}show(){this.base.style.display="inherit",this.nub.style.display="inherit",this.updateTouch()}updateTouch(f){let h=this.base.getBoundingClientRect();if(f){let p={x:2*((f.clientX-h.left)/h.width-.5),y:2*((f.clientY-h.top)/h.height-.5)},v=Math.sqrt(p.x*p.x+p.y*p.y);v>1&&(p.x=p.x/v,p.y=p.y/v),this.value={x:p.x,y:-p.y},this.nub.style.left=`${(p.x/2+.5)*h.width+h.left}px`,this.nub.style.top=`${(p.y/2+.5)*h.height+h.top}px`}else this.nub.style.left=`${.5*h.width+h.left}px`,this.nub.style.top=`${.5*h.height+h.top}px`,this.value={x:0,y:0}}getValue(){return this.value}}}),"./src/types.ts":((u,a,o)=>{o.r(a),o.d(a,{NetplayInput:()=>l,NetplayPlayer:()=>f,NetplayState:()=>d});var c=o("./src/serialization/autoserialize.ts");class d{serialize(){return c.serialize(this)}deserialize(p){c.deserialize(p,this)}}class l{predictNext(){return this}serialize(){return c.serialize(this)}deserialize(p){c.deserialize(p,this)}}class f{constructor(p,v,m){this.id=p,this.isLocal=v,this.isHost=m}isLocalPlayer(){return this.isLocal}isRemotePlayer(){return!this.isLocal}isServer(){return this.isHost}isClient(){return!this.isHost}getID(){return this.id}}}),"./src/ui/gamemenu.ts":((u,a,o)=>{o.r(a),o.d(a,{GameMenu:()=>p});var c=o("../node_modules/lit-html/development/lit-html.js"),d=o("./src/matchmaking/client.ts"),l=o("../node_modules/query-string/index.js"),f=o("../node_modules/qrcode/lib/browser.js"),h=o("../netplayjs-common/typedevent.ts");class p{connectToHost(m){this.updateState({kind:"connecting-to-host"});const g=this.matchmaker.connectPeer(m);g.on("open",()=>{this.onClientStart.emit(g),this.updateState({kind:"game-in-progress"}),g.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})}constructor(){this.state={kind:"connecting-to-server"},this.onClientStart=new h.TypedEvent,this.onHostStart=new h.TypedEvent,this.root=this.createRootElement(),this.gameURL=window.location.href.split("#")[0];const m=l.parse(window.location.hash),g=m.server||this.getLocalStorageServerOverride()||d.DEFAULT_SERVER_URL;this.matchmaker=new d.MatchmakingClient(g),this.matchmaker.onRegistered.once(()=>{if(m.room){const _=m.room;this.connectToHost(_)}else{const _=this.matchmaker.clientID,y=this.getJoinURL(_),x=document.createElement("canvas");f.toCanvas(x,y),this.updateState({kind:"registered",clientID:_,joinURL:y,qrCanvas:x}),this.startHostListening()}}),this.render()}startHostListening(){this.hostListeningHandle=this.matchmaker.onConnection.on(m=>{m.on("open",()=>{this.onHostStart.emit(m),this.updateState({kind:"game-in-progress"}),m.onClose.on(()=>{this.updateState({kind:"connection-closed"})})})})}stopHostListening(){this.hostListeningHandle.dispose()}startMatchmaking(){this.stopHostListening(),this.matchmaker.sendMatchRequest(this.gameURL,2,2),this.updateState({kind:"searching-for-matches"}),this.matchmaker.onHostMatch.once(m=>{this.updateState({kind:"hosting-public-match"}),this.startHostListening()}),this.matchmaker.onJoinMatch.once(m=>{this.connectToHost(m.hostID)})}updateState(m){this.state=m,this.render()}getLocalStorageServerOverride(){try{return window.localStorage.getItem("NETPLAYJS_SERVER_OVERRIDE")}catch{return null}}getJoinURL(m){let g={room:m};return this.matchmaker.serverURL!==d.DEFAULT_SERVER_URL&&(g.server=this.matchmaker.serverURL),`${this.gameURL}#${l.stringify(g)}`}centeredText(m){return c.html`<div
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
          <a target="_blank" style="text-decoration: none; color: black;" href="https://github.com/rameshvarun/netplayjs">NetplayJS v${o("./package.json").version}</a>
        </div>
      `,this.root),this.state.kind==="game-in-progress"?this.root.style.display="none":this.root.style.display="inherit"}createRootElement(){const m=document.createElement("div");return m.style.zIndex="1",m.style.position="absolute",m.style.backgroundColor="white",m.style.padding="10px",m.style.left="50%",m.style.top="50%",m.style.boxShadow="0px 0px 10px black",m.style.transform="translate(-50%, -50%)",m.style.boxSizing="border-box",m.style.borderRadius="5px",m.style.width="960px",m.style.height="400px",m.style.maxWidth="95%",m.style.maxHeight="95%",m.style.fontFamily="sans-serif",document.body.appendChild(m),m}}}),"./src/utils.ts":((u,a,o)=>{o.r(a),o.d(a,{clone:()=>d,createElementFromHTML:()=>f,get:()=>c,shift:()=>l});function c(h,p){let v=h.get(p);if(v!==void 0)return v;throw new Error(`Key ${String(p)} not in Map ${h.toString()}`)}function d(h){return JSON.parse(JSON.stringify(h))}function l(h){let p=h.shift();if(p!==void 0)return p;throw new Error(`Shift returned undefined from Array ${h.toString()}`)}function f(h){const p=document.createElement("div");return p.innerHTML=h,p.firstChild}}),"./src/vec2.ts":((u,a,o)=>{o.r(a),o.d(a,{Vec2:()=>d});var c=o("./src/serialization/serialize.ts");class d{constructor(f=0,h=0){this.x=f,this.y=h}multiplyScalar(f){return new d(this.x*f,this.y*f)}add(f){return new d(this.x+f.x,this.y+f.y)}subtract(f){return new d(this.x-f.x,this.y-f.y)}}c.registerCustomType(d,"netplayjs.Vec2",l=>[l.x,l.y],l=>new d(l[0],l[1]))}),"./src/wrappers/gamewrapper.ts":((u,a,o)=>{o.r(a),o.d(a,{GameWrapper:()=>m});var c=o("./src/defaultinput.ts"),d=o("./src/types.ts"),l=o("../node_modules/loglevel/lib/loglevel.js"),f=o("../node_modules/chai/index.mjs"),h=o("../node_modules/lit-html/development/lit-html.js"),p=o("./src/ui/gamemenu.ts"),v=function(g,_,y,x){function E(S){return S instanceof y?S:new y(function(w){w(S)})}return new(y||(y=Promise))(function(S,w){function R(M){try{b(x.next(M))}catch(A){w(A)}}function P(M){try{b(x.throw(M))}catch(A){w(A)}}function b(M){M.done?S(M.value):E(M.value).then(R,P)}b((x=x.apply(g,_||[])).next())})};class m{isChannelOrdered(_){return _.ordered}isChannelReliable(_){return _.maxPacketLifeTime===null&&_.maxRetransmits===null}checkChannel(_){f.assert.isTrue(this.isChannelOrdered(_),"Data Channel must be ordered."),f.assert.isTrue(this.isChannelReliable(_),"Channel must be reliable.")}constructor(_){if(this.gameClass=_,this.canvas=document.createElement("canvas"),this.canvas.width=_.canvasSize.width,this.canvas.height=_.canvasSize.height,this.canvas.style.backgroundColor="black",this.canvas.style.position="absolute",this.canvas.style.zIndex="0",this.canvas.style.boxShadow="0px 0px 10px black",this.resize(),window.addEventListener("resize",()=>this.resize()),document.body.appendChild(this.canvas),this.stats=document.createElement("div"),this.stats.style.zIndex="1",this.stats.style.position="absolute",this.stats.style.backgroundColor="rgba(0, 0, 0, 0.5)",this.stats.style.color="white",this.stats.style.padding="5px",this.stats.style.display="none",document.body.appendChild(this.stats),this.playerPausedIndicator=(()=>{const y=document.createElement("div");return y.style.zIndex="1",y.style.position="absolute",y.style.backgroundColor="rgba(0, 0, 0, 0.5)",y.style.color="white",y.style.padding="10px",y.style.left="50%",y.style.top="50%",y.style.transform="translate(-50%, -50%)",y.style.boxSizing="border-box",y.style.fontFamily="sans-serif",y.innerHTML=`
      <p align="center" style="margin: 3px">The other player has minimized or hidden their tab.</p>
      <p align="center" style="margin: 3px">The game may run slowly until they return.</p>
      `,y.style.display="none",document.body.appendChild(y),y})(),this.gameClass.touchControls&&window.navigator.userAgent.toLowerCase().includes("mobile"))for(let[y,x]of Object.entries(this.gameClass.touchControls))x.show();this.inputReader=new c.DefaultInputReader(document.body,this.canvas,this.gameClass.pointerLock||!1,this.gameClass.touchControls||{})}calculateLayout(_,y){const x=_.width/y.width,E=_.height/y.height,S=y.width*E>=_.width,w=S?x:E;let R=y.width*w,P=y.height*w,b=0,M=0;return S?M=_.height/2-P/2:b=_.width/2-R/2,{width:R,height:P,left:b,top:M}}resize(){const _=this.calculateLayout({width:window.innerWidth,height:window.innerHeight},this.gameClass.canvasSize);l.debug("Calculating new layout: %o",_),this.canvas.style.width=`${_.width}px`,this.canvas.style.height=`${_.height}px`,this.canvas.style.top=`${_.top}px`,this.canvas.style.left=`${_.left}px`}start(){return v(this,void 0,void 0,function*(){const _=new p.GameMenu;_.onClientStart.once(y=>{const x=[new d.NetplayPlayer(0,!1,!0),new d.NetplayPlayer(1,!0,!1)];this.watchRTCStats(y.peerConnection),this.startClient(x,y),this.startVisibilityWatcher(y)}),_.onHostStart.once(y=>{const x=[new d.NetplayPlayer(0,!0,!0),new d.NetplayPlayer(1,!1,!1)];this.watchRTCStats(y.peerConnection),this.startHost(x,y),this.startVisibilityWatcher(y)})})}startVisibilityWatcher(_){_.send({type:"visibility-state",value:document.visibilityState}),document.addEventListener("visibilitychange",()=>{l.debug(`My visibility state changed to: ${document.visibilityState}.`),_.send({type:"visibility-state",value:document.visibilityState})}),_.on("data",y=>{y.type==="visibility-state"&&(y.value==="hidden"?this.playerPausedIndicator.style.display="inherit":this.playerPausedIndicator.style.display="none")})}renderRTCStats(_){return h.html`
      <details>
        <summary>WebRTC Stats</summary>
        ${[..._.values()].map(y=>h.html`<div style="margin-left: 10px;">
            <details>
              <summary>${y.type}</summary>
              ${Object.entries(y).map(([x,E])=>{if(x!=="type")return h.html`<div style="margin-left: 10px;">${x}: ${y[x]}</div>`})}
            </details>
          </div>`)}
      </details>
    `}watchRTCStats(_){return v(this,void 0,void 0,function*(){const y=yield _.getStats();this.rtcStats=this.renderRTCStats(y),setTimeout(()=>v(this,void 0,void 0,function*(){yield this.watchRTCStats(_)}),1e3)})}}}),"./src/wrappers/localwrapper.ts":((u,a,o)=>{o.r(a),o.d(a,{LocalWrapper:()=>l});var c=o("./src/defaultinput.ts"),d=o("./src/types.ts");class l{getPlayers(h){return h==0?[new d.NetplayPlayer(0,!0,!0),new d.NetplayPlayer(1,!1,!1)]:[new d.NetplayPlayer(0,!1,!0),new d.NetplayPlayer(1,!0,!1)]}constructor(h){this.instances=[],this.gameClass=h,document.body.style.padding="5px";for(let p=0;p<2;++p){const v=document.createElement("canvas");v.width=h.canvasSize.width,v.height=h.canvasSize.height,v.tabIndex=0,v.style.backgroundColor="black",v.style.boxShadow="0px 0px 10px black",v.style.margin="5px",document.body.appendChild(v);const m=new c.DefaultInputReader(v,v,this.gameClass.pointerLock||!1,{}),g=this.getPlayers(p),_=new this.gameClass(v,g);this.instances.push({canvas:v,inputReader:m,game:_,players:g})}}start(){let h=performance.now(),p=v=>{if(v>=h+this.gameClass.timestep){let m=this.instances.map(g=>g.inputReader.getInput());for(let g of this.instances){let _=new Map;g.players.forEach((y,x)=>{_.set(y,m[x])}),g.game.tick(_),g.game.draw(g.canvas)}}requestAnimationFrame(p)};requestAnimationFrame(p)}}}),"./src/wrappers/lockstepwrapper.ts":((u,a,o)=>{o.r(a),o.d(a,{LockstepWrapper:()=>m});var c=o("./src/defaultinput.ts"),d=o("./src/ewmasd.ts"),l=o("./src/netcode/lockstep.ts"),f=o("../node_modules/loglevel/lib/loglevel.js"),h=o("./src/wrappers/gamewrapper.ts"),p=o("../node_modules/chai/index.mjs");const v=100;class m extends h.GameWrapper{constructor(_){super(_),this.pingMeasure=new d.default(.2)}getStateSyncPeriod(){return this.gameClass.deterministic?0:1}startHost(_,y){var x;(0,p.assert)(((x=y.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),f.info("Starting a lockstep host."),this.game=new this.gameClass(this.canvas,_),this.lockstepNetcode=new l.LockstepNetcode(!0,this.game,_,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(E,S)=>{y.send({type:"input",frame:E,input:S.serialize()})},(E,S)=>{y.send({type:"state",frame:E,state:S})}),y.on("data",E=>{if(E.type==="input"){let S=new c.DefaultInput;S.deserialize(E.input),this.lockstepNetcode.onRemoteInput(E.frame,_[1],S)}else E.type=="ping-req"?y.send({type:"ping-resp",sent_time:E.sent_time}):E.type=="ping-resp"&&this.pingMeasure.update(Date.now()-E.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{y.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startClient(_,y){var x;(0,p.assert)(((x=y.dataChannel)===null||x===void 0?void 0:x.readyState)==="open","DataChannel must be open."),f.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,_),this.lockstepNetcode=new l.LockstepNetcode(!1,this.game,_,this.gameClass.timestep,this.getStateSyncPeriod(),()=>this.inputReader.getInput(),(E,S)=>{y.send({type:"input",frame:E,input:S.serialize()})}),y.on("data",E=>{if(E.type==="input"){let S=new c.DefaultInput;S.deserialize(E.input),this.lockstepNetcode.onRemoteInput(E.frame,_[0],S)}else E.type==="state"?this.lockstepNetcode.onStateSync(E.frame,E.state):E.type=="ping-req"?y.send({type:"ping-resp",sent_time:E.sent_time}):E.type=="ping-resp"&&this.pingMeasure.update(Date.now()-E.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{y.send({type:"ping-req",sent_time:Date.now()})},v),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.lockstepNetcode.start();let _=y=>{this.game.draw(this.canvas),this.stats.innerHTML=`
      <div>Netcode Algorithm: Lockstep</div>
      <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
      <div>Frame Number: ${this.lockstepNetcode.frame}</div>
      <div>Missed Frames: ${this.lockstepNetcode.missedFrames}</div>

      <div>State Syncs: ${this.lockstepNetcode.stateSyncsSent} sent, ${this.lockstepNetcode.stateSyncsReceived} received</div>
      `,requestAnimationFrame(_)};requestAnimationFrame(_)}}}),"./src/wrappers/rollbackwrapper.ts":((u,a,o)=>{o.r(a),o.d(a,{RollbackWrapper:()=>g});var c=o("./src/defaultinput.ts"),d=o("./src/ewmasd.ts"),l=o("../node_modules/loglevel/lib/loglevel.js"),f=o("./src/wrappers/gamewrapper.ts"),h=o("./src/netcode/rollback.ts"),p=o("../node_modules/chai/index.mjs"),v=o("../node_modules/lit-html/development/lit-html.js");const m=100;class g extends f.GameWrapper{constructor(y){super(y),this.pingMeasure=new d.default(.2)}getInitialInputs(y){let x=new Map;for(let E of y)x.set(E,new c.DefaultInput);return x}startHost(y,x){var E;(0,p.assert)(((E=x.dataChannel)===null||E===void 0?void 0:E.readyState)==="open","DataChannel must be open."),l.info("Starting a lcokstep host."),this.game=new this.gameClass(this.canvas,y),this.rollbackNetcode=new h.RollbackNetcode(!0,this.game,y,this.getInitialInputs(y),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(S,w)=>{x.send({type:"input",frame:S,input:w.serialize()})},(S,w)=>{x.send({type:"state",frame:S,state:w})}),x.on("data",S=>{if(S.type==="input"){let w=new c.DefaultInput;w.deserialize(S.input),this.rollbackNetcode.onRemoteInput(S.frame,y[1],w)}else S.type=="ping-req"?x.send({type:"ping-resp",sent_time:S.sent_time}):S.type=="ping-resp"&&this.pingMeasure.update(Date.now()-S.sent_time)}),console.log("Client has connected... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startClient(y,x){var E;(0,p.assert)(((E=x.dataChannel)===null||E===void 0?void 0:E.readyState)==="open","DataChannel must be open."),l.info("Starting a lockstep client."),this.game=new this.gameClass(this.canvas,y),this.rollbackNetcode=new h.RollbackNetcode(!1,this.game,y,this.getInitialInputs(y),10,this.pingMeasure,this.gameClass.timestep,()=>this.inputReader.getInput(),(S,w)=>{x.send({type:"input",frame:S,input:w.serialize()})}),x.on("data",S=>{if(S.type==="input"){let w=new c.DefaultInput;w.deserialize(S.input),this.rollbackNetcode.onRemoteInput(S.frame,y[0],w)}else S.type==="state"?this.rollbackNetcode.onStateSync(S.frame,S.state):S.type=="ping-req"?x.send({type:"ping-resp",sent_time:S.sent_time}):S.type=="ping-resp"&&this.pingMeasure.update(Date.now()-S.sent_time)}),console.log("Successfully connected to server... Starting game..."),setInterval(()=>{x.send({type:"ping-req",sent_time:Date.now()})},m),this.startGameLoop()}startGameLoop(){this.stats.style.display="inherit",this.rollbackNetcode.start();let y=x=>{this.game.draw(this.canvas);const E=v.html`
        <div>Netcode Algorithm: Rollback</div>
        <div>Ping: ${this.pingMeasure.average().toFixed(2)} ms +/- ${this.pingMeasure.stddev().toFixed(2)} ms</div>
        <div>History Size: ${this.rollbackNetcode.history.length}</div>
        <div>Frame Number: ${this.rollbackNetcode.currentFrame()}</div>
        <div>Largest Future Size: ${this.rollbackNetcode.largestFutureSize()}</div>
        <div>Predicted Frames: ${this.rollbackNetcode.predictedFrames()}</div>
        <div title="If true, then the other player is running slow, so we wait for them.">Stalling: ${this.rollbackNetcode.shouldStall()}</div>
        ${this.rtcStats}`;v.render(E,this.stats),requestAnimationFrame(y)};requestAnimationFrame(y)}}}),"../netplayjs-common/typedevent.ts":((u,a,o)=>{o.r(a),o.d(a,{TypedEvent:()=>c});class c{constructor(){this.listeners=[],this.listenersOncer=[],this.on=l=>(this.listeners.push(l),{dispose:()=>this.off(l)}),this.once=l=>{this.listenersOncer.push(l)},this.off=l=>{var f=this.listeners.indexOf(l);f>-1&&this.listeners.splice(f,1)},this.emit=l=>{if(this.listeners.forEach(f=>f(l)),this.listenersOncer.length>0){const f=this.listenersOncer;this.listenersOncer=[],f.forEach(h=>h(l))}},this.pipe=l=>this.on(f=>l.emit(f))}}}),"../node_modules/type-detect/type-detect.js":(function(u,a,o){(function(c,d){u.exports=d()})(this,(function(){var c=typeof Promise=="function",d=typeof self=="object"?self:o.g,l=typeof Symbol<"u",f=typeof Map<"u",h=typeof Set<"u",p=typeof WeakMap<"u",v=typeof WeakSet<"u",m=typeof DataView<"u",g=l&&typeof Symbol.iterator<"u",_=l&&typeof Symbol.toStringTag<"u",y=h&&typeof Set.prototype.entries=="function",x=f&&typeof Map.prototype.entries=="function",E=y&&Object.getPrototypeOf(new Set().entries()),S=x&&Object.getPrototypeOf(new Map().entries()),w=g&&typeof Array.prototype[Symbol.iterator]=="function",R=w&&Object.getPrototypeOf([][Symbol.iterator]()),P=g&&typeof String.prototype[Symbol.iterator]=="function",b=P&&Object.getPrototypeOf(""[Symbol.iterator]()),M=8,A=-1;function O(U){var C=typeof U;if(C!=="object")return C;if(U===null)return"null";if(U===d)return"global";if(Array.isArray(U)&&(_===!1||!(Symbol.toStringTag in U)))return"Array";if(typeof window=="object"&&window!==null){if(typeof window.location=="object"&&U===window.location)return"Location";if(typeof window.document=="object"&&U===window.document)return"Document";if(typeof window.navigator=="object"){if(typeof window.navigator.mimeTypes=="object"&&U===window.navigator.mimeTypes)return"MimeTypeArray";if(typeof window.navigator.plugins=="object"&&U===window.navigator.plugins)return"PluginArray"}if((typeof window.HTMLElement=="function"||typeof window.HTMLElement=="object")&&U instanceof window.HTMLElement){if(U.tagName==="BLOCKQUOTE")return"HTMLQuoteElement";if(U.tagName==="TD")return"HTMLTableDataCellElement";if(U.tagName==="TH")return"HTMLTableHeaderCellElement"}}var D=_&&U[Symbol.toStringTag];if(typeof D=="string")return D;var F=Object.getPrototypeOf(U);return F===RegExp.prototype?"RegExp":F===Date.prototype?"Date":c&&F===Promise.prototype?"Promise":h&&F===Set.prototype?"Set":f&&F===Map.prototype?"Map":v&&F===WeakSet.prototype?"WeakSet":p&&F===WeakMap.prototype?"WeakMap":m&&F===DataView.prototype?"DataView":f&&F===S?"Map Iterator":h&&F===E?"Set Iterator":w&&F===R?"Array Iterator":P&&F===b?"String Iterator":F===null?"Object":Object.prototype.toString.call(U).slice(M,A)}return O}))}),"?9a07":(()=>{}),"../node_modules/chai/index.mjs":((u,a,o)=>{o.r(a),o.d(a,{Assertion:()=>f,AssertionError:()=>h,assert:()=>_,config:()=>v,core:()=>y,default:()=>x,expect:()=>d,should:()=>g,use:()=>m,util:()=>p,version:()=>l});var c=o("../node_modules/chai/index.js");const d=c.expect,l=c.version,f=c.Assertion,h=c.AssertionError,p=c.util,v=c.config,m=c.use,g=c.should,_=c.assert,y=c.core,x=c}),"../node_modules/eventemitter3/index.mjs":((u,a,o)=>{o.r(a),o.d(a,{EventEmitter:()=>c,default:()=>d});var c=o("../node_modules/eventemitter3/index.js");const d=c}),"../node_modules/lit-html/development/lit-html.js":((u,a,o)=>{o.r(a),o.d(a,{_$LH:()=>H,html:()=>pe,noChange:()=>Se,nothing:()=>Te,render:()=>be,svg:()=>Re});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var c,d,l,f;const h=window,p=Me=>{h.emitLitDebugLogEvents&&h.dispatchEvent(new CustomEvent("lit-debug",{detail:Me}))};let v=0,m;(c=h.litIssuedWarnings)!==null&&c!==void 0||(h.litIssuedWarnings=new Set),m=(Me,W)=>{W+=Me?` See https://lit.dev/msg/${Me} for more information.`:"",h.litIssuedWarnings.has(W)||(console.warn(W),h.litIssuedWarnings.add(W))},m("dev-mode","Lit is in dev mode. Not recommended for production!");const g=!((d=h.ShadyDOM)===null||d===void 0)&&d.inUse&&((l=h.ShadyDOM)===null||l===void 0?void 0:l.noPatch)===!0?h.ShadyDOM.wrap:Me=>Me,_=h.trustedTypes,y=_?_.createPolicy("lit-html",{createHTML:Me=>Me}):void 0,x=Me=>Me,E=(Me,W,me)=>x,S=Me=>{if(Ce!==E)throw new Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");Ce=Me},w=()=>{Ce=E},R=(Me,W,me)=>Ce(Me,W,me),P="$lit$",b=`lit$${String(Math.random()).slice(9)}$`,M="?"+b,A=`<${M}>`,O=document,U=()=>O.createComment(""),C=Me=>Me===null||typeof Me!="object"&&typeof Me!="function",D=Array.isArray,F=Me=>D(Me)||typeof(Me==null?void 0:Me[Symbol.iterator])=="function",z=`[ 	
\f\r]`,G=`[^ 	
\f\r"'\`<>=]`,ae=`[^\\s"'>=/]`,oe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ee=1,ue=2,se=3,ce=/-->/g,k=/>/g,X=new RegExp(`>|${z}(?:(${ae}+)(${z}*=${z}*(?:${G}|("|')|))|$)`,"g"),re=0,he=1,ve=2,B=3,N=/'/g,T=/"/g,K=/^(?:script|style|textarea|title)$/i,$=1,Y=2,Z=1,te=2,Q=3,L=4,I=5,j=6,ie=7,de=Me=>(W,...me)=>(W.some(Ee=>Ee===void 0)&&console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`),{_$litType$:Me,strings:W,values:me}),pe=de($),Re=de(Y),Se=Symbol.for("lit-noChange"),Te=Symbol.for("lit-nothing"),je=new WeakMap,Ae=O.createTreeWalker(O,129,null,!1);let Ce=E;const Ge=(Me,W)=>{const me=Me.length-1,Ee=[];let Pe=W===Y?"<svg>":"",He,Fe=oe;for(let Ke=0;Ke<me;Ke++){const nt=Me[Ke];let Tt=-1,bt,ut=0,St;for(;ut<nt.length&&(Fe.lastIndex=ut,St=Fe.exec(nt),St!==null);)if(ut=Fe.lastIndex,Fe===oe){if(St[ee]==="!--")Fe=ce;else if(St[ee]!==void 0)Fe=k;else if(St[ue]!==void 0)K.test(St[ue])&&(He=new RegExp(`</${St[ue]}`,"g")),Fe=X;else if(St[se]!==void 0)throw new Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else Fe===X?St[re]===">"?(Fe=He??oe,Tt=-1):St[he]===void 0?Tt=-2:(Tt=Fe.lastIndex-St[ve].length,bt=St[he],Fe=St[B]===void 0?X:St[B]==='"'?T:N):Fe===T||Fe===N?Fe=X:Fe===ce||Fe===k?Fe=oe:(Fe=X,He=void 0);console.assert(Tt===-1||Fe===X||Fe===N||Fe===T,"unexpected parse state B");const xi=Fe===X&&Me[Ke+1].startsWith("/>")?" ":"";Pe+=Fe===oe?nt+A:Tt>=0?(Ee.push(bt),nt.slice(0,Tt)+P+nt.slice(Tt)+b+xi):nt+b+(Tt===-2?(Ee.push(void 0),Ke):xi)}const st=Pe+(Me[me]||"<?>")+(W===Y?"</svg>":"");if(!Array.isArray(Me)||!Me.hasOwnProperty("raw")){let Ke="invalid template strings array";throw Ke=`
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
`),new Error(Ke)}return[y!==void 0?y.createHTML(st):st,Ee]};class Xe{constructor({strings:W,["_$litType$"]:me},Ee){this.parts=[];let Pe,He=0,Fe=0;const st=W.length-1,Ke=this.parts,[nt,Tt]=Ge(W,me);if(this.el=Xe.createElement(nt,Ee),Ae.currentNode=this.el.content,me===Y){const bt=this.el.content,ut=bt.firstChild;ut.remove(),bt.append(...ut.childNodes)}for(;(Pe=Ae.nextNode())!==null&&Ke.length<st;){if(Pe.nodeType===1){{const bt=Pe.localName;if(/^(?:textarea|template)$/i.test(bt)&&Pe.innerHTML.includes(b)){const ut=`Expressions are not supported inside \`${bt}\` elements. See https://lit.dev/msg/expression-in-${bt} for more information.`;if(bt==="template")throw new Error(ut);m("",ut)}}if(Pe.hasAttributes()){const bt=[];for(const ut of Pe.getAttributeNames())if(ut.endsWith(P)||ut.startsWith(b)){const St=Tt[Fe++];if(bt.push(ut),St!==void 0){const Sr=Pe.getAttribute(St.toLowerCase()+P).split(b),bi=/([.?@])?(.*)/.exec(St);Ke.push({type:Z,index:He,name:bi[2],strings:Sr,ctor:bi[1]==="."?ne:bi[1]==="?"?xe:bi[1]==="@"?we:Ne})}else Ke.push({type:j,index:He})}for(const ut of bt)Pe.removeAttribute(ut)}if(K.test(Pe.tagName)){const bt=Pe.textContent.split(b),ut=bt.length-1;if(ut>0){Pe.textContent=_?_.emptyScript:"";for(let St=0;St<ut;St++)Pe.append(bt[St],U()),Ae.nextNode(),Ke.push({type:te,index:++He});Pe.append(bt[ut],U())}}}else if(Pe.nodeType===8)if(Pe.data===M)Ke.push({type:te,index:He});else{let ut=-1;for(;(ut=Pe.data.indexOf(b,ut+1))!==-1;)Ke.push({type:ie,index:He}),ut+=b.length-1}He++}p==null||p({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:W})}static createElement(W,me){const Ee=O.createElement("template");return Ee.innerHTML=W,Ee}}function De(Me,W,me=Me,Ee){var Pe,He,Fe,st;if(W===Se)return W;let Ke=Ee!==void 0?(Pe=me.__directives)===null||Pe===void 0?void 0:Pe[Ee]:me.__directive;const nt=C(W)?void 0:W._$litDirective$;return(Ke==null?void 0:Ke.constructor)!==nt&&((He=Ke==null?void 0:Ke._$notifyDirectiveConnectionChanged)===null||He===void 0||He.call(Ke,!1),nt===void 0?Ke=void 0:(Ke=new nt(Me),Ke._$initialize(Me,me,Ee)),Ee!==void 0?((Fe=(st=me).__directives)!==null&&Fe!==void 0?Fe:st.__directives=[])[Ee]=Ke:me.__directive=Ke),Ke!==void 0&&(W=De(Me,Ke._$resolve(Me,W.values),Ke,Ee)),W}class ye{constructor(W,me){this._parts=[],this._$disconnectableChildren=void 0,this._$template=W,this._$parent=me}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(W){var me;const{el:{content:Ee},parts:Pe}=this._$template,He=((me=W==null?void 0:W.creationScope)!==null&&me!==void 0?me:O).importNode(Ee,!0);Ae.currentNode=He;let Fe=Ae.nextNode(),st=0,Ke=0,nt=Pe[0];for(;nt!==void 0;){if(st===nt.index){let Tt;nt.type===te?Tt=new Ie(Fe,Fe.nextSibling,this,W):nt.type===Z?Tt=new nt.ctor(Fe,nt.name,nt.strings,this,W):nt.type===j&&(Tt=new ze(Fe,this,W)),this._parts.push(Tt),nt=Pe[++Ke]}st!==(nt==null?void 0:nt.index)&&(Fe=Ae.nextNode(),st++)}return He}_update(W){let me=0;for(const Ee of this._parts)Ee!==void 0&&(p==null||p({kind:"set part",part:Ee,value:W[me],valueIndex:me,values:W,templateInstance:this}),Ee.strings!==void 0?(Ee._$setValue(W,Ee,me),me+=Ee.strings.length-2):Ee._$setValue(W[me])),me++}}class Ie{constructor(W,me,Ee,Pe){var He;this.type=te,this._$committedValue=Te,this._$disconnectableChildren=void 0,this._$startNode=W,this._$endNode=me,this._$parent=Ee,this.options=Pe,this.__isConnected=(He=Pe==null?void 0:Pe.isConnected)!==null&&He!==void 0?He:!0,this._textSanitizer=void 0}get _$isConnected(){var W,me;return(me=(W=this._$parent)===null||W===void 0?void 0:W._$isConnected)!==null&&me!==void 0?me:this.__isConnected}get parentNode(){let W=g(this._$startNode).parentNode;const me=this._$parent;return me!==void 0&&(W==null?void 0:W.nodeType)===11&&(W=me.parentNode),W}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(W,me=this){var Ee;if(this.parentNode===null)throw new Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(W=De(this,W,me),C(W))W===Te||W==null||W===""?(this._$committedValue!==Te&&(p==null||p({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear()),this._$committedValue=Te):W!==this._$committedValue&&W!==Se&&this._commitText(W);else if(W._$litType$!==void 0)this._commitTemplateResult(W);else if(W.nodeType!==void 0){if(((Ee=this.options)===null||Ee===void 0?void 0:Ee.host)===W){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",W,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(W)}else F(W)?this._commitIterable(W):this._commitText(W)}_insert(W){return g(g(this._$startNode).parentNode).insertBefore(W,this._$endNode)}_commitNode(W){var me;if(this._$committedValue!==W){if(this._$clear(),Ce!==E){const Ee=(me=this._$startNode.parentNode)===null||me===void 0?void 0:me.nodeName;if(Ee==="STYLE"||Ee==="SCRIPT"){let Pe="Forbidden";throw Ee==="STYLE"?Pe="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and make do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.":Pe="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.",new Error(Pe)}}p==null||p({kind:"commit node",start:this._$startNode,parent:this._$parent,value:W,options:this.options}),this._$committedValue=this._insert(W)}}_commitText(W){if(this._$committedValue!==Te&&C(this._$committedValue)){const me=g(this._$startNode).nextSibling;this._textSanitizer===void 0&&(this._textSanitizer=R(me,"data","property")),W=this._textSanitizer(W),p==null||p({kind:"commit text",node:me,value:W,options:this.options}),me.data=W}else{const me=O.createTextNode("");this._commitNode(me),this._textSanitizer===void 0&&(this._textSanitizer=R(me,"data","property")),W=this._textSanitizer(W),p==null||p({kind:"commit text",node:me,value:W,options:this.options}),me.data=W}this._$committedValue=W}_commitTemplateResult(W){var me;const{values:Ee,["_$litType$"]:Pe}=W,He=typeof Pe=="number"?this._$getTemplate(W):(Pe.el===void 0&&(Pe.el=Xe.createElement(Pe.h,this.options)),Pe);if(((me=this._$committedValue)===null||me===void 0?void 0:me._$template)===He)p==null||p({kind:"template updating",template:He,instance:this._$committedValue,parts:this._$committedValue._parts,options:this.options,values:Ee}),this._$committedValue._update(Ee);else{const Fe=new ye(He,this),st=Fe._clone(this.options);p==null||p({kind:"template instantiated",template:He,instance:Fe,parts:Fe._parts,options:this.options,fragment:st,values:Ee}),Fe._update(Ee),p==null||p({kind:"template instantiated and updated",template:He,instance:Fe,parts:Fe._parts,options:this.options,fragment:st,values:Ee}),this._commitNode(st),this._$committedValue=Fe}}_$getTemplate(W){let me=je.get(W.strings);return me===void 0&&je.set(W.strings,me=new Xe(W)),me}_commitIterable(W){D(this._$committedValue)||(this._$committedValue=[],this._$clear());const me=this._$committedValue;let Ee=0,Pe;for(const He of W)Ee===me.length?me.push(Pe=new Ie(this._insert(U()),this._insert(U()),this,this.options)):Pe=me[Ee],Pe._$setValue(He),Ee++;Ee<me.length&&(this._$clear(Pe&&g(Pe._$endNode).nextSibling,Ee),me.length=Ee)}_$clear(W=g(this._$startNode).nextSibling,me){var Ee;for((Ee=this._$notifyConnectionChanged)===null||Ee===void 0||Ee.call(this,!1,!0,me);W&&W!==this._$endNode;){const Pe=g(W).nextSibling;g(W).remove(),W=Pe}}setConnected(W){var me;if(this._$parent===void 0)this.__isConnected=W,(me=this._$notifyConnectionChanged)===null||me===void 0||me.call(this,W);else throw new Error("part.setConnected() may only be called on a RootPart returned from render().")}}class Ne{constructor(W,me,Ee,Pe,He){this.type=Z,this._$committedValue=Te,this._$disconnectableChildren=void 0,this.element=W,this.name=me,this._$parent=Pe,this.options=He,Ee.length>2||Ee[0]!==""||Ee[1]!==""?(this._$committedValue=new Array(Ee.length-1).fill(new String),this.strings=Ee):this._$committedValue=Te,this._sanitizer=void 0}get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}_$setValue(W,me=this,Ee,Pe){const He=this.strings;let Fe=!1;if(He===void 0)W=De(this,W,me,0),Fe=!C(W)||W!==this._$committedValue&&W!==Se,Fe&&(this._$committedValue=W);else{const st=W;W=He[0];let Ke,nt;for(Ke=0;Ke<He.length-1;Ke++)nt=De(this,st[Ee+Ke],me,Ke),nt===Se&&(nt=this._$committedValue[Ke]),Fe||(Fe=!C(nt)||nt!==this._$committedValue[Ke]),nt===Te?W=Te:W!==Te&&(W+=(nt??"")+He[Ke+1]),this._$committedValue[Ke]=nt}Fe&&!Pe&&this._commitValue(W)}_commitValue(W){W===Te?g(this.element).removeAttribute(this.name):(this._sanitizer===void 0&&(this._sanitizer=Ce(this.element,this.name,"attribute")),W=this._sanitizer(W??""),p==null||p({kind:"commit attribute",element:this.element,name:this.name,value:W,options:this.options}),g(this.element).setAttribute(this.name,W??""))}}class ne extends Ne{constructor(){super(...arguments),this.type=Q}_commitValue(W){this._sanitizer===void 0&&(this._sanitizer=Ce(this.element,this.name,"property")),W=this._sanitizer(W),p==null||p({kind:"commit property",element:this.element,name:this.name,value:W,options:this.options}),this.element[this.name]=W===Te?void 0:W}}const Oe=_?_.emptyScript:"";class xe extends Ne{constructor(){super(...arguments),this.type=L}_commitValue(W){p==null||p({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(W&&W!==Te),options:this.options}),W&&W!==Te?g(this.element).setAttribute(this.name,Oe):g(this.element).removeAttribute(this.name)}}class we extends Ne{constructor(W,me,Ee,Pe,He){if(super(W,me,Ee,Pe,He),this.type=I,this.strings!==void 0)throw new Error(`A \`<${W.localName}>\` has a \`@${me}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(W,me=this){var Ee;if(W=(Ee=De(this,W,me,0))!==null&&Ee!==void 0?Ee:Te,W===Se)return;const Pe=this._$committedValue,He=W===Te&&Pe!==Te||W.capture!==Pe.capture||W.once!==Pe.once||W.passive!==Pe.passive,Fe=W!==Te&&(Pe===Te||He);p==null||p({kind:"commit event listener",element:this.element,name:this.name,value:W,options:this.options,removeListener:He,addListener:Fe,oldListener:Pe}),He&&this.element.removeEventListener(this.name,this,Pe),Fe&&this.element.addEventListener(this.name,this,W),this._$committedValue=W}handleEvent(W){var me,Ee;typeof this._$committedValue=="function"?this._$committedValue.call((Ee=(me=this.options)===null||me===void 0?void 0:me.host)!==null&&Ee!==void 0?Ee:this.element,W):this._$committedValue.handleEvent(W)}}class ze{constructor(W,me,Ee){this.element=W,this.type=j,this._$disconnectableChildren=void 0,this._$parent=me,this.options=Ee}get _$isConnected(){return this._$parent._$isConnected}_$setValue(W){p==null||p({kind:"commit to element binding",element:this.element,value:W,options:this.options}),De(this,W)}}const H={_boundAttributeSuffix:P,_marker:b,_markerMatch:M,_HTML_RESULT:$,_getTemplateHtml:Ge,_TemplateInstance:ye,_isIterable:F,_resolveDirective:De,_ChildPart:Ie,_AttributePart:Ne,_BooleanAttributePart:xe,_EventPart:we,_PropertyPart:ne,_ElementPart:ze},J=h.litHtmlPolyfillSupportDevMode;J==null||J(Xe,Ie),((f=h.litHtmlVersions)!==null&&f!==void 0?f:h.litHtmlVersions=[]).push("2.7.0"),h.litHtmlVersions.length>1&&m("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.");const be=(Me,W,me)=>{var Ee,Pe;if(W==null)throw new TypeError(`The container to render into may not be ${W}`);const He=v++,Fe=(Ee=me==null?void 0:me.renderBefore)!==null&&Ee!==void 0?Ee:W;let st=Fe._$litPart$;if(p==null||p({kind:"begin render",id:He,value:Me,container:W,options:me,part:st}),st===void 0){const Ke=(Pe=me==null?void 0:me.renderBefore)!==null&&Pe!==void 0?Pe:null;Fe._$litPart$=st=new Ie(W.insertBefore(U(),Ke),Ke,void 0,me??{})}return st._$setValue(Me),p==null||p({kind:"end render",id:He,value:Me,container:W,options:me,part:st}),st};be.setSanitizer=S,be.createSanitizer=R,be._testOnlyClearSanitizerFactoryDoNotCallOrElse=w}),"./package.json":(u=>{u.exports=JSON.parse(`{"name":"netplayjs","version":"0.4.0","main":"dist/netplay.js","types":"./dist/types/index.d.ts","description":"A framework for making P2P multiplayer games in Javascript.","repository":{"type":"git","url":"https://github.com/rameshvarun/netplayjs.git"},"keywords":["multiplayer","webrtc","typescript","p2p","javascript","rtc"],"homepage":"https://rameshvarun.github.io/netplayjs/","dependencies":{"@types/msgpack-lite":"^0.1.8","@vramesh/netplayjs-common":"^0.0.1","chai":"^4.3.0","eventemitter3":"^5.0.0","lit-html":"^2.7.0","loglevel":"^1.7.1","msgpack-lite":"^0.1.26","qrcode":"^1.5.1","query-string":"^6.14.0","react":"^18.2.0","react-dom":"^18.2.0","type-fest":"^0.8.1"},"scripts":{"build":"rm -rf dist/ && npm run typegen && webpack --env production && webpack --env development","build:watch":"watch 'npm run build' src/","format":"prettier --write src/**/*.ts src/*.ts","typecheck":"tsc --noEmit","check-format":"prettier-check src/**/*.ts","test":"jest","typegen":"tsc --declaration --emitDeclarationOnly","prepublish":"cp ../README.md . && cp -r ../media ."},"license":"ISC","devDependencies":{"@types/chai":"^4.2.15","@types/jest":"^26.0.20","jest":"^26.6.3","madge":"^4.0.2","prettier":"^2.2.1","prettier-check":"^2.0.0","ts-jest":"^26.5.1","ts-loader":"^9.4.2","typescript":"^4.5.5","watch":"^1.0.2","webpack":"^5.77.0","webpack-cli":"^5.0.1","webpack-merge":"^5.8.0"}}`)})},i={};function s(u){var a=i[u];if(a!==void 0)return a.exports;var o=i[u]={exports:{}};return t[u].call(o.exports,o,o.exports,s),o.exports}s.n=u=>{var a=u&&u.__esModule?()=>u.default:()=>u;return s.d(a,{a}),a},s.d=(u,a)=>{for(var o in a)s.o(a,o)&&!s.o(u,o)&&Object.defineProperty(u,o,{enumerable:!0,get:a[o]})},s.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})(),s.o=(u,a)=>Object.prototype.hasOwnProperty.call(u,a),s.r=u=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(u,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(u,"__esModule",{value:!0})};var r={};return(()=>{/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/s.r(r),s.d(r,{DefaultInput:()=>a.DefaultInput,DefaultInputReader:()=>a.DefaultInputReader,Game:()=>l.Game,GameWrapper:()=>o.GameWrapper,LocalWrapper:()=>h.LocalWrapper,LockstepWrapper:()=>c.LockstepWrapper,NetplayInput:()=>u.NetplayInput,NetplayPlayer:()=>u.NetplayPlayer,NetplayState:()=>u.NetplayState,RollbackWrapper:()=>d.RollbackWrapper,TouchControl:()=>f.TouchControl,Vec2:()=>p.Vec2,VirtualJoystick:()=>f.VirtualJoystick});var u=s("./src/types.ts"),a=s("./src/defaultinput.ts"),o=s("./src/wrappers/gamewrapper.ts"),c=s("./src/wrappers/lockstepwrapper.ts"),d=s("./src/wrappers/rollbackwrapper.ts"),l=s("./src/game.ts"),f=s("./src/touchcontrols.ts"),h=s("./src/wrappers/localwrapper.ts"),p=s("./src/vec2.ts")})(),r})())})(tc)),tc.exports}var zr=sS();const rS="wss://netplayjs.varunramesh.net/";class oS{constructor(e,t,i=tS()){Le(this,"wrapper");Le(this,"socket");Le(this,"peer");Le(this,"channel");Le(this,"credentialAbort",new AbortController);Le(this,"credentialTimer");Le(this,"remote","");Le(this,"self","");Le(this,"isHost",!0);Le(this,"candidates",[]);Le(this,"listeners",[]);Le(this,"timers",[]);Le(this,"libraryListeners",[]);Le(this,"timer");Le(this,"closed",!1);Le(this,"lastPacket",0);Le(this,"lastPing",0);Le(this,"update",{status:"offline",invite:"",message:"",localId:0,ping:0});Le(this,"simulation");Le(this,"confirmed");this.input=e,this.changed=t,this.ice=i}publish(e){Object.assign(this.update,e),this.changed({...this.update})}async connect(e="",t=""){this.isHost=!e,this.publish({status:"connecting",message:"Connecting to the signaling service…",localId:this.isHost?0:1});try{const i=this.ice.credentialsUrl?await nS(this.ice.credentialsUrl,t,this.credentialAbort.signal):void 0;if(this.closed)return;i&&(this.credentialTimer=setTimeout(()=>this.fail("Relay credentials expired. Return to the lobby and reconnect to continue."),Math.max(0,i.expiresAt-Date.now())));const s=this.socket=new WebSocket(rS);this.timer=setTimeout(()=>this.fail("The signaling service did not answer. Solo racing is available; retry or configure VITE_SIGNALING_URL."),15e3),s.onerror=()=>this.fail("Cannot reach the signaling service. Try again or play solo racing."),s.onclose=()=>{!this.closed&&this.update.status!=="connected"&&this.fail("The signaling service closed the connection.")},s.onmessage=async r=>{try{const u=JSON.parse(r.data);if(u.kind==="registration-success"){if(clearTimeout(this.timer),this.self=u.clientID,typeof this.self!="string")throw new Error("Invalid signaling registration");const a=(i==null?void 0:i.iceServers)??em(Array.isArray(u.iceServers)?u.iceServers:[]);if(this.ice.policy==="relay"&&!tm(a))throw new Error("Relay-only mode requires configured TURN credentials.");if(e){if(!/^[a-f0-9-]{36}$/i.test(e))throw new Error("Invalid invite room");this.remote=e,this.createPeer(a,!0),this.publish({status:"joining",message:"Establishing the peer connection…"}),await this.offer()}else{const o=new URL(location.href);o.hash=`room=${this.self}`,this.publish({status:"hosting",invite:o.href,message:"Share this invite with your opponent."}),this.createPeer(a,!1)}}else if(u.kind==="peer-message"){if(this.remote&&u.sourceID!==this.remote)return;if(!this.remote){if(u.type!=="offer"||!this.isHost)return;this.remote=u.sourceID,this.publish({status:"joining",message:"A player is joining…"})}await this.signal(u.type,u.payload)}else if(u.kind==="send-message-failure"||u.kind==="server-error")throw new Error(u.reason??"The invite is no longer available.")}catch(u){this.fail(u instanceof Error?u.message:"Connection setup failed.")}}}catch(i){this.closed||this.fail(i instanceof Error&&i.name!=="AbortError"&&i.name!=="TimeoutError"?i.message:"Relay connection setup was cancelled or timed out.")}}createPeer(e,t){const i=this.peer=new RTCPeerConnection({iceServers:e,iceTransportPolicy:this.ice.policy});i.onicecandidate=s=>{s.candidate&&this.sendSignal("candidate",s.candidate.toJSON())},i.ondatachannel=s=>this.attach(s.channel),i.onconnectionstatechange=()=>{i.connectionState==="connected"&&this.inspectRoute(),i.connectionState==="failed"&&this.fail("Peer-to-peer connection failed. Some networks require a TURN relay; rehost or use solo racing."),(i.connectionState==="disconnected"||i.connectionState==="closed")&&(this.closed||this.fail("The other player disconnected. The online round has ended; no winner was awarded."))},t&&this.attach(i.createDataChannel("diggity",{ordered:!0})),t&&(this.timer=setTimeout(()=>this.fail("Peer connection timed out. Check the invite, firewall, or TURN configuration."),45e3))}async offer(){const e=this.peer;await e.setLocalDescription(await e.createOffer()),this.sendSignal("offer",e.localDescription)}sendSignal(e,t){var i;((i=this.socket)==null?void 0:i.readyState)===WebSocket.OPEN&&this.remote&&this.socket.send(JSON.stringify({kind:"send-message",destinationID:this.remote,type:e,payload:t}))}async signal(e,t){const i=this.peer;if(i)if(e==="offer"){this.timer=setTimeout(()=>this.fail("The joining peer did not complete the connection."),45e3),await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[],await i.setLocalDescription(await i.createAnswer()),this.sendSignal("answer",i.localDescription)}else if(e==="answer"){await i.setRemoteDescription(t);for(const s of this.candidates)await i.addIceCandidate(s);this.candidates=[]}else e==="candidate"&&(i.remoteDescription?await i.addIceCandidate(t):this.candidates.push(t))}async inspectRoute(){try{if(this.peer){const e=iS(await this.peer.getStats());this.closed||this.publish({route:e})}}catch{}}attach(e){this.channel=e,e.onopen=()=>{this.inspectRoute(),clearTimeout(this.timer),this.lastPacket=performance.now(),this.beginRollback(),this.publish({status:"connected",message:"P2P connected. Both players must ready up."})},e.onclose=()=>{this.closed||this.fail("The peer connection closed. Return to the lobby to rehost.")},e.onerror=()=>this.fail("The peer data channel failed."),e.onmessage=t=>{try{if(typeof t.data!="string"||t.data.length>15e5)throw new Error("Invalid network packet");const i=JSON.parse(t.data);if(this.lastPacket=performance.now(),i.type==="ping"){this.send({type:"pong",time:i.time});return}if(i.type==="pong"){this.publish({ping:Math.max(0,Math.round(performance.now()-Number(i.time)))});return}for(const s of this.listeners)s(i)}catch{this.fail("Invalid peer data. The session was ended safely.")}}}send(e){var t;((t=this.channel)==null?void 0:t.readyState)==="open"&&this.channel.send(JSON.stringify(e))}beginRollback(){const e=this;class t extends zr.Game{constructor(u,a){super();Le(this,"sim",new gc);e.simulation=this.sim}tick(u){var o;const a=[Ui(),Ui()];for(const[c,d]of u)a[c.getID()]=F0((o=d.touchControls)==null?void 0:o.diggity);this.sim.step(a)}serialize(){return this.sim.snapshot()}deserialize(u){this.sim.restore(u)}draw(){}}Le(t,"timestep",1e3/60),Le(t,"canvasSize",{width:1280,height:720}),Le(t,"deterministic",!0);class i extends zr.RollbackWrapper{startGameLoop(){this.rollbackNetcode.start()}}this.trackLibraryLifecycle(()=>{const s=this.wrapper=new i(t);s.canvas.hidden=!0,s.canvas.style.display="none",s.stats.remove(),s.playerPausedIndicator.remove(),s.inputReader.getInput=()=>{const o=new zr.DefaultInput;return o.touchControls={diggity:this.input()},o};const r=[new zr.NetplayPlayer(0,this.isHost,!0),new zr.NetplayPlayer(1,!this.isHost,!1)],u={dataChannel:this.channel,peerConnection:this.peer,on:(o,c)=>{this.listeners.push(c)},send:o=>this.send(o)};this.isHost?s.startHost(r,u):s.startClient(r,u);const a=s.rollbackNetcode;if(this.isHost&&a){const o=a.broadcastState;a.broadcastState=(c,d)=>{this.confirmed=d,c%6===0&&(o==null||o(c,d))}}else if(a){const o=a.onStateSync.bind(a);a.onStateSync=(c,d)=>{this.confirmed=d,o(c,d)}}})}trackLibraryLifecycle(e){const t=globalThis.setInterval,i=[window,document.body],s=i.map(r=>r.addEventListener);globalThis.setInterval=((...r)=>{const u=t(...r);return this.timers.push(u),u}),i.forEach((r,u)=>{r.addEventListener=((a,o,c)=>{o&&this.libraryListeners.push({target:r,type:a,callback:o,options:c}),s[u].call(r,a,o,c)})});try{e()}finally{globalThis.setInterval=t,i.forEach((r,u)=>r.addEventListener=s[u])}}advance(e){if(this.update.status==="connected"){if(performance.now()-this.lastPacket>2e4){this.fail("The other peer stopped responding. The match was ended without a result.");return}performance.now()-this.lastPing>1e3&&(this.lastPing=performance.now(),this.send({type:"ping",time:performance.now()}))}}fail(e){this.closed||(this.publish({status:"failed",message:e}),this.dispose(!1))}dispose(e=!0){var t,i,s,r,u,a;this.closed=!0,this.credentialAbort.abort(),clearTimeout(this.credentialTimer),clearTimeout(this.timer);for(const o of this.timers)clearInterval(o);this.timers=[];for(const o of this.libraryListeners)o.target.removeEventListener(o.type,o.callback,o.options);this.libraryListeners=[],(t=this.channel)==null||t.close(),(i=this.peer)==null||i.close(),(s=this.socket)==null||s.close(),this.listeners=[],(r=this.wrapper)==null||r.canvas.remove(),(u=this.wrapper)==null||u.stats.remove(),(a=this.wrapper)==null||a.playerPausedIndicator.remove(),e&&this.publish({status:"closed",message:"Disconnected."})}}const aS={class:"turn-access",role:"status","aria-live":"polite"},lS=Td({__name:"TurnAccess",setup(n,{expose:e}){const t=hn(),i=hn(!1);let s,r,u,a;function o(){return window.turnstile?Promise.resolve():s||(s=new Promise((f,h)=>{const p=document.createElement("script");p.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",p.async=!0,p.defer=!0,p.onload=()=>f(),p.onerror=()=>{p.remove(),s=void 0,h(new Error("Connection verification could not load. Please try again."))},document.head.appendChild(p)}),s)}function c(){clearTimeout(a),r&&window.turnstile&&window.turnstile.remove(r),r=void 0,i.value=!1}function d(){u==null||u(new Error("Connection verification cancelled.")),u=void 0,c()}async function l(){d(),i.value=!0;const f=new Promise((h,p)=>{u=p});try{if(await Promise.race([f,o(),new Promise((p,v)=>{a=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),15e3)})]),clearTimeout(a),await vd(),!window.turnstile||!t.value)throw new Error("Connection verification is unavailable.");const h=void 0;if(!h)throw new Error("Online connection verification has not been configured.");return await Promise.race([f,new Promise((p,v)=>{a=setTimeout(()=>v(new Error("Connection verification timed out. Please try again.")),12e4),r=window.turnstile.render(t.value,{sitekey:h,action:"royale-turn",theme:"dark",callback:p,"error-callback":()=>v(new Error("Connection verification failed. Please try again.")),"expired-callback":()=>v(new Error("Connection verification expired. Please try again."))})})])}finally{u=void 0,c()}}return Mu(d),e({verify:l,cancel:d}),(f,h)=>Km((na(),ia("div",aS,[h[0]||(h[0]=Fi("p",null,"CHECKING YOUR ONLINE CONNECTION…",-1)),Fi("div",{ref_key:"container",ref:t},null,512),Fi("button",{class:"secondary",onClick:d},"CANCEL")],512)),[[l0,i.value]])}}),cS=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},uS=cS(lS,[["__scopeId","data-v-95de6459"]]),hS={class:"game","aria-label":"Diggity"},fS={class:"assistive","aria-label":"Game controls"},dS={"aria-live":"polite",role:"status"},pS=["disabled","aria-pressed","onFocus","onClick","onKeydown"],mS=Td({__name:"App",setup(n){const e=hn(),t=new eS,i=sh([]),s=new Map,r=matchMedia("(any-pointer:coarse)");let u=!1;const a=hn(),o=hn(0),c=hn(!1),d=hn(0),l=hn(!1),f=hn(!1),h=hn("solo"),p=hn("setup"),v=new URLSearchParams(location.hash.slice(1)).get("room")??"";v&&(h.value="friend");const m=hn(0);try{m.value=Math.max(0,Number.parseInt(localStorage.getItem("diggity-wins")??"0",10)||0);const ye=Number.parseInt(localStorage.getItem("diggity-topping")??"0",10);In[ye]&&m.value>=In[ye].wins&&(d.value=ye)}catch{}const g=hn({status:"offline",invite:"",message:"",localId:0,ping:0}),_=hn(!1);let y;const x=hn(""),E=hn("Copy invite"),S=new Set,w=new Map;let R=!1,P=!1,b=0,M,A,O;const U=new gc,C=sh(U.snapshot());let D=0,F=0,z=0,G=0,ae=-1,oe="";const ee=Kn(()=>g.value.status==="connected"?g.value.localId:0),ue=Kn(()=>C.value.course),se=Kn(()=>wn[ue.value]),ce=Kn(()=>ue.value===wt),k=Kn(()=>C.value.phase!=="lobby"),X=Kn(()=>["connecting","hosting","joining","connected"].includes(g.value.status)),re=Kn(()=>h.value==="friend"&&(!!v||g.value.localId===1)),he=Kn(()=>!re.value&&!l.value),ve=Kn(()=>{if(x.value)return x.value;const ye=C.value,Ie=se.value.name;return ye.phase==="lobby"?g.value.message||Ie+" selected":ye.phase==="countdown"?(ce.value?"Duel":"Race")+" starts in "+Math.max(1,Math.ceil((180-ye.courseTime)/60)):ye.phase==="roundEnd"?ye.roundWinner===null?"Round tied":ye.roundWinner===ee.value?"Round won":"Round lost":ye.phase==="finished"?ye.winner===null?"Duel tied":ye.winner===ee.value?"You win":"Match finished":ce.value?"Round "+ye.round+", score "+ye.score[ee.value]+" to "+ye.score[1-ee.value]:"Lap "+ye.cars[ee.value].weaponLap}),B=Kn(()=>h.value==="solo"?ce.value?"Start duel":"Start race":g.value.status==="connected"?l.value?"Unready":ce.value?"Ready to duel":"Ready to race":X.value?"Waiting for opponent":re.value?"Join race":"Create invite"),N=ye=>S.has(ye)||Array.from(w.values()).includes(ye);function T(){const ye=R||N("boost"),Ie=P||N("fire");return R=!1,P=!1,{...Ui(),throttle:Number(N("up"))-Number(N("down")),steer:Number(N("right"))-Number(N("left")),brake:N("brake"),boost:ye,fire:Ie,ready:l.value,rematch:f.value,rear:c.value,course:o.value,topping:d.value,arenaSeed:b}}function K(ye){if(!(m.value<In[ye].wins||l.value)){d.value=ye;try{localStorage.setItem("diggity-topping",String(ye))}catch{}}}function $(){m.value++;try{localStorage.setItem("diggity-wins",String(m.value))}catch{}}function Y(ye){var Oe;const Ie=F?Math.min((ye-F)/1e3,.15):At;for(F=ye,z+=Ie;z>=At;)O?O.step([T()]):A!=null&&A.simulation||U.step([{...T(),ready:!1}]),z-=At;A==null||A.advance(Ie),C.value=((A==null?void 0:A.simulation)??O??U).snapshot();const Ne=A?A.confirmed:C.value;y==null||y.update(C.value,A||O?Ne:void 0,ee.value),(Ne==null?void 0:Ne.phase)==="lobby"&&(f.value=!1),((Ne==null?void 0:Ne.phase)==="countdown"||(Ne==null?void 0:Ne.phase)==="race")&&(l.value=!1),(Ne==null?void 0:Ne.phase)==="finished"&&Ne.resultFrame>ae&&(ae=Ne.resultFrame,oe="",Ne.winner===ee.value&&($(),oe=((Oe=In.find(xe=>xe.wins===m.value))==null?void 0:Oe.name)??""));const ne=e.value;if(ne){t.resize(ne.clientWidth,ne.clientHeight);const xe=t.draw({race:C.value,localId:ee.value,wins:m.value,muted:_.value,tab:p.value,mode:h.value,rear:c.value,topping:d.value,ready:l.value,busy:X.value,connected:g.value.status==="connected",canSelectCourse:he.value,guest:re.value,mayReturn:!A||(Ne==null?void 0:Ne.phase)==="finished",primary:B.value,network:h.value==="friend"?g.value.message:"",invite:h.value==="friend"&&!!g.value.invite&&["hosting","joining"].includes(g.value.status),inviteLabel:E.value,unlocked:oe,error:x.value,ping:A?g.value.ping:void 0,touch:u||r.matches,driving:N},ye);t.controls!==i.value&&(i.value=t.controls);try{M==null||M.draw(C.value,ee.value,ye,g.value.status==="connected",xe)}catch(we){x.value=we instanceof Error?we.message:"The 3D renderer stopped.",M==null||M.dispose(),M=void 0,Re()}}D=requestAnimationFrame(Y)}const Z={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"brake",ShiftLeft:"boost",KeyE:"fire"};function te(ye){!Z[ye.code]||!k.value||ye.target instanceof HTMLButtonElement&&ye.code==="Space"||(ye.preventDefault(),ye.code==="ShiftLeft"&&!ye.repeat&&(R=!0),ye.code==="KeyE"&&!ye.repeat&&(P=!0),S.add(Z[ye.code]))}function Q(ye){S.delete(Z[ye.code])}function L(){S.clear(),w.clear(),s.clear(),R=!1,P=!1}function I(ye){var Ne;const Ie=(Ne=e.value)==null?void 0:Ne.getBoundingClientRect();return Ie?t.hit(ye.clientX-Ie.left,ye.clientY-Ie.top):void 0}function j(ye){var Ne;if(ye.button!==0)return;ye.pointerType==="touch"&&(u=!0);const Ie=I(ye);Ie&&(ye.preventDefault(),(Ne=e.value)==null||Ne.setPointerCapture(ye.pointerId),t.focus(),Ie.drive?(Ie.drive==="boost"&&(R=!0),Ie.drive==="fire"&&(P=!0),w.set(ye.pointerId,Ie.drive)):s.set(ye.pointerId,Ie.id))}function ie(ye){const Ie=e.value;if(!Ie||ye.pointerType==="touch")return;const Ne=Ie.getBoundingClientRect();t.hover(ye.clientX-Ne.left,ye.clientY-Ne.top),Ie.style.cursor=I(ye)?"pointer":"default"}function de(ye){var Ne;const Ie=s.get(ye.pointerId);Ie&&((Ne=I(ye))==null?void 0:Ne.id)===Ie&&De(Ie),pe(ye)}function pe(ye){s.delete(ye.pointerId),w.delete(ye.pointerId)}function Re(){var ye;t.canvas.className="ui-fallback",t.canvas.setAttribute("aria-hidden","true"),(ye=e.value)==null||ye.appendChild(t.canvas),t.invalidate()}Pd(()=>{if(e.value)try{M=new JM(e.value,t.canvas)}catch{x.value="WebGL is unavailable. Enable hardware acceleration to race.",Re()}window.addEventListener("keydown",te),window.addEventListener("keyup",Q),window.addEventListener("blur",L),D=requestAnimationFrame(Y)}),Mu(()=>{cancelAnimationFrame(D),window.removeEventListener("keydown",te),window.removeEventListener("keyup",Q),window.removeEventListener("blur",L),G++,A==null||A.dispose(),M==null||M.dispose(),y==null||y.dispose()});function Se(){try{y??(y=new V0),y.resume(),y.mute(_.value)}catch{}}function Te(){_.value=!_.value,Se()}async function je(){if(!M)return;if(Se(),h.value==="solo"){ae=-1,y==null||y.reset(),oe="",O=new gc(!0),b=crypto.getRandomValues(new Uint32Array(1))[0],l.value=!0;return}if(g.value.status==="connected"){!l.value&&ee.value===0&&(b=crypto.getRandomValues(new Uint32Array(1))[0]),l.value=!l.value;return}if(X.value)return;ae=-1,oe="",E.value="Copy invite",y==null||y.reset();const ye=++G;g.value={status:"connecting",invite:"",message:"Preparing online connection…",localId:v?1:0,ping:0};try{if(ye!==G)return;A=new oS(T,ne=>{ye===G&&(g.value=ne,ne.status==="failed"&&(A=void 0,l.value=!1,L()))}),await A.connect(v,"")}catch(Ne){if(ye!==G)return;g.value={...g.value,status:"failed",message:Ne instanceof Error?Ne.message:"Online setup failed."}}}function Ae(){var ye;G++,(ye=a.value)==null||ye.cancel(),A==null||A.dispose(),A=void 0,O=void 0,l.value=!1,f.value=!1,L(),g.value={status:"offline",invite:"",message:"",localId:0,ping:0}}function Ce(){L(),A?f.value=!0:(O=void 0,l.value=!1)}function Ge(){o.value=(o.value+1)%wn.length,Ce()}async function Xe(){try{await navigator.clipboard.writeText(g.value.invite),E.value="Copied"}catch{window.prompt("Copy this race invite",g.value.invite)}}function De(ye){switch(t.invalidate(),ye){case"setup":case"toppings":p.value=ye;break;case"sound":Te();break;case"solo":case"friend":h.value=ye;break;case"front":case"rear":c.value=ye==="rear";break;case"start":je();break;case"leave":Ae();break;case"invite":Xe();break;case"garage":Ce();break;case"next":Ge();break;default:ye.startsWith("course-")?o.value=Number(ye.slice(7)):ye.startsWith("topping-")?K(Number(ye.slice(8))):ye==="drive-boost"?R=!0:ye==="drive-fire"&&(P=!0)}}return(ye,Ie)=>(na(),ia("main",hS,[Fi("div",{ref_key:"surface",ref:e,class:"game-surface",onPointerdown:j,onPointermove:ie,onPointerup:de,onPointercancel:pe,onLostpointercapture:pe,onPointerleave:Ie[0]||(Ie[0]=Ne=>Qs(t).hover(-1,-1))},null,544),Fi("div",fS,[Fi("p",dS,nc(ve.value),1),Ie[3]||(Ie[3]=Fi("p",null,"Drive with WASD or the arrow keys. Space brakes, Left Shift boosts, and E fires your topping.",-1)),(na(!0),ia(zn,null,pg(i.value,Ne=>(na(),ia("button",{key:Ne.id,type:"button",disabled:Ne.disabled,"aria-pressed":Ne.selected,onFocus:ne=>Qs(t).focus(Ne.id),onBlur:Ie[1]||(Ie[1]=ne=>Qs(t).focus()),onClick:ne=>De(Ne.id),onKeydown:ne=>Ne.drive&&!Ne.disabled&&(ne.code==="Space"||ne.code==="Enter")&&Qs(w).set(-1,Ne.drive),onKeyup:Ie[2]||(Ie[2]=ne=>Qs(w).delete(-1))},nc(Ne.label),41,pS))),128))]),is(uS,{ref_key:"turn",ref:a},null,512)]))}});C0(mS).mount("#app");
