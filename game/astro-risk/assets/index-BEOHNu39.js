var jp=Object.defineProperty;var Zp=(n,t,e)=>t in n?jp(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Et=(n,t,e)=>Zp(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Yc(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const de={},Zi=[],Wn=()=>{},Hf=()=>!1,Ma=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Sa=n=>n.startsWith("onUpdate:"),Le=Object.assign,Kc=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},Jp=Object.prototype.hasOwnProperty,ee=(n,t)=>Jp.call(n,t),Vt=Array.isArray,Ai=n=>Yr(n)==="[object Map]",Qo=n=>Yr(n)==="[object Set]",Wu=n=>Yr(n)==="[object Date]",Wt=n=>typeof n=="function",Ee=n=>typeof n=="string",qn=n=>typeof n=="symbol",he=n=>n!==null&&typeof n=="object",Vf=n=>(he(n)||Wt(n))&&Wt(n.then)&&Wt(n.catch),Gf=Object.prototype.toString,Yr=n=>Gf.call(n),Qp=n=>Yr(n).slice(8,-1),Wf=n=>Yr(n)==="[object Object]",$c=n=>Ee(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,yr=Yc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ea=n=>{const t=Object.create(null);return(e=>t[e]||(t[e]=n(e)))},tm=/-\w/g,Pn=Ea(n=>n.replace(tm,t=>t.slice(1).toUpperCase())),em=/\B([A-Z])/g,us=Ea(n=>n.replace(em,"-$1").toLowerCase()),Xf=Ea(n=>n.charAt(0).toUpperCase()+n.slice(1)),Ga=Ea(n=>n?`on${Xf(n)}`:""),Hn=(n,t)=>!Object.is(n,t),Ho=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},qf=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},jc=n=>{const t=parseFloat(n);return isNaN(t)?n:t};let Xu;const ba=()=>Xu||(Xu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function oi(n){if(Vt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=Ee(i)?rm(i):oi(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(Ee(n)||he(n))return n}const nm=/;(?![^(]*\))/g,im=/:([^]+)/,sm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function rm(n){const t={};return n.replace(sm,e=>e.startsWith("/*")?"":e).split(nm).forEach(e=>{if(e){const i=e.split(im);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function wa(n){let t="";if(Ee(n))t=n;else if(Vt(n))for(let e=0;e<n.length;e++){const i=wa(n[e]);i&&(t+=i+" ")}else if(he(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const om="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",am=Yc(om);function Yf(n){return!!n||n===""}function lm(n,t,e){if(n.length!==t.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Ta(n[s],t[s],e);return i}function qu(n,t,e){if(n.size!==t.size)return!1;const i=Array.from(t),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&Ta(r,i[a],e)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function cm(n,t,e){let i=Ai(n),s=Ai(t);if(i||s||(i=Qo(n),s=Qo(t),i||s))return i&&s?qu(n,t,e):!1;const r=Object.keys(n).length,o=Object.keys(t).length;if(r!==o)return!1;for(const a in n){const l=n.hasOwnProperty(a),c=t.hasOwnProperty(a);if(l&&!c||!l&&c||!Ta(n[a],t[a],e))return!1}return String(n)===String(t)}function Yu(n,t,e,i){e||(e=[new Map,new Map]);const[s,r]=e;if(s.has(n)||r.has(t))return s.get(n)===t&&r.get(t)===n;s.set(n,t),r.set(t,n);const o=i(n,t,e);return s.delete(n),r.delete(t),o}function Ta(n,t,e){if(n===t)return!0;let i=Wu(n),s=Wu(t);return i||s?i&&s?n.getTime()===t.getTime():!1:(i=qn(n),s=qn(t),i||s?n===t:(i=Vt(n),s=Vt(t),i||s?i&&s?Yu(n,t,e,lm):!1:(i=he(n),s=he(t),i||s?!i||!s?!1:Yu(n,t,e,cm):String(n)===String(t))))}const Kf=n=>!!(n&&n.__v_isRef===!0),Bt=n=>Ee(n)?n:n==null?"":Vt(n)||he(n)&&(n.toString===Gf||!Wt(n.toString))?Kf(n)?Bt(n.value):JSON.stringify(n,$f,2):String(n),$f=(n,t)=>Kf(t)?$f(n,t.value):Ai(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[Wa(i,r)+" =>"]=s,e),{})}:Qo(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Wa(e))}:qn(t)?Wa(t):he(t)&&!Vt(t)&&!Wf(t)?String(t):t,Wa=(n,t="")=>{var e;return qn(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Be;class um{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Be&&(Be.active?(this.parent=Be,this.index=(Be.scopes||(Be.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const i=this.scopes.slice();for(t=0,e=i.length;t<e;t++)i[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const i=this.effects.slice();for(t=0,e=i.length;t<e;t++)i[t].resume()}}run(t){if(this._active){const e=Be;try{return Be=this,t()}finally{Be=e}}}on(){++this._on===1&&(this.prevScope=Be,Be=this)}off(){if(this._on>0&&--this._on===0){if(Be===this)Be=this.prevScope;else{let t=Be;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,i=s.length;e<i;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function hm(){return Be}let pe;const Xa=new WeakSet;class jf{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Be&&(Be.active?Be.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Xa.has(this)&&(Xa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Jf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ku(this),Qf(this);const t=pe,e=Ln;pe=this,Ln=!0;try{return this.fn()}finally{td(this),pe=t,Ln=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Qc(t);this.deps=this.depsTail=void 0,Ku(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Xa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Vl(this)&&this.run()}get dirty(){return Vl(this)}}let Zf=0,Mr,Sr;function Jf(n,t=!1){if(n.flags|=8,t){n.next=Sr,Sr=n;return}n.next=Mr,Mr=n}function Zc(){Zf++}function Jc(){if(--Zf>0)return;if(Sr){let t=Sr;for(Sr=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;Mr;){let t=Mr;for(Mr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function Qf(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function td(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),Qc(i),fm(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function Vl(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ed(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function ed(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Dr)||(n.globalVersion=Dr,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Vl(n))))return;n.flags|=2;const t=n.dep,e=pe,i=Ln;pe=n,Ln=!0;try{Qf(n);const s=n.fn(n._value);(t.version===0||Hn(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{pe=e,Ln=i,td(n),n.flags&=-3}}function Qc(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)Qc(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function fm(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Ln=!0;const nd=[];function Yn(){nd.push(Ln),Ln=!1}function Kn(){const n=nd.pop();Ln=n===void 0?!0:n}function Ku(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=pe;pe=void 0;try{t()}finally{pe=e}}}let Dr=0;class dm{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class tu{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!pe||!Ln||pe===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==pe)e=this.activeLink=new dm(pe,this),pe.deps?(e.prevDep=pe.depsTail,pe.depsTail.nextDep=e,pe.depsTail=e):pe.deps=pe.depsTail=e,id(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=pe.depsTail,e.nextDep=void 0,pe.depsTail.nextDep=e,pe.depsTail=e,pe.deps===e&&(pe.deps=i)}return e}trigger(t){this.version++,Dr++,this.notify(t)}notify(t){Zc();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Jc()}}}function id(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)id(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const Gl=new WeakMap,ts=Symbol(""),Wl=Symbol(""),Ur=Symbol("");function Ge(n,t,e){if(Ln&&pe){let i=Gl.get(n);i||Gl.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new tu),s.map=i,s.key=e),s.track()}}function li(n,t,e,i,s,r){const o=Gl.get(n);if(!o){Dr++;return}const a=l=>{l&&l.trigger()};if(Zc(),t==="clear")o.forEach(a);else{const l=Vt(n),c=l&&$c(e);if(l&&e==="length"){const u=Number(i);o.forEach((h,f)=>{(f==="length"||f===Ur||!qn(f)&&f>=u)&&a(h)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),c&&a(o.get(Ur)),t){case"add":l?c&&a(o.get("length")):(a(o.get(ts)),Ai(n)&&a(o.get(Wl)));break;case"delete":l||(a(o.get(ts)),Ai(n)&&a(o.get(Wl)));break;case"set":Ai(n)&&a(o.get(ts));break}}Jc()}function ds(n){const t=re(n);return t===n||(Ge(t,"iterate",Ur),vn(n))?t:$n(n)?Ci(n)?t.map(e=>Ii(yn(e))):t.map(Ii):t.map(yn)}function Aa(n){return Ge(n=re(n),"iterate",Ur),n}function Fn(n,t){return $n(n)?Ii(Ci(n)?yn(t):t):yn(t)}const pm={__proto__:null,[Symbol.iterator](){return qa(this,Symbol.iterator,n=>Fn(this,n))},concat(...n){return ds(this).concat(...n.map(t=>Vt(t)?ds(t):t))},entries(){return qa(this,"entries",n=>(n[1]=Fn(this,n[1]),n))},every(n,t){return Jn(this,"every",n,t,void 0,arguments)},filter(n,t){return Jn(this,"filter",n,t,e=>e.map(i=>Fn(this,i)),arguments)},find(n,t){return Jn(this,"find",n,t,e=>Fn(this,e),arguments)},findIndex(n,t){return Jn(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return Jn(this,"findLast",n,t,e=>Fn(this,e),arguments)},findLastIndex(n,t){return Jn(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return Jn(this,"forEach",n,t,void 0,arguments)},includes(...n){return Ya(this,"includes",n)},indexOf(...n){return Ya(this,"indexOf",n)},join(n){return ds(this).join(n)},lastIndexOf(...n){return Ya(this,"lastIndexOf",n)},map(n,t){return Jn(this,"map",n,t,void 0,arguments)},pop(){return er(this,"pop")},push(...n){return er(this,"push",n)},reduce(n,...t){return ju(this,"reduce",n,t)},reduceRight(n,...t){return ju(this,"reduceRight",n,t)},shift(){return er(this,"shift")},some(n,t){return Jn(this,"some",n,t,void 0,arguments)},splice(...n){return er(this,"splice",n)},toReversed(){return ds(this).toReversed()},toSorted(n){return ds(this).toSorted(n)},toSpliced(...n){return ds(this).toSpliced(...n)},unshift(...n){return er(this,"unshift",n)},values(){return qa(this,"values",n=>Fn(this,n))}};function qa(n,t,e){const i=Aa(n),s=i[t],r=s.call(i);if(i!==n&&!vn(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>$u(r.next(),e),s!==sd[t]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>$u(r._next(),e)}return r}function $u(n,t){return n.done||(n.value=t(n.value)),n}const sd=Array.prototype;function Jn(n,t,e,i,s,r){const o=Aa(n),a=o!==n&&!vn(n),l=o[t];if(l!==sd[t]){const h=l.apply(n,r);return a?yn(h):h}let c=e;o!==n&&(a?c=function(h,f){return e.call(this,Fn(n,h),f,n)}:e.length>2&&(c=function(h,f){return e.call(this,h,f,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function ju(n,t,e,i){const s=Aa(n),r=s!==n&&!vn(n);let o=e,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,h){return a&&(a=!1,c=Fn(n,c)),e.call(this,c,Fn(n,u),h,n)}):e.length>3&&(o=function(c,u,h){return e.call(this,c,u,h,n)}));const l=s[t](o,...i);return a?Fn(n,l):l}function Ya(n,t,e){const i=re(n);Ge(i,"iterate",Ur);const s=i[t](...e);return(s===-1||s===!1)&&su(e[0])?(e[0]=re(e[0]),i[t](...e)):s}function er(n,t,e=[]){Yn(),Zc();const i=re(n)[t].apply(n,e);return Jc(),Kn(),i}const mm=Yc("__proto__,__v_isRef,__isVue"),rd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(qn));function gm(n){qn(n)||(n=String(n));const t=re(this);return Ge(t,"has",n),t.hasOwnProperty(n)}class od{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?Tm:ud:r?cd:ld).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=Vt(t);if(!s){let l;if(o&&(l=pm[e]))return l;if(e==="hasOwnProperty")return gm}const a=Reflect.get(t,e,We(t)?t:i);if((qn(e)?rd.has(e):mm(e))||(s||Ge(t,"get",e),r))return a;if(We(a)){const l=o&&$c(e)?a:a.value;return s&&he(l)?ql(l):l}return he(a)?s?ql(a):nu(a):a}}class ad extends od{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=Vt(t)&&$c(e);if(!this._isShallow){const c=$n(r);if(!vn(i)&&!$n(i)&&(r=re(r),i=re(i)),!o&&We(r)&&!We(i))return c||(r.value=i),!0}const a=o?Number(e)<t.length:ee(t,e),l=Reflect.set(t,e,i,We(t)?t:s);return t===re(s)&&l&&(a?Hn(i,r)&&li(t,"set",e,i):li(t,"add",e,i)),l}deleteProperty(t,e){const i=ee(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&li(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!qn(e)||!rd.has(e))&&Ge(t,"has",e),i}ownKeys(t){return Ge(t,"iterate",Vt(t)?"length":ts),Reflect.ownKeys(t)}}class _m extends od{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const vm=new ad,xm=new _m,ym=new ad(!0);const Xl=n=>n,to=n=>Reflect.getPrototypeOf(n);function Mm(n,t,e){return function(...i){const s=this.__v_raw,r=re(s),o=Ai(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=e?Xl:t?Ii:yn;return!t&&Ge(r,"iterate",l?Wl:ts),Le(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function eo(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function Sm(n,t){const e={get(s){const r=this.__v_raw,o=re(r),a=re(s);n||(Hn(s,a)&&Ge(o,"get",s),Ge(o,"get",a));const{has:l}=to(o),c=t?Xl:n?Ii:yn;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&Ge(re(s),"iterate",ts),s.size},has(s){const r=this.__v_raw,o=re(r),a=re(s);return n||(Hn(s,a)&&Ge(o,"has",s),Ge(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=re(a),c=t?Xl:n?Ii:yn;return!n&&Ge(l,"iterate",ts),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return Le(e,n?{add:eo("add"),set:eo("set"),delete:eo("delete"),clear:eo("clear")}:{add(s){const r=re(this),o=to(r),a=re(s),l=!t&&!vn(s)&&!$n(s)?a:s;return o.has.call(r,l)||Hn(s,l)&&o.has.call(r,s)||Hn(a,l)&&o.has.call(r,a)||(r.add(l),li(r,"add",l,l)),this},set(s,r){!t&&!vn(r)&&!$n(r)&&(r=re(r));const o=re(this),{has:a,get:l}=to(o);let c=a.call(o,s);c||(s=re(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?Hn(r,u)&&li(o,"set",s,r):li(o,"add",s,r),this},delete(s){const r=re(this),{has:o,get:a}=to(r);let l=o.call(r,s);l||(s=re(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&li(r,"delete",s,void 0),c},clear(){const s=re(this),r=s.size!==0,o=s.clear();return r&&li(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=Mm(s,n,t)}),e}function eu(n,t){const e=Sm(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?i:Reflect.get(ee(e,s)&&s in i?e:i,s,r)}const Em={get:eu(!1,!1)},bm={get:eu(!1,!0)},wm={get:eu(!0,!1)};const ld=new WeakMap,cd=new WeakMap,ud=new WeakMap,Tm=new WeakMap;function Am(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function nu(n){return $n(n)?n:iu(n,!1,vm,Em,ld)}function Cm(n){return iu(n,!1,ym,bm,cd)}function ql(n){return iu(n,!0,xm,wm,ud)}function iu(n,t,e,i,s){if(!he(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=Am(Qp(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function Ci(n){return $n(n)?Ci(n.__v_raw):!!(n&&n.__v_isReactive)}function $n(n){return!!(n&&n.__v_isReadonly)}function vn(n){return!!(n&&n.__v_isShallow)}function su(n){return n?!!n.__v_raw:!1}function re(n){const t=n&&n.__v_raw;return t?re(t):n}function Rm(n){return!ee(n,"__v_skip")&&Object.isExtensible(n)&&qf(n,"__v_skip",!0),n}const yn=n=>he(n)?nu(n):n,Ii=n=>he(n)?ql(n):n;function We(n){return n?n.__v_isRef===!0:!1}function Ve(n){return hd(n,!1)}function Pm(n){return hd(n,!0)}function hd(n,t){return We(n)?n:new Lm(n,t)}class Lm{constructor(t,e){this.dep=new tu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:re(t),this._value=e?t:yn(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||vn(t)||$n(t);t=i?t:re(t),Hn(t,e)&&(this._rawValue=t,this._value=i?t:yn(t),this.dep.trigger())}}function Im(n){n.dep&&n.dep.trigger()}function ve(n){return We(n)?n.value:n}const Dm={get:(n,t,e)=>t==="__v_raw"?n:ve(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return We(s)&&!We(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function fd(n){return Ci(n)?n:new Proxy(n,Dm)}class Um{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new tu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Dr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&pe!==this)return Jf(this,!0),!0}get value(){const t=this.dep.track();return ed(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Nm(n,t,e=!1){let i,s;return Wt(n)?i=n:(i=n.get,s=n.set),new Um(i,s,e)}const no={},ta=new WeakMap;let qi;function Om(n,t=!1,e=qi){if(e){let i=ta.get(e);i||ta.set(e,i=[]),i.push(n)}}function Fm(n,t,e=de){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=e,c=M=>s?M:vn(M)||s===!1||s===0?ci(M,1):ci(M);let u,h,f,d,_=!1,g=!1;if(We(n)?(h=()=>n.value,_=vn(n)):Ci(n)?(h=()=>c(n),_=!0):Vt(n)?(g=!0,_=n.some(M=>Ci(M)||vn(M)),h=()=>n.map(M=>{if(We(M))return M.value;if(Ci(M))return c(M);if(Wt(M))return l?l(M,2):M()})):Wt(n)?t?h=l?()=>l(n,2):n:h=()=>{if(f){Yn();try{f()}finally{Kn()}}const M=qi;qi=u;try{return l?l(n,3,[d]):n(d)}finally{qi=M}}:h=Wn,t&&s){const M=h,L=s===!0?1/0:s;h=()=>ci(M(),L)}const m=hm(),p=()=>{u.stop(),m&&m.active&&Kc(m.effects,u)};if(r&&t){const M=t;t=(...L)=>{try{return M(...L)}finally{p()}}}let E=g?new Array(n.length).fill(no):no;const v=M=>{if(!(!(u.flags&1)||!u.dirty&&!M))if(t){const L=u.run();if(M||s||_||(g?L.some((P,R)=>Hn(P,E[R])):Hn(L,E))){const P=qi;Yn();try{f&&f(),qi=u;const R=[L,E===no?void 0:g&&E[0]===no?[]:E,d];E=L,l?l(t,3,R):t(...R)}finally{qi=P,Kn()}}}else u.run()};return a&&a(v),u=new jf(h),u.scheduler=o?()=>o(v,!1):v,d=M=>Om(M,!1,u),f=u.onStop=()=>{const M=ta.get(u);if(M){if(l)l(M,4);else for(const L of M)L();ta.delete(u)}},t?i?v(!0):E=u.run():o?o(v.bind(null,!0),!0):u.run(),p.pause=u.pause.bind(u),p.resume=u.resume.bind(u),p.stop=p,p}function ci(n,t=1/0,e){if(t<=0||!he(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,We(n))ci(n.value,t,e);else if(Vt(n))for(let i=0;i<n.length;i++)ci(n[i],t,e);else if(Qo(n)||Ai(n))n.forEach(i=>{ci(i,t,e)});else if(Wf(n)){for(const i in n)ci(n[i],t,e);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&ci(n[i],t,e)}return n}/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Kr(n,t,e,i){try{return i?n(...i):n()}catch(s){Ca(s,t,e)}}function Dn(n,t,e,i){if(Wt(n)){const s=Kr(n,t,e,i);return s&&Vf(s)&&s.catch(r=>{Ca(r,t,e,void 0,!0)}),s}if(Vt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(Dn(n[r],t,e,i));return s}}function Ca(n,t,e,i=!0,s=!1){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||de;if(t){let l=t.parent;const c=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${e}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!s||l.scope.active)){for(let f=0;f<h.length;f++)if(h[f](n,c,u)===!1)return}l=l.parent}if(o){Yn(),Kr(o,null,10,[n,c,u]),Kn();return}}Bm(n,e,r,i,a)}function Bm(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const je=[];let wn=-1;const Bn=[];let bi=null,Us=0;const dd=Promise.resolve();let ea=null;function ru(n){const t=ea||dd;return n?t.then(this?n.bind(this):n):t}function zm(n){let t=wn+1,e=je.length;for(;t<e;){const i=t+e>>>1,s=je[i],r=Nr(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function ou(n){if(!(n.flags&1)){const t=Nr(n),e=je[je.length-1];!e||!(n.flags&2)&&t>=Nr(e)?je.push(n):je.splice(zm(t),0,n),n.flags|=1,pd()}}function pd(){ea||(ea=dd.then(_d))}function km(n){if(!Vt(n))bi&&n.id===-1?bi.splice(Us+1,0,n):n.flags&1||(Bn.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)Bn.push(n[t]);pd()}function md(n,t,e,i=wn+1){for(;i<je.length;i++){const s=je[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;je.splice(i,1),i=n?i-1:wn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function gd(n,t,e=0){if(Bn.length){let i=Bn,s=0;if(t){i=[];for(let o=0;o<Bn.length;o++){const a=Bn[o];(a.i!==void 0?!a.i||a.i.uid<e:t.has(a))?Bn[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>Nr(o)-Nr(a));if(Bn.length=s,bi){for(let o=0;o<r.length;o++)bi.push(r[o]);return}for(bi=r,Us=0;Us<bi.length;Us++){const o=bi[Us];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}bi=null,Us=0}}let Ka=!1;function Hm(n,t){if(Ka){n();return}const e=t===void 0?void 0:new Set(Bn);n(),Ka=!0;try{md(void 0,t),gd(void 0,e,t)}finally{Ka=!1}}const Nr=n=>n.id==null?n.flags&2?-1:1/0:n.id;function _d(n){try{for(wn=0;wn<je.length;wn++){const t=je[wn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Kr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;wn<je.length;wn++){const t=je[wn];t&&(t.flags&=-2)}wn=-1,je.length=0,gd(),ea=null,(je.length||Bn.length)&&_d()}}let _n=null,vd=null;function na(n){const t=_n;return _n=n,vd=n&&n.type.__scopeId||null,t}function Vm(n,t=_n,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&ah(-1);const r=na(t),o=es.length;let a;try{a=n(...s)}finally{for(let l=es.length;l>o;l--)qd();na(r),i._d&&ah(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function xd(n,t){if(_n===null)return n;const e=Ia(_n),i=n.dirs||(n.dirs=[]);for(let s=0;s<t.length;s++){let[r,o,a,l=de]=t[s];r&&(Wt(r)&&(r={mounted:r,updated:r}),r.deep&&ci(o),i.push({dir:r,instance:e,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Bi(n,t,e,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Le({},l,{oldValue:void 0}));let c=l.dir[i];c&&(Yn(),Dn(c,e,8,[n.el,l,s,t]),Kn())}}function Gm(n,t){if(Ze){let e=Ze.provides;const i=Ze.parent&&Ze.parent.provides;i===e&&(e=Ze.provides=Object.create(i)),e[n]=t}}function Vo(n,t,e=!1){const i=Hg();if(i||zs){let s=zs?zs._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&Wt(t)?t.call(i&&i.proxy):t}}const Wm=Symbol.for("v-scx"),Xm=()=>Vo(Wm);function $a(n,t,e){return yd(n,t,e)}function yd(n,t,e=de){const{immediate:i,deep:s,flush:r,once:o}=e,a=Le({},e),l=t&&i||!t&&r!=="post";let c;if(zr){if(r==="sync"){const d=Xm();c=d.__watcherHandles||(d.__watcherHandles=[])}else if(!l){const d=()=>{};return d.stop=Wn,d.resume=Wn,d.pause=Wn,d}}const u=Ze;a.call=(d,_,g)=>Dn(d,u,_,g);let h=!1;r==="post"?a.scheduler=d=>{d.i=u,Ke(d,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(d,_)=>{_?d():ou(d)}),a.augmentJob=d=>{t&&(d.flags|=4),h&&(d.flags|=2,u&&(d.id=u.uid,d.i=u))};const f=Fm(n,t,a);return zr&&(c?c.push(f):l&&f()),f}function qm(n,t,e){const i=this.proxy,s=Ee(n)?n.includes(".")?Md(i,n):()=>i[n]:n.bind(i,i);let r;Wt(t)?r=t:(r=t.handler,e=t);const o=$r(this),a=yd(s,r.bind(i),e);return o(),a}function Md(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const Ym=Symbol("_vte"),Ra=n=>n.__isTeleport,ja=Symbol("_leaveCb");function Km(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==Un){t=e;break}}return t}function Sd(n){if(!au(n))return Ra(n.type)&&n.children?Km(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&Wt(e.default))return e.default()}}function Er(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;Er(Ra(e.type)&&Sd(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const i=e.isHydrating?e.pendingBranch:e.activeBranch;i&&Er(i,t.clone(i))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===Oe&&Vt(n.children)){const e=Dd(n.children,!1);e&&Er(e,t)}}function Yl(n){if(n.component)return Yl(n.component.subTree);if(n.type===Oe){const t=Vt(n.children)&&Dd(n.children,!1);return t?Yl(t):void 0}if(n.type!==Un)return n}function Ed(n,t){return Wt(n)?Le({name:n.name},t,{setup:n}):n}function bd(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Zu(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const ia=new WeakMap;function br(n,t,e,i,s=!1){if(Vt(n)){n.forEach((g,m)=>br(g,t&&(Vt(t)?t[m]:t),e,i,s));return}if(wr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&br(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?Ia(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=t&&t.r,u=a.refs===de?a.refs={}:a.refs,h=a.setupState,f=re(h),d=h===de?Hf:g=>Zu(u,g)?!1:ee(f,g),_=(g,m)=>!(m&&Zu(u,m));if(c!=null&&c!==l){if(Ju(t),Ee(c))u[c]=null,d(c)&&(h[c]=null);else if(We(c)){const g=t;_(c,g.k)&&(c.value=null),g.k&&(u[g.k]=null)}}if(Wt(l))Kr(l,a,12,[o,u]);else{const g=Ee(l),m=We(l);if(g||m){const p=()=>{if(n.f){const E=g?d(l)?h[l]:u[l]:_()||!n.k?l.value:u[n.k];if(s)Vt(E)&&Kc(E,r);else if(Vt(E))E.includes(r)||E.push(r);else if(g)u[l]=[r],d(l)&&(h[l]=u[l]);else{const v=[r];_(l,n.k)&&(l.value=v),n.k&&(u[n.k]=v)}}else g?(u[l]=o,d(l)&&(h[l]=o)):m&&(_(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const E=()=>{p(),ia.delete(n)};E.id=-1,ia.set(n,E),Ke(E,e)}else Ju(n),p()}}}function Ju(n){const t=ia.get(n);t&&(t.flags|=8,ia.delete(n))}ba().requestIdleCallback;ba().cancelIdleCallback;const wr=n=>!!n.type.__asyncLoader,au=n=>n.type.__isKeepAlive;function $m(n,t){wd(n,"a",t)}function jm(n,t){wd(n,"da",t)}function wd(n,t,e=Ze){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(Or(t,i,e),e){let s=e.parent;for(;s&&s.parent;)au(s.parent.vnode)&&Zm(i,t,e,s),s=s.parent}}function Zm(n,t,e,i){const s=Or(t,n,i,!0),r=Or("um",()=>Kc(i[t],s),e);r.flags=16}function Or(n,t,e=Ze,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{Yn();const a=$r(e),l=Dn(t,e,n,o);return a(),Kn(),l});return i?s.unshift(r):s.push(r),r}}const pi=n=>(t,e=Ze)=>{(!zr||n==="sp")&&Or(n,(...i)=>t(...i),e)},Jm=pi("bm"),Td=pi("m"),Qm=pi("bu"),tg=pi("u"),Ad=pi("bum"),Cd=pi("um"),eg=pi("sp"),ng=pi("rtg"),ig=pi("rtc");function sg(n,t=Ze){Or("ec",n,t)}const rg=Symbol.for("v-ndc");function nr(n,t,e,i){let s;const r=e,o=Vt(n);if(o||Ee(n)){const a=o&&Ci(n);let l=!1,c=!1;a&&(l=!vn(n),c=$n(n),n=Aa(n)),s=new Array(n.length);for(let u=0,h=n.length;u<h;u++)s[u]=t(l?c?Ii(yn(n[u])):yn(n[u]):n[u],u,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(he(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=t(n[u],u,l,r)}}else s=[];return s}const Kl=n=>n?jd(n)?Ia(n):Kl(n.parent):null,Tr=Le(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Kl(n.parent),$root:n=>Kl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Pd(n),$forceUpdate:n=>n.f||(n.f=()=>{ou(n.update)}),$nextTick:n=>n.n||(n.n=ru.bind(n.proxy)),$watch:n=>qm.bind(n)}),Za=(n,t)=>n!==de&&!n.__isScriptSetup&&ee(n,t),og={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const f=o[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(Za(i,t))return o[t]=1,i[t];if(s!==de&&ee(s,t))return o[t]=2,s[t];if(ee(r,t))return o[t]=3,r[t];if(e!==de&&ee(e,t))return o[t]=4,e[t];$l&&(o[t]=0)}}const c=Tr[t];let u,h;if(c)return t==="$attrs"&&Ge(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[t]))return u;if(e!==de&&ee(e,t))return o[t]=4,e[t];if(h=l.config.globalProperties,ee(h,t))return h[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return Za(s,t)?(s[t]=e,!0):i!==de&&ee(i,t)?(i[t]=e,!0):ee(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==de&&a[0]!=="$"&&ee(n,a)||Za(t,a)||ee(r,a)||ee(i,a)||ee(Tr,a)||ee(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:ee(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function Qu(n){return Vt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let $l=!0;function ag(n){const t=Pd(n),e=n.proxy,i=n.ctx;$l=!1,t.beforeCreate&&th(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:d,updated:_,activated:g,deactivated:m,beforeDestroy:p,beforeUnmount:E,destroyed:v,unmounted:M,render:L,renderTracked:P,renderTriggered:R,errorCaptured:D,serverPrefetch:J,expose:x,inheritAttrs:w,components:K,directives:Y,filters:Q}=t;if(c&&lg(c,i,null),o)for(const ot in o){const X=o[ot];Wt(X)&&(i[ot]=X.bind(e))}if(s){const ot=s.call(e,e);he(ot)&&(n.data=nu(ot))}if($l=!0,r)for(const ot in r){const X=r[ot],pt=Wt(X)?X.bind(e,e):Wt(X.get)?X.get.bind(e,e):Wn,xt=!Wt(X)&&Wt(X.set)?X.set.bind(e):Wn,vt=pn({get:pt,set:xt});Object.defineProperty(i,ot,{enumerable:!0,configurable:!0,get:()=>vt.value,set:Ut=>vt.value=Ut})}if(a)for(const ot in a)Rd(a[ot],i,e,ot);if(l){const ot=Wt(l)?l.call(e):l;Reflect.ownKeys(ot).forEach(X=>{Gm(X,ot[X])})}u&&th(u,n,"c");function N(ot,X){Vt(X)?X.forEach(pt=>ot(pt.bind(e))):X&&ot(X.bind(e))}if(N(Jm,h),N(Td,f),N(Qm,d),N(tg,_),N($m,g),N(jm,m),N(sg,D),N(ig,P),N(ng,R),N(Ad,E),N(Cd,M),N(eg,J),Vt(x))if(x.length){const ot=n.exposed||(n.exposed={});x.forEach(X=>{Object.defineProperty(ot,X,{get:()=>e[X],set:pt=>e[X]=pt,enumerable:!0})})}else n.exposed||(n.exposed={});L&&n.render===Wn&&(n.render=L),w!=null&&(n.inheritAttrs=w),K&&(n.components=K),Y&&(n.directives=Y),J&&bd(n)}function lg(n,t,e=Wn){Vt(n)&&(n=jl(n));for(const i in n){const s=n[i];let r;he(s)?"default"in s?r=Vo(s.from||i,s.default,!0):r=Vo(s.from||i):r=Vo(s),We(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function th(n,t,e){Dn(Vt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function Rd(n,t,e,i){let s=i.includes(".")?Md(e,i):()=>e[i];if(Ee(n)){const r=t[n];Wt(r)&&$a(s,r)}else if(Wt(n))$a(s,n.bind(e));else if(he(n))if(Vt(n))n.forEach(r=>Rd(r,t,e,i));else{const r=Wt(n.handler)?n.handler.bind(e):t[n.handler];Wt(r)&&$a(s,r,n)}}function Pd(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(c=>sa(l,c,o,!0)),sa(l,t,o)),he(t)&&r.set(t,l),l}function sa(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&sa(n,r,e,!0),s&&s.forEach(o=>sa(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=cg[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const cg={data:eh,props:nh,emits:nh,methods:gr,computed:gr,beforeCreate:Ye,created:Ye,beforeMount:Ye,mounted:Ye,beforeUpdate:Ye,updated:Ye,beforeDestroy:Ye,beforeUnmount:Ye,destroyed:Ye,unmounted:Ye,activated:Ye,deactivated:Ye,errorCaptured:Ye,serverPrefetch:Ye,components:gr,directives:gr,watch:hg,provide:eh,inject:ug};function eh(n,t){return t?n?function(){return Le(Wt(n)?n.call(this,this):n,Wt(t)?t.call(this,this):t)}:t:n}function ug(n,t){return gr(jl(n),jl(t))}function jl(n){if(Vt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function Ye(n,t){return n?[...new Set([].concat(n,t))]:t}function gr(n,t){return n?Le(Object.create(null),n,t):t}function nh(n,t){return n?Vt(n)&&Vt(t)?[...new Set([...n,...t])]:Le(Object.create(null),Qu(n),Qu(t??{})):t}function hg(n,t){if(!n)return t;if(!t)return n;const e=Le(Object.create(null),n);for(const i in t)e[i]=Ye(n[i],t[i]);return e}function Ld(){return{app:null,config:{isNativeTag:Hf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let fg=0;function dg(n,t){return function(i,s=null){Wt(i)||(i=Le({},i)),s!=null&&!he(s)&&(s=null);const r=Ld(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:fg++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Yg,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&Wt(u.install)?(o.add(u),u.install(c,...h)):Wt(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const d=c._ceVNode||In(i,s);return d.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(d,u,f),l=!0,c._container=u,u.__vue_app__=c,Ia(d.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Dn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=zs;zs=c;try{return u()}finally{zs=h}}};return c}}let zs=null;const pg=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${Pn(t)}Modifiers`]||n[`${us(t)}Modifiers`];function mg(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||de;let s=e;const r=t.startsWith("update:"),o=r&&pg(i,t.slice(7));o&&(o.trim&&(s=e.map(u=>Ee(u)?u.trim():u)),o.number&&(s=s.map(jc)));let a,l=i[a=Ga(t)]||i[a=Ga(Pn(t))];!l&&r&&(l=i[a=Ga(us(t))]),l&&Dn(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Dn(c,n,6,s)}}const gg=new WeakMap;function Id(n,t,e=!1){const i=e?gg:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!Wt(n)){const l=c=>{const u=Id(c,t,!0);u&&(a=!0,Le(o,u))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(he(n)&&i.set(n,null),null):(Vt(r)?r.forEach(l=>o[l]=null):Le(o,r),he(n)&&i.set(n,o),o)}function Pa(n,t){return!n||!Ma(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),ee(n,t[0].toLowerCase()+t.slice(1))||ee(n,us(t))||ee(n,t))}function ih(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:d,ctx:_,inheritAttrs:g}=n,m=na(n);let p,E;try{if(e.shapeFlag&4){const M=s||i,L=M;p=zn(c.call(L,M,u,h,d,f,_)),E=a}else{const M=t;p=zn(M.length>1?M(h,{attrs:a,slots:o,emit:l}):M(h,null)),E=t.props?a:_g(a)}}catch(M){es.length=0,Ca(M,n,1),p=In(Un)}let v=p;if(E&&g!==!1){const M=Object.keys(E),{shapeFlag:L}=v;M.length&&L&7&&(r&&M.some(Sa)&&(E=vg(E,r)),v=Gs(v,E,!1,!0))}if(e.dirs&&(v=Gs(v,null,!1,!0),v.dirs=v.dirs?v.dirs.concat(e.dirs):e.dirs),e.transition){const M=Ra(v.type)&&Sd(v)||v;Er(M,e.transition)}return p=v,na(m),p}function Dd(n,t=!0){let e;for(let i=0;i<n.length;i++){const s=n[i];if(uu(s)){if(s.type!==Un||s.children==="v-if"){if(e)return;e=s}}else return}return e}const _g=n=>{let t;for(const e in n)(e==="class"||e==="style"||Ma(e))&&((t||(t={}))[e]=n[e]);return t},vg=(n,t)=>{const e={};for(const i in n)(!Sa(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function xg(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?sh(i,o,c):!!o;if(l&8){const u=t.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(Ud(o,i,f)&&!Pa(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?sh(i,o,c):!0:!!o;return!1}function sh(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!ee(n,r)||Ud(t,n,r)&&!Pa(e,r))return!0}return!1}function Ud(n,t,e){const i=n[e],s=t[e];return e==="style"&&he(i)&&he(s)?!Ta(i,s):i!==s}function yg({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const Nd={},Od=()=>Object.create(Nd),Fd=n=>Object.getPrototypeOf(n)===Nd;function Mg(n,t,e,i=!1){const s={},r=Od();n.propsDefaults=Object.create(null),Bd(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:Cm(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function Sg(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=re(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(Pa(n.emitsOptions,f))continue;const d=t[f];if(l)if(ee(r,f))d!==r[f]&&(r[f]=d,c=!0);else{const _=Pn(f);s[_]=Zl(l,a,_,d,n,!1)}else d!==r[f]&&(r[f]=d,c=!0)}}}else{Bd(n,t,s,r)&&(c=!0);let u;for(const h in a)(!t||!ee(t,h)&&((u=us(h))===h||!ee(t,u)))&&(l?e&&(e[h]!==void 0||e[u]!==void 0)&&(s[h]=Zl(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!t||!ee(t,h))&&(delete r[h],c=!0)}c&&li(n.attrs,"set","")}function Bd(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(yr(l))continue;const c=t[l];let u;s&&ee(s,u=Pn(l))?!r||!r.includes(u)?e[u]=c:(a||(a={}))[u]=c:Pa(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=re(e),c=a||de;for(let u=0;u<r.length;u++){const h=r[u];e[h]=Zl(s,l,h,c[h],n,!ee(c,h))}}return o}function Zl(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=ee(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Wt(l)){const{propsDefaults:c}=s;if(e in c)i=c[e];else{const u=$r(s);i=c[e]=l.call(null,t),u()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===us(e))&&(i=!0))}return i}const Eg=new WeakMap;function zd(n,t,e=!1){const i=e?Eg:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!Wt(n)){const u=h=>{l=!0;const[f,d]=zd(h,t,!0);Le(o,f),d&&a.push(...d)};!e&&t.mixins.length&&t.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return he(n)&&i.set(n,Zi),Zi;if(Vt(r))for(let u=0;u<r.length;u++){const h=Pn(r[u]);rh(h)&&(o[h]=de)}else if(r)for(const u in r){const h=Pn(u);if(rh(h)){const f=r[u],d=o[h]=Vt(f)||Wt(f)?{type:f}:Le({},f),_=d.type;let g=!1,m=!0;if(Vt(_))for(let p=0;p<_.length;++p){const E=_[p],v=Wt(E)&&E.name;if(v==="Boolean"){g=!0;break}else v==="String"&&(m=!1)}else g=Wt(_)&&_.name==="Boolean";d[0]=g,d[1]=m,(g||ee(d,"default"))&&a.push(h)}}const c=[o,a];return he(n)&&i.set(n,c),c}function rh(n){return n[0]!=="$"&&!yr(n)}const lu=n=>n==="_"||n==="_ctx"||n==="$stable",cu=n=>Vt(n)?n.map(zn):[zn(n)],bg=(n,t,e)=>{if(t._n)return t;const i=Vm((...s)=>cu(t(...s)),e);return i._c=!1,i},kd=(n,t,e)=>{const i=n._ctx;for(const s in n){if(lu(s))continue;const r=n[s];if(Wt(r))t[s]=bg(s,r,i);else if(r!=null){const o=cu(r);t[s]=()=>o}}},Hd=(n,t)=>{const e=cu(t);n.slots.default=()=>e},Vd=(n,t,e)=>{for(const i in t)(e||!lu(i))&&(n[i]=t[i])},wg=(n,t,e)=>{const i=n.slots=Od();if(n.vnode.shapeFlag&32){const s=t._;s?(Vd(i,t,e),e&&qf(i,"_",s,!0)):kd(t,i)}else t&&Hd(n,t)},Tg=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=de;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:Vd(s,t,e):(r=!t.$stable,kd(t,s)),o=t}else t&&(Hd(n,t),o={default:1});if(r)for(const a in s)!lu(a)&&o[a]==null&&delete s[a]},Ke=Ig;function Ag(n){return Cg(n)}function Cg(n,t){const e=ba();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:d=Wn,insertStaticContent:_}=n,g=(C,A,S,k=null,F=null,O=null,q=void 0,nt=null,j=!!A.dynamicChildren)=>{if(C===A)return;C&&!ir(C,A)&&(k=mt(C),Ut(C,F,O,!0),C=null),A.patchFlag===-2&&(j=!1,A.dynamicChildren=null),A.dynamicChildren&&C&&C.dynamicChildren&&C.dynamicChildren.hasOnce&&(A.dynamicChildren===Zi&&(A.dynamicChildren=[]),A.dynamicChildren.hasOnce=!0);const{type:b,ref:y,shapeFlag:I}=A;switch(b){case La:m(C,A,S,k);break;case Un:p(C,A,S,k);break;case Go:C==null&&E(A,S,k,q);break;case Oe:K(C,A,S,k,F,O,q,nt,j);break;default:I&1?L(C,A,S,k,F,O,q,nt,j):I&6?Y(C,A,S,k,F,O,q,nt,j):(I&64||I&128)&&b.process(C,A,S,k,F,O,q,nt,j,Lt)}y!=null&&F?br(y,C&&C.ref,O,A||C,!A):y==null&&C&&C.ref!=null&&br(C.ref,null,O,C,!0)},m=(C,A,S,k)=>{if(C==null)i(A.el=a(A.children),S,k);else{const F=A.el=C.el;A.children!==C.children&&c(F,A.children)}},p=(C,A,S,k)=>{C==null?i(A.el=l(A.children||""),S,k):A.el=C.el},E=(C,A,S,k)=>{[C.el,C.anchor]=_(C.children,A,S,k,C.el,C.anchor)},v=({el:C,anchor:A},S,k)=>{let F;for(;C&&C!==A;)F=f(C),i(C,S,k),C=F;i(A,S,k)},M=({el:C,anchor:A})=>{let S;for(;C&&C!==A;)S=f(C),s(C),C=S;s(A)},L=(C,A,S,k,F,O,q,nt,j)=>{if(A.type==="svg"?q="svg":A.type==="math"&&(q="mathml"),C==null)P(A,S,k,F,O,q,nt,j);else{const b=C.el&&C.el._isVueCE?C.el:null;try{b&&b._beginPatch(),J(C,A,F,O,q,nt,j)}finally{b&&b._endPatch()}}},P=(C,A,S,k,F,O,q,nt)=>{let j,b;const{props:y,shapeFlag:I,transition:H,dirs:$}=C;if(j=C.el=o(C.type,O,y&&y.is,y),I&8?u(j,C.children):I&16&&D(C.children,j,null,k,F,Ja(C,O),q,nt),$&&Bi(C,null,k,"created"),R(j,C,C.scopeId,q,k),y){for(const ft in y)ft!=="value"&&!yr(ft)&&r(j,ft,null,y[ft],O,k);"value"in y&&r(j,"value",null,y.value,O),(b=y.onVnodeBeforeMount)&&On(b,k,C)}$&&Bi(C,null,k,"beforeMount");const Z=Rg(F,H);Z?H.beforeEnter(j):H&&!H.persisted&&(j[Lg]=!0),i(j,A,S),((b=y&&y.onVnodeMounted)||Z||$)&&Ke(()=>{try{b&&On(b,k,C),Z&&H.enter(j),$&&Bi(C,null,k,"mounted")}finally{}},F)},R=(C,A,S,k,F)=>{if(S&&d(C,S),k)for(let O=0;O<k.length;O++)d(C,k[O]);if(F){let O=F.subTree;if(A===O||Xd(O.type)&&(O.ssContent===A||O.ssFallback===A)){const q=F.vnode;R(C,q,q.scopeId,q.slotScopeIds,F.parent)}}},D=(C,A,S,k,F,O,q,nt,j=0)=>{for(let b=j;b<C.length;b++){const y=C[b]=nt?ai(C[b]):zn(C[b]);g(null,y,A,S,k,F,O,q,nt)}},J=(C,A,S,k,F,O,q)=>{const nt=A.el=C.el;let{patchFlag:j,dynamicChildren:b,dirs:y}=A;j|=C.patchFlag&16;const I=C.props||de,H=A.props||de;let $;if(S&&zi(S,!1),($=H.onVnodeBeforeUpdate)&&On($,S,A,C),y&&Bi(A,C,S,"beforeUpdate"),S&&zi(S,!0),b&&(!C.dynamicChildren||C.dynamicChildren.length!==b.length)&&(j=0,q=!1,b=null),(I.innerHTML&&H.innerHTML==null||I.textContent&&H.textContent==null)&&u(nt,""),b?x(C.dynamicChildren,b,nt,S,k,Ja(A,F),O):q||X(C,A,nt,null,S,k,Ja(A,F),O,!1),j>0){if(j&16)w(nt,I,H,S,F);else if(j&2&&I.class!==H.class&&r(nt,"class",null,H.class,F),j&4&&r(nt,"style",I.style,H.style,F),j&8){const Z=A.dynamicProps;for(let ft=0;ft<Z.length;ft++){const G=Z[ft],z=I[G],St=H[G];(St!==z||G==="value")&&r(nt,G,z,St,F,S)}}j&1&&C.children!==A.children&&u(nt,A.children)}else!q&&b==null&&w(nt,I,H,S,F);(($=H.onVnodeUpdated)||y)&&Ke(()=>{$&&On($,S,A,C),y&&Bi(A,C,S,"updated")},k)},x=(C,A,S,k,F,O,q)=>{for(let nt=0;nt<A.length;nt++){const j=C[nt],b=A[nt],y=j.el||Ar(j),I=y&&(j.type===Oe||!ir(j,b)||j.shapeFlag&198)?h(y):S;g(j,b,I,null,k,F,O,q,!0)}},w=(C,A,S,k,F)=>{if(A!==S){if(A!==de)for(const O in A)!yr(O)&&!(O in S)&&r(C,O,A[O],null,F,k);for(const O in S){if(yr(O))continue;const q=S[O],nt=A[O];q!==nt&&O!=="value"&&r(C,O,nt,q,F,k)}"value"in S&&r(C,"value",A.value,S.value,F)}},K=(C,A,S,k,F,O,q,nt,j)=>{const b=A.el=C?C.el:a(""),y=A.anchor=C?C.anchor:a("");let{patchFlag:I,dynamicChildren:H,slotScopeIds:$}=A;$&&(nt=nt?nt.concat($):$),C==null?(i(b,S,k),i(y,S,k),D(A.children||[],S,y,F,O,q,nt,j)):I>0&&I&64&&H&&C.dynamicChildren&&C.dynamicChildren.length===H.length?(x(C.dynamicChildren,H,S,F,O,q,nt),(A.key!=null||F&&A===F.subTree)&&Gd(C,A,!0)):X(C,A,S,y,F,O,q,nt,j)},Y=(C,A,S,k,F,O,q,nt,j)=>{A.slotScopeIds=nt,C==null?A.shapeFlag&512?F.ctx.activate(A,S,k,q,j):Q(A,S,k,F,O,q,j):it(C,A,j)},Q=(C,A,S,k,F,O,q)=>{const nt=C.component=kg(C,k,F);if(au(C)&&(nt.ctx.renderer=Lt),Vg(nt,!1,q),nt.asyncDep){if(F&&F.registerDep(nt,N,q,O),!C.el){const j=nt.subTree=In(Un);p(null,j,A,S),C.placeholder=j.el}}else N(nt,C,A,S,F,O,q)},it=(C,A,S)=>{const k=A.component=C.component;if(xg(C,A,S))if(k.asyncDep&&!k.asyncResolved){A.el=C.el,A.placeholder=C.placeholder,ot(k,A,S);return}else k.next=A,k.update();else A.el=C.el,A.placeholder=C.placeholder,k.vnode=A},N=(C,A,S,k,F,O,q)=>{const nt=()=>{if(C.isMounted){let{next:I,bu:H,u:$,parent:Z,vnode:ft}=C;{const at=Wd(C);if(at){I&&(I.el=ft.el,ot(C,I,q)),at.asyncDep.then(()=>{const Ct=()=>{C.job.flags&8||(F&&F.pendingBranch?Ke(Ct,F):b())};Ct.flags=48,Ke(Ct,F)});return}}let G=I,z;zi(C,!1),I?(I.el=ft.el,ot(C,I,q)):I=ft,H&&Ho(H),(z=I.props&&I.props.onVnodeBeforeUpdate)&&On(z,Z,I,ft),zi(C,!0);const St=ih(C),lt=C.subTree;C.subTree=St,g(lt,St,h(lt.el||Ar(lt)),mt(lt),C,F,O),I.el=St.el,G===null&&yg(C,St.el),$&&Ke($,F),(z=I.props&&I.props.onVnodeUpdated)&&Ke(()=>On(z,Z,I,ft),F)}else{let I;const{el:H,props:$}=A,{bm:Z,m:ft,parent:G,root:z,type:St}=C,lt=wr(A);zi(C,!1),Z&&Ho(Z),!lt&&(I=$&&$.onVnodeBeforeMount)&&On(I,G,A),zi(C,!0);{z.ce&&z.ce._hasShadowRoot()&&z.ce._injectChildStyle(St,C.parent?C.parent.type:void 0);const at=C.subTree=ih(C);g(null,at,S,k,C,F,O),A.el=at.el}if(ft&&Ke(ft,F),!lt&&(I=$&&$.onVnodeMounted)){const at=A;Ke(()=>On(I,G,at),F)}(A.shapeFlag&256||G&&wr(G.vnode)&&G.vnode.shapeFlag&256)&&C.a&&Ke(C.a,F),C.isMounted=!0,A=S=k=null}};C.scope.on();const j=C.effect=new jf(nt);C.scope.off();const b=C.update=j.run.bind(j),y=C.job=j.runIfDirty.bind(j);y.i=C,y.id=C.uid,j.scheduler=()=>ou(y),zi(C,!0),b()},ot=(C,A,S)=>{A.component=C;const k=C.vnode.props;C.vnode=A,C.next=null,Sg(C,A.props,k,S),Tg(C,A.children,S),Yn(),md(C),Kn()},X=(C,A,S,k,F,O,q,nt,j=!1)=>{const b=C&&C.children,y=C?C.shapeFlag:0,I=A.children,{patchFlag:H,shapeFlag:$}=A;if(H>0){if(H&128){xt(b,I,S,k,F,O,q,nt,j);return}else if(H&256){pt(b,I,S,k,F,O,q,nt,j);return}}$&8?(y&16&&yt(b,F,O),I!==b&&u(S,I)):y&16?$&16?xt(b,I,S,k,F,O,q,nt,j):yt(b,F,O,!0):(y&8&&u(S,""),$&16&&D(I,S,k,F,O,q,nt,j))},pt=(C,A,S,k,F,O,q,nt,j)=>{C=C||Zi,A=A||Zi;const b=C.length,y=A.length,I=Math.min(b,y);let H;for(H=0;H<I;H++){const $=A[H]=j?ai(A[H]):zn(A[H]);g(C[H],$,S,null,F,O,q,nt,j)}b>y?yt(C,F,O,!0,!1,I):D(A,S,k,F,O,q,nt,j,I)},xt=(C,A,S,k,F,O,q,nt,j)=>{let b=0;const y=A.length;let I=C.length-1,H=y-1;for(;b<=I&&b<=H;){const $=C[b],Z=A[b]=j?ai(A[b]):zn(A[b]);if(ir($,Z))g($,Z,S,null,F,O,q,nt,j);else break;b++}for(;b<=I&&b<=H;){const $=C[I],Z=A[H]=j?ai(A[H]):zn(A[H]);if(ir($,Z))g($,Z,S,null,F,O,q,nt,j);else break;I--,H--}if(b>I){if(b<=H){const $=H+1,Z=$<y?A[$].el:k;for(;b<=H;)g(null,A[b]=j?ai(A[b]):zn(A[b]),S,Z,F,O,q,nt,j),b++}}else if(b>H)for(;b<=I;)Ut(C[b],F,O,!0),b++;else{const $=b,Z=b,ft=new Map;for(b=Z;b<=H;b++){const gt=A[b]=j?ai(A[b]):zn(A[b]);gt.key!=null&&ft.set(gt.key,b)}let G,z=0;const St=H-Z+1;let lt=!1,at=0;const Ct=new Array(St);for(b=0;b<St;b++)Ct[b]=0;for(b=$;b<=I;b++){const gt=C[b];if(z>=St){Ut(gt,F,O,!0);continue}let zt;if(gt.key!=null)zt=ft.get(gt.key);else for(G=Z;G<=H;G++)if(Ct[G-Z]===0&&ir(gt,A[G])){zt=G;break}zt===void 0?Ut(gt,F,O,!0):(Ct[zt-Z]=b+1,zt>=at?at=zt:lt=!0,g(gt,A[zt],S,null,F,O,q,nt,j),z++)}const Ot=lt?Pg(Ct):Zi;for(G=Ot.length-1,b=St-1;b>=0;b--){const gt=Z+b,zt=A[gt],Ft=A[gt+1],ae=gt+1<y?Ft.el||Ar(Ft):k;Ct[b]===0?g(null,zt,S,ae,F,O,q,nt,j):lt&&(G<0||b!==Ot[G]?vt(zt,S,ae,2):G--)}}},vt=(C,A,S,k,F=null)=>{const{el:O,type:q,transition:nt,children:j,shapeFlag:b}=C;if(b&6){vt(C.component.subTree,A,S,k);return}if(b&128){C.suspense.move(A,S,k);return}if(b&64){q.move(C,A,S,Lt);return}if(q===Oe){i(O,A,S);for(let I=0;I<j.length;I++)vt(j[I],A,S,k);i(C.anchor,A,S);return}if(q===Go){v(C,A,S);return}if(k!==2&&b&1&&nt)if(k===0)nt.persisted&&!O[ja]?i(O,A,S):(nt.beforeEnter(O),i(O,A,S),Ke(()=>nt.enter(O),F));else{const{leave:I,delayLeave:H,afterLeave:$}=nt,Z=()=>{C.ctx.isUnmounted?s(O):i(O,A,S)},ft=()=>{const G=O._isLeaving||!!O[ja];O._isLeaving&&O[ja](!0),nt.persisted&&!G?Z():I(O,()=>{Z(),$&&$()})};H?H(O,Z,ft):ft()}else i(O,A,S)},Ut=(C,A,S,k=!1,F=!1)=>{const{type:O,props:q,ref:nt,children:j,dynamicChildren:b,shapeFlag:y,patchFlag:I,dirs:H,cacheIndex:$,memo:Z}=C;if((I===-2||b&&b.hasOnce)&&(F=!1),nt!=null&&(Yn(),br(nt,null,S,C,!0),Kn()),$!=null&&(!C.ctx||C.ctx===A)&&(A.renderCache[$]=void 0),y&256&&A.ctx.deactivate(C))return;const ft=y&1&&H,G=!wr(C);let z;if(G&&(z=q&&q.onVnodeBeforeUnmount)&&On(z,A,C),y&6)ht(C.component,S,k);else{if(y&128){C.suspense.unmount(S,k);return}ft&&Bi(C,null,A,"beforeUnmount"),y&64?C.type.remove(C,A,S,Lt,k):b&&!b.hasOnce&&(O!==Oe||I>0&&I&64)?yt(b,A,S,!1,!0):(O===Oe&&I&384||!F&&y&16)&&yt(j,A,S),k&&Xt(C)}const St=Z!=null&&$==null;(G&&(z=q&&q.onVnodeUnmounted)||ft||St)&&Ke(()=>{z&&On(z,A,C),ft&&Bi(C,null,A,"unmounted"),St&&(C.el=null)},S)},Xt=C=>{const{type:A,el:S,anchor:k,transition:F}=C,O=A===Oe;if(O&&!F){st(S,k);return}if(A===Go){M(C),F&&!F.persisted&&F.afterLeave&&F.afterLeave();return}const q=O?Yl(C):C,nt=()=>{O?h(S)&&st(S,k):s(S),F&&!F.persisted&&F.afterLeave&&F.afterLeave()};if(q&&q.shapeFlag&1&&F&&!F.persisted){const{leave:j,delayLeave:b}=F,y=q.el,I=()=>j(y,nt);b?b(y,nt,I):I()}else nt()},st=(C,A)=>{let S;for(;C!==A;)S=f(C),s(C),C=S;s(A)},ht=(C,A,S)=>{const{bum:k,scope:F,job:O,subTree:q,um:nt,m:j,a:b}=C;oh(j),oh(b),k&&Ho(k),F.stop(),O?(O.flags|=8,Ut(q,C,A,S)):q&&(q.transition=C.vnode.transition,Ut(q,C,A,S)),nt&&Ke(nt,A);const y=()=>{C.isUnmounted=!0};y.flags=16,Ke(y,A)},yt=(C,A,S,k=!1,F=!1,O=0)=>{for(let q=O;q<C.length;q++)Ut(C[q],A,S,k,F)},mt=C=>{if(C.shapeFlag&6)return mt(C.component.subTree);if(C.shapeFlag&128)return C.suspense.next();const A=f(C.anchor||C.el),S=A&&A[Ym];return S?f(S):A},Nt=(C,A,S)=>{const k=C&&A._vnode?void 0:C&&C.component?C.component.uid:zg();Hm(()=>{C==null?A._vnode&&Ut(A._vnode,null,null,!0):g(A._vnode||null,C,A,null,null,null,S),A._vnode=C},k)},Lt={p:g,um:Ut,m:vt,r:Xt,mt:Q,mc:D,pc:X,pbc:x,n:mt,o:n};return{render:Nt,hydrate:void 0,createApp:dg(Nt)}}function Ja({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function zi({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function Rg(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function Gd(n,t,e=!1){const i=n.children,s=t.children;if(Vt(i)&&Vt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=ai(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&Gd(o,a)),a.type===La&&(a.patchFlag===-1&&(a=s[r]=ai(a)),a.el=o.el),a.type===Un&&!a.el&&(a.el=o.el)}}function Pg(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=e[e.length-1],n[s]<c){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<c?r=a+1:o=a;c<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function Wd(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Wd(t)}function oh(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Ar(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return Ar(t.subTree);const e=n.suspense;return e&&e.activeBranch?Ar(e.activeBranch):null}const Xd=n=>n.__isSuspense,Lg=Symbol("_deferredEnter");function Ig(n,t){t&&t.pendingBranch?Vt(n)?t.effects.push(...n):t.effects.push(n):km(n)}const Oe=Symbol.for("v-fgt"),La=Symbol.for("v-txt"),Un=Symbol.for("v-cmt"),Go=Symbol.for("v-stc"),es=[];let hn=null;function $t(n=!1){es.push(hn=n?null:[])}function qd(){es.pop(),hn=es[es.length-1]||null}let Fr=1;function ah(n,t=!1){Fr+=n,n<0&&hn&&t&&(hn.hasOnce=!0)}function Yd(n){return n.dynamicChildren=Fr>0?hn||Zi:null,qd(),Fr>0&&hn&&hn.push(n),n}function jt(n,t,e,i,s,r){return Yd(ut(n,t,e,i,s,r,!0))}function Dg(n,t,e,i,s){return Yd(In(n,t,e,i,s,!0))}function uu(n){return n?n.__v_isVNode===!0:!1}function ir(n,t){return n.type===t.type&&n.key===t.key}const Kd=({key:n})=>n??null,Wo=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?Ee(n)||We(n)||Wt(n)?{i:_n,r:n,k:t,f:!!e}:n:null);function ut(n,t=null,e=null,i=0,s=null,r=n===Oe?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&Kd(t),ref:t&&Wo(t),scopeId:vd,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:_n};return a?(ra(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=Ee(e)?8:16),Fr>0&&!o&&hn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&hn.push(l),l}const In=Ug;function Ug(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===rg)&&(n=Un),uu(n)){const a=Gs(n,t,!0);return e&&ra(a,e),Fr>0&&!r&&hn&&(a.shapeFlag&6?hn[hn.indexOf(n)]=a:hn.push(a)),a.patchFlag=-2,a}if(qg(n)&&(n=n.__vccOpts),t){t=Ng(t);let{class:a,style:l}=t;a&&!Ee(a)&&(t.class=wa(a)),he(l)&&(su(l)&&!Vt(l)&&(l=Le({},l)),t.style=oi(l))}const o=Ee(n)?1:Xd(n)?128:Ra(n)?64:he(n)?4:Wt(n)?2:0;return ut(n,t,e,i,s,o,r,!0)}function Ng(n){return n?su(n)?Le({},n):Fd(n)?Le({},n[Jd]||n):n:null}function Gs(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=t?Fg(s||{},t):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Kd(c),ref:t&&t.ref?e&&r?Vt(r)?r.concat(Wo(t)):[r,Wo(t)]:Wo(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==Oe?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Gs(n.ssContent),ssFallback:n.ssFallback&&Gs(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&Er(u,l.clone(u)),u}function Ei(n=" ",t=0){return In(La,null,n,t)}function Og(n,t){const e=In(Go,null,n);return e.staticCount=t,e}function Ue(n="",t=!1){return t?($t(),Dg(Un,null,n)):In(Un,null,n)}function zn(n){return n==null||typeof n=="boolean"?In(Un):Vt(n)?In(Oe,null,n.slice()):uu(n)?ai(n):In(La,null,String(n))}function ai(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Gs(n)}function ra(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(Vt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),ra(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!Fd(t)?t._ctx=_n:s===3&&_n&&(_n.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(Wt(t)){if(i&65){ra(n,{default:t});return}t={default:t,_ctx:_n},e=32}else t=String(t),i&64?(e=16,t=[Ei(t)]):e=8;n.children=t,n.shapeFlag|=e}function Fg(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=wa([t.class,i.class]));else if(s==="style")t.style=oi([t.style,i.style]);else if(Ma(s)){const r=t[s],o=i[s];o&&r!==o&&!(Vt(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!Sa(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function On(n,t,e,i=null){Dn(n,t,7,[e,i])}const Bg=Ld();let $d=0;function zg(){return $d}function kg(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||Bg,r={uid:$d++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new um(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:zd(i,s),emitsOptions:Id(i,s),emit:null,emitted:null,propsDefaults:de,inheritAttrs:i.inheritAttrs,ctx:de,data:de,props:de,attrs:de,slots:de,refs:de,setupState:de,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=mg.bind(null,r),n.ce&&n.ce(r),r}let Ze=null;const Hg=()=>Ze||_n;let oa,Br;{const n=ba(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};oa=t("__VUE_INSTANCE_SETTERS__",e=>Ze=e),Br=t("__VUE_SSR_SETTERS__",e=>zr=e)}const $r=n=>{const t=Ze;return oa(n),n.scope.on(),()=>{n.scope.off(),oa(t)}},lh=()=>{Ze&&Ze.scope.off(),oa(null)};function jd(n){return n.vnode.shapeFlag&4}let zr=!1;function Vg(n,t=!1,e=!1){t&&Br(t);const{props:i,children:s}=n.vnode,r=jd(n);Mg(n,i,r,t),wg(n,s,e||t);const o=r?Gg(n,t):void 0;return t&&Br(!1),o}function Gg(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,og);const{setup:i}=e;if(i){Yn();const s=n.setupContext=i.length>1?Xg(n):null,r=$r(n),o=Kr(i,n,0,[n.props,s]),a=Vf(o);if(Kn(),r(),(a||n.sp)&&!wr(n)&&bd(n),a){if(o.then(lh,lh),t)return o.then(l=>{Br(!0);try{ch(n,l,t)}finally{Br(!1)}}).catch(l=>{Ca(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else ch(n,o)}else Zd(n)}function ch(n,t,e){Wt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:he(t)&&(n.setupState=fd(t)),Zd(n)}function Zd(n,t,e){const i=n.type;n.render||(n.render=i.render||Wn);{const s=$r(n);Yn();try{ag(n)}finally{Kn(),s()}}}const Jd=Symbol(),Wg={get(n,t){return Ge(n,"get",""),t===Jd?n:n[t]}};function Xg(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,Wg),slots:n.slots,emit:n.emit,expose:t}}function Ia(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(fd(Rm(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in Tr)return Tr[e](n)},has(t,e){return e in t||e in Tr}})):n.proxy}function qg(n){return Wt(n)&&"__vccOpts"in n}const pn=(n,t)=>Nm(n,t,zr),Yg="3.5.45";/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Jl;const uh=typeof window<"u"&&window.trustedTypes;if(uh)try{Jl=uh.createPolicy("vue",{createHTML:n=>n})}catch{}const Qd=Jl?n=>Jl.createHTML(n):n=>n,Kg="http://www.w3.org/2000/svg",$g="http://www.w3.org/1998/Math/MathML",ri=typeof document<"u"?document:null,hh=ri&&ri.createElement("template"),jg={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?ri.createElementNS(Kg,n):t==="mathml"?ri.createElementNS($g,n):e?ri.createElement(n,{is:e}):ri.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>ri.createTextNode(n),createComment:n=>ri.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>ri.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{hh.innerHTML=Qd(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=hh.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Zg=Symbol("_vtc");function Jg(n,t,e){const i=n[Zg];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const aa=Symbol("_vod"),tp=Symbol("_vsh"),Qg={name:"show",beforeMount(n,{value:t},{transition:e}){n[aa]=n.style.display==="none"?"":n.style.display,e&&t?e.beforeEnter(n):sr(n,t)},mounted(n,{value:t},{transition:e}){e&&t&&e.enter(n)},updated(n,{value:t,oldValue:e},{transition:i}){!t!=!e&&(i?t?(i.beforeEnter(n),sr(n,!0),i.enter(n)):i.leave(n,()=>{sr(n,!1)}):sr(n,t))},beforeUnmount(n,{value:t}){sr(n,t)}};function sr(n,t){n.style.display=t?n[aa]:"none",n[tp]=!t}const t0=Symbol(""),e0=/(?:^|;)\s*display\s*:/;function n0(n,t,e){const i=n.style,s=Ee(e);let r=!1;if(e&&!s){if(t)if(Ee(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&_r(i,a,"")}else for(const o in t)e[o]==null&&_r(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?s0(n,o,!Ee(t)&&t?t[o]:void 0,a)||_r(i,o,a):_r(i,o,"")}}else if(s){if(t!==e){const o=i[t0];o&&(e+=";"+o),i.cssText=e,r=e0.test(e)}}else t&&n.removeAttribute("style");aa in n&&((!s||t!==e)&&(n[aa]=r?i.display:""),n[tp]&&(i.display="none"))}const io=/\s*!important$/;function _r(n,t,e){if(Vt(e))e.forEach(i=>_r(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))io.test(e)?n.setProperty(t,e.replace(io,""),"important"):n.setProperty(t,e);else{const i=i0(n,t);io.test(e)?n.setProperty(us(i),e.replace(io,""),"important"):n[i]=e}}const fh=["Webkit","Moz","ms"],Qa={};function i0(n,t){const e=Qa[t];if(e)return e;let i=Pn(t);if(i!=="filter"&&i in n)return Qa[t]=i;i=Xf(i);for(let s=0;s<fh.length;s++){const r=fh[s]+i;if(r in n)return Qa[t]=r}return t}function s0(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ee(i)&&e===i}const dh="http://www.w3.org/1999/xlink";function ph(n,t,e,i,s,r=am(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(dh,t.slice(6,t.length)):n.setAttributeNS(dh,t,e):e==null||r&&!Yf(e)?n.removeAttribute(t):n.setAttribute(t,r?"":qn(e)?String(e):e)}function mh(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?Qd(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=Yf(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function Ns(n,t,e,i){n.addEventListener(t,e,i)}function r0(n,t,e,i){n.removeEventListener(t,e,i)}const gh=Symbol("_vei");function o0(n,t,e,i,s=null){const r=n[gh]||(n[gh]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=c0(t);if(i){const c=r[t]=f0(i,s);Ns(n,a,c,l)}else o&&(r0(n,a,o,l),r[t]=void 0)}}const a0=/(Once|Passive|Capture)$/,l0=/^on:?(?:Once|Passive|Capture)$/;function c0(n){let t,e;for(;(e=n.match(a0))&&!l0.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):us(n.slice(2)),t]}let tl=0;const u0=Promise.resolve(),h0=()=>tl||(u0.then(()=>tl=0),tl=Date.now());function f0(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(Vt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Dn(c,t,5,a)}}else Dn(s,t,5,[i])};return e.value=n,e.attached=h0(),e}const _h=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,d0=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?Jg(n,i,o):t==="style"?n0(n,e,i):Ma(t)?Sa(t)||o0(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):p0(n,t,i,o))?(mh(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ph(n,t,i,o,r,t!=="value")):n._isVueCE&&(m0(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ee(i)))?mh(n,Pn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),ph(n,t,i,o))};function p0(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&_h(t)&&Wt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return _h(t)&&Ee(e)?!1:t in n}function m0(n,t){const e=n._def.props;if(!e)return!1;const i=Pn(t);return Array.isArray(e)?e.some(s=>Pn(s)===i):Object.keys(e).some(s=>Pn(s)===i)}const vh=n=>{const t=n.props["onUpdate:modelValue"]||!1;return Vt(t)?e=>Ho(t,e):t};function g0(n){n.target.composing=!0}function xh(n){const t=n.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const so=Symbol("_assign"),ro=Symbol("_initialValue");function el(n,t,e){return t&&(n=n.trim()),e&&(n=jc(n)),n}const _0={created(n,{modifiers:{lazy:t,trim:e,number:i}},s){n.parentNode&&(n.type==="text"?n[ro]=n.defaultValue.replace(/[\r\n]/g,""):n.type==="textarea"&&(n[ro]=n.defaultValue.replace(/\r\n?/g,`
`))),n[so]=vh(s);const r=i||s.props&&s.props.type==="number";Ns(n,t?"change":"input",o=>{o.target.composing||n[so](el(n.value,e,r))}),(e||r)&&Ns(n,"change",()=>{n.value=el(n.value,e,r)}),t||(Ns(n,"compositionstart",g0),Ns(n,"compositionend",xh),Ns(n,"change",xh))},mounted(n,{value:t,modifiers:{trim:e,number:i}}){const s=t??"",r=n[ro];delete n[ro],r!==void 0&&(n.type==="text"||n.type==="textarea")&&n.value!==r?n[so](el(n.value,e,i)):n.value=s},beforeUpdate(n,{value:t,oldValue:e,modifiers:{lazy:i,trim:s,number:r}},o){if(n[so]=vh(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?jc(n.value):n.value,l=t??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&t===e||s&&n.value.trim()===l)||(n.value=l)}},v0=["ctrl","shift","alt","meta"],x0={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,t)=>v0.some(e=>n[`${e}Key`]&&!t.includes(e))},yh=(n,t)=>{if(!n)return n;const e=n._withMods||(n._withMods={}),i=t.join(".");return e[i]||(e[i]=((s,...r)=>{for(let o=0;o<t.length;o++){const a=x0[t[o]];if(a&&a(s,t))return}return n(s,...r)}))},y0=Le({patchProp:d0},jg);let Mh;function M0(){return Mh||(Mh=Ag(y0))}const S0=((...n)=>{const t=M0().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=b0(i);if(!s)return;const r=t._component;!Wt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,E0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function E0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function b0(n){return Ee(n)?document.querySelector(n):n}const w0="modulepreload",T0=function(n,t){return new URL(n,t).href},Sh={},A0=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(e.map(u=>{if(u=T0(u,i),u in Sh)return;Sh[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!i)for(let g=a.length-1;g>=0;g--){const m=a[g];if(m.href===u&&(!h||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const _=document.createElement("link");if(_.rel=h?"stylesheet":w0,h||(_.as="script"),_.crossOrigin="",_.href=u,c&&_.setAttribute("nonce",c),document.head.appendChild(_),h)return new Promise((g,m)=>{_.addEventListener("load",g),_.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},C0={class:"turn-access",role:"status","aria-live":"polite"},R0=Ed({__name:"TurnAccess",setup(n,{expose:t}){const e=Ve(),i=Ve(!1);let s,r,o,a;function l(){return window.turnstile?Promise.resolve():s||(s=new Promise((f,d)=>{const _=document.createElement("script");_.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",_.async=!0,_.defer=!0,_.onload=()=>f(),_.onerror=()=>{_.remove(),s=void 0,d(new Error("Connection verification could not load. Please try again."))},document.head.appendChild(_)}),s)}function c(){clearTimeout(a),r&&window.turnstile&&window.turnstile.remove(r),r=void 0,i.value=!1}function u(){o==null||o(new Error("Connection verification cancelled.")),o=void 0,c()}async function h(){u(),i.value=!0;const f=new Promise((d,_)=>{o=_});try{if(await Promise.race([f,l(),new Promise((_,g)=>{a=setTimeout(()=>g(new Error("Connection verification timed out. Please try again.")),15e3)})]),clearTimeout(a),await ru(),!window.turnstile||!e.value)throw new Error("Connection verification is unavailable.");const d=void 0;if(!d)throw new Error("Online connection verification has not been configured.");return await Promise.race([f,new Promise((_,g)=>{a=setTimeout(()=>g(new Error("Connection verification timed out. Please try again.")),12e4),r=window.turnstile.render(e.value,{sitekey:d,action:"royale-turn",theme:"dark",callback:_,"error-callback":()=>g(new Error("Connection verification failed. Please try again.")),"expired-callback":()=>g(new Error("Connection verification expired. Please try again."))})})])}finally{o=void 0,c()}}return Ad(u),t({verify:h,cancel:u}),(f,d)=>xd(($t(),jt("div",C0,[d[0]||(d[0]=ut("p",null,"CHECKING YOUR ONLINE CONNECTION…",-1)),ut("div",{ref_key:"container",ref:e},null,512),ut("button",{class:"secondary",onClick:u},"CANCEL")],512)),[[Qg,i.value]])}}),P0=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},L0=P0(R0,[["__scopeId","data-v-95de6459"]]),An={ice:{name:"Water ice",color:"#68ddff",cargo:"water"},carbon:{name:"Carbonaceous",color:"#bca0ff",cargo:"carbon"},iron:{name:"Metallic iron",color:"#f9b46b",cargo:"metal"}},Tn=["#48f1cf","#ff5b66","#ffc346","#879bff","#f675cb","#a6e84c","#27caff","#ff8846","#b689ff","#56a1ef","#fba3a5","#99a052","#df5f99","#7df6a0","#a6d8f2","#e6db94","#cf805e"],Cr=["Kestrel","Viper","Mantis","Spectre","Wasp","Lynx","Peregrine","Jackal","Osprey","Raven","Hawk","Mako","Badger","Falcon","Coyote","Condor","Pike"],I0=Cr.length-1,Vn={soy:{name:"Grow soybeans",cost:{water:2,carbon:1},detail:"+3 soybeans · 8 seconds"},tofu:{name:"Process tofu",cost:{soy:2,water:1},detail:"+4 food"},ammo:{name:"Fabricate ammo",cost:{metal:2,carbon:1},detail:"+12 rounds"},repair:{name:"Repair hull",cost:{metal:2,carbon:1},detail:"+40 hull · 3 seconds"},drone:{name:"Assemble drone",cost:{metal:3,carbon:1},detail:"+1 harvester · max 6"},engine:{name:"Upgrade engine",cost:{metal:4,carbon:2},detail:"+thrust and top speed · longer hull"},quarters:{name:"Build crew quarters",cost:{metal:3,water:2},detail:"+hull and food endurance · more mass"},turret:{name:"Mount gun turret",cost:{metal:5,carbon:2},detail:"+1 gun stream · point defense at 2 mounts"}},la=()=>({x:0,z:0,angle:null,fire:!1,autopilot:!1,target:-1,craft:"",ready:!1,serial:0});function s1(n){if(!n||typeof n!="object")return la();const t=n,e=i=>typeof i=="number"&&Number.isFinite(i)?Math.max(-1,Math.min(1,i)):0;return{x:e(t.x),z:e(t.z),angle:typeof t.angle=="number"&&Math.abs(t.angle)<=Math.PI?t.angle:null,fire:t.fire===!0,autopilot:t.autopilot===!0,target:Number.isSafeInteger(t.target)&&t.target>=0?t.target:-1,craft:typeof t.craft=="string"&&Object.hasOwn(Vn,t.craft)?t.craft:"",ready:t.ready===!0,serial:Number.isSafeInteger(t.serial)&&t.serial>=0?t.serial:0}}const nl=["visible","xray","radar"],D0={visible:"Visible spectrum",xray:"X-ray",radar:"CW radar"},xe=135,Xo=46,ep=5,Re=1/60,fe=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),np=(n,t,e)=>(t.x-n.x)*(e.z-n.z)-(t.z-n.z)*(e.x-n.x);function ca(n,t){const e=n.asteroids.filter(s=>{var r;return s.drone>=0&&((r=n.drones[s.drone])==null?void 0:r.owner)===t});if(e.sort((s,r)=>s.x-r.x||s.z-r.z),e.length<3)return e;const i=s=>{const r=[];for(const o of s){for(;r.length>=2&&np(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.slice(0,-1)};return[...i(e),...i(e.slice().reverse())]}function Eh(n,t){if(t.length<2)return!1;if(t.length===2){const[e,i]=t,s=(i.x-e.x)**2+(i.z-e.z)**2,r=s?Math.max(0,Math.min(1,((n.x-e.x)*(i.x-e.x)+(n.z-e.z)*(i.z-e.z))/s)):0;return fe(n,{x:e.x+r*(i.x-e.x),z:e.z+r*(i.z-e.z)})<4}return t.every((e,i)=>np(e,t[(i+1)%t.length],n)>=-1e-7)}const vr=2,ip=160,Ql=3,il=40,ns=n=>ip+n.quarters*25,rs=n=>1-Math.min(1,Math.max(0,n.hull/ns(n))),ua=n=>(13+n.engine*4)*(n.inventory.food>0?1:.68)*(1-.38*rs(n)),U0=n=>(3+n.engine)*(1-.55*rs(n))/(1+n.quarters*.16+n.turret*.06),Ki=n=>({length:1+n.engine*.1,width:1+n.quarters*.14+n.turret*.055}),tc=[{x:2.98,y:.38,z:0},{x:1.95,y:.59,z:-.98},{x:1.95,y:.59,z:.98},{x:1.43,y:1.14,z:.44}];function bh(n,t,e){const{length:i,width:s}=Ki(n),r=t*Math.cos(n.angle)+e*Math.sin(n.angle);return Math.sqrt((r*i)**2+Math.max(0,1-r**2)*s**2)}function Os(n,t,e){return Object.entries(Vn[t].cost).every(([i,s])=>n.inventory[i]>=s)&&(t!=="soy"||n.crop<=0)&&(t!=="repair"||n.repair<=0&&n.hull>0&&n.hull<ns(n))&&(t!=="drone"||e<6)&&(t!=="engine"&&t!=="quarters"&&t!=="turret"||n[t]<3)}class oo{constructor({online:t=!1,seed:e=512321}={}){Et(this,"state");this.state={frame:0,clock:0,rng:e>>>0,galaxy:{seed:e,planets:[],stars:[]},asteroids:[],ships:[],drones:[],shots:[],impacts:[],salvage:[],nextShot:0,winner:null},this.makeGalaxy();for(let s=0;s<(t?2:17);s++){const{x:r,z:o}=this.spawn(t,s);this.state.ships.push({id:s,x:r,z:o,bot:s>0&&!t,ready:!t,autopilot:!1,logisticsGoal:"",logisticsActions:[],angle:s===0?0:Math.PI,vx:0,vz:0,hull:ip,foodClock:32,shots:0,fireHold:0,repair:0,crop:0,inventory:{water:1,carbon:1,metal:2,soy:0,food:4,ammo:48},engine:0,quarters:0,turret:0,serial:0,notice:"",noticeUntil:0}),this.makeDrone(this.state.ships[s]),this.makeRock(r+(s%2===0?9:-9),o+4,"iron"),s<2?(this.makeRock(r-5,o+14,"ice"),this.makeRock(r+2,o-12,"carbon")):this.makeRock(r-5,o-13,s%2===0?"ice":"carbon")}const i=["ice","carbon","iron"];for(let s=0;s<20;s++){const r=(this.random()-.5)*xe*1.92,o=(this.random()-.5)*xe*1.92,a={x:r,z:o};this.clearOfPlanets(a,6)&&this.state.ships.every(l=>fe(l,a)>10)&&this.state.asteroids.every(l=>fe(l,a)>13)&&this.makeRock(r,o,i[s%3])}}makeGalaxy(){const t=this.state.galaxy,e=this.random()*Math.PI*2,i=this.random()<.5;for(let s=0;s<(i?2:1);s++){const r=e+s*(1+this.random()*1.35);t.stars.push({x:Math.cos(r)*148,z:Math.sin(r)*148,height:34+this.random()*17,radius:s===0?8:5,color:s===0?"#ffdfab":"#a7d1ff"})}for(let s=0;s<4;s++)for(let r=0;r<60;r++){const o={x:(this.random()-.5)*204,z:(this.random()-.5)*204},a=11+this.random()*9;if(!(Math.hypot(o.x,o.z)<a+21||!this.clearOfPlanets(o,a+18))){t.planets.push({...o,radius:a,palette:Math.floor(this.random()*5),tilt:this.random()*2-1,ringed:s===0||this.random()<.34});break}}}clearOfPlanets(t,e){return this.state.galaxy.planets.every(i=>fe(i,t)>i.radius+e)}spawn(t,e){const i=t?54:100,s=[[e%2===0?9:-9,4],[-5,e<2?14:-13],[2,-12]],r=o=>this.clearOfPlanets(o,9)&&s.every(([a,l])=>this.clearOfPlanets({x:o.x+a,z:o.z+l},6))&&this.state.ships.every(a=>fe(a,o)>(t?38:24))&&this.state.asteroids.every(a=>fe(a,o)>a.radius+3);for(let o=0;o<180;o++){const a={x:(this.random()*2-1)*i,z:(this.random()*2-1)*i};if(r(a))return a}for(let o=-112;o<=112;o+=7)for(let a=-112;a<=112;a+=7)if(r({x:o,z:a}))return{x:o,z:a};throw new Error("No clear ship spawn in generated sector")}deflect(t,e){let i=0;for(const s of this.state.galaxy.planets){const r=fe(s,t),o=s.radius+e;if(r>=o)continue;const a=r?(t.x-s.x)/r:1,l=r?(t.z-s.z)/r:0;t.x=s.x+a*o,t.z=s.z+l*o;const c=-(t.vx*a+t.vz*l);c>0&&(t.vx+=a*c*1.35,t.vz+=l*c*1.35),i=Math.max(i,c)}return i}random(){return this.state.rng=Math.imul(1664525,this.state.rng)+1013904223>>>0,this.state.rng/4294967296}makeRock(t,e,i){this.state.asteroids.push({id:this.state.asteroids.length,x:t,z:e,kind:i,radius:2+this.random()*2.3,spin:0,vx:(this.random()-.5)*1.25,vz:(this.random()-.5)*1.25,drone:-1})}makeDrone(t){this.state.drones.push({id:this.state.drones.length,owner:t.id,x:t.x,z:t.z,target:-1,phase:"idle",progress:0,cargo:null})}snapshot(){return structuredClone(this.state)}restore(t){this.state=structuredClone(t)}notify(t,e){t.notice=e,t.noticeUntil=this.state.clock+3}release(t){const e=this.state.asteroids[t.target];(e==null?void 0:e.drone)===t.id&&(e.drone=-1),t.target=-1,t.phase!=="idle"&&(t.phase="returning")}assign(t,e){const i=this.state.asteroids[e];if(!i)return;const s=this.state.drones.find(o=>o.owner===t.id&&o.target===e);if(s){this.release(s),this.notify(t,"Harvester recalled");return}if(fe(i,t)>Xo){this.notify(t,"Asteroid outside deployment range");return}if(i.drone>=0||this.state.drones.some(o=>o.target===e)){this.notify(t,"Asteroid already assigned");return}const r=this.state.drones.find(o=>o.owner===t.id&&o.phase==="idle");if(!r){this.notify(t,"No spare harvester");return}r.target=e,r.phase="outbound",this.notify(t,"Harvester deployed")}craft(t,e){const i=this.state.drones.filter(s=>s.owner===t.id).length;if(!Os(t,e,i)){this.notify(t,"Recipe unavailable");return}for(const[s,r]of Object.entries(Vn[e].cost))t.inventory[s]-=r;switch(e){case"soy":t.crop=8;break;case"tofu":t.inventory.food+=4;break;case"ammo":t.inventory.ammo+=12;break;case"repair":t.repair=Ql;break;case"drone":this.makeDrone(t);break;case"engine":t.engine++;break;case"quarters":t.quarters++,t.hull+=25;break;case"turret":t.turret++;break}this.notify(t,Vn[e].name)}reportLogistics(t,e){var s;const i=t.logisticsActions;i.push({id:(((s=i.at(-1))==null?void 0:s.id)??-1)+1,text:e}),i.length>12&&i.shift()}manageLogistics(t){const e=this.state.drones.filter(M=>M.owner===t.id),i=t.inventory,s=["engine","quarters","turret"].filter(M=>t[M]<3).sort((M,L)=>t[M]-t[L]),r=[];i.food<=2&&(i.soy>=2?r.push("tofu"):t.crop<=0&&r.push("soy"));const o=t.repair<=0&&ns(t)-t.hull>=il;o&&rs(t)>=.4&&r.push("repair"),i.ammo<(t.turret>=vr?14:8)&&r.push("ammo"),e.length<3&&r.push("drone"),o&&!r.includes("repair")&&r.push("repair"),r.push(...s),e.length<4&&s.length&&r.push("drone");const a=r[0];if(t.logisticsGoal=a??"",a&&Os(t,a,e.length)){this.craft(t,a);const M={soy:"Soybeans planted.",tofu:"Tofu ready for the crew.",ammo:"Ammunition replenished.",repair:"Hull repairs underway.",drone:"New harvester assembled.",engine:"Engine upgrade installed.",quarters:"Crew quarters expanded.",turret:t.turret===vr?"Turret mounted. Point defense active.":"Gun turret mounted."};this.reportLogistics(t,M[a]);return}const l=a?Vn[a].cost:{},u=["metal","carbon","water"].filter(M=>i[M]<(l[M]??0)),h=M=>{const L=this.state.asteroids[M.target];return L?An[L.kind].cargo:void 0},f=M=>e.filter(L=>h(L)===M).length,d=e.some(M=>M.phase==="idle"),_=new Set(this.state.drones.map(M=>M.target)),g=ca(this.state,t.id),p=this.state.asteroids.filter(M=>!_.has(M.id)&&fe(t,M)<=Xo).filter(M=>{const L=An[M.kind].cargo;return d?u.includes(L)||i[L]<10:u.includes(L)&&f(L)===0&&!e.some(P=>P.cargo===L)}),E=M=>{const L=An[M.kind].cargo,P=Math.max(0,(l[L]??0)-i[L]-f(L)*2);return(u.includes(L)&&f(L)===0?160:0)+P*25+(Eh(M,g)?12:0)-f(L)*22-i[L]*2-fe(t,M)},v=p.sort((M,L)=>E(L)-E(M)||M.id-L.id)[0];if(v)if(d)this.assign(t,v.id),this.reportLogistics(t,"Harvester dispatched for "+An[v.kind].cargo.replace("metal","iron")+".");else{const M=e.find(L=>{const P=h(L);return P&&(L.phase==="returning"||L.phase==="mining"&&L.progress<1)&&(f(P)>1||!u.includes(P))});M&&(this.release(M),this.notify(t,"Autopilot rerouting harvester"),this.reportLogistics(t,"Recalling harvester for reassignment."))}}bot(t){var h;const e=la(),i=this.state.ships.filter(f=>f.id!==t.id&&f.hull>0).sort((f,d)=>fe(f,t)-fe(d,t))[0],s=this.state.drones.filter(f=>f.owner===t.id),r=t.inventory.metal<3&&t.inventory.food>2?"iron":t.inventory.water<3?"ice":t.inventory.carbon<2?"carbon":"iron",o=s.some(f=>f.phase==="idle");let a;if(o){const f=new Set(this.state.drones.map(_=>_.target));let d=1/0;for(const _ of this.state.asteroids){if(f.has(_.id))continue;const g=fe(_,t)+(_.kind===r?0:15);g<d&&(a=_,d=g)}}if((this.state.frame+t.id*13)%65===0){e.serial=this.state.frame;const f=["tofu","soy","drone","ammo","quarters","engine","turret"];ns(t)-t.hull>=il&&Os(t,"repair",s.length)&&f.unshift("repair"),e.craft=f.find(d=>(d!=="tofu"||t.inventory.food<6)&&(d!=="ammo"||t.inventory.ammo<25)&&Os(t,d,s.length))??"",a&&fe(t,a)<Xo?e.target=a.id:!o&&!s.some(d=>{var _;return((_=this.state.asteroids[d.target])==null?void 0:_.kind)===r})&&(t.inventory.food<3||t.inventory[An[r].cargo]<2)&&(e.target=((h=s.find(d=>d.phase==="mining"))==null?void 0:h.target)??-1)}const l=i&&t.inventory.ammo>0&&this.state.clock>10&&fe(t,i)<55,c=this.state.salvage.filter(f=>!f.collected&&f.availableAt<=this.state.clock&&fe(t,f)<28).sort((f,d)=>fe(t,f)-fe(t,d))[0],u=l&&fe(t,i)<16?i:c??(l?i:a);if(u){const f=fe(t,u),d=Math.atan2(u.z-t.z,u.x-t.x),_=l&&u===i,g=_&&f<15?d+Math.PI*.55:d,m=_||u===c||f>13?.75:0;e.x=Math.cos(g)*m,e.z=Math.sin(g)*m,e.angle=d,e.fire=!!(_&&f<34&&(this.state.frame+t.id*43)%90<36)}return e}updateSalvage(t){const e=this.state;for(const i of e.ships){if(i.hull>0||e.salvage.some(u=>u.id===i.id))continue;const{water:s,carbon:r,metal:o,soy:a,food:l,ammo:c}=i.inventory;e.salvage.push({id:i.id,x:i.x,z:i.z,availableAt:e.clock+.65,collected:!1,cargo:{water:Math.floor(s/2),carbon:Math.floor(r/2),metal:2+Math.floor(o/2),soy:Math.floor(a/2),food:Math.floor(l/2),ammo:Math.floor(c/2)}})}for(const i of e.salvage){if(i.collected||e.clock<i.availableAt)continue;const s=t.filter(o=>fe(o,i)<=ep).sort((o,a)=>fe(o,i)-fe(a,i)||o.id-a.id)[0];if(!s)continue;const r=[];for(const o of Object.keys(i.cargo)){const a=i.cargo[o];a&&(s.inventory[o]+=a,r.push("+"+a+" "+(o==="metal"?"iron":o==="food"?"tofu":o)))}i.collected=!0,this.notify(s,"Salvage recovered · "+r.join(" · "))}}step(t){var s,r;const e=this.state;if(e.winner!==null)return;e.frame++;for(const o of e.ships)(s=t[o.id])!=null&&s.ready&&(o.ready=!0);if(!e.ships.every(o=>o.ready))return;e.clock+=Re;for(const o of e.asteroids)o.drone>=0||(o.x+=o.vx*Re,o.z+=o.vz*Re,o.spin+=Re*.14,this.deflect(o,o.radius),Math.abs(o.x)>xe&&o.x*o.vx>0&&(o.vx*=-1),Math.abs(o.z)>xe&&o.z*o.vz>0&&(o.vz*=-1));for(const o of e.ships){if(o.hull<=0)continue;const a=o.bot?this.bot(o):t[o.id]??la(),l=a.serial>o.serial,c=!o.autopilot&&a.autopilot;if(o.autopilot=!o.bot&&a.autopilot,o.autopilot||(o.logisticsGoal=""),l&&(o.serial=a.serial,a.target>=0&&this.assign(o,a.target),a.craft&&this.craft(o,a.craft)),o.autopilot&&!l&&(c||(e.frame+o.id*7)%30===0)&&this.manageLogistics(o),o.repair>0&&(o.repair-=Re)<=1e-8&&(o.repair=0,o.hull=Math.min(ns(o),o.hull+il),this.notify(o,"Hull repairs complete"),o.autopilot&&this.reportLogistics(o,"Hull repairs complete.")),o.crop>0&&(o.crop-=Re)<=0&&(o.inventory.soy+=3,this.notify(o,"Soybean crop harvested")),o.foodClock-=Re,o.foodClock<=0&&(o.foodClock=32+o.quarters*9,o.inventory.food>0?o.inventory.food--:(o.hull=Math.max(0,o.hull-13),this.notify(o,"Crew starving — produce tofu"))),o.hull<=0)continue;const u=Math.max(1,Math.hypot(a.x,a.z)),h=ua(o),f=Re*U0(o);o.vx+=(a.x/u*h-o.vx)*f,o.vz+=(a.z/u*h-o.vz)*f,o.x=Math.max(-xe,Math.min(xe,o.x+o.vx*Re)),o.z=Math.max(-xe,Math.min(xe,o.z+o.vz*Re));const d=this.deflect(o,1.5*Math.max(Ki(o).length,Ki(o).width));if(d>4&&(o.hull=Math.max(0,o.hull-(d-4)*2),this.notify(o,"Planet collision")),!(o.hull<=0)){if(a.angle!==null?o.angle=a.angle:Math.hypot(a.x,a.z)>.05&&(o.angle=Math.atan2(a.z,a.x)),o.fireHold=a.fire&&o.inventory.ammo>0?Math.min(1.35,o.fireHold+Re):0,o.shots=Math.max(0,o.shots-Re),a.fire&&o.inventory.ammo>0&&o.shots===0){const _=o.turret>=vr;o.shots=_?o.turret===vr?.095:.078:.24-o.turret*.032;const g=e.nextShot,m=Ki(o),p=Math.min(o.turret+1,o.inventory.ammo),E=Math.cos(o.angle),v=Math.sin(o.angle);for(let M=0;M<p;M++){const L=tc[M],P=L.z*m.width,R=o.angle+P*.025;e.shots.push({id:e.nextShot++,salvo:g,owner:o.id,weapon:_?"pointDefense":"standard",x:o.x+E*L.x*m.length-v*P,z:o.z+v*L.x*m.length+E*P,vx:Math.cos(R)*55,vz:Math.sin(R)*55,height:L.y,life:.85,damage:_?6:11})}o.inventory.ammo-=p}for(const _ of e.asteroids){const g=fe(o,_);if(g<.001||g>=_.radius+2.1)continue;const m=(o.x-_.x)/g,p=(o.z-_.z)/g,E=_.radius+1.25*bh(o,m,p);if(g>=E)continue;const v=-(o.vx*m+o.vz*p);o.x=Math.max(-xe,Math.min(xe,_.x+m*E)),o.z=Math.max(-xe,Math.min(xe,_.z+p*E)),v>0&&(o.vx+=m*v*1.2,o.vz+=p*v*1.2),v>6&&(o.hull=Math.max(0,o.hull-(v-5)*1.3),this.notify(o,"Asteroid collision"))}this.deflect(o,1.5*Math.max(Ki(o).length,Ki(o).width))}}e.shots=e.shots.filter(o=>{if(o.x+=o.vx*Re,o.z+=o.vz*Re,o.life-=Re,o.life<=0||!this.clearOfPlanets(o,0)||e.asteroids.some(l=>fe(l,o)<l.radius*.86))return!1;const a=e.ships.find(l=>{if(l.id===o.owner||l.hull<=0)return!1;const c=fe(l,o);return c<.001||c<3.6&&c<2.25*bh(l,(o.x-l.x)/c,(o.z-l.z)/c)});return a?(a.hull=Math.max(0,a.hull-o.damage),e.impacts.push({id:o.id,ship:a.id,x:o.x,z:o.z,vx:o.vx,vz:o.vz}),e.impacts.length>32&&e.impacts.shift(),this.notify(a,"Hull hit"),!1):!0});for(const o of e.drones){const a=e.ships[o.owner];if(a.hull<=0){this.release(o);continue}if(o.phase==="idle"){o.x=a.x,o.z=a.z;continue}const l=e.asteroids[o.target];if(o.phase==="mining"&&l){o.progress+=Re*(Eh(l,ca(e,a.id))?1.6:1),o.progress>=5.5&&(o.cargo=An[l.kind].cargo,o.phase="returning");continue}const c=o.phase==="outbound"&&l?l:a,u=fe(o,c),h=25*Re;if(u>h){o.x+=(c.x-o.x)/u*h,o.z+=(c.z-o.z)/u*h;continue}o.x=c.x,o.z=c.z,o.phase==="outbound"&&l?(l.drone=o.id,o.phase="mining",o.progress=0):(o.cargo&&(a.inventory[o.cargo]+=2,this.notify(a,"Cargo delivered · +2 "+o.cargo),o.cargo=null),o.phase=l?"outbound":"idle")}const i=e.ships.filter(o=>o.hull>0);this.updateSalvage(i),i.length<2&&(e.winner=((r=i[0])==null?void 0:r.id)??-1)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hu="169",N0=0,wh=1,O0=2,sp=1,rp=2,si=3,Di=0,sn=1,en=2,Ri=0,is=1,Ws=2,Th=3,Ah=4,F0=5,$i=100,B0=101,z0=102,k0=103,H0=104,V0=200,G0=201,W0=202,X0=203,ec=204,nc=205,q0=206,Y0=207,K0=208,$0=209,j0=210,Z0=211,J0=212,Q0=213,t_=214,ic=0,sc=1,rc=2,Xs=3,oc=4,ac=5,lc=6,cc=7,op=0,e_=1,n_=2,Pi=0,i_=1,s_=2,r_=3,ap=4,o_=5,a_=6,l_=7,lp=300,qs=301,Ys=302,uc=303,hc=304,Da=306,ha=1e3,Ji=1001,fc=1002,nn=1003,c_=1004,ao=1005,cn=1006,sl=1007,Qi=1008,fi=1009,cp=1010,up=1011,kr=1012,fu=1013,os=1014,Gn=1015,jr=1016,du=1017,pu=1018,Ks=1020,hp=35902,fp=1021,dp=1022,Rn=1023,pp=1024,mp=1025,ks=1026,$s=1027,mu=1028,gu=1029,gp=1030,_u=1031,vu=1033,qo=33776,Yo=33777,Ko=33778,$o=33779,dc=35840,pc=35841,mc=35842,gc=35843,_c=36196,vc=37492,xc=37496,yc=37808,Mc=37809,Sc=37810,Ec=37811,bc=37812,wc=37813,Tc=37814,Ac=37815,Cc=37816,Rc=37817,Pc=37818,Lc=37819,Ic=37820,Dc=37821,jo=36492,Uc=36494,Nc=36495,_p=36283,Oc=36284,Fc=36285,Bc=36286,u_=3200,h_=3201,vp=0,f_=1,Ti="",mn="srgb",Ni="srgb-linear",xu="display-p3",Ua="display-p3-linear",fa="linear",_e="srgb",da="rec709",pa="p3",ps=7680,Ch=519,d_=512,p_=513,m_=514,xp=515,g_=516,__=517,v_=518,x_=519,zc=35044,y_=35048,Rh="300 es",hi=2e3,ma=2001;class Js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ph=1234567;const Hs=Math.PI/180,Hr=180/Math.PI;function Xn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function yu(n,t){return(n%t+t)%t}function M_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function S_(n,t,e){return n!==t?(e-n)/(t-n):0}function Rr(n,t,e){return(1-e)*n+e*t}function E_(n,t,e,i){return Rr(n,t,1-Math.exp(-e*i))}function b_(n,t=1){return t-Math.abs(yu(n,t*2)-t)}function w_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function T_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function A_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function C_(n,t){return n+Math.random()*(t-n)}function R_(n){return n*(.5-Math.random())}function P_(n){n!==void 0&&(Ph=n);let t=Ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function L_(n){return n*Hs}function I_(n){return n*Hr}function D_(n){return(n&n-1)===0&&n!==0}function U_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function N_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function O_(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const F_={DEG2RAD:Hs,RAD2DEG:Hr,generateUUID:Xn,clamp:ze,euclideanModulo:yu,mapLinear:M_,inverseLerp:S_,lerp:Rr,damp:E_,pingpong:b_,smoothstep:w_,smootherstep:T_,randInt:A_,randFloat:C_,randFloatSpread:R_,seededRandom:P_,degToRad:L_,radToDeg:I_,isPowerOfTwo:D_,ceilPowerOfTwo:U_,floorPowerOfTwo:N_,setQuaternionFromProperEuler:O_,normalize:ce,denormalize:Cn};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],_=i[8],g=s[0],m=s[3],p=s[6],E=s[1],v=s[4],M=s[7],L=s[2],P=s[5],R=s[8];return r[0]=o*g+a*E+l*L,r[3]=o*m+a*v+l*P,r[6]=o*p+a*M+l*R,r[1]=c*g+u*E+h*L,r[4]=c*m+u*v+h*P,r[7]=c*p+u*M+h*R,r[2]=f*g+d*E+_*L,r[5]=f*m+d*v+_*P,r[8]=f*p+d*M+_*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,_=e*h+i*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=h*g,t[1]=(s*c-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rl.makeScale(t,e)),this}rotate(t){return this.premultiply(rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const rl=new Yt;function yp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function B_(){const n=ga("canvas");return n.style.display="block",n}const Lh={};function Zo(n){n in Lh||(Lh[n]=!0,console.warn(n))}function z_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function k_(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function H_(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ih=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dh=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rr={[Ni]:{transfer:fa,primaries:da,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[mn]:{transfer:_e,primaries:da,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ua]:{transfer:fa,primaries:pa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Dh),fromReference:n=>n.applyMatrix3(Ih)},[xu]:{transfer:_e,primaries:pa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Dh),fromReference:n=>n.applyMatrix3(Ih).convertLinearToSRGB()}},V_=new Set([Ni,Ua]),oe={enabled:!0,_workingColorSpace:Ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!V_.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=rr[t].toReference,s=rr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return rr[n].primaries},getTransfer:function(n){return n===Ti?fa:rr[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(rr[t].luminanceCoefficients)}};function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ol(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ms;class G_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=ga("canvas")),ms.width=t.width,ms.height=t.height;const i=ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ga("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vs(e[i]/255)*255):e[i]=Vs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let W_=0;class Mp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(al(s[o].image)):r.push(al(s[o]))}else r=al(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?G_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let X_=0;class Xe extends Js{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,i=Ji,s=Ji,r=cn,o=Qi,a=Rn,l=fi,c=Xe.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Xn(),this.name="",this.source=new Mp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=lp;Xe.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,i=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,M=(d+1)/2,L=(p+1)/2,P=(u+f)/4,R=(h+g)/4,D=(_+m)/4;return v>M&&v>L?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=P/i,r=R/i):M>L?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=P/s,r=D/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=R/r,s=D/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(h-g)/E,this.z=(f-u)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class q_ extends Js{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Xe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Mp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends q_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Sp extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y_ extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=_,t[e+3]=g;return}if(h!==g||l!==f||c!==d||u!==_){let m=1-a;const p=l*f+c*d+u*_+h*g,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const L=Math.sqrt(v),P=Math.atan2(L,p*E);m=Math.sin(m*P)/L,a=Math.sin(a*P)/L}const M=a*E;if(l=l*m+f*M,c=c*m+d*M,u=u*m+_*M,h=h*m+g*M,m===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+u*h+l*d-c*f,t[e+1]=l*_+u*f+c*h-a*d,t[e+2]=c*_+u*d+a*f-l*h,t[e+3]=u*_-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ll=new U,Uh=new Zr;class hs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),co.subVectors(this.max,or),gs.subVectors(t.a,or),_s.subVectors(t.b,or),vs.subVectors(t.c,or),gi.subVectors(_s,gs),_i.subVectors(vs,_s),ki.subVectors(gs,vs);let e=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-ki.z,ki.y,gi.z,0,-gi.x,_i.z,0,-_i.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-ki.y,ki.x,0];return!cl(e,gs,_s,vs,co)||(e=[1,0,0,0,1,0,0,0,1],!cl(e,gs,_s,vs,co))?!1:(uo.crossVectors(gi,_i),e=[uo.x,uo.y,uo.z],cl(e,gs,_s,vs,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Qn=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,lo=new hs,gs=new U,_s=new U,vs=new U,gi=new U,_i=new U,ki=new U,or=new U,co=new U,uo=new U,Hi=new U;function cl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hi.fromArray(n,r);const a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),u=i.dot(Hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const K_=new hs,ar=new U,ul=new U;class Qs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):K_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);const e=ar.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(ul)),this.expandByPoint(ar.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new U,hl=new U,ho=new U,vi=new U,fl=new U,fo=new U,dl=new U;class Mu{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hl.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(hl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=vi.dot(this.direction),l=-vi.dot(ho),c=vi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,_;if(u>0)if(h=o*l-a,f=o*a-l,_=r*u,h>=0)if(f>=-_)if(f<=_){const g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(hl).addScaledVector(ho,f),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,i,s,r){fl.subVectors(e,t),fo.subVectors(i,t),dl.crossVectors(fl,fo);let o=this.direction.dot(dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);const l=a*this.direction.dot(fo.crossVectors(vi,fo));if(l<0)return null;const c=a*this.direction.dot(fl.cross(vi));if(c<0||l+c>o)return null;const u=-a*vi.dot(dl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,i,s,r,o,a,l,c,u,h,f,d,_,g,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,d,_,g,m)}set(t,e,i,s,r,o,a,l,c,u,h,f,d,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,_=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+_*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=_+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,_=c*u,g=c*h;e[0]=f+g*a,e[4]=_*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-_,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,_=c*u,g=c*h;e[0]=f-g*a,e[4]=-o*h,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,_=a*u,g=a*h;e[0]=l*u,e[4]=_*c-d,e[8]=f*c+g,e[1]=l*h,e[5]=g*c+f,e[9]=d*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=g-f*h,e[8]=_*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+_,e[10]=f-g*h}else if(t.order==="XZY"){const f=o*l,d=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+g,e[5]=o*u,e[9]=d*h-_,e[2]=_*h-d,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($_,t,j_)}lookAt(t,e,i){const s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),xi.crossVectors(i,an),xi.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),xi.crossVectors(i,an)),xi.normalize(),po.crossVectors(an,xi),s[0]=xi.x,s[4]=po.x,s[8]=an.x,s[1]=xi.y,s[5]=po.y,s[9]=an.y,s[2]=xi.z,s[6]=po.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],_=i[2],g=i[6],m=i[10],p=i[14],E=i[3],v=i[7],M=i[11],L=i[15],P=s[0],R=s[4],D=s[8],J=s[12],x=s[1],w=s[5],K=s[9],Y=s[13],Q=s[2],it=s[6],N=s[10],ot=s[14],X=s[3],pt=s[7],xt=s[11],vt=s[15];return r[0]=o*P+a*x+l*Q+c*X,r[4]=o*R+a*w+l*it+c*pt,r[8]=o*D+a*K+l*N+c*xt,r[12]=o*J+a*Y+l*ot+c*vt,r[1]=u*P+h*x+f*Q+d*X,r[5]=u*R+h*w+f*it+d*pt,r[9]=u*D+h*K+f*N+d*xt,r[13]=u*J+h*Y+f*ot+d*vt,r[2]=_*P+g*x+m*Q+p*X,r[6]=_*R+g*w+m*it+p*pt,r[10]=_*D+g*K+m*N+p*xt,r[14]=_*J+g*Y+m*ot+p*vt,r[3]=E*P+v*x+M*Q+L*X,r[7]=E*R+v*w+M*it+L*pt,r[11]=E*D+v*K+M*N+L*xt,r[15]=E*J+v*Y+M*ot+L*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],_=t[12],g=t[13],m=t[14],p=t[15],E=h*m*c-g*f*c+g*l*d-a*m*d-h*l*p+a*f*p,v=_*f*c-u*m*c-_*l*d+o*m*d+u*l*p-o*f*p,M=u*g*c-_*h*c+_*a*d-o*g*d-u*a*p+o*h*p,L=_*h*l-u*g*l-_*a*f+o*g*f+u*a*m-o*h*m,P=e*E+i*v+s*M+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/P;return t[0]=E*R,t[1]=(g*f*r-h*m*r-g*s*d+i*m*d+h*s*p-i*f*p)*R,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*p+i*l*p)*R,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*R,t[4]=v*R,t[5]=(u*m*r-_*f*r+_*s*d-e*m*d-u*s*p+e*f*p)*R,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*R,t[8]=M*R,t[9]=(_*h*r-u*g*r-_*i*d+e*g*d+u*i*p-e*h*p)*R,t[10]=(o*g*r-_*a*r+_*i*c-e*g*c-o*i*p+e*a*p)*R,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*d-e*a*d)*R,t[12]=L*R,t[13]=(u*g*s-_*h*s+_*i*f-e*g*f-u*i*m+e*h*m)*R,t[14]=(_*a*s-o*g*s-_*i*l+e*g*l+o*i*m-e*a*m)*R,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,_=r*h,g=o*u,m=o*h,p=a*h,E=l*c,v=l*u,M=l*h,L=i.x,P=i.y,R=i.z;return s[0]=(1-(g+p))*L,s[1]=(d+M)*L,s[2]=(_-v)*L,s[3]=0,s[4]=(d-M)*P,s[5]=(1-(f+p))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(_+v)*R,s[9]=(m-E)*R,s[10]=(1-(f+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=xs.set(s[0],s[1],s[2]).length();const o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const c=1/r,u=1/o,h=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=hi){const l=this.elements,c=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s);let d,_;if(a===hi)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ma)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hi){const l=this.elements,c=1/(e-t),u=1/(i-s),h=1/(o-r),f=(e+t)*c,d=(i+s)*u;let _,g;if(a===hi)_=(o+r)*h,g=-2*h;else if(a===ma)_=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xs=new U,En=new ue,$_=new U(0,0,0),j_=new U(1,1,1),xi=new U,po=new U,an=new U,Nh=new ue,Oh=new Zr;class Nn{constructor(t=0,e=0,i=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Su{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Z_=0;const Fh=new U,ys=new Zr,ei=new ue,mo=new U,lr=new U,J_=new U,Q_=new Zr,Bh=new U(1,0,0),zh=new U(0,1,0),kh=new U(0,0,1),Hh={type:"added"},tv={type:"removed"},Ms={type:"childadded",child:null},pl={type:"childremoved",child:null};class Pe extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new U,e=new Nn,i=new Zr,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Yt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(lr,mo,this.up):ei.lookAt(mo,lr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ei),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tv),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,J_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Q_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new U(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new U,ni=new U,ml=new U,ii=new U,Ss=new U,Es=new U,Vh=new U,gl=new U,_l=new U,vl=new U,xl=new Se,yl=new Se,Ml=new Se;class un{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bn.subVectors(s,e),ni.subVectors(i,e),ml.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(ni),l=bn.dot(ml),c=ni.dot(ni),u=ni.dot(ml),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,_=(o*u-a*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return xl.setScalar(0),yl.setScalar(0),Ml.setScalar(0),xl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,i),Ml.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(yl,r.y),o.addScaledVector(Ml,r.z),o}static isFrontFacing(t,e,i,s){return bn.subVectors(i,e),ni.subVectors(t,e),bn.cross(ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),bn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ss.subVectors(s,i),Es.subVectors(r,i),gl.subVectors(t,i);const l=Ss.dot(gl),c=Es.dot(gl);if(l<=0&&c<=0)return e.copy(i);_l.subVectors(t,s);const u=Ss.dot(_l),h=Es.dot(_l);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Ss,o);vl.subVectors(t,r);const d=Ss.dot(vl),_=Es.dot(vl);if(_>=0&&d<=_)return e.copy(r);const g=d*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Es,a);const m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return Vh.subVectors(r,s),a=(h-u)/(h-u+(d-_)),e.copy(s).addScaledVector(Vh,a);const p=1/(m+g+f);return o=g*p,a=f*p,e.copy(i).addScaledVector(Ss,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Sl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=yu(t,1),e=ze(e,0,1),i=ze(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Sl(o,r,t+1/3),this.g=Sl(o,r,t),this.b=Sl(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const i=Ep[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}copyLinearToSRGB(t){return this.r=ol(t.r),this.g=ol(t.g),this.b=ol(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return oe.fromWorkingColorSpace(He.copy(this),t),Math.round(ze(He.r*255,0,255))*65536+Math.round(ze(He.g*255,0,255))*256+Math.round(ze(He.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(He.copy(this),e);const i=He.r,s=He.g,r=He.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=mn){oe.fromWorkingColorSpace(He.copy(this),t);const e=He.r,i=He.g,s=He.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(go);const i=Rr(yi.h,go.h,e),s=Rr(yi.s,go.s,e),r=Rr(yi.l,go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Kt;Kt.NAMES=Ep;let ev=0;class Oi extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=is,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=op,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new U,_o=new dt;class xn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}}class bp extends xn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class wp extends xn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends xn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let nv=0;const dn=new ue,El=new Pe,bs=new U,ln=new hs,cr=new hs,Ne=new U;class Te extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?wp:bp)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,i){return dn.makeTranslation(t,e,i),this.applyMatrix4(dn),this}scale(t,e,i){return dn.makeScale(t,e,i),this.applyMatrix4(dn),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(ln.min,cr.min),ln.expandByPoint(Ne),Ne.addVectors(ln.max,cr.max),ln.expandByPoint(Ne)):(ln.expandByPoint(cr.min),ln.expandByPoint(cr.max))}ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ne.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),Ne.add(bs)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new U,l[D]=new U;const c=new U,u=new U,h=new U,f=new dt,d=new dt,_=new dt,g=new U,m=new U;function p(D,J,x){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,J),h.fromBufferAttribute(i,x),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,J),_.fromBufferAttribute(r,x),u.sub(c),h.sub(c),d.sub(f),_.sub(f);const w=1/(d.x*_.y-_.x*d.y);isFinite(w)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(w),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(w),a[D].add(g),a[J].add(g),a[x].add(g),l[D].add(m),l[J].add(m),l[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,J=E.length;D<J;++D){const x=E[D],w=x.start,K=x.count;for(let Y=w,Q=w+K;Y<Q;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const v=new U,M=new U,L=new U,P=new U;function R(D){L.fromBufferAttribute(s,D),P.copy(L);const J=a[D];v.copy(J),v.sub(L.multiplyScalar(L.dot(J))).normalize(),M.crossVectors(P,J);const w=M.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,w)}for(let D=0,J=E.length;D<J;++D){const x=E[D],w=x.start,K=x.count;for(let Y=w,Q=w+K;Y<Q;Y+=3)R(t.getX(Y+0)),R(t.getX(Y+1)),R(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let p=0;p<u;p++)f[_++]=c[d++]}return new xn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gh=new ue,Vi=new Mu,vo=new Qs,Wh=new U,xo=new U,yo=new U,Mo=new U,bl=new U,So=new U,Xh=new U,Eo=new U;class Zt extends Pe{constructor(t=new Te,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(bl.fromBufferAttribute(h,t),o?So.addScaledVector(bl,u):So.addScaledVector(bl.sub(e),u))}e.add(So)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(vo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(vo,Wh)===null||Vi.origin.distanceToSquared(Wh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=o[m.materialIndex],E=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=E,L=v;M<L;M+=3){const P=a.getX(M),R=a.getX(M+1),D=a.getX(M+2);s=bo(this,p,t,i,c,u,h,P,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const E=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=bo(this,o,t,i,c,u,h,E,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=o[m.materialIndex],E=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=E,L=v;M<L;M+=3){const P=M,R=M+1,D=M+2;s=bo(this,p,t,i,c,u,h,P,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const E=m,v=m+1,M=m+2;s=bo(this,o,t,i,c,u,h,E,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function iv(n,t,e,i,s,r,o,a){let l;if(t.side===sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:n}}function bo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,xo),n.getVertexPosition(l,yo),n.getVertexPosition(c,Mo);const u=iv(n,t,e,i,xo,yo,Mo,Xh);if(u){const h=new U;un.getBarycoord(Xh,xo,yo,Mo,h),s&&(u.uv=un.getInterpolatedAttribute(s,a,l,c,h,new dt)),r&&(u.uv1=un.getInterpolatedAttribute(r,a,l,c,h,new dt)),o&&(u.normal=un.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};un.getNormal(xo,yo,Mo,f.normal),u.face=f,u.barycoord=h}return u}class di extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function _(g,m,p,E,v,M,L,P,R,D,J){const x=M/R,w=L/D,K=M/2,Y=L/2,Q=P/2,it=R+1,N=D+1;let ot=0,X=0;const pt=new U;for(let xt=0;xt<N;xt++){const vt=xt*w-Y;for(let Ut=0;Ut<it;Ut++){const Xt=Ut*x-K;pt[g]=Xt*E,pt[m]=vt*v,pt[p]=Q,c.push(pt.x,pt.y,pt.z),pt[g]=0,pt[m]=0,pt[p]=P>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(Ut/R),h.push(1-xt/D),ot+=1}}for(let xt=0;xt<D;xt++)for(let vt=0;vt<R;vt++){const Ut=f+vt+it*xt,Xt=f+vt+it*(xt+1),st=f+(vt+1)+it*(xt+1),ht=f+(vt+1)+it*xt;l.push(Ut,Xt,ht),l.push(Xt,st,ht),X+=6}a.addGroup(d,X,J),d+=X,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function js(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){const t={};for(let e=0;e<n.length;e++){const i=js(n[e]);for(const s in i)t[s]=i[s]}return t}function sv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Tp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const rv={clone:js,merge:$e};var ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ui extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ov,this.fragmentShader=av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=sv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ap extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new U,qh=new dt,Yh=new dt;class gn extends Ap{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Yh),e.subVectors(Yh,qh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Ts=1;class lv extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(ws,Ts,t,e);s.layers=this.layers,this.add(s);const r=new gn(ws,Ts,t,e);r.layers=this.layers,this.add(r);const o=new gn(ws,Ts,t,e);o.layers=this.layers,this.add(o);const a=new gn(ws,Ts,t,e);a.layers=this.layers,this.add(a);const l=new gn(ws,Ts,t,e);l.layers=this.layers,this.add(l);const c=new gn(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Cp extends Xe{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rp extends as{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Ri});r.uniforms.tEquirect.value=e;const o=new Zt(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=cn),new lv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const wl=new U,cv=new U,uv=new Yt;class wi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=wl.subVectors(i,e).cross(cv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(wl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||uv.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new Qs,wo=new U;class Eu{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],_=s[9],g=s[10],m=s[11],p=s[12],E=s[13],v=s[14],M=s[15];if(i[0].setComponents(l-r,f-c,m-d,M-p).normalize(),i[1].setComponents(l+r,f+c,m+d,M+p).normalize(),i[2].setComponents(l+o,f+u,m+_,M+E).normalize(),i[3].setComponents(l-o,f-u,m-_,M-E).normalize(),i[4].setComponents(l-a,f-h,m-g,M-v).normalize(),e===hi)i[5].setComponents(l+a,f+h,m+g,M+v).normalize();else if(e===ma)i[5].setComponents(a,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Pp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hv(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){const _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){const g=h[d];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Zs extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const E=p*f-o;for(let v=0;v<c;v++){const M=v*h-r;_.push(M,-E,0),g.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const v=E+c*p,M=E+c*(p+1),L=E+1+c*(p+1),P=E+1+c*p;d.push(v,M,P),d.push(M,L,P)}this.setIndex(d),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.width,t.height,t.widthSegments,t.heightSegments)}}var fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dv=`#ifdef USE_ALPHAHASH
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
#endif`,pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vv=`#ifdef USE_AOMAP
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
#endif`,xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yv=`#ifdef USE_BATCHING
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
#endif`,Mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Tv=`#ifdef USE_BUMPMAP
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nv=`#define PI 3.141592653589793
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
} // validated`,Ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fv=`vec3 transformedNormal = objectNormal;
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
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gv=`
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
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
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
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,ux=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jx=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,vy=`#if DEPTH_PACKING == 3200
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
}`,xy=`#define DISTANCE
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
}`,yy=`#define DISTANCE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Iy=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,Uy=`#define PHONG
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
}`,Ny=`#define STANDARD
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
}`,Oy=`#define STANDARD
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
}`,Fy=`#define TOON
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
}`,By=`#define TOON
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
}`,zy=`uniform float size;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:fv,alphahash_pars_fragment:dv,alphamap_fragment:pv,alphamap_pars_fragment:mv,alphatest_fragment:gv,alphatest_pars_fragment:_v,aomap_fragment:vv,aomap_pars_fragment:xv,batching_pars_vertex:yv,batching_vertex:Mv,begin_vertex:Sv,beginnormal_vertex:Ev,bsdfs:bv,iridescence_fragment:wv,bumpmap_pars_fragment:Tv,clipping_planes_fragment:Av,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:Rv,clipping_planes_vertex:Pv,color_fragment:Lv,color_pars_fragment:Iv,color_pars_vertex:Dv,color_vertex:Uv,common:Nv,cube_uv_reflection_fragment:Ov,defaultnormal_vertex:Fv,displacementmap_pars_vertex:Bv,displacementmap_vertex:zv,emissivemap_fragment:kv,emissivemap_pars_fragment:Hv,colorspace_fragment:Vv,colorspace_pars_fragment:Gv,envmap_fragment:Wv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:qv,envmap_pars_vertex:Yv,envmap_physical_pars_fragment:sx,envmap_vertex:Kv,fog_vertex:$v,fog_pars_vertex:jv,fog_fragment:Zv,fog_pars_fragment:Jv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:tx,lights_lambert_fragment:ex,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ox,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:ux,lights_fragment_begin:hx,lights_fragment_maps:fx,lights_fragment_end:dx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:_x,map_fragment:vx,map_pars_fragment:xx,map_particle_fragment:yx,map_particle_pars_fragment:Mx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:Ex,morphinstance_vertex:bx,morphcolor_vertex:wx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Cx,normal_fragment_begin:Rx,normal_fragment_maps:Px,normal_pars_fragment:Lx,normal_pars_vertex:Ix,normal_vertex:Dx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Bx,opaque_fragment:zx,packing:kx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Gx,dithering_pars_fragment:Wx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Kx,shadowmap_vertex:$x,shadowmask_pars_fragment:jx,skinbase_vertex:Zx,skinning_pars_vertex:Jx,skinning_vertex:Qx,skinnormal_vertex:ty,specularmap_fragment:ey,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:uy,background_vert:hy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:_y,depth_frag:vy,distanceRGBA_vert:xy,distanceRGBA_frag:yy,equirect_vert:My,equirect_frag:Sy,linedashed_vert:Ey,linedashed_frag:by,meshbasic_vert:wy,meshbasic_frag:Ty,meshlambert_vert:Ay,meshlambert_frag:Cy,meshmatcap_vert:Ry,meshmatcap_frag:Py,meshnormal_vert:Ly,meshnormal_frag:Iy,meshphong_vert:Dy,meshphong_frag:Uy,meshphysical_vert:Ny,meshphysical_frag:Oy,meshtoon_vert:Fy,meshtoon_frag:By,points_vert:zy,points_frag:ky,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:Wy},Mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},kn={basic:{uniforms:$e([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:$e([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:$e([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:$e([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:$e([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:$e([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:$e([Mt.points,Mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:$e([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:$e([Mt.common,Mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:$e([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:$e([Mt.sprite,Mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:$e([Mt.common,Mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:$e([Mt.lights,Mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};kn.physical={uniforms:$e([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const To={r:0,b:0,g:0},Wi=new Nn,Xy=new ue;function qy(n,t,e,i,s,r,o){const a=new Kt(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function _(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function g(E){let v=!1;const M=_(E);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,v){const M=_(v);M&&(M.isCubeTexture||M.mapping===Da)?(u===void 0&&(u=new Zt(new di(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:js(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Wi.copy(v.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(Wi)),u.material.toneMapped=oe.getTransfer(M.colorSpace)!==_e,(h!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Zt(new Zs(2,2),new Ui({name:"BackgroundMaterial",uniforms:js(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(To,Tp(n)),i.buffers.color.setClear(To.r,To.g,To.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:g,addToRenderList:m}}function Yy(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(x,w,K,Y,Q){let it=!1;const N=h(Y,K,w);r!==N&&(r=N,c(r.object)),it=d(x,Y,K,Q),it&&_(x,Y,K,Q),Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,M(x,w,K,Y),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,w,K){const Y=K.wireframe===!0;let Q=i[x.id];Q===void 0&&(Q={},i[x.id]=Q);let it=Q[w.id];it===void 0&&(it={},Q[w.id]=it);let N=it[Y];return N===void 0&&(N=f(l()),it[Y]=N),N}function f(x){const w=[],K=[],Y=[];for(let Q=0;Q<e;Q++)w[Q]=0,K[Q]=0,Y[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:K,attributeDivisors:Y,object:x,attributes:{},index:null}}function d(x,w,K,Y){const Q=r.attributes,it=w.attributes;let N=0;const ot=K.getAttributes();for(const X in ot)if(ot[X].location>=0){const xt=Q[X];let vt=it[X];if(vt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor)),xt===void 0||xt.attribute!==vt||vt&&xt.data!==vt.data)return!0;N++}return r.attributesNum!==N||r.index!==Y}function _(x,w,K,Y){const Q={},it=w.attributes;let N=0;const ot=K.getAttributes();for(const X in ot)if(ot[X].location>=0){let xt=it[X];xt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(xt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(xt=x.instanceColor));const vt={};vt.attribute=xt,xt&&xt.data&&(vt.data=xt.data),Q[X]=vt,N++}r.attributes=Q,r.attributesNum=N,r.index=Y}function g(){const x=r.newAttributes;for(let w=0,K=x.length;w<K;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){const K=r.newAttributes,Y=r.enabledAttributes,Q=r.attributeDivisors;K[x]=1,Y[x]===0&&(n.enableVertexAttribArray(x),Y[x]=1),Q[x]!==w&&(n.vertexAttribDivisor(x,w),Q[x]=w)}function E(){const x=r.newAttributes,w=r.enabledAttributes;for(let K=0,Y=w.length;K<Y;K++)w[K]!==x[K]&&(n.disableVertexAttribArray(K),w[K]=0)}function v(x,w,K,Y,Q,it,N){N===!0?n.vertexAttribIPointer(x,w,K,Q,it):n.vertexAttribPointer(x,w,K,Y,Q,it)}function M(x,w,K,Y){g();const Q=Y.attributes,it=K.getAttributes(),N=w.defaultAttributeValues;for(const ot in it){const X=it[ot];if(X.location>=0){let pt=Q[ot];if(pt===void 0&&(ot==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),ot==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor)),pt!==void 0){const xt=pt.normalized,vt=pt.itemSize,Ut=t.get(pt);if(Ut===void 0)continue;const Xt=Ut.buffer,st=Ut.type,ht=Ut.bytesPerElement,yt=st===n.INT||st===n.UNSIGNED_INT||pt.gpuType===fu;if(pt.isInterleavedBufferAttribute){const mt=pt.data,Nt=mt.stride,Lt=pt.offset;if(mt.isInstancedInterleavedBuffer){for(let kt=0;kt<X.locationSize;kt++)p(X.location+kt,mt.meshPerAttribute);x.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let kt=0;kt<X.locationSize;kt++)m(X.location+kt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let kt=0;kt<X.locationSize;kt++)v(X.location+kt,vt/X.locationSize,st,xt,Nt*ht,(Lt+vt/X.locationSize*kt)*ht,yt)}else{if(pt.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt,pt.meshPerAttribute);x.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let mt=0;mt<X.locationSize;mt++)v(X.location+mt,vt/X.locationSize,st,xt,vt*ht,vt/X.locationSize*mt*ht,yt)}}else if(N!==void 0){const xt=N[ot];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(X.location,xt);break;case 3:n.vertexAttrib3fv(X.location,xt);break;case 4:n.vertexAttrib4fv(X.location,xt);break;default:n.vertexAttrib1fv(X.location,xt)}}}}E()}function L(){D();for(const x in i){const w=i[x];for(const K in w){const Y=w[K];for(const Q in Y)u(Y[Q].object),delete Y[Q];delete w[K]}delete i[x]}}function P(x){if(i[x.id]===void 0)return;const w=i[x.id];for(const K in w){const Y=w[K];for(const Q in Y)u(Y[Q].object),delete Y[Q];delete w[K]}delete i[x.id]}function R(x){for(const w in i){const K=i[w];if(K[x.id]===void 0)continue;const Y=K[x.id];for(const Q in Y)u(Y[Q].object),delete Y[Q];delete K[x.id]}}function D(){J(),o=!0,r!==s&&(r=s,c(r.object))}function J(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:J,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:E}}function Ky(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)o(c[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g];for(let g=0;g<f.length;g++)e.update(_,i,f[g])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $y(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Rn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const D=R===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==fi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gn&&!D)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const R=t.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:L,maxSamples:P}}function jy(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new wi,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const E=r?0:i,v=E*4;let M=p.clippingState||null;l.value=M,M=u(_,f,v,d);for(let L=0;L!==v;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=d+g*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=d;v!==g;++v,M+=4)o.copy(h[v]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Zy(n){let t=new WeakMap;function e(o,a){return a===uc?o.mapping=qs:a===hc&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===uc||a===hc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Rp(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class bu extends Ap{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fs=4,Kh=[.125,.215,.35,.446,.526,.582],ji=20,Tl=new bu,$h=new Kt;let Al=null,Cl=0,Rl=0,Pl=!1;const Yi=(1+Math.sqrt(5))/2,As=1/Yi,jh=[new U(-Yi,As,0),new U(Yi,As,0),new U(-As,0,Yi),new U(As,0,Yi),new U(0,Yi,-As),new U(0,Yi,As),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Zh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,Cl,Rl),this._renderer.xr.enabled=Pl,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:jr,format:Rn,colorSpace:Ni,depthBuffer:!1},s=Jh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jy(r)),this._blurMaterial=Qy(r,t,e)}return s}_compileMaterial(t){const e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Tl)}_sceneToCubeUV(t,e,i,s){const a=new gn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor($h),u.toneMapping=Pi,u.autoClear=!1;const d=new tn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),_=new Zt(new di,d);let g=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy($h),g=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const v=this._cubeSize;Ao(s,E*v,p>2?v:0,v,v),u.setRenderTarget(s),g&&u.render(_,a),u.render(t,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ao(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Tl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jh[(s-r-1)%jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Zt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ji-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const p=[];let E=0;for(let R=0;R<ji;++R){const D=R/g,J=Math.exp(-D*D/2);p.push(J),R===0?E+=J:R<m&&(E+=2*J)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-i;const M=this._sizeLods[s],L=3*M*(s>v-Fs?s-v+Fs:0),P=4*(this._cubeSize-M);Ao(e,L,P,3*M,2*M),l.setRenderTarget(e),l.render(h,Tl)}}function Jy(n){const t=[],e=[],i=[];let s=n;const r=n-Fs+1+Kh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Fs?l=Kh[o-n+Fs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,g=3,m=2,p=1,E=new Float32Array(g*_*d),v=new Float32Array(m*_*d),M=new Float32Array(p*_*d);for(let P=0;P<d;P++){const R=P%3*2/3-1,D=P>2?0:-1,J=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];E.set(J,g*_*P),v.set(f,m*_*P);const x=[P,P,P,P,P,P];M.set(x,p*_*P)}const L=new Te;L.setAttribute("position",new xn(E,g)),L.setAttribute("uv",new xn(v,m)),L.setAttribute("faceIndex",new xn(M,p)),t.push(L),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jh(n,t,e){const i=new as(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qy(n,t,e){const i=new Float32Array(ji),s=new U(0,1,0);return new Ui({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Qh(){return new Ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function tf(){return new Ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function tM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===uc||l===hc,u=l===qs||l===Ys;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Zh(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Zh(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function eM(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Zo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nM(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const _ in f)t.update(f[_],n.ARRAY_BUFFER);const d=h.morphAttributes;for(const _ in d){const g=d[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(h){const f=[],d=h.index,_=h.attributes.position;let g=0;if(d!==null){const E=d.array;g=d.version;for(let v=0,M=E.length;v<M;v+=3){const L=E[v+0],P=E[v+1],R=E[v+2];f.push(L,P,P,R,R,L)}}else if(_!==void 0){const E=_.array;g=_.version;for(let v=0,M=E.length/3-1;v<M;v+=3){const L=v+0,P=v+1,R=v+2;f.push(L,P,P,R,R,L)}}else return;const m=new(yp(f)?wp:bp)(f,1);m.version=g;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function iM(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,_){_!==0&&(n.drawElementsInstanced(i,d,r,f*o,_),e.update(d,i,_))}function u(f,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];e.update(m,i,1)}function h(f,d,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,_);let p=0;for(let E=0;E<_;E++)p+=d[E];for(let E=0;E<g.length;E++)e.update(p,i,g[E])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function rM(n,t,e){const i=new WeakMap,s=new Se;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let J=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",J)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let v=0;d===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let M=a.attributes.position.count*v,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const P=new Float32Array(M*L*4*h),R=new Sp(P,M,L,h);R.type=Gn,R.needsUpdate=!0;const D=v*4;for(let x=0;x<h;x++){const w=m[x],K=p[x],Y=E[x],Q=M*L*4*x;for(let it=0;it<w.count;it++){const N=it*D;d===!0&&(s.fromBufferAttribute(w,it),P[Q+N+0]=s.x,P[Q+N+1]=s.y,P[Q+N+2]=s.z,P[Q+N+3]=0),_===!0&&(s.fromBufferAttribute(K,it),P[Q+N+4]=s.x,P[Q+N+5]=s.y,P[Q+N+6]=s.z,P[Q+N+7]=0),g===!0&&(s.fromBufferAttribute(Y,it),P[Q+N+8]=s.x,P[Q+N+9]=s.y,P[Q+N+10]=s.z,P[Q+N+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new dt(M,L)},i.set(a,f),a.addEventListener("dispose",J)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function oM(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Lp extends Xe{constructor(t,e,i,s,r,o,a,l,c,u=ks){if(u!==ks&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ks&&(i=os),i===void 0&&u===$s&&(i=Ks),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ip=new Xe,ef=new Lp(1,1),Dp=new Sp,Up=new Y_,Np=new Cp,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function tr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function aM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function cM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function uM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function hM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;af.set(i),n.uniformMatrix2fv(this.addr,!1,af),De(e,i)}}function fM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;of.set(i),n.uniformMatrix3fv(this.addr,!1,of),De(e,i)}}function dM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;rf.set(i),n.uniformMatrix4fv(this.addr,!1,rf),De(e,i)}}function pM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function gM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function _M(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function vM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function yM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function MM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function SM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ef.compareFunction=xp,r=ef):r=Ip,e.setTexture2D(t||r,s)}function EM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Up,s)}function bM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Np,s)}function wM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dp,s)}function TM(n){switch(n){case 5126:return aM;case 35664:return lM;case 35665:return cM;case 35666:return uM;case 35674:return hM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return _M;case 5125:return vM;case 36294:return xM;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return wM}}function AM(n,t){n.uniform1fv(this.addr,t)}function CM(n,t){const e=tr(t,this.size,2);n.uniform2fv(this.addr,e)}function RM(n,t){const e=tr(t,this.size,3);n.uniform3fv(this.addr,e)}function PM(n,t){const e=tr(t,this.size,4);n.uniform4fv(this.addr,e)}function LM(n,t){const e=tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function IM(n,t){const e=tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function DM(n,t){const e=tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function UM(n,t){n.uniform1iv(this.addr,t)}function NM(n,t){n.uniform2iv(this.addr,t)}function OM(n,t){n.uniform3iv(this.addr,t)}function FM(n,t){n.uniform4iv(this.addr,t)}function BM(n,t){n.uniform1uiv(this.addr,t)}function zM(n,t){n.uniform2uiv(this.addr,t)}function kM(n,t){n.uniform3uiv(this.addr,t)}function HM(n,t){n.uniform4uiv(this.addr,t)}function VM(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ip,r[o])}function GM(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Up,r[o])}function WM(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Np,r[o])}function XM(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dp,r[o])}function qM(n){switch(n){case 5126:return AM;case 35664:return CM;case 35665:return RM;case 35666:return PM;case 35674:return LM;case 35675:return IM;case 35676:return DM;case 5124:case 35670:return UM;case 35667:case 35671:return NM;case 35668:case 35672:return OM;case 35669:case 35673:return FM;case 5125:return BM;case 36294:return zM;case 36295:return kM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}class YM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=TM(e.type)}}class KM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qM(e.type)}}class $M{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function lf(n,t){n.seq.push(t),n.map[t.id]=t}function jM(n,t,e){const i=n.name,s=i.length;for(Ll.lastIndex=0;;){const r=Ll.exec(i),o=Ll.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lf(e,c===void 0?new YM(a,n,t):new KM(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new $M(a),lf(e,h)),e=h}}}class Jo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jM(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function cf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ZM=37297;let JM=0;function QM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function tS(n){const t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(n);let i;switch(t===e?i="":t===pa&&e===da?i="LinearDisplayP3ToLinearSRGB":t===da&&e===pa&&(i="LinearSRGBToLinearDisplayP3"),n){case Ni:case Ua:return[i,"LinearTransferOETF"];case mn:case xu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function uf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+QM(n.getShaderSource(t),o)}else return s}function eS(n,t){const e=tS(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function nS(n,t){let e;switch(t){case i_:e="Linear";break;case s_:e="Reinhard";break;case r_:e="Cineon";break;case ap:e="ACESFilmic";break;case a_:e="AgX";break;case l_:e="Neutral";break;case o_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Co=new U;function iS(){oe.getLuminanceCoefficients(Co);const n=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function rS(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function oS(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xr(n){return n!==""}function hf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const aS=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(n){return n.replace(aS,cS)}const lS=new Map;function cS(n,t){let e=qt[t];if(e===void 0){const i=lS.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const uS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(uS,hS)}function hS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function fS(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function dS(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pS(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function mS(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case op:t="ENVMAP_BLENDING_MULTIPLY";break;case e_:t="ENVMAP_BLENDING_MIX";break;case n_:t="ENVMAP_BLENDING_ADD";break}return t}function gS(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _S(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=fS(e),c=dS(e),u=pS(e),h=mS(e),f=gS(e),d=sS(e),_=rS(r),g=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xr).join(`
`),p.length>0&&(p+=`
`)):(m=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),p=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?nS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,eS("linearToOutputTexel",e.outputColorSpace),iS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=kc(o),o=hf(o,e),o=ff(o,e),a=kc(a),a=hf(a,e),a=ff(a,e),o=df(o),a=df(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=E+m+o,M=E+p+a,L=cf(s,s.VERTEX_SHADER,v),P=cf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,L),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(w){if(n.debug.checkShaderErrors){const K=s.getProgramInfoLog(g).trim(),Y=s.getShaderInfoLog(L).trim(),Q=s.getShaderInfoLog(P).trim();let it=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(it=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,L,P);else{const ot=uf(s,L,"vertex"),X=uf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+K+`
`+ot+`
`+X)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Y===""||Q==="")&&(N=!1);N&&(w.diagnostics={runnable:it,programLog:K,vertexShader:{log:Y,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(L),s.deleteShader(P),D=new Jo(s,g),J=oS(s,g)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let J;this.getAttributes=function(){return J===void 0&&R(this),J};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,ZM)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=JM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=P,this}let vS=0;class xS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new yS(t),e.set(t,i)),i}}class yS{constructor(t){this.id=vS++,this.code=t,this.usedTimes=0}}function MS(n,t,e,i,s,r,o){const a=new Su,l=new xS,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let _=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,K,Y,Q){const it=Y.fog,N=Q.geometry,ot=x.isMeshStandardMaterial?Y.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||ot),pt=X&&X.mapping===Da?X.image.height:null,xt=g[x.type];x.precision!==null&&(_=s.getMaxPrecision(x.precision),_!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",_,"instead."));const vt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ut=vt!==void 0?vt.length:0;let Xt=0;N.morphAttributes.position!==void 0&&(Xt=1),N.morphAttributes.normal!==void 0&&(Xt=2),N.morphAttributes.color!==void 0&&(Xt=3);let st,ht,yt,mt;if(xt){const Qe=kn[xt];st=Qe.vertexShader,ht=Qe.fragmentShader}else st=x.vertexShader,ht=x.fragmentShader,l.update(x),yt=l.getVertexShaderID(x),mt=l.getFragmentShaderID(x);const Nt=n.getRenderTarget(),Lt=Q.isInstancedMesh===!0,kt=Q.isBatchedMesh===!0,C=!!x.map,A=!!x.matcap,S=!!X,k=!!x.aoMap,F=!!x.lightMap,O=!!x.bumpMap,q=!!x.normalMap,nt=!!x.displacementMap,j=!!x.emissiveMap,b=!!x.metalnessMap,y=!!x.roughnessMap,I=x.anisotropy>0,H=x.clearcoat>0,$=x.dispersion>0,Z=x.iridescence>0,ft=x.sheen>0,G=x.transmission>0,z=I&&!!x.anisotropyMap,St=H&&!!x.clearcoatMap,lt=H&&!!x.clearcoatNormalMap,at=H&&!!x.clearcoatRoughnessMap,Ct=Z&&!!x.iridescenceMap,Ot=Z&&!!x.iridescenceThicknessMap,gt=ft&&!!x.sheenColorMap,zt=ft&&!!x.sheenRoughnessMap,Ft=!!x.specularMap,ae=!!x.specularColorMap,B=!!x.specularIntensityMap,Tt=G&&!!x.transmissionMap,rt=G&&!!x.thicknessMap,ct=!!x.gradientMap,bt=!!x.alphaMap,At=x.alphaTest>0,Qt=!!x.alphaHash,Ae=!!x.extensions;let Je=Pi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(Je=n.toneMapping);const te={shaderID:xt,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:ht,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:_,batching:kt,batchingColor:kt&&Q._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&Q.instanceColor!==null,instancingMorph:Lt&&Q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Ni,alphaToCoverage:!!x.alphaToCoverage,map:C,matcap:A,envMap:S,envMapMode:S&&X.mapping,envMapCubeUVHeight:pt,aoMap:k,lightMap:F,bumpMap:O,normalMap:q,displacementMap:d&&nt,emissiveMap:j,normalMapObjectSpace:q&&x.normalMapType===f_,normalMapTangentSpace:q&&x.normalMapType===vp,metalnessMap:b,roughnessMap:y,anisotropy:I,anisotropyMap:z,clearcoat:H,clearcoatMap:St,clearcoatNormalMap:lt,clearcoatRoughnessMap:at,dispersion:$,iridescence:Z,iridescenceMap:Ct,iridescenceThicknessMap:Ot,sheen:ft,sheenColorMap:gt,sheenRoughnessMap:zt,specularMap:Ft,specularColorMap:ae,specularIntensityMap:B,transmission:G,transmissionMap:Tt,thicknessMap:rt,gradientMap:ct,opaque:x.transparent===!1&&x.blending===is&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:At,alphaHash:Qt,combine:x.combine,mapUv:C&&m(x.map.channel),aoMapUv:k&&m(x.aoMap.channel),lightMapUv:F&&m(x.lightMap.channel),bumpMapUv:O&&m(x.bumpMap.channel),normalMapUv:q&&m(x.normalMap.channel),displacementMapUv:nt&&m(x.displacementMap.channel),emissiveMapUv:j&&m(x.emissiveMap.channel),metalnessMapUv:b&&m(x.metalnessMap.channel),roughnessMapUv:y&&m(x.roughnessMap.channel),anisotropyMapUv:z&&m(x.anisotropyMap.channel),clearcoatMapUv:St&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:lt&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:zt&&m(x.sheenRoughnessMap.channel),specularMapUv:Ft&&m(x.specularMap.channel),specularColorMapUv:ae&&m(x.specularColorMap.channel),specularIntensityMapUv:B&&m(x.specularIntensityMap.channel),transmissionMapUv:Tt&&m(x.transmissionMap.channel),thicknessMapUv:rt&&m(x.thicknessMap.channel),alphaMapUv:bt&&m(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(q||I),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!N.attributes.uv&&(C||bt),fog:!!it,useFog:x.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:Q.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&K.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:C&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ae&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&x.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function E(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const K in x.defines)w.push(K),w.push(x.defines[K]);return x.isRawShaderMaterial===!1&&(v(w,x),M(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function M(x,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),x.push(a.mask)}function L(x){const w=g[x.type];let K;if(w){const Y=kn[w];K=rv.clone(Y.uniforms)}else K=x.uniforms;return K}function P(x,w){let K;for(let Y=0,Q=u.length;Y<Q;Y++){const it=u[Y];if(it.cacheKey===w){K=it,++K.usedTimes;break}}return K===void 0&&(K=new _S(n,w,x,r),u.push(K)),K}function R(x){if(--x.usedTimes===0){const w=u.indexOf(x);u[w]=u[u.length-1],u.pop(),x.destroy()}}function D(x){l.remove(x)}function J(){l.dispose()}return{getParameters:p,getProgramCacheKey:E,getUniforms:L,acquireProgram:P,releaseProgram:R,releaseShaderCache:D,programs:u,dispose:J}}function SS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ES(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,_,g,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function a(h,f,d,_,g,m){const p=o(h,f,d,_,g,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,_,g,m){const p=o(h,f,d,_,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||ES),i.length>1&&i.sort(f||mf),s.length>1&&s.sort(f||mf)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function bS(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new gf,n.set(i,[o])):s>=r.length?(o=new gf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function wS(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Kt};break;case"SpotLight":e={position:new U,direction:new U,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function TS(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let AS=0;function CS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function RS(n){const t=new wS,e=TS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new ue,o=new ue;function a(c){let u=0,h=0,f=0;for(let J=0;J<9;J++)i.probe[J].set(0,0,0);let d=0,_=0,g=0,m=0,p=0,E=0,v=0,M=0,L=0,P=0,R=0;c.sort(CS);for(let J=0,x=c.length;J<x;J++){const w=c[J],K=w.color,Y=w.intensity,Q=w.distance,it=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=K.r*Y,h+=K.g*Y,f+=K.b*Y;else if(w.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(w.sh.coefficients[N],Y);R++}else if(w.isDirectionalLight){const N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ot=w.shadow,X=e.get(w);X.shadowIntensity=ot.intensity,X.shadowBias=ot.bias,X.shadowNormalBias=ot.normalBias,X.shadowRadius=ot.radius,X.shadowMapSize=ot.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=it,i.directionalShadowMatrix[d]=w.shadow.matrix,E++}i.directional[d]=N,d++}else if(w.isSpotLight){const N=t.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(K).multiplyScalar(Y),N.distance=Q,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,i.spot[g]=N;const ot=w.shadow;if(w.map&&(i.spotLightMap[L]=w.map,L++,ot.updateMatrices(w),w.castShadow&&P++),i.spotLightMatrix[g]=ot.matrix,w.castShadow){const X=e.get(w);X.shadowIntensity=ot.intensity,X.shadowBias=ot.bias,X.shadowNormalBias=ot.normalBias,X.shadowRadius=ot.radius,X.shadowMapSize=ot.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=it,M++}g++}else if(w.isRectAreaLight){const N=t.get(w);N.color.copy(K).multiplyScalar(Y),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=N,m++}else if(w.isPointLight){const N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){const ot=w.shadow,X=e.get(w);X.shadowIntensity=ot.intensity,X.shadowBias=ot.bias,X.shadowNormalBias=ot.normalBias,X.shadowRadius=ot.radius,X.shadowMapSize=ot.mapSize,X.shadowCameraNear=ot.camera.near,X.shadowCameraFar=ot.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=it,i.pointShadowMatrix[_]=w.shadow.matrix,v++}i.point[_]=N,_++}else if(w.isHemisphereLight){const N=t.get(w);N.skyColor.copy(w.color).multiplyScalar(Y),N.groundColor.copy(w.groundColor).multiplyScalar(Y),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==d||D.pointLength!==_||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==E||D.numPointShadows!==v||D.numSpotShadows!==M||D.numSpotMaps!==L||D.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+L-P,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,D.directionalLength=d,D.pointLength=_,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=E,D.numPointShadows=v,D.numSpotShadows=M,D.numSpotMaps=L,D.numLightProbes=R,i.version=AS++)}function l(c,u){let h=0,f=0,d=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const v=c[p];if(v.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(v.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function _f(n){const t=new RS(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function PS(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new _f(n),t.set(s,[a])):r>=o.length?(a=new _f(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class LS extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class IS extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const DS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,US=`uniform sampler2D shadow_pass;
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
}`;function NS(n,t,e){let i=new Eu;const s=new dt,r=new dt,o=new Se,a=new LS({depthPacking:h_}),l=new IS,c={},u=e.maxTextureSize,h={[Di]:sn,[sn]:Di,[en]:en},f=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:DS,fragmentShader:US}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new Te;_.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Zt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sp;let p=this.type;this.render=function(P,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const J=n.getRenderTarget(),x=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Ri),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const Y=p!==si&&this.type===si,Q=p===si&&this.type!==si;for(let it=0,N=P.length;it<N;it++){const ot=P[it],X=ot.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const pt=X.getFrameExtents();if(s.multiply(pt),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,X.mapSize.y=r.y)),X.map===null||Y===!0||Q===!0){const vt=this.type!==si?{minFilter:nn,magFilter:nn}:{};X.map!==null&&X.map.dispose(),X.map=new as(s.x,s.y,vt),X.map.texture.name=ot.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const xt=X.getViewportCount();for(let vt=0;vt<xt;vt++){const Ut=X.getViewport(vt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),K.viewport(o),X.updateMatrices(ot,vt),i=X.getFrustum(),M(R,D,X.camera,ot,this.type)}X.isPointLightShadow!==!0&&this.type===si&&E(X,D),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(J,x,w)};function E(P,R){const D=t.update(g);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new as(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(R,null,D,f,g,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(R,null,D,d,g,null)}function v(P,R,D,J){let x=null;const w=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(w!==void 0)x=w;else if(x=D.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const K=x.uuid,Y=R.uuid;let Q=c[K];Q===void 0&&(Q={},c[K]=Q);let it=Q[Y];it===void 0&&(it=x.clone(),Q[Y]=it,R.addEventListener("dispose",L)),x=it}if(x.visible=R.visible,x.wireframe=R.wireframe,J===si?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:h[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const K=n.properties.get(x);K.light=D}return x}function M(P,R,D,J,x){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===si)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);const Y=t.update(P),Q=P.material;if(Array.isArray(Q)){const it=Y.groups;for(let N=0,ot=it.length;N<ot;N++){const X=it[N],pt=Q[X.materialIndex];if(pt&&pt.visible){const xt=v(P,pt,J,x);P.onBeforeShadow(n,P,R,D,Y,xt,X),n.renderBufferDirect(D,null,Y,xt,P,X),P.onAfterShadow(n,P,R,D,Y,xt,X)}}}else if(Q.visible){const it=v(P,Q,J,x);P.onBeforeShadow(n,P,R,D,Y,it,null),n.renderBufferDirect(D,null,Y,it,P,null),P.onAfterShadow(n,P,R,D,Y,it,null)}}const K=P.children;for(let Y=0,Q=K.length;Y<Q;Y++)M(K[Y],R,D,J,x)}function L(P){P.target.removeEventListener("dispose",L);for(const D in c){const J=c[D],x=P.target.uuid;x in J&&(J[x].dispose(),delete J[x])}}}const OS={[ic]:sc,[rc]:lc,[oc]:cc,[Xs]:ac,[sc]:ic,[lc]:rc,[cc]:oc,[ac]:Xs};function FS(n){function t(){let B=!1;const Tt=new Se;let rt=null;const ct=new Se(0,0,0,0);return{setMask:function(bt){rt!==bt&&!B&&(n.colorMask(bt,bt,bt,bt),rt=bt)},setLocked:function(bt){B=bt},setClear:function(bt,At,Qt,Ae,Je){Je===!0&&(bt*=Ae,At*=Ae,Qt*=Ae),Tt.set(bt,At,Qt,Ae),ct.equals(Tt)===!1&&(n.clearColor(bt,At,Qt,Ae),ct.copy(Tt))},reset:function(){B=!1,rt=null,ct.set(-1,0,0,0)}}}function e(){let B=!1,Tt=!1,rt=null,ct=null,bt=null;return{setReversed:function(At){Tt=At},setTest:function(At){At?yt(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(At){rt!==At&&!B&&(n.depthMask(At),rt=At)},setFunc:function(At){if(Tt&&(At=OS[At]),ct!==At){switch(At){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=At}},setLocked:function(At){B=At},setClear:function(At){bt!==At&&(n.clearDepth(At),bt=At)},reset:function(){B=!1,rt=null,ct=null,bt=null}}}function i(){let B=!1,Tt=null,rt=null,ct=null,bt=null,At=null,Qt=null,Ae=null,Je=null;return{setTest:function(te){B||(te?yt(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(te){Tt!==te&&!B&&(n.stencilMask(te),Tt=te)},setFunc:function(te,Qe,Zn){(rt!==te||ct!==Qe||bt!==Zn)&&(n.stencilFunc(te,Qe,Zn),rt=te,ct=Qe,bt=Zn)},setOp:function(te,Qe,Zn){(At!==te||Qt!==Qe||Ae!==Zn)&&(n.stencilOp(te,Qe,Zn),At=te,Qt=Qe,Ae=Zn)},setLocked:function(te){B=te},setClear:function(te){Je!==te&&(n.clearStencil(te),Je=te)},reset:function(){B=!1,Tt=null,rt=null,ct=null,bt=null,At=null,Qt=null,Ae=null,Je=null}}}const s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,f=[],d=null,_=!1,g=null,m=null,p=null,E=null,v=null,M=null,L=null,P=new Kt(0,0,0),R=0,D=!1,J=null,x=null,w=null,K=null,Y=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let it=!1,N=0;const ot=n.getParameter(n.VERSION);ot.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(ot)[1]),it=N>=1):ot.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),it=N>=2);let X=null,pt={};const xt=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),Ut=new Se().fromArray(xt),Xt=new Se().fromArray(vt);function st(B,Tt,rt,ct){const bt=new Uint8Array(4),At=n.createTexture();n.bindTexture(B,At),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<rt;Qt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(Tt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return At}const ht={};ht[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),r.setFunc(Xs),F(!1),O(wh),yt(n.CULL_FACE),S(Ri);function yt(B){c[B]!==!0&&(n.enable(B),c[B]=!0)}function mt(B){c[B]!==!1&&(n.disable(B),c[B]=!1)}function Nt(B,Tt){return u[B]!==Tt?(n.bindFramebuffer(B,Tt),u[B]=Tt,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Tt),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Lt(B,Tt){let rt=f,ct=!1;if(B){rt=h.get(Tt),rt===void 0&&(rt=[],h.set(Tt,rt));const bt=B.textures;if(rt.length!==bt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Qt=bt.length;At<Qt;At++)rt[At]=n.COLOR_ATTACHMENT0+At;rt.length=bt.length,ct=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ct=!0);ct&&n.drawBuffers(rt)}function kt(B){return d!==B?(n.useProgram(B),d=B,!0):!1}const C={[$i]:n.FUNC_ADD,[B0]:n.FUNC_SUBTRACT,[z0]:n.FUNC_REVERSE_SUBTRACT};C[k0]=n.MIN,C[H0]=n.MAX;const A={[V0]:n.ZERO,[G0]:n.ONE,[W0]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[j0]:n.SRC_ALPHA_SATURATE,[K0]:n.DST_COLOR,[q0]:n.DST_ALPHA,[X0]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[$0]:n.ONE_MINUS_DST_COLOR,[Y0]:n.ONE_MINUS_DST_ALPHA,[Z0]:n.CONSTANT_COLOR,[J0]:n.ONE_MINUS_CONSTANT_COLOR,[Q0]:n.CONSTANT_ALPHA,[t_]:n.ONE_MINUS_CONSTANT_ALPHA};function S(B,Tt,rt,ct,bt,At,Qt,Ae,Je,te){if(B===Ri){_===!0&&(mt(n.BLEND),_=!1);return}if(_===!1&&(yt(n.BLEND),_=!0),B!==F0){if(B!==g||te!==D){if((m!==$i||v!==$i)&&(n.blendEquation(n.FUNC_ADD),m=$i,v=$i),te)switch(B){case is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ws:n.blendFunc(n.ONE,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ws:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}p=null,E=null,M=null,L=null,P.set(0,0,0),R=0,g=B,D=te}return}bt=bt||Tt,At=At||rt,Qt=Qt||ct,(Tt!==m||bt!==v)&&(n.blendEquationSeparate(C[Tt],C[bt]),m=Tt,v=bt),(rt!==p||ct!==E||At!==M||Qt!==L)&&(n.blendFuncSeparate(A[rt],A[ct],A[At],A[Qt]),p=rt,E=ct,M=At,L=Qt),(Ae.equals(P)===!1||Je!==R)&&(n.blendColor(Ae.r,Ae.g,Ae.b,Je),P.copy(Ae),R=Je),g=B,D=!1}function k(B,Tt){B.side===en?mt(n.CULL_FACE):yt(n.CULL_FACE);let rt=B.side===sn;Tt&&(rt=!rt),F(rt),B.blending===is&&B.transparent===!1?S(Ri):S(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);const ct=B.stencilWrite;o.setTest(ct),ct&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),nt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function F(B){J!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),J=B)}function O(B){B!==N0?(yt(n.CULL_FACE),B!==x&&(B===wh?n.cullFace(n.BACK):B===O0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),x=B}function q(B){B!==w&&(it&&n.lineWidth(B),w=B)}function nt(B,Tt,rt){B?(yt(n.POLYGON_OFFSET_FILL),(K!==Tt||Y!==rt)&&(n.polygonOffset(Tt,rt),K=Tt,Y=rt)):mt(n.POLYGON_OFFSET_FILL)}function j(B){B?yt(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function b(B){B===void 0&&(B=n.TEXTURE0+Q-1),X!==B&&(n.activeTexture(B),X=B)}function y(B,Tt,rt){rt===void 0&&(X===null?rt=n.TEXTURE0+Q-1:rt=X);let ct=pt[rt];ct===void 0&&(ct={type:void 0,texture:void 0},pt[rt]=ct),(ct.type!==B||ct.texture!==Tt)&&(X!==rt&&(n.activeTexture(rt),X=rt),n.bindTexture(B,Tt||ht[B]),ct.type=B,ct.texture=Tt)}function I(){const B=pt[X];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function H(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(B){Ut.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ut.copy(B))}function gt(B){Xt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Xt.copy(B))}function zt(B,Tt){let rt=l.get(Tt);rt===void 0&&(rt=new WeakMap,l.set(Tt,rt));let ct=rt.get(B);ct===void 0&&(ct=n.getUniformBlockIndex(Tt,B.name),rt.set(B,ct))}function Ft(B,Tt){const ct=l.get(Tt).get(B);a.get(Tt)!==ct&&(n.uniformBlockBinding(Tt,ct,B.__bindingPointIndex),a.set(Tt,ct))}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},X=null,pt={},u={},h=new WeakMap,f=[],d=null,_=!1,g=null,m=null,p=null,E=null,v=null,M=null,L=null,P=new Kt(0,0,0),R=0,D=!1,J=null,x=null,w=null,K=null,Y=null,Ut.set(0,0,n.canvas.width,n.canvas.height),Xt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:yt,disable:mt,bindFramebuffer:Nt,drawBuffers:Lt,useProgram:kt,setBlending:S,setMaterial:k,setFlipSided:F,setCullFace:O,setLineWidth:q,setPolygonOffset:nt,setScissorTest:j,activeTexture:b,bindTexture:y,unbindTexture:I,compressedTexImage2D:H,compressedTexImage3D:$,texImage2D:at,texImage3D:Ct,updateUBOMapping:zt,uniformBlockBinding:Ft,texStorage2D:St,texStorage3D:lt,texSubImage2D:Z,texSubImage3D:ft,compressedTexSubImage2D:G,compressedTexSubImage3D:z,scissor:Ot,viewport:gt,reset:ae}}function vf(n,t,e,i){const s=BS(i);switch(e){case fp:return n*t;case pp:return n*t;case mp:return n*t*2;case mu:return n*t/s.components*s.byteLength;case gu:return n*t/s.components*s.byteLength;case gp:return n*t*2/s.components*s.byteLength;case _u:return n*t*2/s.components*s.byteLength;case dp:return n*t*3/s.components*s.byteLength;case Rn:return n*t*4/s.components*s.byteLength;case vu:return n*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case mc:return Math.max(n,8)*Math.max(t,8)/2;case _c:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jo:case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _p:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function BS(n){switch(n){case fi:case cp:return{byteLength:1,components:1};case kr:case up:case jr:return{byteLength:2,components:1};case du:case pu:return{byteLength:2,components:4};case os:case fu:case Gn:return{byteLength:4,components:1};case hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function zS(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,y){return d?new OffscreenCanvas(b,y):ga("canvas")}function g(b,y,I){let H=1;const $=j(b);if(($.width>I||$.height>I)&&(H=I/Math.max($.width,$.height)),H<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Z=Math.floor(H*$.width),ft=Math.floor(H*$.height);h===void 0&&(h=_(Z,ft));const G=y?_(Z,ft):h;return G.width=Z,G.height=ft,G.getContext("2d").drawImage(b,0,0,Z,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Z+"x"+ft+")."),G}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function m(b){return b.generateMipmaps&&b.minFilter!==nn&&b.minFilter!==cn}function p(b){n.generateMipmap(b)}function E(b,y,I,H,$=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Z=y;if(y===n.RED&&(I===n.FLOAT&&(Z=n.R32F),I===n.HALF_FLOAT&&(Z=n.R16F),I===n.UNSIGNED_BYTE&&(Z=n.R8)),y===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.R8UI),I===n.UNSIGNED_SHORT&&(Z=n.R16UI),I===n.UNSIGNED_INT&&(Z=n.R32UI),I===n.BYTE&&(Z=n.R8I),I===n.SHORT&&(Z=n.R16I),I===n.INT&&(Z=n.R32I)),y===n.RG&&(I===n.FLOAT&&(Z=n.RG32F),I===n.HALF_FLOAT&&(Z=n.RG16F),I===n.UNSIGNED_BYTE&&(Z=n.RG8)),y===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.RG8UI),I===n.UNSIGNED_SHORT&&(Z=n.RG16UI),I===n.UNSIGNED_INT&&(Z=n.RG32UI),I===n.BYTE&&(Z=n.RG8I),I===n.SHORT&&(Z=n.RG16I),I===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),I===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),I===n.UNSIGNED_INT&&(Z=n.RGB32UI),I===n.BYTE&&(Z=n.RGB8I),I===n.SHORT&&(Z=n.RGB16I),I===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),I===n.UNSIGNED_INT&&(Z=n.RGBA32UI),I===n.BYTE&&(Z=n.RGBA8I),I===n.SHORT&&(Z=n.RGBA16I),I===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&I===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),y===n.RGBA){const ft=$?fa:oe.getTransfer(H);I===n.FLOAT&&(Z=n.RGBA32F),I===n.HALF_FLOAT&&(Z=n.RGBA16F),I===n.UNSIGNED_BYTE&&(Z=ft===_e?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(b,y){let I;return b?y===null||y===os||y===Ks?I=n.DEPTH24_STENCIL8:y===Gn?I=n.DEPTH32F_STENCIL8:y===kr&&(I=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===os||y===Ks?I=n.DEPTH_COMPONENT24:y===Gn?I=n.DEPTH_COMPONENT32F:y===kr&&(I=n.DEPTH_COMPONENT16),I}function M(b,y){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==nn&&b.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function L(b){const y=b.target;y.removeEventListener("dispose",L),R(y),y.isVideoTexture&&u.delete(y)}function P(b){const y=b.target;y.removeEventListener("dispose",P),J(y)}function R(b){const y=i.get(b);if(y.__webglInit===void 0)return;const I=b.source,H=f.get(I);if(H){const $=H[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&D(b),Object.keys(H).length===0&&f.delete(I)}i.remove(b)}function D(b){const y=i.get(b);n.deleteTexture(y.__webglTexture);const I=b.source,H=f.get(I);delete H[y.__cacheKey],o.memory.textures--}function J(b){const y=i.get(b);if(b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let $=0;$<y.__webglFramebuffer[H].length;$++)n.deleteFramebuffer(y.__webglFramebuffer[H][$]);else n.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)n.deleteFramebuffer(y.__webglFramebuffer[H]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const I=b.textures;for(let H=0,$=I.length;H<$;H++){const Z=i.get(I[H]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(I[H])}i.remove(b)}let x=0;function w(){x=0}function K(){const b=x;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),x+=1,b}function Y(b){const y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function Q(b,y){const I=i.get(b);if(b.isVideoTexture&&q(b),b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version){const H=b.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(I,b,y);return}}e.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+y)}function it(b,y){const I=i.get(b);if(b.version>0&&I.__version!==b.version){Xt(I,b,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+y)}function N(b,y){const I=i.get(b);if(b.version>0&&I.__version!==b.version){Xt(I,b,y);return}e.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+y)}function ot(b,y){const I=i.get(b);if(b.version>0&&I.__version!==b.version){st(I,b,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+y)}const X={[ha]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[fc]:n.MIRRORED_REPEAT},pt={[nn]:n.NEAREST,[c_]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[sl]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},xt={[d_]:n.NEVER,[x_]:n.ALWAYS,[p_]:n.LESS,[xp]:n.LEQUAL,[m_]:n.EQUAL,[v_]:n.GEQUAL,[g_]:n.GREATER,[__]:n.NOTEQUAL};function vt(b,y){if(y.type===Gn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===sl||y.magFilter===ao||y.magFilter===Qi||y.minFilter===cn||y.minFilter===sl||y.minFilter===ao||y.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,X[y.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,X[y.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,X[y.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,pt[y.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,pt[y.minFilter]),y.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==ao&&y.minFilter!==Qi||y.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ut(b,y){let I=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",L));const H=y.source;let $=f.get(H);$===void 0&&($={},f.set(H,$));const Z=Y(y);if(Z!==b.__cacheKey){$[Z]===void 0&&($[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,I=!0),$[Z].usedTimes++;const ft=$[b.__cacheKey];ft!==void 0&&($[b.__cacheKey].usedTimes--,ft.usedTimes===0&&D(y)),b.__cacheKey=Z,b.__webglTexture=$[Z].texture}return I}function Xt(b,y,I){let H=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(H=n.TEXTURE_3D);const $=Ut(b,y),Z=y.source;e.bindTexture(H,b.__webglTexture,n.TEXTURE0+I);const ft=i.get(Z);if(Z.version!==ft.__version||$===!0){e.activeTexture(n.TEXTURE0+I);const G=oe.getPrimaries(oe.workingColorSpace),z=y.colorSpace===Ti?null:oe.getPrimaries(y.colorSpace),St=y.colorSpace===Ti||G===z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let lt=g(y.image,!1,s.maxTextureSize);lt=nt(y,lt);const at=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type);let Ot=E(y.internalFormat,at,Ct,y.colorSpace,y.isVideoTexture);vt(H,y);let gt;const zt=y.mipmaps,Ft=y.isVideoTexture!==!0,ae=ft.__version===void 0||$===!0,B=Z.dataReady,Tt=M(y,lt);if(y.isDepthTexture)Ot=v(y.format===$s,y.type),ae&&(Ft?e.texStorage2D(n.TEXTURE_2D,1,Ot,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Ot,lt.width,lt.height,0,at,Ct,null));else if(y.isDataTexture)if(zt.length>0){Ft&&ae&&e.texStorage2D(n.TEXTURE_2D,Tt,Ot,zt[0].width,zt[0].height);for(let rt=0,ct=zt.length;rt<ct;rt++)gt=zt[rt],Ft?B&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,at,Ct,gt.data):e.texImage2D(n.TEXTURE_2D,rt,Ot,gt.width,gt.height,0,at,Ct,gt.data);y.generateMipmaps=!1}else Ft?(ae&&e.texStorage2D(n.TEXTURE_2D,Tt,Ot,lt.width,lt.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,at,Ct,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Ot,lt.width,lt.height,0,at,Ct,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ft&&ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ot,zt[0].width,zt[0].height,lt.depth);for(let rt=0,ct=zt.length;rt<ct;rt++)if(gt=zt[rt],y.format!==Rn)if(at!==null)if(Ft){if(B)if(y.layerUpdates.size>0){const bt=vf(gt.width,gt.height,y.format,y.type);for(const At of y.layerUpdates){const Qt=gt.data.subarray(At*bt/gt.data.BYTES_PER_ELEMENT,(At+1)*bt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,At,gt.width,gt.height,1,at,Qt,0,0)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,lt.depth,at,gt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Ot,gt.width,gt.height,lt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,lt.depth,at,Ct,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Ot,gt.width,gt.height,lt.depth,0,at,Ct,gt.data)}else{Ft&&ae&&e.texStorage2D(n.TEXTURE_2D,Tt,Ot,zt[0].width,zt[0].height);for(let rt=0,ct=zt.length;rt<ct;rt++)gt=zt[rt],y.format!==Rn?at!==null?Ft?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,at,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Ot,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?B&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,at,Ct,gt.data):e.texImage2D(n.TEXTURE_2D,rt,Ot,gt.width,gt.height,0,at,Ct,gt.data)}else if(y.isDataArrayTexture)if(Ft){if(ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ot,lt.width,lt.height,lt.depth),B)if(y.layerUpdates.size>0){const rt=vf(lt.width,lt.height,y.format,y.type);for(const ct of y.layerUpdates){const bt=lt.data.subarray(ct*rt/lt.data.BYTES_PER_ELEMENT,(ct+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,lt.width,lt.height,1,at,Ct,bt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,at,Ct,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,at,Ct,lt.data);else if(y.isData3DTexture)Ft?(ae&&e.texStorage3D(n.TEXTURE_3D,Tt,Ot,lt.width,lt.height,lt.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,at,Ct,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,at,Ct,lt.data);else if(y.isFramebufferTexture){if(ae)if(Ft)e.texStorage2D(n.TEXTURE_2D,Tt,Ot,lt.width,lt.height);else{let rt=lt.width,ct=lt.height;for(let bt=0;bt<Tt;bt++)e.texImage2D(n.TEXTURE_2D,bt,Ot,rt,ct,0,at,Ct,null),rt>>=1,ct>>=1}}else if(zt.length>0){if(Ft&&ae){const rt=j(zt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Ot,rt.width,rt.height)}for(let rt=0,ct=zt.length;rt<ct;rt++)gt=zt[rt],Ft?B&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,at,Ct,gt):e.texImage2D(n.TEXTURE_2D,rt,Ot,at,Ct,gt);y.generateMipmaps=!1}else if(Ft){if(ae){const rt=j(lt);e.texStorage2D(n.TEXTURE_2D,Tt,Ot,rt.width,rt.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,Ct,lt)}else e.texImage2D(n.TEXTURE_2D,0,Ot,at,Ct,lt);m(y)&&p(H),ft.__version=Z.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function st(b,y,I){if(y.image.length!==6)return;const H=Ut(b,y),$=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+I);const Z=i.get($);if($.version!==Z.__version||H===!0){e.activeTexture(n.TEXTURE0+I);const ft=oe.getPrimaries(oe.workingColorSpace),G=y.colorSpace===Ti?null:oe.getPrimaries(y.colorSpace),z=y.colorSpace===Ti||ft===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);const St=y.isCompressedTexture||y.image[0].isCompressedTexture,lt=y.image[0]&&y.image[0].isDataTexture,at=[];for(let ct=0;ct<6;ct++)!St&&!lt?at[ct]=g(y.image[ct],!0,s.maxCubemapSize):at[ct]=lt?y.image[ct].image:y.image[ct],at[ct]=nt(y,at[ct]);const Ct=at[0],Ot=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),zt=E(y.internalFormat,Ot,gt,y.colorSpace),Ft=y.isVideoTexture!==!0,ae=Z.__version===void 0||H===!0,B=$.dataReady;let Tt=M(y,Ct);vt(n.TEXTURE_CUBE_MAP,y);let rt;if(St){Ft&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,zt,Ct.width,Ct.height);for(let ct=0;ct<6;ct++){rt=at[ct].mipmaps;for(let bt=0;bt<rt.length;bt++){const At=rt[bt];y.format!==Rn?Ot!==null?Ft?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt,0,0,At.width,At.height,Ot,At.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt,zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt,0,0,At.width,At.height,Ot,gt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt,zt,At.width,At.height,0,Ot,gt,At.data)}}}else{if(rt=y.mipmaps,Ft&&ae){rt.length>0&&Tt++;const ct=j(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,zt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(lt){Ft?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,at[ct].width,at[ct].height,Ot,gt,at[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,zt,at[ct].width,at[ct].height,0,Ot,gt,at[ct].data);for(let bt=0;bt<rt.length;bt++){const Qt=rt[bt].image[ct].image;Ft?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt+1,0,0,Qt.width,Qt.height,Ot,gt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt+1,zt,Qt.width,Qt.height,0,Ot,gt,Qt.data)}}else{Ft?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ot,gt,at[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,zt,Ot,gt,at[ct]);for(let bt=0;bt<rt.length;bt++){const At=rt[bt];Ft?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt+1,0,0,Ot,gt,At.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,bt+1,zt,Ot,gt,At.image[ct])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),Z.__version=$.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function ht(b,y,I,H,$,Z){const ft=r.convert(I.format,I.colorSpace),G=r.convert(I.type),z=E(I.internalFormat,ft,G,I.colorSpace);if(!i.get(y).__hasExternalTextures){const lt=Math.max(1,y.width>>Z),at=Math.max(1,y.height>>Z);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,Z,z,lt,at,y.depth,0,ft,G,null):e.texImage2D($,Z,z,lt,at,0,ft,G,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),O(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,$,i.get(I).__webglTexture,0,F(y)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,$,i.get(I).__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(b,y,I){if(n.bindRenderbuffer(n.RENDERBUFFER,b),y.depthBuffer){const H=y.depthTexture,$=H&&H.isDepthTexture?H.type:null,Z=v(y.stencilBuffer,$),ft=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=F(y);O(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,Z,y.width,y.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,b)}else{const H=y.textures;for(let $=0;$<H.length;$++){const Z=H[$],ft=r.convert(Z.format,Z.colorSpace),G=r.convert(Z.type),z=E(Z.internalFormat,ft,G,Z.colorSpace),St=F(y);I&&O(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,z,y.width,y.height):O(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,z,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(b,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);const H=i.get(y.depthTexture).__webglTexture,$=F(y);if(y.depthTexture.format===ks)O(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0);else if(y.depthTexture.format===$s)O(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function Nt(b){const y=i.get(b),I=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){const H=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),H){const $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,H.removeEventListener("dispose",$)};H.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=H}if(b.depthTexture&&!y.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");mt(y.__webglFramebuffer,b)}else if(I){y.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[H]),y.__webglDepthbuffer[H]===void 0)y.__webglDepthbuffer[H]=n.createRenderbuffer(),yt(y.__webglDepthbuffer[H],b,!1);else{const $=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),yt(y.__webglDepthbuffer,b,!1);else{const H=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(b,y,I){const H=i.get(b);y!==void 0&&ht(H.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&Nt(b)}function kt(b){const y=b.texture,I=i.get(b),H=i.get(y);b.addEventListener("dispose",P);const $=b.textures,Z=b.isWebGLCubeRenderTarget===!0,ft=$.length>1;if(ft||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=y.version,o.memory.textures++),Z){I.__webglFramebuffer=[];for(let G=0;G<6;G++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[G]=[];for(let z=0;z<y.mipmaps.length;z++)I.__webglFramebuffer[G][z]=n.createFramebuffer()}else I.__webglFramebuffer[G]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let G=0;G<y.mipmaps.length;G++)I.__webglFramebuffer[G]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(ft)for(let G=0,z=$.length;G<z;G++){const St=i.get($[G]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&O(b)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let G=0;G<$.length;G++){const z=$[G];I.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[G]);const St=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),at=E(z.internalFormat,St,lt,z.colorSpace,b.isXRRenderTarget===!0),Ct=F(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,at,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,I.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(I.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),vt(n.TEXTURE_CUBE_MAP,y);for(let G=0;G<6;G++)if(y.mipmaps&&y.mipmaps.length>0)for(let z=0;z<y.mipmaps.length;z++)ht(I.__webglFramebuffer[G][z],b,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,z);else ht(I.__webglFramebuffer[G],b,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let G=0,z=$.length;G<z;G++){const St=$[G],lt=i.get(St);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),vt(n.TEXTURE_2D,St),ht(I.__webglFramebuffer,b,St,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,0),m(St)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let G=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(G=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,H.__webglTexture),vt(G,y),y.mipmaps&&y.mipmaps.length>0)for(let z=0;z<y.mipmaps.length;z++)ht(I.__webglFramebuffer[z],b,y,n.COLOR_ATTACHMENT0,G,z);else ht(I.__webglFramebuffer,b,y,n.COLOR_ATTACHMENT0,G,0);m(y)&&p(G),e.unbindTexture()}b.depthBuffer&&Nt(b)}function C(b){const y=b.textures;for(let I=0,H=y.length;I<H;I++){const $=y[I];if(m($)){const Z=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ft=i.get($).__webglTexture;e.bindTexture(Z,ft),p(Z),e.unbindTexture()}}}const A=[],S=[];function k(b){if(b.samples>0){if(O(b)===!1){const y=b.textures,I=b.width,H=b.height;let $=n.COLOR_BUFFER_BIT;const Z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(b),G=y.length>1;if(G)for(let z=0;z<y.length;z++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let z=0;z<y.length;z++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[z]);const St=i.get(y[z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,I,H,0,0,I,H,$,n.NEAREST),l===!0&&(A.length=0,S.length=0,A.push(n.COLOR_ATTACHMENT0+z),b.depthBuffer&&b.resolveDepthBuffer===!1&&(A.push(Z),S.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,S)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,A))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let z=0;z<y.length;z++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,ft.__webglColorRenderbuffer[z]);const St=i.get(y[z]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const y=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function F(b){return Math.min(s.maxSamples,b.samples)}function O(b){const y=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function q(b){const y=o.render.frame;u.get(b)!==y&&(u.set(b,y),b.update())}function nt(b,y){const I=b.colorSpace,H=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||I!==Ni&&I!==Ti&&(oe.getTransfer(I)===_e?(H!==Rn||$!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),y}function j(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=w,this.setTexture2D=Q,this.setTexture2DArray=it,this.setTexture3D=N,this.setTextureCube=ot,this.rebindTextures=Lt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=O}function kS(n,t){function e(i,s=Ti){let r;const o=oe.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cp)return n.BYTE;if(i===up)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===fu)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===jr)return n.HALF_FLOAT;if(i===fp)return n.ALPHA;if(i===dp)return n.RGB;if(i===Rn)return n.RGBA;if(i===pp)return n.LUMINANCE;if(i===mp)return n.LUMINANCE_ALPHA;if(i===ks)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===mu)return n.RED;if(i===gu)return n.RED_INTEGER;if(i===gp)return n.RG;if(i===_u)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===qo||i===Yo||i===Ko||i===$o)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===vc||i===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===vc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yc||i===Mc||i===Sc||i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Ic||i===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jo||i===Uc||i===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_p||i===Oc||i===Fc||i===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class HS extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class we extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VS={type:"move"};class Il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const GS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WS=`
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

}`;class XS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ui({vertexShader:GS,fragmentShader:WS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qS extends Js{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null;const g=new XS,m=e.getContextAttributes();let p=null,E=null;const v=[],M=[],L=new dt;let P=null;const R=new gn;R.layers.enable(1),R.viewport=new Se;const D=new gn;D.layers.enable(2),D.viewport=new Se;const J=[R,D],x=new HS;x.layers.enable(1),x.layers.enable(2);let w=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let ht=v[st];return ht===void 0&&(ht=new Il,v[st]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(st){let ht=v[st];return ht===void 0&&(ht=new Il,v[st]=ht),ht.getGripSpace()},this.getHand=function(st){let ht=v[st];return ht===void 0&&(ht=new Il,v[st]=ht),ht.getHandSpace()};function Y(st){const ht=M.indexOf(st.inputSource);if(ht===-1)return;const yt=v[ht];yt!==void 0&&(yt.update(st.inputSource,st.frame,c||o),yt.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",it);for(let st=0;st<v.length;st++){const ht=M[st];ht!==null&&(M[st]=null,v[st].disconnect(ht))}w=null,K=null,g.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,E=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new as(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,yt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?$s:ks,yt=m.stencil?Ks:os);const Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new as(f.textureWidth,f.textureHeight,{format:Rn,type:fi,depthTexture:new Lp(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(st){for(let ht=0;ht<st.removed.length;ht++){const yt=st.removed[ht],mt=M.indexOf(yt);mt>=0&&(M[mt]=null,v[mt].disconnect(yt))}for(let ht=0;ht<st.added.length;ht++){const yt=st.added[ht];let mt=M.indexOf(yt);if(mt===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=M.length){M.push(yt),mt=Lt;break}else if(M[Lt]===null){M[Lt]=yt,mt=Lt;break}if(mt===-1)break}const Nt=v[mt];Nt&&Nt.connect(yt)}}const N=new U,ot=new U;function X(st,ht,yt){N.setFromMatrixPosition(ht.matrixWorld),ot.setFromMatrixPosition(yt.matrixWorld);const mt=N.distanceTo(ot),Nt=ht.projectionMatrix.elements,Lt=yt.projectionMatrix.elements,kt=Nt[14]/(Nt[10]-1),C=Nt[14]/(Nt[10]+1),A=(Nt[9]+1)/Nt[5],S=(Nt[9]-1)/Nt[5],k=(Nt[8]-1)/Nt[0],F=(Lt[8]+1)/Lt[0],O=kt*k,q=kt*F,nt=mt/(-k+F),j=nt*-k;if(ht.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(j),st.translateZ(nt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Nt[10]===-1)st.projectionMatrix.copy(ht.projectionMatrix),st.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const b=kt+nt,y=C+nt,I=O-j,H=q+(mt-j),$=A*C/y*b,Z=S*C/y*b;st.projectionMatrix.makePerspective(I,H,$,Z,b,y),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function pt(st,ht){ht===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(ht.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let ht=st.near,yt=st.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),x.near=D.near=R.near=ht,x.far=D.far=R.far=yt,(w!==x.near||K!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,K=x.far);const mt=st.parent,Nt=x.cameras;pt(x,mt);for(let Lt=0;Lt<Nt.length;Lt++)pt(Nt[Lt],mt);Nt.length===2?X(x,R,D):x.projectionMatrix.copy(R.projectionMatrix),xt(st,x,mt)};function xt(st,ht,yt){yt===null?st.matrix.copy(ht.matrixWorld):(st.matrix.copy(yt.matrixWorld),st.matrix.invert(),st.matrix.multiply(ht.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(ht.projectionMatrix),st.projectionMatrixInverse.copy(ht.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Hr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let vt=null;function Ut(st,ht){if(u=ht.getViewerPose(c||o),_=ht,u!==null){const yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let mt=!1;yt.length!==x.cameras.length&&(x.cameras.length=0,mt=!0);for(let Lt=0;Lt<yt.length;Lt++){const kt=yt[Lt];let C=null;if(d!==null)C=d.getViewport(kt);else{const S=h.getViewSubImage(f,kt);C=S.viewport,Lt===0&&(t.setRenderTargetTextures(E,S.colorTexture,f.ignoreDepthValues?void 0:S.depthStencilTexture),t.setRenderTarget(E))}let A=J[Lt];A===void 0&&(A=new gn,A.layers.enable(Lt),A.viewport=new Se,J[Lt]=A),A.matrix.fromArray(kt.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.projectionMatrix.fromArray(kt.projectionMatrix),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.viewport.set(C.x,C.y,C.width,C.height),Lt===0&&(x.matrix.copy(A.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),mt===!0&&x.cameras.push(A)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const Lt=h.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(t,Lt,s.renderState)}}for(let yt=0;yt<v.length;yt++){const mt=M[yt],Nt=v[yt];mt!==null&&Nt!==void 0&&Nt.update(mt,ht,c||o)}vt&&vt(st,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),_=null}const Xt=new Pp;Xt.setAnimationLoop(Ut),this.setAnimationLoop=function(st){vt=st},this.dispose=function(){}}}const Xi=new Nn,YS=new ue;function KS(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Tp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),v=E.envMap,M=E.envMapRotation;v&&(m.envMap.value=v,Xi.copy(M),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(YS.makeRotationFromEuler(Xi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $S(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){const M=v.program;i.uniformBlockBinding(E,M)}function c(E,v){let M=s[E.id];M===void 0&&(_(E),M=u(E),s[E.id]=M,E.addEventListener("dispose",m));const L=v.program;i.updateUBOMapping(E,L);const P=t.render.frame;r[E.id]!==P&&(f(E),r[E.id]=P)}function u(E){const v=h();E.__bindingPointIndex=v;const M=n.createBuffer(),L=E.__size,P=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,L,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const v=s[E.id],M=E.uniforms,L=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let P=0,R=M.length;P<R;P++){const D=Array.isArray(M[P])?M[P]:[M[P]];for(let J=0,x=D.length;J<x;J++){const w=D[J];if(d(w,P,J,L)===!0){const K=w.__offset,Y=Array.isArray(w.value)?w.value:[w.value];let Q=0;for(let it=0;it<Y.length;it++){const N=Y[it],ot=g(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,K+Q,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,Q),Q+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,K,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,v,M,L){const P=E.value,R=v+"_"+M;if(L[R]===void 0)return typeof P=="number"||typeof P=="boolean"?L[R]=P:L[R]=P.clone(),!0;{const D=L[R];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return L[R]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function _(E){const v=E.uniforms;let M=0;const L=16;for(let R=0,D=v.length;R<D;R++){const J=Array.isArray(v[R])?v[R]:[v[R]];for(let x=0,w=J.length;x<w;x++){const K=J[x],Y=Array.isArray(K.value)?K.value:[K.value];for(let Q=0,it=Y.length;Q<it;Q++){const N=Y[Q],ot=g(N),X=M%L,pt=X%ot.boundary,xt=X+pt;M+=pt,xt!==0&&L-xt<ot.storage&&(M+=L-xt),K.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=M,M+=ot.storage}}}const P=M%L;return P>0&&(M+=L-P),E.__size=M,E.__cache={},this}function g(E){const v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){const v=E.target;v.removeEventListener("dispose",m);const M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class jS{constructor(t={}){const{canvas:e=B_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const d=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const p=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=Pi,this.toneMappingExposure=1;const v=this;let M=!1,L=0,P=0,R=null,D=-1,J=null;const x=new Se,w=new Se;let K=null;const Y=new Kt(0);let Q=0,it=e.width,N=e.height,ot=1,X=null,pt=null;const xt=new Se(0,0,it,N),vt=new Se(0,0,it,N);let Ut=!1;const Xt=new Eu;let st=!1,ht=!1;const yt=new ue,mt=new ue,Nt=new U,Lt=new Se,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let C=!1;function A(){return R===null?ot:1}let S=i;function k(T,V){return e.getContext(T,V)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hu}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",At,!1),S===null){const V="webgl2";if(S=k(V,T),S===null)throw k(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let F,O,q,nt,j,b,y,I,H,$,Z,ft,G,z,St,lt,at,Ct,Ot,gt,zt,Ft,ae,B;function Tt(){F=new eM(S),F.init(),Ft=new kS(S,F),O=new $y(S,F,t,Ft),q=new FS(S),O.reverseDepthBuffer&&q.buffers.depth.setReversed(!0),nt=new sM(S),j=new SS,b=new zS(S,F,q,j,O,Ft,nt),y=new Zy(v),I=new tM(v),H=new hv(S),ae=new Yy(S,H),$=new nM(S,H,nt,ae),Z=new oM(S,$,H,nt),Ot=new rM(S,O,b),lt=new jy(j),ft=new MS(v,y,I,F,O,ae,lt),G=new KS(v,j),z=new bS,St=new PS(F),Ct=new qy(v,y,I,q,Z,f,l),at=new NS(v,Z,O),B=new $S(S,nt,O,q),gt=new Ky(S,F,nt),zt=new iM(S,F,nt),nt.programs=ft.programs,v.capabilities=O,v.extensions=F,v.properties=j,v.renderLists=z,v.shadowMap=at,v.state=q,v.info=nt}Tt();const rt=new qS(v,S);this.xr=rt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const T=F.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=F.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(T){T!==void 0&&(ot=T,this.setSize(it,N,!1))},this.getSize=function(T){return T.set(it,N)},this.setSize=function(T,V,tt=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,N=V,e.width=Math.floor(T*ot),e.height=Math.floor(V*ot),tt===!0&&(e.style.width=T+"px",e.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(it*ot,N*ot).floor()},this.setDrawingBufferSize=function(T,V,tt){it=T,N=V,ot=tt,e.width=Math.floor(T*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(x)},this.getViewport=function(T){return T.copy(xt)},this.setViewport=function(T,V,tt,et){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,V,tt,et),q.viewport(x.copy(xt).multiplyScalar(ot).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,V,tt,et){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,V,tt,et),q.scissor(w.copy(vt).multiplyScalar(ot).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(T){q.setScissorTest(Ut=T)},this.setOpaqueSort=function(T){X=T},this.setTransparentSort=function(T){pt=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(T=!0,V=!0,tt=!0){let et=0;if(T){let W=!1;if(R!==null){const _t=R.texture.format;W=_t===vu||_t===_u||_t===gu}if(W){const _t=R.texture.type,wt=_t===fi||_t===os||_t===kr||_t===Ks||_t===du||_t===pu,Rt=Ct.getClearColor(),Pt=Ct.getClearAlpha(),Ht=Rt.r,Gt=Rt.g,It=Rt.b;wt?(d[0]=Ht,d[1]=Gt,d[2]=It,d[3]=Pt,S.clearBufferuiv(S.COLOR,0,d)):(_[0]=Ht,_[1]=Gt,_[2]=It,_[3]=Pt,S.clearBufferiv(S.COLOR,0,_))}else et|=S.COLOR_BUFFER_BIT}V&&(et|=S.DEPTH_BUFFER_BIT,S.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),tt&&(et|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),z.dispose(),St.dispose(),j.dispose(),y.dispose(),I.dispose(),Z.dispose(),ae.dispose(),B.dispose(),ft.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ou),rt.removeEventListener("sessionend",Fu),Fi.stop()};function ct(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const T=nt.autoReset,V=at.enabled,tt=at.autoUpdate,et=at.needsUpdate,W=at.type;Tt(),nt.autoReset=T,at.enabled=V,at.autoUpdate=tt,at.needsUpdate=et,at.type=W}function At(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qt(T){const V=T.target;V.removeEventListener("dispose",Qt),Ae(V)}function Ae(T){Je(T),j.remove(T)}function Je(T){const V=j.get(T).programs;V!==void 0&&(V.forEach(function(tt){ft.releaseProgram(tt)}),T.isShaderMaterial&&ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,tt,et,W,_t){V===null&&(V=kt);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Rt=qp(T,V,tt,et,W);q.setMaterial(et,wt);let Pt=tt.index,Ht=1;if(et.wireframe===!0){if(Pt=$.getWireframeAttribute(tt),Pt===void 0)return;Ht=2}const Gt=tt.drawRange,It=tt.attributes.position;let le=Gt.start*Ht,me=(Gt.start+Gt.count)*Ht;_t!==null&&(le=Math.max(le,_t.start*Ht),me=Math.min(me,(_t.start+_t.count)*Ht)),Pt!==null?(le=Math.max(le,0),me=Math.min(me,Pt.count)):It!=null&&(le=Math.max(le,0),me=Math.min(me,It.count));const Me=me-le;if(Me<0||Me===1/0)return;ae.setup(W,et,Rt,tt,Pt);let rn,ne=gt;if(Pt!==null&&(rn=H.get(Pt),ne=zt,ne.setIndex(rn)),W.isMesh)et.wireframe===!0?(q.setLineWidth(et.wireframeLinewidth*A()),ne.setMode(S.LINES)):ne.setMode(S.TRIANGLES);else if(W.isLine){let Dt=et.linewidth;Dt===void 0&&(Dt=1),q.setLineWidth(Dt*A()),W.isLineSegments?ne.setMode(S.LINES):W.isLineLoop?ne.setMode(S.LINE_LOOP):ne.setMode(S.LINE_STRIP)}else W.isPoints?ne.setMode(S.POINTS):W.isSprite&&ne.setMode(S.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ne.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Dt=W._multiDrawStarts,Fe=W._multiDrawCounts,ie=W._multiDrawCount,Mn=Pt?H.get(Pt).bytesPerElement:1,fs=j.get(et).currentProgram.getUniforms();for(let on=0;on<ie;on++)fs.setValue(S,"_gl_DrawID",on),ne.render(Dt[on]/Mn,Fe[on])}else if(W.isInstancedMesh)ne.renderInstances(le,Me,W.count);else if(tt.isInstancedBufferGeometry){const Dt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Fe=Math.min(tt.instanceCount,Dt);ne.renderInstances(le,Me,Fe)}else ne.render(le,Me)};function te(T,V,tt){T.transparent===!0&&T.side===en&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Qr(T,V,tt),T.side=Di,T.needsUpdate=!0,Qr(T,V,tt),T.side=en):Qr(T,V,tt)}this.compile=function(T,V,tt=null){tt===null&&(tt=T),m=St.get(tt),m.init(V),E.push(m),tt.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),T!==tt&&T.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const et=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const _t=W.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){const Rt=_t[wt];te(Rt,tt,W),et.add(Rt)}else te(_t,tt,W),et.add(_t)}),E.pop(),m=null,et},this.compileAsync=function(T,V,tt=null){const et=this.compile(T,V,tt);return new Promise(W=>{function _t(){if(et.forEach(function(wt){j.get(wt).currentProgram.isReady()&&et.delete(wt)}),et.size===0){W(T);return}setTimeout(_t,10)}F.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Qe=null;function Zn(T){Qe&&Qe(T)}function Ou(){Fi.stop()}function Fu(){Fi.start()}const Fi=new Pp;Fi.setAnimationLoop(Zn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(T){Qe=T,rt.setAnimationLoop(T),T===null?Fi.stop():Fi.start()},rt.addEventListener("sessionstart",Ou),rt.addEventListener("sessionend",Fu),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(V),V=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,V,R),m=St.get(T,E.length),m.init(V),E.push(m),mt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Xt.setFromProjectionMatrix(mt),ht=this.localClippingEnabled,st=lt.init(this.clippingPlanes,ht),g=z.get(T,p.length),g.init(),p.push(g),rt.enabled===!0&&rt.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&za(_t,V,-1/0,v.sortObjects)}za(T,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(X,pt),C=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,C&&Ct.addToRenderList(g,T),this.info.render.frame++,st===!0&&lt.beginShadows();const tt=m.state.shadowsArray;at.render(tt,T,V),st===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=g.opaque,W=g.transmissive;if(m.setupLights(),V.isArrayCamera){const _t=V.cameras;if(W.length>0)for(let wt=0,Rt=_t.length;wt<Rt;wt++){const Pt=_t[wt];zu(et,W,T,Pt)}C&&Ct.render(T);for(let wt=0,Rt=_t.length;wt<Rt;wt++){const Pt=_t[wt];Bu(g,T,Pt,Pt.viewport)}}else W.length>0&&zu(et,W,T,V),C&&Ct.render(T),Bu(g,T,V);R!==null&&(b.updateMultisampleRenderTarget(R),b.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,V),ae.resetDefaultState(),D=-1,J=null,E.pop(),E.length>0?(m=E[E.length-1],st===!0&&lt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function za(T,V,tt,et){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Xt.intersectsSprite(T)){et&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(mt);const wt=Z.update(T),Rt=T.material;Rt.visible&&g.push(T,wt,Rt,tt,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Xt.intersectsObject(T))){const wt=Z.update(T),Rt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(mt)),Array.isArray(Rt)){const Pt=wt.groups;for(let Ht=0,Gt=Pt.length;Ht<Gt;Ht++){const It=Pt[Ht],le=Rt[It.materialIndex];le&&le.visible&&g.push(T,wt,le,tt,Lt.z,It)}}else Rt.visible&&g.push(T,wt,Rt,tt,Lt.z,null)}}const _t=T.children;for(let wt=0,Rt=_t.length;wt<Rt;wt++)za(_t[wt],V,tt,et)}function Bu(T,V,tt,et){const W=T.opaque,_t=T.transmissive,wt=T.transparent;m.setupLightsView(tt),st===!0&&lt.setGlobalState(v.clippingPlanes,tt),et&&q.viewport(x.copy(et)),W.length>0&&Jr(W,V,tt),_t.length>0&&Jr(_t,V,tt),wt.length>0&&Jr(wt,V,tt),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function zu(T,V,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new as(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?jr:fi,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const _t=m.state.transmissionRenderTarget[et.id],wt=et.viewport||x;_t.setSize(wt.z,wt.w);const Rt=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(Y),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),C&&Ct.render(tt);const Pt=v.toneMapping;v.toneMapping=Pi;const Ht=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),st===!0&&lt.setGlobalState(v.clippingPlanes,et),Jr(T,tt,et),b.updateMultisampleRenderTarget(_t),b.updateRenderTargetMipmap(_t),F.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let It=0,le=V.length;It<le;It++){const me=V[It],Me=me.object,rn=me.geometry,ne=me.material,Dt=me.group;if(ne.side===en&&Me.layers.test(et.layers)){const Fe=ne.side;ne.side=sn,ne.needsUpdate=!0,ku(Me,tt,et,rn,ne,Dt),ne.side=Fe,ne.needsUpdate=!0,Gt=!0}}Gt===!0&&(b.updateMultisampleRenderTarget(_t),b.updateRenderTargetMipmap(_t))}v.setRenderTarget(Rt),v.setClearColor(Y,Q),Ht!==void 0&&(et.viewport=Ht),v.toneMapping=Pt}function Jr(T,V,tt){const et=V.isScene===!0?V.overrideMaterial:null;for(let W=0,_t=T.length;W<_t;W++){const wt=T[W],Rt=wt.object,Pt=wt.geometry,Ht=et===null?wt.material:et,Gt=wt.group;Rt.layers.test(tt.layers)&&ku(Rt,V,tt,Pt,Ht,Gt)}}function ku(T,V,tt,et,W,_t){T.onBeforeRender(v,V,tt,et,W,_t),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(v,V,tt,et,T,_t),W.transparent===!0&&W.side===en&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,v.renderBufferDirect(tt,V,et,W,T,_t),W.side=Di,W.needsUpdate=!0,v.renderBufferDirect(tt,V,et,W,T,_t),W.side=en):v.renderBufferDirect(tt,V,et,W,T,_t),T.onAfterRender(v,V,tt,et,W,_t)}function Qr(T,V,tt){V.isScene!==!0&&(V=kt);const et=j.get(T),W=m.state.lights,_t=m.state.shadowsArray,wt=W.state.version,Rt=ft.getParameters(T,W.state,_t,V,tt),Pt=ft.getProgramCacheKey(Rt);let Ht=et.programs;et.environment=T.isMeshStandardMaterial?V.environment:null,et.fog=V.fog,et.envMap=(T.isMeshStandardMaterial?I:y).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",Qt),Ht=new Map,et.programs=Ht);let Gt=Ht.get(Pt);if(Gt!==void 0){if(et.currentProgram===Gt&&et.lightsStateVersion===wt)return Vu(T,Rt),Gt}else Rt.uniforms=ft.getUniforms(T),T.onBeforeCompile(Rt,v),Gt=ft.acquireProgram(Rt,Pt),Ht.set(Pt,Gt),et.uniforms=Rt.uniforms;const It=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=lt.uniform),Vu(T,Rt),et.needsLights=Kp(T),et.lightsStateVersion=wt,et.needsLights&&(It.ambientLightColor.value=W.state.ambient,It.lightProbe.value=W.state.probe,It.directionalLights.value=W.state.directional,It.directionalLightShadows.value=W.state.directionalShadow,It.spotLights.value=W.state.spot,It.spotLightShadows.value=W.state.spotShadow,It.rectAreaLights.value=W.state.rectArea,It.ltc_1.value=W.state.rectAreaLTC1,It.ltc_2.value=W.state.rectAreaLTC2,It.pointLights.value=W.state.point,It.pointLightShadows.value=W.state.pointShadow,It.hemisphereLights.value=W.state.hemi,It.directionalShadowMap.value=W.state.directionalShadowMap,It.directionalShadowMatrix.value=W.state.directionalShadowMatrix,It.spotShadowMap.value=W.state.spotShadowMap,It.spotLightMatrix.value=W.state.spotLightMatrix,It.spotLightMap.value=W.state.spotLightMap,It.pointShadowMap.value=W.state.pointShadowMap,It.pointShadowMatrix.value=W.state.pointShadowMatrix),et.currentProgram=Gt,et.uniformsList=null,Gt}function Hu(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=Jo.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Vu(T,V){const tt=j.get(T);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function qp(T,V,tt,et,W){V.isScene!==!0&&(V=kt),b.resetTextureUnits();const _t=V.fog,wt=et.isMeshStandardMaterial?V.environment:null,Rt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ni,Pt=(et.isMeshStandardMaterial?I:y).get(et.envMap||wt),Ht=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Gt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),It=!!tt.morphAttributes.position,le=!!tt.morphAttributes.normal,me=!!tt.morphAttributes.color;let Me=Pi;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Me=v.toneMapping);const rn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ne=rn!==void 0?rn.length:0,Dt=j.get(et),Fe=m.state.lights;if(st===!0&&(ht===!0||T!==J)){const fn=T===J&&et.id===D;lt.setState(et,T,fn)}let ie=!1;et.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Fe.state.version||Dt.outputColorSpace!==Rt||W.isBatchedMesh&&Dt.batching===!1||!W.isBatchedMesh&&Dt.batching===!0||W.isBatchedMesh&&Dt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Dt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Dt.instancing===!1||!W.isInstancedMesh&&Dt.instancing===!0||W.isSkinnedMesh&&Dt.skinning===!1||!W.isSkinnedMesh&&Dt.skinning===!0||W.isInstancedMesh&&Dt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Dt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Dt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Dt.instancingMorph===!1&&W.morphTexture!==null||Dt.envMap!==Pt||et.fog===!0&&Dt.fog!==_t||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==Gt||Dt.morphTargets!==It||Dt.morphNormals!==le||Dt.morphColors!==me||Dt.toneMapping!==Me||Dt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Dt.__version=et.version);let Mn=Dt.currentProgram;ie===!0&&(Mn=Qr(et,V,W));let fs=!1,on=!1,ka=!1;const be=Mn.getUniforms(),mi=Dt.uniforms;if(q.useProgram(Mn.program)&&(fs=!0,on=!0,ka=!0),et.id!==D&&(D=et.id,on=!0),fs||J!==T){O.reverseDepthBuffer?(yt.copy(T.projectionMatrix),k_(yt),H_(yt),be.setValue(S,"projectionMatrix",yt)):be.setValue(S,"projectionMatrix",T.projectionMatrix),be.setValue(S,"viewMatrix",T.matrixWorldInverse);const fn=be.map.cameraPosition;fn!==void 0&&fn.setValue(S,Nt.setFromMatrixPosition(T.matrixWorld)),O.logarithmicDepthBuffer&&be.setValue(S,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&be.setValue(S,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,on=!0,ka=!0)}if(W.isSkinnedMesh){be.setOptional(S,W,"bindMatrix"),be.setOptional(S,W,"bindMatrixInverse");const fn=W.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),be.setValue(S,"boneTexture",fn.boneTexture,b))}W.isBatchedMesh&&(be.setOptional(S,W,"batchingTexture"),be.setValue(S,"batchingTexture",W._matricesTexture,b),be.setOptional(S,W,"batchingIdTexture"),be.setValue(S,"batchingIdTexture",W._indirectTexture,b),be.setOptional(S,W,"batchingColorTexture"),W._colorsTexture!==null&&be.setValue(S,"batchingColorTexture",W._colorsTexture,b));const Ha=tt.morphAttributes;if((Ha.position!==void 0||Ha.normal!==void 0||Ha.color!==void 0)&&Ot.update(W,tt,Mn),(on||Dt.receiveShadow!==W.receiveShadow)&&(Dt.receiveShadow=W.receiveShadow,be.setValue(S,"receiveShadow",W.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(mi.envMap.value=Pt,mi.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&V.environment!==null&&(mi.envMapIntensity.value=V.environmentIntensity),on&&(be.setValue(S,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&Yp(mi,ka),_t&&et.fog===!0&&G.refreshFogUniforms(mi,_t),G.refreshMaterialUniforms(mi,et,ot,N,m.state.transmissionRenderTarget[T.id]),Jo.upload(S,Hu(Dt),mi,b)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Jo.upload(S,Hu(Dt),mi,b),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&be.setValue(S,"center",W.center),be.setValue(S,"modelViewMatrix",W.modelViewMatrix),be.setValue(S,"normalMatrix",W.normalMatrix),be.setValue(S,"modelMatrix",W.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const fn=et.uniformsGroups;for(let Va=0,$p=fn.length;Va<$p;Va++){const Gu=fn[Va];B.update(Gu,Mn),B.bind(Gu,Mn)}}return Mn}function Yp(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Kp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,V,tt){j.get(T.texture).__webglTexture=V,j.get(T.depthTexture).__webglTexture=tt;const et=j.get(T);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){const tt=j.get(T);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,tt=0){R=T,L=V,P=tt;let et=!0,W=null,_t=!1,wt=!1;if(T){const Pt=j.get(T);if(Pt.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(S.FRAMEBUFFER,null),et=!1;else if(Pt.__webglFramebuffer===void 0)b.setupRenderTarget(T);else if(Pt.__hasExternalTextures)b.rebindTextures(T,j.get(T.texture).__webglTexture,j.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const It=T.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&j.has(It)&&(T.width!==It.image.width||T.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(T)}}const Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(wt=!0);const Gt=j.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[V])?W=Gt[V][tt]:W=Gt[V],_t=!0):T.samples>0&&b.useMultisampledRTT(T)===!1?W=j.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[tt]:W=Gt,x.copy(T.viewport),w.copy(T.scissor),K=T.scissorTest}else x.copy(xt).multiplyScalar(ot).floor(),w.copy(vt).multiplyScalar(ot).floor(),K=Ut;if(q.bindFramebuffer(S.FRAMEBUFFER,W)&&et&&q.drawBuffers(T,W),q.viewport(x),q.scissor(w),q.setScissorTest(K),_t){const Pt=j.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pt.__webglTexture,tt)}else if(wt){const Pt=j.get(T.texture),Ht=V||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,Pt.__webglTexture,tt||0,Ht)}D=-1},this.readRenderTargetPixels=function(T,V,tt,et,W,_t,wt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){q.bindFramebuffer(S.FRAMEBUFFER,Rt);try{const Pt=T.texture,Ht=Pt.format,Gt=Pt.type;if(!O.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-et&&tt>=0&&tt<=T.height-W&&S.readPixels(V,tt,et,W,Ft.convert(Ht),Ft.convert(Gt),_t)}finally{const Pt=R!==null?j.get(R).__webglFramebuffer:null;q.bindFramebuffer(S.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,V,tt,et,W,_t,wt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){const Pt=T.texture,Ht=Pt.format,Gt=Pt.type;if(!O.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-et&&tt>=0&&tt<=T.height-W){q.bindFramebuffer(S.FRAMEBUFFER,Rt);const It=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,It),S.bufferData(S.PIXEL_PACK_BUFFER,_t.byteLength,S.STREAM_READ),S.readPixels(V,tt,et,W,Ft.convert(Ht),Ft.convert(Gt),0);const le=R!==null?j.get(R).__webglFramebuffer:null;q.bindFramebuffer(S.FRAMEBUFFER,le);const me=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await z_(S,me,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,It),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,_t),S.deleteBuffer(It),S.deleteSync(me),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,tt=0){T.isTexture!==!0&&(Zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);const et=Math.pow(2,-tt),W=Math.floor(T.image.width*et),_t=Math.floor(T.image.height*et),wt=V!==null?V.x:0,Rt=V!==null?V.y:0;b.setTexture2D(T,0),S.copyTexSubImage2D(S.TEXTURE_2D,tt,0,0,wt,Rt,W,_t),q.unbindTexture()},this.copyTextureToTexture=function(T,V,tt=null,et=null,W=0){T.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,T=arguments[1],V=arguments[2],W=arguments[3]||0,tt=null);let _t,wt,Rt,Pt,Ht,Gt;tt!==null?(_t=tt.max.x-tt.min.x,wt=tt.max.y-tt.min.y,Rt=tt.min.x,Pt=tt.min.y):(_t=T.image.width,wt=T.image.height,Rt=0,Pt=0),et!==null?(Ht=et.x,Gt=et.y):(Ht=0,Gt=0);const It=Ft.convert(V.format),le=Ft.convert(V.type);b.setTexture2D(V,0),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,V.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,V.unpackAlignment);const me=S.getParameter(S.UNPACK_ROW_LENGTH),Me=S.getParameter(S.UNPACK_IMAGE_HEIGHT),rn=S.getParameter(S.UNPACK_SKIP_PIXELS),ne=S.getParameter(S.UNPACK_SKIP_ROWS),Dt=S.getParameter(S.UNPACK_SKIP_IMAGES),Fe=T.isCompressedTexture?T.mipmaps[W]:T.image;S.pixelStorei(S.UNPACK_ROW_LENGTH,Fe.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Fe.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Rt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Pt),T.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,W,Ht,Gt,_t,wt,It,le,Fe.data):T.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,W,Ht,Gt,Fe.width,Fe.height,It,Fe.data):S.texSubImage2D(S.TEXTURE_2D,W,Ht,Gt,_t,wt,It,le,Fe),S.pixelStorei(S.UNPACK_ROW_LENGTH,me),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Me),S.pixelStorei(S.UNPACK_SKIP_PIXELS,rn),S.pixelStorei(S.UNPACK_SKIP_ROWS,ne),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Dt),W===0&&V.generateMipmaps&&S.generateMipmap(S.TEXTURE_2D),q.unbindTexture()},this.copyTextureToTexture3D=function(T,V,tt=null,et=null,W=0){T.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,T=arguments[2],V=arguments[3],W=arguments[4]||0);let _t,wt,Rt,Pt,Ht,Gt,It,le,me;const Me=T.isCompressedTexture?T.mipmaps[W]:T.image;tt!==null?(_t=tt.max.x-tt.min.x,wt=tt.max.y-tt.min.y,Rt=tt.max.z-tt.min.z,Pt=tt.min.x,Ht=tt.min.y,Gt=tt.min.z):(_t=Me.width,wt=Me.height,Rt=Me.depth,Pt=0,Ht=0,Gt=0),et!==null?(It=et.x,le=et.y,me=et.z):(It=0,le=0,me=0);const rn=Ft.convert(V.format),ne=Ft.convert(V.type);let Dt;if(V.isData3DTexture)b.setTexture3D(V,0),Dt=S.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)b.setTexture2DArray(V,0),Dt=S.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,V.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,V.unpackAlignment);const Fe=S.getParameter(S.UNPACK_ROW_LENGTH),ie=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Mn=S.getParameter(S.UNPACK_SKIP_PIXELS),fs=S.getParameter(S.UNPACK_SKIP_ROWS),on=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,Me.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Me.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Pt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Ht),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Gt),T.isDataTexture||T.isData3DTexture?S.texSubImage3D(Dt,W,It,le,me,_t,wt,Rt,rn,ne,Me.data):V.isCompressedArrayTexture?S.compressedTexSubImage3D(Dt,W,It,le,me,_t,wt,Rt,rn,Me.data):S.texSubImage3D(Dt,W,It,le,me,_t,wt,Rt,rn,ne,Me),S.pixelStorei(S.UNPACK_ROW_LENGTH,Fe),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ie),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Mn),S.pixelStorei(S.UNPACK_SKIP_ROWS,fs),S.pixelStorei(S.UNPACK_SKIP_IMAGES,on),W===0&&V.generateMipmaps&&S.generateMipmap(Dt),q.unbindTexture()},this.initRenderTarget=function(T){j.get(T).__webglFramebuffer===void 0&&b.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),q.unbindTexture()},this.resetState=function(){L=0,P=0,R=null,q.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===xu?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===Ua?"display-p3":"srgb"}}class Op extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ZS{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new U;class _a{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _a(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fp extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cs;const ur=new U,Rs=new U,Ps=new U,Ls=new dt,hr=new dt,Bp=new ue,Ro=new U,fr=new U,Po=new U,xf=new dt,Dl=new dt,yf=new dt;class JS extends Pe{constructor(t=new Fp){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ZS(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new _a(i,3,0,!1)),Cs.setAttribute("uv",new _a(i,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Bp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Ps.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Lo(Ro.set(-.5,-.5,0),Ps,o,Rs,s,r),Lo(fr.set(.5,-.5,0),Ps,o,Rs,s,r),Lo(Po.set(.5,.5,0),Ps,o,Rs,s,r),xf.set(0,0),Dl.set(1,0),yf.set(1,1);let a=t.ray.intersectTriangle(Ro,fr,Po,!1,ur);if(a===null&&(Lo(fr.set(-.5,.5,0),Ps,o,Rs,s,r),Dl.set(0,1),a=t.ray.intersectTriangle(Ro,Po,fr,!1,ur),a===null))return;const l=t.ray.origin.distanceTo(ur);l<t.near||l>t.far||e.push({distance:l,point:ur.clone(),uv:un.getInterpolation(ur,Ro,fr,Po,xf,Dl,yf,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Lo(n,t,e,i,s,r){Ls.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(hr.x=r*Ls.x-s*Ls.y,hr.y=s*Ls.x+r*Ls.y):hr.copy(Ls),n.copy(t),n.x+=hr.x,n.y+=hr.y,n.applyMatrix4(Bp)}class Tu extends Xe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=nn,u=nn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mf extends xn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Is=new ue,Sf=new ue,Io=[],Ef=new hs,QS=new ue,dr=new Zt,pr=new Qs;class tE extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,QS)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),Ef.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Ef)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),pr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(i),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Sf.multiplyMatrices(i,Is),dr.matrixWorld=Sf,dr.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){const l=Io[o];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tu(new Float32Array(s*this.count),s,this.count,mu,Gn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Pr extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const va=new U,xa=new U,bf=new ue,mr=new Mu,Do=new Qs,Ul=new U,wf=new U;class Au extends Pe{constructor(t=new Te,e=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),xa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=va.distanceTo(xa);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;bf.copy(s).invert(),mr.copy(t.ray).applyMatrix4(bf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=c){const p=u.getX(g),E=u.getX(g+1),v=Uo(this,t,mr,l,p,E);v&&e.push(v)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(d),p=Uo(this,t,mr,l,g,m);p&&e.push(p)}}else{const d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=c){const p=Uo(this,t,mr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=Uo(this,t,mr,l,_-1,d);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uo(n,t,e,i,s,r){const o=n.geometry.attributes.position;if(va.fromBufferAttribute(o,s),xa.fromBufferAttribute(o,r),e.distanceSqToSegment(va,xa,Ul,wf)>i)return;Ul.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ul);if(!(l<t.near||l>t.far))return{distance:l,point:wf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Tf=new U,Af=new U;class Hc extends Au{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Tf.fromBufferAttribute(e,s),Af.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tf.distanceTo(Af);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cf extends Au{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class eE extends Xe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new U,s=[],r=[],o=[],a=new U,l=new ue;for(let d=0;d<=t;d++){const _=d/t;s[d]=this.getTangentAt(_,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ze(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cu extends jn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nE extends Cu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ru(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const No=new U,Nl=new Ru,Ol=new Ru,Fl=new Ru;class iE extends jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),c=No);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=No),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),Nl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,_,g,m),Ol.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,_,g,m),Fl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ol.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Fl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Nl.calc(l),Ol.calc(l),Fl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function sE(n,t){const e=1-n;return e*e*t}function rE(n,t){return 2*(1-n)*n*t}function oE(n,t){return n*n*t}function Lr(n,t,e,i){return sE(n,t)+rE(n,e)+oE(n,i)}function aE(n,t){const e=1-n;return e*e*e*t}function lE(n,t){const e=1-n;return 3*e*e*n*t}function cE(n,t){return 3*(1-n)*n*n*t}function uE(n,t){return n*n*n*t}function Ir(n,t,e,i,s){return aE(n,t)+lE(n,e)+cE(n,i)+uE(n,s)}class zp extends jn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hE extends jn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kp extends jn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fE extends jn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hp extends jn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dE extends jn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y),Lr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Rf(a,l.x,c.x,u.x,h.x),Rf(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Vc=Object.freeze({__proto__:null,ArcCurve:nE,CatmullRomCurve3:iE,CubicBezierCurve:zp,CubicBezierCurve3:hE,EllipseCurve:Cu,LineCurve:kp,LineCurve3:fE,QuadraticBezierCurve:Hp,QuadraticBezierCurve3:dE,SplineCurve:Vp});class pE extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Vc[s.type]().fromJSON(s))}return this}}class Pf extends pE{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new kp(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Hp(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new zp(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Vp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Cu(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pu extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,u=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ls extends Te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let _=0;const g=[],m=i/2;let p=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function E(){const M=new U,L=new U;let P=0;const R=(e-t)/i;for(let D=0;D<=r;D++){const J=[],x=D/r,w=x*(e-t)+t;for(let K=0;K<=s;K++){const Y=K/s,Q=Y*l+a,it=Math.sin(Q),N=Math.cos(Q);L.x=w*it,L.y=-x*i+m,L.z=w*N,h.push(L.x,L.y,L.z),M.set(it,R,N).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-x),J.push(_++)}g.push(J)}for(let D=0;D<s;D++)for(let J=0;J<r;J++){const x=g[J][D],w=g[J+1][D],K=g[J+1][D+1],Y=g[J][D+1];t>0&&(u.push(x,w,Y),P+=3),e>0&&(u.push(w,K,Y),P+=3)}c.addGroup(p,P,0),p+=P}function v(M){const L=_,P=new dt,R=new U;let D=0;const J=M===!0?t:e,x=M===!0?1:-1;for(let K=1;K<=s;K++)h.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),_++;const w=_;for(let K=0;K<=s;K++){const Q=K/s*l+a,it=Math.cos(Q),N=Math.sin(Q);R.x=J*N,R.y=m*x,R.z=J*it,h.push(R.x,R.y,R.z),f.push(0,x,0),P.x=it*.5+.5,P.y=N*.5*x+.5,d.push(P.x,P.y),_++}for(let K=0;K<s;K++){const Y=L+K,Q=w+K;M===!0?u.push(Q,Q+1,Y):u.push(Q+1,Q,Y),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vr extends ls{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Vr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oa extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const v=new U,M=new U,L=new U;for(let P=0;P<e.length;P+=3)d(e[P+0],v),d(e[P+1],M),d(e[P+2],L),l(v,M,L,E)}function l(E,v,M,L){const P=L+1,R=[];for(let D=0;D<=P;D++){R[D]=[];const J=E.clone().lerp(M,D/P),x=v.clone().lerp(M,D/P),w=P-D;for(let K=0;K<=w;K++)K===0&&D===P?R[D][K]=J:R[D][K]=J.clone().lerp(x,K/w)}for(let D=0;D<P;D++)for(let J=0;J<2*(P-D)-1;J++){const x=Math.floor(J/2);J%2===0?(f(R[D][x+1]),f(R[D+1][x]),f(R[D][x])):(f(R[D][x+1]),f(R[D+1][x+1]),f(R[D+1][x]))}}function c(E){const v=new U;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(E),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function u(){const E=new U;for(let v=0;v<r.length;v+=3){E.x=r[v+0],E.y=r[v+1],E.z=r[v+2];const M=m(E)/2/Math.PI+.5,L=p(E)/Math.PI+.5;o.push(M,1-L)}_(),h()}function h(){for(let E=0;E<o.length;E+=6){const v=o[E+0],M=o[E+2],L=o[E+4],P=Math.max(v,M,L),R=Math.min(v,M,L);P>.9&&R<.1&&(v<.2&&(o[E+0]+=1),M<.2&&(o[E+2]+=1),L<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,v){const M=E*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function _(){const E=new U,v=new U,M=new U,L=new U,P=new dt,R=new dt,D=new dt;for(let J=0,x=0;J<r.length;J+=9,x+=6){E.set(r[J+0],r[J+1],r[J+2]),v.set(r[J+3],r[J+4],r[J+5]),M.set(r[J+6],r[J+7],r[J+8]),P.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),D.set(o[x+4],o[x+5]),L.copy(E).add(v).add(M).divideScalar(3);const w=m(L);g(P,x+0,E,w),g(R,x+2,v,w),g(D,x+4,M,w)}}function g(E,v,M,L){L<0&&E.x===1&&(o[v]=E.x-1),M.x===0&&M.z===0&&(o[v]=L/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.vertices,t.indices,t.radius,t.details)}}const Oo=new U,Fo=new U,Bl=new U,Bo=new un;class mE extends Te{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Hs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:m,c:p}=Bo;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Bo.getNormal(Bl),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let E=0;E<3;E++){const v=(E+1)%3,M=h[E],L=h[v],P=Bo[u[E]],R=Bo[u[v]],D=`${M}_${L}`,J=`${L}_${M}`;J in f&&f[J]?(Bl.dot(f[J].normal)<=r&&(d.push(P.x,P.y,P.z),d.push(R.x,R.y,R.z)),f[J]=null):D in f||(f[D]={index0:c[E],index1:c[v],normal:Bl.clone()})}}for(const _ in f)if(f[_]){const{index0:g,index1:m}=f[_];Oo.fromBufferAttribute(a,g),Fo.fromBufferAttribute(a,m),d.push(Oo.x,Oo.y,Oo.z),d.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new Jt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Gr extends Pf{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Pf().fromJSON(s))}return this}}const gE={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Gp(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,d;if(i&&(r=ME(n,t,r,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let _=e;_<s;_+=e)h=n[_],f=n[_+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return Wr(r,o,e,a,l,d,0),o}};function Gp(n,t,e,i,s){let r,o;if(s===IE(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Lf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Lf(r,n[r],n[r+1],o);return o&&Fa(o,o.next)&&(qr(o),o=o.next),o}function cs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Fa(e,e.next)||ye(e.prev,e,e.next)===0)){if(qr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Wr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&TE(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?vE(n,i,s,r):_E(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),qr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=xE(cs(n),t,e),Wr(n,t,e,i,s,r,2)):o===2&&yE(n,t,e,i,s,r):Wr(cs(n),t,e,i,s,r,1);break}}}function _E(n){const t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let _=i.next;for(;_!==t;){if(_.x>=u&&_.x<=f&&_.y>=h&&_.y<=d&&Bs(s,a,r,l,o,c,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function vE(n,t,e,i){const s=n.prev,r=n,o=n.next;if(ye(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,_=u<h?u<f?u:f:h<f?h:f,g=a>l?a>c?a:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,p=Gc(d,_,t,e,i),E=Gc(g,m,t,e,i);let v=n.prevZ,M=n.nextZ;for(;v&&v.z>=p&&M&&M.z<=E;){if(v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&Bs(a,u,l,h,c,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=g&&M.y>=_&&M.y<=m&&M!==s&&M!==o&&Bs(a,u,l,h,c,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&Bs(a,u,l,h,c,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=E;){if(M.x>=d&&M.x<=g&&M.y>=_&&M.y<=m&&M!==s&&M!==o&&Bs(a,u,l,h,c,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xE(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Fa(s,r)&&Wp(s,i,i.next,r)&&Xr(s,r)&&Xr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),qr(i),qr(i.next),i=n=r),i=i.next}while(i!==n);return cs(i)}function yE(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&RE(o,a)){let l=Xp(o,a);o=cs(o,o.next),l=cs(l,l.next),Wr(o,t,e,i,s,r,0),Wr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ME(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Gp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(CE(c));for(s.sort(SE),r=0;r<s.length;r++)e=EE(s[r],e);return e}function SE(n,t){return n.x-t.x}function EE(n,t){const e=bE(n,t);if(!e)return t;const i=Xp(e,n);return cs(i,i.next),cs(e,e.next)}function bE(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Bs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Xr(e,n)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&wE(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function wE(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function TE(n,t,e,i){let s=n;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,AE(s)}function AE(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Gc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function CE(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function RE(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!PE(n,t)&&(Xr(n,t)&&Xr(t,n)&&LE(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||Fa(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Fa(n,t){return n.x===t.x&&n.y===t.y}function Wp(n,t,e,i){const s=ko(ye(n,t,e)),r=ko(ye(n,t,i)),o=ko(ye(e,i,n)),a=ko(ye(e,i,t));return!!(s!==r&&o!==a||s===0&&zo(n,e,t)||r===0&&zo(n,i,t)||o===0&&zo(e,n,i)||a===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ko(n){return n>0?1:n<0?-1:0}function PE(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xr(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function LE(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xp(n,t){const e=new Wc(n.i,n.x,n.y),i=new Wc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Lf(n,t,e,i){const s=new Wc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function IE(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Li{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Li.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];If(t),Df(i,t);let o=t.length;e.forEach(If);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Df(i,e[l]);const a=gE.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function If(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Df(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Lu extends Te{constructor(t=new Gr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:DE;let v,M=!1,L,P,R,D;p&&(v=p.getSpacedPoints(u),M=!0,f=!1,L=p.computeFrenetFrames(u,!1),P=new U,R=new U,D=new U),f||(m=0,d=0,_=0,g=0);const J=a.extractPoints(c);let x=J.shape;const w=J.holes;if(!Li.isClockWise(x)){x=x.reverse();for(let A=0,S=w.length;A<S;A++){const k=w[A];Li.isClockWise(k)&&(w[A]=k.reverse())}}const Y=Li.triangulateShape(x,w),Q=x;for(let A=0,S=w.length;A<S;A++){const k=w[A];x=x.concat(k)}function it(A,S,k){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(S,k)}const N=x.length,ot=Y.length;function X(A,S,k){let F,O,q;const nt=A.x-S.x,j=A.y-S.y,b=k.x-A.x,y=k.y-A.y,I=nt*nt+j*j,H=nt*y-j*b;if(Math.abs(H)>Number.EPSILON){const $=Math.sqrt(I),Z=Math.sqrt(b*b+y*y),ft=S.x-j/$,G=S.y+nt/$,z=k.x-y/Z,St=k.y+b/Z,lt=((z-ft)*y-(St-G)*b)/(nt*y-j*b);F=ft+nt*lt-A.x,O=G+j*lt-A.y;const at=F*F+O*O;if(at<=2)return new dt(F,O);q=Math.sqrt(at/2)}else{let $=!1;nt>Number.EPSILON?b>Number.EPSILON&&($=!0):nt<-Number.EPSILON?b<-Number.EPSILON&&($=!0):Math.sign(j)===Math.sign(y)&&($=!0),$?(F=-j,O=nt,q=Math.sqrt(I)):(F=nt,O=j,q=Math.sqrt(I/2))}return new dt(F/q,O/q)}const pt=[];for(let A=0,S=Q.length,k=S-1,F=A+1;A<S;A++,k++,F++)k===S&&(k=0),F===S&&(F=0),pt[A]=X(Q[A],Q[k],Q[F]);const xt=[];let vt,Ut=pt.concat();for(let A=0,S=w.length;A<S;A++){const k=w[A];vt=[];for(let F=0,O=k.length,q=O-1,nt=F+1;F<O;F++,q++,nt++)q===O&&(q=0),nt===O&&(nt=0),vt[F]=X(k[F],k[q],k[nt]);xt.push(vt),Ut=Ut.concat(vt)}for(let A=0;A<m;A++){const S=A/m,k=d*Math.cos(S*Math.PI/2),F=_*Math.sin(S*Math.PI/2)+g;for(let O=0,q=Q.length;O<q;O++){const nt=it(Q[O],pt[O],F);mt(nt.x,nt.y,-k)}for(let O=0,q=w.length;O<q;O++){const nt=w[O];vt=xt[O];for(let j=0,b=nt.length;j<b;j++){const y=it(nt[j],vt[j],F);mt(y.x,y.y,-k)}}}const Xt=_+g;for(let A=0;A<N;A++){const S=f?it(x[A],Ut[A],Xt):x[A];M?(R.copy(L.normals[0]).multiplyScalar(S.x),P.copy(L.binormals[0]).multiplyScalar(S.y),D.copy(v[0]).add(R).add(P),mt(D.x,D.y,D.z)):mt(S.x,S.y,0)}for(let A=1;A<=u;A++)for(let S=0;S<N;S++){const k=f?it(x[S],Ut[S],Xt):x[S];M?(R.copy(L.normals[A]).multiplyScalar(k.x),P.copy(L.binormals[A]).multiplyScalar(k.y),D.copy(v[A]).add(R).add(P),mt(D.x,D.y,D.z)):mt(k.x,k.y,h/u*A)}for(let A=m-1;A>=0;A--){const S=A/m,k=d*Math.cos(S*Math.PI/2),F=_*Math.sin(S*Math.PI/2)+g;for(let O=0,q=Q.length;O<q;O++){const nt=it(Q[O],pt[O],F);mt(nt.x,nt.y,h+k)}for(let O=0,q=w.length;O<q;O++){const nt=w[O];vt=xt[O];for(let j=0,b=nt.length;j<b;j++){const y=it(nt[j],vt[j],F);M?mt(y.x,y.y+v[u-1].y,v[u-1].x+k):mt(y.x,y.y,h+k)}}}st(),ht();function st(){const A=s.length/3;if(f){let S=0,k=N*S;for(let F=0;F<ot;F++){const O=Y[F];Nt(O[2]+k,O[1]+k,O[0]+k)}S=u+m*2,k=N*S;for(let F=0;F<ot;F++){const O=Y[F];Nt(O[0]+k,O[1]+k,O[2]+k)}}else{for(let S=0;S<ot;S++){const k=Y[S];Nt(k[2],k[1],k[0])}for(let S=0;S<ot;S++){const k=Y[S];Nt(k[0]+N*u,k[1]+N*u,k[2]+N*u)}}i.addGroup(A,s.length/3-A,0)}function ht(){const A=s.length/3;let S=0;yt(Q,S),S+=Q.length;for(let k=0,F=w.length;k<F;k++){const O=w[k];yt(O,S),S+=O.length}i.addGroup(A,s.length/3-A,1)}function yt(A,S){let k=A.length;for(;--k>=0;){const F=k;let O=k-1;O<0&&(O=A.length-1);for(let q=0,nt=u+m*2;q<nt;q++){const j=N*q,b=N*(q+1),y=S+F+j,I=S+O+j,H=S+O+b,$=S+F+b;Lt(y,I,H,$)}}}function mt(A,S,k){l.push(A),l.push(S),l.push(k)}function Nt(A,S,k){kt(A),kt(S),kt(k);const F=s.length/3,O=E.generateTopUV(i,s,F-3,F-2,F-1);C(O[0]),C(O[1]),C(O[2])}function Lt(A,S,k,F){kt(A),kt(S),kt(F),kt(S),kt(k),kt(F);const O=s.length/3,q=E.generateSideWallUV(i,s,O-6,O-3,O-2,O-1);C(q[0]),C(q[1]),C(q[3]),C(q[1]),C(q[2]),C(q[3])}function kt(A){s.push(l[A*3+0]),s.push(l[A*3+1]),s.push(l[A*3+2])}function C(A){r.push(A.x),r.push(A.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return UE(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vc[s.type]().fromJSON(s)),new Lu(i,t.options)}}const DE={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-h),new dt(f,1-_),new dt(g,1-p)]:[new dt(a,1-l),new dt(u,1-h),new dt(d,1-_),new dt(m,1-p)]}};function UE(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Iu extends Oa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Iu(t.radius,t.detail)}}class Du extends Oa{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Du(t.radius,t.detail)}}class Ba extends Te{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,d=new U,_=new dt;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,u.push(_.x,_.y)}h+=f}for(let g=0;g<s;g++){const m=g*(i+1);for(let p=0;p<i;p++){const E=p+m,v=E,M=E+i+1,L=E+i+2,P=E+1;a.push(v,M,P),a.push(M,L,P)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Uu extends Te{constructor(t=new Gr([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(u){const h=s.length/3,f=u.extractPoints(e);let d=f.shape;const _=f.holes;Li.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=_.length;m<p;m++){const E=_[m];Li.isClockWise(E)===!0&&(_[m]=E.reverse())}const g=Li.triangulateShape(d,_);for(let m=0,p=_.length;m<p;m++){const E=_[m];d=d.concat(E)}for(let m=0,p=d.length;m<p;m++){const E=d[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=g.length;m<p;m++){const E=g[m],v=E[0]+h,M=E[1]+h,L=E[2]+h;i.push(v,M,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return NE(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Uu(i,t.curveSegments)}}function NE(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class ya extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new U,f=new U,d=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){const E=[],v=p/i;let M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const P=L/e;h.x=-t*Math.cos(s+P*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+P*r)*Math.sin(o+v*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(P+M,1-v),E.push(c++)}u.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const v=u[p][E+1],M=u[p][E],L=u[p+1][E],P=u[p+1][E+1];(p!==0||o>0)&&d.push(v,M,P),(p!==i-1||l<Math.PI)&&d.push(M,L,P)}this.setIndex(d),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nu extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new U,h=new U,f=new U;for(let d=0;d<=i;d++)for(let _=0;_<=s;_++){const g=_/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(g),h.y=(t+e*Math.cos(m))*Math.sin(g),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let _=1;_<=s;_++){const g=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,E=(s+1)*d+_;o.push(g,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class OE extends Oi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class ss extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vp,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class FE extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const zl=new ue,Uf=new U,Nf=new U;class BE{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eu,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nf),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zE extends BE{constructor(){super(new bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kE extends FE{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new zE}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Of=new ue;class HE{constructor(t,e,i=0,s=1/0){this.ray=new Mu(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Su,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Of.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(t,e=!0,i=[]){return Xc(t,this,i,e),i.sort(Ff),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,i,e);return i.sort(Ff),i}}function Ff(n,t){return n.distance-t.distance}function Xc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Xc(r[o],t,e,!0)}}class VE extends Hc{constructor(t=10,e=10,i=4473924,s=8947848){i=new Kt(i),s=new Kt(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,_=-a;f<=e;f++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);const g=f===r?i:s;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}const u=new Te;u.setAttribute("position",new Jt(l,3)),u.setAttribute("color",new Jt(c,3));const h=new Pr({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hu);const kl=360,GE=100,ge=(n,t)=>n+Math.random()*(t-n);function WE(){const t=new Uint8Array(16384);for(let i=0;i<64;i++)for(let s=0;s<64;s++){const r=s/64*2-1,o=i/64*2-1,a=Math.hypot(r,o),l=Math.max(0,1-a),c=.69+.23*Math.sin(r*13+Math.cos(o*9))*Math.sin(o*16+r*9);t.set([255,255,255,Math.round(255*l*l*c)],(i*64+s)*4)}const e=new Tu(t,64,64);return e.magFilter=cn,e.needsUpdate=!0,e}class XE{constructor(t){Et(this,"metal",new ss({roughness:.61,metalness:.56,emissive:2106928,side:en}));Et(this,"debris",[new di(1.6,.105,.82),new di(2.15,.22,.22),new ls(.42,.52,1.18,8,1,!0).rotateZ(Math.PI/2)].map(t=>new tE(t,this.metal,kl)));Et(this,"texture",WE());Et(this,"smoke",new we);Et(this,"chunks",[]);Et(this,"puffs",[]);Et(this,"seen",new Set);Et(this,"wrecks",new Map);Et(this,"nextSmoke",new Map);Et(this,"nextFire",new Map);Et(this,"stamp",0);Et(this,"transform",new Pe);for(const e of this.debris)e.count=0,e.frustumCulled=!1,e.instanceMatrix.setUsage(y_);for(let e=0;e<GE;e++){const i=new JS(new Fp({map:this.texture,transparent:!0,depthWrite:!1}));i.visible=!1,this.puffs.push({sprite:i,velocity:new U,age:1,life:0,size:0,alpha:0}),this.smoke.add(i)}t.add(...this.debris,this.smoke)}wreckTime(t){return this.wrecks.get(t)??-1/0}scatter(t,e,i,s,r){const o=r?44:13,a=new Kt(Tn[e]);for(let l=0;l<o;l++){const c=Math.random()*Math.PI*2,u=r?ge(3.5,14):ge(2,9);this.chunks.push({position:new U(t.x+ge(-.3,.3),ge(.75,1.55),t.z+ge(-.3,.3)),velocity:new U(Math.cos(c)*u+i,ge(-.45,1.7),Math.sin(c)*u+s),spin:new Nn(ge(-5,5),ge(-7,7),ge(-6,6)),age:0,life:r?ge(1.1,2.6):ge(.38,.98),size:r?ge(.17,.85):ge(.08,.31),kind:r&&l<3?2:l%4===3?1:0,color:l%4===0?a:new Kt(l%2?"#d1d9e0":"#758896")})}this.chunks.length>kl&&this.chunks.splice(0,this.chunks.length-kl)}puff(t,e,i,s,r,o){const a=this.puffs.find(l=>!l.sprite.visible);a&&(a.sprite.visible=!0,a.sprite.position.set(t.x,ge(.9,1.35),t.z),a.sprite.material.rotation=ge(0,Math.PI*2),a.sprite.material.color.set(o??"#b3acb4"),a.sprite.material.blending=o?Ws:is,a.velocity.set(e,ge(-.08,.26),i),a.age=0,a.life=o?ge(.14,.34):ge(1.1,2.5),a.size=s,a.alpha=r)}update(t,e){const i=this.stamp?Math.min(.08,Math.max(0,e-this.stamp)):0;this.stamp=e;const s=new Set;for(const r of t.impacts)s.add(r.id),this.seen.has(r.id)||(this.scatter(r,r.ship,r.vx*.085,r.vz*.085,!1),this.puff(r,r.vx*.035,r.vz*.035,4.2,.95,"#ff8b45"),this.puff(r,0,0,2.3,1,"#fff4ca"));for(const r of this.seen)r>=t.nextShot-512&&s.add(r);this.seen=s;for(const r of t.ships){if(r.hull<=0){if(!this.wrecks.has(r.id)){this.wrecks.set(r.id,e),this.scatter(r,r.id,r.vx*.45,r.vz*.45,!0),this.puff(r,0,0,15,1,"#ff8a43"),this.puff(r,0,0,7,1,"#fff3b0");for(let u=0;u<8;u++)this.puff({x:r.x+ge(-2,2),z:r.z+ge(-2,2)},ge(-4,4),ge(-4,4),ge(2,4),.58)}continue}const o=rs(r);if(o<=0)continue;const a=Math.cos(r.angle),l=Math.sin(r.angle),c={x:r.x-a*1.78,z:r.z-l*1.78};if(e>=(this.nextSmoke.get(r.id)??0)&&(this.nextSmoke.set(r.id,e+.38-o*.28),this.puff(c,r.vx*.2-a*1.25,r.vz*.2-l*1.25,1.9+o*3.3,.36+o*.55)),o>=.38&&e>=(this.nextFire.get(r.id)??0)){this.nextFire.set(r.id,e+ge(.13,.38)*(1.4-o));const u=ge(-.65,.65),h={x:c.x-l*u,z:c.z+a*u};this.puff(h,r.vx*.38-a*2,r.vz*.38-l*2,2.2+o*2.1,.7+.25*o,"#ff642b"),this.puff(h,r.vx*.44-a,r.vz*.44-l,1.5+o,.81,"#ffcc73")}}this.chunks=this.chunks.filter(r=>(r.age+=i,r.age<r.life));for(const r of this.debris)r.count=0;this.chunks.forEach(r=>{const o=this.debris[r.kind],a=o.count++;r.position.addScaledVector(r.velocity,i),this.transform.position.copy(r.position),this.transform.rotation.set(r.spin.x*r.age,r.spin.y*r.age,r.spin.z*r.age);const l=r.size*Math.min(1,(r.life-r.age)*4);this.transform.scale.setScalar(l),this.transform.updateMatrix(),o.setMatrixAt(a,this.transform.matrix),o.setColorAt(a,r.color)});for(const r of this.debris)r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0);for(const r of this.puffs){if(!r.sprite.visible)continue;if(r.age+=i,r.age>=r.life){r.sprite.visible=!1;continue}const o=r.age/r.life;r.sprite.position.addScaledVector(r.velocity,i),r.sprite.scale.setScalar(r.size*(.65+o*1.5)),r.sprite.material.opacity=r.alpha*(1-o)**1.5}}reset(){this.chunks.length=0,this.stamp=0;for(const t of this.debris)t.count=0;this.seen.clear(),this.wrecks.clear(),this.nextSmoke.clear(),this.nextFire.clear();for(const t of this.puffs)t.sprite.visible=!1}dispose(){for(const t of this.debris)t.dispose(),t.geometry.dispose();this.metal.dispose();for(const t of this.puffs)t.sprite.material.dispose();this.texture.dispose()}}class Bf{constructor(t){Et(this,"scene",new Op);Et(this,"camera",new gn(49,1,.1,10));Et(this,"target");const e=document.createElement("canvas");e.width=2048,e.height=1024;const i=e.getContext("2d");i.fillStyle="#070a12",i.fillRect(0,0,e.width,e.height);let s=48271;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let a=0;a<34;a++){const l=r()*e.width,c=r()*e.height,u=55+r()*180;for(const h of[-e.width,0,e.width]){const f=l+h,d=i.createRadialGradient(f,c,0,f,c,u);d.addColorStop(0,a%2?"#29426535":"#44315030"),d.addColorStop(.55,a%2?"#23344f19":"#38284717"),d.addColorStop(1,"#00000000"),i.fillStyle=d,i.fillRect(f-u,c-u,u*2,u*2)}}for(let a=0;a<4350;a++){const l=r()*e.width,c=Math.acos(r()*2-1)/Math.PI*e.height,u=r()>.975,h=u?1.3+r()*1.4:.55+r()*.7;i.fillStyle=r()>.55?"#c5daff":"#ffe3ca",i.globalAlpha=u?.75+r()*.24:.18+r()*.42,i.fillRect(l,c,h,h)}const o=new eE(e);o.colorSpace=mn,this.target=new Rp(768),this.target.fromEquirectangularTexture(t,o),this.scene.background=this.target.texture,o.dispose()}render(t,e,i){this.camera.aspect!==i&&(this.camera.aspect=i,this.camera.updateProjectionMatrix()),this.camera.quaternion.copy(e.quaternion),t.clear(),t.render(this.scene,this.camera),t.clearDepth()}dispose(){this.target.dispose()}}const qc=[["#362574","#b15fca","#f3b0de"],["#124458","#36a8b3","#a7eddb"],["#773a34","#d87745","#f9d698"],["#273568","#546dcc","#b6c4fa"],["#3e5228","#8fae4e","#e8e2a0"]];function qE(n){const[t,e,i]=qc[n.palette].map(c=>new Kt(c)),s=256,r=128,o=new Uint8Array(s*r*4),a=new Kt;for(let c=0;c<r;c++)for(let u=0;u<s;u++){const h=u/s*Math.PI*2,f=c/r,d=Math.sin(h*2+f*13+n.tilt)*.72+Math.sin(h*7-f*21)*.18,_=.53+Math.sin(f*39+d)*.24+Math.sin(f*118+d*1.6)*.14;a.copy(t).lerp(e,Math.min(1,_*1.43)).lerp(i,Math.max(0,_-.46));const g=(c*s+u)*4;o.set([a.r*255,a.g*255,a.b*255,255],g)}const l=new Tu(o,s,r);return l.wrapS=ha,l.magFilter=cn,l.needsUpdate=!0,l}class YE{constructor(t,e){Et(this,"bodies",new we);Et(this,"lights",[]);Et(this,"textures",[]);Et(this,"seed");this.scene=t,this.seed=e.seed;for(const[i,s]of e.stars.entries()){const r=new Zt(new ya(s.radius,24,16),new tn({color:s.color,toneMapped:!1}));r.position.set(s.x,s.height,s.z),this.bodies.add(r);const o=new kE(s.color,i===0?e.stars.length===1?4.4:3.4:1.85);o.castShadow=!0,o.shadow.mapSize.set(i===0?2048:1024,i===0?2048:1024);const a=o.shadow.camera;a.left=a.bottom=-65,a.right=a.top=65,a.near=5,a.far=220,a.updateProjectionMatrix(),o.shadow.normalBias=.09,o.shadow.bias=-2e-4,this.lights.push(o),t.add(o,o.target)}for(const i of e.planets){const s=new we;s.position.set(i.x,0,i.z);const r=qE(i);this.textures.push(r);const o=new Zt(new ya(i.radius,36,24),new ss({map:r,roughness:.9,emissive:qc[i.palette][0],emissiveIntensity:.22}));if(o.rotation.z=i.tilt,o.castShadow=o.receiveShadow=!0,s.add(o),i.ringed){const a=new we;a.rotation.set(-1.19,.32,i.tilt);for(const[l,c,u]of[[1.2,1.42,.46],[1.45,1.52,.22],[1.54,1.7,.32]])a.add(new Zt(new Ba(i.radius*l,i.radius*c,64),new tn({color:qc[i.palette][2],side:en,transparent:!0,opacity:u,depthWrite:!1})));s.add(a)}this.bodies.add(s)}t.add(this.bodies)}update(t,e){this.lights.forEach((i,s)=>{const r=t.stars[s];i.target.position.copy(e),i.position.set(r.x,r.height,r.z).sub(e).normalize().multiplyScalar(98).add(e)})}dispose(){this.scene.remove(this.bodies),this.bodies.traverse(t=>{t instanceof Zt&&(t.geometry.dispose(),t.material.dispose())});for(const t of this.lights)this.scene.remove(t,t.target),t.dispose();for(const t of this.textures)t.dispose()}}class KE{constructor(t){Et(this,"canvas",document.createElement("canvas"));Et(this,"paint",this.canvas.getContext("2d"));Et(this,"point",new U);Et(this,"width",1);Et(this,"height",1);this.canvas.className="radar-canvas",this.canvas.setAttribute("aria-hidden","true"),this.canvas.hidden=!0,t.append(this.canvas)}resize(t,e){const i=Math.min(devicePixelRatio,1.7);this.width=t,this.height=e,this.canvas.width=Math.round(t*i),this.canvas.height=Math.round(e*i),this.paint.setTransform(this.canvas.width/t,0,0,this.canvas.height/e,0,0)}render(t,e,i){const{width:s,height:r}=this,o=this.paint,a=f=>(this.point.set(f.x,0,f.z).project(i),[(this.point.x+1)*s/2,(1-this.point.y)*r/2]),[l,c]=a(e),u=i.zoom*r/(i.top-i.bottom);o.fillStyle="#071419",o.fillRect(0,0,s,r);const h=o.createRadialGradient(l,c,0,l,c,Math.max(s,r)*.77);h.addColorStop(0,"#102e32"),h.addColorStop(1,"#071419"),o.fillStyle=h,o.fillRect(0,0,s,r),o.lineWidth=1,o.font="11px monospace";for(const f of[12,24,36,48,60])o.strokeStyle="#7bd7bd42",o.beginPath(),o.ellipse(l,c,f*u,f*u*.712,0,0,Math.PI*2),o.stroke(),o.fillStyle="#8bcbbd",o.fillText(String(f),l+5,c-f*u*.712+12);o.strokeStyle="#5eaf9d35",o.beginPath(),o.moveTo(l,0),o.lineTo(l,r),o.moveTo(0,c),o.lineTo(s,c),o.stroke();for(const f of t.galaxy.planets){const[d,_]=a(f);o.beginPath(),o.ellipse(d,_,f.radius*u,f.radius*u*.712,0,0,Math.PI*2),o.fillStyle="#213b51",o.fill(),o.strokeStyle="#8ca6c4",o.stroke(),o.fillStyle="#b2c9e0",o.fillText("PLANET",d-21,_+4)}for(const f of t.asteroids){const[d,_]=a(f),g=f.radius*u;o.strokeStyle=An[f.kind].color,o.globalAlpha=f.drone>=0?.9:.48,o.beginPath(),o.ellipse(d,_,g,g*.712,0,0,Math.PI*2),o.stroke(),o.globalAlpha=1}for(const f of t.salvage){if(f.collected||f.availableAt>t.clock)continue;const[d,_]=a(f);o.fillStyle="#ffedb3",o.fillRect(d-2,_-2,5,5)}for(const f of t.ships){if(f.hull<=0)continue;const d=f.x-e.x,_=f.z-e.z,g=Math.hypot(d,_);if(g>65)continue;const[m,p]=a(f),[E,v]=a({x:f.x+Math.cos(f.angle),z:f.z+Math.sin(f.angle)});if(o.save(),o.translate(m,p),o.rotate(Math.atan2(v-p,E-m)),o.fillStyle=Tn[f.id],o.beginPath(),o.moveTo(9,0),o.lineTo(-5,-5),o.lineTo(-3,0),o.lineTo(-5,5),o.closePath(),o.fill(),o.restore(),f.id===e.id)continue;const M=g>.01?((f.vx-e.vx)*d+(f.vz-e.vz)*_)/g:0;o.fillStyle=M<-.5?"#ff9d90":M>.5?"#8dcef1":"#c0e8db",o.fillText(Cr[f.id]+" "+(M>=0?"+":"")+M.toFixed(1),m+11,p+4)}}dispose(){this.canvas.remove()}}const $E=new U(37,53,37),jE=new wi(new U(0,1,0),0),zf=n=>{const t=Math.sin(n*129.8+17.2)*43758.54;return t-Math.floor(t)},Si=(n,t,e=0)=>n.position.set(t.x,e,t.z),ui=(n,t=.44)=>new ss({color:n,roughness:.57,metalness:t});function se(n,t,e,i){const s=new Zt(new di(e[0],e[1],e[2]),t);return s.position.set(i[0],i[1],i[2]),n.add(s),s}const kf=[{prow:.78,shoulder:1.36,rear:1.23,deck:.92,panel:"#d7dad7",stripe:"#dd6834"},{prow:1.05,shoulder:1.26,rear:1.48,deck:.78,panel:"#b9c5cd",stripe:"#a34835"},{prow:.63,shoulder:1.12,rear:1.26,deck:1.09,panel:"#d7cfbd",stripe:"#d28b42"},{prow:.88,shoulder:1.54,rear:1.02,deck:.87,panel:"#b4bec8",stripe:"#7485a0"}];function Hl(n,t,e,i,s){const r=new Gr(e.map(([a,l])=>new dt(a,-l))),o=new Zt(new Lu(r,{depth:s,bevelThickness:.09,bevelSize:.09,bevelSegments:1,steps:1}),t);o.rotation.x=-Math.PI/2,o.position.y=i,n.add(o)}function Ds(n,t,e,i,s,r,o){const a=new Zt(new ls(r,r,o,10),t);a.rotation.z=-Math.PI/2,a.position.set(e,i,s),n.add(a)}function ZE(n,t){const e=new we,i=kf[t%kf.length],s=ui(i.panel,.28),r=ui("#262c35",.53),o=ui("#64717a",.52),a=ui(i.stripe,.2),l=new ss({color:n,metalness:.19,roughness:.55}),c=new tn({color:n}),u=new ss({color:"#182d39",roughness:.3,metalness:.46}),{prow:h,shoulder:f,rear:d,deck:_}=i;Hl(e,r,[[2.68,-h*.77],[2.68,h*.77],[1.85,f],[-1.86,d],[-2.55,d*.72],[-2.55,-d*.72],[-1.86,-d],[1.85,-f]],-.08,.48),Hl(e,s,[[2.66,-h*.68],[2.66,h*.68],[2.12,h],[.41,f*.79],[-.45,f*.58],[-.84,-f*.62],[.41,-f*.79],[2.12,-h]],.43,.29),se(e,r,[2.07,.54,d*1.19],[-1.25,.48,0]),se(e,s,[1.68,.27,d*.68],[-1.35,.87,0]),se(e,r,[.96,.31,.8],[.52,_-.06,0]),se(e,u,[.24,.18,.61],[.99,_,0]),se(e,u,[.61,.09,.58],[.51,_+.12,0]),se(e,s,[.32,.085,.62],[.06,_+.14,0]),se(e,a,[.22,.045,h*1.33],[2.25,.785,0]),Hl(e,l,[[.97,-h*.74],[1.95,-h*.75],[2.13,-h*.5],[2.13,h*.5],[1.95,h*.75],[.97,h*.74],[1.33,0]],.714,.055),se(e,l,[1.44,.09,d*.49],[-1.33,1.03,0]);const g=tc[0];Ds(e,r,g.x-.24,g.y,g.z,.14,.54),Ds(e,o,g.x-.09,g.y,g.z,.173,.12);for(const R of[-1,1]){const D=R*(f*.75+.17);se(e,o,[2.55,.25,.3],[-.56,.42,D]),se(e,s,[1.11,.55,.4],[.66,.32,D]),se(e,l,[1.08,.1,.39],[.66,.645,D]),se(e,a,[.23,.11,.44],[.97,.65,D]),se(e,c,[.5,.054,.14],[.12,.69,R*(f*.68)]),se(e,c,[.22,.12,.14],[2.43,.58,R*h*.56]);for(let x=0;x<5;x++)se(e,x%2?o:s,[.13,.23,.47],[-.57-x*.235,.66,R*(d*.63+.14)]);const J=R*d*.52;Ds(e,r,-2.34,.27,J,.32,.74),Ds(e,o,-2.69,.27,J,.36,.17),Ds(e,a,-2.49,.27,J,.335,.09),Ds(e,c,-2.78,.27,J,.19,.025)}const m=new we,p=new we,E=new we,v=new tn({color:n,transparent:!0,opacity:.5,depthWrite:!1,blending:Ws}),M=[{x:-2.32,y:.49,z:0},{x:-2.13,y:.31,z:-1.28},{x:-2.13,y:.31,z:1.28}];for(const[R,D]of M.entries()){const J=new we,x=new Zt(new ls(.4,.53,1.86,8),r);x.rotation.z=-Math.PI/2,x.position.set(D.x,D.y,D.z),J.add(x);const w=new Zt(new Nu(.42,.075,5,10),s);w.rotation.y=Math.PI/2,w.position.set(D.x-.96,D.y,D.z),J.add(w);const K=new Zt(new Vr(.41,1,10),v);K.rotation.z=Math.PI/2,K.position.set(D.x-1.46,D.y,D.z),K.name="exhaust",J.add(K),m.add(J);const Y=new we,Q=R===0?-.72:R===1?.72:0,it=R===2?1.1:.68;se(Y,s,[1.38,.64,.72],[-.91,it,Q]),se(Y,r,[1.19,.22,.78],[-.92,it+.31,Q]);for(const pt of[-.32,.05,.42])se(Y,l,[.19,.15,.74],[-.92+pt,it+.08,Q]);p.add(Y);const N=tc[R+1],ot=new we,X=new Zt(new ls(.42,.52,.28,8),r);X.position.set(N.x-1.02,N.y-.18,N.z),ot.add(X),se(ot,s,[1.14,.2,.26],[N.x-.57,N.y,N.z]),se(ot,r,[.23,.29,.31],[N.x-.115,N.y,N.z]),se(ot,c,[.25,.08,.08],[N.x-.78,N.y+.12,N.z]),E.add(ot)}const L=new we;L.name="scorching";const P=new ss({color:"#211a1a",transparent:!0,opacity:.82,depthWrite:!1,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2});for(const[R,[D,J,x]]of[[1.68,.733,-.48],[.35,.733,.69],[-1.36,1.02,.12],[2.22,.734,.47]].entries()){const w=new Zt(new Pu(.42+R%2*.14,8),P);w.rotation.x=-Math.PI/2,w.scale.y=.53,w.position.set(D,J,x),L.add(w)}return e.add(L),m.name="engine",p.name="quarters",E.name="turret",e.add(m,p,E),e}function JE(n){const t=new Iu(1,1),e=t.attributes.position,i=[];for(let s=0;s<e.count;s++){const r=e.getX(s),o=e.getY(s),a=e.getZ(s),l=.8+zf(r*3+o*4+a*5+n*.79)*.32;e.setXYZ(s,r*l,o*l*.76,a*l);const c=.48+zf(r+o*3+a*9+n)*.51;i.push(c,c,c)}return t.computeVertexNormals(),t.setAttribute("color",new Jt(i,3)),t}class QE{constructor(t,e=()=>{}){Et(this,"scene",new Op);Et(this,"galaxy");Et(this,"clamps",[]);Et(this,"camera",new bu);Et(this,"renderer");Et(this,"sky");Et(this,"radar");Et(this,"xrayMaterials",Tn.map(t=>new Pr({color:t,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1})));Et(this,"contextLost",!1);Et(this,"failedSensor");Et(this,"renderingNotice","");Et(this,"effects",new XE(this.scene));Et(this,"ray",new HE);Et(this,"cursor",new dt);Et(this,"rocks",[]);Et(this,"rings",[]);Et(this,"ships",[]);Et(this,"salvage",new Map);Et(this,"drones",[]);Et(this,"shots",[]);Et(this,"shotGeometry",new di(1.4,.09,.12));Et(this,"shotMaterials",Tn.map(t=>new tn({color:t})));Et(this,"zones",new we);Et(this,"zoneKey","");Et(this,"selection");Et(this,"observer");Et(this,"target",new U);Et(this,"followerVelocity",new U);Et(this,"desiredTarget",new U);Et(this,"cameraShake",new U);Et(this,"cameraTime");Et(this,"followedId",-1);Et(this,"followedHull",0);Et(this,"shake",0);Et(this,"width",0);Et(this,"height",0);Et(this,"onContextLost",t=>{t.preventDefault(),this.contextLost=!0});Et(this,"onContextRestored",()=>{this.sky.dispose(),this.sky=new Bf(this.renderer),this.contextLost=!1,this.failedSensor=void 0});this.host=t,this.reportRendering=e,this.renderer=new jS({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)),this.renderer.setClearColor(0,0),this.renderer.toneMapping=ap,this.renderer.outputColorSpace=mn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=rp,t.append(this.renderer.domElement),this.radar=new KE(t);const i=new Zt(new Zs(xe*2,xe*2),new OE({opacity:.54,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=-.62,i.receiveShadow=!0,this.scene.add(i);const s=new VE(xe*2,54,"#253751","#162538");s.position.y=-.68;const r=s.material;r.transparent=!0,r.opacity=.46,this.scene.add(s,this.zones);const o=[new U(-xe,-.5,-xe),new U(xe,-.5,-xe),new U(xe,-.5,xe),new U(-xe,-.5,xe)];this.scene.add(new Cf(new Te().setFromPoints(o),new Pr({color:"#41617e"}))),this.sky=new Bf(this.renderer),this.renderer.domElement.addEventListener("webglcontextlost",this.onContextLost),this.renderer.domElement.addEventListener("webglcontextrestored",this.onContextRestored),this.renderer.autoClear=!1,this.selection=this.ring("#ffffff"),this.scene.add(this.selection),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(t),this.resize()}setRenderingNotice(t){t!==this.renderingNotice&&(this.renderingNotice=t,this.reportRendering(t))}resize(){const{clientWidth:t,clientHeight:e}=this.host;if(!t||!e)return;this.width=t,this.height=e;const i=Math.max(29,40/(t/e));this.camera.left=-i*t/e,this.camera.right=-this.camera.left,this.camera.top=i,this.camera.bottom=-i,this.camera.near=.1,this.camera.far=390,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.radar.resize(t,e)}ring(t){const e=new Zt(new Ba(.96,1,64),new tn({color:t,side:en,transparent:!0,opacity:.9,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.visible=!1,e}pointer(t,e){const i=this.host.getBoundingClientRect();if(!this.width||!this.height)return{point:null,rock:-1};this.cursor.set((t-i.left)/this.width*2-1,1-(e-i.top)/this.height*2),this.ray.setFromCamera(this.cursor,this.camera);const s=this.ray.intersectObjects(this.rocks)[0];return{point:this.ray.ray.intersectPlane(jE,new U),rock:(s==null?void 0:s.object.userData.id)??-1}}updateZones(t){const e=t.asteroids.filter(i=>i.drone>=0).map(i=>[i.id,i.drone,i.x,i.z].join("/")).join(",");if(e!==this.zoneKey){this.zoneKey=e;for(const i of this.zones.children)i.geometry.dispose(),i.material.dispose();this.zones.clear();for(const i of t.ships){const s=ca(t,i.id);if(s.length<2)continue;const r=Tn[i.id],o=s.map(h=>new U(h.x,.2,h.z)),a=s.length===2?[s[0],s[1]]:s,l=new(s.length===2?Au:Cf)(new Te().setFromPoints(o),new Pr({color:r}));this.zones.add(l);for(let h=0;h<(s.length===2?1:a.length);h++){const f=a[h],d=a[(h+1)%a.length],_=Math.hypot(f.x-d.x,f.z-d.z),g=new Zt(new Zs(_,1.5),new tn({color:r,transparent:!0,opacity:.16,depthWrite:!1,blending:Ws,side:en}));g.rotation.order="YXZ",g.rotation.x=-Math.PI/2,g.rotation.y=-Math.atan2(d.z-f.z,d.x-f.x),g.position.set((f.x+d.x)/2,.13,(f.z+d.z)/2),this.zones.add(g)}const c=s.length===2?(()=>{const[h,f]=s,d=new Gr,_=Math.atan2(f.z-h.z,f.x-h.x);return d.absarc(h.x,-h.z,4,-_+Math.PI/2,-_+Math.PI*1.5),d.absarc(f.x,-f.z,4,-_-Math.PI/2,-_+Math.PI/2),d})():new Gr(s.map(h=>new dt(h.x,-h.z))),u=new Zt(new Uu(c),new tn({color:r,side:en,transparent:!0,opacity:.1,depthWrite:!1}));u.rotation.x=-Math.PI/2,this.zones.add(u)}}}reset(){var t;this.effects.reset(),(t=this.galaxy)==null||t.dispose(),this.galaxy=void 0;for(const e of this.salvage.values())this.scene.remove(e),e.traverse(i=>{i instanceof Zt&&(i.geometry.dispose(),i.material.dispose())});this.salvage.clear();for(const e of[this.rocks,this.rings,this.ships,this.drones,this.clamps]){for(const i of e)i&&this.scene.remove(i),i==null||i.traverse(s=>{s instanceof Zt?(s.geometry.dispose(),s.material.dispose()):s instanceof Hc&&s.geometry.dispose()});e.length=0}this.target.set(0,0,0),this.followerVelocity.set(0,0,0),this.cameraTime=void 0,this.followedId=-1,this.shake=0}follow(t,e,i){const s=this.cameraTime===void 0?0:Math.min(.05,Math.max(0,e-this.cameraTime));this.cameraTime=e;const r=Math.hypot(t.vx,t.vz),o=Math.min(1,r/Math.max(1,ua(t))),a=i?0:.31+o*.12;this.desiredTarget.set(t.x+t.vx*a,0,t.z+t.vz*a),s||this.target.copy(this.desiredTarget);const l=23,c=Math.exp(-6.5*s);this.followerVelocity.x=(this.followerVelocity.x+(this.desiredTarget.x-this.target.x)*l*s)*c,this.followerVelocity.z=(this.followerVelocity.z+(this.desiredTarget.z-this.target.z)*l*s)*c,this.target.addScaledVector(this.followerVelocity,s),t.id===this.followedId&&t.hull<this.followedHull&&(this.shake=Math.min(.61,this.shake+(this.followedHull-t.hull)*.026)),this.followedId=t.id,this.followedHull=t.hull,this.shake*=Math.exp(-8*s),this.cameraShake.set(Math.sin(e*101),Math.cos(e*77)*.38,Math.sin(e*83)*.71).multiplyScalar(this.shake),this.camera.position.copy(this.target).add($E).add(this.cameraShake),this.camera.lookAt(this.desiredTarget.copy(this.target).add(this.cameraShake));const u=Math.max(0,(t.fireHold-.12)/1.23)*.14,h=i?1:1-o*.085+u,f=s?F_.lerp(this.camera.zoom,h,1-Math.exp(-4*s)):h;Math.abs(this.camera.zoom-f)>5e-5&&(this.camera.zoom=f,this.camera.updateProjectionMatrix())}render(t,e,i,s,r,o="visible"){var h,f,d,_;((h=this.galaxy)==null?void 0:h.seed)!==t.galaxy.seed&&(this.reset(),this.galaxy=new YE(this.scene,t.galaxy));const a=t.ships[e]??t.ships[0];this.effects.update(t,s);const l=r||a.hull>0||s-this.effects.wreckTime(a.id)<1.2?a:t.ships.find(g=>g.hull>0)??a;this.follow(l,s,r),this.galaxy.update(t.galaxy,this.target),this.updateZones(t);for(const g of this.clamps)g&&(g.visible=!1);for(const g of t.asteroids){if(!this.rocks[g.id]){const E=An[g.kind].color,v=new Zt(JE(g.id),new ss({color:E,emissive:E,emissiveIntensity:.13,vertexColors:!0,flatShading:!0,roughness:.95}));v.castShadow=v.receiveShadow=!0,v.userData.id=g.id,this.rocks[g.id]=v,this.scene.add(v),this.rings[g.id]=this.ring(E),this.scene.add(this.rings[g.id])}const m=this.rocks[g.id];Si(m,g,.1),m.scale.setScalar(g.radius),m.rotation.set(g.id*.7,g.id+g.spin+(r?s*.13:0),g.id*.22);const p=this.rings[g.id];if(p.visible=g.drone>=0,p.visible){const E=t.drones[g.drone].owner;Si(p,g,.09),p.scale.setScalar(g.radius+.65),p.material.color.set(Tn[E]);let v=this.clamps[g.drone];if(!v){v=new we,se(v,ui("#879ba5"),[1.22,.29,.89],[0,0,0]),se(v,new tn({color:Tn[E]}),[.47,.09,.68],[0,.18,0]);for(const[M,L]of[-1,1].entries()){se(v,ui("#3f4d55"),[.44,.29,.26],[.57,0,L*.38]);const P=new Zt(new Vr(.15,.94,9),new tn({color:M===0?"#8dedff":"#c5faff",transparent:!0,opacity:.77,blending:Ws,depthWrite:!1}));P.rotation.z=-Math.PI/2,P.position.set(1.12,0,L*.38),v.add(P)}this.clamps[g.drone]=v,this.scene.add(v)}v.visible=!0,Si(v,g,g.radius*.97+.25),v.rotation.y=-Math.atan2(g.vz,g.vx);for(const[M,L]of v.children.entries())L instanceof Zt&&L.geometry instanceof Vr&&(L.scale.y=.8+Math.sin(s*44+M*3)*.28)}}const c=t.asteroids[i];this.selection.visible=!!c,c&&(Si(this.selection,c,.27),this.selection.scale.setScalar(c.radius+1.18));for(const g of t.ships){if(!this.ships[g.id]){const P=ZE(Tn[g.id],g.id),R=[];P.traverse(D=>{var J;D instanceof Zt&&D.name!=="exhaust"&&((J=D.parent)==null?void 0:J.name)!=="scorching"&&(D.castShadow=D.receiveShadow=!0,R.push(D))});for(const D of R){D.layers.set(2);const J=new Hc(new mE(D.geometry,24),this.xrayMaterials[g.id]);J.layers.set(1),J.renderOrder=10,D.add(J)}this.ships[g.id]=P,this.scene.add(P)}const m=this.ships[g.id];for(const P of["engine","quarters","turret"])(f=m.getObjectByName(P))==null||f.children.forEach((R,D)=>{R.visible=D<g[P]});const p=rs(g);(d=m.getObjectByName("scorching"))==null||d.children.forEach((P,R)=>{P.visible=p>=.15+R*.145}),m.visible=g.hull>0;const E=Ki(g);m.scale.set(E.length,1,E.width);const v=Math.hypot(g.vx,g.vz),M=-Math.sin(g.angle)*g.vx+Math.cos(g.angle)*g.vz;m.rotation.set(-M*.015,-g.angle,0,"YXZ");const L=Math.min(1,v/ua(g));(_=m.getObjectByName("engine"))==null||_.children.forEach((P,R)=>{const D=P.getObjectByName("exhaust");D&&(D.visible=L>.065,D.scale.y=L*(1.1+g.engine*.27)*(1+Math.sin(s*37+R)*.18))}),Si(m,g,.57+Math.sin(s*3+g.id)*.1)}for(const g of this.salvage.values())g.visible=!1;for(const g of t.salvage){if(g.collected||t.clock<g.availableAt&&t.winner===null)continue;let m=this.salvage.get(g.id);if(!m){m=new we;const E=new we;E.name="crate",se(E,ui("#99a9bc"),[1.55,.72,1.09],[0,0,0]),se(E,ui("#374153"),[.45,.8,1.16],[0,0,0]);const v=new tn({color:"#ffedb3"});se(E,v,[.24,.1,.81],[0,.42,0]),se(E,v,[.85,.1,.22],[0,.42,0]);const M=new Zt(new Du(.39),v);M.position.y=2.6;const L=this.ring("#ffedb3");L.visible=!0,L.scale.setScalar(ep),L.material.opacity=.36,m.add(E,M,L),this.salvage.set(g.id,m),this.scene.add(m)}m.visible=!0,Si(m,g,.13);const p=m.getObjectByName("crate");p.position.y=.92+Math.sin(s*3+g.id)*.14,p.rotation.y=s*1.45+g.id}for(const g of t.drones){if(!this.drones[g.id]){const p=new we;se(p,ui("#516273"),[.8,.27,.66],[0,0,0]),se(p,new tn({color:Tn[g.owner]}),[.62,.12,.15],[0,.17,0]),p.traverse(E=>{E instanceof Zt&&(E.castShadow=E.receiveShadow=!0)}),this.drones[g.id]=p,this.scene.add(p)}const m=this.drones[g.id];m.visible=g.phase!=="idle"&&g.phase!=="mining"&&t.ships[g.owner].hull>0,Si(m,g,1.65),m.rotation.y=s*2}for(;this.shots.length<t.shots.length;){const g=new Zt(this.shotGeometry,this.shotMaterials[0]);this.shots.push(g),this.scene.add(g)}this.shots.forEach((g,m)=>{const p=t.shots[m];g.visible=!!p,p&&(Si(g,p,.57+p.height),g.material=this.shotMaterials[p.owner],g.rotation.y=-Math.atan2(p.vz,p.vx))}),this.failedSensor!==o&&(this.failedSensor=void 0);const u=o==="radar"||this.contextLost||this.failedSensor===o;if(this.renderer.domElement.hidden=u,this.renderer.domElement.classList.toggle("xray-view",o==="xray"),this.radar.canvas.hidden=!u,u){this.camera.updateMatrixWorld(),this.scene.updateMatrixWorld(),this.radar.render(t,l,this.camera),this.setRenderingNotice(o==="radar"?"":this.contextLost?"3D display reconnecting · radar active":"3D view interrupted · radar active · press V to change view");return}this.camera.layers.set(0),this.camera.layers.enable(o==="xray"?1:2);try{this.width&&this.height&&this.sky.render(this.renderer,this.camera,this.width/this.height),this.renderer.render(this.scene,this.camera),this.setRenderingNotice("")}catch(g){console.error("Astro-risk 3D render failed",g),this.failedSensor=o}}dispose(){this.reset(),this.effects.dispose(),this.sky.dispose(),this.radar.dispose();for(const t of this.xrayMaterials)t.dispose();this.observer.disconnect(),this.renderer.domElement.removeEventListener("webglcontextlost",this.onContextLost),this.renderer.domElement.removeEventListener("webglcontextrestored",this.onContextRestored),this.renderer.dispose(),this.renderer.domElement.remove()}}class tb{constructor(){Et(this,"context");Et(this,"samples",{});Et(this,"latestSalvo",-1)}enable(){try{const t=this.context??(this.context=new AudioContext);t.state==="suspended"&&t.resume().catch(()=>{})}catch{}}reset(){this.latestSalvo=-1}playShots(t,e){for(const i of t){if(i.salvo<=this.latestSalvo)continue;this.latestSalvo=i.salvo;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);(i.owner===e.id||o<45)&&this.fire(i.weapon,i.owner===e.id?1:.6*(1-o/45),(s-r)/30)}}fire(t,e,i){var u;const s=this.context;if(!s||s.state!=="running")return;const r=t==="pointDefense",o=(u=this.samples)[t]??(u[t]=this.makeBurst(s,r)),a=s.createBufferSource();a.buffer=o,a.playbackRate.value=.9+Math.random()*.19;const l=s.createGain();l.gain.value=e*(r?.39:.53);const c=s.createStereoPanner();c.pan.value=Math.max(-.85,Math.min(.85,i)),a.connect(l).connect(c).connect(s.destination),a.onended=()=>{a.disconnect(),l.disconnect(),c.disconnect()},a.start()}makeBurst(t,e){const i=e?.09:.24,s=t.createBuffer(1,Math.ceil(t.sampleRate*i),t.sampleRate),r=s.getChannelData(0);let o=0,a=0;for(let l=0;l<r.length;l++){const c=l/t.sampleRate,u=Math.random()*2-1;o+=(u-o)*.065,a+=2*Math.PI*(43+106*Math.exp(-c*48))/t.sampleRate;const h=(u-o)*.75*Math.exp(-c*150),f=(o*.8+Math.sin(a)*.38)*Math.exp(-c*24),d=Math.max(0,c-.035),_=Math.max(0,c-.073),m=((d>0?Math.exp(-d*105)*.26:0)+(_>0?Math.exp(-_*135)*.16:0))*(u+Math.sin(c*2*Math.PI*1700)),p=Math.min(1,l/16,(r.length-l-1)/(t.sampleRate*.014));if(e){const E=Math.max(0,1-Math.abs(c-.022)*305),v=(u-o)*Math.exp(-c*145)*.78+Math.sin(c*2*Math.PI*2310)*Math.exp(-c*73)*.18+(u*.45+Math.sin(c*2*Math.PI*1270)*.38)*E+f*.55;r[l]=Math.tanh(v*1.7)*p}else r[l]=Math.tanh((h+f+m)*1.7)*p}return s}dispose(){var t;(t=this.context)==null||t.close().catch(()=>{})}}class eb{constructor(t){Et(this,"latest",-1);Et(this,"pending",[]);Et(this,"previousText","");Et(this,"repeats",0);Et(this,"timer");Et(this,"utterance");this.caption=t}update(t){for(const e of t)e.id<=this.latest||(this.latest=e.id,this.repeats=e.text===this.previousText?this.repeats+1:1,this.previousText=e.text,this.pending.push({text:e.text,speak:this.repeats<=2}));this.timer===void 0&&this.next()}next(){const t=this.pending.shift();if(!t){this.caption("");return}const{text:e,speak:i}=t;this.caption(e);const s=Math.max(1700,Math.min(4400,e.split(" ").length*335)),r=window.speechSynthesis,o=()=>{this.timer=void 0,this.utterance=void 0,this.next()};if(!i||!r||typeof SpeechSynthesisUtterance>"u"){this.timer=setTimeout(o,s);return}const a=performance.now(),l=new SpeechSynthesisUtterance(e);this.utterance=l,l.rate=1.04,l.pitch=.91,l.volume=.65,l.onend=l.onerror=()=>{this.utterance===l&&(clearTimeout(this.timer),this.utterance=void 0,this.timer=setTimeout(o,Math.max(0,s-(performance.now()-a))))},this.timer=setTimeout(()=>{this.utterance=void 0,r.cancel(),o()},s+4e3),r.speak(l)}stop(t=!1){var i;clearTimeout(this.timer),this.timer=void 0;const e=this.utterance!==void 0;this.utterance=void 0,e&&((i=window.speechSynthesis)==null||i.cancel()),this.pending=[],this.previousText="",this.repeats=0,t&&(this.latest=-1),this.caption("")}}const nb={class:"command"},ib={class:"mast"},sb={class:"readouts"},rb={class:"clock"},ob={class:"production panel"},ab={class:"stock"},lb={class:"section-title"},cb={key:0},ub=["disabled","onClick"],hb={class:"field","aria-label":"Asteroid field"},fb={class:"coordinates"},db={key:0,class:"sensor-note",role:"status"},pb={key:1,class:"sensor-note"},mb={key:2,class:"modal"},gb={class:"launch"},_b={key:0,role:"alert"},vb=["disabled"],xb=["disabled"],yb=["disabled"],Mb=["disabled"],Sb={key:2,role:"status"},Eb={key:3,class:"modal"},bb={class:"launch"},wb={role:"status"},Tb=["value"],Ab=["disabled"],Cb={key:2,role:"status"},Rb={key:4,class:"modal round-result"},Pb={class:"launch"},Lb={key:5,class:"toast"},Ib={key:6,class:"toast",role:"status"},Db={key:7,class:"autopilot-subtitle",role:"status"},Ub={class:"field-legend"},Nb={key:0},Ob={class:"telemetry panel"},Fb={class:"hull-label"},Bb=["value","max"],zb={key:0,class:"repair-status"},kb={class:"crew"},Hb=["value","max"],Vb={key:1,class:"crew damage-readout"},Gb={class:"crew"},Wb={class:"crew"},Xb={class:"crew"},qb={class:"crew"},Yb={class:"transponders"},Kb={class:"crew"},$b={key:2,class:"autopilot-goal"},jb={class:"crew"},Zb={class:"crew"},Jb={class:"target"},Qb=["value"],t1=["disabled"],e1={key:1},n1=Ed({__name:"App",setup(n){var ft;const t=Ve("lobby"),e=Ve(),i=Ve(),s=Ve(""),r=Ve(""),o=Ve(((ft=window.location.hash.match(/^#room=([a-f0-9-]{36})$/i))==null?void 0:ft[1])??""),a=Ve(""),l=Ve({status:"offline",invite:"",message:"",localId:0,ping:0}),c=Ve(""),u=Ve(!1),h=Ve(!1),f=Ve(""),d=Ve("visible");let _=new oo;const g=Pm(_.state),m=Ve(-1),p=pn(()=>g.value.ships[t.value==="online"?l.value.localId:0]??g.value.ships[0]),E=pn(()=>t.value!=="lobby"&&(t.value==="solo"||l.value.status==="connected")&&g.value.ships.every(G=>G.ready)&&g.value.winner===null&&p.value.hull>0),v=pn(()=>g.value.asteroids[m.value]),M=pn(()=>g.value.drones.filter(G=>G.owner===p.value.id)),L=pn(()=>g.value.drones.find(G=>G.target===m.value)),P=pn(()=>M.value.filter(G=>G.phase==="idle").length),R=pn(()=>ca(g.value,p.value.id)),D=Object.keys(Vn),J=[{id:"water",text:"Water",color:"#68ddff",mark:"◇"},{id:"carbon",text:"Carbon",color:"#bca0ff",mark:"⬡"},{id:"metal",text:"Iron",color:"#f9b46b",mark:"◈"},{id:"soy",text:"Soybeans",color:"#c0ec97",mark:"◒"},{id:"food",text:"Tofu",color:"#e0e9f4",mark:"□"},{id:"ammo",text:"Ammo",color:"#f6d88d",mark:"▥"}],x=Object.values(An),w=pn(()=>{const G=Math.floor(g.value.clock);return[Math.floor(G/60),G%60].map(z=>String(z).padStart(2,"0")).join(":")}),K=pn(()=>v.value&&Math.hypot(v.value.x-p.value.x,v.value.z-p.value.z)<=Xo),Y=pn(()=>g.value.winner===-1?"Sector unclaimed":g.value.winner===p.value.id?"Sector secured":Cr[g.value.winner??0]+" holds the sector"),Q=pn(()=>p.value.noticeUntil>g.value.clock?p.value.notice:"");let it,N,ot=0,X=0,pt=0,xt=0,vt,Ut=!1,Xt=[];const st=new Set,ht=la(),yt=new tb,mt=new eb(G=>{f.value=G});function Nt(){const G=Number(st.has("KeyD")||st.has("ArrowRight"))-Number(st.has("KeyA")||st.has("ArrowLeft")),z=Number(st.has("KeyS")||st.has("ArrowDown"))-Number(st.has("KeyW")||st.has("ArrowUp")),St=vt&&(it==null?void 0:it.pointer(vt.x,vt.y).point),lt=Xt.shift();return lt&&xt++,{x:(G+z)*Math.SQRT1_2,z:(z-G)*Math.SQRT1_2,angle:St?Math.atan2(St.z-p.value.z,St.x-p.value.x):null,fire:Ut||st.has("Space"),autopilot:h.value,target:(lt==null?void 0:lt.target)??-1,craft:(lt==null?void 0:lt.craft)??"",ready:u.value,serial:xt}}function Lt(){h.value=!1,mt.stop(!0),yt.reset(),st.clear(),Ut=!1,vt=void 0,Xt=[],xt=0}function kt(){s.value||(yt.enable(),N==null||N.dispose(),N=void 0,_=new oo({seed:crypto.getRandomValues(new Uint32Array(1))[0]}),g.value=_.state,it==null||it.reset(),Lt(),m.value=-1,t.value="solo",pt=0)}function C(){var G;(G=i.value)==null||G.cancel(),N==null||N.dispose(),N=void 0,t.value="lobby",m.value=-1,u.value=!1,c.value="",o.value&&(o.value="",history.replaceState(null,"",location.pathname+location.search)),_=new oo,g.value=_.state,it==null||it.reset(),Lt()}async function A(G=""){var St;if(s.value)return;const z=(St=G.trim().match(/(?:^|#room=)([a-f0-9-]{36})$/i))==null?void 0:St[1];if(G&&!z){c.value="Enter a valid invite link or room code.";return}yt.enable(),N==null||N.dispose(),N=void 0,t.value="online",m.value=-1,u.value=!1,c.value="",_=new oo({online:!0}),g.value=_.state,it==null||it.reset(),Lt(),l.value={status:"connecting",invite:"",message:"Preparing the online link…",localId:z?1:0,ping:0};try{const{Session:at}=await A0(async()=>{const{Session:gt}=await import("./session-DHd04WbF.js");return{Session:gt}},[],import.meta.url);if(t.value!=="online")return;const Ct=new at(Nt,gt=>{l.value=gt});N=Ct,await ru(),N===Ct&&await Ct.connect(z??"","")}catch(at){t.value==="online"&&(l.value={...l.value,status:"failed",message:at instanceof Error?at.message:"Connection unavailable."})}}async function S(){try{await navigator.clipboard.writeText(l.value.invite),c.value="Invite copied."}catch{c.value="Select the link to copy it."}}function k(){E.value&&m.value>=0&&Xt.push({target:m.value,craft:""})}function F(G){var z;G!=null&&G.detail&&((z=e.value)==null||z.focus({preventScroll:!0}))}function O(G){k(),F(G)}function q(G,z){E.value&&Os(p.value,G,M.value.length)&&Xt.push({target:-1,craft:G}),F(z)}function nt(G){(G.pointerType==="mouse"||G.buttons)&&(vt={x:G.clientX,y:G.clientY})}function j(G){var z;if(E.value){if(yt.enable(),(z=e.value)==null||z.focus({preventScroll:!0}),nt(G),G.button===0){const St=(it==null?void 0:it.pointer(G.clientX,G.clientY).rock)??-1;St<0?Ut=!0:m.value=St}else if(G.button===2){const St=(it==null?void 0:it.pointer(G.clientX,G.clientY).rock)??-1;St>=0&&(m.value=St,k())}}}const b=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyE","KeyP","KeyV"];function y(G){!E.value||!b.includes(G.code)||G.target instanceof HTMLInputElement||G.target instanceof HTMLButtonElement&&G.code==="Space"||(G.preventDefault(),G.code==="Space"&&yt.enable(),G.code==="KeyV"?G.repeat||(d.value=nl[(nl.indexOf(d.value)+1)%nl.length]):G.code==="KeyP"?G.repeat||(h.value=!h.value,h.value||mt.stop()):G.code==="KeyE"?G.repeat||k():st.add(G.code))}function I(G){st.delete(G.code)}function H(){Ut=!1}function $(){H(),st.clear()}function Z(G){var lt;const z=Math.min(.075,(G-(X||G))/1e3);if(X=G,t.value==="solo")for(pt+=z;pt>=Re;)_.step([E.value?Nt():ht]),pt-=Re;t.value==="online"&&(N==null||N.advance(z));const St=t.value==="online"?((lt=N==null?void 0:N.simulation)==null?void 0:lt.state)??_.state:_.state;g.value!==St?g.value=St:t.value!=="lobby"&&Im(g),(t.value==="solo"||l.value.status==="connected")&&(yt.playShots(St.shots,p.value),h.value&&mt.update(p.value.logisticsActions)),it==null||it.render(St,p.value.id,m.value,G/1e3,t.value==="lobby",t.value==="lobby"?"visible":d.value),ot=requestAnimationFrame(Z)}return Td(()=>{try{it=new QE(e.value,G=>{r.value=G})}catch{s.value="WebGL is unavailable. Enable hardware acceleration and reload to play."}window.addEventListener("keydown",y),window.addEventListener("keyup",I),window.addEventListener("pointerup",H),window.addEventListener("pointercancel",H),window.addEventListener("blur",$),ot=requestAnimationFrame(Z)}),Cd(()=>{mt.stop(),yt.dispose(),cancelAnimationFrame(ot),N==null||N.dispose(),it==null||it.dispose(),window.removeEventListener("keydown",y),window.removeEventListener("keyup",I),window.removeEventListener("pointerup",H),window.removeEventListener("pointercancel",H),window.removeEventListener("blur",$)}),(G,z)=>{var St,lt;return $t(),jt("main",nb,[ut("header",ib,[z[8]||(z[8]=ut("div",{class:"identity"},[ut("span",{class:"crest","aria-hidden":"true"},"◈"),ut("div",null,[ut("p",null,"BELT OPERATIONS"),ut("h1",null,[Ei("ASTRO"),ut("span",null,"–"),Ei("RISK")])])],-1)),ut("div",sb,[ut("span",null,[z[7]||(z[7]=ut("i",null,null,-1)),Ei(Bt(t.value==="lobby"?"STANDBY":t.value==="solo"?"SOLO SKIRMISH":"ONLINE DUEL"),1)]),ut("span",rb,Bt(w.value),1)]),t.value!=="lobby"?($t(),jt("button",{key:0,class:"quiet",onClick:C},"Return to lobby")):Ue("",!0)]),ut("aside",ob,[z[10]||(z[10]=ut("h2",null,"Fabricator",-1)),ut("div",ab,[($t(),jt(Oe,null,nr(J,at=>ut("div",{key:at.id},[ut("span",{style:oi({color:at.color})},Bt(at.mark),5),ut("span",null,Bt(at.text),1),ut("strong",null,Bt(p.value.inventory[at.id]),1)])),64))]),ut("div",lb,[z[9]||(z[9]=ut("h3",null,"Production",-1)),p.value.crop>0?($t(),jt("span",cb,"Crop "+Bt(Math.ceil(p.value.crop))+"s",1)):Ue("",!0)]),($t(!0),jt(Oe,null,nr(ve(D),at=>($t(),jt("button",{key:at,class:"recipe",disabled:!E.value||!ve(Os)(p.value,at,M.value.length),onClick:Ct=>q(at,Ct)},[ut("strong",null,Bt(ve(Vn)[at].name),1),ut("span",null,Bt(ve(Vn)[at].detail),1),ut("small",null,[($t(!0),jt(Oe,null,nr(ve(Vn)[at].cost,(Ct,Ot)=>{var gt,zt;return $t(),jt("b",{key:Ot,style:oi({color:(gt=J.find(Ft=>Ft.id===Ot))==null?void 0:gt.color})},Bt(Ct)+" "+Bt((zt=J.find(Ft=>Ft.id===Ot))==null?void 0:zt.text),5)}),128))])],8,ub))),128))]),ut("section",hb,[ut("div",{ref_key:"host",ref:e,class:"viewport",tabindex:"0","aria-label":"Flight controls",onPointermove:nt,onPointerdown:j,onPointerleave:H,onContextmenu:z[0]||(z[0]=yh(()=>{},["prevent"]))},null,544),ut("div",fb,[ut("span",null,Bt(t.value==="lobby"?"SECTOR / ASTEROID BELT":ve(D0)[d.value]),1),ut("span",null,Bt(p.value.x.toFixed(1))+" / "+Bt(p.value.z.toFixed(1)),1)]),z[20]||(z[20]=ut("div",{class:"vignette"},null,-1)),r.value?($t(),jt("div",db,Bt(r.value),1)):t.value!=="lobby"&&d.value==="radar"?($t(),jt("div",pb,"Doppler rate · negative closing · positive receding")):Ue("",!0),t.value==="lobby"?($t(),jt("div",mb,[ut("div",gb,[z[12]||(z[12]=ut("p",{class:"eyebrow"},"ASTEROID BELT SKIRMISH",-1)),z[13]||(z[13]=ut("h2",null,"Claim the belt.",-1)),z[14]||(z[14]=ut("p",null,"Send harvesters into the field, keep your crew fed, and outlast rival pilots.",-1)),s.value?($t(),jt("p",_b,Bt(s.value),1)):Ue("",!0),ut("button",{class:"primary",disabled:!!s.value,onClick:kt},[z[11]||(z[11]=Ei("Solo skirmish ",-1)),ut("span",null,Bt(ve(I0))+" bot rivals",1)],8,vb),o.value?($t(),jt("button",{key:1,class:"secondary",disabled:!!s.value,onClick:z[1]||(z[1]=at=>A(o.value))},"Accept duel invite",8,xb)):Ue("",!0),ut("button",{class:"secondary",disabled:!!s.value,onClick:z[2]||(z[2]=at=>A())},"Host online duel",8,yb),ut("form",{class:"join",onSubmit:z[4]||(z[4]=yh(at=>A(a.value),["prevent"]))},[xd(ut("input",{"onUpdate:modelValue":z[3]||(z[3]=at=>a.value=at),"aria-label":"Invite link or room code",placeholder:"Paste invite link or room code"},null,512),[[_0,a.value]]),ut("button",{class:"quiet",disabled:!a.value.trim()||!!s.value},"Join",8,Mb)],32),c.value?($t(),jt("small",Sb,Bt(c.value),1)):Ue("",!0)])])):t.value==="online"&&(l.value.status!=="connected"||!g.value.ships.every(at=>at.ready))?($t(),jt("div",Eb,[ut("div",bb,[z[15]||(z[15]=ut("p",{class:"eyebrow"},"PEER LINK",-1)),z[16]||(z[16]=ut("h2",null,"Online duel",-1)),ut("p",wb,Bt(l.value.message),1),In(L0,{ref_key:"verification",ref:i},null,512),l.value.invite&&(l.value.status==="hosting"||l.value.status==="joining")?($t(),jt(Oe,{key:0},[ut("input",{value:l.value.invite,readonly:"","aria-label":"Duel invite link",onFocus:z[5]||(z[5]=at=>at.target.select())},null,40,Tb),ut("button",{class:"primary",onClick:S},"Copy invite")],64)):Ue("",!0),l.value.status==="connected"?($t(),jt("button",{key:1,class:"primary",disabled:u.value,onClick:z[6]||(z[6]=at=>u.value=!0)},Bt(u.value?"Waiting for opponent…":"Ready to launch"),9,Ab)):Ue("",!0),c.value?($t(),jt("small",Cb,Bt(c.value),1)):Ue("",!0),ut("button",{class:"quiet",onClick:C},"Back to lobby")])])):g.value.winner!==null?($t(),jt("div",Rb,[ut("div",Pb,[z[17]||(z[17]=ut("p",{class:"eyebrow"},"ROUND COMPLETE",-1)),ut("h2",null,Bt(Y.value),1),t.value==="solo"?($t(),jt("button",{key:0,class:"primary",onClick:kt},"Launch another skirmish")):Ue("",!0),ut("button",{class:"quiet",onClick:C},"Back to lobby")])])):p.value.hull<=0?($t(),jt("div",Lb,"Ship lost · spectating the remaining pilots")):Q.value?($t(),jt("div",Ib,Bt(Q.value),1)):Ue("",!0),f.value?($t(),jt("div",Db,[z[18]||(z[18]=ut("b",null,"Autopilot",-1)),Ei(" "+Bt(f.value),1)])):Ue("",!0),ut("div",Ub,[g.value.salvage.some(at=>!at.collected)?($t(),jt("span",Nb,[...z[19]||(z[19]=[ut("i",{style:{background:"#ffedb3"}},null,-1),Ei("Salvage · fly through ring",-1)])])):Ue("",!0),($t(!0),jt(Oe,null,nr(ve(x),at=>($t(),jt("span",{key:at.name},[ut("i",{style:oi({background:at.color})},null,4),Ei(Bt(at.name),1)]))),128))]),z[21]||(z[21]=Og('<div class="controls"><span><kbd>WASD</kbd> Thrust</span><span><kbd>Mouse</kbd> Aim / select</span><span><kbd>Space</kbd> Fire</span><span><kbd>E</kbd> Deploy / recall</span><span><kbd>P</kbd> Autopilot</span><span><kbd>V</kbd> Sensors</span></div>',1))]),ut("aside",Ob,[z[33]||(z[33]=ut("h2",null,"Flight status",-1)),ut("div",Fb,[z[22]||(z[22]=ut("span",null,"Hull integrity",-1)),ut("strong",null,Bt(Math.ceil(p.value.hull))+" / "+Bt(ve(ns)(p.value)),1)]),ut("progress",{value:p.value.hull,max:ve(ns)(p.value),"aria-label":"Hull integrity"},null,8,Bb),p.value.repair>0?($t(),jt("div",zb,[ut("div",kb,[z[23]||(z[23]=ut("span",null,"Repairing hull",-1)),ut("strong",null,Bt(p.value.repair.toFixed(1))+"s",1)]),ut("progress",{value:ve(Ql)-p.value.repair,max:ve(Ql),"aria-label":"Hull repair progress"},null,8,Hb)])):Ue("",!0),p.value.hull>0&&ve(rs)(p.value)>0?($t(),jt("div",Vb,[z[24]||(z[24]=ut("span",null,"Damage derating",-1)),ut("strong",null,"−"+Bt(Math.round(ve(rs)(p.value)*55))+"% response",1)])):Ue("",!0),ut("div",Gb,[z[25]||(z[25]=ut("span",null,"Next meal",-1)),ut("strong",null,Bt(Math.ceil(p.value.foodClock))+"s",1)]),ut("div",Wb,[z[26]||(z[26]=ut("span",null,"Speed / max",-1)),ut("strong",null,Bt(Math.hypot(p.value.vx,p.value.vz).toFixed(1))+" / "+Bt(ve(ua)(p.value).toFixed(1)),1)]),ut("div",Xb,[z[27]||(z[27]=ut("span",null,"Engine / crew / guns",-1)),ut("strong",null,Bt(p.value.engine)+" / "+Bt(p.value.quarters)+" / "+Bt(p.value.turret+1),1)]),ut("div",qb,[z[28]||(z[28]=ut("span",null,"Weapon",-1)),ut("strong",null,Bt(p.value.turret>=ve(vr)?"Point defense":"Standard"),1)]),ut("h3",null,"Transponders · "+Bt(g.value.ships.filter(at=>at.hull>0).length)+" active",1),ut("div",Yb,[($t(!0),jt(Oe,null,nr(g.value.ships,at=>($t(),jt("div",{key:at.id,class:wa(["pilot",{lost:at.hull<=0}])},[ut("i",{style:oi({background:ve(Tn)[at.id]})},null,4),ut("span",null,Bt(ve(Cr)[at.id]),1),ut("small",null,Bt(at.id===p.value.id?"YOU":at.bot?"BOT":"PEER"),1)],2))),128))]),z[34]||(z[34]=ut("h3",null,"Harvester network",-1)),ut("div",Kb,[z[29]||(z[29]=ut("span",null,"Autopilot",-1)),ut("strong",null,Bt(h.value?"ON":"OFF"),1)]),h.value&&p.value.logisticsGoal?($t(),jt("div",$b,Bt(ve(Vn)[p.value.logisticsGoal].name),1)):Ue("",!0),ut("div",jb,[z[30]||(z[30]=ut("span",null,"Drones available",-1)),ut("strong",null,Bt(P.value)+" / "+Bt(M.value.length),1)]),ut("div",Zb,[z[31]||(z[31]=ut("span",null,"Territory",-1)),ut("strong",null,Bt(R.value.length>=2?"1.6× yield rate":"Unlinked"),1)]),ut("div",Jb,[z[32]||(z[32]=ut("h3",null,"Asteroid scan",-1)),v.value?($t(),jt(Oe,{key:0},[ut("strong",{style:oi({color:ve(An)[v.value.kind].color})},Bt(ve(An)[v.value.kind].name),5),ut("span",null,Bt(Math.round(Math.hypot(v.value.x-p.value.x,v.value.z-p.value.z)))+" units away",1),L.value?($t(),jt("span",{key:0,style:oi({color:ve(Tn)[L.value.owner]})},Bt(ve(Cr)[L.value.owner])+" · "+Bt(L.value.phase),5)):Ue("",!0),((St=L.value)==null?void 0:St.phase)==="mining"?($t(),jt("progress",{key:1,"aria-label":"Mining progress",value:L.value.progress,max:"5.5"},null,8,Qb)):Ue("",!0),ut("button",{class:"secondary",disabled:!E.value||(L.value?L.value.owner!==p.value.id:!K.value||!P.value),onClick:O},Bt(((lt=L.value)==null?void 0:lt.owner)===p.value.id?"Recall drone":"Deploy drone"),9,t1)],64)):($t(),jt("p",e1,"Select a rock to inspect its composition or deploy a harvester."))])])])}}});S0(n1).mount("#app");export{oo as S,la as e,s1 as v};
