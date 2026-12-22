(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))u(m);new MutationObserver(m=>{for(const h of m)if(h.type==="childList")for(const g of h.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&u(g)}).observe(document,{childList:!0,subtree:!0});function d(m){const h={};return m.integrity&&(h.integrity=m.integrity),m.referrerPolicy&&(h.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?h.credentials="include":m.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function u(m){if(m.ep)return;m.ep=!0;const h=d(m);fetch(m.href,h)}})();var wu={exports:{}},Vi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tp;function Vx(){if(Tp)return Vi;Tp=1;var o=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function d(u,m,h){var g=null;if(h!==void 0&&(g=""+h),m.key!==void 0&&(g=""+m.key),"key"in m){h={};for(var v in m)v!=="key"&&(h[v]=m[v])}else h=m;return m=h.ref,{$$typeof:o,type:u,key:g,ref:m!==void 0?m:null,props:h}}return Vi.Fragment=s,Vi.jsx=d,Vi.jsxs=d,Vi}var Ap;function Ix(){return Ap||(Ap=1,wu.exports=Vx()),wu.exports}var i=Ix(),Nu={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function Yx(){if(zp)return ce;zp=1;var o=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),g=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),E=Symbol.for("react.view_transition"),V=Symbol.iterator;function D(w){return w===null||typeof w!="object"?null:(w=V&&w[V]||w["@@iterator"],typeof w=="function"?w:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,Y={};function $(w,q,te){this.props=w,this.context=q,this.refs=Y,this.updater=te||_}$.prototype.isReactComponent={},$.prototype.setState=function(w,q){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,q,"setState")},$.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function B(){}B.prototype=$.prototype;function G(w,q,te){this.props=w,this.context=q,this.refs=Y,this.updater=te||_}var ne=G.prototype=new B;ne.constructor=G,H(ne,$.prototype),ne.isPureReactComponent=!0;var xe=Array.isArray;function U(){}var F={H:null,A:null,T:null,S:null},fe=Object.prototype.hasOwnProperty;function Q(w,q,te){var P=te.ref;return{$$typeof:o,type:w,key:q,ref:P!==void 0?P:null,props:te}}function le(w,q){return Q(w.type,q,w.props)}function ve(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function Ue(w){var q={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(te){return q[te]})}var Je=/\/+/g;function ze(w,q){return typeof w=="object"&&w!==null&&w.key!=null?Ue(""+w.key):q.toString(36)}function X(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(U,U):(w.status="pending",w.then(function(q){w.status==="pending"&&(w.status="fulfilled",w.value=q)},function(q){w.status==="pending"&&(w.status="rejected",w.reason=q)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function ie(w,q,te,P,Ne){var je=typeof w;(je==="undefined"||je==="boolean")&&(w=null);var Ee=!1;if(w===null)Ee=!0;else switch(je){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(w.$$typeof){case o:case s:Ee=!0;break;case R:return Ee=w._init,ie(Ee(w._payload),q,te,P,Ne)}}if(Ee)return Ne=Ne(w),Ee=P===""?"."+ze(w,0):P,xe(Ne)?(te="",Ee!=null&&(te=Ee.replace(Je,"$&/")+"/"),ie(Ne,q,te,"",function(Sa){return Sa})):Ne!=null&&(ve(Ne)&&(Ne=le(Ne,te+(Ne.key==null||w&&w.key===Ne.key?"":(""+Ne.key).replace(Je,"$&/")+"/")+Ee)),q.push(Ne)),1;Ee=0;var ee=P===""?".":P+":";if(xe(w))for(var se=0;se<w.length;se++)P=w[se],je=ee+ze(P,se),Ee+=ie(P,q,te,je,Ne);else if(se=D(w),typeof se=="function")for(w=se.call(w),se=0;!(P=w.next()).done;)P=P.value,je=ee+ze(P,se++),Ee+=ie(P,q,te,je,Ne);else if(je==="object"){if(typeof w.then=="function")return ie(X(w),q,te,P,Ne);throw q=String(w),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function re(w,q,te){if(w==null)return w;var P=[],Ne=0;return ie(w,P,"","",function(je){return q.call(te,je,Ne++)}),P}function L(w){if(w._status===-1){var q=w._result,te=q();te.then(function(P){(w._status===0||w._status===-1)&&(w._status=1,w._result=P,te.status===void 0&&(te.status="fulfilled",te.value=P))},function(P){(w._status===0||w._status===-1)&&(w._status=2,w._result=P,te.status===void 0&&(te.status="rejected",te.reason=P))}),w._status===-1&&(w._status=0,w._result=te)}if(w._status===1)return w._result.default;throw w._result}var I=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Re(w){var q=F.T,te={};te.types=q!==null?q.types:null,F.T=te;try{var P=w(),Ne=F.S;Ne!==null&&Ne(te,P),typeof P=="object"&&P!==null&&typeof P.then=="function"&&P.then(U,I)}catch(je){I(je)}finally{q!==null&&te.types!==null&&(q.types=te.types),F.T=q}}function Qe(w){var q=F.T;if(q!==null){var te=q.types;te===null?q.types=[w]:te.indexOf(w)===-1&&te.push(w)}else Re(Qe.bind(null,w))}var tt={map:re,forEach:function(w,q,te){re(w,function(){q.apply(this,arguments)},te)},count:function(w){var q=0;return re(w,function(){q++}),q},toArray:function(w){return re(w,function(q){return q})||[]},only:function(w){if(!ve(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=p,ce.Children=tt,ce.Component=$,ce.Fragment=d,ce.Profiler=m,ce.PureComponent=G,ce.StrictMode=u,ce.Suspense=j,ce.ViewTransition=E,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return F.H.useMemoCache(w)}},ce.addTransitionType=Qe,ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,q,te){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var P=H({},w.props),Ne=w.key;if(q!=null)for(je in q.key!==void 0&&(Ne=""+q.key),q)!fe.call(q,je)||je==="key"||je==="__self"||je==="__source"||je==="ref"&&q.ref===void 0||(P[je]=q[je]);var je=arguments.length-2;if(je===1)P.children=te;else if(1<je){for(var Ee=Array(je),ee=0;ee<je;ee++)Ee[ee]=arguments[ee+2];P.children=Ee}return Q(w.type,Ne,P)},ce.createContext=function(w){return w={$$typeof:g,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:h,_context:w},w},ce.createElement=function(w,q,te){var P,Ne={},je=null;if(q!=null)for(P in q.key!==void 0&&(je=""+q.key),q)fe.call(q,P)&&P!=="key"&&P!=="__self"&&P!=="__source"&&(Ne[P]=q[P]);var Ee=arguments.length-2;if(Ee===1)Ne.children=te;else if(1<Ee){for(var ee=Array(Ee),se=0;se<Ee;se++)ee[se]=arguments[se+2];Ne.children=ee}if(w&&w.defaultProps)for(P in Ee=w.defaultProps,Ee)Ne[P]===void 0&&(Ne[P]=Ee[P]);return Q(w,je,Ne)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:v,render:w}},ce.isValidElement=ve,ce.lazy=function(w){return{$$typeof:R,_payload:{_status:-1,_result:w},_init:L}},ce.memo=function(w,q){return{$$typeof:z,type:w,compare:q===void 0?null:q}},ce.startTransition=Re,ce.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},ce.use=function(w){return F.H.use(w)},ce.useActionState=function(w,q,te){return F.H.useActionState(w,q,te)},ce.useCallback=function(w,q){return F.H.useCallback(w,q)},ce.useContext=function(w){return F.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,q){return F.H.useDeferredValue(w,q)},ce.useEffect=function(w,q){return F.H.useEffect(w,q)},ce.useEffectEvent=function(w){return F.H.useEffectEvent(w)},ce.useId=function(){return F.H.useId()},ce.useImperativeHandle=function(w,q,te){return F.H.useImperativeHandle(w,q,te)},ce.useInsertionEffect=function(w,q){return F.H.useInsertionEffect(w,q)},ce.useLayoutEffect=function(w,q){return F.H.useLayoutEffect(w,q)},ce.useMemo=function(w,q){return F.H.useMemo(w,q)},ce.useOptimistic=function(w,q){return F.H.useOptimistic(w,q)},ce.useReducer=function(w,q,te){return F.H.useReducer(w,q,te)},ce.useRef=function(w){return F.H.useRef(w)},ce.useState=function(w){return F.H.useState(w)},ce.useSyncExternalStore=function(w,q,te){return F.H.useSyncExternalStore(w,q,te)},ce.useTransition=function(){return F.H.useTransition()},ce.version="19.3.1",ce}var Op;function Ku(){return Op||(Op=1,Nu.exports=Yx()),Nu.exports}var x=Ku(),ju={exports:{}},Ii={},Cu={exports:{}},Su={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dp;function Gx(){return Dp||(Dp=1,(function(o){function s(X,ie){var re=X.length;X.push(ie);e:for(;0<re;){var L=re-1>>>1,I=X[L];if(0<m(I,ie))X[L]=ie,X[re]=I,re=L;else break e}}function d(X){return X.length===0?null:X[0]}function u(X){if(X.length===0)return null;var ie=X[0],re=X.pop();if(re!==ie){X[0]=re;e:for(var L=0,I=X.length,Re=I>>>1;L<Re;){var Qe=2*(L+1)-1,tt=X[Qe],w=Qe+1,q=X[w];if(0>m(tt,re))w<I&&0>m(q,tt)?(X[L]=q,X[w]=re,L=w):(X[L]=tt,X[Qe]=re,L=Qe);else if(w<I&&0>m(q,re))X[L]=q,X[w]=re,L=w;else break e}}return ie}function m(X,ie){var re=X.sortIndex-ie.sortIndex;return re!==0?re:X.id-ie.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;o.unstable_now=function(){return h.now()}}else{var g=Date,v=g.now();o.unstable_now=function(){return g.now()-v}}var j=[],z=[],R=1,p=null,E=3,V=!1,D=!1,_=!1,H=!1,Y=typeof setTimeout=="function"?setTimeout:null,$=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function G(X){for(var ie=d(z);ie!==null;){if(ie.callback===null)u(z);else if(ie.startTime<=X)u(z),ie.sortIndex=ie.expirationTime,s(j,ie);else break;ie=d(z)}}function ne(X){if(_=!1,G(X),!D)if(d(j)!==null)D=!0,xe||(xe=!0,ve());else{var ie=d(z);ie!==null&&ze(ne,ie.startTime-X)}}var xe=!1,U=-1,F=5,fe=-1;function Q(){return H?!0:!(o.unstable_now()-fe<F)}function le(){if(H=!1,xe){var X=o.unstable_now();fe=X;var ie=!0;try{e:{D=!1,_&&(_=!1,$(U),U=-1),V=!0;var re=E;try{t:{for(G(X),p=d(j);p!==null&&!(p.expirationTime>X&&Q());){var L=p.callback;if(typeof L=="function"){p.callback=null,E=p.priorityLevel;var I=L(p.expirationTime<=X);if(X=o.unstable_now(),typeof I=="function"){p.callback=I,G(X),ie=!0;break t}p===d(j)&&u(j),G(X)}else u(j);p=d(j)}if(p!==null)ie=!0;else{var Re=d(z);Re!==null&&ze(ne,Re.startTime-X),ie=!1}}break e}finally{p=null,E=re,V=!1}ie=void 0}}finally{ie?ve():xe=!1}}}var ve;if(typeof B=="function")ve=function(){B(le)};else if(typeof MessageChannel<"u"){var Ue=new MessageChannel,Je=Ue.port2;Ue.port1.onmessage=le,ve=function(){Je.postMessage(null)}}else ve=function(){Y(le,0)};function ze(X,ie){U=Y(function(){X(o.unstable_now())},ie)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return E},o.unstable_next=function(X){switch(E){case 1:case 2:case 3:var ie=3;break;default:ie=E}var re=E;E=ie;try{return X()}finally{E=re}},o.unstable_requestPaint=function(){H=!0},o.unstable_runWithPriority=function(X,ie){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var re=E;E=X;try{return ie()}finally{E=re}},o.unstable_scheduleCallback=function(X,ie,re){var L=o.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?L+re:L):re=L,X){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=re+I,X={id:R++,callback:ie,priorityLevel:X,startTime:re,expirationTime:I,sortIndex:-1},re>L?(X.sortIndex=re,s(z,X),d(j)===null&&X===d(z)&&(_?($(U),U=-1):_=!0,ze(ne,re-L))):(X.sortIndex=I,s(j,X),D||V||(D=!0,xe||(xe=!0,ve()))),X},o.unstable_shouldYield=Q,o.unstable_wrapCallback=function(X){var ie=E;return function(){var re=E;E=ie;try{return X.apply(this,arguments)}finally{E=re}}}})(Su)),Su}var kp;function Xx(){return kp||(kp=1,Cu.exports=Gx()),Cu.exports}var Ru={exports:{}},ht={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mp;function Qx(){if(Mp)return ht;Mp=1;var o=Ku();function s(R){var p="https://react.dev/errors/"+R;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)p+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+R+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var u={d:{f:d,r:function(){throw Error(s(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},m=Symbol.for("react.portal"),h=Symbol.for("react.recoverable"),g=Symbol.for("react.optimistic_key");function v(R,p,E){var V=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:V==null?null:V===g?g:""+V,children:R,containerInfo:p,implementation:E}}var j=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(R,p){if(R==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,ht.browser=function(R){return{$$typeof:h,_reason:R}},ht.createPortal=function(R,p){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(s(299));return v(R,p,null,E)},ht.flushSync=function(R){var p=j.T,E=u.p;try{if(j.T=null,u.p=2,R)return R()}finally{j.T=p,u.p=E,u.d.f()}},ht.preconnect=function(R,p){typeof R=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,u.d.C(R,p))},ht.prefetchDNS=function(R){typeof R=="string"&&u.d.D(R)},ht.preinit=function(R,p){if(typeof R=="string"&&p&&typeof p.as=="string"){var E=p.as,V=z(E,p.crossOrigin),D=typeof p.integrity=="string"?p.integrity:void 0,_=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;E==="style"?u.d.S(R,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:V,integrity:D,fetchPriority:_}):E==="script"&&u.d.X(R,{crossOrigin:V,integrity:D,fetchPriority:_,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},ht.preinitModule=function(R,p){if(typeof R=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var E=z(p.as,p.crossOrigin);u.d.M(R,{crossOrigin:E,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&u.d.M(R)},ht.preload=function(R,p){if(typeof R=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var E=p.as,V=z(E,p.crossOrigin);u.d.L(R,E,{crossOrigin:V,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},ht.preloadModule=function(R,p){if(typeof R=="string")if(p){var E=z(p.as,p.crossOrigin);u.d.m(R,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:E,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else u.d.m(R)},ht.requestFormReset=function(R){u.d.r(R)},ht.unstable_batchedUpdates=function(R,p){return R(p)},ht.useFormState=function(R,p,E){return j.H.useFormState(R,p,E)},ht.useFormStatus=function(){return j.H.useHostTransitionStatus()},ht.version="19.3.1",ht}var _p;function Kx(){if(_p)return Ru.exports;_p=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(s){console.error(s)}}return o(),Ru.exports=Qx(),Ru.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hp;function Fx(){if(Hp)return Ii;Hp=1;var o=Xx(),s=Ku(),d=Kx();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function j(e){if(h(e)!==e)throw Error(u(188))}function z(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var r=l.alternate;if(r===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===a)return j(l),e;if(r===n)return j(l),t;r=r.sibling}throw Error(u(188))}if(a.return!==n.return)a=l,n=r;else{for(var c=!1,f=l.child;f;){if(f===a){c=!0,a=l,n=r;break}if(f===n){c=!0,n=l,a=r;break}f=f.sibling}if(!c){for(f=r.child;f;){if(f===a){c=!0,a=r,n=l;break}if(f===n){c=!0,n=r,a=l;break}f=f.sibling}if(!c)throw Error(u(189))}}if(a.alternate!==n)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function R(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=R(e),t!==null)return t;e=e.sibling}return null}function p(e,t,a,n,l,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,l,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,a,n,l,r))return!0;e=e.sibling}return!1}function E(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function V(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function D(e){var t=[null,null],a=E(e);return a===null||_(t,e,a.child,{foundSelf:!1}),t}function _(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&_(e,t,a.child,n))return!0;a=a.sibling}return!1}function H(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var Y=null,$=null;function B(e,t,a){return e===a?!0:e===t?(Y=e,!0):!1}function G(e,t,a){return e===a?($=e,!1):e===t?($!==null&&(Y=e),!0):!1}function ne(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function xe(e,t,a){for(var n=0,l=e;l;l=a(l))n++;l=0;for(var r=t;r;r=a(r))l++;for(;0<n-l;)e=a(e),n--;for(;0<l-n;)t=a(t),l--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var U=Object.assign,F=Symbol.for("react.element"),fe=Symbol.for("react.transitional.element"),Q=Symbol.for("react.portal"),le=Symbol.for("react.fragment"),ve=Symbol.for("react.strict_mode"),Ue=Symbol.for("react.profiler"),Je=Symbol.for("react.consumer"),ze=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),Re=Symbol.for("react.activity"),Qe=Symbol.for("react.legacy_hidden"),tt=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),te=Symbol.iterator;function P(e){return e===null||typeof e!="object"?null:(e=te&&e[te]||e["@@iterator"],typeof e=="function"?e:null)}var Ne=Symbol.for("react.client.reference");function je(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ne?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case le:return"Fragment";case Ue:return"Profiler";case ve:return"StrictMode";case ie:return"Suspense";case re:return"SuspenseList";case Re:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Q:return"Portal";case ze:return e.displayName||"Context";case Je:return(e._context.displayName||"Context")+".Consumer";case X:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case L:return t=e.displayName||null,t!==null?t:je(e.type)||"Memo";case I:t=e._payload,e=e._init;try{return je(e(t))}catch{}}return null}var Ee=Array.isArray,ee=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Sa={pending:!1,data:null,method:null,action:null},qo=[],Zn=-1;function sa(e){return{current:e}}function rt(e){0>Zn||(e.current=qo[Zn],qo[Zn]=null,Zn--)}function He(e,t){Zn++,qo[Zn]=e.current,e.current=t}var ca=sa(null),Kl=sa(null),Ya=sa(null),$i=sa(null);function Wi(e,t){switch(He(Ya,t),He(Kl,e),He(ca,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Bm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Bm(t),e=Lm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rt(ca),He(ca,e)}function $n(){rt(ca),rt(Kl),rt(Ya)}function Vo(e){var t=e.memoizedState;t!==null&&(Bl._currentValue=t.memoizedState,He($i,e)),t=ca.current;var a=Lm(t,e.type);t!==a&&(He(Kl,e),He(ca,a))}function Ji(e){Kl.current===e&&(rt(ca),rt(Kl)),$i.current===e&&(rt($i),Bl._currentValue=Sa)}var Io,nd;function Ga(e){if(Io===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Io=t&&t[1]||"",nd=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Io+e+nd}var Yo=!1;function Go(e,t){if(!e||Yo)return"";Yo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(K){var N=K}Reflect.construct(e,[],M)}else{try{M.call()}catch(K){N=K}M=!1;try{var A=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(A!==void 0?Object.defineProperty(e.prototype,"props",A):delete e.prototype.props)}}}else{try{throw Error()}catch(K){N=K}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(K){if(K&&N&&typeof K.stack=="string")return[K.stack,N.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),c=r[0],f=r[1];if(c&&f){var y=c.split(`
`),S=f.split(`
`);for(l=n=0;n<y.length&&!y[n].includes("DetermineComponentFrameRoot");)n++;for(;l<S.length&&!S[l].includes("DetermineComponentFrameRoot");)l++;if(n===y.length||l===S.length)for(n=y.length-1,l=S.length-1;1<=n&&0<=l&&y[n]!==S[l];)l--;for(;1<=n&&0<=l;n--,l--)if(y[n]!==S[l]){if(n!==1||l!==1)do if(n--,l--,0>l||y[n]!==S[l]){var O=`
`+y[n].replace(" at new "," at ");return e.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",e.displayName)),O}while(1<=n&&0<=l);break}}}finally{Yo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ga(a):""}function Xg(e,t){switch(e.tag){case 26:case 27:case 5:return Ga(e.type);case 16:return Ga("Lazy");case 13:return e.child!==t&&t!==null?Ga("Suspense Fallback"):Ga("Suspense");case 19:return Ga("SuspenseList");case 0:case 15:return Go(e.type,!1);case 11:return Go(e.type.render,!1);case 1:return Go(e.type,!0);case 31:return Ga("Activity");case 30:return Ga("ViewTransition");default:return""}}function ld(e){try{var t="",a=null;do t+=Xg(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Xo=Object.prototype.hasOwnProperty,Qo=o.unstable_scheduleCallback,Ko=o.unstable_cancelCallback,Qg=o.unstable_shouldYield,Kg=o.unstable_requestPaint,Tt=o.unstable_now,Fg=o.unstable_getCurrentPriorityLevel,id=o.unstable_ImmediatePriority,rd=o.unstable_UserBlockingPriority,Pi=o.unstable_NormalPriority,Zg=o.unstable_LowPriority,od=o.unstable_IdlePriority,$g=o.log,Wg=o.unstable_setDisableYieldValue,Fl=null,At=null;function Xa(e){if(typeof $g=="function"&&Wg(e),At&&typeof At.setStrictMode=="function")try{At.setStrictMode(Fl,e)}catch{}}var zt=Math.clz32?Math.clz32:e0,Jg=Math.log,Pg=Math.LN2;function e0(e){return e>>>=0,e===0?32:31-(Jg(e)/Pg|0)|0}var er=256,tr=262144,ar=4194304;function Cn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nr(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,r=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var f=n&134217727;return f!==0?(n=f&~r,n!==0?l=Cn(n):(c&=f,c!==0?l=Cn(c):a||(a=f&~e,a!==0&&(l=Cn(a))))):(f=n&~r,f!==0?l=Cn(f):c!==0?l=Cn(c):a||(a=n&~e,a!==0&&(l=Cn(a)))),l===0?0:t!==0&&t!==l&&(t&r)===0&&(r=l&-l,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:l}function Zl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function sd(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-zt(a),l=1<<n;t|=e[n],a&=~l}return t}function t0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cd(){var e=ar;return ar<<=1,(ar&62914560)===0&&(ar=4194304),e}function Fo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function $l(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function a0(e,t,a,n,l,r){var c=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,y=e.expirationTimes,S=e.hiddenUpdates;for(a=c&~a;0<a;){var O=31-zt(a),M=1<<O;f[O]=0,y[O]=-1;var N=S[O];if(N!==null)for(S[O]=null,O=0;O<N.length;O++){var A=N[O];A!==null&&(A.lane&=-536870913)}a&=~M}n!==0&&ud(e,n,0),r!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=r&~(c&~t))}function ud(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-zt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function dd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-zt(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function fd(e,t){var a=t&-t;return a=(a&42)!==0?1:Zo(a),(a&(e.suspendedLanes|t))!==0?0:a}function Zo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $o(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function hd(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:wp(e.type))}function md(e,t){var a=se.p;try{return se.p=e,t()}finally{se.p=a}}var Ra=Math.random().toString(36).slice(2),ot="__reactFiber$"+Ra,wt="__reactProps$"+Ra,Wn="__reactContainer$"+Ra,pd="__reactEvents$"+Ra,n0="__reactListeners$"+Ra,l0="__reactHandles$"+Ra,gd="__reactResources$"+Ra,Wl="__reactMarker$"+Ra,lr="__reactLoad$"+Ra;function ir(e){delete e[ot],delete e[wt],delete e[n0],delete e[l0]}function Sn(e){var t;if(t=e[ot])return t;for(var a=e.parentNode;a;){if(t=a[Wn]||a[ot]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=tp(e);e!==null;){if(a=e[ot])return a;e=tp(e)}return t}e=a,a=e.parentNode}return null}function Jn(e){if(e=e[ot]||e[Wn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Jl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Pn(e){var t=e[gd];return t||(t=e[gd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function at(e){e[Wl]=!0}function yd(e){e[lr]=void 0}var xd=new Set,vd={};function Rn(e,t){el(e,t),el(e+"Capture",t)}function el(e,t){for(vd[e]=t,e=0;e<t.length;e++)xd.add(t[e])}var i0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bd={},wd={};function r0(e){return Xo.call(wd,e)?!0:Xo.call(bd,e)?!1:i0.test(e)?wd[e]=!0:(bd[e]=!0,!1)}var Ce=!1;function Nd(){var e=Ce;return Ce=!1,e}function rr(e,t,a){if(r0(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function or(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ea(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function Ot(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function jd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function o0(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,r=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(c){a=""+c,r.call(this,c)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(c){a=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wo(e){if(!e._valueTracker){var t=jd(e)?"checked":"value";e._valueTracker=o0(e,t,""+e[t])}}function Cd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=jd(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var s0=/[\n"\\]/g;function qt(e){return e.replace(s0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Jo(e,t,a,n,l,r,c,f){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),t!=null?c==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ot(t)):e.value!==""+Ot(t)&&(e.value=""+Ot(t)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),t!=null?c==="number"&&e.value==t?Po(e,Ot(e.value)):Po(e,Ot(t)):a!=null?Po(e,Ot(a)):n!=null&&e.removeAttribute("value"),l==null&&r!=null&&(e.defaultChecked=!!r),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Ot(f):e.removeAttribute("name")}function Sd(e,t,a,n,l,r,c,f){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Wo(e);return}a=a!=null?""+Ot(a):"",t=t!=null?""+Ot(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=f?e.checked:!!n,e.defaultChecked=!!n,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),Wo(e)}function Po(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function tl(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Ot(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Rd(e,t,a){if(t!=null&&(t=""+Ot(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ot(a):""}function Ed(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(u(92));if(Ee(n)){if(1<n.length)throw Error(u(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Ot(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),Wo(e)}function al(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var c0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Td(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||c0.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Ad(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",Ce=!0);for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&(Td(e,l,n),Ce=!0)}else for(var r in t)t.hasOwnProperty(r)&&Td(e,r,t[r])}function es(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var u0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),d0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sr(e){return d0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ua(){}var ts=null;function as(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var nl=null,ll=null;function zd(e){var t=Jn(e);if(t&&(e=t.stateNode)){var a=e[wt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Jo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+qt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[wt]||null;if(!l)throw Error(u(90));Jo(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Cd(n)}break e;case"textarea":Rd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&tl(e,!!a.multiple,t,!1)}}}var ns=!1;function Od(e,t,a){if(ns)return e(t,a);ns=!0;try{var n=e(t);return n}finally{if(ns=!1,(nl!==null||ll!==null)&&(so(),nl&&(t=nl,e=ll,ll=nl=null,zd(t),e)))for(t=0;t<e.length;t++)zd(e[t])}}function Pl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[wt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ls=!1;if(Ta)try{var ei={};Object.defineProperty(ei,"passive",{get:function(){ls=!0}}),window.addEventListener("test",ei,ei),window.removeEventListener("test",ei,ei)}catch{ls=!1}var Qa=null,is=null,cr=null;function Dd(){if(cr)return cr;var e,t=is,a=t.length,n,l="value"in Qa?Qa.value:Qa.textContent,r=l.length;for(e=0;e<a&&t[e]===l[e];e++);var c=a-e;for(n=1;n<=c&&t[a-n]===l[r-n];n++);return cr=l.slice(e,1<n?1-n:void 0)}function ur(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function dr(){return!0}function kd(){return!1}function yt(e){function t(a,n,l,r,c){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=r,this.target=c,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(r):r[f]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?dr:kd,this.isPropagationStopped=kd,this}return U(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=dr)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=dr)},persist:function(){},isPersistent:dr}),t}var Ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fr=yt(Ka),ti=U({},Ka,{view:0,detail:0}),f0=yt(ti),rs,os,ai,hr=U({},ti,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ai&&(ai&&e.type==="mousemove"?(rs=e.screenX-ai.screenX,os=e.screenY-ai.screenY):os=rs=0,ai=e),rs)},movementY:function(e){return"movementY"in e?e.movementY:os}}),Md=yt(hr),h0=U({},hr,{dataTransfer:0}),m0=yt(h0),p0=U({},ti,{relatedTarget:0}),ss=yt(p0),g0=U({},Ka,{animationName:0,elapsedTime:0,pseudoElement:0}),y0=yt(g0),x0=U({},Ka,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),v0=yt(x0),b0=U({},Ka,{data:0}),_d=yt(b0),w0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},N0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},j0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function C0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=j0[e])?!!t[e]:!1}function cs(){return C0}var S0=U({},ti,{key:function(e){if(e.key){var t=w0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ur(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?N0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cs,charCode:function(e){return e.type==="keypress"?ur(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ur(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),R0=yt(S0),E0=U({},hr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hd=yt(E0),T0=U({},Ka,{submitter:0}),A0=yt(T0),z0=U({},ti,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cs}),O0=yt(z0),D0=U({},Ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),k0=yt(D0),M0=U({},hr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_0=yt(M0),H0=U({},Ka,{newState:0,oldState:0,source:0}),B0=yt(H0),L0=[9,13,27,32],us=Ta&&"CompositionEvent"in window,ni=null;Ta&&"documentMode"in document&&(ni=document.documentMode);var U0=Ta&&"TextEvent"in window&&!ni,Bd=Ta&&(!us||ni&&8<ni&&11>=ni),Ld=" ",Ud=!1;function qd(e,t){switch(e){case"keyup":return L0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var il=!1;function q0(e,t){switch(e){case"compositionend":return Vd(t);case"keypress":return t.which!==32?null:(Ud=!0,Ld);case"textInput":return e=t.data,e===Ld&&Ud?null:e;default:return null}}function V0(e,t){if(il)return e==="compositionend"||!us&&qd(e,t)?(e=Dd(),cr=is=Qa=null,il=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Bd&&t.locale!=="ko"?null:t.data;default:return null}}var I0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Id(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!I0[e.type]:t==="textarea"}function Yd(e,t,a,n){nl?ll?ll.push(n):ll=[n]:nl=n,t=po(t,"onChange"),0<t.length&&(a=new fr("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var li=null,ii=null;function Y0(e){Om(e,0)}function mr(e){var t=Jl(e);if(Cd(t))return e}function Gd(e,t){if(e==="change")return t}var Xd=!1;if(Ta){var ds;if(Ta){var fs="oninput"in document;if(!fs){var Qd=document.createElement("div");Qd.setAttribute("oninput","return;"),fs=typeof Qd.oninput=="function"}ds=fs}else ds=!1;Xd=ds&&(!document.documentMode||9<document.documentMode)}function Kd(){li&&(li.detachEvent("onpropertychange",Fd),ii=li=null)}function Fd(e){if(e.propertyName==="value"&&mr(ii)){var t=[];Yd(t,ii,e,as(e)),Od(Y0,t)}}function G0(e,t,a){e==="focusin"?(Kd(),li=t,ii=a,li.attachEvent("onpropertychange",Fd)):e==="focusout"&&Kd()}function X0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return mr(ii)}function Q0(e,t){if(e==="click")return mr(t)}function K0(e,t){if(e==="input"||e==="change")return mr(t)}function F0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dt=typeof Object.is=="function"?Object.is:F0;function ri(e,t){if(Dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!Xo.call(t,l)||!Dt(e[l],t[l]))return!1}return!0}function hs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $d(e,t){var a=Zd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Zd(a)}}function Wd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Wd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Jd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=hs(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=hs(e.document)}return t}function ms(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Z0=Ta&&"documentMode"in document&&11>=document.documentMode,rl=null,ps=null,oi=null,gs=!1;function Pd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gs||rl==null||rl!==hs(n)||(n=rl,"selectionStart"in n&&ms(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),oi&&ri(oi,n)||(oi=n,n=po(ps,"onSelect"),0<n.length&&(t=new fr("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=rl)))}function En(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var ol={animationend:En("Animation","AnimationEnd"),animationiteration:En("Animation","AnimationIteration"),animationstart:En("Animation","AnimationStart"),transitionrun:En("Transition","TransitionRun"),transitionstart:En("Transition","TransitionStart"),transitioncancel:En("Transition","TransitionCancel"),transitionend:En("Transition","TransitionEnd")},ys={},ef={};Ta&&(ef=document.createElement("div").style,"AnimationEvent"in window||(delete ol.animationend.animation,delete ol.animationiteration.animation,delete ol.animationstart.animation),"TransitionEvent"in window||delete ol.transitionend.transition);function Tn(e){if(ys[e])return ys[e];if(!ol[e])return e;var t=ol[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in ef)return ys[e]=t[a];return e}var tf=Tn("animationend"),af=Tn("animationiteration"),nf=Tn("animationstart"),$0=Tn("transitionrun"),W0=Tn("transitionstart"),J0=Tn("transitioncancel"),lf=Tn("transitionend"),rf=new Map,xs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xs.push("scrollEnd");function Pt(e,t){rf.set(e,t),Rn(t,[e])}var P0=0;function Aa(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=na.identifierPrefix;var a=P0++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function of(e){if(e==null||typeof e=="string")return e;var t=null,a=El;if(a!==null)for(var n=0;n<a.length;n++){var l=e[a[n]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function za(e,t){return e=of(e),t=of(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var pr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Vt=[],sl=0,vs=0;function gr(){for(var e=sl,t=vs=sl=0;t<e;){var a=Vt[t];Vt[t++]=null;var n=Vt[t];Vt[t++]=null;var l=Vt[t];Vt[t++]=null;var r=Vt[t];if(Vt[t++]=null,n!==null&&l!==null){var c=n.pending;c===null?l.next=l:(l.next=c.next,c.next=l),n.pending=l}r!==0&&sf(a,l,r)}}function yr(e,t,a,n){Vt[sl++]=e,Vt[sl++]=t,Vt[sl++]=a,Vt[sl++]=n,vs|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function bs(e,t,a,n){return yr(e,t,a,n),xr(e)}function An(e,t){return yr(e,null,null,t),xr(e)}function sf(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(l=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,l&&t!==null&&(l=31-zt(a),e=r.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),r):null}function xr(e){if(50<Ai)throw Ai=0,oo=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var cl={};function ey(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Nt(e,t,a,n){return new ey(e,t,a,n)}function ws(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Oa(e,t){var a=e.alternate;return a===null?(a=Nt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function cf(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function vr(e,t,a,n,l,r){var c=0;if(n=e,typeof n=="function")ws(n)&&(c=1);else if(typeof n=="string")c=Tx(e,a,ca.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case Re:return e=Nt(31,a,t,l),e.elementType=Re,e.lanes=r,e;case le:return zn(a.children,l,r,t);case ve:c=8,l|=24;break;case Ue:return e=Nt(12,a,t,l|2),e.elementType=Ue,e.lanes=r,e;case ie:return e=Nt(13,a,t,l),e.elementType=ie,e.lanes=r,e;case re:return e=Nt(19,a,t,l),e.elementType=re,e.lanes=r,e;case Qe:case w:return e=l|32,e=Nt(30,a,t,e),e.elementType=w,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case ze:c=10;break e;case Je:c=9;break e;case X:c=11;break e;case L:c=14;break e;case I:c=16,n=null;break e}c=29,a=Error(u(130,e===null?"null":typeof e,"")),n=null}return t=Nt(c,a,t,l),t.elementType=e,t.type=n,t.lanes=r,t}function zn(e,t,a,n){return e=Nt(7,e,n,t),e.lanes=a,e}function Ns(e,t,a){return e=Nt(6,e,null,t),e.lanes=a,e}function uf(e){var t=Nt(18,null,null,0);return t.stateNode=e,t}function js(e,t,a){return t=Nt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var df=new WeakMap;function It(e,t){if(typeof e=="object"&&e!==null){var a=df.get(e);return a!==void 0?a:(t={value:e,source:t,stack:ld(t)},df.set(e,t),t)}return{value:e,source:t,stack:ld(t)}}var ul=[],dl=0,br=null,si=0,Yt=[],Gt=0,Fa=null,da=1,fa="";function Da(e,t){ul[dl++]=si,ul[dl++]=br,br=e,si=t}function ff(e,t,a){Yt[Gt++]=da,Yt[Gt++]=fa,Yt[Gt++]=Fa,Fa=e;var n=da;e=fa;var l=32-zt(n)-1;n&=~(1<<l),a+=1;var r=32-zt(t)+l;if(30<r){var c=l-l%5;r=(n&(1<<c)-1).toString(32),n>>=c,l-=c,da=1<<32-zt(t)+l|a<<l|n,fa=r+e}else da=1<<r|a<<l|n,fa=e}function wr(e){e.return!==null&&(Da(e,1),ff(e,1,0))}function Cs(e){for(;e===br;)br=ul[--dl],ul[dl]=null,si=ul[--dl],ul[dl]=null;for(;e===Fa;)Fa=Yt[--Gt],Yt[Gt]=null,fa=Yt[--Gt],Yt[Gt]=null,da=Yt[--Gt],Yt[Gt]=null}function hf(e,t){Yt[Gt++]=da,Yt[Gt++]=fa,Yt[Gt++]=Fa,da=t.id,fa=t.overflow,Fa=e}var nt=null,Be=null,he=!1,Za=null,Xt=!1,Ss=Error(u(519));function $a(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ci(It(t,e)),Ss}function mf(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[ot]=e,t[wt]=n,a){case"dialog":pe("cancel",t),pe("close",t);break;case"iframe":case"object":case"embed":pe("load",t);break;case"video":case"audio":for(a=0;a<Oi.length;a++)pe(Oi[a],t);break;case"source":pe("error",t);break;case"img":case"image":case"link":pe("error",t),pe("load",t);break;case"details":pe("toggle",t);break;case"input":pe("invalid",t),Sd(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":pe("invalid",t);break;case"textarea":pe("invalid",t),Ed(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||_m(t.textContent,a)?(n.popover!=null&&(pe("beforetoggle",t),pe("toggle",t)),n.onScroll!=null&&pe("scroll",t),n.onScrollEnd!=null&&pe("scrollend",t),n.onClick!=null&&(t.onclick=ua),t=!0):t=!1,t||$a(e,!0)}function Nr(e){for(nt=e.return;nt;)switch(nt.tag){case 5:case 31:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:nt=nt.return}}function fl(e){if(e!==nt)return!1;if(!he)return Nr(e),he=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||tu(e.type,e.memoizedProps)),a=!a),a&&Be&&$a(e),Nr(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Be=ep(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Be=ep(e)}else t===27?(t=Be,hn(e.type)?(e=uu,uu=null,Be=e):Be=t):Be=nt?Kt(e.stateNode.nextSibling):null;return!0}function On(){Be=nt=null,he=!1}function Rs(){var e=Za;return e!==null&&(St===null?St=e:St.push.apply(St,e),Za=null),e}function ci(e){Za===null?Za=[e]:Za.push(e)}var Es=sa(null),Dn=null,ka=null;function Wa(e,t,a){He(Es,t._currentValue),t._currentValue=a}function Ma(e){e._currentValue=Es.current,rt(Es)}function jr(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Ts(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var r=l.dependencies;if(r!==null){var c=l.child;r=r.firstContext;e:for(;r!==null;){var f=r;r=l;for(var y=0;y<t.length;y++)if(f.context===t[y]){r.lanes|=a,f=r.alternate,f!==null&&(f.lanes|=a),jr(r.return,a,e),n||(c=null);break e}r=f.next}}else if(l.tag===18){if(c=l.return,c===null)throw Error(u(341));c.lanes|=a,r=c.alternate,r!==null&&(r.lanes|=a),jr(c,a,e),c=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,c=l.alternate,c!==null&&(c.lanes|=a),jr(l.return,a,e),c=l.child,c=c!==null?c.sibling:null):c=l.child;if(c!==null)c.return=l;else for(c=l;c!==null;){if(c===e){c=null;break}if(l=c.sibling,l!==null){l.return=c.return,c=l;break}c=c.return}l=c}}function kn(e,t,a,n){e=null;for(var l=t,r=!1;l!==null;){if(!r){if((l.flags&524288)!==0)r=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var c=l.alternate;if(c===null)throw Error(u(387));if(c=c.memoizedProps,c!==null){var f=l.type;Dt(l.pendingProps.value,c.value)||(e!==null?e.push(f):e=[f])}}else if(l===$i.current){if(c=l.alternate,c===null)throw Error(u(387));c.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Bl):e=[Bl])}l=l.return}return e!==null&&Ts(t,e,a,n),t.flags|=262144,e!==null}function Cr(e){for(e=e.firstContext;e!==null;){if(!Dt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Mn(e){Dn=e,ka=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function st(e){return pf(Dn,e)}function Sr(e,t){return Dn===null&&Mn(e),pf(e,t)}function pf(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ka===null){if(e===null)throw Error(u(308));ka=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ka=ka.next=t;return a}var ty=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},ay=o.unstable_scheduleCallback,ny=o.unstable_NormalPriority,Ke={$$typeof:ze,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function As(){return{controller:new ty,data:new Map,refCount:0}}function ui(e){e.refCount--,e.refCount===0&&ay(ny,function(){e.controller.abort()})}function gf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var di=null;function ly(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var fi=null,zs=0,_n=0,hl=null;function iy(e,t){if(fi===null){var a=fi=[];zs=0,_n=Qc(),hl={status:"pending",value:void 0,then:function(n){a.push(n)}}}return zs++,t.then(yf,yf),t}function yf(){if(--zs===0&&(di=null,fi!==null)){hl!==null&&(hl.status="fulfilled");var e=fi;fi=null,_n=0,hl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ry(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var xf=ee.S;ee.S=function(e,t){if(um=Tt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&iy(e,t),di!==null)for(var a=Ol;a!==null;)gf(a,di),a=a.next;if(a=e.types,a!==null){for(var n=Ol;n!==null;)gf(n,a),n=n.next;if(_n!==0){n=di,n===null&&(n=di=[]);for(var l=0;l<a.length;l++){var r=a[l];n.indexOf(r)===-1&&n.push(r)}}}xf!==null&&xf(e,t)};var Hn=sa(null);function Os(){var e=Hn.current;return e!==null?e:_e.pooledCache}function Rr(e,t){t===null?He(Hn,Hn.current):He(Hn,t.pool)}function vf(){var e=Os();return e===null?null:{parent:Ke._currentValue,pool:e}}var ml=Error(u(460)),Ds=Error(u(474)),Er=Error(u(542)),Tr={then:function(){}};function bf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function wf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ua,ua),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,jf(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(ua,ua);else{if(e=_e,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,jf(e),e}throw Ln=t,ml}}function Bn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ln=a,ml):a}}var Ln=null;function Nf(){if(Ln===null)throw Error(u(459));var e=Ln;return Ln=null,e}function jf(e){if(e===ml||e===Er)throw Error(u(483))}var pl=null,hi=0;function Ar(e){var t=hi;return hi+=1,pl===null&&(pl=[]),wf(pl,e,t)}function Ja(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zr(e,t){throw t.$$typeof===F?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Cf(e){function t(C,b){if(e){var T=C.deletions;T===null?(C.deletions=[b],C.flags|=16):T.push(b)}}function a(C,b){if(!e)return null;for(;b!==null;)t(C,b),b=b.sibling;return null}function n(C){for(var b=new Map;C!==null;)C.key===null?b.set(C.index,C):b.set(C.key,C),C=C.sibling;return b}function l(C,b){return C=Oa(C,b),C.index=0,C.sibling=null,C}function r(C,b,T){return C.index=T,e?(T=C.alternate,T!==null?(T=T.index,T<b?(C.flags|=2,b):T):(C.flags|=134217730,b)):(C.flags|=1048576,b)}function c(C){return e&&C.alternate===null&&(C.flags|=134217730),C}function f(C,b,T,k){return b===null||b.tag!==6?(b=Ns(T,C.mode,k),b.return=C,b):(b=l(b,T),b.return=C,b)}function y(C,b,T,k){var Z=T.type;return Z===le?(C=O(C,b,T.props.children,k,T.key),Ja(C,T),C):b!==null&&(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===I&&Bn(Z)===b.type)?(b=l(b,T.props),Ja(b,T),b.return=C,b):(b=vr(T.type,T.key,T.props,null,C.mode,k),Ja(b,T),b.return=C,b)}function S(C,b,T,k){return b===null||b.tag!==4||b.stateNode.containerInfo!==T.containerInfo||b.stateNode.implementation!==T.implementation?(b=js(T,C.mode,k),b.return=C,b):(b=l(b,T.children||[]),b.return=C,b)}function O(C,b,T,k,Z){return b===null||b.tag!==7?(b=zn(T,C.mode,k,Z),b.return=C,b):(b=l(b,T),b.return=C,b)}function M(C,b,T){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=Ns(""+b,C.mode,T),b.return=C,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case fe:return T=vr(b.type,b.key,b.props,null,C.mode,T),Ja(T,b),T.return=C,T;case Q:return b=js(b,C.mode,T),b.return=C,b;case I:return b=Bn(b),M(C,b,T)}if(Ee(b)||P(b))return b=zn(b,C.mode,T,null),b.return=C,b;if(typeof b.then=="function")return M(C,Ar(b),T);if(b.$$typeof===ze)return M(C,Sr(C,b),T);zr(C,b)}return null}function N(C,b,T,k){var Z=b!==null?b.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return Z!==null?null:f(C,b,""+T,k);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case fe:return T.key===Z?y(C,b,T,k):null;case Q:return T.key===Z?S(C,b,T,k):null;case I:return T=Bn(T),N(C,b,T,k)}if(Ee(T)||P(T))return Z!==null?null:O(C,b,T,k,null);if(typeof T.then=="function")return N(C,b,Ar(T),k);if(T.$$typeof===ze)return N(C,b,Sr(C,T),k);zr(C,T)}return null}function A(C,b,T,k,Z){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return C=C.get(T)||null,f(b,C,""+k,Z);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case fe:return C=C.get(k.key===null?T:k.key)||null,y(b,C,k,Z);case Q:return C=C.get(k.key===null?T:k.key)||null,S(b,C,k,Z);case I:return k=Bn(k),A(C,b,T,k,Z)}if(Ee(k)||P(k))return C=C.get(T)||null,O(b,C,k,Z,null);if(typeof k.then=="function")return A(C,b,T,Ar(k),Z);if(k.$$typeof===ze)return A(C,b,T,Sr(b,k),Z);zr(b,k)}return null}function K(C,b,T,k){for(var Z=null,ye=null,ae=b,oe=b=0,$e=null;ae!==null&&oe<T.length;oe++){ae.index>oe?($e=ae,ae=null):$e=ae.sibling;var we=N(C,ae,T[oe],k);if(we===null){ae===null&&(ae=$e);break}e&&ae&&we.alternate===null&&t(C,ae),b=r(we,b,oe),ye===null?Z=we:ye.sibling=we,ye=we,ae=$e}if(oe===T.length)return a(C,ae),he&&Da(C,oe),Z;if(ae===null){for(;oe<T.length;oe++)ae=M(C,T[oe],k),ae!==null&&(b=r(ae,b,oe),ye===null?Z=ae:ye.sibling=ae,ye=ae);return he&&Da(C,oe),Z}for(ae=n(ae);oe<T.length;oe++)$e=A(ae,C,oe,T[oe],k),$e!==null&&(e&&(we=$e.alternate,we!==null&&ae.delete(we.key===null?oe:we.key)),b=r($e,b,oe),ye===null?Z=$e:ye.sibling=$e,ye=$e);return e&&ae.forEach(function(xn){return t(C,xn)}),he&&Da(C,oe),Z}function W(C,b,T,k){if(T==null)throw Error(u(151));for(var Z=null,ye=null,ae=b,oe=b=0,$e=null,we=T.next();ae!==null&&!we.done;oe++,we=T.next()){ae.index>oe?($e=ae,ae=null):$e=ae.sibling;var xn=N(C,ae,we.value,k);if(xn===null){ae===null&&(ae=$e);break}e&&ae&&xn.alternate===null&&t(C,ae),b=r(xn,b,oe),ye===null?Z=xn:ye.sibling=xn,ye=xn,ae=$e}if(we.done)return a(C,ae),he&&Da(C,oe),Z;if(ae===null){for(;!we.done;oe++,we=T.next())we=M(C,we.value,k),we!==null&&(b=r(we,b,oe),ye===null?Z=we:ye.sibling=we,ye=we);return he&&Da(C,oe),Z}for(ae=n(ae);!we.done;oe++,we=T.next())we=A(ae,C,oe,we.value,k),we!==null&&(e&&($e=we.alternate,$e!==null&&ae.delete($e.key===null?oe:$e.key)),b=r(we,b,oe),ye===null?Z=we:ye.sibling=we,ye=we);return e&&ae.forEach(function(qx){return t(C,qx)}),he&&Da(C,oe),Z}function de(C,b,T,k){if(typeof T=="object"&&T!==null&&T.type===le&&T.key===null&&T.props.ref===void 0&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case fe:e:{for(var Z=T.key;b!==null;){if(b.key===Z){if(Z=T.type,Z===le){if(b.tag===7){a(C,b.sibling),k=l(b,T.props.children),Ja(k,T),k.return=C,C=k;break e}}else if(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===I&&Bn(Z)===b.type){a(C,b.sibling),k=l(b,T.props),Ja(k,T),k.return=C,C=k;break e}a(C,b);break}else t(C,b);b=b.sibling}T.type===le?(k=zn(T.props.children,C.mode,k,T.key),Ja(k,T),k.return=C,C=k):(k=vr(T.type,T.key,T.props,null,C.mode,k),Ja(k,T),k.return=C,C=k)}return c(C);case Q:e:{for(Z=T.key;b!==null;){if(b.key===Z)if(b.tag===4&&b.stateNode.containerInfo===T.containerInfo&&b.stateNode.implementation===T.implementation){a(C,b.sibling),k=l(b,T.children||[]),k.return=C,C=k;break e}else{a(C,b);break}else t(C,b);b=b.sibling}k=js(T,C.mode,k),k.return=C,C=k}return c(C);case I:return T=Bn(T),de(C,b,T,k)}if(Ee(T))return K(C,b,T,k);if(P(T)){if(Z=P(T),typeof Z!="function")throw Error(u(150));return T=Z.call(T),W(C,b,T,k)}if(typeof T.then=="function")return de(C,b,Ar(T),k);if(T.$$typeof===ze)return de(C,b,Sr(C,T),k);zr(C,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,b!==null&&b.tag===6?(a(C,b.sibling),k=l(b,T),k.return=C,C=k):(a(C,b),k=Ns(T,C.mode,k),k.return=C,C=k),c(C)):a(C,b)}return function(C,b,T,k){try{hi=0;var Z=de(C,b,T,k);return pl=null,Z}catch(ae){if(ae===ml||ae===Er)throw ae;var ye=Nt(29,ae,null,C.mode);return ye.lanes=k,ye.return=C,ye}finally{}}}var Un=Cf(!0),Sf=Cf(!1),Pa=!1;function ks(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ms(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function en(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function tn(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Te&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=xr(e),sf(e,null,a),t}return yr(e,n,t,a),xr(e)}function mi(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,dd(e,a)}}function _s(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var c={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?l=r=c:r=r.next=c,a=a.next}while(a!==null);r===null?l=r=t:r=r.next=t}else l=r=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Hs=!1;function pi(){if(Hs){var e=hl;if(e!==null)throw e}}function gi(e,t,a,n){Hs=!1;var l=e.updateQueue;Pa=!1;var r=l.firstBaseUpdate,c=l.lastBaseUpdate,f=l.shared.pending;if(f!==null){l.shared.pending=null;var y=f,S=y.next;y.next=null,c===null?r=S:c.next=S,c=y;var O=e.alternate;O!==null&&(O=O.updateQueue,f=O.lastBaseUpdate,f!==c&&(f===null?O.firstBaseUpdate=S:f.next=S,O.lastBaseUpdate=y))}if(r!==null){var M=l.baseState;c=0,O=S=y=null,f=r;do{var N=f.lane&-536870913,A=N!==f.lane;if(A?(ge&N)===N:(n&N)===N){N!==0&&N===_n&&(Hs=!0),O!==null&&(O=O.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var K=e,W=f;N=t;var de=a;switch(W.tag){case 1:if(K=W.payload,typeof K=="function"){M=K.call(de,M,N);break e}M=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=W.payload,N=typeof K=="function"?K.call(de,M,N):K,N==null)break e;M=U({},M,N);break e;case 2:Pa=!0}}N=f.callback,N!==null&&(e.flags|=64,A&&(e.flags|=8192),A=l.callbacks,A===null?l.callbacks=[N]:A.push(N))}else A={lane:N,tag:f.tag,payload:f.payload,callback:f.callback,next:null},O===null?(S=O=A,y=M):O=O.next=A,c|=N;if(f=f.next,f===null){if(f=l.shared.pending,f===null)break;A=f,f=A.next,A.next=null,l.lastBaseUpdate=A,l.shared.pending=null}}while(!0);O===null&&(y=M),l.baseState=y,l.firstBaseUpdate=S,l.lastBaseUpdate=O,r===null&&(l.shared.lanes=0),cn|=c,e.lanes=c,e.memoizedState=M}}function Rf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Ef(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Rf(a[e],t)}var an=sa(null),Or=sa(0);function Tf(e,t){e=Ua,He(Or,e),He(an,t),Ua=e|t.baseLanes}function Bs(){He(Or,Ua),He(an,an.current)}function Ls(){Ua=Or.current,rt(an),rt(Or)}var ct=sa(null),pt=null;function nn(e){var t=e.alternate;He(ut,ut.current&1),He(ct,e),pt===null&&(t===null||an.current!==null||t.memoizedState!==null)&&(pt=e)}function Us(e){He(ut,ut.current),He(ct,e),pt===null&&(pt=e)}function Af(e){e.tag===22?(He(ut,ut.current),He(ct,e),pt===null&&(pt=e)):ln()}function ln(){He(ut,ut.current),He(ct,ct.current)}function kt(e){rt(ct),pt===e&&(pt=null),rt(ut)}var ut=sa(0);function yi(e,t){He(ct,ct.current),He(ut,t)}function qs(e){rt(ut),rt(ct),pt===e&&(pt=null)}function Dr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||su(a)||cu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _a=0,ue=null,Me=null,Fe=null,kr=!1,gl=!1,qn=!1,Mr=0,xi=0,yl=null,oy=0;function Ye(){throw Error(u(321))}function Vs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Dt(e[a],t[a]))return!1;return!0}function Is(e,t,a,n,l,r){return _a=r,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ee.H=e===null||e.memoizedState===null?fh:hh,qn=!1,r=a(n,l),qn=!1,gl&&(r=Of(t,a,n,l)),zf(e),r}function zf(e){ee.H=Vr;var t=Me!==null&&Me.next!==null;if(_a=0,Fe=Me=ue=null,kr=!1,xi=0,yl=null,t)throw Error(u(300));e===null||Ze||(e=e.dependencies,e!==null&&Cr(e)&&(Ze=!0))}function Of(e,t,a,n){ue=e;var l=0;do{if(gl&&(yl=null),xi=0,gl=!1,25<=l)throw Error(u(301));if(l+=1,Fe=Me=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}ee.H=py,r=t(a,n)}while(gl);return r}function sy(){var e=ee.H,t=e.useState()[0];return t=typeof t.then=="function"?vi(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(ue.flags|=1024),t}function Ys(){var e=Mr!==0;return Mr=0,e}function Gs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Xs(e){if(kr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}kr=!1}_a=0,Fe=Me=ue=null,gl=!1,xi=Mr=0,yl=null}function xt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?ue.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function Xe(){if(Me===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=Fe===null?ue.memoizedState:Fe.next;if(t!==null)Fe=t,Me=e;else{if(e===null)throw ue.alternate===null?Error(u(467)):Error(u(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Fe===null?ue.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function _r(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vi(e){var t=xi;return xi+=1,yl===null&&(yl=[]),e=wf(yl,e,t),t=ue,(Fe===null?t.memoizedState:Fe.next)===null&&(t=t.alternate,ee.H=t===null||t.memoizedState===null?fh:hh),e}function Hr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return vi(e);if(e.$$typeof===q)return;if(e.$$typeof===ze)return st(e)}throw Error(u(438,String(e)))}function Qs(e){var t=null,a=ue.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=ue.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=_r(),ue.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=tt;return t.index++,a}function Ha(e,t){return typeof t=="function"?t(e):t}function Br(e){var t=Xe();return Ks(t,Me,e)}function Ks(e,t,a){var n=e.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=a;var l=e.baseQueue,r=n.pending;if(r!==null){if(l!==null){var c=l.next;l.next=r.next,r.next=c}t.baseQueue=l=r,n.pending=null}if(r=e.baseState,l===null)e.memoizedState=r;else{t=l.next;var f=c=null,y=null,S=t,O=!1;do{var M=S.lane&-536870913;if(M!==S.lane?(ge&M)===M:(_a&M)===M){var N=S.revertLane;if(N===0)y!==null&&(y=y.next={lane:0,revertLane:0,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null}),M===_n&&(O=!0);else if((_a&N)===N){S=S.next,N===_n&&(O=!0);continue}else M={lane:0,revertLane:S.revertLane,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},y===null?(f=y=M,c=r):y=y.next=M,ue.lanes|=N,cn|=N;M=S.action,qn&&a(r,M),r=S.hasEagerState?S.eagerState:a(r,M)}else N={lane:M,revertLane:S.revertLane,gesture:S.gesture,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},y===null?(f=y=N,c=r):y=y.next=N,ue.lanes|=M,cn|=M;S=S.next}while(S!==null&&S!==t);if(y===null?c=r:y.next=f,!Dt(r,e.memoizedState)&&(Ze=!0,O&&(a=hl,a!==null)))throw a;e.memoizedState=r,e.baseState=c,e.baseQueue=y,n.lastRenderedState=r}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Fs(e){var t=Xe(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,r=t.memoizedState;if(l!==null){a.pending=null;var c=l=l.next;do r=e(r,c.action),c=c.next;while(c!==l);Dt(r,t.memoizedState)||(Ze=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function Df(e,t,a){var n=ue,l=Xe(),r=he;if(r){if(a===void 0)throw Error(u(407));a=a()}else a=t();var c=!Dt((Me||l).memoizedState,a);if(c&&(l.memoizedState=a,Ze=!0),l=l.queue,Ws(_f.bind(null,n,l,e),[e]),e=l.getSnapshot!==t||c||Fe!==null&&(Fe.memoizedState.tag&1)!==0,xl(e?9:8,{destroy:void 0},Mf.bind(null,n,l,a,t),null),e){if(n.flags|=2048,_e===null)throw Error(u(349));r||(_a&127)!==0||kf(n,t,a)}return a}function kf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ue.updateQueue,t===null?(t=_r(),ue.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Mf(e,t,a,n){t.value=a,t.getSnapshot=n,Hf(t)&&Bf(e)}function _f(e,t,a){return a(function(){Hf(t)&&Bf(e)})}function Hf(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Dt(e,a)}catch{return!0}}function Bf(e){var t=An(e,2);t!==null&&Rt(t,e,2)}function Zs(e){var t=xt();if(typeof e=="function"){var a=e;if(e=a(),qn){Xa(!0);try{a()}finally{Xa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:e},t}function Lf(e,t,a,n){return e.baseState=a,Ks(e,Me,typeof n=="function"?n:Ha)}function cy(e,t,a,n,l){if(qr(e))throw Error(u(485));if(e=t.action,e!==null){var r={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){r.listeners.push(c)}};ee.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,Uf(t,r)):(r.next=a.next,t.pending=a.next=r)}}function Uf(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var r=ee.T,c={};c.types=r!==null?r.types:null,ee.T=c;try{var f=a(l,n),y=ee.S;y!==null&&y(c,f),qf(e,t,f)}catch(S){$s(e,t,S)}finally{r!==null&&c.types!==null&&(r.types=c.types),ee.T=r}}else try{r=a(l,n),qf(e,t,r)}catch(S){$s(e,t,S)}}function qf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Vf(e,t,n)},function(n){return $s(e,t,n)}):Vf(e,t,a)}function Vf(e,t,a){t.status="fulfilled",t.value=a,If(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Uf(e,a)))}function $s(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,If(t),t=t.next;while(t!==n)}e.action=null}function If(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Yf(e,t){return t}function Gf(e,t){if(he){var a=_e.formState;if(a!==null){e:{var n=ue;if(he){if(Be){t:{for(var l=Be,r=Xt;l.nodeType!==8;){if(!r){l=null;break t}if(l=Kt(l.nextSibling),l===null){l=null;break t}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){Be=Kt(l.nextSibling),n=l.data==="F!";break e}}$a(n)}n=!1}n&&(t=a[0])}}return a=xt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yf,lastRenderedState:t},a.queue=n,a=ch.bind(null,ue,n),n.dispatch=a,n=Zs(!1),r=ac.bind(null,ue,!1,n.queue),n=xt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=cy.bind(null,ue,l,r,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function Xf(e){var t=Xe();return Qf(t,Me,e)}function Qf(e,t,a){if(t=Ks(e,t,Yf)[0],e=Br(Ha)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=vi(t)}catch(c){throw c===ml?Er:c}else n=t;t=Xe();var l=t.queue,r=l.dispatch;return a!==t.memoizedState&&(ue.flags|=2048,xl(9,{destroy:void 0},uy.bind(null,l,a),null)),[n,r,e]}function uy(e,t){e.action=t}function Kf(e){var t=Xe(),a=Me;if(a!==null)return Qf(t,a,e);Xe(),t=t.memoizedState,a=Xe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function xl(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=ue.updateQueue,t===null&&(t=_r(),ue.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Ff(){return Xe().memoizedState}function Lr(e,t,a,n){var l=xt();ue.flags|=e,l.memoizedState=xl(1|t,{destroy:void 0},a,n===void 0?null:n)}function Ur(e,t,a,n){var l=Xe();n=n===void 0?null:n;var r=l.memoizedState.inst;Me!==null&&n!==null&&Vs(n,Me.memoizedState.deps)?l.memoizedState=xl(t,r,a,n):(ue.flags|=e,l.memoizedState=xl(1|t,r,a,n))}function Zf(e,t){Lr(8390656,8,e,t)}function Ws(e,t){Ur(2048,8,e,t)}function dy(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=_r(),ue.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function $f(e){var t=Xe().memoizedState;return dy({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Wf(e,t){return Ur(4,2,e,t)}function Jf(e,t){return Ur(4,4,e,t)}function Pf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function eh(e,t,a){a=a!=null?a.concat([e]):null,Ur(4,4,Pf.bind(null,t,e),a)}function Js(){}function th(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Vs(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function ah(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Vs(t,n[1]))return n[0];if(n=e(),qn){Xa(!0);try{e()}finally{Xa(!1)}}return a.memoizedState=[n,t],n}function Ps(e,t,a){return a===void 0||(_a&1073741824)!==0&&(ge&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=fm(),ue.lanes|=e,cn|=e,a)}function nh(e,t,a,n){return Dt(a,t)?a:an.current!==null?(e=Ps(e,a,n),Dt(e,t)||(Ze=!0),e):(_a&106)===0||(_a&1073741824)!==0&&(ge&261930)===0?(Ze=!0,e.memoizedState=a):(e=fm(),ue.lanes|=e,cn|=e,t)}function lh(e,t,a,n,l){var r=se.p;se.p=r!==0&&8>r?r:8;var c=ee.T,f={};f.types=c!==null?c.types:null,ee.T=f,ac(e,!1,t,a);try{var y=l(),S=ee.S;if(S!==null&&S(f,y),y!==null&&typeof y=="object"&&typeof y.then=="function"){var O=ry(y,n);bi(e,t,O,Bt(e))}else bi(e,t,n,Bt(e))}catch(M){bi(e,t,{then:function(){},status:"rejected",reason:M},Bt())}finally{se.p=r,c!==null&&f.types!==null&&(c.types=f.types),ee.T=c}}function fy(){}function ec(e,t,a,n){if(e.tag!==5)throw Error(u(476));var l=ih(e).queue;lh(e,l,t,Sa,a===null?fy:function(){return rh(e),a(n)})}function ih(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Sa,baseState:Sa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:Sa},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function rh(e){var t=ih(e);t.next===null&&(t=e.alternate.memoizedState),bi(e,t.next.queue,{},Bt())}function tc(){return st(Bl)}function oh(){return Xe().memoizedState}function sh(){return Xe().memoizedState}function hy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Bt();e=en(a);var n=tn(t,e,a);n!==null&&(Rt(n,t,a),mi(n,t,a)),t={cache:As()},e.payload=t;return}t=t.return}}function my(e,t,a){var n=Bt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},qr(e)?uh(t,a):(a=bs(e,t,a,n),a!==null&&(Rt(a,e,n),dh(a,t,n)))}function ch(e,t,a){var n=Bt();bi(e,t,a,n)}function bi(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(qr(e))uh(t,l);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var c=t.lastRenderedState,f=r(c,a);if(l.hasEagerState=!0,l.eagerState=f,Dt(f,c))return yr(e,t,l,0),_e===null&&gr(),!1}catch{}finally{}if(a=bs(e,t,l,n),a!==null)return Rt(a,e,n),dh(a,t,n),!0}return!1}function ac(e,t,a,n){if(n={lane:2,revertLane:Qc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},qr(e)){if(t)throw Error(u(479))}else t=bs(e,a,n,2),t!==null&&Rt(t,e,2)}function qr(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function uh(e,t){gl=kr=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function dh(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,dd(e,a)}}var Vr={readContext:st,use:Hr,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye,useEffectEvent:Ye},fh={readContext:st,use:Hr,useCallback:function(e,t){return xt().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:Zf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Lr(4194308,4,Pf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Lr(4194308,4,e,t)},useInsertionEffect:function(e,t){Lr(4,2,e,t)},useMemo:function(e,t){var a=xt();t=t===void 0?null:t;var n=e();if(qn){Xa(!0);try{e()}finally{Xa(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=xt();if(a!==void 0){var l=a(t);if(qn){Xa(!0);try{a(t)}finally{Xa(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=my.bind(null,ue,e),[n.memoizedState,e]},useRef:function(e){var t=xt();return e={current:e},t.memoizedState=e},useState:function(e){e=Zs(e);var t=e.queue,a=ch.bind(null,ue,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Js,useDeferredValue:function(e,t){var a=xt();return Ps(a,e,t)},useTransition:function(){var e=Zs(!1);return e=lh.bind(null,ue,e.queue,!0,!1),xt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=ue,l=xt();if(he){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),_e===null)throw Error(u(349));(ge&127)!==0||kf(n,t,a)}l.memoizedState=a;var r={value:a,getSnapshot:t};return l.queue=r,Zf(_f.bind(null,n,r,e),[e]),n.flags|=2048,xl(9,{destroy:void 0},Mf.bind(null,n,r,a,t),null),a},useId:function(){var e=xt(),t=_e.identifierPrefix;if(he){var a=fa,n=da;a=(n&~(1<<32-zt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Mr++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=oy++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:tc,useFormState:Gf,useActionState:Gf,useOptimistic:function(e){var t=xt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=ac.bind(null,ue,!0,a),a.dispatch=t,[e,t]},useMemoCache:Qs,useCacheRefresh:function(){return xt().memoizedState=hy.bind(null,ue)},useEffectEvent:function(e){var t=xt(),a={impl:e};return t.memoizedState=a,function(){if((Te&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},hh={readContext:st,use:Hr,useCallback:th,useContext:st,useEffect:Ws,useImperativeHandle:eh,useInsertionEffect:Wf,useLayoutEffect:Jf,useMemo:ah,useReducer:Br,useRef:Ff,useState:function(){return Br(Ha)},useDebugValue:Js,useDeferredValue:function(e,t){var a=Xe();return nh(a,Me.memoizedState,e,t)},useTransition:function(){var e=Br(Ha)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:vi(e),t]},useSyncExternalStore:Df,useId:oh,useHostTransitionStatus:tc,useFormState:Xf,useActionState:Xf,useOptimistic:function(e,t){var a=Xe();return Lf(a,Me,e,t)},useMemoCache:Qs,useCacheRefresh:sh,useEffectEvent:$f},py={readContext:st,use:Hr,useCallback:th,useContext:st,useEffect:Ws,useImperativeHandle:eh,useInsertionEffect:Wf,useLayoutEffect:Jf,useMemo:ah,useReducer:Fs,useRef:Ff,useState:function(){return Fs(Ha)},useDebugValue:Js,useDeferredValue:function(e,t){var a=Xe();return Me===null?Ps(a,e,t):nh(a,Me.memoizedState,e,t)},useTransition:function(){var e=Fs(Ha)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:vi(e),t]},useSyncExternalStore:Df,useId:oh,useHostTransitionStatus:tc,useFormState:Kf,useActionState:Kf,useOptimistic:function(e,t){var a=Xe();return Me!==null?Lf(a,Me,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Qs,useCacheRefresh:sh,useEffectEvent:$f};function nc(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:U({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var lc={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Bt(),l=en(n);l.payload=t,a!=null&&(l.callback=a),t=tn(e,l,n),t!==null&&(Rt(t,e,n),mi(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Bt(),l=en(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=tn(e,l,n),t!==null&&(Rt(t,e,n),mi(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Bt(),n=en(a);n.tag=2,t!=null&&(n.callback=t),t=tn(e,n,a),t!==null&&(Rt(t,e,a),mi(t,e,a))}};function mh(e,t,a,n,l,r,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,c):t.prototype&&t.prototype.isPureReactComponent?!ri(a,n)||!ri(l,r):!0}function ph(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&lc.enqueueReplaceState(t,t.state,null)}function Vn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=U({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function gh(e){pr(e)}function yh(e){console.error(e)}function xh(e){pr(e)}function Ir(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function vh(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ic(e,t,a){return a=en(a),a.tag=3,a.payload={element:null},a.callback=function(){Ir(e,t)},a}function bh(e){return e=en(e),e.tag=3,e}function wh(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var r=n.value;e.payload=function(){return l(r)},e.callback=function(){vh(t,a,n)}}var c=a.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){vh(t,a,n),typeof l!="function"&&(un===null?un=new Set([this]):un.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})})}function gy(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&kn(t,a,l,!0),a=ct.current,a!==null){switch(a.tag){case 31:case 13:case 19:return pt===null?co():a.alternate===null&&Ge===0&&(Ge=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===Tr?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Yc(e,n,l)),!1;case 22:return a.flags|=65536,n===Tr?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Yc(e,n,l)),!1}throw Error(u(435,a.tag))}return Yc(e,n,l),co(),!1}if(he)return t=ct.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==Ss&&(e=Error(u(422),{cause:n}),ci(It(e,a)))):(n!==Ss&&(t=Error(u(423),{cause:n}),ci(It(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=It(n,a),l=ic(e.stateNode,n,l),_s(e,l),Ge!==4&&(Ge=2)),!1;var r=Error(u(520),{cause:n});if(r=It(r,a),Ti===null?Ti=[r]:Ti.push(r),Ge!==4&&(Ge=2),t===null)return!0;n=It(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=ic(a.stateNode,n,e),_s(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(un===null||!un.has(r))))return a.flags|=65536,l&=-l,a.lanes|=l,l=bh(l),wh(l,e,a,n),_s(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var rc=Error(u(461)),Ze=!1;function Pe(e,t,a,n){t.child=e===null?Sf(t,null,a,n):Un(t,e.child,a,n)}function Nh(e,t,a,n,l){a=a.render;var r=t.ref;if("ref"in n){var c={};for(var f in n)f!=="ref"&&(c[f]=n[f])}else c=n;return Mn(t),n=Is(e,t,a,c,r,l),f=Ys(),e!==null&&!Ze?(Gs(e,t,l),Ba(e,t,l)):(he&&f&&wr(t),t.flags|=1,Pe(e,t,n,l),t.child)}function jh(e,t,a,n,l){if(e===null){var r=a.type;return typeof r=="function"&&!ws(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Ch(e,t,r,n,l)):(e=vr(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!mc(e,l)){var c=r.memoizedProps;if(a=a.compare,a=a!==null?a:ri,a(c,n)&&e.ref===t.ref)return Ba(e,t,l)}return t.flags|=1,e=Oa(r,n),e.ref=t.ref,e.return=t,t.child=e}function Ch(e,t,a,n,l){if(e!==null){var r=e.memoizedProps;if(ri(r,n)&&e.ref===t.ref)if(Ze=!1,t.pendingProps=n=r,mc(e,l))(e.flags&131072)!==0&&(Ze=!0);else return t.lanes=e.lanes,Ba(e,t,l)}return oc(e,t,a,n,l)}function Sh(e,t,a,n){var l=n.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|a:a,e!==null){for(n=t.child=e.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~r}else n=0,t.child=null;return Rh(e,t,r,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Rr(t,r!==null?r.cachePool:null),r!==null?Tf(t,r):Bs(),Af(t);else return n=t.lanes=536870912,Rh(e,t,r!==null?r.baseLanes|a:a,a,n)}else r!==null?(Rr(t,r.cachePool),Tf(t,r),ln(),t.memoizedState=null):(e!==null&&Rr(t,null),Bs(),ln());return Pe(e,t,l,a),t.child}function wi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Rh(e,t,a,n,l){var r=Os();return r=r===null?null:{parent:Ke._currentValue,pool:r},t.memoizedState={baseLanes:a,cachePool:r},e!==null&&Rr(t,null),Bs(),Af(t),e!==null&&kn(e,t,n,!0),t.childLanes=l,null}function Yr(e,t){return t=Gr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Eh(e,t,a){return Un(t,e.child,null,a),e=Yr(t,t.pendingProps),e.flags|=2,kt(t),t.memoizedState=null,e}function yy(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(he){if(n.mode==="hidden")return e=Yr(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},wi(null,e);if(Us(t),(e=Be)?(e=Pm(e,Xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:da,overflow:fa}:null,retryLane:536870912,hydrationErrors:null},a=uf(e),a.return=t,t.child=a,nt=t,Be=null)):e=null,e===null)throw $a(t);return t.lanes=536870912,null}return Yr(t,n)}var r=e.memoizedState;if(r!==null){var c=r.dehydrated;if(Us(t),l)if(t.flags&256)t.flags&=-257,t=Eh(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Ze||kn(e,t,a,!1),l=(a&e.childLanes)!==0,Ze||l){if(an.current===null){if(n=_e,n!==null&&(c=fd(n,a),c!==0&&c!==r.retryLane))throw r.retryLane=c,An(e,c),Rt(n,e,c),rc;co()}t=Eh(e,t,a)}else e=r.treeContext,Be=Kt(c.nextSibling),nt=t,he=!0,Za=null,Xt=!1,e!==null&&hf(t,e),t=Yr(t,n),t.flags|=134221824;return t}return e=Oa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function vl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function oc(e,t,a,n,l){return Mn(t),a=Is(e,t,a,n,void 0,l),n=Ys(),e!==null&&!Ze?(Gs(e,t,l),Ba(e,t,l)):(he&&n&&wr(t),t.flags|=1,Pe(e,t,a,l),t.child)}function Th(e,t,a,n,l,r){return Mn(t),t.updateQueue=null,a=Of(t,n,a,l),zf(e),n=Ys(),e!==null&&!Ze?(Gs(e,t,r),Ba(e,t,r)):(he&&n&&wr(t),t.flags|=1,Pe(e,t,a,r),t.child)}function Ah(e,t,a,n,l){if(Mn(t),t.stateNode===null){var r=cl,c=a.contextType;typeof c=="object"&&c!==null&&(r=st(c)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=lc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},ks(t),c=a.contextType,r.context=typeof c=="object"&&c!==null?st(c):cl,r.state=t.memoizedState,c=a.getDerivedStateFromProps,typeof c=="function"&&(nc(t,a,c,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(c=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),c!==r.state&&lc.enqueueReplaceState(r,r.state,null),gi(t,n,r,l),pi(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var f=t.memoizedProps,y=Vn(a,f);r.props=y;var S=r.context,O=a.contextType;c=cl,typeof O=="object"&&O!==null&&(c=st(O));var M=a.getDerivedStateFromProps;O=typeof M=="function"||typeof r.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,O||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(f||S!==c)&&ph(t,r,n,c),Pa=!1;var N=t.memoizedState;r.state=N,gi(t,n,r,l),pi(),S=t.memoizedState,f||N!==S||Pa?(typeof M=="function"&&(nc(t,a,M,n),S=t.memoizedState),(y=Pa||mh(t,a,y,n,N,S,c))?(O||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=S),r.props=n,r.state=S,r.context=c,n=y):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,Ms(e,t),c=t.memoizedProps,O=Vn(a,c),r.props=O,M=t.pendingProps,N=r.context,S=a.contextType,y=cl,typeof S=="object"&&S!==null&&(y=st(S)),f=a.getDerivedStateFromProps,(S=typeof f=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(c!==M||N!==y)&&ph(t,r,n,y),Pa=!1,N=t.memoizedState,r.state=N,gi(t,n,r,l),pi();var A=t.memoizedState;c!==M||N!==A||Pa||e!==null&&e.dependencies!==null&&Cr(e.dependencies)?(typeof f=="function"&&(nc(t,a,f,n),A=t.memoizedState),(O=Pa||mh(t,a,O,n,N,A,y)||e!==null&&e.dependencies!==null&&Cr(e.dependencies))?(S||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,A,y),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,A,y)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||c===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=A),r.props=n,r.state=A,r.context=y,n=O):(typeof r.componentDidUpdate!="function"||c===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,vl(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=Un(t,e.child,null,l),t.child=Un(t,null,a,l)):Pe(e,t,a,l),t.memoizedState=r.state,e=t.child):e=Ba(e,t,l),e}function zh(e,t,a,n){return On(),t.flags|=256,Pe(e,t,a,n),t.child}var sc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function cc(e){return{baseLanes:e,cachePool:vf()}}function uc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Ht),e}function Oh(e,t,a){var n=t.pendingProps,l=!1,r=(t.flags&128)!==0,c;if((c=r)||(c=e!==null&&e.memoizedState===null?!1:(ut.current&2)!==0),c&&(l=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,e===null){if(he){if(l?nn(t):ln(),(e=Be)?(e=Pm(e,Xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:da,overflow:fa}:null,retryLane:536870912,hydrationErrors:null},a=uf(e),a.return=t,t.child=a,nt=t,Be=null)):e=null,e===null)throw $a(t);return cu(e)?t.lanes=32:t.lanes=536870912,null}return r=n.children,n=n.fallback,l?(ln(),l=t.mode,r=Gr({mode:"hidden",children:r},l),n=zn(n,l,a,null),r.return=t,n.return=t,r.sibling=n,t.child=r,n=t.child,n.memoizedState=cc(a),n.childLanes=uc(e,c,a),t.memoizedState=sc,wi(null,n)):(nn(t),dc(t,r))}var f=e.memoizedState;if(f!==null){var y=f.dehydrated;if(y!==null)return xy(e,t,r,c,n,y,f,a)}return l?(ln(),l=n.fallback,r=t.mode,f=e.child,y=f.sibling,n=Oa(f,{mode:"hidden",children:n.children}),n.subtreeFlags=f.subtreeFlags&1206910976,y!==null?l=Oa(y,l):(l=zn(l,r,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,wi(null,n),n=t.child,l=e.child.memoizedState,l===null?l=cc(a):(r=l.cachePool,r!==null?(f=Ke._currentValue,r=r.parent!==f?{parent:f,pool:f}:r):r=vf(),l={baseLanes:l.baseLanes|a,cachePool:r}),n.memoizedState=l,n.childLanes=uc(e,c,a),t.memoizedState=sc,wi(e.child,n)):(nn(t),a=e.child,e=a.sibling,a=Oa(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(c=t.deletions,c===null?(t.deletions=[e],t.flags|=16):c.push(e)),t.child=a,t.memoizedState=null,a)}function dc(e,t){return t=Gr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Gr(e,t){return e=Nt(22,e,null,t),e.lanes=0,e}function Xr(e,t,a){return Un(t,e.child,null,a),e=dc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function xy(e,t,a,n,l,r,c,f){if(a)return t.flags&256?(nn(t),t.flags&=-257,Xr(e,t,f)):t.memoizedState!==null?(ln(),t.child=e.child,t.flags|=128,null):(ln(),r=l.fallback,c=t.mode,l=Gr({mode:"visible",children:l.children},c),r=zn(r,c,f,null),r.flags|=2,l.return=t,r.return=t,l.sibling=r,t.child=l,Un(t,e.child,null,f),l=t.child,l.memoizedState=cc(f),l.childLanes=uc(e,n,f),t.memoizedState=sc,wi(null,l));if(nn(t),cu(r)){if(n=r.nextSibling&&r.nextSibling.dataset,n)var y=n.dgst;return n=y,n!==""&&(l=Error(u(419)),l.stack="",l.digest=n,ci({value:l,source:null,stack:null})),Xr(e,t,f)}if(Ze||kn(e,t,f,!1),n=(f&e.childLanes)!==0,Ze||n){if(an.current!==null)return Xr(e,t,f);if(n=_e,n!==null&&(l=fd(n,f),l!==0&&l!==c.retryLane))throw c.retryLane=l,An(e,l),Rt(n,e,l),rc;return su(r)||co(),Xr(e,t,f)}return su(r)?(t.flags|=192,t.child=e.child,null):(e=c.treeContext,Be=Kt(r.nextSibling),nt=t,he=!0,Za=null,Xt=!1,e!==null&&hf(t,e),t=dc(t,l.children),t.flags|=134221824,t)}function Dh(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),jr(e.return,t,a)}function kh(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Dr(a)===null&&(t=e),e=e.sibling}return t}function Qr(e,t,a,n,l,r){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:r}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=n,c.tail=a,c.tailMode=l,c.treeForkCount=r)}function fc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function hc(e,t,a){var n=t.pendingProps,l=n.revealOrder,r=n.tail;n=n.children;var c=ut.current;if(t.flags&128)return yi(t,c),null;var f=(c&2)!==0;if(f?(c=c&1|2,t.flags|=128):c&=1,yi(t,c),l==="backwards"&&e!==null?(fc(e),Pe(e,t,n,a),fc(e)):Pe(e,t,n,a),n=he?si:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dh(e,a,t);else if(e.tag===19)Dh(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":a=kh(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null,fc(t)),Qr(t,!0,l,null,r,n);break;case"unstable_legacy-backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Dr(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Qr(t,!0,a,null,r,n);break;case"together":Qr(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=kh(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Qr(t,!1,l,a,r,n)}return t.child}function Mh(e,t,a){var n=t.pendingProps;return Wa(t,t.type,n.value),Pe(e,t,n.children,a),t.child}function Ba(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),cn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(kn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Oa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Oa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function mc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Cr(e)))}function vy(e,t,a){switch(t.tag){case 3:Wi(t,t.stateNode.containerInfo),Wa(t,Ke,e.memoizedState.cache),On();break;case 27:case 5:Vo(t);break;case 4:Wi(t,t.stateNode.containerInfo);break;case 10:Wa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Us(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return nn(t),t.flags|=128,null;n=kn(e,t,a,!1);var l=t.child.childLanes;return n||(a&l)!==0?Oh(e,t,a):(nn(t),e=Ba(e,t,a),e!==null?e.sibling:null)}nn(t);break;case 19:if(t.flags&128)return hc(e,t,a);if(l=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(kn(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return hc(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),yi(t,ut.current),n)break;return null;case 22:return t.lanes=0,Sh(e,t,a,t.pendingProps);case 24:Wa(t,Ke,e.memoizedState.cache)}return Ba(e,t,a)}function _h(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ze=!0;else{if(!mc(e,a)&&(t.flags&128)===0)return Ze=!1,vy(e,t,a);Ze=(e.flags&131072)!==0}else Ze=!1,he&&(t.flags&1048576)!==0&&ff(t,si,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Bn(t.elementType),t.type=e,typeof e=="function")ws(e)?(n=Vn(e,n),t.tag=1,t=Ah(null,t,e,n,a)):(t.tag=0,t=oc(null,t,e,n,a));else{if(e!=null){var l=e.$$typeof;if(l===X){t.tag=11,t=Nh(null,t,e,n,a);break e}else if(l===L){t.tag=14,t=jh(null,t,e,n,a);break e}else if(l===ze){t.tag=10,t.type=e,t=Mh(null,t,a);break e}}throw t=je(e)||e,Error(u(306,t,""))}}return t;case 0:return oc(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=Vn(n,t.pendingProps),Ah(e,t,n,l,a);case 3:e:{if(Wi(t,t.stateNode.containerInfo),e===null)throw Error(u(387));n=t.pendingProps;var r=t.memoizedState;l=r.element,Ms(e,t),gi(t,n,null,a);var c=t.memoizedState;if(n=c.cache,Wa(t,Ke,n),n!==r.cache&&Ts(t,[Ke],a,!0),pi(),n=c.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=zh(e,t,n,a);break e}else if(n!==l){l=It(Error(u(424)),t),ci(l),t=zh(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Be=Kt(e.firstChild),nt=t,he=!0,Za=null,Xt=!0,a=Sf(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(On(),n===l){t=Ba(e,t,a);break e}Pe(e,t,n,a)}t=t.child}return t;case 26:return vl(e,t),e===null?(a=rp(t.type,null,t.pendingProps,null))?t.memoizedState=a:he||(t.stateNode=Um(t.type,t.pendingProps,Ya.current,t)):t.memoizedState=rp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Vo(t),e===null&&he&&(n=t.stateNode=ap(t.type,t.pendingProps,Ya.current),nt=t,Xt=!0,l=Be,hn(t.type)?(uu=l,Be=Kt(n.firstChild)):Be=l),Pe(e,t,t.pendingProps.children,a),vl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&he&&((l=n=Be)&&(n=hx(n,t.type,t.pendingProps,Xt),n!==null?(t.stateNode=n,nt=t,Be=Kt(n.firstChild),Xt=!1,l=!0):l=!1),l||$a(t)),Vo(t),l=t.type,r=t.pendingProps,c=e!==null?e.memoizedProps:null,n=r.children,tu(l,r)?n=null:c!==null&&tu(l,c)&&(t.flags|=32),t.memoizedState!==null&&(l=Is(e,t,sy,null,null,a),Bl._currentValue=l),vl(e,t),Pe(e,t,n,a),t.child;case 6:return e===null&&he&&((e=a=Be)&&(a=mx(a,t.pendingProps,Xt),a!==null?(t.stateNode=a,nt=t,Be=null,e=!0):e=!1),e||$a(t)),null;case 13:return Oh(e,t,a);case 4:return Wi(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Un(t,null,n,a):Pe(e,t,n,a),t.child;case 11:return Nh(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,vl(e,t),Pe(e,t,n,a),t.child;case 8:return Pe(e,t,t.pendingProps.children,a),t.child;case 12:return Pe(e,t,t.pendingProps.children,a),t.child;case 10:return Mh(e,t,a);case 9:return l=t.type._context,n=t.pendingProps.children,Mn(t),l=st(l),n=n(l),t.flags|=1,Pe(e,t,n,a),t.child;case 14:return jh(e,t,t.type,t.pendingProps,a);case 15:return Ch(e,t,t.type,t.pendingProps,a);case 19:return hc(e,t,a);case 31:return yy(e,t,a);case 22:return Sh(e,t,a,t.pendingProps);case 24:return Mn(t),n=st(Ke),e===null?(l=Os(),l===null&&(l=_e,r=As(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=a),l=r),t.memoizedState={parent:n,cache:l},ks(t),Wa(t,Ke,l)):((e.lanes&a)!==0&&(Ms(e,t),gi(t,null,null,a),pi()),l=e.memoizedState,r=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Wa(t,Ke,n)):(n=r.cache,Wa(t,Ke,n),n!==l.cache&&Ts(t,[Ke],a,!0))),Pe(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:he&&wr(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:vl(e,t),Pe(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function La(e){e.flags|=4}function pc(e,t,a,n,l){var r;if((r=(e.mode&32)!==0)&&(r=a===null?up(t,n):up(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),r){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(gm())e.flags|=8192;else throw Ln=Tr,Ds}else e.flags&=-16777217}function Hh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!dp(t))if(gm())e.flags|=8192;else throw Ln=Tr,Ds}function Kr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?cd():536870912,e.lanes|=t,Cl|=t)}function Ni(e,t){if(!he)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Le(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&1206910976,n|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function by(e,t,a){var n=t.pendingProps;switch(Cs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Le(t),null;case 1:return Le(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ma(Ke),$n(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(fl(t)?La(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Rs())),Le(t),null;case 26:var l=t.type,r=t.memoizedState;return e===null?(La(t),r!==null?(Le(t),Hh(t,r)):(Le(t),pc(t,l,null,n,a))):r?r!==e.memoizedState?(La(t),Le(t),Hh(t,r)):(Le(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&La(t),Le(t),pc(t,l,e,n,a)),null;case 27:if(Ji(t),a=Ya.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Le(t),t.subtreeFlags&=-33554433,null}e=ca.current,fl(t)?mf(t):(e=ap(l,n,a),t.stateNode=e,La(t))}return Le(t),t.subtreeFlags&=-33554433,null;case 5:if(Ji(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Le(t),t.subtreeFlags&=-33554433,null}if(r=ca.current,fl(t))mf(t);else{var c=ki(Ya.current);switch(r){case 1:r=c.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=c.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=c.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=c.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=c.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof n.is=="string"?c.createElement("select",{is:n.is}):c.createElement("select"),n.multiple?r.multiple=!0:n.size&&(r.size=n.size);break;default:r=typeof n.is=="string"?c.createElement(l,{is:n.is}):c.createElement(l)}}r[ot]=t,r[wt]=n;e:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)r.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=r;e:switch(ft(r,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&La(t)}}return Le(t),t.subtreeFlags&=-33554433,pc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(u(166));if(e=Ya.current,fl(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=nt,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[ot]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||_m(e.nodeValue,a)),e||$a(t,!0)}else e=ki(e).createTextNode(n),e[ot]=t,t.stateNode=e}return Le(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=fl(t),a!==null){if(e===null){if(!n)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[ot]=t}else On(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),e=!1}else a=Rs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(kt(t),t):(kt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Le(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=fl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[ot]=t}else On(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),l=!1}else l=Rs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(kt(t),t):(kt(t),null)}return kt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Kr(t,t.updateQueue),Le(t),null);case 4:return $n(),e===null&&$c(t.stateNode.containerInfo),t.flags|=67108864,Le(t),null;case 10:return Ma(t.type),Le(t),null;case 19:if(qs(t),n=t.memoizedState,n===null)return Le(t),null;if(l=(t.flags&128)!==0,r=n.rendering,r===null)if(l)Ni(n,!1);else{if(Ge!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Dr(e),r!==null){for(t.flags|=128,Ni(n,!1),e=r.updateQueue,t.updateQueue=e,Kr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)cf(a,e),a=a.sibling;return yi(t,ut.current&1|2),he&&Da(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Tt()>io&&(t.flags|=128,l=!0,Ni(n,!1),t.lanes=4194304)}else{if(!l)if(e=Dr(r),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Kr(t,e),Ni(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!r.alternate&&!he)return Le(t),null}else 2*Tt()-n.renderingStartTime>io&&a!==536870912&&(t.flags|=128,l=!0,Ni(n,!1),t.lanes=4194304);n.isBackwards?(r.sibling=t.child,t.child=r):(e=n.last,e!==null?e.sibling=r:t.child=r,n.last=r)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Tt(),e.sibling=null,r=ut.current,r=l?r&1|2:r&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||he?yi(t,r):(a=r,He(ct,t),He(ut,a),pt===null&&(pt=t)),he&&Da(t,n.treeForkCount),e}return Le(t),null;case 22:case 23:return kt(t),Ls(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Le(t),t.subtreeFlags&6&&(t.flags|=8192)):Le(t),a=t.updateQueue,a!==null&&Kr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&rt(Hn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ma(Ke),Le(t),null;case 25:return null;case 30:return t.flags|=33554432,Le(t),null}throw Error(u(156,t.tag))}function wy(e,t){switch(Cs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ma(Ke),$n(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ji(t),null;case 31:if(t.memoizedState!==null){if(kt(t),t.alternate===null)throw Error(u(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return qs(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return $n(),null;case 10:return Ma(t.type),null;case 22:case 23:return kt(t),Ls(),e!==null&&rt(Hn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ma(Ke),null;case 25:return null;default:return null}}function Bh(e,t){switch(Cs(t),t.tag){case 3:Ma(Ke),$n();break;case 26:case 27:case 5:Ji(t);break;case 4:$n();break;case 31:t.memoizedState!==null&&kt(t);break;case 13:kt(t);break;case 19:qs(t);break;case 10:Ma(t.type);break;case 22:case 23:kt(t),Ls(),e!==null&&rt(Hn);break;case 24:Ma(Ke)}}function ji(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var r=a.create,c=a.inst;n=r(),c.destroy=n}a=a.next}while(a!==l)}}catch(f){De(t,t.return,f)}}function rn(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var r=l.next;n=r;do{if((n.tag&e)===e){var c=n.inst,f=c.destroy;if(f!==void 0){c.destroy=void 0,l=t;var y=a,S=f;try{S()}catch(O){De(l,y,O)}}}n=n.next}while(n!==r)}}catch(O){De(t,t.return,O)}}function Lh(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Ef(t,a)}catch(n){De(e,e.return,n)}}}function Uh(e,t,a){a.props=Vn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){De(e,t,n)}}function ha(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var l=e.stateNode,r=Aa(e.memoizedProps,l);(l.ref===null||l.ref.name!==r)&&(l.ref=Qm(r)),n=l.ref;break;case 7:if(e.stateNode===null){var c=new Lt(e);p(e.child,!1,dx,c,void 0,void 0),e.stateNode=c}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(f){De(e,t,f)}}function dt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){De(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){De(e,t,l)}else a.current=null}function Fr(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Jm(e.stateNode,t[a])}function qh(e){for(var t=e.return;t!==null&&(yc(t)&&Jm(e.stateNode,t.stateNode),!gc(t));)t=t.return}function Ci(e){for(var t=e.return;t!==null&&(yc(t)&&fx(e.stateNode,t.stateNode),!gc(t));)t=t.return}function gc(e){return e.tag===5||e.tag===3||e.tag===27}function yc(e){return e&&e.tag===7&&e.stateNode!==null}function xc(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){De(e,e.return,l)}}function vc(e,t,a){try{var n=e.stateNode;Ky(n,e.type,a,t),n[wt]=t}catch(l){De(e,e.return,l)}}function Vh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hn(e.type)||e.tag===4}function bc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Vh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wc(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ua)),Fr(e,n),Ce=!0;else if(l!==4&&(l===27&&(Fr(e,n),n=null,hn(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(wc(e,t,a,n),e=e.sibling;e!==null;)wc(e,t,a,n),e=e.sibling}function Zr(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?a.insertBefore(l,t):a.appendChild(l),Fr(e,n),Ce=!0;else if(l!==4&&(l===27&&(Fr(e,n),n=null,hn(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Zr(e,t,a,n),e=e.sibling;e!==null;)Zr(e,t,a,n),e=e.sibling}function Ih(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);ft(t,n,a),t[ot]=e,t[wt]=a}catch(r){De(e,e.return,r)}}var $r=!1,Mt=null;function Yh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&($r=!0)}var ma=null;function Gh(){var e=ma;return ma=null,e}var jt=0;function bl(e,t,a,n,l){return jt=0,Xh(e.child,t,a,n,l)}function Xh(e,t,a,n,l){for(var r=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(n!==null){var f=lu(c);n.push(f),f.view&&(r=!0)}else r||lu(c).view&&(r=!0);$r=!0,Gm(c,jt===0?t:t+"_"+jt,a),jt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Xh(e.child,t,a,n,l)&&(r=!0));e=e.sibling}return r}function pa(e,t){for(;e!==null;)e.tag===5?Xm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||pa(e.child,t)),e=e.sibling}function Wr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Wr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=za(t.default,t.share),t!=="none"&&(bl(e,a,t,null,!1)||pa(e.child,!1))}e=e.sibling}}function Nc(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,l=Aa(n,a),r=za(n.default,a.paired?n.share:n.enter);r!=="none"?bl(e,l,r,null,!1)?(Wr(e),a.paired||t||Tl(e,n.onEnter)):pa(e.child,!1):Wr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Nc(e,t),e=e.sibling;else Wr(e)}function jc(e){if(Mt!==null&&Mt.size!==0){var t=Mt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var l=t.get(n);if(l!==void 0){var r=za(a.default,a.share);if(r!=="none"&&(bl(e,n,r,null,!1)?(r=e.stateNode,l.paired=r,r.paired=l,Tl(e,a.onShare)):pa(e.child,!1)),t.delete(n),t.size===0)break}}}jc(e)}e=e.sibling}}}function Cc(e){if(e.tag===30){var t=e.memoizedProps,a=Aa(t,e.stateNode),n=Mt!==null?Mt.get(a):void 0,l=za(t.default,n!==void 0?t.share:t.exit);l!=="none"&&(bl(e,a,l,null,!1)?n!==void 0?(l=e.stateNode,n.paired=l,l.paired=n,Mt.delete(a),Tl(e,t.onShare)):Tl(e,t.onExit):pa(e.child,!1)),Mt!==null&&jc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Cc(e),e=e.sibling;else Mt!==null&&jc(e)}function Qh(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Aa(t,e.stateNode);t=za(t.default,t.update),e.flags&=-5,t!=="none"&&bl(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Qh(e);e=e.sibling}}function Sc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,pa(e.child,!1))}Sc(e)}e=e.sibling}}function Jr(e){if(e.tag===30)e.stateNode.paired=null,pa(e.child,!1),Sc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Jr(e),e=e.sibling;else Sc(e)}function Kh(e){for(e=e.child;e!==null;)e.tag===30?pa(e.child,!1):(e.subtreeFlags&33554432)!==0&&Kh(e),e=e.sibling}function Rc(e,t,a,n,l,r,c){for(var f=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(r!==null&&jt<r.length){var S=r[jt],O=lu(y);(S.view||O.view)&&(f=!0);var M;if(M=(e.flags&4)===0)if(O.clip)M=!0;else{M=S.rect;var N=O.rect;M=M.y!==N.y||M.x!==N.x||M.height!==N.height||M.width!==N.width}M&&(e.flags|=4),O.abs?O=!S.abs:(S=S.rect,O=O.rect,O=S.height!==O.height||S.width!==O.width),O&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Gm(y,jt===0?a:a+"_"+jt,l),f&&(e.flags&4)!==0||(ma===null&&(ma=[]),ma.push(y,jt===0?n:n+"_"+jt,t.memoizedProps)),jt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c?e.flags|=t.flags&32:Rc(e,t.child,a,n,l,r,c)&&(f=!0));t=t.sibling}return f}function Fh(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,l=Aa(a,n),r=za(a.default,a.update),c;c=e.memoizedState,e.memoizedState=null,n=e;var f=e.child;jt=0,l=Rc(n,f,l,l,r,c,!1),(e.flags&4)!==0&&l&&Tl(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Fh(e);e=e.sibling}}var lt=!1,Ae=!1,ga=!1,Ec=!1,Zh=typeof WeakSet=="function"?WeakSet:Set,it=null,ya=!1,Si=!1,Pr=!1,Tc=!1;function Ny(e,t,a){if(e=e.containerInfo,Pc=Ll,e=Jd(e),ms(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var r=l.anchorOffset,c=l.focusNode;l=l.focusOffset;try{n.nodeType,c.nodeType}catch{n=null;break e}var f=0,y=-1,S=-1,O=0,M=0,N=e,A=null;t:for(;;){for(var K;N!==n||r!==0&&N.nodeType!==3||(y=f+r),N!==c||l!==0&&N.nodeType!==3||(S=f+l),N.nodeType===3&&(f+=N.nodeValue.length),(K=N.firstChild)!==null;)A=N,N=K;for(;;){if(N===e)break t;if(A===n&&++O===r&&(y=f),A===c&&++M===l&&(S=f),(K=N.nextSibling)!==null)break;N=A,A=N.parentNode}N=K}n=y===-1||S===-1?null:{start:y,end:S}}else n=null}n=n||{start:0,end:0}}else n=null;for(eu={focusedElem:e,selectionRange:n},Ll=!1,a=(a&335544064)===a,it=t,t=a?9270:1024;it!==null;){if(e=it,a&&(n=e.deletions,n!==null))for(r=0;r<n.length;r++)a&&Cc(n[r]);if(e.alternate===null&&(e.flags&2)!==0)a&&Yh(e),eo(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Cc(n),eo(a);continue}else if(n!==null&&n.memoizedState!==null){a&&Yh(e),eo(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,it=n):(a&&Qh(e),eo(a))}}Mt=null}function eo(e){for(;it!==null;){var t=it,a=e,n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){a=void 0,l=n.memoizedProps,n=n.memoizedState;var r=t.stateNode;try{var c=Vn(t.type,l);a=r.getSnapshotBeforeUpdate(c,n),r.__reactInternalSnapshotBeforeUpdate=a}catch(f){De(t,t.return,f)}}break;case 3:if((l&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)ou(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":ou(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Aa(n.memoizedProps,n.stateNode),l=t.memoizedProps,l=za(l.default,l.update),l!=="none"&&bl(n,a,l,n.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(u(163))}if(n=t.sibling,n!==null){n.return=t.return,it=n;break}it=t.return}}function $h(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:xa(e,a),n&4&&ji(5,a);break;case 1:if(xa(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(c){De(a,a.return,c)}else{var l=Vn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(c){De(a,a.return,c)}}n&64&&Lh(a),n&512&&ha(a,a.return);break;case 3:if(xa(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Ef(e,t)}catch(c){De(a,a.return,c)}}break;case 27:t===null&&n&4&&Ih(a);case 26:case 5:xa(e,a),t===null&&n&4&&xc(a),n&512&&ha(a,a.return);break;case 12:xa(e,a);break;case 31:xa(e,a),n&4&&em(e,a);break;case 13:xa(e,a),n&4&&tm(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=My.bind(null,a),px(e,a))));break;case 22:if(n=a.memoizedState!==null||lt,!n){var r=t!==null&&t.memoizedState!==null||Ae;t=lt,l=Ae,lt=n,(Ae=r)&&!l?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),aa(e,a,n)):xa(e,a),lt=t,Ae=l}break;case 30:xa(e,a),n&512&&ha(a,a.return);break;case 7:n&512&&ha(a,a.return);default:xa(e,a)}}function Ac(e,t){for(e=e.child;e!==null;)Wh(e,t),e=e.sibling}function Wh(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var l=e.stateNode,r=e.memoizedProps.style,c=r!=null&&r.hasOwnProperty("display")?r.display:null;l.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(y){De(e,e.return,y)}zc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ce=!0}catch(y){De(e,e.return,y)}break;case 18:try{var f=e.stateNode;t?Ym(f,!0):Ym(e.stateNode,!1)}catch(y){De(e,e.return,y)}break;case 22:case 23:e.memoizedState===null&&Ac(e,t);break;default:Ac(e,t)}}function zc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:Wh(a,n);break e;case 22:a.memoizedState===null&&zc(a,n);break e;default:zc(a,n)}}e=e.sibling}}function Jh(e){var t=e.alternate;t!==null&&(e.alternate=null,Jh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ir(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,Ct=!1;function ea(e,t,a){for(a=a.child;a!==null;)Ph(e,t,a),a=a.sibling}function Ph(e,t,a){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(Fl,a)}catch{}switch(a.tag){case 26:Ae||dt(a,t),ea(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ae&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ae||dt(a,t),Ci(a);var n=qe,l=Ct;hn(a.type)&&(qe=a.stateNode,Ct=!1),ea(e,t,a),np(a.stateNode,a.type,a.memoizedProps),qe=n,Ct=l;break;case 5:Ae||dt(a,t),Ci(a);case 6:if(a.tag===6&&Ci(a),n=qe,l=Ct,qe=null,ea(e,t,a),qe=n,Ct=l,qe!==null)if(Ct)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(a.stateNode),Ce=!0}catch(r){De(a,t,r)}else try{qe.removeChild(a.stateNode),Ce=!0}catch(r){De(a,t,r)}break;case 18:qe!==null&&(Ct?(e=qe,Im(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ul(e)):Im(qe,a.stateNode));break;case 4:n=qe,l=Ct,qe=a.stateNode.containerInfo,Ct=!0,ea(e,t,a),qe=n,Ct=l;break;case 0:case 11:case 14:case 15:rn(2,a,t),Ae||rn(4,a,t),ea(e,t,a);break;case 1:Ae||(dt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Uh(a,t,n)),ea(e,t,a);break;case 21:ea(e,t,a);break;case 22:Ae=(n=Ae)||a.memoizedState!==null,ea(e,t,a),Ae=n;break;case 30:dt(a,t),ea(e,t,a);break;case 7:Ae||dt(a,t),ea(e,t,a);break;default:ea(e,t,a)}}function em(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ul(e)}catch(a){De(t,t.return,a)}}}function tm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ul(e)}catch(a){De(t,t.return,a)}}function jy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Zh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Zh),t;default:throw Error(u(435,e.tag))}}function to(e,t){var a=jy(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=_y.bind(null,e,n);n.then(l,l)}})}function vt(e,t,a){var n=t.deletions;if(n!==null)for(var l=0;l<n.length;l++){var r=n[l],c=e,f=t,y=f;e:for(;y!==null;){switch(y.tag){case 27:if(hn(y.type)){qe=y.stateNode,Ct=!1;break e}break;case 5:qe=y.stateNode,Ct=!1;break e;case 3:case 4:qe=y.stateNode.containerInfo,Ct=!0;break e}y=y.return}if(qe===null)throw Error(u(160));Ph(c,f,r),qe=null,Ct=!1,c=r.alternate,c!==null&&(c.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)am(t,e,a),t=t.sibling}var ta=null;function am(e,t,a){var n=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var r=0;r<n.length;r++){var c=n[r];c.ref.impl=c.nextImpl}vt(t,e,a),bt(e),l&4&&(rn(3,e,e.return),ji(3,e),rn(5,e,e.return));break;case 1:vt(t,e,a),bt(e),l&512&&(Ae||n===null||dt(n,n.return)),l&64&&lt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(r=ta,vt(t,e,a),bt(e),l&512&&(Ae||n===null||dt(n,n.return)),l&4)if(l=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(lt)e.stateNode=Um(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,l=r.ownerDocument||r;t:switch(t){case"title":n=l.getElementsByTagName("title")[0],(!n||n[Wl]||n[ot]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(t),l.head.insertBefore(n,l.querySelector("head > title"))),ft(n,t,a),n[ot]=e,at(n),t=n;break e;case"link":if(r=cp("link","href",l).get(t+(a.href||""))){for(c=0;c<r.length;c++)if(n=r[c],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(c,1);break t}}n=l.createElement(t),ft(n,t,a),l.head.appendChild(n);break;case"meta":if(r=cp("meta","content",l).get(t+(a.content||""))){for(c=0;c<r.length;c++)if(n=r[c],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(c,1);break t}}n=l.createElement(t),ft(n,t,a),l.head.appendChild(n);break;default:throw Error(u(468,t))}n[ot]=e,at(n),t=n}e.stateNode=t}else lt||mu(r,e.type,e.stateNode);else e.stateNode=sp(r,a,e.memoizedProps);else l!==a?(l===null?(t=n.stateNode,t===null||Ae||t.parentNode.removeChild(t)):l.count--,a===null?lt||mu(r,e.type,e.stateNode):sp(r,a,e.memoizedProps)):a===null&&e.stateNode!==null&&vc(e,e.memoizedProps,n.memoizedProps);break;case 27:vt(t,e,a),bt(e),l&512&&(Ae||n===null||dt(n,n.return)),n!==null&&l&4&&vc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(r=ga,ga=!1,vt(t,e,a),ga=r,bt(e),l&512&&(Ae||n===null||dt(n,n.return)),e.flags&32){t=e.stateNode;try{al(t,""),Ce=!0}catch(O){De(e,e.return,O)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,vc(e,t,n!==null?n.memoizedProps:t)),l&1024&&(Ec=!0);break;case 6:if(vt(t,e,a),bt(e),l&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,Ce=!0}catch(O){De(e,e.return,O)}}break;case 3:if(Ce=!1,yo=null,r=ta,ta=Mi(t.containerInfo),vt(t,e,a),ta=r,bt(e),l&4&&n!==null&&n.memoizedState.isDehydrated)try{Ul(t.containerInfo)}catch(O){De(e,e.return,O)}Ec&&(Ec=!1,nm(e)),Ce=!1;break;case 4:l=ga,ga=lt,n=Nd(),r=ta,ta=Mi(e.stateNode.containerInfo),vt(t,e,a),bt(e),ta=r,Ce&&Si&&(Pr=!0),Ce=n,ga=l;break;case 12:vt(t,e,a),bt(e);break;case 31:vt(t,e,a),bt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,to(e,t)));break;case 13:vt(t,e,a),bt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(lo=Tt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,to(e,t)));break;case 22:r=e.memoizedState!==null,c=n!==null&&n.memoizedState!==null;var f=lt,y=Ae,S=ga;lt=f||r,ga=S||r,Ae=y||c,vt(t,e,a),Ae=y,ga=S,lt=f,bt(e),l&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||n===null||c||lt||Ae||(t=c||Ae,a=lt,n=Ae,lt=r||lt,Ae=t,on(e,2),lt=a,Ae=n),!r&&ga||Ac(e,r)),l&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,to(e,a))));break;case 19:vt(t,e,a),bt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,to(e,t)));break;case 30:l&512&&(Ae||n===null||dt(n,n.return)),l=Nd(),r=Si,c=(a&335544064)===a,f=e.memoizedProps,Si=c&&za(f.default,f.update)!=="none",vt(t,e,a),bt(e),c&&n!==null&&Ce&&(e.flags|=4),Si=r,Ce=l;break;case 21:break;case 7:l&512&&(Ae||n===null||dt(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:vt(t,e,a),bt(e)}}function bt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Vh(n)){a=n;break}n=n.return}n=null;for(var l=e.return;l!==null;){if(yc(l)){var r=l.stateNode;n===null?n=[r]:n.push(r)}if(gc(l))break;l=l.return}var c=n;if(a==null)throw Error(u(160));switch(a.tag){case 27:var f=a.stateNode,y=bc(e);Zr(e,y,f,c);break;case 5:var S=a.stateNode;a.flags&32&&(al(S,""),a.flags&=-33);var O=bc(e);Zr(e,O,S,c);break;case 3:case 4:var M=a.stateNode.containerInfo,N=bc(e);wc(e,N,M,c);break;default:throw Error(u(161))}}catch(A){De(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function nm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;nm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ll=!0,t.reset(),Ll=!1),e=e.sibling}}function wl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)lm(t,e),t=t.sibling;else Fh(t)}function lm(e,t){var a=e.alternate;if(a===null)Nc(e,!1);else switch(e.tag){case 3:if(Tc=ya=!1,Gh(),wl(t,e),!ya&&!Pr){if(e=ma,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var l=e[n+1];Xm(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Tc=!0}ma=null;break;case 5:wl(t,e);break;case 4:n=ya,ya=!1,wl(t,e),ya&&(Pr=!0),ya=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Nc(e,!1):wl(t,e));break;case 30:n=ya,l=Gh(),ya=!1,wl(t,e),ya&&(e.flags|=4);var r=e.memoizedProps,c=e.stateNode;t=Aa(r,c),c=Aa(a.memoizedProps,c);var f=za(r.default,r.update);f==="none"?t=!1:(r=a.memoizedState,a.memoizedState=null,a=e.child,jt=0,t=Rc(e,a,t,c,f,r,!0),jt!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Tl(e,e.memoizedProps.onUpdate),ma=l):l!==null&&(l.push.apply(l,ma),ma=l),ya=(e.flags&32)!==0?!0:n;break;default:wl(t,e)}}function xa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)$h(e,t.alternate,t),t=t.sibling}function on(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:rn(4,a,a.return),on(a,n);break;case 1:dt(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&Uh(a,a.return,l),on(a,n);break;case 27:(n&2)!==0&&np(a.stateNode,a.type,a.memoizedProps);case 5:dt(a,a.return),a.tag!==5&&a.tag!==27||Ci(a),on(a,n);break;case 6:Ci(a);break;case 26:dt(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ae||l.parentNode.removeChild(l),on(a,n);break;case 22:a.memoizedState===null&&on(a,n);break;case 30:dt(a,a.return),on(a,n);break;case 7:dt(a,a.return);default:on(a,n)}e=e.sibling}}function aa(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,l=e,r=t,c=r.flags,f=(a&1)!==0;switch(r.tag){case 0:case 11:case 15:aa(l,r,a),ji(4,r);break;case 1:if(aa(l,r,a),n=r,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(O){De(n,n.return,O)}if(n=r,l=n.updateQueue,l!==null){var y=n.stateNode;try{var S=l.shared.hiddenCallbacks;if(S!==null)for(l.shared.hiddenCallbacks=null,l=0;l<S.length;l++)Rf(S[l],y)}catch(O){De(n,n.return,O)}}f&&c&64&&Lh(r),ha(r,r.return);break;case 27:(a&2)!==0&&Ih(r);case 5:r.tag!==5&&r.tag!==27||qh(r),aa(l,r,a),f&&n===null&&c&4&&xc(r),ha(r,r.return);break;case 6:qh(r);break;case 26:y=r.stateNode,r.memoizedState!==null||y===null||lt||mu(Mi(y.ownerDocument),r.type,y),aa(l,r,a),f&&n===null&&c&4&&xc(r),ha(r,r.return);break;case 12:aa(l,r,a);break;case 31:aa(l,r,a),f&&c&4&&em(l,r);break;case 13:aa(l,r,a),f&&c&4&&tm(l,r);break;case 22:r.memoizedState===null&&aa(l,r,a),ha(r,r.return);break;case 30:aa(l,r,a),ha(r,r.return);break;case 7:ha(r,r.return);default:aa(l,r,a)}t=t.sibling}}function Oc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ui(a))}function Dc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ui(e))}function Qt(e,t,a,n){var l=(a&335544064)===a;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)im(e,t,a,n),t=t.sibling;else l&&Kh(t)}function im(e,t,a,n){var l=(a&335544064)===a;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Jr(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Qt(e,t,a,n),r&2048&&ji(9,t);break;case 1:Qt(e,t,a,n);break;case 3:Qt(e,t,a,n),l&&Tc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&ui(r)));break;case 12:if(r&2048){Qt(e,t,a,n),r=t.stateNode;try{var c=t.memoizedProps,f=c.id,y=c.onPostCommit;typeof y=="function"&&y(f,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(S){De(t,t.return,S)}}else Qt(e,t,a,n);break;case 31:Qt(e,t,a,n);break;case 13:Qt(e,t,a,n);break;case 23:break;case 22:c=t.stateNode,f=t.alternate,t.memoizedState!==null?(l&&f!==null&&f.memoizedState===null&&Jr(f),c._visibility&2?Qt(e,t,a,n):Ri(e,t)):(l&&f!==null&&f.memoizedState!==null&&Jr(t),c._visibility&2?Qt(e,t,a,n):(c._visibility|=2,Nl(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Oc(f,t);break;case 24:Qt(e,t,a,n),r&2048&&Dc(t.alternate,t);break;case 30:l&&(r=t.alternate,r!==null&&(pa(r.child,!0),pa(t.child,!0))),Qt(e,t,a,n);break;default:Qt(e,t,a,n)}}function Nl(e,t,a,n,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,c=t,f=a,y=n,S=c.flags;switch(c.tag){case 0:case 11:case 15:Nl(r,c,f,y,l),ji(8,c);break;case 23:break;case 22:var O=c.stateNode;c.memoizedState!==null?O._visibility&2?Nl(r,c,f,y,l):Ri(r,c):(O._visibility|=2,Nl(r,c,f,y,l)),l&&S&2048&&Oc(c.alternate,c);break;case 24:Nl(r,c,f,y,l),l&&S&2048&&Dc(c.alternate,c);break;default:Nl(r,c,f,y,l)}t=t.sibling}}function Ri(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Ri(a,n),l&2048&&Oc(n.alternate,n);break;case 24:Ri(a,n),l&2048&&Dc(n.alternate,n);break;default:Ri(a,n)}t=t.sibling}}var In=8192;function Yn(e,t,a){if(e.subtreeFlags&In)for(e=e.child;e!==null;)rm(e,t,a),e=e.sibling}function rm(e,t,a){switch(e.tag){case 26:Yn(e,t,a),e.flags&In&&(e.memoizedState!==null?Ax(a,ta,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&hp(a,e)));break;case 5:Yn(e,t,a),e.flags&In&&(e=e.stateNode,(t&335544128)===t&&hp(a,e));break;case 3:case 4:var n=ta;ta=Mi(e.stateNode.containerInfo),Yn(e,t,a),ta=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=In,In=16777216,Yn(e,t,a),In=n):Yn(e,t,a));break;case 30:if((e.flags&In)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var l=e.stateNode;l.paired=null,Mt===null&&(Mt=new Map),Mt.set(n,l)}Yn(e,t,a);break;default:Yn(e,t,a)}}function om(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ei(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];it=n,cm(n,e)}om(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)sm(e),e=e.sibling}function sm(e){switch(e.tag){case 0:case 11:case 15:Ei(e),e.flags&2048&&rn(9,e,e.return);break;case 3:Ei(e);break;case 12:Ei(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ao(e)):Ei(e);break;default:Ei(e)}}function ao(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];it=n,cm(n,e)}om(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:rn(8,t,t.return),ao(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ao(t));break;default:ao(t)}e=e.sibling}}function cm(e,t){for(;it!==null;){var a=it;switch(a.tag){case 0:case 11:case 15:rn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ui(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,it=n;else e:for(a=e;it!==null;){n=it;var l=n.sibling,r=n.return;if(Jh(n),n===a){it=null;break e}if(l!==null){l.return=r,it=l;break e}it=r}}}var Cy={getCacheForType:function(e){var t=st(Ke),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return st(Ke).controller.signal}},Sy=typeof WeakMap=="function"?WeakMap:Map,Te=0,_e=null,me=null,ge=0,Oe=0,_t=null,sn=!1,jl=!1,kc=!1,Ua=0,Ge=0,cn=0,Gn=0,no=0,Ht=0,Cl=0,Ti=null,St=null,Mc=!1,lo=0,um=0,io=1/0,ro=null,un=null,Ve=0,na=null,Xn=null,va=0,_c=0,Hc=null,dm=null,Sl=null,Rl=null,El=null,Ai=0,oo=null;function Bt(){return(Te&2)!==0&&ge!==0?ge&-ge:ee.T!==null?Qc():hd()}function fm(){if(Ht===0)if((ge&536870912)===0||he){var e=tr;tr<<=1,(tr&3932160)===0&&(tr=262144),Ht=e}else Ht=536870912;return e=ct.current,e!==null&&(e.flags|=32),Ht}function Tl(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=Qm(Aa(e.memoizedProps,a))),Rl===null&&(Rl=[]),Rl.push(t.bind(null,n))}}function Rt(e,t,a){(e===_e&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)&&(Al(e,0),dn(e,ge,Ht,!1)),$l(e,a),((Te&2)===0||e!==_e)&&(e===_e&&((Te&2)===0&&(Gn|=a),Ge===4&&dn(e,ge,Ht,!1)),ba(e))}function hm(e,t,a){if((Te&6)!==0)throw Error(u(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Zl(e,t),l=n?Ty(e,t):Lc(e,t,!0),r=n;do{if(l===0){jl&&!n&&dn(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!Ry(a)){l=Lc(e,t,!1),r=!1;continue}if(l===2){if(r=t,e.errorRecoveryDisabledLanes&r)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;e:{var f=e;l=Ti;var y=f.current.memoizedState.isDehydrated;if(y&&(Al(f,c).flags|=256),c=Lc(f,c,!1),c!==2&&c!==6){if(kc&&!y){f.errorRecoveryDisabledLanes|=r,Gn|=r,l=4;break e}r=St,St=l,r!==null&&(St===null?St=r:St.push.apply(St,r))}l=c}if(r=!1,l!==2)continue}}if(l===1){Al(e,0),dn(e,t,0,!0);break}e:{switch(n=e,r=l,r){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:dn(n,t,Ht,!sn);break e;case 2:St=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(l=lo+300-Tt(),10<l)){if(dn(n,t,Ht,!sn),nr(n,0,!0)!==0)break e;va=t,n.timeoutHandle=nu(mm.bind(null,n,a,St,ro,Mc,t,Ht,Gn,Cl,sn,r,"Throttled",-0,0),l);break e}mm(n,a,St,ro,Mc,t,Ht,Gn,Cl,sn,r,null,-0,0)}}break}while(!0);ba(e)}function mm(e,t,a,n,l,r,c,f,y,S,O,M,N,A){e.timeoutHandle=-1;var K=t.subtreeFlags,W=(r&335544064)===r;if(M=null,(W||K&8192||(K&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ua},Mt=null,rm(t,r,M),W&&(K=M,W=e.containerInfo,W=(W.nodeType===9?W:W.ownerDocument).__reactViewTransition,W!=null&&(K.count++,K.waitingForViewTransition=!0,K=Bi.bind(K),W.finished.then(K,K))),K=(r&62914560)===r?lo-Tt():(r&4194048)===r?um-Tt():0,K=zx(M,K),K!==null)){va=r,e.cancelPendingCommit=K(Nm.bind(null,e,t,r,a,n,l,c,f,y,S,O,M,null,N,A)),dn(e,r,c,!S);return}Nm(e,t,r,a,n,l,c,f,y,S,O,M)}function Ry(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],r=l.getSnapshot;l=l.value;try{if(!Dt(r(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function dn(e,t,a,n){t=sd(e,t),t&=~no,t&=~Gn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var r=31-zt(l),c=1<<r;n[r]=-1,l&=~c}a!==0&&ud(e,a,t)}function so(){return(Te&6)===0?(zi(0),!1):!0}function Bc(){if(me!==null){if(Oe===0)var e=me.return;else e=me,ka=Dn=null,Xs(e),pl=null,hi=0,e=me;for(;e!==null;)Bh(e.alternate,e),e=e.return;me=null}}function Al(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,$y(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),va=0,Bc(),_e=e,me=a=Oa(e.current,null),ge=t,Oe=0,_t=null,sn=!1,jl=Zl(e,t),kc=!1,Cl=Ht=no=Gn=cn=Ge=0,St=Ti=null,Mc=!1,Ua=sd(e,t),gr(),a}function pm(e,t){ue=null,ee.H=Vr,t===ml||t===Er?(t=Nf(),Oe=3):t===Ds?(t=Nf(),Oe=4):Oe=t===rc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_t=t,me===null&&(Ge=1,Ir(e,It(t,e.current)))}function gm(){var e=ct.current;return e===null?!0:(ge&4194048)===ge?pt===null:(ge&62914560)===ge||(ge&536870912)!==0?e===pt:!1}function ym(){var e=ee.H;return ee.H=Vr,e===null?Vr:e}function xm(){var e=ee.A;return ee.A=Cy,e}function co(){Ge=4,sn||(ge&4194048)!==ge&&ct.current!==null||(jl=!0),(cn&134217727)===0&&(Gn&134217727)===0||_e===null||dn(_e,ge,Ht,!1)}function Lc(e,t,a){var n=Te;Te|=2;var l=ym(),r=xm();(_e!==e||ge!==t)&&(ro=null,Al(e,t)),t=!1;var c=Ge;e:do try{if(Oe!==0&&me!==null){var f=me,y=_t;switch(Oe){case 8:Bc(),c=6;break e;case 3:case 2:case 9:case 6:ct.current===null&&(t=!0);var S=Oe;if(Oe=0,_t=null,zl(e,f,y,S),a&&jl){c=0;break e}break;default:S=Oe,Oe=0,_t=null,zl(e,f,y,S)}}Ey(),c=Ge;break}catch(O){pm(e,O)}while(!0);return t&&e.shellSuspendCounter++,ka=Dn=null,Te=n,ee.H=l,ee.A=r,me===null&&(_e=null,ge=0,gr()),c}function Ey(){for(;me!==null;)vm(me)}function Ty(e,t){var a=Te;Te|=2;var n=ym(),l=xm();_e!==e||ge!==t?(ro=null,io=Tt()+500,Al(e,t)):jl=Zl(e,t);e:do try{if(Oe!==0&&me!==null){t=me;var r=_t;t:switch(Oe){case 1:Oe=0,_t=null,zl(e,t,r,1);break;case 2:case 9:if(bf(r)){Oe=0,_t=null,bm(t);break}t=function(){Oe!==2&&Oe!==9||_e!==e||(Oe=7),ba(e)},r.then(t,t);break e;case 3:Oe=7;break e;case 4:Oe=5;break e;case 7:bf(r)?(Oe=0,_t=null,bm(t)):(Oe=0,_t=null,zl(e,t,r,7));break;case 5:var c=null;switch(me.tag){case 26:c=me.memoizedState;case 5:case 27:var f=me;if(c?dp(c):f.stateNode.complete){Oe=0,_t=null;var y=f.sibling;if(y!==null)me=y;else{var S=f.return;S!==null?(me=S,uo(S)):me=null}break t}}Oe=0,_t=null,zl(e,t,r,5);break;case 6:Oe=0,_t=null,zl(e,t,r,6);break;case 8:Bc(),Ge=6;break e;default:throw Error(u(462))}}Ay();break}catch(O){pm(e,O)}while(!0);return ka=Dn=null,ee.H=n,ee.A=l,Te=a,me!==null?0:(_e=null,ge=0,gr(),Ge)}function Ay(){for(;me!==null&&!Qg();)vm(me)}function vm(e){var t=_h(e.alternate,e,Ua);e.memoizedProps=e.pendingProps,t===null?uo(e):me=t}function bm(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Th(a,t,t.pendingProps,t.type,void 0,ge);break;case 11:t=Th(a,t,t.pendingProps,t.type.render,t.ref,ge);break;case 5:Xs(t);var n=t;n===nt&&(he?(Nr(n),n.tag===5&&n.stateNode!=null&&(Be=n.stateNode)):(Nr(n),he=!0));default:Bh(a,t),t=me=cf(t,Ua),t=_h(a,t,Ua)}e.memoizedProps=e.pendingProps,t===null?uo(e):me=t}function zl(e,t,a,n){ka=Dn=null,Xs(t),pl=null,hi=0;var l=t.return;try{if(gy(e,l,t,a,ge)){Ge=1,Ir(e,It(a,e.current)),me=null;return}}catch(r){if(l!==null)throw me=l,r;Ge=1,Ir(e,It(a,e.current)),me=null;return}t.flags&32768?(he||n===1?e=!0:jl||(ge&536870912)!==0?e=!1:(sn=e=!0,(n===2||n===9||n===3||n===6)&&(n=ct.current,n!==null&&n.tag===13&&(n.flags|=16384))),wm(t,e)):uo(t)}function uo(e){var t=e;do{if((t.flags&32768)!==0){wm(t,sn);return}e=t.return;var a=by(t.alternate,t,Ua);if(a!==null){me=a;return}if(t=t.sibling,t!==null){me=t;return}me=t=e}while(t!==null);Ge===0&&(Ge=5)}function wm(e,t){do{var a=wy(e.alternate,e);if(a!==null){a.flags&=32767,me=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){me=e;return}me=e=a}while(e!==null);Ge=6,me=null}function Nm(e,t,a,n,l,r,c,f,y,S,O,M){e.cancelPendingCommit=null;do fo();while(Ve!==0);if((Te&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===_e&&(me=_e=null,ge=0),Xn=t,na=e,va=a,Hc=l,dm=n,zy(e,t,a,c,f,y,M)}}function zy(e,t,a,n,l,r,c){var f=t.lanes|t.childLanes;if(_c=f,f|=vs,a0(e,a,f,n,l,r),Rl=null,(a&335544064)===a?(El=ly(e),n=10262):(El=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,Hy(Pi,function(){return Ic(),null})):(e.callbackNode=null,e.callbackPriority=0),$r=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=ee.T,ee.T=null,l=se.p,se.p=2,r=Te,Te|=4;try{Ny(e,t,a)}finally{Te=r,se.p=l,ee.T=n}}Ve=1,$r?Sl=ax(c,e.containerInfo,El,Uc,qc,Dy,Vc,Ic,Oy):(Uc(),qc(),Vc())}function Oy(e){if(Ve!==0){var t=na.onRecoverableError;t(e,{componentStack:null})}}function Dy(){Ve===3&&(Ve=0,lm(Xn,na),Ve=4)}function Uc(){if(Ve===1){Ve=0;var e=na,t=Xn,a=va,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=ee.T,ee.T=null;var l=se.p;se.p=2;var r=Te;Te|=4;try{Si=Pr=!1,am(t,e,a),a=eu;var c=Jd(e.containerInfo),f=a.focusedElem,y=a.selectionRange;if(c!==f&&f&&f.ownerDocument&&Wd(f.ownerDocument.documentElement,f)){if(y!==null&&ms(f)){var S=y.start,O=y.end;if(O===void 0&&(O=S),"selectionStart"in f)f.selectionStart=S,f.selectionEnd=Math.min(O,f.value.length);else{var M=f.ownerDocument||document,N=M&&M.defaultView||window;if(N.getSelection){var A=N.getSelection(),K=f.textContent.length,W=Math.min(y.start,K),de=y.end===void 0?W:Math.min(y.end,K);!A.extend&&W>de&&(c=de,de=W,W=c);var C=$d(f,W),b=$d(f,de);if(C&&b&&(A.rangeCount!==1||A.anchorNode!==C.node||A.anchorOffset!==C.offset||A.focusNode!==b.node||A.focusOffset!==b.offset)){var T=M.createRange();T.setStart(C.node,C.offset),A.removeAllRanges(),W>de?(A.addRange(T),A.extend(b.node,b.offset)):(T.setEnd(b.node,b.offset),A.addRange(T))}}}}for(M=[],A=f;A=A.parentNode;)A.nodeType===1&&M.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<M.length;f++){var k=M[f];k.element.scrollLeft=k.left,k.element.scrollTop=k.top}}Ll=!!Pc,eu=Pc=null}finally{Te=r,se.p=l,ee.T=n}}e.current=t,Ve=2}}function qc(){if(Ve===2){Ve=0;var e=na,t=Xn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=ee.T,ee.T=null;var n=se.p;se.p=2;var l=Te;Te|=4;try{$h(e,t.alternate,t)}finally{Te=l,se.p=n,ee.T=a}}Ve=3}}function Vc(){if(Ve===4||Ve===3){Ve=0;var e=Sl;Sl=null,Kg();var t=na,a=Xn,n=va,l=dm,r=(n&335544064)===n?10262:10256;if((a.subtreeFlags&r)!==0||(a.flags&r)!==0?Ve=5:(Ve=0,Xn=na=null,jm(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(un=null),$o(n),a=a.stateNode,At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(Fl,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=ee.T,r=se.p,se.p=2,ee.T=null;try{for(var c=t.onRecoverableError,f=0;f<l.length;f++){var y=l[f];c(y.value,{componentStack:y.stack})}}finally{ee.T=a,se.p=r}}if(l=Rl,c=El,El=null,l!==null&&(Rl=null,c===null&&(c=[]),e!==null))for(y=0;y<l.length;y++)a=(0,l[y])(c),a!==void 0&&e.finished.finally(a);(va&3)!==0&&fo(),ba(t),r=t.pendingLanes,(n&261930)!==0&&(r&42)!==0?t===oo?Ai++:(Ai=0,oo=t):(Ai=0,oo=null),zi(0)}}function jm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ui(t)))}function fo(){return Sl!==null&&(Sl.skipTransition(),Sl=null),Uc(),qc(),Vc(),Ic()}function Ic(){if(Ve!==5)return!1;var e=na,t=_c;_c=0;var a=$o(va),n=ee.T,l=se.p;try{se.p=32>a?32:a,ee.T=null,a=Hc,Hc=null;var r=na,c=va;if(Ve=0,Xn=na=null,va=0,(Te&6)!==0)throw Error(u(331));var f=Te;if(Te|=4,sm(r.current),im(r,r.current,c,a),Te=f,zi(0,!1),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(Fl,r)}catch{}return!0}finally{se.p=l,ee.T=n,jm(e,t)}}function Cm(e,t,a){t=It(a,t),t=ic(e.stateNode,t,2),e=tn(e,t,2),e!==null&&($l(e,2),ba(e))}function De(e,t,a){if(e.tag===3)Cm(e,e,a);else for(;t!==null;){if(t.tag===3){Cm(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(un===null||!un.has(n))){e=It(a,e),a=bh(2),n=tn(t,a,2),n!==null&&(wh(a,n,t,e),$l(n,2),ba(n));break}}t=t.return}}function Yc(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Sy;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(kc=!0,l.add(a),e=ky.bind(null,e,t,a),t.then(e,e))}function ky(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,_e===e&&(ge&a)===a&&((Ge===4||Ge===3&&(ge&62914560)===ge&&300>Tt()-lo)&&(Te&2)===0?Al(e,0):no|=a,Cl===ge&&(Cl=0)),ba(e)}function Sm(e,t){t===0&&(t=cd()),e=An(e,t),e!==null&&($l(e,t),ba(e))}function My(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Sm(e,a)}function _y(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(u(314))}n!==null&&n.delete(t),Sm(e,a)}function Hy(e,t){return Qo(e,t)}var Ol=null,Dl=null,Gc=!1,ho=!1,Xc=!1,fn=0;function ba(e){e!==Dl&&e.next===null&&(Dl===null?Ol=Dl=e:Dl=Dl.next=e),ho=!0,Gc||(Gc=!0,Ly())}function zi(e,t){if(!Xc&&ho){Xc=!0;do for(var a=!1,n=Ol;n!==null;){if(e!==0){var l=n.pendingLanes;if(l===0)var r=0;else{var c=n.suspendedLanes,f=n.pingedLanes;r=(1<<31-zt(42|e)+1)-1,r&=l&~(c&~f),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,Am(n,r))}else r=ge,r=nr(n,n===_e?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||Zl(n,r)||(a=!0,Am(n,r));n=n.next}while(a);Xc=!1}}function By(){Rm()}function Rm(){ho=Gc=!1;var e=0;fn!==0&&Zy()&&(e=fn);for(var t=Tt(),a=null,n=Ol;n!==null;){var l=n.next,r=Em(n,t);r===0?(n.next=null,a===null?Ol=l:a.next=l,l===null&&(Dl=a)):(a=n,(e!==0||(r&3)!==0)&&(ho=!0)),n=l}Ve!==0&&Ve!==5||zi(e),fn!==0&&(fn=0)}function Em(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var c=31-zt(r),f=1<<c,y=l[c];y===-1?((f&a)===0||(f&n)!==0)&&(l[c]=t0(f,t)):y<=t&&(e.expiredLanes|=f),r&=~f}if(t=_e,a=ge,a=nr(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Ko(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Zl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Ko(n),$o(a)){case 2:case 8:a=rd;break;case 32:a=Pi;break;case 268435456:a=od;break;default:a=Pi}return n=Tm.bind(null,e),a=Qo(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Ko(n),e.callbackPriority=2,e.callbackNode=null,2}function Tm(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(fo()&&e.callbackNode!==a)return null;var n=ge;return n=nr(e,e===_e?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(hm(e,n,t),Em(e,Tt()),e.callbackNode!=null&&e.callbackNode===a?Tm.bind(null,e):null)}function Am(e,t){if(fo())return null;hm(e,t,!0)}function Ly(){Wy(function(){(Te&6)!==0?Qo(id,By):Rm()})}function Qc(){if(fn===0){var e=_n;e===0&&(e=er,er<<=1,(er&261888)===0&&(er=256)),fn=e}return fn}function zm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:sr(e)}function Uy(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var r=zm((l[wt]||null).action),c=n.submitter;c&&(t=(t=c[wt]||null)?zm(t.formAction):c.getAttribute("formAction"),t!==null&&(r=t,c=null));var f=new fr("action","action",null,n,l);e.push({event:f,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(fn!==0){var y=new FormData(l,c);ec(a,{pending:!0,data:y,method:l.method,action:r},null,y)}}else typeof r=="function"&&(f.preventDefault(),y=new FormData(l,c),ec(a,{pending:!0,data:y,method:l.method,action:r},r,y))},currentTarget:l}]})}}for(var Kc=0;Kc<xs.length;Kc++){var Fc=xs[Kc],qy=Fc.toLowerCase(),Vy=Fc[0].toUpperCase()+Fc.slice(1);Pt(qy,"on"+Vy)}Pt(tf,"onAnimationEnd"),Pt(af,"onAnimationIteration"),Pt(nf,"onAnimationStart"),Pt("dblclick","onDoubleClick"),Pt("focusin","onFocus"),Pt("focusout","onBlur"),Pt($0,"onTransitionRun"),Pt(W0,"onTransitionStart"),Pt(J0,"onTransitionCancel"),Pt(lf,"onTransitionEnd"),el("onMouseEnter",["mouseout","mouseover"]),el("onMouseLeave",["mouseout","mouseover"]),el("onPointerEnter",["pointerout","pointerover"]),el("onPointerLeave",["pointerout","pointerover"]),Rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Rn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Iy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oi));function Om(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var c=n.length-1;0<=c;c--){var f=n[c],y=f.instance,S=f.currentTarget;if(f=f.listener,y!==r&&l.isPropagationStopped())break e;r=f,l.currentTarget=S;try{r(l)}catch(O){pr(O)}l.currentTarget=null,r=y}else for(c=0;c<n.length;c++){if(f=n[c],y=f.instance,S=f.currentTarget,f=f.listener,y!==r&&l.isPropagationStopped())break e;r=f,l.currentTarget=S;try{r(l)}catch(O){pr(O)}l.currentTarget=null,r=y}}}}function pe(e,t){var a=t[pd];a===void 0&&(a=t[pd]=new Set);var n=e+"__bubble";a.has(n)||(Dm(t,e,2,!1),a.add(n))}function Zc(e,t,a){var n=0;t&&(n|=4),Dm(a,e,n,t)}var mo="_reactListening"+Math.random().toString(36).slice(2);function $c(e){if(!e[mo]){e[mo]=!0,xd.forEach(function(a){a!=="selectionchange"&&(Iy.has(a)||Zc(a,!1,e),Zc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[mo]||(t[mo]=!0,Zc("selectionchange",!1,t))}}function Dm(e,t,a,n){switch(wp(t)){case 2:var l=Mx;break;case 8:l=_x;break;default:l=gu}a=l.bind(null,t,a,e),l=void 0,!ls||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function Wc(e,t,a,n,l){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var c=n.tag;if(c===3||c===4){var f=n.stateNode.containerInfo;if(f===l)break;if(c===4)for(c=n.return;c!==null;){var y=c.tag;if((y===3||y===4)&&c.stateNode.containerInfo===l)return;c=c.return}for(;f!==null;){if(c=Sn(f),c===null)return;if(y=c.tag,y===5||y===6||y===26||y===27){n=r=c;continue e}f=f.parentNode}}n=n.return}Od(function(){var S=r,O=as(a),M=[];e:{var N=rf.get(e);if(N!==void 0){var A=fr,K=e;switch(e){case"keypress":if(ur(a)===0)break e;case"keydown":case"keyup":A=R0;break;case"focusin":K="focus",A=ss;break;case"focusout":K="blur",A=ss;break;case"beforeblur":case"afterblur":A=ss;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=Md;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=m0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=O0;break;case tf:case af:case nf:A=y0;break;case lf:A=k0;break;case"scroll":case"scrollend":A=f0;break;case"wheel":A=_0;break;case"copy":case"cut":case"paste":A=v0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=Hd;break;case"submit":A=A0;break;case"toggle":case"beforetoggle":A=B0}var W=(t&4)!==0,de=!W&&(e==="scroll"||e==="scrollend"),C=W?N!==null?N+"Capture":null:N;W=[];for(var b=S,T;b!==null;){var k=b;if(T=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||T===null||C===null||(k=Pl(b,C),k!=null&&W.push(Di(b,k,T))),de)break;b=b.return}0<W.length&&(N=new A(N,K,null,a,O),M.push({event:N,listeners:W}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",A&&a!==ts&&(K=a.relatedTarget||a.fromElement)&&(Sn(K)||K[Wn]))break e;(N||A)&&(K=O.window===O?O:(A=O.ownerDocument)?A.defaultView||A.parentWindow:window,N?(A=a.relatedTarget||a.toElement,N=S,A=A?Sn(A):null,A!==null&&(de=h(A),W=A.tag,A!==de||W!==5&&W!==27&&W!==6)&&(A=null)):(N=null,A=S),N!==A&&(W=Md,k="onMouseLeave",C="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(W=Hd,k="onPointerLeave",C="onPointerEnter",b="pointer"),de=N==null?K:Jl(N),T=A==null?K:Jl(A),K=new W(k,b+"leave",N,a,O),K.target=de,K.relatedTarget=T,k=null,Sn(O)===S&&(W=new W(C,b+"enter",A,a,O),W.target=T,W.relatedTarget=de,k=W),de=k,W=N&&A?xe(N,A,Yy):null,N!==null&&km(M,K,N,W,!1),A!==null&&de!==null&&km(M,de,A,W,!0)))}e:{if(N=S?Jl(S):window,A=N.nodeName&&N.nodeName.toLowerCase(),A==="select"||A==="input"&&N.type==="file")var Z=Gd;else if(Id(N))if(Xd)Z=K0;else{Z=X0;var ye=G0}else A=N.nodeName,!A||A.toLowerCase()!=="input"||N.type!=="checkbox"&&N.type!=="radio"?S&&es(S.elementType)&&(Z=Gd):Z=Q0;if(Z&&(Z=Z(e,S))){Yd(M,Z,a,O);break e}ye&&ye(e,N,S)}switch(ye=S?Jl(S):window,e){case"focusin":(Id(ye)||ye.contentEditable==="true")&&(rl=ye,ps=S,oi=null);break;case"focusout":oi=ps=rl=null;break;case"mousedown":gs=!0;break;case"contextmenu":case"mouseup":case"dragend":gs=!1,Pd(M,a,O);break;case"selectionchange":if(Z0)break;case"keydown":case"keyup":Pd(M,a,O)}var ae;if(us)e:{switch(e){case"compositionstart":var oe="onCompositionStart";break e;case"compositionend":oe="onCompositionEnd";break e;case"compositionupdate":oe="onCompositionUpdate";break e}oe=void 0}else il?qd(e,a)&&(oe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(Bd&&a.locale!=="ko"&&(il||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&il&&(ae=Dd()):(Qa=O,is="value"in Qa?Qa.value:Qa.textContent,il=!0)),ye=po(S,oe),0<ye.length&&(oe=new _d(oe,e,null,a,O),M.push({event:oe,listeners:ye}),ae?oe.data=ae:(ae=Vd(a),ae!==null&&(oe.data=ae)))),(ae=U0?q0(e,a):V0(e,a))&&(oe=po(S,"onBeforeInput"),0<oe.length&&(ye=new _d("onBeforeInput","beforeinput",null,a,O),M.push({event:ye,listeners:oe}),ye.data=ae)),Uy(M,e,S,a,O)}Om(M,t)})}function Di(e,t,a){return{instance:e,listener:t,currentTarget:a}}function po(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=Pl(e,a),l!=null&&n.unshift(Di(e,l,r)),l=Pl(e,t),l!=null&&n.push(Di(e,l,r))),e.tag===3)return n;e=e.return}return[]}function Yy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function km(e,t,a,n,l){for(var r=t._reactName,c=[];a!==null&&a!==n;){var f=a,y=f.alternate,S=f.stateNode;if(f=f.tag,y!==null&&y===n)break;f!==5&&f!==26&&f!==27||S===null||(y=S,l?(S=Pl(a,r),S!=null&&c.unshift(Di(a,S,y))):l||(S=Pl(a,r),S!=null&&c.push(Di(a,S,y)))),a=a.return}c.length!==0&&e.push({event:t,listeners:c})}var Gy=/\r\n?/g,Xy=/\u0000|\uFFFD/g;function Mm(e){return(typeof e=="string"?e:""+e).replace(Gy,`
`).replace(Xy,"")}function _m(e,t){return t=Mm(t),Mm(e)===t}function ke(e,t,a,n,l,r){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||al(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&al(e,""+n);else return;break;case"className":or(e,"class",n);break;case"tabIndex":or(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":or(e,a,n);break;case"style":Ad(e,n,r);return;case"data":if(t!=="object"){or(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=sr(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&ke(e,t,"name",l.name,l,null),ke(e,t,"formEncType",l.formEncType,l,null),ke(e,t,"formMethod",l.formMethod,l,null),ke(e,t,"formTarget",l.formTarget,l,null)):(ke(e,t,"encType",l.encType,l,null),ke(e,t,"method",l.method,l,null),ke(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=sr(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=ua);return;case"onScroll":n!=null&&pe("scroll",e);return;case"onScrollEnd":n!=null&&pe("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(u(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=sr(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":pe("beforetoggle",e),pe("toggle",e),rr(e,"popover",n);break;case"xlinkActuate":Ea(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ea(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ea(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ea(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ea(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ea(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ea(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ea(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ea(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":rr(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=u0.get(a)||a,rr(e,a,n);else return}Ce=!0}function Jc(e,t,a,n,l,r){switch(a){case"style":Ad(e,n,r);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(u(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")al(e,n);else if(typeof n=="number"||typeof n=="bigint")al(e,""+n);else return;break;case"onScroll":n!=null&&pe("scroll",e);return;case"onScrollEnd":n!=null&&pe("scrollend",e);return;case"onClick":n!=null&&(e.onclick=ua);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!vd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),r=a.slice(2,l?a.length-7:void 0),t=e[wt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(r,t,l),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(r,n,l);break e}Ce=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):rr(e,a,n)}return}Ce=!0}function ft(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",e),pe("load",e);var n=!1,l=!1,r;for(r in a)if(a.hasOwnProperty(r)){var c=a[r];if(c!=null)switch(r){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ke(e,t,r,c,a,null)}}l&&ke(e,t,"srcSet",a.srcSet,a,null),n&&ke(e,t,"src",a.src,a,null);return;case"input":pe("invalid",e);var f=r=c=l=null,y=null,S=null;for(n in a)if(a.hasOwnProperty(n)){var O=a[n];if(O!=null)switch(n){case"name":l=O;break;case"type":c=O;break;case"checked":y=O;break;case"defaultChecked":S=O;break;case"value":r=O;break;case"defaultValue":f=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(u(137,t));break;default:ke(e,t,n,O,a,null)}}Sd(e,r,f,y,S,c,l,!1);return;case"select":pe("invalid",e),n=c=r=null;for(l in a)if(a.hasOwnProperty(l)&&(f=a[l],f!=null))switch(l){case"value":r=f;break;case"defaultValue":c=f;break;case"multiple":n=f;default:ke(e,t,l,f,a,null)}t=r,a=c,e.multiple=!!n,t!=null?tl(e,!!n,t,!1):a!=null&&tl(e,!!n,a,!0);return;case"textarea":pe("invalid",e),r=l=n=null;for(c in a)if(a.hasOwnProperty(c)&&(f=a[c],f!=null))switch(c){case"value":n=f;break;case"defaultValue":l=f;break;case"children":r=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:ke(e,t,c,f,a,null)}Ed(e,n,l,r);return;case"option":for(y in a)if(a.hasOwnProperty(y)&&(n=a[y],n!=null))switch(y){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ke(e,t,y,n,a,null)}return;case"dialog":pe("beforetoggle",e),pe("toggle",e),pe("cancel",e),pe("close",e);break;case"iframe":case"object":pe("load",e);break;case"video":case"audio":for(n=0;n<Oi.length;n++)pe(Oi[n],e);break;case"image":pe("error",e),pe("load",e);break;case"details":pe("toggle",e);break;case"embed":case"source":case"link":pe("error",e),pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(S in a)if(a.hasOwnProperty(S)&&(n=a[S],n!=null))switch(S){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ke(e,t,S,n,a,null)}return;default:if(es(t)){for(O in a)a.hasOwnProperty(O)&&(n=a[O],n!==void 0&&Jc(e,t,O,n,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!=null&&ke(e,t,f,n,a,null))}var Qy={};function Ky(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,c=null,f=null,y=null,S=null,O=null;for(A in a){var M=a[A];if(a.hasOwnProperty(A)&&M!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":y=M;default:n.hasOwnProperty(A)||ke(e,t,A,null,n,M)}}for(var N in n){var A=n[N];if(M=a[N],n.hasOwnProperty(N)&&(A!=null||M!=null))switch(N){case"type":A!==M&&(Ce=!0),r=A;break;case"name":A!==M&&(Ce=!0),l=A;break;case"checked":A!==M&&(Ce=!0),S=A;break;case"defaultChecked":A!==M&&(Ce=!0),O=A;break;case"value":A!==M&&(Ce=!0),c=A;break;case"defaultValue":A!==M&&(Ce=!0),f=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(u(137,t));break;default:A!==M&&ke(e,t,N,A,n,M)}}Jo(e,c,f,y,S,O,r,l);return;case"select":A=c=f=N=null;for(r in a)if(y=a[r],a.hasOwnProperty(r)&&y!=null)switch(r){case"value":break;case"multiple":A=y;default:n.hasOwnProperty(r)||ke(e,t,r,null,n,y)}for(l in n)if(r=n[l],y=a[l],n.hasOwnProperty(l)&&(r!=null||y!=null))switch(l){case"value":r!==y&&(Ce=!0),N=r;break;case"defaultValue":r!==y&&(Ce=!0),f=r;break;case"multiple":r!==y&&(Ce=!0),c=r;default:r!==y&&ke(e,t,l,r,n,y)}t=f,a=c,n=A,N!=null?tl(e,!!a,N,!1):!!n!=!!a&&(t!=null?tl(e,!!a,t,!0):tl(e,!!a,a?[]:"",!1));return;case"textarea":A=N=null;for(f in a)if(l=a[f],a.hasOwnProperty(f)&&l!=null&&!n.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:ke(e,t,f,null,n,l)}for(c in n)if(l=n[c],r=a[c],n.hasOwnProperty(c)&&(l!=null||r!=null))switch(c){case"value":l!==r&&(Ce=!0),N=l;break;case"defaultValue":l!==r&&(Ce=!0),A=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(u(91));break;default:l!==r&&ke(e,t,c,l,n,r)}Rd(e,N,A);return;case"option":for(var K in a)if(N=a[K],a.hasOwnProperty(K)&&N!=null&&!n.hasOwnProperty(K))switch(K){case"selected":e.selected=!1;break;default:ke(e,t,K,null,n,N)}for(y in n)if(N=n[y],A=a[y],n.hasOwnProperty(y)&&N!==A&&(N!=null||A!=null))switch(y){case"selected":N!==A&&(Ce=!0),e.selected=N&&typeof N!="function"&&typeof N!="symbol";break;default:ke(e,t,y,N,n,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var W in a)N=a[W],a.hasOwnProperty(W)&&N!=null&&!n.hasOwnProperty(W)&&ke(e,t,W,null,n,N);for(S in n)if(N=n[S],A=a[S],n.hasOwnProperty(S)&&N!==A&&(N!=null||A!=null))switch(S){case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(u(137,t));break;default:ke(e,t,S,N,n,A)}return;default:if(es(t)){for(var de in a)N=a[de],a.hasOwnProperty(de)&&N!==void 0&&!n.hasOwnProperty(de)&&Jc(e,t,de,void 0,n,N);for(O in n)N=n[O],A=a[O],!n.hasOwnProperty(O)||N===A||N===void 0&&A===void 0||Jc(e,t,O,N,n,A);return}}for(var C in a)N=a[C],a.hasOwnProperty(C)&&N!=null&&!n.hasOwnProperty(C)&&ke(e,t,C,null,n,N);for(M in n)N=n[M],A=a[M],!n.hasOwnProperty(M)||N===A||N==null&&A==null||ke(e,t,M,N,n,A)}function Hm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],r=l.transferSize,c=l.initiatorType,f=l.duration;if(r&&f&&Hm(c)){for(c=0,f=l.responseEnd,n+=1;n<a.length;n++){var y=a[n],S=y.startTime;if(S>f)break;var O=y.transferSize,M=y.initiatorType;O&&Hm(M)&&(y=y.responseEnd,c+=O*(y<f?1:(f-S)/(y-S)))}if(--n,t+=8*(r+c)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Pc=null,eu=null;function ki(e){return e.nodeType===9?e:e.ownerDocument}function Bm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Um(e,t,a,n){return a=ki(a).createElement(e),a[ot]=n,a[wt]=t,ft(a,e,t),at(a),a}function tu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var au=null;function Zy(){var e=window.event;return e&&e.type==="popstate"?e===au?!1:(au=e,!0):(au=null,!1)}var nu=typeof setTimeout=="function"?setTimeout:void 0,$y=typeof clearTimeout=="function"?clearTimeout:void 0,qm=typeof Promise=="function"?Promise:void 0,Vm=typeof requestAnimationFrame=="function"?requestAnimationFrame:nu,Wy=typeof queueMicrotask=="function"?queueMicrotask:typeof qm<"u"?function(e){return qm.resolve(null).then(e).catch(Jy)}:nu;function Jy(e){setTimeout(function(){throw e})}function hn(e){return e==="head"}function Im(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),Ul(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")du(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,du(a);for(var r=a.firstChild;r;){var c=r.nextSibling,f=r.nodeName;r[Wl]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=c}}else a==="body"&&du(e.ownerDocument.body);a=l}while(a);Ul(t)}function Ym(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Gm(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var l=n=0;l<t.length;l++){var r=t[l];0<r.width&&0<r.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Xm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Py(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function lu(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Py(t,a,e)}function ex(e){return e.documentElement.clientHeight}function tx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ax(e,t,a,n,l,r,c,f,y){var S=t.nodeType===9?t:t.ownerDocument;try{var O=S.startViewTransition({update:function(){var N=S.defaultView,A=N.navigation&&N.navigation.transition,K=S.fonts.status;n();var W=[];if(K==="loaded"&&(ex(S),S.fonts.status==="loading"&&W.push(S.fonts.ready)),K=W.length,e!==null)for(var de=e.suspenseyImages,C=0,b=0;b<de.length;b++){var T=de[b];if(!T.complete){var k=T.getBoundingClientRect();if(0<k.bottom&&0<k.right&&k.top<N.innerHeight&&k.left<N.innerWidth){if(C+=fp(T),C>xo){W.length=K;break}T=new Promise(tx.bind(T)),W.push(T)}}}if(0<W.length)return N=Promise.race([Promise.all(W),new Promise(function(Z){return setTimeout(Z,500)})]).then(l,l),(A?Promise.allSettled([A.finished,N]):N).then(r,r);if(l(),A)return A.finished.then(r,r);r()},types:a});S.__reactViewTransition=O;var M=[];return O.ready.then(function(){for(var N=S.documentElement.getAnimations({subtree:!0}),A=0;A<N.length;A++){var K=N[A],W=K.effect,de=W.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){M.push(K),K=W.getKeyframes();for(var C=de=void 0,b=!0,T=0;T<K.length;T++){var k=K[T],Z=k.width;if(de===void 0)de=Z;else if(de!==Z){b=!1;break}if(Z=k.height,C===void 0)C=Z;else if(C!==Z){b=!1;break}delete k.width,delete k.height,k.transform==="none"&&delete k.transform}b&&de!==void 0&&C!==void 0&&(W.setKeyframes(K),b=getComputedStyle(W.target,W.pseudoElement),b.width!==de||b.height!==C)&&(b=K[0],b.width=de,b.height=C,b=K[K.length-1],b.width=de,b.height=C,W.setKeyframes(K))}}c()},function(N){S.__reactViewTransition===O&&(S.__reactViewTransition=null);try{if(typeof N=="object"&&N!==null)switch(N.name){case"InvalidStateError":(N.message==="View transition was skipped because document visibility state is hidden."||N.message==="Skipping view transition because document visibility state has become hidden."||N.message==="Skipping view transition because viewport size changed."||N.message==="Transition was aborted because of invalid state")&&(N=null)}N!==null&&y(N)}finally{n(),l(),c()}}),O.finished.finally(function(){for(var N=0;N<M.length;N++)M[N].cancel();S.__reactViewTransition===O&&(S.__reactViewTransition=null),f()}),O}catch{return n(),l(),c(),null}}function Qn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Qn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:U({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Qn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],l=0;l<a.length;l++){var r=a[l].effect;r!==null&&r.target===e&&r.pseudoElement===t&&n.push(a[l])}return n},Qn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Qm(e){return{name:e,group:new Qn("group",e),imagePair:new Qn("image-pair",e),old:new Qn("old",e),new:new Qn("new",e)}}function Lt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Lt.prototype.addEventListener=function(e,t,a){var n=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(Fm(r,e,t,a)===-1){var c=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(y){c.removeEventListener(e,t,a),typeof t=="function"?t.call(this,y):t.handleEvent(y)}),n!==null&&(l=c.removeEventListener.bind(c,e,t,a),n.addEventListener("abort",l,{once:!0}),l=n.removeEventListener.bind(n,"abort",l)),n=kl(a),r.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:l}),p(this._fragmentFiber.child,!1,nx,e,f,n)}this._eventListeners=r}};function nx(e,t,a,n){return H(e).addEventListener(t,a,n),!1}Lt.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=Fm(n,e,t,a),t!==-1)){var l=n[t];a=l.attachedListener;var r=l.cleanup;l=kl(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,lx,e,a,l),n.splice(t,1),r!==null&&r()}};function lx(e,t,a,n){return H(e).removeEventListener(t,a,n),!1}function kl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Km(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Fm(e,t,a,n){if(e.length===0)return-1;n=Km(n);for(var l=0;l<e.length;l++){var r=e[l];if(r.type===t&&r.listener===a&&Km(r.optionsOrUseCapture)===n)return l}return-1}Lt.prototype.dispatchEvent=function(e){var t=E(this._fragmentFiber);if(t===null)return!0;t=H(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var r=a[l];n.addEventListener(r.type,r.attachedListener,kl(r.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(l=0;l<a.length;l++)r=a[l],n.removeEventListener(r.type,r.attachedListener,kl(r.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)},Lt.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Zm,e,void 0,void 0)};function Zm(e,t){return e.tag===6?!1:(e=H(e),gx(e,t))}Lt.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,iu,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Zm(t[a],e);a--);};function iu(e,t){return t.push(e),!1}Lt.prototype.blur=function(){var e=E(this._fragmentFiber);e!==null&&(e=H(e),e=ki(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,ix,e,void 0,void 0))};function ix(e,t){return e.tag===6?!1:(e=H(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Lt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,rx,e,void 0,void 0)};function rx(e,t){return e.tag===6||(e=H(e),t.observe(e)),!1}Lt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,ox,e,void 0,void 0);for(var a=t=0;a<la.length;a++){var n=la[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):la[t++]=n}la.length=t}};function ox(e,t){return e.tag===6||(e=H(e),t.unobserve(e)),!1}var la=[],ru=!1;function sx(e,t,a){la.push({fragmentInstance:e,observer:t,instance:a}),ru||(ru=!0,yx(function(){ru=!1;var n=la;la=[];for(var l=0;l<n.length;l++){var r=n[l];r.observer.unobserve(r.instance)}}))}Lt.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,cx,e,void 0,void 0),e};function cx(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=H(e),t.push.apply(t,e.getClientRects());return!1}Lt.prototype.getRootNode=function(e){var t=E(this._fragmentFiber);return t===null?this:H(t).getRootNode(e)},Lt.prototype.compareDocumentPosition=function(e){var t=E(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,iu,a,void 0,void 0);var n=H(t);if(a.length===0){if(a=n,V(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var l=n=a.compareDocumentPosition(e);return a===e?l=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=D(t)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=H(a).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=H(a[0]),l=H(a[a.length-1]);var r=V(this._fragmentFiber)?t.parentElement:n;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=t.compareDocumentPosition(e),f=l.compareDocumentPosition(e),y=c&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=n&&r&&c&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||r&&l===e||y||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!r&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ux(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ux(e,t,a,n,l){var r=Sn(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){a=!0;break e}r=r.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=l.ownerDocument,l===r||l===r.documentElement||l===r.body;e:{for(r=t,t=E(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===a)&&(t=xe(a,r,ne),t===null?t=!1:(p(t,!0,B,r,a),r=Y,Y=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===n)&&(t=xe(n,r,ne),t===null?t=!1:(p(t,!0,G,r,n),r=Y,$=Y=null,t=r!==null)),t):!1}function $m(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Lt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];p(this._fragmentFiber.child,!1,iu,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=D(this._fragmentFiber);if(n=a?n[1]||n[0]||E(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=H(n),$m(e,a);return}if(n=H(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var l=t[n];l.tag===6?(l=H(l),$m(l,a)):H(l).scrollIntoView(e),n+=a?-1:1}};function dx(e,t){return e=H(e),Wm(e,t),!1}function Wm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Jm(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.addEventListener(l.type,l.attachedListener,kl(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){for(var c=0,f=0;f<la.length;f++){var y=la[f];(y.fragmentInstance!==t||y.observer!==r||y.instance!==e)&&(la[c++]=y)}la.length=c,r.observe(e)}),Wm(e,t))}function fx(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.removeEventListener(l.type,l.attachedListener,kl(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){typeof r.rootMargin=="string"?sx(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ou(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ou(a),ir(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function hx(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Wl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function mx(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Kt(e.nextSibling),e===null))return null;return e}function Pm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Kt(e.nextSibling),e===null))return null;return e}function su(e){return e.data==="$?"||e.data==="$~"}function cu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function px(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var uu=null;function ep(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Kt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function tp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function gx(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function yx(e){Vm(function(){Vm(function(t){return e(t)})})}function ap(e,t,a){switch(t=ki(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function np(e,t,a){for(var n in a){var l=a[n];a.hasOwnProperty(n)&&l!=null&&ke(e,t,n,null,Qy,l)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ua&&(e.onclick=null),ir(e)}function du(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ir(e)}var Ft=new Map,lp=new Set;function Mi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var qa=se.d;se.d={f:xx,r:vx,D:bx,C:wx,L:Nx,m:jx,X:Sx,S:Cx,M:Rx};function xx(){var e=qa.f(),t=so();return e||t}function vx(e){var t=Jn(e);t!==null&&t.tag===5&&t.type==="form"?rh(t):qa.r(e)}var Ml=typeof document>"u"?null:document;function ip(e,t,a){var n=Ml;if(n&&typeof t=="string"&&t){var l=qt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),lp.has(l)||(lp.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),ft(t,"link",e),at(t),n.head.appendChild(t)))}}function bx(e){qa.D(e),ip("dns-prefetch",e,null)}function wx(e,t){qa.C(e,t),ip("preconnect",e,t)}function Nx(e,t,a){qa.L(e,t,a);var n=Ml;if(n&&e&&t){var l='link[rel="preload"][as="'+qt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+qt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+qt(a.imageSizes)+'"]')):l+='[href="'+qt(e)+'"]';var r=l;switch(t){case"style":r=_l(e);break;case"script":r=Hl(e)}if(!(Ft.has(r)||(e=U({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Ft.set(r,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(_i(r))||t==="script"&&n.querySelector(Hi(r))))){var c=n.createElement("link");ft(c,"link",e),t==="style"&&(c[lr]=!0,c.onload=c.onerror=function(){yd(c)}),at(c),n.head.appendChild(c)}}}function jx(e,t){qa.m(e,t);var a=Ml;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+qt(n)+'"][href="'+qt(e)+'"]',r=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Hl(e)}if(!Ft.has(r)&&(e=U({rel:"modulepreload",href:e},t),Ft.set(r,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Hi(r)))return}n=a.createElement("link"),ft(n,"link",e),at(n),a.head.appendChild(n)}}}function Cx(e,t,a){qa.S(e,t,a);var n=Ml;if(n&&e){var l=Pn(n).hoistableStyles,r=_l(e);t=t||"default";var c=l.get(r);if(!c){var f={loading:0,preload:null};if(c=n.querySelector(_i(r)))f.loading=5;else{e=U({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Ft.get(r))&&fu(e,a);var y=c=n.createElement("link");at(y),ft(y,"link",e),y._p=new Promise(function(S,O){y.onload=S,y.onerror=O}),y.addEventListener("load",function(){f.loading|=1}),y.addEventListener("error",function(){f.loading|=2}),f.loading|=4,go(c,t,n)}c={type:"stylesheet",instance:c,count:1,state:f},l.set(r,c)}}}function Sx(e,t){qa.X(e,t);var a=Ml;if(a&&e){var n=Pn(a).hoistableScripts,l=Hl(e),r=n.get(l);r||(r=a.querySelector(Hi(l)),r||(e=U({src:e,async:!0},t),(t=Ft.get(l))&&hu(e,t),r=a.createElement("script"),at(r),ft(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(l,r))}}function Rx(e,t){qa.M(e,t);var a=Ml;if(a&&e){var n=Pn(a).hoistableScripts,l=Hl(e),r=n.get(l);r||(r=a.querySelector(Hi(l)),r||(e=U({src:e,async:!0,type:"module"},t),(t=Ft.get(l))&&hu(e,t),r=a.createElement("script"),at(r),ft(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(l,r))}}function rp(e,t,a,n){var l=(l=Ya.current)?Mi(l):null;if(!l)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=_l(a.href),t=Pn(l).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=_l(a.href);var r=Pn(l).hoistableStyles,c=r.get(e);if(c||(l=l.ownerDocument||l,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,c),(r=l.querySelector(_i(e)))?r._p||(c.instance=r,c.state.loading=5):(r=Ft.get(e),r||(r={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ft.set(e,r)),Ex(l,e,r,c.state))),t&&n===null)throw Error(u(528,""));return c}if(t&&n!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Hl(a),t=Pn(l).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function _l(e){return'href="'+qt(e)+'"'}function _i(e){return'link[rel="stylesheet"]['+e+"]"}function op(e){return U({},e,{"data-precedence":e.precedence,precedence:null})}function Ex(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[lr]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[lr]=!0,t.onload=t.onerror=yd.bind(null,t),ft(t,"link",a),at(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function Hl(e){return'[src="'+qt(e)+'"]'}function Hi(e){return"script[async]"+e}function sp(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+qt(a.href)+'"]');if(n)return t.instance=n,at(n),n;var l=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),at(n),ft(n,"style",l),go(n,a.precedence,e),t.instance=n;case"stylesheet":l=_l(a.href);var r=e.querySelector(_i(l));if(r)return t.state.loading|=4,t.instance=r,at(r),r;n=op(a),(l=Ft.get(l))&&fu(n,l),r=(e.ownerDocument||e).createElement("link"),at(r);var c=r;return c._p=new Promise(function(f,y){c.onload=f,c.onerror=y}),ft(r,"link",n),t.state.loading|=4,go(r,a.precedence,e),t.instance=r;case"script":return r=Hl(a.src),(l=e.querySelector(Hi(r)))?(t.instance=l,at(l),l):(n=a,(l=Ft.get(r))&&(n=U({},a),hu(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),at(l),ft(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,go(n,a.precedence,e));return t.instance}function go(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,r=l,c=0;c<n.length;c++){var f=n[c];if(f.dataset.precedence===t)r=f;else if(r!==l)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function fu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function hu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var yo=null;function cp(e,t,a){if(yo===null){var n=new Map,l=yo=new Map;l.set(a,n)}else l=yo,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var r=a[l];if(!(r[Wl]||r[ot]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var c=r.getAttribute(t)||"";c=e+c;var f=n.get(c);f?f.push(r):n.set(c,[r])}}return n}function mu(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Tx(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function up(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function dp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function fp(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function hp(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=fp(t),e.suspenseyImages.push(t)),e=Ox.bind(e),t.decode().then(e,e))}function Ax(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=_l(n.href),r=t.querySelector(_i(l));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Bi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=r,at(r);return}r=t.ownerDocument||t,n=op(n),(l=Ft.get(l))&&fu(n,l),r=r.createElement("link"),at(r);var c=r;c._p=new Promise(function(f,y){c.onload=f,c.onerror=y}),ft(r,"link",n),a.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Bi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var xo=0;function zx(e,t){return e.stylesheets&&e.count===0&&bo(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&bo(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&xo===0&&(xo=62500*Fy());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&bo(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>xo?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function mp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)bo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Bi(){this.count--,mp(this)}function Ox(){this.imgCount--,mp(this)}var vo=null;function bo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,vo=new Map,t.forEach(Dx,e),vo=null,Bi.call(e))}function Dx(e,t){if(!(t.state.loading&4)){var a=vo.get(e);if(a)var n=a.get(null);else{a=new Map,vo.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var c=l[r];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(a.set(c.dataset.precedence,c),n=c)}n&&a.set(null,n)}l=t.instance,c=l.getAttribute("data-precedence"),r=a.get(c)||n,r===n&&a.set(null,l),a.set(c,l),this.count++,n=Bi.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),r?r.parentNode.insertBefore(l,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Bl={$$typeof:ze,Provider:null,Consumer:null,_currentValue:Sa,_currentValue2:Sa,_threadCount:0};function kx(e,t,a,n,l,r,c,f,y){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fo(0),this.hiddenUpdates=Fo(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=y,this.transitionTypes=null,this.incompleteTransitions=new Map}function pp(e,t,a,n,l,r,c,f,y,S,O,M){return e=new kx(e,t,a,c,y,S,O,M,f),t=1,r===!0&&(t|=24),r=Nt(3,null,null,t),e.current=r,r.stateNode=e,t=As(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},ks(r),e}function gp(e){return e?(e=cl,e):cl}function yp(e,t,a,n,l,r){l=gp(l),n.context===null?n.context=l:n.pendingContext=l,n=en(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=tn(e,n,t),a!==null&&(Rt(a,e,t),mi(a,e,t))}function xp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function pu(e,t){xp(e,t),(e=e.alternate)&&xp(e,t)}function vp(e){if(e.tag===13||e.tag===31){var t=An(e,67108864);t!==null&&Rt(t,e,67108864),pu(e,67108864)}}function bp(e){if(e.tag===13||e.tag===31){var t=Bt();t=Zo(t);var a=An(e,t);a!==null&&Rt(a,e,t),pu(e,t)}}var Ll=!0;function Mx(e,t,a,n){var l=ee.T;ee.T=null;var r=se.p;try{se.p=2,gu(e,t,a,n)}finally{se.p=r,ee.T=l}}function _x(e,t,a,n){var l=ee.T;ee.T=null;var r=se.p;try{se.p=8,gu(e,t,a,n)}finally{se.p=r,ee.T=l}}function gu(e,t,a,n){if(Ll){var l=yu(n);if(l===null)Wc(e,t,n,wo,a),Np(e,n);else if(Bx(l,e,t,a,n))n.stopPropagation();else if(Np(e,n),t&4&&-1<Hx.indexOf(e)){for(;l!==null;){var r=Jn(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var c=Cn(r.pendingLanes);if(c!==0){var f=r;for(f.pendingLanes|=2,f.entangledLanes|=2;c;){var y=1<<31-zt(c);f.entanglements[1]|=y,c&=~y}ba(r),(Te&6)===0&&(io=Tt()+500,zi(0))}}break;case 31:case 13:f=An(r,2),f!==null&&Rt(f,r,2),so(),pu(r,2)}if(r=yu(n),r===null&&Wc(e,t,n,wo,a),r===l)break;l=r}l!==null&&n.stopPropagation()}else Wc(e,t,n,null,a)}}function yu(e){return e=as(e),xu(e)}var wo=null;function xu(e){if(wo=null,e=Sn(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===31){if(e=v(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return wo=e,null}function wp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Fg()){case id:return 2;case rd:return 8;case Pi:case Zg:return 32;case od:return 268435456;default:return 32}default:return 32}}var vu=!1,mn=null,pn=null,gn=null,Li=new Map,Ui=new Map,yn=[],Hx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Np(e,t){switch(e){case"focusin":case"focusout":mn=null;break;case"dragenter":case"dragleave":pn=null;break;case"mouseover":case"mouseout":gn=null;break;case"pointerover":case"pointerout":Li.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ui.delete(t.pointerId)}}function qi(e,t,a,n,l,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[l]},t!==null&&(t=Jn(t),t!==null&&vp(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Bx(e,t,a,n,l){switch(t){case"focusin":return mn=qi(mn,e,t,a,n,l),!0;case"dragenter":return pn=qi(pn,e,t,a,n,l),!0;case"mouseover":return gn=qi(gn,e,t,a,n,l),!0;case"pointerover":var r=l.pointerId;return Li.set(r,qi(Li.get(r)||null,e,t,a,n,l)),!0;case"gotpointercapture":return r=l.pointerId,Ui.set(r,qi(Ui.get(r)||null,e,t,a,n,l)),!0}return!1}function jp(e){var t=Sn(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,md(e.priority,function(){bp(a)});return}}else if(t===31){if(t=v(a),t!==null){e.blockedOn=t,md(e.priority,function(){bp(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function No(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=yu(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);ts=n,a.target.dispatchEvent(n),ts=null}else return t=Jn(a),t!==null&&vp(t),e.blockedOn=a,!1;t.shift()}return!0}function Cp(e,t,a){No(e)&&a.delete(t)}function Lx(){vu=!1,mn!==null&&No(mn)&&(mn=null),pn!==null&&No(pn)&&(pn=null),gn!==null&&No(gn)&&(gn=null),Li.forEach(Cp),Ui.forEach(Cp)}function jo(e,t){e.blockedOn===t&&(e.blockedOn=null,vu||(vu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Lx)))}var Co=null;function Sp(e){Co!==e&&(Co=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Co===e&&(Co=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(xu(n||a)===null)continue;break}var r=Jn(a);r!==null&&(e.splice(t,3),t-=3,ec(r,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function Ul(e){function t(y){return jo(y,e)}mn!==null&&jo(mn,e),pn!==null&&jo(pn,e),gn!==null&&jo(gn,e),Li.forEach(t),Ui.forEach(t);for(var a=0;a<yn.length;a++){var n=yn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<yn.length&&(a=yn[0],a.blockedOn===null);)jp(a),a.blockedOn===null&&yn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],r=a[n+1],c=l[wt]||null;if(typeof r=="function")c||Sp(a);else if(c){var f=null;if(r&&r.hasAttribute("formAction")){if(l=r,c=r[wt]||null)f=c.formAction;else if(xu(l)!==null)continue}else f=c.action;typeof f=="function"?a[n+1]=f:(a.splice(n,3),n-=3),Sp(a)}}}function Rp(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(c){return l=c})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function bu(e){this._internalRoot=e}So.prototype.render=bu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,n=Bt();yp(a,n,e,t,null,null)},So.prototype.unmount=bu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yp(e.current,2,null,e,null,null),so(),t[Wn]=null}};function So(e){this._internalRoot=e}So.prototype.unstable_scheduleHydration=function(e){if(e){var t=hd();e={blockedOn:null,target:e,priority:t};for(var a=0;a<yn.length&&t!==0&&t<yn[a].priority;a++);yn.splice(a,0,e),a===0&&jp(e)}};var Ep=s.version;if(Ep!=="19.3.1")throw Error(u(527,Ep,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=z(t),e=e!==null?R(e):null,e=e===null?null:e.stateNode,e};var Ux={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ro=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ro.isDisabled&&Ro.supportsFiber)try{Fl=Ro.inject(Ux),At=Ro}catch{}}return Ii.createRoot=function(e,t){if(!m(e))throw Error(u(299));var a=!1,n="",l=gh,r=yh,c=xh;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=pp(e,1,!1,null,null,a,n,null,l,r,c,Rp),e[Wn]=t.current,$c(e),new bu(t)},Ii.hydrateRoot=function(e,t,a){if(!m(e))throw Error(u(299));var n=!1,l="",r=gh,c=yh,f=xh,y=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(c=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(y=a.formState)),t=pp(e,1,!0,t,a??null,n,l,y,r,c,f,Rp),t.context=gp(null),a=t.current,n=Bt(),n=Zo(n),l=en(n),l.callback=null,tn(a,l,n),a=n,t.current.lanes=a,$l(t,a),ba(t),e[Wn]=t.current,$c(e),new So(t)},Ii.version="19.3.1",Ii}var Bp;function Zx(){if(Bp)return ju.exports;Bp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(s){console.error(s)}}return o(),ju.exports=Fx(),ju.exports}var $x=Zx();/**
 * react-router v7.18.7
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var ko=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,rg=/^[\\/]{2}/;function Wx(o,s){return s+o.replace(/\\/g,"/")}var Lp="popstate";function Up(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Jx(o={}){function s(u,m){var z;let h=(z=m.state)==null?void 0:z.masked,{pathname:g,search:v,hash:j}=h||u.location;return qu("",{pathname:g,search:v,hash:j},m.state&&m.state.usr||null,m.state&&m.state.key||"default",h?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function d(u,m){return typeof m=="string"?m:ql(m)}return ev(s,d,null,o)}function Ie(o,s){if(o===!1||o===null||typeof o>"u")throw new Error(s)}function oa(o,s){if(!o){typeof console<"u"&&console.warn(s);try{throw new Error(s)}catch{}}}function Px(){return Math.random().toString(36).substring(2,10)}function qp(o,s){return{usr:o.state,key:o.key,idx:s,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function qu(o,s,d=null,u,m){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof s=="string"?Gl(s):s,state:d,key:s&&s.key||u||Px(),mask:m}}function ql({pathname:o="/",search:s="",hash:d=""}){return s&&s!=="?"&&(o+=s.charAt(0)==="?"?s:"?"+s),d&&d!=="#"&&(o+=d.charAt(0)==="#"?d:"#"+d),o}function Gl(o){let s={};if(o){let d=o.indexOf("#");d>=0&&(s.hash=o.substring(d),o=o.substring(0,d));let u=o.indexOf("?");u>=0&&(s.search=o.substring(u),o=o.substring(0,u)),o&&(s.pathname=o)}return s}function ev(o,s,d,u={}){let{window:m=document.defaultView,v5Compat:h=!1}=u,g=m.history,v="POP",j=null,z=R();z==null&&(z=0,g.replaceState({...g.state,idx:z},""));function R(){return(g.state||{idx:null}).idx}function p(){v="POP";let H=R(),Y=H==null?null:H-z;z=H,j&&j({action:v,location:_.location,delta:Y})}function E(H,Y){v="PUSH";let $=Up(H)?H:qu(_.location,H,Y);z=R()+1;let B=qp($,z),G=_.createHref($.mask||$);try{g.pushState(B,"",G)}catch(ne){if(ne instanceof DOMException&&ne.name==="DataCloneError")throw ne;m.location.assign(G)}h&&j&&j({action:v,location:_.location,delta:1})}function V(H,Y){v="REPLACE";let $=Up(H)?H:qu(_.location,H,Y);z=R();let B=qp($,z),G=_.createHref($.mask||$);g.replaceState(B,"",G),h&&j&&j({action:v,location:_.location,delta:0})}function D(H){return tv(m,H)}let _={get action(){return v},get location(){return o(m,g)},listen(H){if(j)throw new Error("A history only accepts one active listener");return m.addEventListener(Lp,p),j=H,()=>{m.removeEventListener(Lp,p),j=null}},createHref(H){return s(m,H)},createURL:D,encodeLocation(H){let Y=D(H);return{pathname:Y.pathname,search:Y.search,hash:Y.hash}},push:E,replace:V,go(H){return g.go(H)}};return _}function tv(o,s,d=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),Ie(u,"No window.location.(origin|href) available to create URL");let m=typeof s=="string"?s:ql(s);return m=m.replace(/ $/,"%20"),!d&&rg.test(m)&&(m=u+m),new URL(m,u)}var Vu=new URL("http://localhost");function og(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),Vu)}catch{return Vu}}function Eu(o,s){return o.origin===s.origin&&(o.origin!=="null"||o.protocol===s.protocol&&o.host===s.host)}function sg(o,s){if(o.startsWith("//"))return!0;let d=s.protocol.toLowerCase();return o.toLowerCase().startsWith(d)?s.host===""||o.slice(d.length).startsWith("//"):!1}function cg(o){let s=o.replace(/[\t\n\r]/g,""),d=0;for(;s.charCodeAt(d)<=32;)d++;if(s=s.slice(d),!ko.test(s))return;let u;try{u=new URL(o,Vu)}catch{return}if(!sg(o,u))throw new Error("External navigation is not allowed")}function ug(o,s,d,u){let m=null;try{m=o==null?null:new URL(o,d)}catch{}let h=new URL(s,d),g=m!=null&&!Eu(m,d),v=!Eu(h,d);if(u==="reject"){if(g||v)throw new Error("External navigation is not allowed")}else if(v&&(m==null||!sg(o,m)||!Eu(m,h)))throw new Error("External navigation is not allowed")}function dg(o,s,d="/"){return av(o,s,d,!1)}function av(o,s,d,u,m){let h=typeof s=="string"?Gl(s):s,g=Ia(h.pathname||"/",d);if(g==null)return null;let v=nv(o),j=null,z=mv(g);for(let R=0;j==null&&R<v.length;++R)j=hv(v[R],z,u);return j}function nv(o){let s=fg(o);return lv(s),s}function fg(o,s=[],d=[],u="",m=!1){let h=(g,v,j=m,z)=>{let R={relativePath:z===void 0?g.path||"":z,caseSensitive:g.caseSensitive===!0,childrenIndex:v,route:g};if(R.relativePath.startsWith("/")){if(!R.relativePath.startsWith(u)&&j)return;Ie(R.relativePath.startsWith(u),`Absolute route path "${R.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),R.relativePath=R.relativePath.slice(u.length)}let p=ra([u,R.relativePath]),E=d.concat(R);g.children&&g.children.length>0&&(Ie(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${p}".`),fg(g.children,s,E,p,j)),!(g.path==null&&!g.index)&&s.push({path:p,score:dv(p,g.index),routesMeta:E.map((V,D)=>{let[_,H]=pg(V.relativePath,V.caseSensitive,D===E.length-1);return{...V,matcher:_,compiledParams:H}})})};return o.forEach((g,v)=>{var j;if(g.path===""||!((j=g.path)!=null&&j.includes("?")))h(g,v);else for(let z of hg(g.path))h(g,v,!0,z)}),s}function hg(o){let s=o.split("/");if(s.length===0)return[];let[d,...u]=s,m=d.endsWith("?"),h=d.replace(/\?$/,"");if(u.length===0)return m?[h,""]:[h];let g=hg(u.join("/")),v=[];return v.push(...g.map(j=>j===""?h:[h,j].join("/"))),m&&v.push(...g),v.map(j=>o.startsWith("/")&&j===""?"/":j)}function lv(o){o.sort((s,d)=>s.score!==d.score?d.score-s.score:fv(s.routesMeta.map(u=>u.childrenIndex),d.routesMeta.map(u=>u.childrenIndex)))}var iv=/^:[\w-]+$/,rv=3,ov=2,sv=1,cv=10,uv=-2,Vp=o=>o==="*";function dv(o,s){let d=o.split("/"),u=d.length;return d.some(Vp)&&(u+=uv),s&&(u+=ov),d.filter(m=>!Vp(m)).reduce((m,h)=>m+(iv.test(h)?rv:h===""?sv:cv),u)}function fv(o,s){return o.length===s.length&&o.slice(0,-1).every((u,m)=>u===s[m])?o[o.length-1]-s[s.length-1]:0}function hv(o,s,d=!1){let{routesMeta:u}=o,m={},h="/",g=[];for(let v=0;v<u.length;++v){let j=u[v],z=v===u.length-1,R=h==="/"?s:s.slice(h.length)||"/",p={path:j.relativePath,caseSensitive:j.caseSensitive,end:z},E=j.matcher&&j.compiledParams?mg(p,R,j.matcher,j.compiledParams):zo(p,R),V=j.route;if(!E&&z&&d&&!u[u.length-1].route.index&&(E=zo({path:j.relativePath,caseSensitive:j.caseSensitive,end:!1},R)),!E)return null;Object.assign(m,E.params),g.push({params:m,pathname:ra([h,E.pathname]),pathnameBase:yv(ra([h,E.pathnameBase])),route:V}),E.pathnameBase!=="/"&&(h=ra([h,E.pathnameBase]))}return g}var Ip=12;function zo(o,s){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:d}=o,u=0;for(let g=d.indexOf("?");g!==-1;g=d.indexOf("?",g+1))if(++u>Ip)throw new Error(`Path pattern ${JSON.stringify(d)} exceeds the limit of ${Ip} optional segments.`);let[m,h]=pg(d,o.caseSensitive,o.end);return mg(o,s,m,h)}function mg(o,s,d,u){let m=s.match(d);if(!m)return null;let h=m[0],g=Vl(h,1),v=m.slice(1);return{params:u.reduce((z,{paramName:R,isOptional:p},E)=>{if(R==="*"){let D=v[E]||"";g=Vl(h.slice(0,h.length-D.length),1)}const V=v[E];return p&&!V?z[R]=void 0:z[R]=(V||"").replace(/%2F/g,"/"),z},{}),pathname:h,pathnameBase:g,pattern:o}}function pg(o,s=!1,d=!0){oa(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],m="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,v,j,z,R)=>{if(u.push({paramName:v,isOptional:j!=null}),j){let p=R.charAt(z+g.length);return p&&p!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),m+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):d?m+="\\/*$":o!==""&&o!=="/"&&(m+="(?:(?=\\/|$))"),[new RegExp(m,s?void 0:"i"),u]}function mv(o){try{return o.split("/").map(s=>decodeURIComponent(s).replace(/\//g,"%2F")).join("/")}catch(s){return oa(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${s}).`),o}}function Ia(o,s){if(s==="/")return o;if(!o.toLowerCase().startsWith(s.toLowerCase()))return null;let d=s.endsWith("/")?s.length-1:s.length,u=o.charAt(d);return u&&u!=="/"?null:o.slice(d)||"/"}function pv(o,s="/"){let{pathname:d,search:u="",hash:m=""}=typeof o=="string"?Gl(o):o,h;return d?(d=yg(d),d.startsWith("/")||d.startsWith("\\")?h=Yp(d.substring(1),"/"):h=Yp(d,s)):h=s,{pathname:h,search:xv(u),hash:vv(m)}}function Yp(o,s){let d=Vl(s).split("/");return o.split("/").forEach(m=>{m===".."?d.length>1&&d.pop():m!=="."&&d.push(m)}),d.length>1?d.join("/"):"/"}function Tu(o,s,d,u){return`Cannot include a '${o}' character in a manually specified \`to.${s}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function gv(o){return o.filter((s,d)=>d===0||s.route.path&&s.route.path.length>0)}function gg(o){let s=gv(o);return s.map((d,u)=>u===s.length-1?d.pathname:d.pathnameBase)}function Fu(o,s,d,u=!1){let m;typeof o=="string"?m=Gl(o):(m={...o},Ie(!m.pathname||!m.pathname.includes("?"),Tu("?","pathname","search",m)),Ie(!m.pathname||!m.pathname.includes("#"),Tu("#","pathname","hash",m)),Ie(!m.search||!m.search.includes("#"),Tu("#","search","hash",m)));let h=o===""||m.pathname==="",g=h?"/":m.pathname,v;if(g==null)v=d;else{let p=s.length-1;if(!u&&g.startsWith("..")){let E=g.split("/");for(;E[0]==="..";)E.shift(),p-=1;m.pathname=E.join("/")}v=p>=0?s[p]:"/"}let j=pv(m,v),z=g&&g!=="/"&&g.endsWith("/"),R=(h||g===".")&&d.endsWith("/");return!j.pathname.endsWith("/")&&(z||R)&&(j.pathname+="/"),j}var yg=o=>o.replace(/[\\/]{2,}/g,"/"),ra=o=>yg(o.join("/"));function Vl(o,s=0){let d=o.length;for(;d>s&&o.charCodeAt(d-1)===47;)d--;return d===o.length?o:o.slice(0,d)}var yv=o=>Vl(o).replace(/^\/*/,"/"),xv=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,vv=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,bv=class{constructor(o,s,d,u=!1){this.status=o,this.statusText=s||"",this.internal=u,d instanceof Error?(this.data=d.toString(),this.error=d):this.data=d}};function wv(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function Nv(o){let s=o.map(d=>d.route.path).filter(Boolean);return ra(s)||"/"}var xg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function vg(o,s){let d=o;if(typeof d!="string"||!ko.test(d))return{absoluteURL:void 0,isExternal:!1,to:d};let u=d,m=!1;if(xg)try{let h=new URL(window.location.href),g=rg.test(d)?new URL(Wx(d,h.protocol)):new URL(d),v=Ia(g.pathname,s);g.origin===h.origin&&v!=null?d=v+g.search+g.hash:m=!0}catch{oa(!1,`<Link to="${d}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:m,to:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var bg=["POST","PUT","PATCH","DELETE"];new Set(bg);var jv=["GET",...bg];new Set(jv);var Cv=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function Sv(o){try{return Cv.includes(new URL(o).protocol)}catch{return!1}}var Xl=x.createContext(null);Xl.displayName="DataRouter";var Mo=x.createContext(null);Mo.displayName="DataRouterState";var wg=x.createContext(!1);function Rv(){return x.useContext(wg)}var Ng=x.createContext({isTransitioning:!1});Ng.displayName="ViewTransition";var Ev=x.createContext(new Map);Ev.displayName="Fetchers";var Tv=x.createContext(null);Tv.displayName="Await";var $t=x.createContext(null);$t.displayName="Navigation";var Ki=x.createContext(null);Ki.displayName="Location";var Ca=x.createContext({outlet:null,matches:[],isDataRoute:!1});Ca.displayName="Route";var Zu=x.createContext(null);Zu.displayName="RouteError";var jg="REACT_ROUTER_ERROR",Av="REDIRECT",zv="ROUTE_ERROR_RESPONSE";function Ov(o){if(o.startsWith(`${jg}:${Av}:{`))try{let s=JSON.parse(o.slice(28));if(typeof s=="object"&&s&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.location=="string"&&typeof s.reloadDocument=="boolean"&&typeof s.replace=="boolean")return s}catch{}}function Dv(o){if(o.startsWith(`${jg}:${zv}:{`))try{let s=JSON.parse(o.slice(40));if(typeof s=="object"&&s&&typeof s.status=="number"&&typeof s.statusText=="string")return new bv(s.status,s.statusText,s.data)}catch{}}function kv(o,{relative:s}={}){Ie(Fi(),"useHref() may be used only in the context of a <Router> component.");let{basename:d,navigator:u}=x.useContext($t),{hash:m,pathname:h,search:g}=Zi(o,{relative:s}),v=h;return d!=="/"&&(v=h==="/"?d:ra([d,h])),u.createHref({pathname:v,search:g,hash:m})}function Fi(){return x.useContext(Ki)!=null}function Et(){return Ie(Fi(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(Ki).location}var Cg="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Sg(o){x.useContext($t).static||x.useLayoutEffect(o)}function Rg(){let{isDataRoute:o}=x.useContext(Ca);return o?Qv():Mv()}function Mv(){Ie(Fi(),"useNavigate() may be used only in the context of a <Router> component.");let o=x.useContext(Xl),{basename:s,navigator:d}=x.useContext($t),{matches:u}=x.useContext(Ca),{pathname:m}=Et(),h=JSON.stringify(gg(u)),g=x.useRef(!1);return Sg(()=>{g.current=!0}),x.useCallback((j,z={})=>{if(oa(g.current,Cg),!g.current)return;if(typeof j=="number"){d.go(j);return}let R=Fu(j,JSON.parse(h),m,z.relative==="path");o==null&&s!=="/"&&(R.pathname=R.pathname==="/"?s:ra([s,R.pathname])),ug(typeof j=="string"?j:ql(j),d.createHref(R),og(d),"reject"),(z.replace?d.replace:d.push)(R,z.state,z)},[s,d,h,m,o])}x.createContext(null);function Eg(){let{matches:o}=x.useContext(Ca),s=o[o.length-1];return(s==null?void 0:s.params)??{}}function Zi(o,{relative:s}={}){let{matches:d}=x.useContext(Ca),{pathname:u}=Et(),m=JSON.stringify(gg(d));return x.useMemo(()=>Fu(o,JSON.parse(m),u,s==="path"),[o,m,u,s])}function _v(o,s){return Tg(o,s)}function Tg(o,s,d){var H;Ie(Fi(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext($t),{matches:m}=x.useContext(Ca),h=m[m.length-1],g=h?h.params:{},v=h?h.pathname:"/",j=h?h.pathnameBase:"/",z=h&&h.route;{let Y=z&&z.path||"";zg(v,!z||Y.endsWith("*")||Y.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${Y}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${Y}"> to <Route path="${Y==="/"?"*":`${Y}/*`}">.`)}let R=Et(),p;if(s){let Y=typeof s=="string"?Gl(s):s;Ie(j==="/"||((H=Y.pathname)==null?void 0:H.startsWith(j)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${j}" but pathname "${Y.pathname}" was given in the \`location\` prop.`),p=Y}else p=R;let E=p.pathname||"/",V=E;if(j!=="/"){let Y=j.replace(/^\//,"").split("/");V="/"+E.replace(/^\//,"").split("/").slice(Y.length).join("/")}let D=d&&d.state.matches.length?d.state.matches.map(Y=>Object.assign(Y,{route:d.manifest[Y.route.id]||Y.route})):dg(o,{pathname:V});oa(z||D!=null,`No routes matched location "${p.pathname}${p.search}${p.hash}" `),oa(D==null||D[D.length-1].route.element!==void 0||D[D.length-1].route.Component!==void 0||D[D.length-1].route.lazy!==void 0,`Matched leaf route at location "${p.pathname}${p.search}${p.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=qv(D&&D.map(Y=>Object.assign({},Y,{params:Object.assign({},g,Y.params),pathname:ra([j,u.encodeLocation?u.encodeLocation(Y.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:Y.pathname]),pathnameBase:Y.pathnameBase==="/"?j:ra([j,u.encodeLocation?u.encodeLocation(Y.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:Y.pathnameBase])})),m,d);return s&&_?x.createElement(Ki.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...p},navigationType:"POP"}},_):_}function Hv(){let o=Xv(),s=wv(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),d=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",m={padding:"0.5rem",backgroundColor:u},h={padding:"2px 4px",backgroundColor:u},g=null;return console.error("Error handled by React Router default ErrorBoundary:",o),g=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:h},"ErrorBoundary")," or"," ",x.createElement("code",{style:h},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},s),d?x.createElement("pre",{style:m},d):null,g)}var Bv=x.createElement(Hv,null),Ag=class extends x.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,s){return s.location!==o.location||s.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:s.error,location:s.location,revalidation:o.revalidation||s.revalidation}}componentDidCatch(o,s){this.props.onError?this.props.onError(o,s):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const d=Dv(o.digest);d&&(o=d)}let s=o!==void 0?x.createElement(Ca.Provider,{value:this.props.routeContext},x.createElement(Zu.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?x.createElement(Lv,{error:o},s):s}};Ag.contextType=wg;var Au=new WeakMap;function Lv({children:o,error:s}){let{basename:d,navigator:u}=x.useContext($t);if(typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){let m=Ov(s.digest);if(m){let h=Au.get(s);if(h)throw h;let g=vg(m.location,d),v=g.absoluteURL||g.to;if(ug(m.location,v,og(u),"allow-explicit"),Sv(v))throw new Error("Invalid redirect location");if(xg&&!Au.get(s))if(g.isExternal||m.reloadDocument)window.location.href=v;else{const j=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(g.to,{replace:m.replace}));throw Au.set(s,j),j}return x.createElement("meta",{httpEquiv:"refresh",content:`0;url=${v}`})}}return o}function Uv({routeContext:o,match:s,children:d}){let u=x.useContext(Xl);return u&&u.static&&u.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=s.route.id),x.createElement(Ca.Provider,{value:o},d)}function qv(o,s=[],d){let u=d==null?void 0:d.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(s.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let m=o,h=u==null?void 0:u.errors;if(h!=null){let R=m.findIndex(p=>p.route.id&&(h==null?void 0:h[p.route.id])!==void 0);Ie(R>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`),m=m.slice(0,Math.min(m.length,R+1))}let g=!1,v=-1;if(d&&u){g=u.renderFallback;for(let R=0;R<m.length;R++){let p=m[R];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(v=R),p.route.id){let{loaderData:E,errors:V}=u,D=p.route.loader&&!E.hasOwnProperty(p.route.id)&&(!V||V[p.route.id]===void 0);if(p.route.lazy||D){d.isStatic&&(g=!0),v>=0?m=m.slice(0,v+1):m=[m[0]];break}}}}let j=d==null?void 0:d.onError,z=u&&j?(R,p)=>{var E,V;j(R,{location:u.location,params:((V=(E=u.matches)==null?void 0:E[0])==null?void 0:V.params)??{},pattern:Nv(u.matches),errorInfo:p})}:void 0;return m.reduceRight((R,p,E)=>{let V,D=!1,_=null,H=null;u&&(V=h&&p.route.id?h[p.route.id]:void 0,_=p.route.errorElement||Bv,g&&(v<0&&E===0?(zg("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),D=!0,H=null):v===E&&(D=!0,H=p.route.hydrateFallbackElement||null)));let Y=s.concat(m.slice(0,E+1)),$=()=>{let B;return V?B=_:D?B=H:p.route.Component?B=x.createElement(p.route.Component,null):p.route.element?B=p.route.element:B=R,x.createElement(Uv,{match:p,routeContext:{outlet:R,matches:Y,isDataRoute:u!=null},children:B})};return u&&(p.route.ErrorBoundary||p.route.errorElement||E===0)?x.createElement(Ag,{location:u.location,revalidation:u.revalidation,component:_,error:V,children:$(),routeContext:{outlet:null,matches:Y,isDataRoute:!0},onError:z}):$()},null)}function $u(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Vv(o){let s=x.useContext(Xl);return Ie(s,$u(o)),s}function Iv(o){let s=x.useContext(Mo);return Ie(s,$u(o)),s}function Yv(o){let s=x.useContext(Ca);return Ie(s,$u(o)),s}function Wu(o){let s=Yv(o),d=s.matches[s.matches.length-1];return Ie(d.route.id,`${o} can only be used on routes that contain a unique "id"`),d.route.id}function Gv(){return Wu("useRouteId")}function Xv(){var u;let o=x.useContext(Zu),s=Iv("useRouteError"),d=Wu("useRouteError");return o!==void 0?o:(u=s.errors)==null?void 0:u[d]}function Qv(){let{router:o}=Vv("useNavigate"),s=Wu("useNavigate"),d=x.useRef(!1);return Sg(()=>{d.current=!0}),x.useCallback(async(m,h={})=>{oa(d.current,Cg),d.current&&(typeof m=="number"?await o.navigate(m):await o.navigate(m,{fromRouteId:s,...h}))},[o,s])}var Gp={};function zg(o,s,d){!s&&!Gp[o]&&(Gp[o]=!0,oa(!1,d))}x.memo(Kv);function Kv({routes:o,manifest:s,future:d,state:u,isStatic:m,onError:h}){return Tg(o,void 0,{manifest:s,state:u,isStatic:m,onError:h})}function gt(o){Ie(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Fv({basename:o="/",children:s=null,location:d,navigationType:u="POP",navigator:m,static:h=!1,useTransitions:g}){Ie(!Fi(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let v=o.replace(/^\/*/,"/"),j=x.useMemo(()=>({basename:v,navigator:m,static:h,useTransitions:g,future:{}}),[v,m,h,g]);typeof d=="string"&&(d=Gl(d));let{pathname:z="/",search:R="",hash:p="",state:E=null,key:V="default",mask:D}=d,_=x.useMemo(()=>{let H=Ia(z,v);return H==null?null:{location:{pathname:H,search:R,hash:p,state:E,key:V,mask:D},navigationType:u}},[v,z,R,p,E,V,u,D]);return oa(_!=null,`<Router basename="${v}"> is not able to match the URL "${z}${R}${p}" because it does not start with the basename, so the <Router> won't render anything.`),_==null?null:x.createElement($t.Provider,{value:j},x.createElement(Ki.Provider,{children:s,value:_}))}function Zv({children:o,location:s}){return _v(Iu(o),s)}function Iu(o,s=[]){let d=[];return x.Children.forEach(o,(u,m)=>{if(!x.isValidElement(u))return;let h=[...s,m];if(u.type===x.Fragment){d.push.apply(d,Iu(u.props.children,h));return}Ie(u.type===gt,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ie(!u.props.index||!u.props.children,"An index route cannot have child routes.");let g={id:u.props.id||h.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(g.children=Iu(u.props.children,h)),d.push(g)}),d}var To="get",Ao="application/x-www-form-urlencoded";function _o(o){return typeof HTMLElement<"u"&&o instanceof HTMLElement}function $v(o){return _o(o)&&o.tagName.toLowerCase()==="button"}function Wv(o){return _o(o)&&o.tagName.toLowerCase()==="form"}function Jv(o){return _o(o)&&o.tagName.toLowerCase()==="input"}function Pv(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function eb(o,s){return o.button===0&&(!s||s==="_self")&&!Pv(o)}function Yu(o=""){return new URLSearchParams(typeof o=="string"||Array.isArray(o)||o instanceof URLSearchParams?o:Object.keys(o).reduce((s,d)=>{let u=o[d];return s.concat(Array.isArray(u)?u.map(m=>[d,m]):[[d,u]])},[]))}function tb(o,s){let d=Yu(o);return s&&s.forEach((u,m)=>{d.has(m)||s.getAll(m).forEach(h=>{d.append(m,h)})}),d}var Eo=null;function ab(){if(Eo===null)try{new FormData(document.createElement("form"),0),Eo=!1}catch{Eo=!0}return Eo}var nb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function zu(o){return o!=null&&!nb.has(o)?(oa(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ao}"`),null):o}function lb(o,s){let d,u,m,h,g;if(Wv(o)){let v=o.getAttribute("action");u=v?Ia(v,s):null,d=o.getAttribute("method")||To,m=zu(o.getAttribute("enctype"))||Ao,h=new FormData(o)}else if($v(o)||Jv(o)&&(o.type==="submit"||o.type==="image")){let v=o.form;if(v==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let j=o.getAttribute("formaction")||v.getAttribute("action");if(u=j?Ia(j,s):null,d=o.getAttribute("formmethod")||v.getAttribute("method")||To,m=zu(o.getAttribute("formenctype"))||zu(v.getAttribute("enctype"))||Ao,h=new FormData(v,o),!ab()){let{name:z,type:R,value:p}=o;if(R==="image"){let E=z?`${z}.`:"";h.append(`${E}x`,"0"),h.append(`${E}y`,"0")}else z&&h.append(z,p)}}else{if(_o(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');d=To,u=null,m=Ao,g=o}return h&&m==="text/plain"&&(g=h,h=void 0),{action:u,method:d.toLowerCase(),encType:m,formData:h,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Ju(o,s){if(o===!1||o===null||typeof o>"u")throw new Error(s)}function Og(o,s,d,u){let m=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return d?m.pathname.endsWith("/")?m.pathname=`${m.pathname}_.${u}`:m.pathname=`${m.pathname}.${u}`:m.pathname==="/"?m.pathname=`_root.${u}`:s&&Ia(m.pathname,s)==="/"?m.pathname=`${Vl(s)}/_root.${u}`:m.pathname=`${Vl(m.pathname)}.${u}`,m}async function ib(o,s){if(o.id in s)return s[o.id];try{let d=await import(o.module);return s[o.id]=d,d}catch(d){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(d),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function rb(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function ob(o,s,d){let u=await Promise.all(o.map(async m=>{let h=s.routes[m.route.id];if(h){let g=await ib(h,d);return g.links?g.links():[]}return[]}));return db(u.flat(1).filter(rb).filter(m=>m.rel==="stylesheet"||m.rel==="preload").map(m=>m.rel==="stylesheet"?{...m,rel:"prefetch",as:"style"}:{...m,rel:"prefetch"}))}function Xp(o,s,d,u,m,h){let g=(j,z)=>d[z]?j.route.id!==d[z].route.id:!0,v=(j,z)=>{var R;return d[z].pathname!==j.pathname||((R=d[z].route.path)==null?void 0:R.endsWith("*"))&&d[z].params["*"]!==j.params["*"]};return h==="assets"?s.filter((j,z)=>g(j,z)||v(j,z)):h==="data"?s.filter((j,z)=>{var p;let R=u.routes[j.route.id];if(!R||!R.hasLoader)return!1;if(g(j,z)||v(j,z))return!0;if(j.route.shouldRevalidate){let E=j.route.shouldRevalidate({currentUrl:new URL(m.pathname+m.search+m.hash,window.origin),currentParams:((p=d[0])==null?void 0:p.params)||{},nextUrl:new URL(o,window.origin),nextParams:j.params,defaultShouldRevalidate:!0});if(typeof E=="boolean")return E}return!0}):[]}function sb(o,s,{includeHydrateFallback:d}={}){return cb(o.map(u=>{let m=s.routes[u.route.id];if(!m)return[];let h=[m.module];return m.clientActionModule&&(h=h.concat(m.clientActionModule)),m.clientLoaderModule&&(h=h.concat(m.clientLoaderModule)),d&&m.hydrateFallbackModule&&(h=h.concat(m.hydrateFallbackModule)),m.imports&&(h=h.concat(m.imports)),h}).flat(1))}function cb(o){return[...new Set(o)]}function ub(o){let s={},d=Object.keys(o).sort();for(let u of d)s[u]=o[u];return s}function db(o,s){let d=new Set;return new Set(s),o.reduce((u,m)=>{let h=JSON.stringify(ub(m));return d.has(h)||(d.add(h),u.push({key:h,link:m})),u},[])}function Pu(){let o=x.useContext(Xl);return Ju(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function fb(){let o=x.useContext(Mo);return Ju(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var ed=x.createContext(void 0);ed.displayName="FrameworkContext";function Ho(){let o=x.useContext(ed);return Ju(o,"You must render this element inside a <HydratedRouter> element"),o}function hb(o,s){let d=x.useContext(ed),[u,m]=x.useState(!1),[h,g]=x.useState(!1),{onFocus:v,onBlur:j,onMouseEnter:z,onMouseLeave:R,onTouchStart:p}=s,E=x.useRef(null);x.useEffect(()=>{if(o==="render"&&g(!0),o==="viewport"){let _=Y=>{Y.forEach($=>{g($.isIntersecting)})},H=new IntersectionObserver(_,{threshold:.5});return E.current&&H.observe(E.current),()=>{H.disconnect()}}},[o]),x.useEffect(()=>{if(u){let _=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout(_)}}},[u]);let V=()=>{m(!0)},D=()=>{m(!1),g(!1)};return d?o!=="intent"?[h,E,{}]:[h,E,{onFocus:Yi(v,V),onBlur:Yi(j,D),onMouseEnter:Yi(z,V),onMouseLeave:Yi(R,D),onTouchStart:Yi(p,V)}]:[!1,E,{}]}function Yi(o,s){return d=>{o&&o(d),d.defaultPrevented||s(d)}}function mb({page:o,...s}){let d=Rv(),{nonce:u}=Ho(),{router:m}=Pu(),h=x.useMemo(()=>dg(m.routes,o,m.basename),[m.routes,o,m.basename]);return h?(s.nonce==null&&u&&(s={...s,nonce:u}),d?x.createElement(gb,{page:o,matches:h,...s}):x.createElement(yb,{page:o,matches:h,...s})):null}function pb(o){let{manifest:s,routeModules:d}=Ho(),[u,m]=x.useState([]);return x.useEffect(()=>{let h=!1;return ob(o,s,d).then(g=>{h||m(g)}),()=>{h=!0}},[o,s,d]),u}function gb({page:o,matches:s,...d}){let u=Et(),{future:m}=Ho(),{basename:h}=Pu(),g=x.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let v=Og(o,h,m.v8_trailingSlashAwareDataRequests,"rsc"),j=!1,z=[];for(let R of s)typeof R.route.shouldRevalidate=="function"?j=!0:z.push(R.route.id);return j&&z.length>0&&v.searchParams.set("_routes",z.join(",")),[v.pathname+v.search]},[h,m.v8_trailingSlashAwareDataRequests,o,u,s]);return x.createElement(x.Fragment,null,g.map(v=>x.createElement("link",{key:v,rel:"prefetch",as:"fetch",href:v,...d})))}function yb({page:o,matches:s,...d}){let u=Et(),{future:m,manifest:h,routeModules:g}=Ho(),{basename:v}=Pu(),{loaderData:j,matches:z}=fb(),R=x.useMemo(()=>Xp(o,s,z,h,u,"data"),[o,s,z,h,u]),p=x.useMemo(()=>Xp(o,s,z,h,u,"assets"),[o,s,z,h,u]),E=x.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let _=new Set,H=!1;if(s.forEach($=>{var G;let B=h.routes[$.route.id];!B||!B.hasLoader||(!R.some(ne=>ne.route.id===$.route.id)&&$.route.id in j&&((G=g[$.route.id])!=null&&G.shouldRevalidate)||B.hasClientLoader?H=!0:_.add($.route.id))}),_.size===0)return[];let Y=Og(o,v,m.v8_trailingSlashAwareDataRequests,"data");return H&&_.size>0&&Y.searchParams.set("_routes",s.filter($=>_.has($.route.id)).map($=>$.route.id).join(",")),[Y.pathname+Y.search]},[v,m.v8_trailingSlashAwareDataRequests,j,u,h,R,s,o,g]),V=x.useMemo(()=>sb(p,h),[p,h]),D=pb(p);return x.createElement(x.Fragment,null,E.map(_=>x.createElement("link",{key:_,rel:"prefetch",as:"fetch",href:_,...d})),V.map(_=>x.createElement("link",{key:_,rel:"modulepreload",href:_,...d})),D.map(({key:_,link:H})=>x.createElement("link",{key:_,nonce:d.nonce,...H,crossOrigin:H.crossOrigin??d.crossOrigin})))}function xb(...o){return s=>{o.forEach(d=>{typeof d=="function"?d(s):d!=null&&(d.current=s)})}}var vb=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{vb&&(window.__reactRouterVersion="7.18.7")}catch{}function bb({basename:o,children:s,useTransitions:d,window:u}){let m=x.useRef();m.current==null&&(m.current=Jx({window:u,v5Compat:!0}));let h=m.current,[g,v]=x.useState({action:h.action,location:h.location}),j=x.useCallback(z=>{d===!1?v(z):x.startTransition(()=>v(z))},[d]);return x.useLayoutEffect(()=>h.listen(j),[h,j]),x.createElement(Fv,{basename:o,children:s,location:g.location,navigationType:g.action,navigator:h,useTransitions:d})}var J=x.forwardRef(function({onClick:s,discover:d="render",prefetch:u="none",relative:m,reloadDocument:h,replace:g,mask:v,state:j,target:z,to:R,preventScrollReset:p,viewTransition:E,defaultShouldRevalidate:V,...D},_){let{basename:H,navigator:Y,useTransitions:$}=x.useContext($t),B=typeof R=="string"&&ko.test(R),G=vg(R,H);R=G.to;let ne=kv(R,{relative:m}),xe=Et(),U=null;if(v){let X=Fu(v,[],xe.mask?xe.mask.pathname:"/",!0);H!=="/"&&(X.pathname=X.pathname==="/"?H:ra([H,X.pathname])),U=Y.createHref(X)}let[F,fe,Q]=hb(u,D),le=Cb(R,{replace:g,mask:v,state:j,target:z,preventScrollReset:p,relative:m,viewTransition:E,defaultShouldRevalidate:V,useTransitions:$});function ve(X){s&&s(X),X.defaultPrevented||le(X)}let Ue=!(G.isExternal||h),Je=(Ue?U:void 0)||G.absoluteURL||ne;cg(Je);let ze=x.createElement("a",{...D,...Q,href:Je,onClick:Ue?ve:s,ref:xb(_,fe),target:z,"data-discover":!B&&d==="render"?"true":void 0});return F&&!B?x.createElement(x.Fragment,null,ze,x.createElement(mb,{page:ne})):ze});J.displayName="Link";var wb=x.forwardRef(function({"aria-current":s="page",caseSensitive:d=!1,className:u="",end:m=!1,style:h,to:g,viewTransition:v,children:j,...z},R){let p=Zi(g,{relative:z.relative}),E=Et(),V=x.useContext(Mo),{navigator:D,basename:_}=x.useContext($t),H=V!=null&&zb(p)&&v===!0,Y=D.encodeLocation?D.encodeLocation(p).pathname:p.pathname,$=E.pathname,B=V&&V.navigation&&V.navigation.location?V.navigation.location.pathname:null;d||($=$.toLowerCase(),B=B?B.toLowerCase():null,Y=Y.toLowerCase()),B&&_&&(B=Ia(B,_)||B);const G=Y!=="/"&&Y.endsWith("/")?Y.length-1:Y.length;let ne=$===Y||!m&&$.startsWith(Y)&&$.charAt(G)==="/",xe=B!=null&&(B===Y||!m&&B.startsWith(Y)&&B.charAt(Y.length)==="/"),U={isActive:ne,isPending:xe,isTransitioning:H},F=ne?s:void 0,fe;typeof u=="function"?fe=u(U):fe=[u,ne?"active":null,xe?"pending":null,H?"transitioning":null].filter(Boolean).join(" ");let Q=typeof h=="function"?h(U):h;return x.createElement(J,{...z,"aria-current":F,className:fe,ref:R,style:Q,to:g,viewTransition:v},typeof j=="function"?j(U):j)});wb.displayName="NavLink";var Nb=x.forwardRef(({discover:o="render",fetcherKey:s,navigate:d,reloadDocument:u,replace:m,state:h,method:g=To,action:v,onSubmit:j,relative:z,preventScrollReset:R,viewTransition:p,defaultShouldRevalidate:E,...V},D)=>{let{useTransitions:_}=x.useContext($t),H=Tb(),Y=Ab(v,{relative:z}),$=g.toLowerCase()==="get"?"get":"post",B=typeof v=="string"&&ko.test(v),G=ne=>{if(j&&j(ne),ne.defaultPrevented)return;ne.preventDefault();let xe=ne.nativeEvent.submitter,U=(xe==null?void 0:xe.getAttribute("formmethod"))||g,F=()=>H(xe||ne.currentTarget,{fetcherKey:s,method:U,navigate:d,replace:m,state:h,relative:z,preventScrollReset:R,viewTransition:p,defaultShouldRevalidate:E});_&&d!==!1?x.startTransition(()=>F()):F()};return x.createElement("form",{ref:D,method:$,action:Y,onSubmit:u?j:G,...V,"data-discover":!B&&o==="render"?"true":void 0})});Nb.displayName="Form";function jb(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Dg(o){let s=x.useContext(Xl);return Ie(s,jb(o)),s}function Cb(o,{target:s,replace:d,mask:u,state:m,preventScrollReset:h,relative:g,viewTransition:v,defaultShouldRevalidate:j,useTransitions:z}={}){let R=Rg(),p=Et(),E=Zi(o,{relative:g});return x.useCallback(V=>{if(eb(V,s)){V.preventDefault();let D=d!==void 0?d:ql(p)===ql(E),_=()=>R(o,{replace:D,mask:u,state:m,preventScrollReset:h,relative:g,viewTransition:v,defaultShouldRevalidate:j});z?x.startTransition(()=>_()):_()}},[p,R,E,d,u,m,s,o,h,g,v,j,z])}function Sb(o){oa(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let s=x.useRef(Yu(o)),d=x.useRef(!1),u=Et(),m=x.useMemo(()=>tb(u.search,d.current?null:s.current),[u.search]),h=Rg(),g=x.useCallback((v,j)=>{const z=Yu(typeof v=="function"?v(new URLSearchParams(m)):v);d.current=!0,h("?"+z,j)},[h,m]);return[m,g]}var Rb=0,Eb=()=>`__${String(++Rb)}__`;function Tb(){let{router:o}=Dg("useSubmit"),{basename:s}=x.useContext($t),d=Gv(),u=o.fetch,m=o.navigate;return x.useCallback(async(h,g={})=>{let{action:v,method:j,encType:z,formData:R,body:p}=lb(h,s);if(g.navigate===!1){let E=g.fetcherKey||Eb();await u(E,d,g.action||v,{defaultShouldRevalidate:g.defaultShouldRevalidate,preventScrollReset:g.preventScrollReset,formData:R,body:p,formMethod:g.method||j,formEncType:g.encType||z,flushSync:g.flushSync})}else await m(g.action||v,{defaultShouldRevalidate:g.defaultShouldRevalidate,preventScrollReset:g.preventScrollReset,formData:R,body:p,formMethod:g.method||j,formEncType:g.encType||z,replace:g.replace,state:g.state,fromRouteId:d,flushSync:g.flushSync,viewTransition:g.viewTransition})},[u,m,s,d])}function Ab(o,{relative:s}={}){let{basename:d}=x.useContext($t),u=x.useContext(Ca);Ie(u,"useFormAction must be used inside a RouteContext");let[m]=u.matches.slice(-1),h={...Zi(o||".",{relative:s})},g=Et();if(o==null){h.search=g.search;let j=new URLSearchParams(h.search),z=j.getAll("index");if(z.some(p=>p==="")){j.delete("index"),z.filter(E=>E).forEach(E=>j.append("index",E));let p=j.toString();h.search=p?`?${p}`:""}}(!o||o===".")&&m.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),d!=="/"&&(h.pathname=h.pathname==="/"?d:ra([d,h.pathname]));let v=ql(h);return cg(v),v}function zb(o,{relative:s}={}){let d=x.useContext(Ng);Ie(d!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=Dg("useViewTransitionState"),m=Zi(o,{relative:s});if(!d.isTransitioning)return!1;let h=Ia(d.currentLocation.pathname,u)||d.currentLocation.pathname,g=Ia(d.nextLocation.pathname,u)||d.nextLocation.pathname;return zo(m.pathname,g)!=null||zo(m.pathname,h)!=null}const Ob="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",Db=({onComplete:o})=>{const[s,d]=x.useState("visible");if(x.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){const v=window.setTimeout(()=>{d("done"),o==null||o()},150);return()=>window.clearTimeout(v)}const h=window.setTimeout(()=>{d("leaving")},550),g=window.setTimeout(()=>{d("done"),o==null||o()},1200);return()=>{window.clearTimeout(h),window.clearTimeout(g)}},[o]),s==="done")return null;const u=s==="leaving";return i.jsx("div",{role:"status","aria-label":"Loading Wedding Car Rental Ranchi","aria-live":"polite",onClick:()=>{d("leaving"),window.setTimeout(()=>{d("done"),o==null||o()},250)},style:{position:"fixed",inset:0,zIndex:9999,backgroundColor:"#152a16",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",userSelect:"none",transform:u?"translateY(-100%)":"translateY(0)",opacity:u?.92:1,transition:"transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease",pointerEvents:u?"none":"auto"},children:i.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"20px",padding:"24px",transform:u?"translateY(-24px) scale(0.96)":"translateY(0) scale(1)",opacity:u?0:1,transition:"transform 0.45s ease, opacity 0.35s ease"},children:[i.jsx("img",{src:Ob,alt:"Wedding Car Rental Ranchi",style:{width:"min(360px, 78vw)",height:"auto",display:"block"}}),i.jsx("span",{style:{width:"72px",height:"2px",backgroundColor:"#c2a05b",display:"block",transformOrigin:"center",transform:u?"scaleX(0)":"scaleX(1)",transition:"transform 0.45s ease"}})]})})};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),kg=(...o)=>o.filter((s,d,u)=>!!s&&s.trim()!==""&&u.indexOf(s)===d).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=x.forwardRef(({color:o="currentColor",size:s=24,strokeWidth:d=2,absoluteStrokeWidth:u,className:m="",children:h,iconNode:g,...v},j)=>x.createElement("svg",{ref:j,...Mb,width:s,height:s,stroke:o,strokeWidth:u?Number(d)*24/Number(s):d,className:kg("lucide",m),...v},[...g.map(([z,R])=>x.createElement(z,R)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=(o,s)=>{const d=x.forwardRef(({className:u,...m},h)=>x.createElement(_b,{ref:h,iconNode:s,className:kg(`lucide-${kb(o)}`,u),...m}));return d.displayName=`${o}`,d};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],Mg=be("Award",Hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],Lb=be("Calculator",Bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Gu=be("Camera",Ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],_g=be("Car",qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],bn=be("Check",Vb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Yb=be("ChevronDown",Ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Ou=be("ChevronLeft",Gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Xi=be("ChevronRight",Xb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Kb=be("CircleCheck",Qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Hg=be("Clock",Fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],$b=be("Copy",Zb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],Jb=be("Facebook",Wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],Qp=be("Film",Pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e1=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],Xu=be("Flower2",e1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["line",{x1:"3",x2:"15",y1:"22",y2:"22",key:"xegly4"}],["line",{x1:"4",x2:"14",y1:"9",y2:"9",key:"xcnuvu"}],["path",{d:"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18",key:"16j0yd"}],["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",key:"7cu91f"}]],a1=be("Fuel",t1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]],l1=be("Images",n1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],r1=be("Instagram",i1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],Bo=be("Mail",o1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Qi=be("MapPin",s1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],Lo=be("MessageCircle",c1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],d1=be("Navigation",u1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],Bg=be("Pause",f1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],Oo=be("Phone",h1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Qu=be("Play",m1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],g1=be("RotateCcw",p1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],Do=be("Search",y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Uo=be("ShieldCheck",x1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],b1=be("SkipBack",v1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],N1=be("SkipForward",w1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],C1=be("SlidersHorizontal",j1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],td=be("Sparkles",S1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],E1=be("Star",R1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],Lg=be("UserCheck",T1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ja=be("X",A1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],O1=be("Youtube",z1),D1="919334224111";function Ql(o,s){const d=s&&s.trim().length>0?s.trim():"[Date]",u=`Hi, I'd like to check availability for the ${o} for my wedding in Ranchi on ${d}`;return`https://wa.me/${D1}?text=${encodeURIComponent(u)}`}const Ut={since:"2002",title:"Operating in Ranchi Since 2002",weddingsServed:"1,400+ Royal Baraats & Vidaais",venues:["Kanke Road","Morabadi","Radisson Blu","Chanakya BNR"],summary:"Two decades of white-glove wedding transport curated specifically for Ranchi families, hotel porte-cochères, and heritage baraat routes across Jharkhand."},Fn={arrivalWindow:"30–45 minutes",title:"On-Time Muhurat & Standby Backup Guarantee",description:"Every reserved vehicle arrives 30–45 minutes before your scheduled muhurat or pickup time, freshly detailed and fuelled. During peak lagan dates, we maintain a standby luxury backup vehicle in Ranchi so an unexpected delay, traffic snag, or mechanical check never disrupts your ceremony."},Va={primary:"Ranchi City",outstation:["Jamshedpur","Dhanbad","Hazaribagh","Bokaro","Deoghar"],terms:"Base packages include local Ranchi city limits (Kanke Road, Morabadi, Bariatu, Doranda, Lalpur, and Hinoo). Outstation weddings to Jamshedpur, Dhanbad, Hazaribagh, Bokaro, and Deoghar incur transparent highway per-km charges, NHAI tolls, state/parking permits, and driver overnight allowance quoted in advance. Heritage vintage cars travel to outstation venues strictly via flatbed carrier."},Il=[{id:"booking-deposit",question:"How far in advance should I book, and what is the deposit policy?",answer:"For peak Jharkhand lagan seasons (November–February and April–May), we recommend reserving flagship models like the 1934 Crimson & Silver Open-Top Tourer or Audi A3 Cabriolet 60–90 days in advance. A 30% booking deposit locks your vehicle and muhurat slot; the remaining 70% is payable 48 hours before dispatch (or on-site prior to departure for approved bookings). We accept UPI, NEFT/RTGS bank transfer, and cash."},{id:"overtime-delays",question:"How are baraat, pheras, or vidaai delays billed?",answer:"We understand Indian wedding schedules shift organically. A 20-minute grace period is always extended beyond your base 8-hour (luxury) or 6-hour (vintage) window. Additional time is billed transparently per extra hour at the vehicle’s listed overtime rate (typically ₹4,000–₹14,000/hr depending on the model) plus extra kilometres only if you exceed the included distance allowance."},{id:"decoration-rules",question:"What floral decoration is included, and can we bring our own florist?",answer:"Every booking includes curated fresh floral bonnet styling and satin ribbons matched to your chosen vehicle. You are welcome to hire your wedding florist at zero extra surcharge provided they follow our paint-safe mounting rules: only soft cotton/satin ties, florist foam collars, or padded suction mounts are permitted. Harsh adhesive tape, cellophane glue, metal wire, or wet dye-bleeding garlands are strictly prohibited on luxury and vintage lacquer."},{id:"cancellation-rescheduling",question:"What is your cancellation and wedding-date rescheduling policy?",answer:"Cancellations made 30 or more days before the event receive a 100% deposit refund (or full credit note). Cancellations 15–29 days prior receive a 50% refund; within 14 days the deposit is non-refundable as the lagan date is held exclusively. One complimentary wedding-date reschedule is permitted up to 15 days prior to dispatch, subject to vehicle availability on the revised date."},{id:"chauffeur-policy",question:"Can we self-drive, or are all cars chauffeur-driven?",answer:"Every vehicle in our Ranchi fleet — both modern luxury and heritage vintage — is strictly chauffeur-driven to ensure safety, insurance compliance, and seamless venue valet coordination. Modern luxury chauffeurs arrive in formal tailored dark suits with white gloves; vintage concours chauffeurs wear classic ceremonial attire or traditional turbaned livery on request."},{id:"vintage-practicalities",question:"Are vintage cars practical for full-day travel and highways?",answer:"Heritage classics like the 1934 Crimson & Silver Open-Top Tourer are curated for ceremonial baraat entries, short venue transfers (up to 30–40 km locally), and pre-wedding photoshoots. Open-canopy vintage models travel at ceremonial speeds (20–35 km/h), do not have modern air-conditioning, and are staged to your venue gate via flatbed carrier. For longer routes or late-night vidaais, we recommend pairing a vintage arrival car with a modern AC flagship such as the Mercedes-Benz E-Class or Audi A3 Cabriolet."}],Du="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",k1=[{label:"ABOUT US",to:"/about"},{label:"FLEET",to:"/fleet"},{label:"CONVOY & DECOR",to:"/convoy"}],M1=[{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES",to:"/venues"},{label:"CONTACT",to:"/contact"}],_1=[{label:"ABOUT US",to:"/about"},{label:"FLEET",to:"/fleet"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES",to:"/venues"},{label:"VINTAGE FLEET",to:"/vintage"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"CONTACT",to:"/contact"}],H1=({invert:o=!1,searchOpen:s=!1,onOpenSearch:d})=>{const[u,m]=x.useState(!1),h=Et(),g=Ql("Royal Wedding Fleet");x.useEffect(()=>{m(!1)},[h.pathname,h.search]),x.useEffect(()=>{if(!u)return;const D=document.body.style.overflow;document.body.style.overflow="hidden";const _=H=>{H.key==="Escape"&&m(!1)};return window.addEventListener("keydown",_),()=>{document.body.style.overflow=D,window.removeEventListener("keydown",_)}},[u]);const v=D=>D==="/"?h.pathname==="/":D==="/fleet"?h.pathname==="/fleet"||h.pathname.startsWith("/car/"):h.pathname===D||h.pathname.startsWith(`${D}/`),j=s?"#ffffff":o?"#7C5F25":"#c2a05b",z=s?"#ffffff":o?"#133922":"#ffffff",R=s?"#133922":o?"#7C5F25":"#c2a05b",p=s?"#133922":o?"#7C5F25":"#c2a05b",E=o&&!s,V=!o&&!s;return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
        header.ds.wcr-ds-header {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 99;
        }
        header.ds.wcr-ds-header.has-scrim {
          background: linear-gradient(
            180deg,
            rgba(12, 27, 13, 0.82) 0%,
            rgba(12, 27, 13, 0.48) 65%,
            rgba(12, 27, 13, 0) 100%
          );
          padding-bottom: 18px;
        }
        header.ds.wcr-ds-header .wcr-ds-top {
          width: 100%;
          padding: 15px 40px;
          display: flex;
          flex-flow: row nowrap;
          justify-content: space-between;
          align-items: center;
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          letter-spacing: 1px;
          font-weight: 400;
          font-size: 1rem;
        }
        header.ds.wcr-ds-header .wcr-ds-phone {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        header.ds.wcr-ds-header .wcr-ds-phone .icon {
          margin-left: 0;
          padding-top: 0;
          display: inline-flex;
        }
        header.ds.wcr-ds-header .wcr-ds-phone .icon svg {
          height: 18px;
          width: 18px;
          stroke: currentColor;
        }
        header.ds.wcr-ds-header .wcr-ds-phone-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-left: 0;
          text-decoration: none;
          letter-spacing: 0.6px;
          transition: opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .wcr-ds-phone-link:hover {
          opacity: 0.8;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0;
          border: none;
          background: transparent;
          font-family: 'DINCondensed', sans-serif;
          font-size: 0.9rem;
          letter-spacing: 1.4px;
          line-height: 1;
          text-transform: uppercase;
          text-decoration: none;
          opacity: 0.85;
          transition: opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .wcr-ds-badge:hover {
          opacity: 1;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-utils {
          display: flex;
          align-items: center;
          gap: 18px;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper a.wcr-ds-util-link {
          font-family: 'DINCondensed', sans-serif;
          font-size: 1.1rem;
          letter-spacing: 0.9px;
          line-height: 1;
          text-transform: uppercase;
          text-decoration: none;
          margin-right: 0;
          padding: 6px 2px 4px;
          transition: opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper a.wcr-ds-util-link:hover {
          opacity: 0.78;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper .wcr-ds-search-btn {
          width: 30px;
          height: 30px;
          padding: 0;
          margin: 0;
          border: none;
          background: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease, opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper .wcr-ds-search-btn svg {
          stroke: currentColor;
          transform: none;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper .wcr-ds-search-btn:hover {
          transform: scale(1.08);
          opacity: 0.85;
        }
        header.ds.wcr-ds-header.invert .top,
        header.ds.wcr-ds-header.invert .top .phone .number {
          color: #7C5F25;
        }
        header.ds.wcr-ds-header.invert .top .phone .icon svg,
        header.ds.wcr-ds-header.invert .top .search-lang-wrapper .wcr-ds-search-btn svg {
          stroke: #7C5F25;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav {
          height: 128px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          column-gap: 36px;
          align-items: center;
          padding: 0 40px;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav .logo-wrapper {
          width: auto;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul {
          height: 100%;
          width: 100%;
          min-width: 0;
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-flow: row nowrap;
          align-items: center;
          gap: 34px;
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          letter-spacing: 1.1px;
          font-weight: 400;
          font-size: 1.1rem;
          text-transform: uppercase;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul.left {
          justify-content: flex-end;
          padding-right: 0;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul.right {
          justify-content: flex-start;
          padding-left: 0;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li {
          display: inline-flex;
          align-items: center;
          margin: 0;
          line-height: 1;
          white-space: nowrap;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li a {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          transition: color 0.3s ease;
          padding: 6px 0;
          border-top: 2px solid transparent;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li a:hover {
          color: var(--wcr-nav-hover) !important;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link {
          position: relative;
          top: 0;
          height: 132px;
          min-width: 264px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          text-decoration: none;
          transition: transform 0.3s ease;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link:hover {
          transform: scale(1.025);
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged {
          background-color: #152a16;
          border: 1px solid rgba(194, 160, 91, 0.55);
          padding: 10px 20px 6px;
          height: 126px;
          align-items: center;
          box-shadow: 0 10px 24px -6px rgba(21, 42, 22, 0.28);
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link img {
          height: 132px;
          width: auto;
          max-width: 264px;
          object-fit: contain;
          display: block;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged img {
          height: 100%;
          max-width: 100%;
        }

        /* Compact desktop spacing so labels never wrap or collide around 1025-1260px */
        @media only screen and (min-width: 1025px) and (max-width: 1260px) {
          header.ds.wcr-ds-header .wcr-ds-top {
            padding: 15px 28px;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav {
            height: 108px;
            column-gap: 24px;
            padding: 0 28px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link {
            height: 108px;
            min-width: 216px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged {
            height: 104px;
            padding: 8px 16px 4px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link img {
            height: 108px;
            max-width: 216px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged img {
            height: 100%;
            max-width: 100%;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav ul {
            font-size: 0.96rem;
            letter-spacing: 0.7px;
            gap: 22px;
          }
        }

        /* Mobile chrome (hidden on desktop) */
        .wcr-mb-topbar,
        .wcr-mb-curtain,
        .wcr-mb-nav-btn,
        .wcr-mb-quick-btn {
          display: none;
        }

        @media only screen and (max-width: 1024px) {
          .wcr-ds-header {
            display: none !important;
          }
          .wcr-mb-topbar {
            display: flex;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            justify-content: center;
            align-items: center;
            padding: 10px 16px 20px;
            background: linear-gradient(
              180deg,
              rgba(12, 27, 13, 0.72) 0%,
              rgba(12, 27, 13, 0.32) 55%,
              rgba(12, 27, 13, 0) 100%
            );
            z-index: 98;
            pointer-events: none;
          }
          .wcr-mb-topbar a {
            pointer-events: auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 44px;
            text-decoration: none;
          }
          .wcr-mb-topbar a.is-badged {
            background-color: #152a16;
            border: 1px solid rgba(194, 160, 91, 0.55);
            padding: 6px 14px;
            box-shadow: 0 10px 24px -8px rgba(21, 42, 22, 0.35);
          }
          .wcr-mb-topbar .wcr-mb-logo-link img,
          .wcr-mb-topbar img {
            height: 76px;
            width: auto;
            max-width: 220px;
            object-fit: contain;
            display: block;
          }

          .wcr-mb-curtain {
            display: block;
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            background-color: #152a16;
            z-index: 990;
            transform-origin: top center;
            transform: scaleY(0);
            pointer-events: none;
            visibility: hidden;
            transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1), visibility 0s linear 0.45s;
            overflow-y: auto;
          }
          .wcr-mb-curtain.open {
            transform: scaleY(1);
            pointer-events: auto;
            visibility: visible;
            transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1), visibility 0s linear 0s;
          }
          .wcr-mb-curtain-inner {
            min-height: 100%;
            width: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 28px 28px 110px;
            opacity: 0;
            transform: translateY(-16px);
            transition: opacity 0.3s ease 0.12s, transform 0.35s ease 0.12s;
          }
          .wcr-mb-curtain.open .wcr-mb-curtain-inner {
            opacity: 1;
            transform: translateY(0);
          }
          .wcr-mb-drawer-logo {
            display: flex;
            justify-content: center;
            margin-bottom: 22px;
          }
          .curtain__header .wcr-mb-drawer-logo img,
          .wcr-mb-drawer-logo img {
            height: 112px;
            width: auto;
            max-width: 250px;
            object-fit: contain;
          }
          .wcr-mb-contact-list {
            list-style: none;
            margin: 0 0 28px;
            padding: 0 0 22px;
            border-bottom: 1px solid rgba(194, 160, 91, 0.35);
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .wcr-mb-contact-list li {
            display: flex;
            align-items: center;
            gap: 12px;
            color: #ffffff;
            font-family: 'DINRegular', sans-serif;
            font-size: 0.9rem;
            letter-spacing: 0.2px;
          }
          .wcr-mb-contact-list a {
            color: #ffffff;
            text-decoration: none;
          }
          .wcr-mb-contact-list a:hover {
            color: #c2a05b;
          }
          .wcr-mb-links {
            list-style: none;
            margin: 0;
            padding: 0;
            text-align: right;
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .wcr-mb-links li a {
            font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
            font-size: clamp(1.85rem, 6.2vw, 2.35rem);
            line-height: 1.05;
            letter-spacing: 1.4px;
            text-transform: uppercase;
            text-decoration: none;
            transition: color 0.25s ease;
          }
          .wcr-mb-links li a:hover {
            color: #c2a05b !important;
          }

          /* Floating bottom-right menu toggle matching mygarage.dk button.nav-button */
          .wcr-mb-nav-btn {
            position: fixed;
            bottom: max(18px, env(safe-area-inset-bottom));
            right: 16px;
            width: 55px;
            height: 55px;
            border-radius: 50%;
            background-color: #152a16;
            border: 1px solid rgba(194, 160, 91, 0.55);
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            cursor: pointer;
            z-index: 995;
            padding: 0;
          }
          .wcr-mb-nav-btn .line {
            width: 25px;
            height: 2px;
            background-color: #c2a05b;
            margin: 3px 0;
            transition: all 0.35s cubic-bezier(0.9, 0, 0.33, 1);
          }
          .wcr-mb-nav-btn .line__1 {
            margin-top: 17px;
            transform-origin: left center;
          }
          .wcr-mb-nav-btn .line__2 {
            transform-origin: center;
          }
          .wcr-mb-nav-btn .line__3 {
            transform-origin: right center;
          }
          .wcr-mb-nav-btn.close .line__1 {
            transform: rotate(45deg) translate(2px, -3px);
          }
          .wcr-mb-nav-btn.close .line__2 {
            transform: rotate(-45deg);
          }
          .wcr-mb-nav-btn.close .line__3 {
            transform: rotate(45deg) translate(-2px, 3px);
          }

          /* Floating bottom-left quick button (WhatsApp normally, Search inside open drawer) */
          .wcr-mb-quick-btn {
            position: fixed;
            bottom: max(18px, env(safe-area-inset-bottom));
            left: 16px;
            width: 55px;
            height: 55px;
            border-radius: 50%;
            background-color: #152a16;
            border: 1px solid rgba(194, 160, 91, 0.55);
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
            display: flex;
            justify-content: center;
            align-items: center;
            color: #c2a05b;
            text-decoration: none;
            cursor: pointer;
            z-index: 995;
            padding: 0;
          }
          @media only screen and (max-width: 480px) {
            .wcr-mb-topbar .wcr-mb-logo-link img,
            .wcr-mb-topbar img {
              height: 70px;
            }
            button.nav-button.wcr-mb-nav-btn,
            .wcr-mb-quick-btn {
              width: 50px;
              height: 50px;
            }
            button.nav-button.wcr-mb-nav-btn .line {
              width: 22px;
            }
            button.nav-button.wcr-mb-nav-btn .line__1 {
              margin-top: 15px;
            }
          }
        }
      `}),i.jsxs("header",{className:`ds wcr-ds-header${o?" invert":""}${s?" search":""}${V?" has-scrim":""}`,children:[i.jsxs("div",{className:"top wcr-ds-top",style:{color:j},children:[i.jsxs("div",{className:"phone wcr-ds-phone",children:[i.jsxs("a",{href:"tel:+919334224111",className:"number wcr-ds-phone-link",style:{color:j},children:[i.jsx("span",{className:"icon",style:{marginLeft:0,paddingTop:0,display:"inline-flex"},children:i.jsx(Oo,{size:18,strokeWidth:1.8,color:j})}),i.jsx("span",{children:"+91 93342 24111"})]}),i.jsxs(J,{to:"/vintage",className:"wcr-ds-badge",style:{color:j},children:[i.jsx("span",{children:"EST. 2002"}),i.jsx("span",{style:{opacity:.65},children:"·"}),i.jsx("span",{children:"VINTAGE"})]})]}),i.jsxs("div",{className:"search-lang-wrapper wcr-ds-utils",children:[i.jsx(J,{to:"/stories",className:"wcr-ds-util-link",style:{color:v("/stories")?o&&!s?"#133922":"#ffffff":j,textDecoration:v("/stories")?"underline":"none"},children:"STORIES"}),i.jsx(J,{to:"/faq",className:"magasin__link wcr-ds-util-link",style:{color:v("/faq")?o&&!s?"#133922":"#ffffff":j,textDecoration:v("/faq")?"underline":"none"},children:"FAQ"}),i.jsx("a",{href:g,target:"_blank",rel:"noopener noreferrer",className:"shop__link wcr-ds-util-link",style:{color:j},children:"WHATSAPP"}),i.jsx("button",{type:"button",className:"search wcr-ds-search-btn",onClick:d,"aria-label":"Search fleet, venues, and FAQ",style:{color:j},children:i.jsx(Do,{size:20,strokeWidth:2,color:j})})]})]}),i.jsxs("nav",{className:"wcr-ds-nav","aria-label":"Primary navigation",children:[i.jsx("ul",{className:"left",children:k1.map(D=>{const _=v(D.to);return i.jsx("li",{children:i.jsx(J,{to:D.to,style:{color:_?p:z,"--wcr-nav-hover":R,borderBottom:_?`2px solid ${p}`:"2px solid transparent"},children:D.label})},D.to)})}),i.jsx("div",{className:"logo-wrapper",children:i.jsx(J,{to:"/",className:`wcr-ds-logo-link${E?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:i.jsx("img",{src:Du,alt:"Wedding Car Rental Ranchi"})})}),i.jsx("ul",{className:"right",children:M1.map(D=>{const _=v(D.to);return i.jsx("li",{children:i.jsx(J,{to:D.to,style:{color:_?p:z,"--wcr-nav-hover":R,borderBottom:_?`2px solid ${p}`:"2px solid transparent"},children:D.label})},D.to)})})]})]}),i.jsx("div",{className:"wcr-mb-topbar",children:i.jsx(J,{to:"/",className:`wcr-mb-logo-link${E&&!u?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:i.jsx("img",{src:Du,alt:"Wedding Car Rental Ranchi"})})}),i.jsx("div",{className:`curtain__header wcr-mb-curtain${u?" open":""}`,"aria-hidden":!u,children:i.jsxs("div",{className:"mb wcr-mb-curtain-inner",children:[i.jsxs("div",{children:[i.jsx("div",{className:"wcr-mb-drawer-logo",children:i.jsx(J,{to:"/",onClick:()=>m(!1),children:i.jsx("img",{src:Du,alt:"Wedding Car Rental Ranchi"})})}),i.jsxs("ul",{className:"wcr-mb-contact-list",children:[i.jsxs("li",{children:[i.jsx(Qi,{size:17,color:"#c2a05b",strokeWidth:1.8}),i.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),i.jsxs("li",{children:[i.jsx(Oo,{size:17,color:"#c2a05b",strokeWidth:1.8}),i.jsx("a",{href:"tel:+919334224111",children:"+91 93342 24111"})]}),i.jsxs("li",{children:[i.jsx(Bo,{size:17,color:"#c2a05b",strokeWidth:1.8}),i.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]})]})]}),i.jsx("nav",{"aria-label":"Mobile navigation",children:i.jsx("ul",{className:"wcr-mb-links",children:_1.map(D=>{const _=v(D.to);return i.jsx("li",{children:i.jsx(J,{to:D.to,onClick:()=>m(!1),style:{color:_?"#c2a05b":"#ffffff"},children:D.label})},D.to)})})})]})}),u?i.jsx("button",{type:"button",className:"cart-button wcr-mb-quick-btn","aria-label":"Open global search",onClick:()=>{m(!1),d()},children:i.jsx(Do,{size:22,color:"#c2a05b",strokeWidth:2})}):i.jsx("a",{href:g,target:"_blank",rel:"noopener noreferrer",className:"cart-button wcr-mb-quick-btn","aria-label":"Chat on WhatsApp",children:i.jsx(Lo,{size:22,color:"#c2a05b",strokeWidth:1.8})}),i.jsxs("button",{type:"button",className:`nav-button wcr-mb-nav-btn${u?" close":""}`,"aria-label":u?"Close navigation menu":"Open navigation menu","aria-expanded":u,onClick:()=>m(D=>!D),children:[i.jsx("span",{className:"line line__1"}),i.jsx("span",{className:"line line__2"}),i.jsx("span",{className:"line line__3"})]})]})},B1={slug:"audi-a3-cabriolet-red",name:"Audi A3 Cabriolet (Misano Red)",category:"luxury",year:"2019",chauffeurTier:"Open-Top Baraat Specialist",decorStyle:"White Baby’s Breath & Crimson Rose Ribbon",locationHub:"Lalpur, Ranchi",seating:"4 Guests (2+2 Open-Top)",rate:"₹28,000 / 8 hrs",baseRateInr:28e3,coverage:"Ranchi, Patratu Valley, Kanke, Morabadi",plateCode:"JH 01 WR 0018",badgeAccent:"OPEN-TOP CABRIOLET",reviews:[{quote:"With the black soft top folded down, our Patratu Valley pre-wedding shoot and Chanakya BNR baraat entry looked straight out of cinema.",author:"Rohan & Ananya Verma · Lalpur",rating:5},{quote:"The Misano Red paint and brushed-silver windshield frame popped against every marigold garland at Morabadi.",author:"Siddharth & Kavya · Kanke Road",rating:5}],trailerQuoteWords:["OPEN","SKY","CRIMSON","ENTRY"],description:"Finished in Misano Red Pearl Effect with a 2-door silhouette, black acoustic soft top, and signature brushed-silver A-pillar trim. The 8V Audi A3 Cabriolet lowers its roof in 18 seconds at up to 50 km/h—built for open-air groom entries, sunset Vidaai portraits, and Patratu Valley couple drives.",specs:[{label:"Powertrain",value:"1.4L TFSI Turbo · 7-Speed S tronic"},{label:"Roof System",value:"18-Sec Acoustic Black Soft Top"},{label:"Exterior Trim",value:"Misano Red & Brushed-Silver A-Pillar"},{label:"Garland Decor",value:"White Baby’s Breath & Satin Door Bows"},{label:"Cabin Amenity",value:"Dual-Zone Climate & Wind Deflector"}],highlights:[{category:"Open-Top Ceremonies",items:["Baraat Groom Entry","Patratu Valley Couple Drive"]},{category:"Convertible Craft",items:["18-Second Power Soft Top","Brushed-Aluminum Windshield Frame"]},{category:"Photography Ready",items:["Unobstructed 360° Portrait Angles","LED Daytime Running Signatures"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:4e3,extraKmRateInr:140,fuelIncluded:"Included within 80 km Ranchi city & Patratu Valley corridor",chauffeurIncluded:"Uniformed open-top ceremonial chauffeur with roof-operation protocol",floralDecorOptions:{included:"Delicate baby’s breath & crimson rose mirror/door-handle accents (bonnet kept clear for airflow)",customizable:"Custom rear-deck floral trail or monogrammed ribbon crest via partner florist (at actuals)"},convoyPackage:{title:"The Red-Carpet Convertible Duo",composition:"Audi A3 Cabriolet (Misano Red) + 1 Mercedes-Benz E-Class family escort",startingRateInr:62e3,note:"Pairs open-top couple photography with executive family transport across Ranchi venues."}},realEvents:[{id:"a3c-ev-1",title:"Open-Top Baraat Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",caption:"Misano Red Audi A3 Cabriolet staged top-down with brushed-silver A-pillar trim gleaming in afternoon light."},{id:"a3c-ev-2",title:"Patratu Valley Sunset Drive",venue:"Patratu Valley, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a3-cabriolet-red-2.jpg",caption:"Rear three-quarter angle along the hill ascent with wind deflector deployed."},{id:"a3c-ev-3",title:"Crimson Convertible Arrival Reel",venue:"Radisson Blu, Ranchi",kind:"clip",src:"/weddingrental/videos/audi-a3-cabriolet-red.mp4",caption:"Short convertible arrival reel showcasing crimson bodywork and open-top silhouette."}],carPng:"/weddingrental/cars/audi-a3-cabriolet-red.jpg",showcaseImg:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",galleryImages:["/weddingrental/showcase/audi-a3-cabriolet-red.jpg","/weddingrental/showcase/audi-a3-cabriolet-red-2.jpg","/weddingrental/showcase/audi-a3-cabriolet-red-3.jpg"]},L1={slug:"honda-civic-white",name:"Honda Civic (White)",category:"luxury",year:"2010",chauffeurTier:"Ceremonial Executive Chauffeur",decorStyle:"White Jasmine & Crimson Rose Bonnet Spray",locationHub:"Lalpur, Ranchi",seating:"4 Guests",rate:"₹12,000 / 8 hrs",baseRateInr:12e3,coverage:"Ranchi, Kanke, Doranda, Hatia",plateCode:"JH 01 WR 0808",badgeAccent:"TAFFETA WHITE SUNROOF",reviews:[{quote:"The pearl-white Civic looked spotless with fresh mogra garlands for our Lalpur baraat and Tilak ceremony.",author:"Rohit & Ananya Verma · Lalpur",rating:5},{quote:"Smooth i-VTEC ride, chilled cabin, and a punctual uniformed driver who navigated Main Road traffic effortlessly.",author:"Sandeep Tirkey · Doranda",rating:5}],trailerQuoteWords:["CRISP","WHITE","CIVIC","POISE"],description:"Iconic 8th-generation Honda Civic FD sedan finished in Taffeta White with an electric sunroof, dual-zone climate control, and sweeping aerodynamic silhouette. A refined, approachable luxury sedan for Ranchi baraats, ring ceremonies, and bridal Vidaai convoys.",specs:[{label:"Powertrain",value:"1.8L i-VTEC SOHC 16V"},{label:"Chauffeur",value:"Uniformed Ceremonial Driver"},{label:"Garland Decor",value:"Fresh Mogra & Crimson Rose Ribbon"},{label:"Roofline",value:"Electric Tilt & Slide Sunroof"},{label:"Cabin Amenity",value:"Ivory Leatherette & Dual-Zone AC"}],highlights:[{category:"Ranchi Ceremonies",items:["Lalpur & Morabadi Baraats","Ring Ceremony & Vidaai Escort"]},{category:"Protocol & Punctuality",items:["30-Min Early Staging","Ribbon & Garland Ready"]},{category:"Signature Finish",items:["Taffeta White Gloss Polish","Low-Sill Bridal Entry"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:1500,extraKmRateInr:45,fuelIncluded:"Included within 80 km Ranchi city & Lalpur hub limit",chauffeurIncluded:"Uniformed ceremonial chauffeur (fuel & parking included)",floralDecorOptions:{included:"Fresh white jasmine & crimson rose bonnet spray with satin door ribbons",customizable:"Full orchid V-garland & custom couple nameplate via approved florist (at actuals)"},convoyPackage:{title:"The White Sedan Escort",composition:"White Honda Civic lead + 2 matching white sedans for family & groomsmen",startingRateInr:32e3,note:"Coordinated convoy timing, matching floral ribbons & Ranchi venue staging."}},realEvents:[{id:"hcw-ev-1",title:"Sunset Reception Staging",venue:"Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/honda-civic-white.jpg",caption:"Taffeta White 8th-gen Civic FD staged clean for an evening reception arrival."},{id:"hcw-ev-2",title:"Baraat Front Profile",venue:"Lalpur, Ranchi",kind:"photo",src:"/weddingrental/showcase/honda-civic-white-2.jpg",caption:"Crisp front-quarter profile ready for floral bonnet ribbons."},{id:"hcw-ev-3",title:"City Procession Reel",venue:"Main Road, Ranchi",kind:"clip",src:"/weddingrental/videos/honda-civic-white.mp4",caption:"White sedan cruising smoothly through city avenues for wedding arrival."}],carPng:"/weddingrental/cars/honda-civic-white.jpg",showcaseImg:"/weddingrental/showcase/honda-civic-white.jpg",galleryImages:["/weddingrental/showcase/honda-civic-white.jpg","/weddingrental/showcase/honda-civic-white-2.jpg","/weddingrental/showcase/honda-civic-white-3.jpg","/weddingrental/showcase/honda-civic-white-4.jpg"]},U1={slug:"mercedes-e-class-white",name:"Mercedes-Benz E-Class",category:"luxury",year:"2015",chauffeurTier:"Executive Ceremonial Chauffeur",decorStyle:"Ivory Rose & White Orchid Bonnet Spray",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹18,000 / 8 hrs",baseRateInr:18e3,coverage:"Ranchi, Hatia, Namkum, Patratu Valley",plateCode:"JH 01 WR 2120",badgeAccent:"POLAR WHITE W212",reviews:[{quote:"The Polar White E-Class looked timeless outside Radisson Blu Ranchi—our floral bonnet spray popped against the two-slat sport grille.",author:"Rohan & Ananya Verma · Kanke Road",rating:5},{quote:"Spotless cabin, punctual uniformed chauffeur, and a smooth, quiet ride for our daughter’s Vidaai from Chanakya BNR.",author:"Prakash Narayan Sinha · Morabadi",rating:5}],trailerQuoteWords:["POLAR","WHITE","CEREMONIAL","POISE"],description:"Facelifted W212 Mercedes-Benz E-Class finished in Polar White with panoramic sunroof, LED Intelligent Light System, and the signature two-slat sport grille. Tailored for Ranchi baraat processions, hotel portico arrivals, and serene Vidaai departures.",specs:[{label:"Powertrain",value:"2.1L Turbocharged Diesel · 7G-TRONIC"},{label:"Chauffeur",value:"Uniformed Ceremonial Specialist"},{label:"Garland Decor",value:"Ivory Rose & White Orchid Bonnet Spray"},{label:"Roof & Grille",value:"Electric Sunroof & Two-Slat Sport Grille"},{label:"Cabin Amenity",value:"Artico Tan/Black Lounge & 3-Zone Climate"}],highlights:[{category:"Preferred Ranchi Venues",items:["Radisson Blu Main Portico","Chanakya BNR & Capitol Hill"]},{category:"Bridal & Groom Comfort",items:["Wide-Opening Rear Doors","Plush Acoustic Cabin Isolation"]},{category:"Baraat & Vidaai Ready",items:["30-Min Early Venue Staging","Fresh Floral Ribbon Anchors"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:2500,extraKmRateInr:95,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Uniformed ceremonial chauffeur with protocol & umbrella escort",floralDecorOptions:{included:"Fresh ivory rose & white orchid bonnet spray with satin door ribbons",customizable:"Custom marigold-and-jasmine baraat garland or pastel floral theme (at actuals)"},convoyPackage:{title:"The White Executive Convoy",composition:"White Mercedes-Benz E-Class bridal lead + White Honda Civic & Toyota Innova Crysta family escorts",startingRateInr:36e3,note:"Coordinated all-white arrival across Ranchi venues with synchronized route timing."}},realEvents:[{id:"eclass-ev-1",title:"Grand Portico Arrival",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-e-class-white.jpg",caption:"Polar White W212 E-Class staged for a sunlit bridal portico arrival."},{id:"eclass-ev-2",title:"Afternoon Baraat Lineup",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-e-class-white-3.jpg",caption:"Sunroof & two-slat sport grille detailing ready for floral garland dressing."},{id:"eclass-ev-3",title:"Chauffeur Drive Reel",venue:"Patratu Valley Approach, Ranchi",kind:"clip",src:"/weddingrental/videos/mercedes-e-class-white.mp4",caption:"Smooth chauffeur-driven cruise reel from the Mercedes-Benz cockpit."}],carPng:"/weddingrental/cars/mercedes-e-class-white.jpg",showcaseImg:"/weddingrental/showcase/mercedes-e-class-white.jpg",galleryImages:["/weddingrental/showcase/mercedes-e-class-white.jpg","/weddingrental/showcase/mercedes-e-class-white-2.jpg","/weddingrental/showcase/mercedes-e-class-white-3.jpg"]},q1={slug:"toyota-innova-crysta-white",name:"Toyota Innova Crysta (White)",category:"luxury",year:"2024",chauffeurTier:"Executive Family & Baraat Chauffeur",decorStyle:"Pearl Jasmine & Ivory Satin Ribbon",locationHub:"Kanke Road, Ranchi",seating:"7 Guests (Captain Seats)",rate:"₹14,500 / 8 hrs",baseRateInr:14500,coverage:"Ranchi, Patratu Valley, Ormanjhi, Namkum",plateCode:"JH 01 WR 0240",badgeAccent:"EXECUTIVE BARAAT MPV",reviews:[{quote:"Our elders and outstation guests travelled from Birsa Munda Airport to Chanakya BNR in total comfort — spotless Pearl White finish and punctual to the minute.",author:"Anirudh & Shreya Verma · Kanke Road",rating:5},{quote:"Plush captain seats kept everyone fresh through the entire Patratu Valley pre-wedding shoot and evening reception.",author:"Prashant Tiwary · Bariatu",rating:5}],trailerQuoteWords:["GRACE","FOR","EVERY","GUEST"],description:"Finished in Super White with a bold chrome-slat grille and silver roof rails, our Toyota Innova Crysta 2.4 Z is Ranchi’s most trusted luxury MPV for VIP family transfers, bridal party convoys, and airport-to-venue hospitality.",specs:[{label:"Powertrain",value:"2.4L Turbo Diesel · Smooth Highway Torque"},{label:"Seating Layout",value:"7-Seater with 2nd-Row Plush Captain Chairs"},{label:"Chauffeur",value:"Uniformed Ceremonial Route Specialist"},{label:"Garland Decor",value:"Fresh Jasmine & Ivory Satin Door Ribbons"},{label:"Cabin Amenity",value:"Dual-Zone Rear AC, Ambient Cabin & Chilled Water"}],highlights:[{category:"Ranchi Wedding Hospitality",items:["Birsa Munda Airport VIP Pickups","Chanakya BNR & Radisson Blu Convoy Support"]},{category:"Family Comfort & Space",items:["Wide-Opening Rear Doors for Lehengas","Generous Trousseau & Luggage Bay"]},{category:"Signature Finish",items:["Chrome-Slat Grille & Silver Roof Rails","Zero-Clutter Discreet Ceremonial Prep"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:1500,extraKmRateInr:32,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Uniformed executive wedding chauffeur (fuel & highway tolls within Ranchi included)",floralDecorOptions:{included:"Fresh pearl jasmine bonnet accent & ivory satin door ribbons",customizable:"Full marigold-rose garland or matching convoy ribbon set via approved florist (at actuals)"},convoyPackage:{title:"The Royal Family Escort Trio",composition:"3x Pearl White Toyota Innova Crysta 2.4 Z synchronized guest & family fleet",startingRateInr:39e3,note:"Coordinated airport-to-hotel shuttles and synchronized baraat arrival across Ranchi."}},realEvents:[{id:"ticw-ev-1",title:"VIP Family Convoy Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",caption:"Super White Innova Crysta 2.4 Z staged in front-quarter profile for bridal family arrival."},{id:"ticw-ev-2",title:"Side-Profile Ceremonial Lineup",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/toyota-innova-crysta-white-2.jpg",caption:"Silver roof rails, chrome beltline, and wide rear access ready for grand wedding attire."},{id:"ticw-ev-3",title:"Golden-Hour Convoy Rolling Clip",venue:"Patratu Valley & Kanke Road, Ranchi",kind:"clip",src:"/weddingrental/videos/toyota-innova-crysta-white.mp4",caption:"Smooth sunset rolling footage showcasing white luxury escort presence en route to the venue."}],carPng:"/weddingrental/cars/toyota-innova-crysta-white.jpg",showcaseImg:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",galleryImages:["/weddingrental/showcase/toyota-innova-crysta-white.jpg","/weddingrental/showcase/toyota-innova-crysta-white-2.jpg","/weddingrental/showcase/toyota-innova-crysta-white-3.jpg"]},V1={slug:"vintage-open-tourer-red",name:"1934 Crimson & Silver Open-Top Tourer",category:"vintage",year:"1934",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Crimson Rose, Ivory Satin & Brass-Lamp Garland",locationHub:"Kanke Road, Ranchi",seating:"3 Guests",rate:"₹65,000 / 6 hrs",baseRateInr:65e3,coverage:"Ranchi City, Morabadi, Kanke & Patratu Estates",plateCode:"JH 01 WR 1934",badgeAccent:"CRIMSON HERITAGE ROADSTER",reviews:[{quote:"The crimson coachwork, chrome radiator grille, and tan convertible top stole every frame of our Chanakya BNR baraat.",author:"Raghav & Ananya Verma · Kanke Road",rating:5},{quote:"Open-top sightlines made the groom’s entry unforgettable, and the wire-spoked wheels looked straight out of a 1930s film.",author:"Devendra Singh · Morabadi",rating:5}],trailerQuoteWords:["CRIMSON","CHROME","OPEN","GRANDEUR"],description:"Coachbuilt 1930s-era open-top vintage roadster finished in deep crimson red with brushed silver trim, a vertical chrome waterfall grille, whitewall wire-spoked wheels, and a tan folding soft top. Staged via flatbed for grand Ranchi baraat processions and golden-hour couple portraits.",specs:[{label:"Powertrain",value:"5.0L Straight-Eight Heritage Tourer"},{label:"Exterior",value:"Crimson Red & Silver Chrome Trim"},{label:"Soft Top",value:"Hand-Stitched Tan Canvas Canopy"},{label:"Garland Decor",value:"Fresh Crimson Rose & Ivory Silk Ribbon"},{label:"Transport",value:"Flatbed Staged to Venue Portico"}],highlights:[{category:"Coachwork Presence",items:["Crimson & Chrome Two-Tone Finish","Whitewall Wire-Spoked Wheels"]},{category:"Baraat Theatre",items:["Full Open-Top Canopy Sightlines","Dual Brass Trumpet Horns"]},{category:"Concierge Care",items:["Turbaned Heritage Chauffeur","Dedicated Mechanical Attendant"]}],packageBreakdown:{baseDurationKm:"6 hrs / 30 km (Local Baraat & Venue)",extraHourRateInr:1e4,extraKmRateInr:350,fuelIncluded:"Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)",chauffeurIncluded:"Turbaned heritage concours chauffeur + dedicated mechanical attendant",floralDecorOptions:{included:"Fresh crimson rose & marigold grille garland with paint-safe cotton ties",customizable:"Tan-and-ivory silk bonnet ribbons or rose-petal aisle staging (no adhesive tape on lacquer)"},convoyPackage:{title:"The Crimson Heritage & Modern Vidaai Pair",composition:"1934 Crimson & Silver Open-Top Tourer (baraat) + Mercedes-Benz E-Class (AC vidaai)",startingRateInr:112e3,note:"Combines open-top vintage baraat drama with whisper-quiet air-conditioned luxury for the late-night vidaai."}},realEvents:[{id:"votr-ev-1",title:"Crimson Roadster Baraat Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",caption:"Bright crimson body and silver chrome grille staged 40 minutes early beneath the portico."},{id:"votr-ev-2",title:"Chrome Grille & Whitewall Detail",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/vintage-open-tourer-red-2.jpg",caption:"Polished twin headlamps and vintage radiator crest ready for pre-baraat couple portraits."},{id:"votr-ev-3",title:"Open-Top Convertible Entry Reel",venue:"Radisson Blu, Ranchi",kind:"clip",src:"/weddingrental/videos/vintage-open-tourer-red.mp4",caption:"Rolling open-top red convertible arrival clip for wedding highlight reels."}],carPng:"/weddingrental/cars/vintage-open-tourer-red.jpg",showcaseImg:"/weddingrental/showcase/vintage-open-tourer-red.jpg",galleryImages:["/weddingrental/showcase/vintage-open-tourer-red.jpg","/weddingrental/showcase/vintage-open-tourer-red-2.jpg","/weddingrental/showcase/vintage-open-tourer-red-3.jpg"]},Ug=[U1,B1,L1,q1],qg=[V1],et=[...Ug,...qg];function Vg(o){return et.find(s=>s.slug===o)}function I1(o){const s=et.findIndex(d=>d.slug===o);return s===-1?et[0]:et[(s+1)%et.length]}const Y1=[{label:"All Wedding Cars (5)",to:"/fleet",keywords:"fleet all cars luxury vintage collection"},{label:"Royal Luxury Fleet",to:"/fleet",keywords:"luxury modern chauffeur sedan mpv convertible"},{label:"Heritage Vintage Fleet",to:"/vintage",keywords:"vintage classic heritage retro baraat"},{label:"Vintage Tourer",to:"/fleet?brand=Open-Top%20Tourer",keywords:"vintage open top tourer crimson red roadster"},{label:"Mercedes-Benz",to:"/fleet?brand=Mercedes-Benz",keywords:"mercedes benz e-class white sedan"},{label:"Audi Cabriolet",to:"/fleet?brand=Audi",keywords:"audi a3 cabriolet red convertible"},{label:"Honda Civic",to:"/fleet?brand=Honda",keywords:"honda civic white sedan"},{label:"Toyota Innova Crysta",to:"/fleet?brand=Toyota",keywords:"toyota innova crysta white mpv"},{label:"Convoy & Decor",to:"/convoy",keywords:"convoy decor flowers ribbon baraat escort"}],G1=["Vintage Tourer","Mercedes-Benz","Audi A3","Innova Crysta","Radisson Blu","Chanakya BNR"],X1=({isOpen:o,onClose:s})=>{const[d,u]=x.useState(""),m=x.useRef(null);x.useEffect(()=>{if(!o)return;const v=document.body.style.overflow;document.body.style.overflow="hidden";const j=window.setTimeout(()=>{var R;(R=m.current)==null||R.focus()},180),z=R=>{R.key==="Escape"&&s()};return window.addEventListener("keydown",z),()=>{document.body.style.overflow=v,window.clearTimeout(j),window.removeEventListener("keydown",z)}},[o,s]);const h=d.trim().toLowerCase(),g=x.useMemo(()=>{if(!h)return{cars:[],collections:[],venues:[],faqs:[],total:0};const v=et.filter(E=>[E.name,E.slug,E.category,E.year,E.locationHub,E.decorStyle,E.badgeAccent,E.description,E.rate,E.coverage].join(" ").toLowerCase().includes(h)),j=Y1.filter(E=>E.label.toLowerCase().includes(h)||E.keywords.toLowerCase().includes(h)),R=[...Ut.venues.map(E=>({label:E,meta:"Ranchi Flagship Venue",to:"/venues"})),{label:"Hotel Capitol Hill",meta:"Ranchi Venue",to:"/venues"},{label:"Gymkhana Club Ranchi",meta:"Ranchi Venue",to:"/venues"},{label:"Patratu Lake Resort",meta:"Destination Venue",to:"/venues"},...Va.outstation.map(E=>({label:E,meta:"Outstation Coverage",to:"/events"}))].filter(E=>E.label.toLowerCase().includes(h)||E.meta.toLowerCase().includes(h)),p=Il.filter(E=>E.question.toLowerCase().includes(h)||E.answer.toLowerCase().includes(h));return{cars:v,collections:j,venues:R,faqs:p,total:v.length+j.length+R.length+p.length}},[h]);return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
        .wcr-global-search {
          position: fixed;
          inset: 0;
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-flow: column;
          align-items: center;
          background-color: #c2a05b;
          color: #ffffff;
          z-index: 9990;
          transform: translateY(-110vh);
          transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1);
          overflow-y: auto;
          padding: 120px 24px 72px;
        }
        .wcr-global-search.active {
          transform: translateY(0);
        }
        .wcr-global-search .wcr-gs-close {
          position: fixed;
          top: 38px;
          left: 50%;
          transform: translateX(-50%);
          width: 48px;
          height: 48px;
          border: none;
          background: none;
          color: #ffffff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.25s ease, transform 0.25s ease;
          z-index: 2;
        }
        .wcr-global-search .wcr-gs-close:hover {
          color: #133922;
          transform: translateX(-50%) scale(1.08);
        }
        .wcr-global-search .wcr-gs-inner {
          width: 100%;
          max-width: 960px;
          margin-top: 14vh;
          transform: none !important;
          transition: margin-top 0.35s ease;
        }
        .wcr-global-search .wcr-gs-inner.has-query {
          margin-top: 16px;
          transform: none !important;
        }
        .wcr-global-search .wcr-gs-input-row {
          width: 100%;
          max-width: 680px;
          margin: 0 auto;
          border-bottom: 2px solid #ffffff;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 8px 4px 12px;
        }
        .wcr-global-search .wcr-gs-input {
          width: 100%;
          background: none;
          border: none;
          outline: none;
          color: #ffffff;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: clamp(1.4rem, 3vw, 2.2rem);
          letter-spacing: 1px;
          padding: 8px 0;
        }
        .wcr-global-search .wcr-gs-input::placeholder {
          color: rgba(255, 255, 255, 0.88);
        }
        .wcr-global-search .wcr-gs-clear {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2px solid #ffffff;
          background: none;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          cursor: pointer;
          transition: border-color 0.25s ease, color 0.25s ease;
        }
        .wcr-global-search .wcr-gs-clear:hover {
          border-color: #133922;
          color: #133922;
        }
        .wcr-global-search .wcr-gs-chips {
          margin: 30px auto 0;
          max-width: 680px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }
        .wcr-global-search .wcr-gs-chip {
          background-color: #152a16;
          border: 1px solid #152a16;
          color: #ffffff;
          font-family: 'DINMediumCondensed', sans-serif;
          font-size: 0.95rem;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 8px 16px;
          cursor: pointer;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .wcr-global-search .wcr-gs-chip:hover {
          background-color: #133922;
          border-color: #c2a05b;
          color: #ffffff;
        }
        .wcr-global-search .wcr-gs-results {
          margin-top: 48px;
          display: flex;
          flex-direction: column;
          gap: 36px;
        }
        .wcr-global-search .wcr-gs-group h4 {
          color: #133922;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.4rem;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          text-align: center;
          margin: 0 0 18px;
        }
        .wcr-global-search .wcr-gs-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
        }
        .wcr-global-search .wcr-gs-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 14px 24px;
          border: 1px solid #ffffff;
          color: #ffffff;
          text-decoration: none;
          min-width: 190px;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .wcr-global-search .wcr-gs-link:hover {
          background-color: #152a16;
          border-color: #152a16;
          color: #ffffff;
          text-decoration: none;
        }
        .wcr-global-search .wcr-gs-link strong {
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          font-weight: 600;
        }
        .wcr-global-search .wcr-gs-link span {
          font-family: 'DINLight', sans-serif;
          font-size: 0.85rem;
          opacity: 0.9;
          margin-top: 4px;
        }
        @media only screen and (max-width: 767px) {
          .wcr-global-search {
            padding: 96px 18px 56px;
          }
          .wcr-global-search .wcr-gs-close {
            top: 22px;
          }
          .wcr-global-search .wcr-gs-inner {
            margin-top: 10vh;
          }
          .wcr-global-search .wcr-gs-link {
            width: 100%;
          }
        }
      `}),i.jsxs("div",{className:`global-search wcr-global-search${o?" active":""}`,role:"dialog","aria-modal":"true","aria-label":"Global Fleet and Venue Search","aria-hidden":!o,children:[i.jsx("button",{type:"button",className:"close wcr-gs-close","aria-label":"Close search overlay",onClick:s,children:i.jsx(ja,{size:36,strokeWidth:1.6})}),i.jsxs("div",{className:`wrapper wcr-gs-inner${h?" match has-query":""}`,children:[i.jsxs("div",{className:"input-wrapper wcr-gs-input-row",children:[i.jsx(Do,{size:26,strokeWidth:2,color:"#ffffff","aria-hidden":"true"}),i.jsx("input",{ref:m,type:"text",className:"wcr-gs-input",value:d,onChange:v=>u(v.target.value),placeholder:"Search fleet, marques, Ranchi venues, FAQ...","aria-label":"Search fleet, marques, Ranchi venues, and FAQ"}),d&&i.jsx("button",{type:"button",className:"clear wcr-gs-clear","aria-label":"Clear search query",onClick:()=>{var v;u(""),(v=m.current)==null||v.focus()},children:i.jsx(ja,{size:14,strokeWidth:2.4})})]}),!h&&i.jsx("div",{className:"wcr-gs-chips","aria-label":"Popular searches",children:G1.map(v=>i.jsx("button",{type:"button",className:"wcr-gs-chip",onClick:()=>{var j;u(v),(j=m.current)==null||j.focus()},children:v},v))}),h&&i.jsx("div",{className:"results wcr-gs-results",children:g.total===0?i.jsxs("div",{style:{textAlign:"center",padding:"24px 0"},children:[i.jsxs("h4",{style:{color:"#133922",fontFamily:"'DINBoldCondensed', sans-serif",fontSize:"1.6rem",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"12px"},children:["No direct matches for “",d.trim(),"”"]}),i.jsx("p",{style:{color:"#ffffff",marginBottom:"24px"},children:"Explore our complete chauffeur-driven fleet or contact our Ranchi concierge directly."}),i.jsxs(J,{to:"/fleet",className:"wcr-gs-link",onClick:s,style:{display:"inline-flex"},children:[i.jsx("strong",{children:"Browse Full Wedding Fleet"}),i.jsx("span",{children:"12 Luxury & Vintage Cars"})]})]}):i.jsxs(i.Fragment,{children:[g.cars.length>0&&i.jsxs("div",{className:"wcr-gs-group",children:[i.jsxs("h4",{children:["Wedding Fleet (",g.cars.length,")"]}),i.jsx("ul",{className:"wcr-gs-list",children:g.cars.map(v=>i.jsx("li",{children:i.jsxs(J,{to:`/car/${v.slug}`,className:"wcr-gs-link",onClick:s,children:[i.jsx("strong",{children:v.name}),i.jsxs("span",{children:[v.year," · ",v.rate]})]})},v.slug))})]}),g.collections.length>0&&i.jsxs("div",{className:"wcr-gs-group",children:[i.jsx("h4",{children:"Collections & Marques"}),i.jsx("ul",{className:"wcr-gs-list",children:g.collections.map(v=>i.jsx("li",{children:i.jsxs(J,{to:v.to,className:"wcr-gs-link",onClick:s,children:[i.jsx("strong",{children:v.label}),i.jsx("span",{children:"Explore Collection"})]})},v.label))})]}),g.venues.length>0&&i.jsxs("div",{className:"wcr-gs-group",children:[i.jsx("h4",{children:"Ranchi Venues & Coverage"}),i.jsx("ul",{className:"wcr-gs-list",children:g.venues.map(v=>i.jsx("li",{children:i.jsxs(J,{to:v.to,className:"wcr-gs-link",onClick:s,children:[i.jsx("strong",{children:v.label}),i.jsx("span",{children:v.meta})]})},`${v.label}-${v.meta}`))})]}),g.faqs.length>0&&i.jsxs("div",{className:"wcr-gs-group",children:[i.jsx("h4",{children:"FAQ & Policies"}),i.jsx("ul",{className:"wcr-gs-list",children:g.faqs.map(v=>i.jsx("li",{children:i.jsxs(J,{to:"/faq",className:"wcr-gs-link",onClick:s,style:{maxWidth:"340px"},children:[i.jsx("strong",{children:v.question}),i.jsx("span",{children:"Read full policy answer"})]})},v.id))})]})]})})]})]})]})},Na="/weddingrental/",We={company:"WEDDING CAR RENTAL RANCHI",address:"Kanke Road, Ranchi 834008, Jharkhand",phone:"+91 93342 24111",phoneHref:"tel:+919334224111",email:"concierge@weddingcarranchi.in",regNote:"EST. 2002 · 1,400+ WEDDINGS",hoursWeekday:"Mon – Sun: 08:00 – 21:00",hoursPeak:"Peak Lagan Season: 24/7 Dispatch",hoursNote:"Advance showroom viewings at Kanke Road by appointment."},Kp=[{name:"Vintage Tourer",brandFilter:"Open-Top Tourer",subtitle:"1934 Crimson & Silver Roadster"},{name:"Mercedes-Benz",brandFilter:"Mercedes-Benz",subtitle:"E-Class Polar White"},{name:"Audi",brandFilter:"Audi",subtitle:"A3 Cabriolet Misano Red"},{name:"Honda",brandFilter:"Honda",subtitle:"Civic Taffeta White"},{name:"Toyota",brandFilter:"Toyota",subtitle:"Innova Crysta White"}],Fp=[{src:`${Na}showcase/vintage-open-tourer-red.jpg`,title:"Crimson Heritage Baraat",subtitle:"1934 Open-Top Tourer · Chanakya BNR"},{src:`${Na}showcase/mercedes-e-class-white.jpg`,title:"Polar White Executive Poise",subtitle:"Mercedes-Benz E-Class · Radisson Blu"},{src:`${Na}showcase/audi-a3-cabriolet-red.jpg`,title:"Open-Sky Evening Theatre",subtitle:"Misano Red A3 Cabriolet · Patratu Valley"},{src:`${Na}showcase/honda-civic-white.jpg`,title:"Crisp Ceremonial Arrivals",subtitle:"Taffeta White Civic · Capitol Hill"},{src:`${Na}showcase/toyota-innova-crysta-white.jpg`,title:"VIP Family & Elder Comfort",subtitle:"Super White Innova Crysta · Kanke Road"}],Ig=[{name:"Radisson Blu Ranchi",category:"Preferred Venue",description:"Synchronized porte-cochère staging and valet coordination for 400+ guest receptions.",slug:"radisson-blu-ranchi"},{name:"Chanakya BNR Hotel",category:"Preferred Venue",description:"Heritage driveway choreography for Mercedes-Benz, Audi Cabriolet, and vintage open-top baraats.",slug:"chanakya-bnr-hotel"},{name:"Capitol Hill",category:"Preferred Venue",description:"Timed evening arrivals beneath the main portico with discreet waiting bays for standby units.",slug:"capitol-hill"},{name:"Kanke Road Estates",category:"Private Estates",description:"Direct dispatch from our flagship Kanke Road garage to Jade Square and private farmhouse lawns.",slug:"kanke-road-estates"},{name:"Morabadi Ground",category:"Grand Lawns",description:"Full multi-car convoy pacing and route-pilot escort across Ranchi’s largest wedding venues.",slug:"morabadi-ground"},{name:"Chauffeur Atelier",category:"Service Division",description:"In-house grooming and ceremonial etiquette academy for tuxedoed and turbaned protocol drivers.",slug:"chauffeur-atelier"},{name:"Floral & Ribbon Studio",category:"Service Division",description:"Paint-safe orchid, jasmine, and marigold bonnet styling using cotton ties and padded mounts.",slug:"floral-ribbon-studio"},{name:"Standby Backup Unit",category:"Service Division",description:"Dedicated peak-lagan reserve vehicle stationed in Ranchi so no muhurat window is ever missed.",slug:"standby-backup-unit"},{name:"Outstation Concierge",category:"Service Division",description:"Transparent highway dispatch and flatbed vintage transport to Jamshedpur, Dhanbad, and Bokaro.",slug:"outstation-concierge"},{name:"Heritage Restoration",category:"Service Division",description:"Concours-level mechanical care, brass polishing, and pre-event cooling checks for classics.",slug:"heritage-restoration"},{name:"Baraat Escort Fleet",category:"Service Division",description:"Matched Mercedes-Benz, Honda Civic, and Toyota Innova Crysta support vehicles coordinated with band timing.",slug:"baraat-escort-fleet"},{name:"VIP Airport Transfers",category:"Service Division",description:"Birsa Munda Airport tarmac-to-hotel pickups for bridal families, dignitaries, and outstation guests.",slug:"vip-airport-transfers"}],ku=[{id:"story-chanakya-vintage",year:"2025",title:"Crimson Chrome Arrival Beneath the Portico",venue:"Chanakya BNR Hotel, Ranchi",carName:"1934 Crimson & Silver Open-Top Tourer",excerpt:"Dressed in fresh crimson roses and ivory satin, our open-top vintage roadster arrived 40 minutes early for Raghav and Ananya’s twilight baraat.",image:`${Na}showcase/vintage-open-tourer-red.jpg`},{id:"story-patratu-a3",year:"2025",title:"Open-Sky Sunset Over the Patratu Ridge",venue:"Patratu Lake Resort",carName:"Audi A3 Cabriolet (Misano Red)",excerpt:"With the acoustic soft top folded down, the Misano Red A3 Cabriolet glided along Patratu Valley for golden-hour couple portraits.",image:`${Na}showcase/audi-a3-cabriolet-red.jpg`},{id:"story-radisson-eclass",year:"2024",title:"Polar White Poise at Radisson Blu",venue:"Radisson Blu, Ranchi",carName:"Mercedes-Benz E-Class",excerpt:"Finished in Polar White with fresh orchid bonnet sprays, the W212 E-Class anchored a serene midnight Vidaai from the main portico.",image:`${Na}showcase/mercedes-e-class-white.jpg`},{id:"story-capitol-civic",year:"2024",title:"Crisp Taffeta White Reception Arrival",venue:"Hotel Capitol Hill, Ranchi",carName:"Honda Civic (White)",excerpt:"Paired with fresh mogra garlands and a uniformed ceremonial driver, our Taffeta White Civic delivered effortless Lalpur-to-Main Road poise.",image:`${Na}showcase/honda-civic-white.jpg`},{id:"story-kanke-innova",year:"2024",title:"VIP Family & Elder Comfort on Kanke Road",venue:"Kanke Road Estates, Ranchi",carName:"Toyota Innova Crysta (White)",excerpt:"Captain-chair comfort and coordinated airport-to-estate shuttles kept parents and outstation elders fresh through every wedding ritual.",image:`${Na}showcase/toyota-innova-crysta-white.jpg`}],mt={url:"https://www.weddingcarrentalranchi.com",name:"Wedding Car Rental Ranchi",telephone:"+919334224111",email:We.email,foundingYear:"2002",priceRange:"₹12,000 – ₹65,000+",address:{streetAddress:"Kanke Road",addressLocality:"Ranchi",addressRegion:"JH",postalCode:"834008",addressCountry:"IN"},geo:{latitude:"23.3958",longitude:"85.3248"},defaultImage:"https://www.weddingcarrentalranchi.com/showcase/vintage-open-tourer-red.jpg"};function Yl(o){if(!o||o==="/")return`${mt.url}/`;const s=o.startsWith("/")?o:`/${o}`;return`${mt.url}${s}`}const Q1={"/":{title:"Wedding Car Rental Ranchi — Luxury & Vintage Chauffeur Fleet (From ₹12,000)",description:"Chauffeur-driven luxury & 1934 vintage wedding cars in Ranchi since 2002. Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic & Innova Crysta for Baraat & Vidaai. Call +91 93342 24111.",keywords:"wedding car rental ranchi, luxury wedding car ranchi, vintage car rental ranchi, baraat car hire ranchi, mercedes wedding car ranchi, audi cabriolet wedding ranchi",canonicalPath:"/",breadcrumbs:[{name:"Home",path:"/"}]},"/fleet":{title:"Wedding Car Fleet in Ranchi — Mercedes, Audi, Civic & Vintage | WCR Ranchi",description:"Browse our chauffeur-driven wedding fleet in Ranchi: Mercedes-Benz E-Class (₹18,000), Audi A3 Cabriolet (₹28,000), 1934 Open-Top Tourer (₹65,000), Honda Civic & Innova Crysta.",keywords:"wedding car fleet ranchi, luxury car hire ranchi price, mercedes e class wedding ranchi, audi a3 cabriolet ranchi, innova crysta wedding ranchi",canonicalPath:"/fleet",breadcrumbs:[{name:"Home",path:"/"},{name:"Wedding Fleet",path:"/fleet"}]},"/vintage":{title:"Vintage Wedding Car Rental Ranchi — 1934 Open-Top Tourer | WCR Ranchi",description:"Premier Vintage Wedding Car Rental Ranchi featuring our 1934 Crimson & Silver Open-Top Tourer. Flatbed-staged for royal Baraat entries, Kanke Road & Morabadi shoots with uniformed chauffeur & floral styling. ₹65,000 / 6 hrs.",keywords:"vintage wedding car rental ranchi, vintage wedding car ranchi, 1934 vintage car rental ranchi, open top baraat car ranchi, classic wedding car jharkhand, royal baraat car ranchi",canonicalPath:"/vintage",breadcrumbs:[{name:"Home",path:"/"},{name:"Vintage Collection",path:"/vintage"}]},"/convoy":{title:"Wedding Convoy & Baraat Escort Packages in Ranchi | WCR Ranchi",description:"Coordinated multi-car wedding convoys in Ranchi: Crimson Heritage Convoy, White Executive Convoy, Red Carpet Convertible Duo & Royal Family Escort Trios.",keywords:"wedding convoy ranchi, baraat car convoy jharkhand, multi car wedding rental ranchi, vip family escort cars ranchi",canonicalPath:"/convoy",breadcrumbs:[{name:"Home",path:"/"},{name:"Convoy Packages",path:"/convoy"}]},"/events":{title:"Baraat, Vidaai & Pre-Wedding Car Packages in Ranchi | WCR Ranchi",description:"Curated chauffeur-driven wedding car packages for Baraat grand entries, Bridal Vidaai, pre-wedding cinema shoots at Patratu Valley, and VIP airport transfers in Ranchi.",keywords:"baraat car rental ranchi, vidaai car hire ranchi, pre wedding shoot car ranchi, birsa munda airport wedding transfer",canonicalPath:"/events",breadcrumbs:[{name:"Home",path:"/"},{name:"Events & Occasions",path:"/events"}]},"/venues":{title:"Wedding Car Rental Kanke Road Ranchi — Radisson Blu, Chanakya BNR & Morabadi Venues",description:"Trusted wedding car rental on Kanke Road, Radisson Blu Ranchi, Chanakya BNR, Capitol Hill & Morabadi grounds. Seamless baraat staging, floral decor & outstation Jharkhand wedding coverage.",keywords:"wedding car rental kanke road ranchi, radisson blu ranchi wedding car, chanakya bnr wedding car, morabadi wedding car rental, kanke road wedding car rental, jharkhand outstation wedding car",canonicalPath:"/venues",breadcrumbs:[{name:"Home",path:"/"},{name:"Venues & Coverage",path:"/venues"}]},"/stories":{title:"Real Ranchi Wedding Stories & Baraat Chronicles | WCR Ranchi",description:"Explore real Ranchi & Patratu Valley wedding dispatches featuring our 1934 Open-Top Tourer, Mercedes-Benz E-Class, Audi A3 Cabriolet, and executive fleet.",keywords:"ranchi wedding car reviews, real baraat stories ranchi, luxury wedding fleet showcase jharkhand",canonicalPath:"/stories",breadcrumbs:[{name:"Home",path:"/"},{name:"Wedding Stories",path:"/stories"}]},"/about":{title:"About Wedding Car Rental Ranchi — Serving Jharkhand Since 2002",description:"Operating on Kanke Road, Ranchi since 2002 with 1,400+ weddings served. Learn about our standby backup guarantee, paint-safe floral studio & white-glove chauffeurs.",keywords:"about wedding car rental ranchi, kanke road wedding cars, trusted wedding car hire ranchi",canonicalPath:"/about",breadcrumbs:[{name:"Home",path:"/"},{name:"About Us",path:"/about"}]},"/faq":{title:"Wedding Car Rental Ranchi FAQ — Deposits, Overtime, Decor & Chauffeurs",description:"Answers to common questions on booking deposits, muhurat grace periods, paint-safe floral decoration rules, cancellation policy, and vintage car staging in Ranchi.",keywords:"wedding car rental faq ranchi, wedding car deposit policy, baraat car decoration rules",canonicalPath:"/faq",breadcrumbs:[{name:"Home",path:"/"},{name:"FAQ",path:"/faq"}]},"/contact":{title:"Book Wedding Car in Ranchi — Call +91 93342 24111 | WCR Ranchi",description:"Reserve your luxury or vintage wedding car in Ranchi. Visit Kanke Road, Ranchi 834008, call +91 93342 24111, or message WhatsApp concierge for instant lagan date availability.",keywords:"book wedding car ranchi, wedding car rental ranchi phone number, kanke road car rental contact",canonicalPath:"/contact",breadcrumbs:[{name:"Home",path:"/"},{name:"Contact & Booking",path:"/contact"}]},"/wedding-car-rental-jamshedpur":{title:"Wedding Car Rental in Jamshedpur — Luxury & Vintage Chauffeur Fleet | WCR Ranchi",description:"Chauffeur-driven Mercedes-Benz E-Class, Audi A3 Cabriolet, 1934 Vintage Open-Top Tourer, Honda Civic & Innova Crysta dispatched to Jamshedpur (Bistupur, Sakchi, Sonari, Telco) from Ranchi. Call +91 93342 24111.",keywords:"wedding car rental jamshedpur, luxury wedding car jamshedpur, vintage wedding car jamshedpur, mercedes wedding car jamshedpur, baraat car hire jamshedpur, jharkhand outstation wedding car",canonicalPath:"/wedding-car-rental-jamshedpur",breadcrumbs:[{name:"Home",path:"/"},{name:"Venues & Coverage",path:"/venues"},{name:"Jamshedpur Wedding Car Rental",path:"/wedding-car-rental-jamshedpur"}]},"/wedding-car-rental-dhanbad":{title:"Wedding Car Rental in Dhanbad — Luxury & Vintage Chauffeur Fleet | WCR Ranchi",description:"Book chauffeur-driven Mercedes-Benz E-Class, Audi A3 Cabriolet, 1934 Vintage Open-Top Tourer & executive wedding cars for Dhanbad (Bank More, Saraidhela, Hirapur, Wedlock Greens). Call +91 93342 24111.",keywords:"wedding car rental dhanbad, luxury wedding car dhanbad, vintage wedding car dhanbad, mercedes wedding car dhanbad, baraat car hire dhanbad, jharkhand outstation wedding car",canonicalPath:"/wedding-car-rental-dhanbad",breadcrumbs:[{name:"Home",path:"/"},{name:"Venues & Coverage",path:"/venues"},{name:"Dhanbad Wedding Car Rental",path:"/wedding-car-rental-dhanbad"}]},"/legal/terms":{title:"Terms & Booking Policies — Wedding Car Rental Ranchi",description:"Booking deposit, overtime billing, cancellation, and chauffeur terms for Wedding Car Rental Ranchi.",keywords:"wedding car rental terms ranchi, booking policy",canonicalPath:"/legal/terms",breadcrumbs:[{name:"Home",path:"/"},{name:"Terms & Policies",path:"/legal/terms"}]},"/legal/privacy":{title:"Privacy Policy — Wedding Car Rental Ranchi",description:"How Wedding Car Rental Ranchi handles inquiry details, wedding dates, and guest privacy.",keywords:"privacy policy wedding car rental ranchi",canonicalPath:"/legal/privacy",breadcrumbs:[{name:"Home",path:"/"},{name:"Privacy Policy",path:"/legal/privacy"}]},"/legal/consent":{title:"Inquiry Consent — Wedding Car Rental Ranchi",description:"Communication and WhatsApp concierge consent details for Wedding Car Rental Ranchi.",keywords:"inquiry consent wedding car rental ranchi",canonicalPath:"/legal/consent",breadcrumbs:[{name:"Home",path:"/"},{name:"Inquiry Consent",path:"/legal/consent"}]},"/legal/sitemap":{title:"HTML Sitemap — Wedding Car Rental Ranchi",description:"Complete directory of wedding car pages, fleet vehicles, convoy packages, and venue guides in Ranchi.",keywords:"sitemap wedding car rental ranchi",canonicalPath:"/legal/sitemap",breadcrumbs:[{name:"Home",path:"/"},{name:"Sitemap",path:"/legal/sitemap"}]},"/legal/hours":{title:"Opening Hours & Lagan Dispatch — Wedding Car Rental Ranchi",description:"Showroom appointment hours at Kanke Road, Ranchi and 24/7 peak lagan season dispatch schedule.",keywords:"opening hours wedding car rental ranchi",canonicalPath:"/legal/hours",breadcrumbs:[{name:"Home",path:"/"},{name:"Opening Hours",path:"/legal/hours"}]}},K1={"audi-a3-cabriolet-red":{title:"Audi Cabriolet Wedding Car Rental in Ranchi — Audi A3/A5 Convertible (₹28,000) | WCR Ranchi",description:"Book Audi Cabriolet Wedding Car Rental in Ranchi with our Misano Red Audi A3/A5 Convertible class open-top cabriolet. 8 hrs / 80 km chauffeur-driven package with floral styling for Baraat & Patratu Valley shoots. ₹28,000. Call +91 93342 24111.",keywords:"audi cabriolet wedding car rental in ranchi, audi cabriolet wedding car ranchi, audi a3/a5 convertible, audi a3 convertible ranchi, audi a5 convertible wedding car ranchi, audi a3 cabriolet wedding car ranchi, open top wedding car ranchi"},"mercedes-e-class-white":{title:"Mercedes Wedding Car Rental Ranchi — E-Class Chauffeur Hire (₹18,000) | WCR Ranchi",description:"Book Mercedes Wedding Car Rental Ranchi with our Polar White Mercedes-Benz E-Class (W212). Uniformed ceremonial chauffeur, ivory floral bonnet spray & Radisson Blu / Kanke Road staging. ₹18,000 / 8 hrs. Call +91 93342 24111.",keywords:"mercedes wedding car rental ranchi, mercedes wedding car ranchi, mercedes e class wedding ranchi, polar white mercedes ranchi, luxury wedding car ranchi"}};function F1(o){const s=`/car/${o.slug}`,d=K1[o.slug];return{title:(d==null?void 0:d.title)??`${o.name} Wedding Car Rental in Ranchi (${o.rate}) | WCR Ranchi`,description:(d==null?void 0:d.description)??`Rent ${o.name} with chauffeur & floral styling in Ranchi for ${o.rate}. ${o.seating}, ${o.coverage}. Book now at +91 93342 24111.`,keywords:(d==null?void 0:d.keywords)??`${o.name.toLowerCase()} wedding car ranchi, ${o.name.toLowerCase()} rental ranchi, wedding car hire ranchi`,canonicalPath:s,image:`${mt.url}/${o.showcaseImg.replace(/^\//,"")}`,breadcrumbs:[{name:"Home",path:"/"},{name:"Fleet",path:"/fleet"},{name:o.name,path:s}]}}function Mu(){return{"@context":"https://schema.org","@type":["AutoRental","LocalBusiness"],"@id":`${mt.url}/#business`,name:mt.name,url:`${mt.url}/`,telephone:mt.telephone,email:mt.email,foundingDate:mt.foundingYear,priceRange:mt.priceRange,currenciesAccepted:"INR",paymentAccepted:"UPI, Bank Transfer, Cash",image:mt.defaultImage,description:"Chauffeur-driven luxury and 1934 heritage vintage wedding car rentals in Ranchi and across Jharkhand since 2002.",address:{"@type":"PostalAddress",...mt.address},geo:{"@type":"GeoCoordinates",latitude:mt.geo.latitude,longitude:mt.geo.longitude},areaServed:[{"@type":"City",name:"Ranchi"},...Va.outstation.map(o=>({"@type":"City",name:o})),{"@type":"State",name:"Jharkhand"}],openingHoursSpecification:[{"@type":"OpeningHoursSpecification",dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],opens:"08:00",closes:"21:00"}],hasOfferCatalog:{"@type":"OfferCatalog",name:"Ranchi Wedding Car Fleet",itemListElement:et.map(o=>({"@type":"Offer",name:o.name,url:Yl(`/car/${o.slug}`),priceCurrency:"INR",price:o.baseRateInr,availability:"https://schema.org/InStock"}))}}}function Zp(o){return{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:o.map((s,d)=>({"@type":"ListItem",position:d+1,name:s.name,item:Yl(s.path)}))}}function $p(o){return{"@context":"https://schema.org","@type":"Service",name:o.name,description:o.description,url:Yl(o.path),provider:{"@id":`${mt.url}/#business`},areaServed:[{"@type":"City",name:"Ranchi"},...Va.outstation.map(s=>({"@type":"City",name:s}))]}}function Z1(o){return{"@context":"https://schema.org","@type":"Product",name:`${o.name} — Chauffeur-Driven Wedding Rental`,description:o.description,image:`${mt.url}/${o.showcaseImg.replace(/^\//,"")}`,url:Yl(`/car/${o.slug}`),brand:{"@type":"Brand",name:o.name.split(" ")[0]},offers:{"@type":"Offer",url:Yl(`/car/${o.slug}`),priceCurrency:"INR",price:o.baseRateInr,availability:"https://schema.org/InStock",areaServed:{"@type":"City",name:"Ranchi"}}}}function $1(){return{"@context":"https://schema.org","@type":"FAQPage",mainEntity:Il.map(o=>({"@type":"Question",name:o.question,acceptedAnswer:{"@type":"Answer",text:o.answer}}))}}function ia(o,s,d){let u=document.head.querySelector(`meta[${o}="${s}"]`);u||(u=document.createElement("meta"),u.setAttribute(o,s),document.head.appendChild(u)),u.setAttribute("content",d)}function W1(o){let s=document.head.querySelector('link[rel="canonical"]');s||(s=document.createElement("link"),s.setAttribute("rel","canonical"),document.head.appendChild(s)),s.setAttribute("href",o)}function J1(o){if(o.startsWith("/car/")){const d=o.slice(5),u=Vg(d);if(u){const m=F1(u),h=[Mu(),Z1(u),$p({name:m.title,description:m.description,path:m.canonicalPath})];return m.breadcrumbs&&h.push(Zp(m.breadcrumbs)),{meta:m,schemas:h}}}const s=Q1[o];if(s){const d=[Mu()];return s.breadcrumbs&&d.push(Zp(s.breadcrumbs)),o==="/faq"&&d.push($1()),(o==="/convoy"||o==="/events"||o==="/venues"||o==="/wedding-car-rental-jamshedpur"||o==="/wedding-car-rental-dhanbad")&&d.push($p({name:s.title,description:s.description,path:o})),{meta:s,schemas:d}}return{meta:{title:"Page Not Found — Wedding Car Rental Ranchi",description:"Explore our chauffeur-driven luxury and vintage wedding car fleet in Ranchi.",keywords:"wedding car rental ranchi",canonicalPath:o,noindex:!0},schemas:[Mu()]}}const P1=()=>{const{pathname:o}=Et();return x.useEffect(()=>{const{meta:s,schemas:d}=J1(o),u=Yl(s.canonicalPath),m=s.image??mt.defaultImage;document.title=s.title,W1(u),ia("name","description",s.description),ia("name","keywords",s.keywords),ia("name","robots",s.noindex?"noindex, follow":"index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"),ia("property","og:title",s.title),ia("property","og:description",s.description),ia("property","og:url",u),ia("property","og:image",m),ia("property","og:type",s.ogType??"website"),ia("name","twitter:title",s.title),ia("name","twitter:description",s.description),ia("name","twitter:image",m),document.head.querySelectorAll('script[data-wcr-jsonld="true"]').forEach(h=>h.remove()),d.forEach(h=>{const g=document.createElement("script");g.type="application/ld+json",g.dataset.wcrJsonld="true",g.textContent=JSON.stringify(h),document.head.appendChild(g)})},[o]),null},ad=({car:o,className:s=""})=>{const d=o.badgeAccent||(o.category==="luxury"?"Royal Luxury":"Heritage Vintage");return i.jsx("article",{className:`car-card ${s}`.trim(),children:i.jsxs(J,{to:`/car/${o.slug}`,className:"wrapper",style:{display:"block",textDecoration:"none",background:"#f2eee7",color:"#133922",boxShadow:"0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"},children:[i.jsx("div",{className:"image",style:{position:"relative",paddingBottom:"66%",overflow:"hidden",backgroundColor:"#dad6cc"},children:i.jsx("img",{src:o.showcaseImg,alt:`${o.name} — chauffeur-driven wedding car in Ranchi`,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}})}),i.jsxs("div",{className:"info",style:{padding:"22px 20px 28px",textAlign:"center",textTransform:"uppercase"},children:[i.jsx("h4",{className:"make-model",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"clamp(1.02rem, 1.25vw, 1.22rem)",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",margin:"0 0 6px",textWrap:"balance"},children:o.name}),i.jsx("h4",{className:"variant",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"0.96rem",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",minHeight:"15px",margin:0,opacity:.85},children:d}),i.jsxs("div",{className:"misc",style:{padding:"16px 0 18px",fontFamily:"DINLight, sans-serif",fontSize:"0.92rem",lineHeight:"1.3em",letterSpacing:"0.04em",color:"#133922"},children:[o.year," · ",o.packageBreakdown.baseDurationKm]}),i.jsx("div",{className:"price",children:i.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.56rem",lineHeight:"0.95em",letterSpacing:"1px",color:"#7C5F25",margin:0},children:o.rate})})]})]})})},e2=["Kanke Road, Ranchi","Morabadi, Ranchi","Radisson Blu Ranchi","Chanakya BNR Hotel","Hotel Capitol Hill","Gymkhana Club Ranchi","Patratu Lake Resort","Bariatu, Ranchi","Doranda, Ranchi","Lalpur, Ranchi","Hinoo, Ranchi",...Va.outstation];function Wp(o){if(!o)return et[0].name;const s=o.trim().toLowerCase(),d=et.find(u=>u.name.toLowerCase()===s||u.slug.toLowerCase()===s);return d?d.name:et[0].name}function t2(o){const s=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o.trim());if(!s)return null;const d=Number(s[1]),u=Number(s[2]),m=Number(s[3]);if(u<1||u>12||m<1||m>31)return null;const h=new Date(d,u-1,m);return h.getFullYear()!==d||h.getMonth()!==u-1||h.getDate()!==m?null:h}function Jp(o){const s=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o.trim());return s?`${s[3]}/${s[2]}/${s[1]}`:o}const Wt=({preselectedCar:o,id:s})=>{const d=x.useMemo(()=>{const Q=new Date;return new Date(Q.getFullYear(),Q.getMonth(),Q.getDate())},[]),u=x.useMemo(()=>{const Q=d.getFullYear(),le=String(d.getMonth()+1).padStart(2,"0"),ve=String(d.getDate()).padStart(2,"0");return`${Q}-${le}-${ve}`},[d]),[m,h]=x.useState(""),[g,v]=x.useState(""),[j,z]=x.useState(()=>Wp(o)),[R,p]=x.useState(""),[E,V]=x.useState(!0),[D,_]=x.useState({}),[H,Y]=x.useState(null),$=x.useRef(null),B=x.useRef(null),[G,ne]=x.useState(!1),[xe,U]=x.useState(!1);x.useEffect(()=>{o&&z(Wp(o))},[o]),x.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){ne(!0),U(!0);return}const le=new IntersectionObserver(ve=>{ve.forEach(Ue=>{Ue.isIntersecting&&(Ue.target===$.current?(ne(!0),le.unobserve(Ue.target)):Ue.target===B.current&&(U(!0),le.unobserve(Ue.target)))})},{threshold:.14});return $.current&&le.observe($.current),B.current&&le.observe(B.current),()=>le.disconnect()},[]);const F=()=>{const Q={},le=t2(m);return m.trim()?le?le<d&&(Q.weddingDate="Please choose today or a future wedding date."):Q.weddingDate="Please choose a valid wedding date.":Q.weddingDate="Please select your wedding date.",g.trim().length<2&&(Q.pickupArea="Please enter pickup area or Ranchi venue."),R.replace(/\D/g,"").length<10&&(Q.phone="Enter a valid 10-digit phone or WhatsApp number."),E||(Q.consent="Please confirm consent so our concierge can contact you."),Q},fe=Q=>{Q.preventDefault();const le=F();if(_(le),Object.keys(le).length>0){Y(null);return}const ve=Jp(m),Ue=Ql(j,ve),Je=encodeURIComponent(` | Pickup: ${g.trim()} | Phone: ${R.trim()}`),ze=`${Ue}${Je}`;Y(ze)};return i.jsxs("section",{id:s,className:"page-bottom wcr-contact-band",style:{padding:"95px 0 60px",backgroundColor:"#152a16",color:"#ffffff",overflowX:"clip"},children:[i.jsx("style",{children:`
        section.page-bottom.wcr-contact-band .wcr-cb-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
          gap: 64px;
          align-items: start;
        }
        section.page-bottom.wcr-contact-band h2 {
          color: #c2a05b;
          font-family: 'DINCondensed', sans-serif;
          font-size: clamp(2.4rem, 4.2vw, 4rem);
          line-height: 0.95em;
          letter-spacing: 0.28rem;
          text-transform: uppercase;
          text-align: left;
          margin: 0 0 28px;
          text-wrap: balance;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-info {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-intro {
          color: rgba(255, 255, 255, 0.88);
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
          line-height: 1.65;
          max-width: 440px;
          margin: 0 0 36px;
          text-align: left;
          text-wrap: pretty;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-info .contact {
          width: 100%;
          margin-top: 0;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-info h4 {
          color: #ffffff;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.35rem;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          text-align: left;
          margin: 0 0 22px;
          text-wrap: balance;
        }
        section.page-bottom.wcr-contact-band ul.wcr-cb-icons {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 14px;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li {
          display: grid;
          grid-template-columns: 24px 1fr;
          align-items: start;
          column-gap: 14px;
          margin: 0;
          color: #ffffff;
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
          line-height: 1.5;
          text-align: left;
          text-wrap: pretty;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li span:first-child,
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li span.icon {
          width: 24px;
          min-width: 24px;
          margin: 2px 0 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #c2a05b;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li span:nth-child(2),
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li a {
          margin-left: 0;
          color: #ffffff;
          text-align: left;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li a {
          text-decoration: none;
          transition: color 0.25s ease;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li a:hover {
          color: #c2a05b;
          text-decoration: underline;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-field {
          position: relative;
          margin-bottom: 18px;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-field.error::after {
          display: none !important;
          content: none !important;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-label {
          display: block;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: 0.92rem;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #c2a05b;
          margin-bottom: 2px;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-input,
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select {
          width: 100%;
          min-height: 52px;
          background: transparent;
          border: none;
          border-bottom: 2px solid #ffffff;
          border-radius: 0;
          padding: 12px 0 12px;
          margin-bottom: 0;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: 1.12rem;
          letter-spacing: 0.5px;
          text-transform: none;
          color: #ffffff;
          outline: none;
          transition: border-color 0.25s ease;
          color-scheme: dark;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-input:focus,
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select:focus {
          border-bottom-color: #c2a05b;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-input::placeholder {
          color: rgba(255, 255, 255, 0.72);
          text-transform: none;
          opacity: 1;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select {
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          padding-right: 26px;
          background-image: linear-gradient(45deg, transparent 50%, #c2a05b 50%),
                            linear-gradient(135deg, #c2a05b 50%, transparent 50%);
          background-position: calc(100% - 14px) calc(50% + 1px),
                               calc(100% - 8px) calc(50% + 1px);
          background-size: 6px 6px, 6px 6px;
          background-repeat: no-repeat;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select option,
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select optgroup {
          background-color: #152a16;
          color: #ffffff;
          text-transform: none;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-error {
          display: block;
          color: #f3c68c;
          font-family: 'DINRegular', sans-serif;
          font-size: 0.82rem;
          margin-top: 6px;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-consent {
          border: none;
          margin: 14px 0 0;
          padding: 0;
          display: flex;
          flex-direction: column;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-consent label {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 44px;
          cursor: pointer;
          color: rgba(255, 255, 255, 0.92);
          font-family: 'DINLight', sans-serif;
          font-size: 0.92rem;
          padding: 10px 0;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-consent input[type='checkbox'] {
          width: 18px;
          height: 18px;
          accent-color: #c2a05b;
          cursor: pointer;
          flex-shrink: 0;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .submit.wcr-cb-actions {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 16px;
          padding-top: 22px;
          flex-wrap: wrap;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .submit.wcr-cb-actions::after {
          display: none;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .submit .wcr-cb-submit {
          float: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-success {
          margin-top: 24px;
          padding: 18px 20px;
          border: 1px solid #c2a05b;
          background-color: rgba(12, 33, 13, 0.72);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-success-head {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #c2a05b;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }
        @media only screen and (max-width: 991px) {
          section.page-bottom.wcr-contact-band .wcr-cb-container {
            grid-template-columns: 1fr;
            gap: 48px;
            padding: 0 22px;
          }
          section.page-bottom.wcr-contact-band .form-wrapper {
            padding-top: 0;
          }
        }
        @media only screen and (max-width: 767px) {
          section.page-bottom.wcr-contact-band h2,
          section.page-bottom.wcr-contact-band .wcr-cb-info h4 {
            text-align: center;
          }
          section.page-bottom.wcr-contact-band .wcr-cb-info {
            align-items: center;
            text-align: center;
          }
          section.page-bottom.wcr-contact-band .wcr-cb-intro {
            margin: 0 auto 36px;
            text-align: center;
          }
          section.page-bottom.wcr-contact-band ul.wcr-cb-icons {
            width: fit-content;
            max-width: 100%;
            margin: 0 auto;
          }
          section.page-bottom.wcr-contact-band .form-wrapper .submit.wcr-cb-actions {
            justify-content: center;
          }
        }
      `}),i.jsxs("div",{className:"wcr-cb-container",children:[i.jsxs("div",{ref:$,className:`contact-info wcr-cb-info mg-slide-left${G?" is-visible":""}`,children:[i.jsx("h2",{children:"CONTACT US"}),i.jsxs("p",{className:"wcr-cb-intro",children:["Reserve a chauffeur-driven luxury flagship or heritage vintage classic for your baraat, reception, or pre-wedding shoot across Ranchi and Jharkhand. Peak lagan dates fill"," ","early."]}),i.jsxs("div",{className:"contact",children:[i.jsx("h4",{children:"WEDDING CAR RENTAL RANCHI"}),i.jsxs("ul",{className:"icons wcr-cb-icons",children:[i.jsxs("li",{className:"address",children:[i.jsx("span",{className:"icon","aria-hidden":"true",children:i.jsx(Qi,{size:20,strokeWidth:1.8})}),i.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),i.jsxs("li",{className:"phone",children:[i.jsx("span",{className:"icon","aria-hidden":"true",children:i.jsx(Oo,{size:20,strokeWidth:1.8})}),i.jsx("a",{href:"tel:+919334224111",children:"+91 93342 24111"})]}),i.jsxs("li",{className:"email",children:[i.jsx("span",{className:"icon","aria-hidden":"true",children:i.jsx(Bo,{size:20,strokeWidth:1.8})}),i.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]}),i.jsxs("li",{children:[i.jsx("span",{className:"icon","aria-hidden":"true",children:i.jsx(Mg,{size:20,strokeWidth:1.8})}),i.jsx("span",{children:Ut.title})]}),i.jsxs("li",{children:[i.jsx("span",{className:"icon","aria-hidden":"true",children:i.jsx(d1,{size:20,strokeWidth:1.8})}),i.jsxs("span",{children:["Service: Ranchi & All"," ","Jharkhand"]})]})]})]})]}),i.jsxs("div",{ref:B,className:`form-wrapper mg-slide-right${xe?" is-visible":""}`,children:[i.jsx("h2",{style:{marginBottom:"22px"},children:"CHECK AVAILABILITY"}),i.jsxs("form",{onSubmit:fe,noValidate:!0,children:[i.jsxs("div",{className:`field wcr-cb-field${D.weddingDate?" error":""}`,children:[i.jsx("label",{htmlFor:"wcr-inquiry-date",className:"wcr-cb-label",children:"Wedding Date"}),i.jsx("input",{id:"wcr-inquiry-date",type:"date",min:u,autoComplete:"off",className:"wcr-cb-input",value:m,onChange:Q=>{h(Q.target.value),D.weddingDate&&_(le=>({...le,weddingDate:""}))},"aria-invalid":!!D.weddingDate,required:!0}),D.weddingDate&&i.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.weddingDate})]}),i.jsxs("div",{className:`field wcr-cb-field${D.pickupArea?" error":""}`,children:[i.jsx("label",{htmlFor:"wcr-inquiry-venue",className:"wcr-cb-label",children:"Pickup Area / Venue"}),i.jsx("input",{id:"wcr-inquiry-venue",type:"text",list:"wcr-ranchi-venues",className:"wcr-cb-input",placeholder:"e.g. Radisson Blu, Chanakya BNR, Kanke Road",value:g,onChange:Q=>{v(Q.target.value),D.pickupArea&&_(le=>({...le,pickupArea:""}))},"aria-invalid":!!D.pickupArea,required:!0}),i.jsx("datalist",{id:"wcr-ranchi-venues",children:e2.map(Q=>i.jsx("option",{value:Q},Q))}),D.pickupArea&&i.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.pickupArea})]}),i.jsxs("div",{className:"field wcr-cb-field",children:[i.jsx("label",{htmlFor:"wcr-inquiry-car",className:"wcr-cb-label",children:"Selected Car"}),i.jsxs("select",{id:"wcr-inquiry-car",className:"wcr-cb-select",value:j,onChange:Q=>z(Q.target.value),children:[i.jsx("optgroup",{label:"Royal Luxury Fleet",children:Ug.map(Q=>i.jsxs("option",{value:Q.name,children:[Q.name," — ",Q.rate]},Q.slug))}),i.jsx("optgroup",{label:"Heritage Vintage Fleet",children:qg.map(Q=>i.jsxs("option",{value:Q.name,children:[Q.name," — ",Q.rate]},Q.slug))})]})]}),i.jsxs("div",{className:`field wcr-cb-field${D.phone?" error":""}`,children:[i.jsx("label",{htmlFor:"wcr-inquiry-phone",className:"wcr-cb-label",children:"Phone / WhatsApp Number"}),i.jsx("input",{id:"wcr-inquiry-phone",type:"tel",inputMode:"tel",autoComplete:"tel",className:"wcr-cb-input",placeholder:"+91 93342 XXXXX",value:R,onChange:Q=>{p(Q.target.value),D.phone&&_(le=>({...le,phone:""}))},"aria-invalid":!!D.phone,required:!0}),D.phone&&i.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.phone})]}),i.jsxs("fieldset",{name:"interestgroup_field",className:"wcr-cb-consent",children:[i.jsxs("label",{htmlFor:"wcr-inquiry-consent",children:[i.jsx("input",{id:"wcr-inquiry-consent",type:"checkbox",checked:E,onChange:Q=>{V(Q.target.checked),D.consent&&_(le=>({...le,consent:""}))}}),i.jsx("span",{children:"Yes, please contact me regarding availability."})]}),D.consent&&i.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.consent})]}),i.jsx("div",{className:"submit wcr-cb-actions",children:i.jsxs("button",{type:"submit",className:"button stroke gold wcr-cb-submit",children:["CHECK AVAILABILITY",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]}),H&&i.jsxs("div",{className:"wcr-cb-success",role:"status","aria-live":"polite",children:[i.jsxs("div",{className:"wcr-cb-success-head",children:[i.jsx(Kb,{size:20}),i.jsx("span",{children:"Availability Request Ready"})]}),i.jsxs("p",{style:{margin:0,fontSize:"0.92rem",color:"rgba(255,255,255,0.9)",textWrap:"pretty"},children:[j," for ",i.jsx("strong",{children:Jp(m)})," at"," ",i.jsx("strong",{children:g.trim()}),". Tap below to send directly to our Ranchi WhatsApp concierge for instant"," ","confirmation."]}),i.jsx("div",{children:i.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{display:"inline-flex",alignItems:"center",gap:"8px"},children:["SEND ON WHATSAPP",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})]})]})]})},a2="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",n2="/weddingrental/logo/wcr-ranchi-heritage-atelier-mark-burgundy.svg",l2=[{label:"PRIVACY POLICY",to:"/legal/privacy"},{label:"CONSENT",to:"/legal/consent"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"HERITAGE",to:"/about"},{label:"TERMS & POLICIES",to:"/legal/terms"},{label:"SITEMAP",to:"/legal/sitemap"}],i2=["UPI","BANK TRANSFER","CASH","VISA / MASTERCARD"],Jt=()=>{const o=Ql("Royal Wedding Fleet");return i.jsxs("footer",{className:"wcr-footer",style:{backgroundColor:"#152a16",position:"relative",overflow:"hidden",color:"#ffffff"},children:[i.jsx("style",{children:`
        .wcr-footer .wcr-ft-top {
          padding-bottom: 52px;
          position: relative;
        }
        .wcr-footer .wcr-ft-top::before {
          content: '';
          display: block;
          height: 2px;
          width: 100%;
          background-color: #c2a05b;
          margin-bottom: 56px;
        }
        .wcr-footer .wcr-ft-logo {
          text-align: center;
        }
        .wcr-footer .wcr-ft-logo a {
          display: inline-block;
        }
        footer.wcr-footer .wcr-ft-top .wcr-ft-logo img {
          height: 144px;
          width: auto;
          display: block;
          margin: 0 auto;
        }
        .wcr-footer .wcr-ft-nav {
          text-align: center;
        }
        .wcr-footer .wcr-ft-nav ul {
          margin: 34px 0 0;
          padding: 0 20px;
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px 32px;
          font-family: 'DINCondensed', sans-serif;
          font-size: 1.15rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .wcr-footer .wcr-ft-nav ul li a {
          color: #c2a05b;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .wcr-footer .wcr-ft-nav ul li a:hover {
          color: #ffffff;
          text-decoration: none;
        }
        .wcr-footer .wcr-ft-payments {
          margin: 28px auto 0;
          padding: 0 20px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 10px 14px;
        }
        .wcr-footer .wcr-ft-payment-badge {
          display: inline-flex;
          align-items: center;
          padding: 6px 14px 5px;
          border: 1px solid rgba(194, 160, 91, 0.45);
          background-color: rgba(12, 33, 13, 0.55);
          color: rgba(255, 255, 255, 0.88);
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          font-size: 0.82rem;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }
        footer.wcr-footer .wcr-ft-bottom {
          position: relative;
          max-width: 1240px;
          margin: 0 auto;
          padding: 58px 32px 72px;
          display: flex;
          flex-flow: row nowrap;
          gap: 32px;
          z-index: 2;
        }
        footer.wcr-footer .wcr-ft-bottom::before {
          display: none !important;
          content: none !important;
        }
        footer.wcr-footer .wcr-ft-divider {
          height: 2px;
          max-width: 1240px;
          width: calc(100% - 64px);
          margin: 0 auto;
          background-color: #c2a05b;
        }
        footer.wcr-footer .wcr-ft-bottom h4 {
          color: #c2a05b;
          font-family: 'DINCondensed', 'DINBoldCondensed', sans-serif;
          font-size: 1.45rem;
          line-height: 1;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          margin: 0 0 24px;
          text-wrap: balance;
        }
        footer.wcr-footer .wcr-ft-left {
          width: 50%;
          margin: 0;
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        footer.wcr-footer .bottom .left ul.icons.wcr-ft-socials {
          list-style: none;
          margin: 0 auto 26px;
          padding: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
        }
        footer.wcr-footer .bottom .left ul.icons.wcr-ft-socials li {
          margin: 0;
          height: 44px;
          width: 44px;
          display: flex;
          flex-flow: row;
          justify-content: center;
          align-items: center;
        }
        footer.wcr-footer .bottom .left ul.icons.wcr-ft-socials li a {
          color: #ffffff;
          width: 44px;
          height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        footer.wcr-footer .wcr-ft-socials li svg path {
          fill: none;
        }
        footer.wcr-footer .wcr-ft-socials a:hover {
          color: #c2a05b;
          transform: translateY(-2px);
        }
        footer.wcr-footer .wcr-ft-right {
          width: 50%;
          margin: 0;
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        footer.wcr-footer .wcr-ft-hours p {
          margin: 0 0 8px;
          color: rgba(255, 255, 255, 0.9);
          font-family: 'DINLight', sans-serif;
          font-size: 0.95rem;
          line-height: 1.6;
          text-wrap: pretty;
        }
        footer.wcr-footer .wcr-ft-hours .wcr-ft-hours-note {
          max-width: 340px;
          margin: 10px auto 0;
          opacity: 0.85;
          text-wrap: pretty;
        }
        footer.wcr-footer .wcr-ft-hours strong {
          color: #c2a05b;
          font-family: 'DINMediumCondensed', sans-serif;
          font-weight: 500;
          letter-spacing: 0.6px;
          text-transform: none;
        }
        footer.wcr-footer .wcr-ft-watermark {
          position: absolute;
          right: -95px;
          bottom: -110px;
          width: min(440px, 52vw);
          height: auto;
          pointer-events: none;
          user-select: none;
          z-index: 1;
          opacity: 0.07;
        }
        footer.wcr-footer .wcr-ft-copyright {
          position: relative;
          z-index: 2;
          border-top: 1px solid rgba(194, 160, 91, 0.22);
          padding: 18px 24px 26px;
          text-align: center;
          color: rgba(255, 255, 255, 0.85);
          font-family: 'DINLight', sans-serif;
          font-size: 0.82rem;
          letter-spacing: 0.6px;
          text-wrap: pretty;
        }
        @media only screen and (max-width: 1024px) {
          footer.wcr-footer .wcr-ft-copyright {
            padding: 18px 24px calc(96px + env(safe-area-inset-bottom));
          }
        }
        @media only screen and (max-width: 767px) {
          footer.wcr-footer .wcr-ft-divider {
            width: calc(100% - 40px);
          }
          footer.wcr-footer .wcr-ft-top .wcr-ft-logo img {
            height: 112px;
          }
          footer.wcr-footer .wcr-ft-nav ul {
            gap: 10px 20px;
            font-size: 1.05rem;
          }
          footer.wcr-footer .wcr-ft-bottom {
            flex-direction: column;
            padding: 48px 20px 44px;
            gap: 42px;
            text-align: center;
          }
          footer.wcr-footer .wcr-ft-left {
            width: 100%;
            margin: 0;
            padding: 0;
            order: 2;
          }
          footer.wcr-footer .wcr-ft-socials {
            margin: 0 auto 20px;
            justify-content: center;
          }
          footer.wcr-footer .wcr-ft-right {
            width: 100%;
            margin: 0;
            padding: 0;
            order: 1;
          }
          footer.wcr-footer .wcr-ft-watermark {
            width: 260px;
            right: -95px;
            bottom: -110px;
            opacity: 0.05;
          }
        }
      `}),i.jsxs("div",{className:"top wcr-ft-top",children:[i.jsx("div",{className:"logo-wrapper wcr-ft-logo",children:i.jsx(J,{to:"/","aria-label":"Wedding Car Rental Ranchi Home",children:i.jsx("img",{src:a2,alt:"Wedding Car Rental Ranchi"})})}),i.jsx("nav",{className:"wcr-ft-nav","aria-label":"Footer navigation",children:i.jsx("ul",{children:l2.map(s=>i.jsx("li",{children:i.jsx(J,{to:s.to,children:s.label})},s.to))})}),i.jsx("div",{className:"wcr-ft-payments","aria-label":"Accepted payment methods",children:i2.map(s=>i.jsx("span",{className:"wcr-ft-payment-badge",children:s},s))})]}),i.jsx("div",{className:"wcr-ft-divider","aria-hidden":"true"}),i.jsxs("div",{className:"bottom wcr-ft-bottom",children:[i.jsxs("div",{className:"left wcr-ft-left",children:[i.jsx("h4",{children:"STAY UPDATED"}),i.jsxs("ul",{className:"icons wcr-ft-socials",children:[i.jsx("li",{children:i.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:i.jsx(r1,{size:22,strokeWidth:1.7})})}),i.jsx("li",{children:i.jsx("a",{href:"https://facebook.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",children:i.jsx(Jb,{size:22,strokeWidth:1.7})})}),i.jsx("li",{children:i.jsx("a",{href:"https://youtube.com",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:i.jsx(O1,{size:22,strokeWidth:1.7})})}),i.jsx("li",{children:i.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer","aria-label":"WhatsApp Concierge",children:i.jsx(Lo,{size:22,strokeWidth:1.7})})})]}),i.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"WHATSAPP CONCIERGE"})]}),i.jsxs("div",{className:"right wcr-ft-right wcr-ft-hours",children:[i.jsx("h4",{children:"OPENING HOURS"}),i.jsxs("p",{children:[i.jsx("strong",{children:"Mon – Sun:"})," 08:00 – 21:00"]}),i.jsxs("p",{children:[i.jsx("strong",{children:"Peak Lagan Season:"})," 24/7"," ","Dispatch"]}),i.jsxs("p",{className:"wcr-ft-hours-note",children:["Advance showroom viewings at Kanke Road, Ranchi by"," ","appointment."]}),i.jsx("div",{className:"links",style:{marginTop:"20px"},children:i.jsxs(J,{to:"/legal/hours",style:{color:"#c2a05b",fontFamily:"'DINCondensed', sans-serif",fontSize:"1.05rem",letterSpacing:"1px",textTransform:"uppercase",textDecoration:"none",borderBottom:"1px solid rgba(194,160,91,0.55)",paddingBottom:"2px"},children:["View Dispatch & Showroom"," ","Hours"]})})]})]}),i.jsx("div",{className:"wcr-ft-watermark-wrap","aria-hidden":"true",style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:1},children:i.jsx("img",{src:n2,alt:"",className:"wcr-ft-watermark"})}),i.jsxs("div",{className:"wcr-ft-copyright",children:["© ",new Date().getFullYear()," Wedding Car Rental Ranchi · Operating in Ranchi Since"," ","2002"]})]})},Gi=[{src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",title:"1934 Crimson & Silver Open-Top Tourer",subtitle:"Crimson Heritage Roadster · Chanakya BNR & Kanke Road",slug:"vintage-open-tourer-red"},{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",title:"Mercedes-Benz E-Class",subtitle:"Polar White W212 · Chauffeur-Driven in Ranchi",slug:"mercedes-e-class-white"},{src:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",title:"Audi A3 Cabriolet (Misano Red)",subtitle:"Open-Top Convertible · Patratu Valley & Morabadi",slug:"audi-a3-cabriolet-red"},{src:"/weddingrental/showcase/honda-civic-white.jpg",title:"Honda Civic (White)",subtitle:"Taffeta White Sunroof Sedan · Lalpur & Capitol Hill",slug:"honda-civic-white"},{src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",title:"Toyota Innova Crysta (White)",subtitle:"7-Seater Captain Chair MPV · VIP Family Escort",slug:"toyota-innova-crysta-white"}];function Pp(o){return o>=1200?4:o>=768?2:1}function eg(o){return o>=1200?5:o>=768?3:2}function vn(o){return o.trim().replace(/\s+(\S+)$/," $1")}function tg(o){return o.length<=1?o.join(""):o.length===2?`${o[0]} and ${o[1]}`:`${o.slice(0,-1).join(", ")}, and ${o[o.length-1]}`}function r2(){const[o,s]=x.useState(!1);return x.useEffect(()=>{var m;if(typeof window>"u"||!window.matchMedia)return;const d=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>s(d.matches);return u(),(m=d.addEventListener)==null||m.call(d,"change",u),()=>{var h;return(h=d.removeEventListener)==null?void 0:h.call(d,"change",u)}},[]),o}const o2=()=>{const o=r2(),s=x.useRef(null);x.useEffect(()=>{const L=s.current;if(!L)return;const I=Array.from(L.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(I.length===0)return;if(o||typeof IntersectionObserver>"u"){I.forEach(Qe=>Qe.classList.add("is-visible"));return}const Re=new IntersectionObserver(Qe=>{Qe.forEach(tt=>{tt.isIntersecting&&(tt.target.classList.add("is-visible"),Re.unobserve(tt.target))})},{threshold:.14});return I.forEach(Qe=>Re.observe(Qe)),()=>Re.disconnect()},[o]);const[d,u]=x.useState(0),[m,h]=x.useState(!0),g=x.useRef(null),v=x.useRef(null);x.useEffect(()=>{if(o)return;const L=window.setInterval(()=>{u(I=>(I+1)%Gi.length)},6e3);return()=>window.clearInterval(L)},[o]),x.useEffect(()=>{const L=()=>{var Re;const I=((Re=g.current)==null?void 0:Re.offsetHeight)??window.innerHeight;h(window.scrollY<I*.55)};return L(),window.addEventListener("scroll",L,{passive:!0}),()=>window.removeEventListener("scroll",L)},[]);const j=()=>{var L;(L=v.current)==null||L.scrollIntoView({behavior:o?"auto":"smooth",block:"start"})},[z,R]=x.useState(()=>typeof window>"u"?5:eg(window.innerWidth)),[p,E]=x.useState(0),V=x.useRef(null),D=L=>{const I=L.touches[0];I&&(V.current={x:I.clientX,y:I.clientY})},_=(L,I,Re,Qe)=>{const tt=V.current;V.current=null;const w=L.changedTouches[0];if(!tt||!w)return;const q=w.clientX-tt.x,te=w.clientY-tt.y;Math.abs(q)>40&&Math.abs(q)>Math.abs(te)*1.2&&(q<0&&I<Re-1?Qe(P=>Math.min(Re-1,P+1)):q>0&&I>0&&Qe(P=>Math.max(0,P-1)))},H=x.useMemo(()=>{const L=[];for(let I=0;I<Kp.length;I+=z)L.push(Kp.slice(I,I+z));return L},[z]);x.useEffect(()=>{E(L=>Math.min(L,Math.max(0,H.length-1)))},[H.length]);const[Y,$]=x.useState(!1),[B,G]=x.useState(!1),[ne,xe]=x.useState(0),[U,F]=x.useState(0),fe=x.useMemo(()=>Fp.length>0?Fp:Gi.map(L=>({src:L.src,title:L.title,subtitle:L.subtitle})),[]),Q=x.useCallback(()=>{$(!1),G(!1),F(0)},[]),le=x.useCallback(L=>{xe(I=>(I+L+fe.length)%fe.length),F(0)},[fe.length]);x.useEffect(()=>{if(!Y||B||o)return;const L=5e3,I=50,Re=window.setInterval(()=>{F(Qe=>{const tt=Qe+I/L*100;return tt>=100?(xe(w=>(w+1)%fe.length),0):tt})},I);return()=>window.clearInterval(Re)},[Y,B,o,fe.length]),x.useEffect(()=>{if(!Y)return;const L=I=>{I.key==="Escape"&&Q(),I.key==="ArrowRight"&&le(1),I.key==="ArrowLeft"&&le(-1)};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[Y,Q,le]);const[ve,Ue]=x.useState(()=>typeof window>"u"?4:Pp(window.innerWidth)),[Je,ze]=x.useState(0);x.useEffect(()=>{const L=()=>{Ue(Pp(window.innerWidth)),R(eg(window.innerWidth))};return window.addEventListener("resize",L,{passive:!0}),()=>window.removeEventListener("resize",L)},[]);const X=x.useMemo(()=>{const L=[];for(let I=0;I<et.length;I+=ve)L.push(et.slice(I,I+ve));return L},[ve]);x.useEffect(()=>{ze(L=>Math.min(L,Math.max(0,X.length-1)))},[X.length]);const ie=Gi[d],re=fe[ne];return i.jsxs("main",{ref:s,className:"mg-home-page",children:[i.jsx("style",{children:`
        .mg-home-page {
          width: 100%;
          overflow-x: clip;
          background: #ebe7de;
        }
        .mg-home-page > section {
          overflow-x: clip;
        }
        .mg-home-inner {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 30px;
        }
        .mg-home-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          overflow: hidden;
          background: #152a16;
        }
        @media only screen and (max-width: 1024px) {
          .mg-home-hero {
            height: 78svh !important;
            min-height: 500px;
            max-height: 760px;
          }
        }
        .mg-home-hero-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 1.35s ease;
          will-change: opacity, transform;
        }
        .mg-home-hero-slide.is-active {
          opacity: 1;
          z-index: 1;
        }
        .mg-home-hero-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transform: scale(1.02);
        }
        .mg-home-hero-slide.is-active img.animate-kb {
          animation: mgHeroKenBurns 7s ease-out forwards;
        }
        @keyframes mgHeroKenBurns {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.065); }
        }
        .mg-home-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(
            180deg,
            rgba(12, 27, 13, 0.65) 0%,
            rgba(12, 27, 13, 0.16) 38%,
            rgba(12, 27, 13, 0.32) 58%,
            rgba(10, 22, 11, 0.86) 82%,
            rgba(8, 18, 9, 0.96) 100%
          );
        }
        .mg-home-hero-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 56px;
          z-index: 4;
        }
        .mg-home-hero-caption::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: -96px;
          bottom: -56px;
          pointer-events: none;
          z-index: -1;
          background:
            linear-gradient(
              180deg,
              rgba(8, 18, 9, 0) 0%,
              rgba(8, 18, 9, 0.56) 45%,
              rgba(8, 18, 9, 0.88) 100%
            ),
            radial-gradient(
              ellipse 72% 88% at 50% 66%,
              rgba(8, 18, 9, 0.78) 0%,
              rgba(8, 18, 9, 0.36) 58%,
              rgba(8, 18, 9, 0) 100%
            );
        }
        .mg-home-hero-caption-inner {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 18px;
          max-width: 780px;
          margin: 0 auto;
        }
        .mg-home-hero-cta {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-shrink: 0;
        }
        @media only screen and (max-width: 767px) {
          .mg-home-hero-caption {
            bottom: 24px;
          }
          .mg-home-hero-caption-inner {
            gap: 12px;
          }
          .mg-home-hero-title {
            font-size: clamp(1.95rem, 8.2vw, 2.6rem);
            margin-bottom: 6px;
          }
          .mg-home-hero-sub {
            font-size: 0.92rem;
            line-height: 1.45;
          }
          .mg-home-hero-cta .button {
            padding: 8px 4px;
            min-height: 44px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.92rem;
          }
        }
        .mg-home-hero-eyebrow {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 8px;
          text-wrap: pretty;
        }
        .mg-home-hero-title {
          font-family: DINCondensed, sans-serif;
          font-size: clamp(2.1rem, 4.4vw, 3.6rem);
          line-height: 0.95em;
          letter-spacing: 0.18rem;
          text-transform: uppercase;
          color: #ffffff;
          margin: 0 0 8px;
          text-wrap: balance;
        }
        .mg-home-hero-sub {
          font-family: DINLight, sans-serif;
          font-size: 0.98rem;
          letter-spacing: 0.04em;
          text-transform: none;
          color: rgba(255, 255, 255, 0.92);
          margin: 0 auto;
          max-width: 640px;
          text-wrap: pretty;
        }
        .mg-home-hero-dots {
          position: relative;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          margin-top: 8px;
          padding: 0 12px;
          pointer-events: auto;
        }
        .mg-home-hero-dots::before {
          content: "";
          position: absolute;
          inset: 11px 0;
          border-radius: 999px;
          background: rgba(8, 18, 9, 0.52);
          backdrop-filter: blur(4px);
          pointer-events: none;
          z-index: 0;
        }
        .mg-home-hero-dot {
          position: relative;
          z-index: 1;
          width: 44px;
          height: 44px;
          padding: 20px 8px 21px;
          border: none;
          background: rgba(255, 255, 255, 0.42);
          background-clip: content-box;
          cursor: pointer;
          transition: background-color 0.3s ease, width 0.3s ease;
        }
        .mg-home-hero-dot.is-active {
          width: 56px;
          padding: 20px 6px 21px;
          background: #c2a05b;
          background-clip: content-box;
        }
        #scroll-indicator {
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        #scroll-indicator.is-hidden {
          opacity: 0;
          pointer-events: none;
          transform: translateY(12px);
        }
        @media only screen and (max-width: 1024px) {
          .mg-home-hero-caption {
            bottom: 34px;
          }
          .mg-home-inner {
            padding: 0 18px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          #scroll-indicator .indicator-wrapper::before,
          #scroll-indicator .indicator-wrapper::after,
          #scroll-indicator .indicator,
          .mg-home-hero-slide.is-active img.animate-kb,
          .mg-home-reel-play::after {
            animation: none !important;
          }
        }

        /* Marque Carousel (Paginated 5 desktop / 3 tablet / 2 mobile) */
        .mg-home-marques {
          background: #ebe7de;
          color: #133922;
          padding: 58px 0 42px;
        }
        .mg-home-marque-bar {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .mg-home-marque-viewport {
          overflow: hidden;
          flex: 1;
          min-width: 0;
          padding: 4px 0;
          touch-action: pan-y;
        }
        .mg-home-marque-track {
          display: flex;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .mg-home-marque-page {
          flex: 0 0 100%;
          width: 100%;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
          align-items: stretch;
        }
        @media only screen and (max-width: 1199px) {
          .mg-home-marque-page {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media only screen and (max-width: 767px) {
          .mg-home-marque-bar {
            flex-wrap: wrap;
            justify-content: center;
            gap: 16px 12px;
          }
          .mg-home-marque-viewport {
            order: 1;
            flex: 0 0 100%;
            width: 100%;
          }
          .mg-home-marque-page {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }
          .mg-home-marque-arrow-prev {
            order: 2;
          }
          .mg-home-marque-arrow-next {
            order: 3;
          }
        }
        section.partner-grid a.partner.mg-home-partner-tile {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;
          position: relative;
          width: 100%;
          min-width: 0;
          height: auto;
          min-height: 96px;
          margin-bottom: 0;
          padding: 20px 14px 22px;
          text-decoration: none !important;
          color: #133922;
          text-align: center;
        }
        section.partner-grid a.partner.mg-home-partner-tile::after {
          position: absolute;
          left: calc(50% - 60px);
          bottom: 0;
          content: "";
          width: 120px;
          height: 3px;
          background: #133922;
          display: block;
          transition: background 0.3s ease-out;
        }
        section.partner-grid a.partner.mg-home-partner-tile:hover::after {
          background: #c2a05b;
        }
        .mg-home-partner-tile .mg-partner-content {
          width: 100%;
          min-width: 0;
          transition: transform 0.3s ease;
        }
        .mg-home-partner-tile:hover .mg-partner-content {
          transform: scale(1.05);
        }
        .mg-marque-title {
          display: block;
          font-family: DINBoldCondensed, sans-serif;
          font-size: clamp(0.95rem, 1.15vw, 1.18rem);
          letter-spacing: 0.08em;
          line-height: 1.1em;
          text-transform: uppercase;
          color: #133922;
          white-space: nowrap;
        }
        .mg-marque-subtitle {
          display: block;
          margin-top: 6px;
          font-family: DINLight, sans-serif;
          font-size: 0.8125rem;
          line-height: 1.35;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(19, 57, 34, 0.85);
          text-wrap: balance;
        }
        @media only screen and (max-width: 767px) {
          #marque-strip .mg-marque-title {
            font-size: clamp(0.82rem, 3.6vw, 1.05rem);
            letter-spacing: 0.05em;
            line-height: 1.18;
            white-space: normal;
            overflow-wrap: break-word;
          }
          #marque-strip .mg-marque-subtitle {
            font-size: 0.8125rem;
          }
        }
        .mg-home-round-btn {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border-radius: 50%;
          border: 2px solid #7C5F25;
          background: #ebe7de;
          color: #7C5F25;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          cursor: pointer;
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease, opacity 0.25s ease, transform 0.25s ease;
        }
        .mg-home-round-btn:hover:not(:disabled) {
          background: #7C5F25;
          border-color: #7C5F25;
          color: #ffffff;
          transform: scale(1.05);
        }
        .mg-home-round-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }

        /* Story Reel */
        .mg-home-reel-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #152a16;
          overflow: hidden;
        }
        .mg-home-reel-play {
          position: absolute;
          top: calc(50% - 45px);
          left: calc(50% - 45px);
          height: 90px;
          width: 90px;
          background: rgba(194, 160, 91, 0.85);
          border: none;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          z-index: 3;
          color: #ffffff;
          transition: transform 0.25s ease, background 0.25s ease;
        }
        .mg-home-reel-play:hover {
          transform: scale(1.06);
          background: rgba(194, 160, 91, 0.98);
        }
        .mg-home-reel-play::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.75);
          animation: mgPulseBIG 2.5s cubic-bezier(0.66, 0, 0, 1) infinite;
        }
        @keyframes mgPulseBIG {
          to {
            box-shadow: 0 0 0 42px rgba(255, 255, 255, 0);
          }
        }
        @media only screen and (max-width: 767px) {
          .mg-home-reel-play {
            height: 68px;
            width: 68px;
            top: calc(50% - 34px);
            left: calc(50% - 34px);
          }
        }

        /* Featured Cars Carousel */
        .mg-home-carousel-viewport {
          overflow: hidden;
          width: 100%;
          padding: 22px 2px 14px;
          touch-action: pan-y;
        }
        .mg-home-carousel-track {
          display: flex;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .mg-home-carousel-page {
          flex: 0 0 100%;
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 8px;
        }
        @media only screen and (max-width: 1199px) {
          .mg-home-carousel-page {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media only screen and (max-width: 767px) {
          .mg-home-carousel-page {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        .mg-home-featured-header {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 48px;
          margin-bottom: 24px;
        }
        .mg-home-featured-header h2 {
          text-align: center;
          text-wrap: balance;
          max-width: calc(100% - 240px);
          margin: 0 auto;
        }
        .mg-home-featured-controls {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          gap: 10px;
          flex-shrink: 0;
        }
        .mg-home-featured-controls .mg-home-round-btn {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border: 2px solid #7C5F25;
          background: #ebe7de;
          color: #7C5F25;
          opacity: 1;
        }
        .mg-home-featured-controls .mg-home-round-btn:hover:not(:disabled) {
          background: #7C5F25;
          border-color: #7C5F25;
          color: #ffffff;
        }
        .mg-home-featured-controls .mg-home-round-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .mg-home-featured-controls .mg-home-round-btn svg {
          width: 24px;
          height: 24px;
          fill: none;
          stroke: currentColor;
          transform: none;
        }
        @media only screen and (max-width: 767px) {
          .mg-home-featured-header h2 {
            max-width: 100%;
          }
          .mg-home-featured-controls {
            position: static;
            transform: none;
            align-self: center;
            justify-content: center;
            margin-top: 18px;
          }
        }

        /* Split Feature Cards */
        .mg-home-split-row {
          display: flex;
          flex-flow: row;
          align-items: center;
          gap: 44px;
          margin: 56px 0;
        }
        .mg-home-split-row.reverse .mg-home-split-media {
          order: 2;
        }
        .mg-home-split-row.reverse .mg-home-split-copy {
          order: 1;
        }
        .mg-home-split-media {
          flex: 0 0 calc(50% - 22px);
          width: calc(50% - 22px);
        }
        .mg-home-split-media-box {
          width: 100%;
          aspect-ratio: 15 / 10;
          overflow: hidden;
          background: #dad6cc;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .mg-home-split-media-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .mg-home-split-media-box:hover img {
          transform: scale(1.03);
        }
        section.one-column-image .wrapper .column.mg-home-split-copy {
          flex: 1;
          width: auto;
          padding: 12px 16px;
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        section.one-column-image .wrapper .column.mg-home-split-copy h2 {
          text-align: left;
          text-wrap: balance;
          width: 100%;
          max-width: min(100%, 58ch);
        }
        section.one-column-image .wrapper .column.mg-home-split-copy p {
          text-align: left;
          text-wrap: pretty;
          max-width: min(100%, 58ch);
          margin-left: 0;
          margin-right: 0;
        }
        section.one-column-image .wrapper .column.mg-home-split-copy .button {
          align-self: flex-start;
          margin-left: 0;
          margin-right: 0;
        }
        @media only screen and (max-width: 991px) {
          .mg-home-split-row,
          .mg-home-split-row.reverse {
            flex-direction: column;
            gap: 24px;
            margin: 44px 0;
          }
          .mg-home-split-row.reverse .mg-home-split-media {
            order: 1;
          }
          .mg-home-split-row.reverse .mg-home-split-copy {
            order: 2;
          }
          .mg-home-split-media {
            flex: 0 0 auto;
            width: 100%;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy {
            padding: 0;
            width: 100%;
            max-width: 100%;
            text-align: center;
            align-items: center;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy h2,
          section.one-column-image .wrapper .column.mg-home-split-copy p {
            text-align: center;
            max-width: 100%;
            margin-left: auto;
            margin-right: auto;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy p {
            font-size: clamp(0.9375rem, 3.8vw, 1rem);
            line-height: 1.6;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy .button {
            align-self: center;
            margin-left: auto;
            margin-right: auto;
          }
        }

        /* Venues & Partners Grid */
        section.partner-grid .grid.mg-home-venues-grid {
          width: 100%;
          height: auto;
          margin: 48px auto 0;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 28px 20px;
          align-items: stretch;
          overflow: visible;
        }
        section.partner-grid .grid.mg-home-venues-grid a.partner.mg-home-partner-tile {
          width: 100%;
          height: auto;
          min-height: 96px;
          margin-bottom: 0;
          padding: 18px 14px 14px;
          justify-content: flex-start;
        }
        @media only screen and (max-width: 1024px) {
          section.partner-grid .grid.mg-home-venues-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media only screen and (max-width: 767px) {
          section.partner-grid .grid.mg-home-venues-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px 12px;
          }
          section.partner-grid:not(#marque-strip) .mg-marque-title {
            font-size: clamp(0.92rem, 4vw, 1.15rem);
            line-height: 1.2;
            white-space: normal;
            overflow-wrap: break-word;
          }
          section.partner-grid a.partner.mg-home-partner-tile::after {
            width: 84px;
            left: calc(50% - 42px);
          }
        }
      `}),i.jsxs("section",{ref:g,className:"hero mg-home-hero","aria-label":"Flagship wedding fleet showcase",children:[Gi.map((L,I)=>i.jsx("div",{className:`mg-home-hero-slide${I===d?" is-active":""}`,"aria-hidden":I!==d,children:i.jsx("img",{src:L.src,alt:`${L.title} — ${L.subtitle}`,className:I===d&&!o?"animate-kb":"",loading:I===0?"eager":"lazy"})},L.slug)),i.jsx("div",{className:"mg-home-hero-overlay"}),i.jsx("div",{className:"mg-home-hero-caption",children:i.jsx("div",{className:"mg-home-inner",children:i.jsxs("div",{className:"mg-home-hero-caption-inner",children:[i.jsxs("div",{children:[i.jsx("p",{className:"mg-home-hero-eyebrow",children:vn(`${Ut.title} · Chauffeur-Driven`)}),i.jsx("h1",{className:"mg-home-hero-title",children:vn(ie.title)}),i.jsx("p",{className:"mg-home-hero-sub",children:vn(ie.subtitle)})]}),i.jsx("div",{className:"mg-home-hero-cta",children:i.jsxs(J,{to:`/car/${ie.slug}`,className:"button stroke gold w200",children:["VIEW VEHICLE",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})}),i.jsx("div",{className:"mg-home-hero-dots",role:"tablist","aria-label":"Hero showcase slides",children:Gi.map((L,I)=>i.jsx("button",{type:"button",role:"tab","aria-selected":I===d,"aria-label":`Show ${L.title}`,className:`mg-home-hero-dot${I===d?" is-active":""}`,onClick:()=>u(I)},L.slug))})]})})}),i.jsxs("button",{id:"scroll-indicator",type:"button",onClick:j,"aria-label":"Scroll to fleet marques",className:`mg-home-scroll-btn${m?"":" is-hidden"}`,children:[i.jsx("span",{children:"SCROLL"}),i.jsx("div",{className:"indicator-wrapper","aria-hidden":"true",children:i.jsx("div",{className:"indicator"})})]})]}),i.jsx("section",{id:"marque-strip",ref:v,className:"partner-grid beige mg-home-marques","aria-label":"Fleet marques",children:i.jsx("div",{className:"mg-home-inner",children:i.jsxs("div",{className:"mg-home-marque-bar",children:[i.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-prev",onClick:()=>E(L=>Math.max(0,L-1)),disabled:p===0,"aria-label":"Previous fleet marques",children:i.jsx(Ou,{size:24,strokeWidth:2.25})}),i.jsx("div",{className:"mg-home-marque-viewport",onTouchStart:D,onTouchEnd:L=>_(L,p,H.length,E),children:i.jsx("div",{className:"mg-home-marque-track",style:{transform:`translateX(-${p*100}%)`},children:H.map((L,I)=>i.jsx("div",{className:"mg-home-marque-page",children:L.map(Re=>i.jsx(J,{to:`/fleet?brand=${encodeURIComponent(Re.brandFilter)}`,className:"partner mg-home-partner-tile",children:i.jsxs("div",{className:"mg-partner-content",children:[i.jsx("span",{className:"mg-marque-title",children:Re.name}),i.jsx("span",{className:"mg-marque-subtitle",children:vn(Re.subtitle)})]})},Re.name))},`marque-page-${I}`))})}),i.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-next",onClick:()=>E(L=>Math.min(H.length-1,L+1)),disabled:p>=H.length-1,"aria-label":"Next fleet marques",children:i.jsx(Xi,{size:24,strokeWidth:2.25})})]})})}),i.jsx("section",{className:"one-column beige",style:{background:"#ebe7de",paddingTop:"72px",paddingBottom:"26px"},children:i.jsx("div",{className:"mg-home-inner",children:i.jsx("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:i.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textWrap:"balance"},children:"WATCH THE STORY OF OUR ROYAL FLEET"})})})}),i.jsx("section",{className:"video-inline bg-sand",style:{background:"#ebe7de",padding:"24px 0 80px"},children:i.jsx("div",{className:"mg-home-inner",children:i.jsx("div",{className:"video mg-home-reel-frame mg-slide-right",children:Y?i.jsxs("div",{style:{position:"absolute",inset:0,background:"#152a16"},children:[fe.map((L,I)=>i.jsx("img",{src:L.src,alt:L.title,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:I===ne?1:0,transition:"opacity 0.7s ease",transform:I===ne&&!B&&!o?"scale(1.04)":"scale(1)"}},`${L.src}-${I}`)),i.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.55) 0%, rgba(21,42,22,0.12) 45%, rgba(21,42,22,0.82) 100%)",pointerEvents:"none"}}),i.jsxs("div",{style:{position:"absolute",top:"20px",left:"24px",right:"24px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:4},children:[i.jsxs("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.2em",color:"#c2a05b",textTransform:"uppercase"},children:["FRAME ",String(ne+1).padStart(2,"0")," /"," ",String(fe.length).padStart(2,"0")]}),i.jsx("button",{type:"button",onClick:Q,"aria-label":"Close showcase reel",style:{width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(194,160,91,0.75)",background:"rgba(21,42,22,0.75)",color:"#ffffff",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:i.jsx(ja,{size:20})})]}),i.jsxs("div",{style:{position:"absolute",left:"24px",right:"24px",bottom:"22px",zIndex:4},children:[i.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:"16px",marginBottom:"14px"},children:[i.jsxs("div",{children:[i.jsx("h3",{style:{fontFamily:"DINCondensed, sans-serif",color:"#ffffff",letterSpacing:"0.18rem",textTransform:"uppercase",margin:"0 0 6px",fontSize:"clamp(1.5rem, 3vw, 2.3rem)",textWrap:"balance"},children:vn(re.title)}),i.jsx("p",{style:{fontFamily:"DINLight, sans-serif",color:"rgba(255,255,255,0.88)",margin:0,fontSize:"0.95rem",textWrap:"pretty"},children:vn(re.subtitle)})]}),i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[i.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>le(-1),"aria-label":"Previous reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:i.jsx(Ou,{size:20,strokeWidth:2.25})}),i.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>G(L=>!L),"aria-label":B?"Resume showcase reel":"Pause showcase reel",style:{color:"#152a16",background:"#c2a05b",borderColor:"#c2a05b"},children:B?i.jsx(Qu,{size:18,fill:"#152a16"}):i.jsx(Bg,{size:18})}),i.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>le(1),"aria-label":"Next reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:i.jsx(Xi,{size:20,strokeWidth:2.25})})]})]}),i.jsx("div",{style:{display:"flex",gap:"6px"},children:fe.map((L,I)=>i.jsx("button",{type:"button","aria-label":`Jump to frame ${I+1}: ${L.title}`,onClick:()=>{xe(I),F(0)},style:{flex:1,height:"3px",border:"none",padding:0,background:"rgba(255,255,255,0.28)",cursor:"pointer",position:"relative",overflow:"hidden"},children:i.jsx("span",{style:{position:"absolute",inset:0,background:"#c2a05b",transformOrigin:"left",transform:I<ne?"scaleX(1)":I===ne?`scaleX(${Math.min(1,U/100)})`:"scaleX(0)",transition:I===ne?"transform 0.05s linear":"none"}})},`prog-${L.title}-${I}`))})]})]}):i.jsxs("div",{className:"controls active",style:{position:"absolute",inset:0,display:"flex",justifyContent:"center",alignItems:"center"},children:[i.jsx("div",{className:"poster",style:{position:"absolute",inset:0,backgroundImage:"url(/weddingrental/showcase/vintage-open-tourer-red.jpg)",backgroundPosition:"50%",backgroundRepeat:"no-repeat",backgroundSize:"cover"}}),i.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.18) 0%, rgba(21,42,22,0.48) 100%)"}}),i.jsx("button",{type:"button",className:"mg-home-reel-play",onClick:()=>{xe(0),F(0),G(!1),$(!0)},"aria-label":"Play royal fleet showcase reel",children:i.jsx(Qu,{size:34,fill:"#ffffff",stroke:"#ffffff",style:{marginLeft:"4px"}})}),i.jsxs("div",{style:{position:"absolute",bottom:"24px",left:"28px",right:"28px",display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:"10px 28px",textAlign:"center",color:"#ffffff",zIndex:2},children:[i.jsx("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"#c2a05b",textWrap:"pretty"},children:vn(Ut.weddingsServed)}),i.jsx("span",{style:{fontFamily:"DINLight, sans-serif",fontSize:"0.88rem",letterSpacing:"0.08em",textTransform:"uppercase",textWrap:"pretty"},children:vn(`${fe.length} Curated Frames · Click Play`)})]})]})})})}),i.jsx("section",{className:"featured-cars bg-sand",style:{background:"#ebe7de",paddingTop:"95px",paddingBottom:"105px"},"aria-label":"Featured wedding rental cars",children:i.jsxs("div",{className:"mg-home-inner",children:[i.jsxs("div",{className:"heading mg-home-featured-header mg-slide-left",children:[i.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textAlign:"center",textWrap:"balance"},children:"FEATURED CARS FROM OUR WEDDING FLEET"}),i.jsxs("div",{className:"mg-home-featured-controls",children:[i.jsx("button",{type:"button",className:"mg-home-featured-prev mg-home-round-btn",onClick:()=>ze(L=>Math.max(0,L-1)),disabled:Je===0,"aria-label":"Previous fleet vehicles",children:i.jsx(Ou,{size:24,strokeWidth:2.25})}),i.jsx("button",{type:"button",className:"mg-home-featured-next mg-home-round-btn",onClick:()=>ze(L=>Math.min(X.length-1,L+1)),disabled:Je>=X.length-1,"aria-label":"Next fleet vehicles",children:i.jsx(Xi,{size:24,strokeWidth:2.25})})]})]}),i.jsx("div",{className:"mg-home-carousel-viewport mg-slide-right",onTouchStart:D,onTouchEnd:L=>_(L,Je,X.length,ze),children:i.jsx("div",{className:"mg-home-carousel-track",style:{transform:`translateX(-${Je*100}%)`},children:X.map((L,I)=>i.jsx("div",{className:"mg-home-carousel-page",children:L.map(Re=>i.jsx(ad,{car:Re},Re.slug))},`page-${I}`))})}),X.length>1&&i.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"8px",margin:"12px 0 36px"},children:X.map((L,I)=>i.jsx("button",{type:"button","aria-label":`Show fleet page ${I+1}`,onClick:()=>ze(I),style:{width:I===Je?"36px":"16px",height:"3px",border:"none",padding:0,cursor:"pointer",background:I===Je?"#7C5F25":"rgba(19,57,34,0.28)",transition:"width 0.3s ease, background 0.3s ease"}},`car-dot-${I}`))}),i.jsx("div",{style:{textAlign:"center",marginTop:"12px"},children:i.jsxs(J,{to:"/fleet",className:"button stroke gold w250",children:["VIEW ALL RENTAL CARS",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),i.jsx("section",{className:"one-column-image bg-sand",style:{background:"#ebe7de",padding:"40px 0 70px"},children:i.jsxs("div",{className:"mg-home-inner",children:[i.jsxs("div",{className:"wrapper column-right mg-home-split-row",children:[i.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-left",children:i.jsx("div",{className:"image mg-home-split-media-box",children:i.jsx("img",{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",alt:"Polar White Mercedes-Benz E-Class bridal convoy and floral styling in Ranchi",loading:"lazy"})})}),i.jsxs("article",{className:"column mg-home-split-copy mg-slide-right",children:[i.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"CONVOY & DECOR"}),i.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["Orchestrate an unmistakable baraat procession with coordinated multi-car escort convoys — pairing our 1934 Crimson & Silver Open-Top Tourer or Audi A3 Cabriolet with matching White Mercedes-Benz E-Class, Honda Civic, and Toyota Innova Crysta family vehicles timed under one ","route lead."]}),i.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Every booking includes paint-safe fresh floral & silk ribbon styling, with zero harsh tape or glue, backed by our"," ",i.jsxs("strong",{style:{fontFamily:"DINBoldCondensed, sans-serif",letterSpacing:"0.5px"},children:[Fn.arrivalWindow," early arrival"]})," ","and peak-season standby backup vehicle policy."]}),i.jsxs(J,{to:"/convoy",className:"button stroke gold w200",children:["READ MORE",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]}),i.jsxs("div",{className:"wrapper column-left mg-home-split-row reverse",children:[i.jsxs("article",{className:"column mg-home-split-copy mg-slide-left",children:[i.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"BARAAT & EVENTS"}),i.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["From royal open-canopy baraats and serene vidaais to sangeet nights and pre-wedding photoshoots, our chauffeur-driven fleet anchors celebrations across"," ",tg(Ut.venues)," — with"," ",i.jsx("span",{style:{whiteSpace:"nowrap"},children:"white-glove"})," venue coordination at"," ","every porte-cochère."]}),i.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Celebrating beyond the capital? We dispatch outstation wedding fleets across Jharkhand, including ",tg(Va.outstation),", with flatbed staging for heritage vintage classics and transparent ","highway quotes."]}),i.jsxs(J,{to:"/events",className:"button stroke gold w200",children:["SEE PACKAGES",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}),i.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-right",children:i.jsx("div",{className:"image mg-home-split-media-box",children:i.jsx("img",{src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",alt:"1934 Crimson & Silver Open-Top Tourer vintage baraat procession in Ranchi",loading:"lazy"})})})]})]})}),i.jsx("section",{className:"partner-grid beige",style:{background:"#ebe7de",padding:"85px 0 95px"},"aria-label":"Ranchi venues and service partners",children:i.jsxs("div",{className:"mg-home-inner",children:[i.jsxs("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:[i.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"18px",textWrap:"balance"},children:"MEET OUR RANCHI VENUES & PARTNERS"}),i.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.15rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"#7C5F25",margin:"0 auto",maxWidth:"780px",textWrap:"pretty"},children:"OPERATING IN RANCHI SINCE 2002 · CHAUFFEUR, DECOR, CONVOY & HOSPITALITY"})]}),i.jsx("div",{className:"grid mg-home-venues-grid mg-slide-right",children:Ig.map(L=>i.jsx(J,{to:"/venues",className:"partner mg-home-partner-tile",children:i.jsxs("div",{className:"mg-partner-content",children:[i.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.22rem",letterSpacing:"0.08em",lineHeight:"1.1em",textTransform:"uppercase",color:"#133922"},children:L.name}),i.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.8rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.9)"},children:L.category})]})},L.slug))}),i.jsx("div",{style:{textAlign:"center",marginTop:"52px"},children:i.jsxs(J,{to:"/venues",className:"button stroke gold w250",children:["EXPLORE ALL PARTNERS",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),i.jsx(Wt,{id:"contact"}),i.jsx(Jt,{})]})},Yg=["Open-Top Tourer","Mercedes-Benz","Audi","Honda","Toyota"];function ag(o){const s=o.toLowerCase(),d=Yg.find(m=>s.includes(m.toLowerCase()));return d||o.replace(/^\d{4}\s+/,"").trim().split(" ")[0]||"Heritage"}const s2=(o,s)=>o==="luxury"||o==="vintage"||o==="all"?o:s,_u=o=>o.trim().replace(/\s+(\S+)$/," $1");function c2(o){const s=x.useRef(null);return x.useEffect(()=>{const d=s.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(g=>g.classList.add("is-visible"));return}const h=new IntersectionObserver(g=>{g.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),h.unobserve(v.target))})},{threshold:.12});return u.forEach(g=>{g.classList.contains("is-visible")||h.observe(g)}),()=>h.disconnect()},[o]),s}const ng=({initialCategory:o="all"})=>{const[s,d]=Sb(),[u,m]=x.useState(()=>s.get("q")??""),[h,g]=x.useState(()=>s2(s.get("collection"),o)),[v,j]=x.useState(()=>s.get("brand")??"all"),[z,R]=x.useState("featured");x.useEffect(()=>{const U=s.get("collection");g(U==="luxury"||U==="vintage"||U==="all"?U:o)},[o,s]),x.useEffect(()=>{const U=s.get("brand");if(U!==null){const fe=U.toLowerCase(),Q=Yg.find(le=>le.toLowerCase()===fe||le.toLowerCase().includes(fe));j(Q??U)}else j("all");const F=s.get("q");F!==null&&m(F)},[s]);const p=x.useMemo(()=>{const U=new Set;return et.forEach(F=>U.add(ag(F.name))),Array.from(U).sort((F,fe)=>F.localeCompare(fe))},[]),E=U=>{const F=new URLSearchParams(s);U.q!==void 0&&(U.q.trim()?F.set("q",U.q.trim()):F.delete("q")),U.brand!==void 0&&(U.brand&&U.brand!=="all"?F.set("brand",U.brand):F.delete("brand")),U.collection!==void 0&&(U.collection!==o?F.set("collection",U.collection):F.delete("collection")),d(F,{replace:!0})},V=x.useMemo(()=>{const U=u.trim().toLowerCase(),fe=[...et.filter(Q=>{if(h!=="all"&&Q.category!==h)return!1;if(v!=="all"){const ve=ag(Q.name).toLowerCase(),Ue=v.toLowerCase();if(ve!==Ue&&!ve.includes(Ue))return!1}return U?[Q.name,Q.category,Q.year,Q.chauffeurTier,Q.decorStyle,Q.locationHub,Q.coverage,Q.badgeAccent,Q.description,Q.plateCode,...Q.specs.map(ve=>`${ve.label} ${ve.value}`),...Q.highlights.flatMap(ve=>[ve.category,...ve.items])].join(" ").toLowerCase().includes(U):!0})];return z==="rate-asc"?fe.sort((Q,le)=>Q.baseRateInr-le.baseRateInr):z==="rate-desc"?fe.sort((Q,le)=>le.baseRateInr-Q.baseRateInr):z==="year-desc"&&fe.sort((Q,le)=>Number(le.year)-Number(Q.year)),fe},[v,h,u,z]),D=x.useMemo(()=>V.filter(U=>U.category==="luxury"),[V]),_=x.useMemo(()=>V.filter(U=>U.category==="vintage"),[V]),H=u.trim().length>0||h!==o||v!=="all"||z!=="featured",Y=h==="all"&&z==="featured"&&!u.trim()&&v==="all",$=()=>{m(""),g(o),j("all"),R("featured"),d({},{replace:!0})},B=o==="vintage"||h==="vintage"?"HERITAGE VINTAGE FLEET":h==="luxury"?"ROYAL LUXURY FLEET":"OUR WEDDING FLEET",G=o==="vintage"||h==="vintage"?"CENTENARY & CLASSIC COLLECTION · RANCHI":h==="luxury"?"MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI":"12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES",ne=c2(`${h}-${v}-${z}-${u}-${V.length}`),xe=U=>i.jsx("div",{className:"fleet-cards-grid",children:U.map(F=>i.jsx(ad,{car:F},F.slug))});return i.jsxs("main",{ref:ne,className:"fleet-page",children:[i.jsx("style",{children:`
        .fleet-page {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 196px;
          min-height: 100vh;
          overflow-x: clip;
        }

        .fleet-inner {
          width: min(100% - 60px, 1340px);
          margin: 0 auto;
          overflow-x: clip;
        }

        .fleet-header {
          text-align: center;
          padding-bottom: 42px;
        }

        .fleet-eyebrow {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 auto 12px;
          text-align: center;
          text-wrap: balance;
        }

        .fleet-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 5.3rem;
          line-height: 0.95em;
          letter-spacing: 0.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-align: center;
          text-wrap: balance;
        }

        .fleet-lead {
          max-width: 680px;
          margin: 20px auto 0;
          font-family: DINLight, sans-serif;
          font-size: 1rem;
          line-height: 1.65;
          color: #133922;
          opacity: 0.88;
          text-align: center;
          text-wrap: pretty;
        }

        .search-filter-wrapper.fleet-filter-bar {
          border-top: 1px solid #133922;
          border-bottom: 1px solid #133922;
          background-color: transparent;
          display: flex;
          flex-flow: row wrap;
          align-items: stretch;
          margin-bottom: 24px;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box {
          display: flex;
          align-items: center;
          width: auto;
          flex: 1 1 320px;
          border-right: 1px solid #133922;
          padding-right: 12px;
        }

        .fleet-search-icon {
          width: 56px;
          height: 100%;
          min-height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #7C5F25;
          flex-shrink: 0;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box input.fleet-search-input {
          width: 100%;
          padding: 18px 8px;
          font-family: DINRegular, sans-serif;
          font-size: 1.15rem;
          text-transform: none;
          letter-spacing: 0;
          background: transparent;
          border: none;
          outline: none;
          color: #133922;
        }

        .fleet-search-input::placeholder {
          color: #7C5F25;
          opacity: 1;
          text-transform: none;
          letter-spacing: 0;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box button.fleet-clear-query {
          width: auto;
          background: none;
          border: none;
          color: #133922;
          cursor: pointer;
          padding: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .search-filter-wrapper.fleet-filter-bar .filter.fleet-filters-group {
          display: flex;
          flex-flow: row wrap;
          align-items: stretch;
          width: auto;
          padding: 0;
          gap: 0;
          flex: 1 1 460px;
        }

        .fleet-select-cell {
          flex: 1 1 140px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-right: 1px solid #133922;
        }

        .fleet-select-label {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          white-space: nowrap;
        }

        .fleet-select {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #133922;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.05rem;
          letter-spacing: 0.04em;
          text-transform: none;
          cursor: pointer;
          padding: 4px 0;
        }

        .fleet-reset-btn {
          border: none;
          background: transparent;
          color: #133922;
          padding: 0 20px;
          min-height: 60px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: color 0.25s ease, background-color 0.25s ease;
        }

        .fleet-reset-btn:hover {
          color: #ffffff;
          background-color: #133922;
        }

        .fleet-status-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 14px;
          margin-bottom: 42px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
        }

        .fleet-category-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }

        .fleet-pill {
          background: transparent;
          border: 1.5px solid rgba(19, 57, 34, 0.3);
          color: #133922;
          padding: 8px 16px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .fleet-pill.active,
        .fleet-pill:hover {
          background: #133922;
          border-color: #133922;
          color: #c2a05b;
        }

        .fleet-group-section {
          margin-bottom: 64px;
        }

        .fleet-group-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 6px;
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 14px;
          margin-bottom: 26px;
        }

        .fleet-group-head h2 {
          font-family: DINCondensed, sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.18rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-wrap: balance;
        }

        .fleet-group-count {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7C5F25;
          white-space: nowrap;
        }

        .fleet-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .fleet-empty {
          text-align: center;
          padding: 80px 24px;
          background: #f2eee7;
          border: 1px solid rgba(194, 160, 91, 0.55);
          margin-bottom: 80px;
        }

        .fleet-empty h2 {
          font-family: DINCondensed, sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.15rem;
          margin: 0 auto 12px;
          color: #133922;
          text-wrap: balance;
        }

        .fleet-empty p {
          margin: 0 auto 28px;
          max-width: 600px;
          font-family: DINLight, sans-serif;
          color: #133922;
          text-wrap: pretty;
        }

        .fleet-note-strip {
          margin: 20px 0 88px;
          padding: 36px 32px;
          background: #dad6cc;
          border-top: 4px solid #c2a05b;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 18px;
        }

        .fleet-note-strip h3 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.55rem;
          margin: 0 auto 8px;
          color: #133922;
          text-transform: uppercase;
          text-wrap: balance;
        }

        .fleet-note-strip p {
          margin: 0 auto;
          font-family: DINLight, sans-serif;
          font-size: 0.96rem;
          line-height: 1.6;
          color: #133922;
          max-width: 720px;
          text-wrap: pretty;
        }

        @media (max-width: 1100px) {
          .fleet-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 900px) {
          .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box {
            border-right: none;
            border-bottom: 1px solid #133922;
            flex: 1 1 100%;
          }

          .fleet-select-cell {
            flex: 1 1 45%;
            border-bottom: 1px solid rgba(19, 57, 34, 0.25);
          }

          .fleet-reset-btn {
            flex: 1 1 100%;
            justify-content: center;
            min-height: 48px;
          }
        }

        @media (max-width: 1024px) {
          .fleet-page {
            padding-top: 144px;
          }
        }

        @media (max-width: 767px) {
          .fleet-page {
            padding-top: 144px;
          }

          .fleet-inner {
            width: min(100% - 30px, 1340px);
          }

          .fleet-header h1 {
            font-size: 3rem;
            letter-spacing: 0.18rem;
          }

          .fleet-cards-grid {
            grid-template-columns: 1fr;
          }

          .fleet-select-cell {
            flex: 1 1 100%;
            border-right: none;
          }

          .fleet-group-head {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 4px;
          }

          .fleet-group-head h2 {
            font-size: 2rem;
          }
        }
      `}),i.jsxs("section",{className:"fleet-inner",children:[i.jsxs("header",{className:"fleet-header",children:[i.jsx("p",{className:"fleet-eyebrow",children:G}),i.jsx("h1",{children:B}),i.jsx("p",{className:"fleet-lead",children:_u("Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery.")})]}),i.jsxs("div",{className:"search-filter-wrapper fleet-filter-bar",role:"search","aria-label":"Filter wedding fleet",children:[i.jsxs("div",{className:"search-wrapper fleet-search-box",children:[i.jsx("span",{className:"fleet-search-icon","aria-hidden":"true",children:i.jsx(Do,{size:20,strokeWidth:2.2})}),i.jsx("input",{type:"text",className:"fleet-search-input",value:u,onChange:U=>{m(U.target.value),E({q:U.target.value})},placeholder:"Search model, marque, or feature...","aria-label":"Search model, marque, or feature"}),u&&i.jsx("button",{type:"button",className:"fleet-clear-query",onClick:()=>{m(""),E({q:""})},"aria-label":"Clear search query",children:i.jsx(ja,{size:18})})]}),i.jsxs("div",{className:"filter fleet-filters-group",children:[i.jsxs("label",{className:"fleet-select-cell",children:[i.jsx("span",{className:"fleet-select-label",children:"Collection"}),i.jsxs("select",{className:"fleet-select",value:h,onChange:U=>{const F=U.target.value;g(F),E({collection:F})},children:[i.jsx("option",{value:"all",children:"All"}),i.jsx("option",{value:"luxury",children:"Royal Luxury"}),i.jsx("option",{value:"vintage",children:"Heritage Vintage"})]})]}),i.jsxs("label",{className:"fleet-select-cell",children:[i.jsx("span",{className:"fleet-select-label",children:"Brand"}),i.jsxs("select",{className:"fleet-select",value:v,onChange:U=>{j(U.target.value),E({brand:U.target.value})},children:[i.jsx("option",{value:"all",children:"All Marques"}),p.map(U=>i.jsx("option",{value:U,children:U},U))]})]}),i.jsxs("label",{className:"fleet-select-cell",children:[i.jsx("span",{className:"fleet-select-label",children:"Sort"}),i.jsxs("select",{className:"fleet-select",value:z,onChange:U=>R(U.target.value),children:[i.jsx("option",{value:"featured",children:"Featured"}),i.jsx("option",{value:"rate-asc",children:"Rate: Low to High"}),i.jsx("option",{value:"rate-desc",children:"Rate: High to Low"}),i.jsx("option",{value:"year-desc",children:"Year"})]})]}),i.jsxs("button",{type:"button",className:"filter-reset fleet-reset-btn",onClick:$,"aria-label":"Reset all filters",title:"Reset filters",children:[i.jsx(g1,{size:16,"aria-hidden":"true"}),i.jsx("span",{children:"Reset"})]})]})]}),i.jsxs("div",{className:"fleet-status-row",children:[i.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[i.jsx(C1,{size:16,color:"#7C5F25","aria-hidden":"true"}),i.jsxs("span",{children:["Showing ",V.length," of ",et.length," vehicles",v!=="all"?` · ${v}`:""]})]}),i.jsx("div",{className:"fleet-category-pills",role:"group","aria-label":"Quick collection switcher",children:[{id:"all",label:"All (12)"},{id:"luxury",label:"Royal Luxury (6)"},{id:"vintage",label:"Heritage Vintage (6)"}].map(U=>i.jsx("button",{type:"button",className:`fleet-pill ${h===U.id?"active":""}`,onClick:()=>{g(U.id),E({collection:U.id})},children:U.label},U.id))})]}),V.length===0?i.jsxs("div",{className:"fleet-empty",children:[i.jsx("h2",{children:"NO MATCHING VEHICLES"}),i.jsx("p",{children:_u("Try clearing your marque filter or searching for a broader feature like “V12”, “Patratu”, or “Open-top”.")}),i.jsxs("button",{type:"button",className:"button stroke gold w250",onClick:$,children:["RESET ALL FILTERS",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}):Y?i.jsxs(i.Fragment,{children:[D.length>0&&i.jsxs("section",{className:"fleet-group-section","aria-label":"Royal Luxury Collection",children:[i.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[i.jsx("h2",{children:"ROYAL LUXURY COLLECTION"}),i.jsxs("span",{className:"fleet-group-count",children:[D.length," Flagships · 8 hrs / 80 km base"]})]}),xe(D)]}),_.length>0&&i.jsxs("section",{className:"fleet-group-section","aria-label":"Heritage Vintage Collection",children:[i.jsxs("div",{className:"fleet-group-head mg-slide-right",children:[i.jsx("h2",{children:"HERITAGE VINTAGE COLLECTION"}),i.jsxs("span",{className:"fleet-group-count",children:[_.length," Classics · 6 hrs local base"]})]}),xe(_)]})]}):i.jsxs("section",{className:"fleet-group-section","aria-label":"Filtered Fleet Results",children:[H&&i.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[i.jsx("h2",{children:v!=="all"?`${v.toUpperCase()} SELECTION`:h==="vintage"?"HERITAGE VINTAGE RESULTS":h==="luxury"?"ROYAL LUXURY RESULTS":"FILTERED RESULTS"}),i.jsxs("span",{className:"fleet-group-count",children:[V.length," Matched"]})]}),xe(V)]}),i.jsxs("div",{className:"fleet-note-strip mg-slide-right",children:[i.jsxs("div",{children:[i.jsx("h3",{children:"Planning a Multi-Car Baraat Convoy?"}),i.jsx("p",{children:_u("Pair our Heritage Vintage Tourer, Audi A3 Cabriolet, or Mercedes-Benz E-Class with coordinated Honda Civic and Toyota Innova Crysta family escort vehicles dressed in matching paint-safe florals.")})]}),i.jsxs(J,{to:"/convoy",className:"button stroke gold w250",children:["VIEW CONVOY PACKAGES",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]}),i.jsx(Wt,{id:"fleet-inquiry"}),i.jsx(Jt,{})]})},u2=({isOpen:o,onClose:s,carTitle:d,images:u,initialIndex:m=0})=>{const[h,g]=x.useState(m),[v,j]=x.useState(!0),[z,R]=x.useState(0),p=u.length>0?u:["/weddingrental/showcase/vintage-open-tourer-red.jpg"];if(x.useEffect(()=>{o&&(g(m),R(0),j(!0))},[o,m]),x.useEffect(()=>{if(!o)return;const D=_=>{_.key==="Escape"?s():_.key==="ArrowRight"?(g(H=>(H+1)%p.length),R(0)):_.key==="ArrowLeft"?(g(H=>(H-1+p.length)%p.length),R(0)):_.key===" "&&(_.preventDefault(),j(H=>!H))};return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[o,s,p.length]),x.useEffect(()=>{if(!o||!v||p.length<=1)return;const D=50,H=D/3600*100,Y=window.setInterval(()=>{R($=>$+H>=100?(g(B=>(B+1)%p.length),0):$+H)},D);return()=>window.clearInterval(Y)},[o,v,p.length]),!o)return null;const E=()=>{g(D=>(D-1+p.length)%p.length),R(0)},V=()=>{g(D=>(D+1)%p.length),R(0)};return i.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`${d} Gallery Reel`,style:{position:"fixed",inset:0,zIndex:5e3,backgroundColor:"rgba(34, 4, 11, 0.96)",backdropFilter:"blur(12px)",color:"var(--color-ivory)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"1.75em var(--gutter)"},children:[i.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em"},children:[i.jsxs("div",{children:[i.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Gallery Reel"}),i.jsx("h2",{className:"heading-xs",style:{marginTop:"0.2em",color:"var(--color-ivory)"},children:d})]}),i.jsxs("button",{type:"button",onClick:s,className:"hover-text eyebrow paragraph-xs","aria-label":"Close gallery reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-ivory)"},children:[i.jsx("span",{children:"CLOSE"}),i.jsx(ja,{size:16,"aria-hidden":"true"})]})]}),i.jsxs("div",{style:{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",margin:"1.5em 0",overflow:"hidden",border:"0.5px solid var(--color-gold-dim)",backgroundColor:"var(--color-wine-deep)"},children:[i.jsx("img",{src:p[h],alt:`${d} editorial view ${h+1}`,style:{width:"100%",height:"100%",maxHeight:"68dvh",objectFit:"cover"}}),p.length>1&&i.jsxs(i.Fragment,{children:[i.jsx("button",{type:"button",onClick:E,"aria-label":"Previous gallery frame",style:{position:"absolute",left:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:i.jsx(b1,{size:16})}),i.jsx("button",{type:"button",onClick:V,"aria-label":"Next gallery frame",style:{position:"absolute",right:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:i.jsx(N1,{size:16})})]})]}),i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25em",borderTop:"0.5px solid var(--color-gold-dim)",paddingTop:"1em"},children:[i.jsxs("button",{type:"button",onClick:()=>j(D=>!D),"aria-label":v?"Pause reel":"Play reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-gold)",minWidth:"5.5em"},children:[v?i.jsx(Bg,{size:16}):i.jsx(Qu,{size:16}),i.jsx("span",{className:"eyebrow paragraph-xs",children:v?"PAUSE":"PLAY"})]}),i.jsx("div",{style:{flex:1,display:"flex",alignItems:"center",gap:"0.5em"},children:p.map((D,_)=>{const H=_===h,Y=H?z:_<h?100:0;return i.jsx("button",{type:"button","aria-label":`Jump to frame ${_+1}`,onClick:()=>{g(_),R(0)},style:{flex:1,height:"4px",backgroundColor:"rgba(212, 175, 55, 0.22)",position:"relative",overflow:"hidden"},children:i.jsx("span",{style:{position:"absolute",inset:0,width:`${Y}%`,backgroundColor:"var(--color-gold)",transition:H?"none":"width 0.25s ease"}})},`${D}-${_}`)})}),i.jsxs("span",{className:"paragraph-xs eyebrow",style:{color:"var(--color-ivory-muted)",fontVariantNumeric:"tabular-nums"},children:[String(h+1).padStart(2,"0")," / ",String(p.length).padStart(2,"0")]})]})]})},Hu=[{id:"kanke-road",label:"Kanke Road",surcharge:0},{id:"morabadi",label:"Morabadi",surcharge:0},{id:"bariatu",label:"Bariatu",surcharge:0},{id:"ormanjhi",label:"Ormanjhi",surcharge:2500},{id:"patratu-valley",label:"Patratu Valley",surcharge:4500}],Bu=[{id:"baraat-4h",label:"Baraat Arrival · 4 Hrs",multiplier:.75},{id:"wedding-8h",label:"Full Wedding Day · 8 Hrs",multiplier:1},{id:"royal-24h",label:"Royal Weekend · 24 Hrs",multiplier:2.1}],Lu=[{id:"marigold-rose",label:"Fresh Marigold & Rose",cost:3500},{id:"white-orchid",label:"White Orchid Minimal",cost:5500},{id:"unadorned",label:"Unadorned (Factory Finish)",cost:0}],wa=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),d2=({isOpen:o,onClose:s,car:d})=>{const[u,m]=x.useState("2026-11-24"),[h,g]=x.useState("kanke-road"),[v,j]=x.useState("wedding-8h"),[z,R]=x.useState("marigold-rose"),[p,E]=x.useState(!1),V=x.useMemo(()=>Hu.find(G=>G.id===h)??Hu[0],[h]),D=x.useMemo(()=>Bu.find(G=>G.id===v)??Bu[1],[v]),_=x.useMemo(()=>Lu.find(G=>G.id===z)??Lu[0],[z]),H=x.useMemo(()=>{const G=Math.round(d.baseRateInr*D.multiplier),ne=G+V.surcharge+_.cost;return{packageRate:G,zoneSurcharge:V.surcharge,decorCost:_.cost,total:ne}},[d.baseRateInr,D.multiplier,V.surcharge,_.cost]);if(!o)return null;const Y=["WEDDING CAR RENTAL RANCHI — RESERVATION BRIEF",`Vehicle: ${d.name} (${d.year}, ${d.category.toUpperCase()})`,`Chauffeur: ${d.chauffeur} · Dispatch Hub: ${d.hub}`,`Wedding Date: ${u||"TBD"}`,`Ranchi Venue Zone: ${V.label}`,`Service Package: ${D.label}`,`Floral Decor: ${_.label}`,"---",`Package Fare: ${wa(H.packageRate)}`,`Zone Dispatch: ${wa(H.zoneSurcharge)}`,`Floral Styling: ${wa(H.decorCost)}`,`Estimated Total: ${wa(H.total)}`].join(`
`),$=`mailto:bookings@weddingcarrentalranchi.in?subject=${encodeURIComponent(`Wedding Car Inquiry: ${d.name} (${u||"Date TBD"})`)}&body=${encodeURIComponent(Y)}`,B=async()=>{try{await navigator.clipboard.writeText(Y),E(!0),window.setTimeout(()=>E(!1),2e3)}catch{E(!1)}};return i.jsx("div",{role:"dialog","aria-modal":"true","aria-label":`Book ${d.name}`,style:{position:"fixed",inset:0,zIndex:5200,backgroundColor:"rgba(34, 4, 11, 0.88)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.25em",overflowY:"auto"},onClick:G=>{G.target===G.currentTarget&&s()},children:i.jsxs("div",{style:{width:"100%",maxWidth:"44em",backgroundColor:"var(--color-wine)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"2em",position:"relative",maxHeight:"92dvh",overflowY:"auto"},children:[i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em",marginBottom:"1.5em"},children:[i.jsxs("div",{children:[i.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Ranchi Wedding Reservation & Instant Fare Estimator"}),i.jsx("h2",{className:"heading-s",style:{marginTop:"0.25em",color:"var(--color-ivory)"},children:d.name})]}),i.jsx("button",{type:"button",onClick:s,"aria-label":"Close booking estimator",style:{color:"var(--color-ivory-muted)",padding:"0.25em"},children:i.jsx(ja,{size:20})})]}),i.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(16em, 1fr))",gap:"1.25em",marginBottom:"1.5em"},children:[i.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[i.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Wedding Date"}),i.jsx("input",{type:"date",value:u,onChange:G=>m(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"}})]}),i.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[i.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Ranchi Venue / Zone"}),i.jsx("select",{value:h,onChange:G=>g(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Hu.map(G=>i.jsxs("option",{value:G.id,children:[G.label," ",G.surcharge>0?`(+${wa(G.surcharge)})`:"(Included)"]},G.id))})]}),i.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[i.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Service Package"}),i.jsx("select",{value:v,onChange:G=>j(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Bu.map(G=>i.jsx("option",{value:G.id,children:G.label},G.id))})]}),i.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[i.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Floral Decor Styling"}),i.jsx("select",{value:z,onChange:G=>R(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Lu.map(G=>i.jsxs("option",{value:G.id,children:[G.label," ",G.cost>0?`(+${wa(G.cost)})`:""]},G.id))})]})]}),i.jsxs("div",{style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",padding:"1.25em",marginBottom:"1.5em"},children:[i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[i.jsx("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:D.label}),i.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:wa(H.packageRate)})]}),i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[i.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Zone Dispatch (",V.label,")"]}),i.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:wa(H.zoneSurcharge)})]}),i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.75em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.75em"},children:[i.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Floral Styling (",_.label,")"]}),i.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:wa(H.decorCost)})]}),i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[i.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Estimated Total (Chauffeur & Fuel Included)"}),i.jsx("span",{className:"heading-s","data-testid":"booking-total",style:{color:"var(--color-gold-light)",fontVariantNumeric:"tabular-nums"},children:wa(H.total)})]})]}),i.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"1em",justifyContent:"space-between",alignItems:"center"},children:[i.jsxs("button",{type:"button",onClick:B,style:{display:"inline-flex",alignItems:"center",gap:"0.5em",padding:"0.8em 1.25em",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",backgroundColor:"var(--color-wine-mid)"},children:[p?i.jsx(bn,{size:16,color:"#D4AF37"}):i.jsx($b,{size:16}),i.jsx("span",{className:"eyebrow paragraph-xs",children:p?"Copied Brief":"Copy Booking Brief"})]}),i.jsxs("a",{href:$,style:{display:"inline-flex",alignItems:"center",gap:"0.6em",padding:"0.85em 1.5em",backgroundColor:"var(--color-gold)",color:"var(--color-wine-deep)",fontWeight:600},children:[i.jsx(Bo,{size:16}),i.jsx("span",{className:"eyebrow paragraph-xs",children:"Dispatch Booking Email"})]})]})]})})},Uu=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),Zt=o=>o.trim().replace(/\s+(\S+)$/," $1"),Kn=o=>{const s=Zt(o),d=s.split(/(white-glove)/gi);return d.length===1?s:d.map((u,m)=>/^white-glove$/i.test(u)?i.jsx("span",{style:{whiteSpace:"nowrap"},children:u},m):u)};function f2(o){const s=x.useRef(null);return x.useEffect(()=>{const d=s.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(g=>g.classList.add("is-visible"));return}const h=new IntersectionObserver(g=>{g.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),h.unobserve(v.target))})},{threshold:.12});return u.forEach(g=>{g.classList.contains("is-visible")||h.observe(g)}),()=>h.disconnect()},[o]),s}const h2=()=>{const{slug:o}=Eg(),s=x.useMemo(()=>(o?Vg(o):void 0)??et[0],[o]),d=x.useMemo(()=>I1(s.slug),[s.slug]),u=f2(s.slug),[m,h]=x.useState(s.showcaseImg),[g,v]=x.useState(!1),[j,z]=x.useState(0),[R,p]=x.useState(!1);x.useEffect(()=>{h(s.showcaseImg),v(!1),z(0),p(!1),window.scrollTo(0,0)},[s.slug,s.showcaseImg]);const E=x.useMemo(()=>{const B=[],G=ne=>{ne&&!B.includes(ne)&&B.push(ne)};return G(s.showcaseImg),s.galleryImages.forEach(G),s.realEvents.forEach(ne=>{ne.kind!=="clip"&&G(ne.src)}),B},[s.showcaseImg,s.galleryImages,s.realEvents]),V=B=>{if(!B){z(0),v(!0);return}const G=E.indexOf(B);z(G>=0?G:0),v(!0)},D=()=>{const B=document.getElementById("car-inquiry");B?B.scrollIntoView({behavior:"smooth",block:"start"}):p(!0)},_=s.packageBreakdown,H=Ql(s.name),Y=s.category==="luxury"?"LUXURY":"VINTAGE",$=s.category==="luxury"?"/fleet?collection=luxury":"/vintage";return i.jsxs("main",{ref:u,className:"car-detail-mg",children:[i.jsx("style",{children:`
        .car-detail-mg {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 196px;
          min-height: 100vh;
          overflow-x: clip;
        }

        .detail-inner {
          width: min(100% - 60px, 1280px);
          margin: 0 auto;
        }

        .detail-breadcrumb {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
          margin-bottom: 24px;
        }

        .detail-breadcrumb a {
          color: #133922;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .detail-breadcrumb a:hover {
          color: #7C5F25;
        }

        .detail-breadcrumb .current {
          color: #7C5F25;
        }

        .detail-header {
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 36px;
          margin-bottom: 42px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          justify-items: center;
          text-align: center;
        }

        .detail-badge {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.88rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #7C5F25;
          margin-bottom: 10px;
          text-wrap: balance;
        }

        .detail-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 4.8rem;
          line-height: 0.95em;
          letter-spacing: 0.24rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-wrap: balance;
        }

        .detail-subtitle {
          margin: 14px auto 0;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
          opacity: 0.82;
          text-wrap: balance;
        }

        .detail-meta-strip {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 14px;
        }

        .detail-misc-line {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
        }

        .detail-misc-line .sep {
          color: #7C5F25;
          margin: 0 12px;
        }

        .detail-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 2.3rem;
          line-height: 1;
          letter-spacing: 0.04em;
          color: #7C5F25;
          text-transform: uppercase;
          margin: 0;
        }

        .detail-cta-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: 6px;
        }

        .detail-btn-solid-gold {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 24px;
          border: 2px solid #7C5F25;
          background: #7C5F25;
          color: #ffffff;
          text-decoration: none;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.28s ease;
        }

        .detail-btn-solid-gold:hover {
          background: #133922;
          border-color: #133922;
          color: #ffffff;
        }

        .detail-btn-inline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 4px;
        }

        .detail-gallery-stage {
          margin-bottom: 64px;
        }

        .detail-main-image-btn {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 16 / 9;
          padding: 0;
          border: none;
          background: #152a16;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.05);
        }

        .detail-main-image-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .detail-main-image-btn:hover img {
          transform: scale(1.03);
        }

        .detail-zoom-pill {
          position: absolute;
          right: 20px;
          bottom: 20px;
          background: rgba(21, 42, 22, 0.88);
          border: 1.5px solid #c2a05b;
          color: #ffffff;
          padding: 10px 16px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .detail-thumbs {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 12px;
          margin-top: 14px;
        }

        .detail-thumb-btn {
          position: relative;
          aspect-ratio: 16 / 10;
          padding: 0;
          border: 2px solid transparent;
          background: #f2eee7;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }

        .detail-thumb-btn.active,
        .detail-thumb-btn:hover {
          border-color: #c2a05b;
          transform: translateY(-2px);
        }

        .detail-thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .detail-section {
          padding: 72px 0;
          overflow-x: clip;
        }

        .detail-section.grey {
          background-color: #dad6cc;
        }

        .detail-section.grey .detail-section-sub,
        .next-car-band .detail-section-sub,
        .next-car-rate {
          color: #644B1A;
        }

        .detail-section.sand {
          background-color: #ebe7de;
        }

        .detail-section-title {
          font-family: DINCondensed, sans-serif;
          font-size: 3.2rem;
          line-height: 0.98em;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto 12px;
          text-align: center;
          text-wrap: balance;
        }

        .detail-section-sub {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 auto 36px;
          text-align: center;
          text-wrap: balance;
        }

        .specs-two-col {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
          gap: 40px;
          align-items: start;
        }

        .spec-table {
          background: #f2eee7;
          border-top: 2px solid #133922;
          border-bottom: 2px solid #133922;
        }

        .spec-row {
          display: flex;
          justify-content: space-between;
          gap: 18px;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(19, 57, 34, 0.16);
        }

        .spec-row:last-child {
          border-bottom: none;
        }

        .spec-key {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.92rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7C5F25;
          flex: 0 0 42%;
        }

        .spec-val {
          font-family: DINRegular, sans-serif;
          font-size: 0.96rem;
          color: #133922;
          text-align: right;
          flex: 1;
        }

        .package-card-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .package-cell {
          background: #f2eee7;
          border-top: 3px solid #c2a05b;
          padding: 20px 22px;
          box-shadow: 0 10px 18px -10px rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .package-cell.full {
          grid-column: 1 / -1;
          background: #152a16;
          color: #ffffff;
          border-top: 3px solid #c2a05b;
        }

        .package-cell-label {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          margin-bottom: 8px;
          text-wrap: balance;
        }

        .package-cell.full .package-cell-label {
          color: #c2a05b;
        }

        .package-cell-value {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.45rem;
          line-height: 1.15;
          color: #133922;
          margin: 0;
          text-wrap: balance;
        }

        .package-cell.full .package-cell-value {
          color: #ffffff;
          font-size: 1.8rem;
        }

        .package-cell-copy {
          font-family: DINLight, sans-serif;
          font-size: 0.94rem;
          line-height: 1.55;
          color: #133922;
          margin: 6px auto 0;
          max-width: 560px;
          text-wrap: pretty;
        }

        .package-cell.full .package-cell-copy {
          color: rgba(255, 255, 255, 0.86);
        }

        .convoy-rate-line {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 16px;
          width: 100%;
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid rgba(194, 160, 91, 0.35);
        }

        .convoy-rate-num {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.8rem;
          color: #c2a05b;
          text-transform: uppercase;
        }

        .description-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          gap: 48px;
          align-items: start;
        }

        .description-copy {
          font-family: DINLight, sans-serif;
          font-size: 1.1rem;
          line-height: 1.75;
          color: #133922;
          margin: 0 0 28px;
          max-width: 58ch;
          text-align: left;
          text-wrap: pretty;
        }

        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 16px;
        }

        .highlight-box {
          background: #f2eee7;
          padding: 20px;
          border-bottom: 3px solid #133922;
          text-align: center;
        }

        .highlight-box h4 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 0 12px;
          text-wrap: balance;
        }

        .highlight-box ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .highlight-box li {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 8px;
          font-family: DINRegular, sans-serif;
          font-size: 0.94rem;
          color: #133922;
          text-wrap: pretty;
        }

        .reviews-stack {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .review-card {
          background: #f2eee7;
          padding: 26px 28px;
          border-top: 3px solid #c2a05b;
          box-shadow: 0 10px 20px -12px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .review-quote {
          font-family: DINLight, sans-serif;
          font-size: 1.04rem;
          line-height: 1.65;
          color: #133922;
          margin: 12px auto 14px;
          max-width: 560px;
          text-align: center;
          text-wrap: pretty;
        }

        .review-author {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
        }

        .trust-inline-banner {
          margin-top: 40px;
          background: #152a16;
          color: #ffffff;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 18px;
          border-top: 4px solid #c2a05b;
        }

        .trust-inline-banner strong {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.35rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #c2a05b;
          display: block;
          margin-bottom: 6px;
          text-wrap: balance;
        }

        .trust-inline-banner span {
          display: block;
          max-width: 760px;
          margin: 0 auto;
          font-family: DINLight, sans-serif;
          font-size: 0.96rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.88);
          text-wrap: pretty;
        }

        .events-grid-mg {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .event-photo-tile {
          display: flex;
          flex-direction: column;
          text-align: center;
          align-items: center;
          padding: 0;
          background: #f2eee7;
          border: 1px solid rgba(19, 57, 34, 0.14);
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .event-photo-tile:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12);
        }

        .event-photo-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: #152a16;
        }

        .event-photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.55s ease;
        }

        .event-photo-tile:hover .event-photo-frame img {
          transform: scale(1.05);
        }

        .event-badge-overlay {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(21, 42, 22, 0.88);
          color: #c2a05b;
          padding: 6px 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .event-body {
          padding: 20px;
          text-align: center;
          width: 100%;
        }

        .event-venue {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 0 6px;
        }

        .event-title {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 0 8px;
          text-wrap: balance;
        }

        .event-caption {
          font-family: DINLight, sans-serif;
          font-size: 0.92rem;
          line-height: 1.5;
          color: #133922;
          margin: 0 auto;
          text-align: center;
          text-wrap: pretty;
        }

        .event-placeholder-tile {
          background: #f2eee7;
          border: 1.5px dashed #c2a05b;
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          min-height: 290px;
        }

        .placeholder-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1.5px solid #c2a05b;
          color: #7C5F25;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .placeholder-tag {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          border-bottom: 1px solid #c2a05b;
          padding-bottom: 2px;
          margin-bottom: 10px;
        }

        .next-car-band {
          background: #dad6cc;
          padding: 72px 0;
          border-top: 2px solid #c2a05b;
          overflow-x: clip;
        }

        .next-car-card {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 44px;
          align-items: center;
        }

        .next-car-image {
          display: block;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12);
          background: #152a16;
        }

        .next-car-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .next-car-image:hover img {
          transform: scale(1.04);
        }

        .next-car-copy {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .next-car-copy h3 {
          font-family: DINCondensed, sans-serif;
          font-size: 3.4rem;
          line-height: 0.96em;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
          color: #133922;
          margin: 8px auto 12px;
          text-wrap: balance;
        }

        .next-car-meta {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
          margin-bottom: 10px;
          text-wrap: balance;
        }

        .next-car-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.8rem;
          color: #644B1A;
          margin: 0 0 26px;
        }

        @media (max-width: 1024px) {
          .car-detail-mg {
            padding-top: 144px;
          }

          .detail-header,
          .specs-two-col,
          .description-grid,
          .next-car-card {
            grid-template-columns: 1fr;
          }

          .detail-meta-strip {
            align-items: center;
            text-align: center;
          }

          .detail-cta-row {
            justify-content: center;
          }

          .events-grid-mg {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .car-detail-mg {
            padding-top: 144px;
          }

          .detail-inner {
            width: min(100% - 30px, 1280px);
          }

          .detail-header h1 {
            font-size: 2.9rem;
            letter-spacing: 0.14rem;
          }

          .detail-section {
            padding: 52px 0;
          }

          .detail-section-title,
          .next-car-copy h3 {
            font-size: 2.2rem;
            letter-spacing: 0.12rem;
          }

          .package-card-grid,
          .events-grid-mg {
            grid-template-columns: 1fr;
          }

          .spec-row {
            flex-direction: column;
            gap: 4px;
          }

          .spec-val {
            text-align: left;
          }

          .detail-cta-row {
            width: 100%;
          }

          .detail-cta-row > * {
            flex: 1 1 100%;
          }
        }
      `}),i.jsxs("section",{className:"detail-inner",children:[i.jsxs("nav",{className:"detail-breadcrumb","aria-label":"Breadcrumb",children:[i.jsx(J,{to:"/fleet",children:"FLEET"}),i.jsx(Xi,{size:14,"aria-hidden":"true"}),i.jsx(J,{to:$,children:Y}),i.jsx(Xi,{size:14,"aria-hidden":"true"}),i.jsx("span",{className:"current",children:s.name})]}),i.jsxs("header",{className:"detail-header",children:[i.jsxs("div",{children:[i.jsxs("span",{className:"detail-badge",children:[s.badgeAccent," · ",s.locationHub]}),i.jsx("h1",{children:s.name}),i.jsxs("p",{className:"detail-subtitle",children:[Kn(s.chauffeurTier)," · ",s.seating," · Plate ",s.plateCode]})]}),i.jsxs("div",{className:"detail-meta-strip",children:[i.jsxs("div",{className:"detail-misc-line",children:[i.jsxs("span",{children:["YEAR ",s.year]}),i.jsx("span",{className:"sep",children:"|"}),i.jsx("span",{children:_.baseDurationKm})]}),i.jsx("h3",{className:"detail-rate",children:s.rate}),i.jsxs("div",{className:"detail-cta-row",children:[i.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"detail-btn-solid-gold",children:[i.jsx(Lo,{size:18,"aria-hidden":"true"}),i.jsx("span",{children:"WHATSAPP AVAILABILITY"})]}),i.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:D,children:["REQUEST BOOKING",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]}),i.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:()=>p(!0),children:[i.jsx(Lb,{size:16,"aria-hidden":"true"}),i.jsx("span",{children:"ESTIMATOR"})]})]})]})]}),i.jsxs("div",{className:"detail-gallery-stage",children:[i.jsxs("button",{type:"button",className:"detail-main-image-btn",onClick:()=>V(m),"aria-label":`Open ${s.name} full gallery lightbox`,children:[i.jsx("img",{src:m,alt:`${s.name} showcase`}),i.jsxs("span",{className:"detail-zoom-pill",children:[i.jsx(l1,{size:16,"aria-hidden":"true"}),i.jsxs("span",{children:["VIEW GALLERY (",E.length,")"]})]})]}),E.length>1&&i.jsx("div",{className:"detail-thumbs",role:"list","aria-label":"Vehicle gallery thumbnails",children:E.map((B,G)=>i.jsx("button",{type:"button",className:`detail-thumb-btn ${m===B?"active":""}`,onClick:()=>{h(B),V(B)},"aria-label":`View ${s.name} photo ${G+1}`,children:i.jsx("img",{src:B,alt:`${s.name} gallery thumbnail ${G+1}`})},`${B}-${G}`))})]})]}),i.jsx("section",{className:"detail-section grey",children:i.jsxs("div",{className:"detail-inner",children:[i.jsx("h2",{className:"detail-section-title",children:"TECHNICAL & PACKAGE DATA"}),i.jsx("p",{className:"detail-section-sub",children:"Transparent Ranchi Chauffeur Tariff · Zero Hidden Surcharges"}),i.jsxs("div",{className:"specs-two-col",children:[i.jsxs("div",{className:"spec-table mg-slide-left",role:"table","aria-label":`${s.name} specifications`,children:[i.jsxs("div",{className:"spec-row",role:"row",children:[i.jsx("span",{className:"spec-key",role:"rowheader",children:"Collection"}),i.jsx("span",{className:"spec-val",role:"cell",children:s.category==="luxury"?"Royal Luxury Fleet":"Heritage Vintage Fleet"})]}),i.jsxs("div",{className:"spec-row",role:"row",children:[i.jsx("span",{className:"spec-key",role:"rowheader",children:"Model Year"}),i.jsx("span",{className:"spec-val",role:"cell",children:s.year})]}),i.jsxs("div",{className:"spec-row",role:"row",children:[i.jsx("span",{className:"spec-key",role:"rowheader",children:"Dispatch Hub"}),i.jsx("span",{className:"spec-val",role:"cell",children:s.locationHub})]}),i.jsxs("div",{className:"spec-row",role:"row",children:[i.jsx("span",{className:"spec-key",role:"rowheader",children:"Service Coverage"}),i.jsx("span",{className:"spec-val",role:"cell",children:s.coverage})]}),s.specs.map(B=>i.jsxs("div",{className:"spec-row",role:"row",children:[i.jsx("span",{className:"spec-key",role:"rowheader",children:B.label}),i.jsx("span",{className:"spec-val",role:"cell",children:Kn(B.value)})]},B.label))]}),i.jsxs("div",{className:"package-card-grid mg-slide-right",children:[i.jsxs("div",{className:"package-cell",children:[i.jsxs("span",{className:"package-cell-label",children:[i.jsx(td,{size:14,"aria-hidden":"true"}),"Base Duration & Distance"]}),i.jsx("p",{className:"package-cell-value",children:_.baseDurationKm}),i.jsx("p",{className:"package-cell-copy",children:Zt(`Standard rate: ${s.rate}`)})]}),i.jsxs("div",{className:"package-cell",children:[i.jsx("span",{className:"package-cell-label",children:"Extra Hour / Extra Km Rate"}),i.jsxs("p",{className:"package-cell-value",children:[Uu(_.extraHourRateInr)," / hr"]}),i.jsx("p",{className:"package-cell-copy",children:Zt(`Extra distance: ${Uu(_.extraKmRateInr)} / km beyond base limit`)})]}),i.jsxs("div",{className:"package-cell",children:[i.jsxs("span",{className:"package-cell-label",children:[i.jsx(a1,{size:14,"aria-hidden":"true"}),"Fuel Included"]}),i.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Zt(_.fuelIncluded)})]}),i.jsxs("div",{className:"package-cell",children:[i.jsxs("span",{className:"package-cell-label",children:[i.jsx(Lg,{size:14,"aria-hidden":"true"}),"Uniformed Chauffeur"]}),i.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Kn(_.chauffeurIncluded)})]}),i.jsxs("div",{className:"package-cell",children:[i.jsxs("span",{className:"package-cell-label",children:[i.jsx(Xu,{size:14,"aria-hidden":"true"}),"Included Floral / Ribbon Decor"]}),i.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Zt(_.floralDecorOptions.included)})]}),i.jsxs("div",{className:"package-cell",children:[i.jsxs("span",{className:"package-cell-label",children:[i.jsx(Xu,{size:14,"aria-hidden":"true"}),"Custom Floral Upgrade"]}),i.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Zt(_.floralDecorOptions.customizable)})]}),i.jsxs("div",{className:"package-cell full",children:[i.jsxs("span",{className:"package-cell-label",children:[i.jsx(Uo,{size:14,"aria-hidden":"true"}),"Multi-Car Baraat Convoy Package"]}),i.jsx("p",{className:"package-cell-value",children:_.convoyPackage.title}),i.jsx("p",{className:"package-cell-copy",children:Zt(_.convoyPackage.composition)}),i.jsx("p",{className:"package-cell-copy",children:Zt(_.convoyPackage.note)}),i.jsxs("div",{className:"convoy-rate-line",children:[i.jsxs("span",{className:"convoy-rate-num",children:["Starting ",Uu(_.convoyPackage.startingRateInr)]}),i.jsxs(J,{to:"/convoy",className:"button stroke gold",children:["EXPLORE CONVOY TIERS",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})]})]})]})}),i.jsx("section",{className:"detail-section sand",children:i.jsxs("div",{className:"detail-inner",children:[i.jsx("h2",{className:"detail-section-title",children:"DESCRIPTION"}),i.jsx("p",{className:"detail-section-sub",children:"Crafted for Ranchi Baraats, Vidaais & Grand Receptions"}),i.jsxs("div",{className:"description-grid",children:[i.jsxs("div",{className:"mg-slide-left",children:[i.jsx("p",{className:"description-copy",children:Kn(s.description)}),i.jsx("div",{className:"highlights-grid",children:s.highlights.map(B=>i.jsxs("div",{className:"highlight-box",children:[i.jsx("h4",{children:Kn(B.category)}),i.jsx("ul",{children:B.items.map(G=>i.jsxs("li",{children:[i.jsx(bn,{size:15,color:"#7C5F25",style:{flexShrink:0},"aria-hidden":"true"}),i.jsx("span",{children:Kn(G)})]},G))})]},B.category))})]}),i.jsx("div",{className:"reviews-stack mg-slide-right",children:s.reviews.map((B,G)=>i.jsxs("blockquote",{className:"review-card",style:{margin:0},children:[i.jsx("div",{style:{display:"inline-flex",gap:4},"aria-label":`${B.rating} out of 5 stars`,children:[1,2,3,4,5].map(ne=>i.jsx(E1,{size:14,fill:ne<=Math.round(B.rating)?"#7C5F25":"transparent",stroke:"#7C5F25","aria-hidden":"true"},ne))}),i.jsxs("p",{className:"review-quote",children:["“",Kn(B.quote),"”"]}),i.jsx("div",{className:"review-author",children:B.author})]},G))})]}),i.jsxs("div",{className:"trust-inline-banner mg-slide-left",children:[i.jsxs("div",{children:[i.jsx("strong",{children:Fn.title}),i.jsx("span",{children:Zt(`${Ut.title} · ${Ut.weddingsServed} · Arrives ${Fn.arrivalWindow} early with standby backup support.`)})]}),i.jsxs(J,{to:"/faq",className:"button stroke gold",children:["READ BOOKING FAQ",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})}),i.jsx("section",{className:"detail-section grey",children:i.jsxs("div",{className:"detail-inner",children:[i.jsx("h2",{className:"detail-section-title",children:"REAL EVENT GALLERY & CLIPS"}),i.jsx("p",{className:"detail-section-sub",children:"Verified Ranchi Weddings & Upcoming Couple Media Slots"}),i.jsx("div",{className:"events-grid-mg",children:s.realEvents.map((B,G)=>B.src&&B.kind==="clip"?i.jsxs("div",{className:`event-photo-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsxs("div",{className:"event-photo-frame",children:[i.jsx("video",{src:B.src,controls:!0,playsInline:!0,muted:!0,loop:!0,preload:"metadata","aria-label":`${B.title} — ${B.venue}`,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),i.jsxs("span",{className:"event-badge-overlay",style:{pointerEvents:"none"},children:[i.jsx(Qp,{size:13,"aria-hidden":"true"}),i.jsx("span",{children:"EVENT CLIP"})]})]}),i.jsxs("div",{className:"event-body",children:[i.jsx("p",{className:"event-venue",children:B.venue}),i.jsx("h3",{className:"event-title",children:B.title}),i.jsx("p",{className:"event-caption",children:Zt(B.caption)})]})]},B.id):B.src?i.jsxs("button",{type:"button",className:`event-photo-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,onClick:()=>V(B.src),"aria-label":`Open ${B.title} at ${B.venue}`,children:[i.jsxs("div",{className:"event-photo-frame",children:[i.jsx("img",{src:B.src,alt:`${B.title} — ${B.venue}`}),i.jsxs("span",{className:"event-badge-overlay",children:[i.jsx(Gu,{size:13,"aria-hidden":"true"}),i.jsx("span",{children:"REAL PHOTO"})]})]}),i.jsxs("div",{className:"event-body",children:[i.jsx("p",{className:"event-venue",children:B.venue}),i.jsx("h3",{className:"event-title",children:B.title}),i.jsx("p",{className:"event-caption",children:Zt(B.caption)})]})]},B.id):i.jsxs("div",{className:`event-placeholder-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsxs("div",{children:[i.jsx("div",{className:"placeholder-icon-badge","aria-hidden":"true",children:B.kind==="clip"?i.jsx(Qp,{size:20}):i.jsx(Gu,{size:20})}),i.jsx("span",{className:"placeholder-tag",children:B.kind==="clip"?"WEDDING CLIP SLOT":"CLIENT PHOTO SLOT"}),i.jsx("p",{className:"event-venue",children:B.venue}),i.jsx("h3",{className:"event-title",children:B.title})]}),i.jsx("p",{className:"event-caption",children:Zt(B.caption)})]},B.id))})]})}),i.jsx("section",{className:"next-car-band",children:i.jsxs("div",{className:"detail-inner",children:[i.jsx("p",{className:"detail-section-sub",style:{marginBottom:18},children:"NEXT VEHICLE"}),i.jsxs("div",{className:"next-car-card",children:[i.jsx(J,{to:`/car/${d.slug}`,className:"next-car-image mg-slide-left",children:i.jsx("img",{src:d.showcaseImg,alt:d.name})}),i.jsxs("div",{className:"next-car-copy mg-slide-right",children:[i.jsxs("div",{className:"next-car-meta",children:[d.category==="luxury"?"ROYAL LUXURY":"HERITAGE VINTAGE"," · YEAR"," ",d.year," · ",d.packageBreakdown.baseDurationKm]}),i.jsx("h3",{children:d.name}),i.jsx("p",{className:"next-car-rate",children:d.rate}),i.jsx(J,{to:`/car/${d.slug}`,className:"button stroke gold w250",children:i.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[i.jsx("span",{children:"EXPLORE VEHICLE"}),i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})]})]})}),i.jsx(Wt,{id:"car-inquiry",preselectedCar:s.name}),i.jsx(Jt,{}),i.jsx(u2,{isOpen:g,onClose:()=>v(!1),carTitle:s.name,images:E,initialIndex:j}),i.jsx(d2,{isOpen:R,onClose:()=>p(!1),car:{name:s.name,slug:s.slug,category:s.category,baseRateInr:s.baseRateInr,year:Number(s.year)||2024,hub:s.locationHub,chauffeur:s.chauffeurTier}})]})},m2={jamshedpur:{name:"Jamshedpur",eyebrow:"OUTSTATION JHARKHAND DISPATCH · RANCHI TO JAMSHEDPUR",title:"WEDDING CAR RENTAL IN JAMSHEDPUR",lead:"Chauffeur-driven Mercedes-Benz E-Class, Audi A3 Cabriolet, 1934 Open-Top Vintage Tourer, Honda Civic, and Toyota Innova Crysta dispatched from Ranchi for royal Baraats, Vidaais, and hotel receptions across Jamshedpur.",distanceNote:"Approx. 130 km via NH-33 (2.5–3 hrs highway transit)",venuesHeading:"JAMSHEDPUR VENUES & NEIGHBOURHOODS WE SERVE",venuesSub:"BISTUPUR · SAKCHI · SONARI · TELCO · ADITYAPUR",venues:["The Alcor Hotel, Bistupur","Ramada by Wyndham, Bistupur","The Sonnet, Bistupur","Vivanta / Beldih Club & Golmuri","Sakchi & Mango Banquet Estates","Sonari & Telco Club Grounds"],logisticsPoints:["Transparent highway per-km, NHAI toll, and driver overnight allowance quoted upfront—zero hidden fees.","Modern luxury sedans and SUVs arrive 30–45 minutes before your muhurat; 1934 Vintage Tourer travels strictly via flatbed carrier.","Paint-safe fresh floral bonnet styling and satin ribbons mounted prior to venue staging.","Standby luxury backup assurance from our Ranchi Kanke Road fleet hub."],siblingPath:"/wedding-car-rental-dhanbad",siblingLabel:"Explore Dhanbad Wedding Cars"},dhanbad:{name:"Dhanbad",eyebrow:"OUTSTATION JHARKHAND DISPATCH · RANCHI TO DHANBAD",title:"WEDDING CAR RENTAL IN DHANBAD",lead:"Reserve chauffeur-driven luxury and 1934 heritage vintage wedding cars for Dhanbad Baraats, bridal Vidaais, and grand receptions. Direct dispatch from our Ranchi fleet with upfront outstation terms.",distanceNote:"Approx. 165 km via NH-18 / NH-20 (3.5–4 hrs highway transit)",venuesHeading:"DHANBAD VENUES & CORRIDORS WE SERVE",venuesSub:"BANK MORE · SARAIDHELA · HIRAPUR · BARTAND · GOVINDPUR",venues:["Wedlock Greens Hotel & Resort","Cocoon Luxury Business Hotel","The Seventeen Degrees Hotel","Bank More & Bartand Banquet Halls","Saraidhela & Hirapur Estates","Govindpur & Jharia Wedding Grounds"],logisticsPoints:["Upfront outstation package with clear highway per-km rates, NHAI tolls, and chauffeur overnight allowance.","On-time 30–45 minute pre-muhurat staging; 1934 Crimson & Silver Open-Top Tourer delivered via dedicated flatbed carrier.","White-glove uniformed chauffeurs trained in hotel porte-cochère and baraat procession pacing.","Fresh ivory rose, orchid, or marigold floral bonnet dressing included with every booking."],siblingPath:"/wedding-car-rental-jamshedpur",siblingLabel:"Explore Jamshedpur Wedding Cars"}},p2=`
  .city-page {
    background-color: #ebe7de;
    color: #133922;
    min-height: 100vh;
    overflow-x: clip;
  }

  .city-hero {
    background-color: #152a16;
    color: #ffffff;
    padding: 170px 0 84px;
    text-align: center;
    border-bottom: 2px solid #c2a05b;
  }

  .city-container {
    width: min(100% - 60px, 1280px);
    margin: 0 auto;
  }

  .city-eyebrow {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c2a05b;
    margin: 0 auto 14px;
  }

  .city-hero h1 {
    font-family: DINCondensed, sans-serif;
    font-size: clamp(2.8rem, 5vw, 5rem);
    line-height: 0.96em;
    letter-spacing: 0.24rem;
    text-transform: uppercase;
    color: #ffffff;
    margin: 0 auto;
    max-width: 980px;
  }

  .city-hero-lead {
    max-width: 760px;
    margin: 22px auto 0;
    font-family: DINLight, sans-serif;
    font-size: 1.05rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.88);
  }

  .city-hero-meta {
    margin-top: 22px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 18px;
    border: 1px solid rgba(194, 160, 91, 0.5);
    color: #f5efe6;
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.92rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .city-band {
    padding: 80px 0;
  }

  .city-band.grey {
    background-color: #dad6cc;
  }

  .city-band-title {
    font-family: DINCondensed, sans-serif;
    font-size: clamp(2.2rem, 3.6vw, 3.4rem);
    line-height: 0.98em;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 auto 12px;
    text-align: center;
  }

  .city-band-sub {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7c5f25;
    margin: 0 auto 40px;
    text-align: center;
  }

  .city-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }

  .city-panel {
    background: #f2eee7;
    padding: 32px 28px;
    border-top: 3px solid #c2a05b;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.12);
  }

  .city-panel h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.35rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .city-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 12px;
  }

  .city-list li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-family: DINLight, sans-serif;
    font-size: 0.98rem;
    line-height: 1.55;
    color: #133922;
  }

  .city-fleet-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .city-cta-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
    margin-top: 42px;
  }

  @media (max-width: 1024px) {
    .city-fleet-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 768px) {
    .city-container {
      width: min(100% - 32px, 1280px);
    }
    .city-grid-2,
    .city-fleet-grid {
      grid-template-columns: 1fr;
    }
  }
`,lg=({city:o})=>{const s=m2[o];return i.jsxs("main",{className:"city-page",children:[i.jsx("style",{children:p2}),i.jsx("header",{className:"city-hero",children:i.jsxs("div",{className:"city-container",children:[i.jsx("p",{className:"city-eyebrow",children:s.eyebrow}),i.jsx("h1",{children:s.title}),i.jsx("p",{className:"city-hero-lead",children:s.lead}),i.jsxs("div",{className:"city-hero-meta",children:[i.jsx(Qi,{size:16,"aria-hidden":"true"}),i.jsx("span",{children:s.distanceNote})]}),i.jsxs("div",{className:"city-cta-row",style:{marginTop:30},children:[i.jsxs("a",{href:We.phoneHref,className:"button stroke gold w250",children:["CALL ",We.phone]}),i.jsx(J,{to:"/contact",className:"button stroke gold w250",children:"CHECK LAGAN DATE"})]})]})}),i.jsx("section",{className:"city-band",children:i.jsxs("div",{className:"city-container",children:[i.jsx("h2",{className:"city-band-title",children:s.venuesHeading}),i.jsx("p",{className:"city-band-sub",children:s.venuesSub}),i.jsxs("div",{className:"city-grid-2",children:[i.jsxs("article",{className:"city-panel",children:[i.jsxs("h3",{children:[i.jsx(td,{size:20,"aria-hidden":"true"}),"Key ",s.name," Wedding Venues"]}),i.jsx("ul",{className:"city-list",children:s.venues.map(d=>i.jsxs("li",{children:[i.jsx(Qi,{size:16,style:{flexShrink:0,marginTop:4,color:"#7c5f25"},"aria-hidden":"true"}),i.jsx("span",{children:d})]},d))})]}),i.jsxs("article",{className:"city-panel",children:[i.jsxs("h3",{children:[i.jsx(Uo,{size:20,"aria-hidden":"true"}),"Outstation Dispatch & Guarantee"]}),i.jsx("ul",{className:"city-list",children:s.logisticsPoints.map(d=>i.jsxs("li",{children:[i.jsx(bn,{size:16,style:{flexShrink:0,marginTop:4,color:"#7c5f25"},"aria-hidden":"true"}),i.jsx("span",{children:d})]},d))})]})]}),i.jsxs("p",{style:{maxWidth:820,margin:"32px auto 0",textAlign:"center",fontFamily:"DINLight, sans-serif",fontSize:"0.96rem",lineHeight:1.65,color:"#133922"},children:[i.jsxs("strong",{children:[Fn.title,":"]})," ",Va.terms]})]})}),i.jsx("section",{className:"city-band grey",children:i.jsxs("div",{className:"city-container",children:[i.jsxs("h2",{className:"city-band-title",children:["CHAUFFEUR FLEET AVAILABLE FOR ",s.name.toUpperCase()]}),i.jsxs("p",{className:"city-band-sub",children:[i.jsx(_g,{size:16,style:{verticalAlign:"text-bottom",marginRight:6},"aria-hidden":"true"}),"LUXURY SEDANS · OPEN-TOP CABRIOLET · 1934 VINTAGE TOURER · EXECUTIVE MPV"]}),i.jsx("div",{className:"city-fleet-grid",children:et.map(d=>i.jsx(ad,{car:d},d.slug))}),i.jsxs("div",{className:"city-cta-row",children:[i.jsx(J,{to:"/fleet",className:"button stroke gold w250",children:"FULL FLEET & RATES"}),i.jsx(J,{to:s.siblingPath,className:"button stroke gold w250",children:s.siblingLabel.toUpperCase()})]})]})}),i.jsx(Wt,{id:`city-inquiry-${o}`}),i.jsx(Jt,{})]})},g2=()=>i.jsx("main",{style:{minHeight:"75vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"6rem 1.5rem 4rem",background:"#152a16",color:"#f5efe6",textAlign:"center"},children:i.jsxs("div",{style:{maxWidth:"600px"},children:[i.jsx("p",{style:{letterSpacing:"0.18em",textTransform:"uppercase",fontSize:"0.8rem",opacity:.75},children:"404 — Page Not Found"}),i.jsx("h1",{style:{fontSize:"clamp(2rem, 4vw, 3rem)",margin:"0.75rem 0 1rem"},children:"This Route Is Not In Our Convoy"}),i.jsx("p",{style:{opacity:.85,lineHeight:1.6,marginBottom:"2rem"},children:"The page you requested may have moved. Explore our chauffeur-driven luxury and 1934 vintage wedding cars in Ranchi below, or call our concierge directly."}),i.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",justifyContent:"center"},children:[i.jsx(J,{to:"/",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Home"}),i.jsx(J,{to:"/fleet",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Wedding Fleet"}),i.jsx(J,{to:"/vintage",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"1934 Vintage Tourer"}),i.jsx(J,{to:"/wedding-car-rental-jamshedpur",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Jamshedpur Weddings"}),i.jsx(J,{to:"/wedding-car-rental-dhanbad",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Dhanbad Weddings"}),i.jsx(J,{to:"/contact",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Book Now"}),i.jsxs("a",{href:We.phoneHref,style:{padding:"0.75rem 1.25rem",background:"#f5efe6",color:"#152a16",textDecoration:"none",fontWeight:600},children:["Call ",We.phone]})]})]})}),y2=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),Se=o=>o.trim().replace(/\s+(\S+)$/," $1"),Gg=o=>{const s=Se(o),d=s.split(/(white-glove)/gi);return d.length===1?s:d.map((u,m)=>/^white-glove$/i.test(u)?i.jsx("span",{style:{whiteSpace:"nowrap"},children:u},m):u)};function wn(o){const s=x.useRef(null);return x.useEffect(()=>{const d=s.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(g=>g.classList.add("is-visible"));return}const h=new IntersectionObserver(g=>{g.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),h.unobserve(v.target))})},{threshold:.12});return u.forEach(g=>{g.classList.contains("is-visible")||h.observe(g)}),()=>h.disconnect()},[o]),s}const Nn=`
  .info-page {
    background-color: #ebe7de;
    color: #133922;
    min-height: 100vh;
    overflow-x: clip;
  }

  .info-hero {
    background-color: #152a16;
    color: #ffffff;
    padding: 170px 0 80px;
    text-align: center;
    position: relative;
    border-bottom: 2px solid #c2a05b;
    overflow-x: clip;
  }

  .info-container {
    width: min(100% - 60px, 1280px);
    margin: 0 auto;
  }

  .info-eyebrow {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c2a05b;
    margin: 0 auto 14px;
    text-align: center;
    text-wrap: balance;
  }

  .info-hero h1 {
    font-family: DINCondensed, sans-serif;
    font-size: 5rem;
    line-height: 0.95em;
    letter-spacing: 0.28rem;
    text-transform: uppercase;
    color: #ffffff;
    margin: 0 auto;
    text-align: center;
    text-wrap: balance;
  }

  .info-hero-lead {
    max-width: 720px;
    margin: 22px auto 0;
    font-family: DINLight, sans-serif;
    font-size: 1.05rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.88);
    text-align: center;
    text-wrap: pretty;
  }

  .info-band {
    padding: 84px 0;
    overflow-x: clip;
  }

  .info-band.sand {
    background-color: #ebe7de;
    color: #133922;
  }

  .info-band.grey {
    background-color: #dad6cc;
    color: #133922;
  }

  .info-band.grey .info-band-sub,
  .info-band.grey .info-milestone-year {
    color: #644B1A;
  }

  .info-band.green {
    background-color: #152a16;
    color: #ffffff;
  }

  .info-band-title {
    font-family: DINCondensed, sans-serif;
    font-size: 3.4rem;
    line-height: 0.98em;
    letter-spacing: 0.22rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 auto 14px;
    text-align: center;
    text-wrap: balance;
    max-width: 960px;
  }

  .info-band.green .info-band-title {
    color: #ffffff;
  }

  .info-band-sub {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0 auto 36px;
    text-align: center;
    text-wrap: balance;
    max-width: 760px;
  }

  .info-band.green .info-band-sub {
    color: #c2a05b;
  }

  .info-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
  }

  .info-stat-card {
    background: #f2eee7;
    padding: 28px 24px;
    border-top: 3px solid #c2a05b;
    text-align: center;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.12);
  }

  .info-stat-num {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 2.3rem;
    line-height: 1;
    color: #7C5F25;
    margin: 0 0 8px;
    text-transform: uppercase;
  }

  .info-stat-label {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #133922;
    margin: 0;
    text-wrap: balance;
  }

  .info-split {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 48px;
    align-items: center;
  }

  .info-split-copy {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .info-cta-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
    margin-top: 26px;
  }

  .info-image-frame {
    aspect-ratio: 15 / 10;
    overflow: hidden;
    background: #152a16;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12);
  }

  .info-image-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .info-copy {
    font-family: DINLight, sans-serif;
    font-size: 1.02rem;
    line-height: 1.72;
    color: #133922;
    margin: 0 auto 18px;
    max-width: 760px;
    text-align: center;
    text-wrap: pretty;
  }

  .info-split-copy .info-copy,
  .info-copy.info-prose {
    width: 100%;
    max-width: 58ch;
    text-align: left;
    text-wrap: pretty;
  }

  .info-band.green .info-copy {
    color: rgba(255, 255, 255, 0.88);
  }

  .info-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .info-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }

  .info-card {
    background: #f2eee7;
    padding: 28px;
    border-top: 3px solid #c2a05b;
    box-shadow: 0 16px 24px -14px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
  }

  .info-card h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.65rem;
    line-height: 1.05;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #133922;
    margin: 0;
    text-wrap: balance;
  }

  .info-card-meta {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.88rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0;
    text-align: center;
    text-wrap: balance;
  }

  .faq-concierge-banner .info-card-meta {
    color: #c2a05b;
  }

  .info-card-rate {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.75rem;
    color: #7C5F25;
    margin: 4px 0;
    text-transform: uppercase;
  }

  .info-checklist {
    list-style: none;
    padding: 0;
    margin: 8px auto 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    max-width: 520px;
  }

  .info-checklist li {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    text-align: center;
    gap: 8px;
    font-family: DINRegular, sans-serif;
    font-size: 0.95rem;
    line-height: 1.45;
    color: #133922;
    text-wrap: pretty;
  }

  .info-milestone-row {
    display: grid;
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 8px;
    padding: 26px 0;
    border-bottom: 1px solid rgba(19, 57, 34, 0.2);
  }

  .info-milestone-row:last-child {
    border-bottom: none;
  }

  .info-milestone-year {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 2rem;
    color: #7C5F25;
    line-height: 1;
  }

  .info-milestone-title {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.35rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 6px;
    text-wrap: balance;
  }

  /* Partner / Venue Grid matching mygarage.dk */
  .venue-partner-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .venue-tile {
    background: #f2eee7;
    padding: 30px 24px 34px;
    text-align: center;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    min-height: 190px;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
  }

  .venue-tile::after {
    content: "";
    position: absolute;
    left: calc(50% - 60px);
    bottom: 0;
    width: 120px;
    height: 3px;
    background: #133922;
    transition: background 0.3s ease;
  }

  .venue-tile:hover {
    transform: translateY(-6px);
  }

  .venue-tile:hover::after {
    background: #c2a05b;
  }

  .venue-tile-cat {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.82rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0 0 8px;
  }

  .venue-tile h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.45rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 10px;
    text-wrap: balance;
  }

  .venue-tile p {
    font-family: DINLight, sans-serif;
    font-size: 0.92rem;
    line-height: 1.5;
    color: #133922;
    margin: 0 auto;
    text-wrap: pretty;
  }

  /* Stories */
  .story-filter-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-bottom: 42px;
  }

  .story-filter-btn {
    background: transparent;
    border: 2px solid #c2a05b;
    color: #133922;
    padding: 10px 22px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .story-filter-btn.active,
  .story-filter-btn:hover {
    background: #7C5F25;
    border-color: #7C5F25;
    color: #ffffff;
  }

  .story-card {
    background: #f2eee7;
    overflow: hidden;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.09);
    display: flex;
    flex-direction: column;
    text-align: center;
    transition: transform 0.35s ease;
  }

  .story-card:hover {
    transform: translateY(-8px);
  }

  .story-card-img {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #152a16;
  }

  .story-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .story-year-pill {
    position: absolute;
    top: 12px;
    right: 12px;
    background: #152a16;
    color: #c2a05b;
    padding: 5px 12px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.9rem;
    letter-spacing: 0.08em;
  }

  .story-card-body {
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
    flex: 1;
  }

  /* FAQ Accordion */
  .info-page .faq-accordion {
    max-width: 960px;
    margin: 0 auto;
    border-top: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .faq-row {
    background: #f2eee7;
    border: 2px solid #c2a05b;
    transition: border-color 0.25s ease;
  }

  .faq-row[data-open="true"] {
    border-color: #133922;
  }

  .faq-row-trigger {
    width: 100%;
    background: transparent;
    border: none;
    padding: 22px 26px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    text-align: center;
    cursor: pointer;
    color: #133922;
  }

  .faq-row-num {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.25rem;
    color: #7C5F25;
    flex-shrink: 0;
  }

  .faq-row-q {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.38rem;
    line-height: 1.15;
    text-transform: uppercase;
    color: #133922;
    flex: 1;
    text-align: center;
    text-wrap: balance;
  }

  .faq-row-chevron {
    color: #7C5F25;
    transition: transform 0.28s ease;
    flex-shrink: 0;
  }

  .faq-row[data-open="true"] .faq-row-chevron {
    transform: rotate(180deg);
    color: #133922;
  }

  .faq-row-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s ease;
  }

  .faq-row[data-open="true"] .faq-row-panel {
    grid-template-rows: 1fr;
  }

  .faq-row-panel-inner {
    overflow: hidden;
  }

  .faq-row-answer {
    padding: 0 32px 24px;
    max-width: 58ch;
    margin: 0 auto;
    font-family: DINLight, sans-serif;
    font-size: 1rem;
    line-height: 1.7;
    color: #133922;
    text-align: left;
    text-wrap: pretty;
  }

  .faq-concierge-banner {
    max-width: 960px;
    margin: 48px auto 0;
    background: #152a16;
    color: #ffffff;
    padding: 36px 32px;
    border-top: 4px solid #c2a05b;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 18px;
  }

  /* Outstation Coverage Chips */
  .coverage-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin: 18px auto 26px;
  }

  .coverage-chip {
    background: #152a16;
    color: #c2a05b;
    padding: 8px 16px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .legal-tabs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-bottom: 36px;
    padding-bottom: 20px;
    border-bottom: 2px solid #c2a05b;
  }

  .legal-tab {
    padding: 10px 18px;
    border: 1.5px solid #133922;
    color: #133922;
    text-decoration: none;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.92rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition: all 0.25s ease;
  }

  .legal-tab.active,
  .legal-tab:hover {
    background: #133922;
    color: #c2a05b;
  }

  .sitemap-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
  }

  .sitemap-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .sitemap-list a {
    color: #133922;
    text-decoration: none;
    font-family: DINRegular, sans-serif;
    font-size: 0.98rem;
    border-bottom: 1px solid rgba(194, 160, 91, 0.4);
    padding-bottom: 4px;
    transition: color 0.2s ease;
  }

  .sitemap-list a:hover {
    color: #7C5F25;
  }

  .info-contact-cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  @media (max-width: 1024px) {
    .info-stats-grid,
    .venue-partner-grid,
    .info-grid-3,
    .info-contact-cards,
    .sitemap-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .info-split,
    .info-grid-2 {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 767px) {
    .info-hero {
      padding: 135px 0 60px;
    }

    .info-container {
      width: min(100% - 30px, 1280px);
    }

    .info-hero h1 {
      font-size: 3rem;
      letter-spacing: 0.16rem;
    }

    .info-band {
      padding: 56px 0;
    }

    .info-band-title {
      font-size: 2.3rem;
      letter-spacing: 0.12rem;
    }

    .info-stats-grid,
    .venue-partner-grid,
    .info-grid-3,
    .info-contact-cards,
    .sitemap-grid {
      grid-template-columns: 1fr;
    }

    .info-milestone-row {
      grid-template-columns: 1fr;
      gap: 6px;
    }

    .faq-row-trigger {
      padding: 18px;
    }

    .faq-row-answer {
      padding: 0 18px 20px 18px;
    }
  }
`,jn=({eyebrow:o,title:s,lead:d})=>i.jsx("section",{className:"info-hero",children:i.jsxs("div",{className:"info-container",children:[i.jsx("p",{className:"info-eyebrow",children:o}),i.jsx("h1",{children:s}),i.jsx("p",{className:"info-hero-lead",children:Gg(d)})]})}),x2=[{year:"2002",title:"Founded on Kanke Road, Ranchi",detail:"Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures."},{year:"2011",title:"Preferred Partner Across Ranchi Hotels",detail:"Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals."},{year:"2018",title:"Heritage Vintage Restoration Wing",detail:"Introduced flatbed-staged classics led by the 1934 Crimson & Silver Open-Top Tourer for grand open-air Ranchi baraat entries."},{year:"2026",title:"1,400+ Royal Baraats & Vidaais",detail:"Operating Jharkhand’s curated fleet of 5 signature luxury and vintage wedding cars with dedicated standby backup protection on peak lagan dates."}],v2=()=>{const o=wn();return i.jsxs("main",{ref:o,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:`EST. ${Ut.since} · RANCHI, JHARKHAND`,title:"ABOUT OUR HERITAGE",lead:Ut.summary}),i.jsx("section",{className:"info-band sand",children:i.jsx("div",{className:"info-container",children:i.jsxs("div",{className:"info-stats-grid",children:[i.jsxs("div",{className:"info-stat-card",children:[i.jsx("p",{className:"info-stat-num",children:"2002"}),i.jsx("p",{className:"info-stat-label",children:"Serving Ranchi Since"})]}),i.jsxs("div",{className:"info-stat-card",children:[i.jsx("p",{className:"info-stat-num",children:"1,400+"}),i.jsx("p",{className:"info-stat-label",children:"Royal Baraats & Vidaais"})]}),i.jsxs("div",{className:"info-stat-card",children:[i.jsx("p",{className:"info-stat-num",children:"30–45 MIN"}),i.jsx("p",{className:"info-stat-label",children:"Early Muhurat Arrival"})]}),i.jsxs("div",{className:"info-stat-card",children:[i.jsx("p",{className:"info-stat-num",children:"5"}),i.jsx("p",{className:"info-stat-label",children:"Luxury & Vintage Icons"})]})]})})}),i.jsx("section",{className:"info-band grey",children:i.jsxs("div",{className:"info-container info-split",children:[i.jsx("div",{className:"info-image-frame mg-slide-left",children:i.jsx("img",{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",alt:"Polar White Mercedes-Benz E-Class flagship staged in Ranchi"})}),i.jsxs("div",{className:"info-split-copy mg-slide-right",children:[i.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:Ut.title}),i.jsx("h2",{className:"info-band-title",children:"RANCHI'S WEDDING TRANSPORT ATELIER"}),i.jsx("p",{className:"info-copy",children:Se(`Across ${Ut.venues.join(", ")}, our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs.`)}),i.jsxs("p",{className:"info-copy",children:[i.jsxs("strong",{children:[Fn.title,":"]})," ",Se(Fn.description)]}),i.jsxs("div",{className:"info-cta-row",children:[i.jsxs(J,{to:"/fleet",className:"button stroke gold w250",children:["EXPLORE THE FLEET",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]}),i.jsxs(J,{to:"/faq",className:"button stroke gold w200",children:["READ POLICIES",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})]})}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsx("h2",{className:"info-band-title",children:"CHAUFFEUR & PROTOCOL STANDARDS"}),i.jsxs("p",{className:"info-band-sub",children:["Strictly Chauffeur-Driven ·"," ",i.jsx("span",{style:{whiteSpace:"nowrap"},children:"White-Glove"})," Ceremonial Dress Code"]}),i.jsxs("div",{className:"info-grid-3",children:[i.jsxs("article",{className:"info-card mg-slide-left",children:[i.jsx(Lg,{size:28,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Modern Luxury Livery"}),i.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Se("Chauffeurs assigned to the Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic, and Toyota Innova Crysta arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol.")})]}),i.jsxs("article",{className:"info-card mg-slide-right",children:[i.jsx(Mg,{size:28,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Vintage Concours Attire"}),i.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Se("Heritage models including the 1934 Crimson & Silver Open-Top Tourer are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant.")})]}),i.jsxs("article",{className:"info-card mg-slide-left",children:[i.jsx(Uo,{size:28,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Standby Backup Guarantee"}),i.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Se("During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips.")})]})]})]})}),i.jsx("section",{className:"info-band grey",children:i.jsxs("div",{className:"info-container",children:[i.jsx("h2",{className:"info-band-title",children:"OUR JOURNEY"}),i.jsx("p",{className:"info-band-sub",children:"Two Decades of Royal Arrivals Across Jharkhand"}),i.jsx("div",{children:x2.map((s,d)=>i.jsxs("div",{className:`info-milestone-row ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsx("div",{className:"info-milestone-year",children:s.year}),i.jsxs("div",{children:[i.jsx("h3",{className:"info-milestone-title",children:s.title}),i.jsx("p",{className:"info-copy",style:{margin:0},children:Se(s.detail)})]})]},s.year))})]})}),i.jsx(Wt,{id:"about-inquiry"}),i.jsx(Jt,{})]})},b2=[{name:"THE WHITE EXECUTIVE CONVOY",tier:"FLAGSHIP + 2 FAMILY ESCORTS",rate:36e3,composition:"White Mercedes-Benz E-Class lead + White Honda Civic & Toyota Innova Crysta escorts",highlights:["Matching ivory phalaenopsis orchid & silk ribbon styling","Dedicated route pilot & 30–45 min early venue staging","Synchronized portico entrance at Chanakya BNR or Radisson Blu"]},{name:"ROYAL FAMILY ESCORT TRIO",tier:"VIP GUEST & ELDER SUITE",rate:39e3,composition:"3x Super White Toyota Innova Crysta 2.4 Z synchronized family & airport fleet",highlights:["Coordinated colour-matched jasmine garlands across every vehicle","Plush 2nd-row captain chairs for parents, elders & heavy bridal attire","Flexible extra-hour standby buffer for late-night vidaais"]},{name:"CRIMSON HERITAGE & AC VIDAAI",tier:"HERITAGE BARAAT + AC VIDAAI",rate:112e3,composition:"1934 Crimson & Silver Open-Top Tourer + White Mercedes-Benz E-Class (AC)",highlights:["Open-top 1930s roadster drama for the evening baraat procession","Whisper-quiet air-conditioned E-Class waiting for late-night vidaai","Flatbed staging & dedicated mechanical attendant included locally"]},{name:"RED-CARPET CONVERTIBLE DUO",tier:"OPEN-TOP CINEMA & FAMILY",rate:62e3,composition:"Audi A3 Cabriolet (Misano Red) + White Mercedes-Benz E-Class family escort",highlights:["18-second power soft top for open-air groom & couple portraits","Show-wax ceramic detailing ahead of evening venue spotlights","Optional minimal unadorned finish for cinematic wedding films"]}],w2=()=>{const o=wn();return i.jsxs("main",{ref:o,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:"MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS",title:"CONVOY & DECOR",lead:"Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsx("h2",{className:"info-band-title",children:"BARAAT & FAMILY CONVOY TIERS"}),i.jsx("p",{className:"info-band-sub",children:"Synchronized Multi-Car Arrivals Across Ranchi"}),i.jsx("div",{className:"info-grid-2",children:b2.map((s,d)=>i.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsx("p",{className:"info-card-meta",children:s.tier}),i.jsx("h3",{children:s.name}),i.jsxs("p",{className:"info-card-rate",children:["Starting ",y2(s.rate)]}),i.jsx("p",{className:"info-copy",style:{margin:0},children:Se(s.composition)}),i.jsx("ul",{className:"info-checklist",children:s.highlights.map(u=>i.jsxs("li",{children:[i.jsx(bn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se(u)})]},u))}),i.jsx("div",{className:"info-cta-row",style:{marginTop:18},children:i.jsxs("a",{href:Ql(s.name),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:["CHECK CONVOY AVAILABILITY",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]},s.name))})]})}),i.jsx("section",{className:"info-band grey",children:i.jsxs("div",{className:"info-container",children:[i.jsx("h2",{className:"info-band-title",children:"PAINT-SAFE BRIDAL FLORAL & RIBBON POLICY"}),i.jsx("p",{className:"info-band-sub",children:"Included Styling & Outside Florist Guidelines"}),i.jsxs("div",{className:"info-grid-2",children:[i.jsxs("div",{className:"info-card mg-slide-left",children:[i.jsx(Xu,{size:28,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Permitted & Recommended"}),i.jsxs("ul",{className:"info-checklist",children:[i.jsxs("li",{children:[i.jsx(bn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("Soft cotton, organza, or satin ribbons tied around mirrors and handles")})]}),i.jsxs("li",{children:[i.jsx(bn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("Padded florist foam collars and paint-safe suction cups on modern clearcoats")})]}),i.jsxs("li",{children:[i.jsx(bn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands")})]}),i.jsxs("li",{children:[i.jsx(bn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("Outside wedding florists welcome at zero extra surcharge with prior coordination")})]})]})]}),i.jsxs("div",{className:"info-card mg-slide-right",style:{borderTopColor:"#133922"},children:[i.jsx(Uo,{size:28,color:"#133922","aria-hidden":"true"}),i.jsx("h3",{children:"Strictly Prohibited on Fleet Paint"}),i.jsxs("ul",{className:"info-checklist",children:[i.jsxs("li",{children:[i.jsx(ja,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets")})]}),i.jsxs("li",{children:[i.jsx(ja,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer")})]}),i.jsxs("li",{children:[i.jsx(ja,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("No wet dye-bleeding garlands or synthetic colour powders near open interiors")})]}),i.jsxs("li",{children:[i.jsx(ja,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),i.jsx("span",{children:Se("No heavy structural props mounted directly on heritage brass lamps or roofs")})]})]})]})]})]})}),i.jsx(Wt,{id:"convoy-inquiry"}),i.jsx(Jt,{})]})},N2=[{title:"BARAAT ARRIVAL",subtitle:"6–8 HRS · OPEN-TOP & CONVERTIBLE",description:"Staged 30–45 minutes before the band starts. Ideal for the 1934 Crimson & Silver Open-Top Tourer or Misano Red Audi A3 Cabriolet with route-pilot pacing.",recommended:"1934 Open-Top Tourer · Audi A3 Cabriolet"},{title:"VIDAAI & DEPARTURE",subtitle:"8 HRS · ACOUSTIC COMFORT",description:"Plush leather seating and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.",recommended:"Mercedes-Benz E-Class · Honda Civic"},{title:"GRAND RECEPTION",subtitle:"8 HRS / 80 KM · PORTICO PROTOCOL",description:"Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.",recommended:"Mercedes-Benz E-Class · Toyota Innova Crysta"},{title:"PRE-WEDDING SHOOTS",subtitle:"HALF-DAY & GOLDEN HOUR",description:'Curated vintage and convertible silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',recommended:"Audi A3 Cabriolet · 1934 Open-Top Tourer"}],j2=()=>{const o=wn();return i.jsxs("main",{ref:o,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:"RANCHI CITY & OUTSTATION JHARKHAND",title:"BARAAT & EVENTS",lead:"Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsx("h2",{className:"info-band-title",children:"CEREMONY PACKAGES"}),i.jsx("p",{className:"info-band-sub",children:"Tailored Duration, Decor & Chauffeur Etiquette"}),i.jsx("div",{className:"info-grid-2",children:N2.map((s,d)=>i.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsx("p",{className:"info-card-meta",children:s.subtitle}),i.jsx("h3",{children:s.title}),i.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Gg(s.description)}),i.jsxs("p",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",letterSpacing:"0.06em",color:"#133922",margin:"8px 0 0",textTransform:"uppercase"},children:["Recommended: ",i.jsx("span",{style:{color:"#7C5F25"},children:s.recommended})]})]},s.title))})]})}),i.jsx("section",{className:"info-band grey",children:i.jsxs("div",{className:"info-container info-split",children:[i.jsxs("div",{className:"info-split-copy mg-slide-left",children:[i.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:"PRIMARY & OUTSTATION COVERAGE"}),i.jsx("h2",{className:"info-band-title",children:"SERVING ALL JHARKHAND"}),i.jsx("p",{className:"info-copy",children:Se(Va.terms)}),i.jsxs("div",{className:"coverage-chips",children:[i.jsxs("span",{className:"coverage-chip",children:[Va.primary," (Base)"]}),Va.outstation.map(s=>i.jsx("span",{className:"coverage-chip",children:s},s))]}),i.jsxs(J,{to:"/fleet",className:"button stroke gold w250",children:["BROWSE ALL VEHICLES",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}),i.jsx("div",{className:"info-image-frame mg-slide-right",children:i.jsx("img",{src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",alt:"White Toyota Innova Crysta staged for destination Jharkhand wedding"})})]})}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsx("h2",{className:"info-band-title",children:"KEY BOOKING QUESTIONS"}),i.jsx("p",{className:"info-band-sub",children:"Quick Policy Preview Before You Reserve"}),i.jsx("div",{className:"info-grid-3",children:Il.slice(0,3).map((s,d)=>i.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsx("h3",{children:s.question}),i.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.94rem"},children:Se(s.answer)})]},s.id))}),i.jsx("div",{className:"info-cta-row",style:{marginTop:40},children:i.jsxs(J,{to:"/faq",className:"button stroke gold w250",children:["VIEW ALL 6 FAQS",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),i.jsx(Wt,{id:"events-inquiry"}),i.jsx(Jt,{})]})},C2=()=>{const o=wn();return i.jsxs("main",{ref:o,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:"12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS",title:"VENUES & PARTNERS",lead:"Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsx("h2",{className:"info-band-title",children:"RANCHI HOSPITALITY & ATELIER NETWORK"}),i.jsxs("p",{className:"info-band-sub",children:[Ut.title," · ",Ut.weddingsServed]}),i.jsx("div",{className:"venue-partner-grid",children:Ig.map((s,d)=>i.jsx("article",{className:`venue-tile ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:i.jsxs("div",{children:[i.jsx("p",{className:"venue-tile-cat",children:s.category}),i.jsx("h3",{children:s.name}),i.jsx("p",{children:Se(s.description)})]})},s.slug))}),i.jsx("div",{className:"info-cta-row",style:{marginTop:52},children:i.jsxs(J,{to:"/fleet",className:"button stroke gold w250",children:["VIEW MATCHING FLEET",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),i.jsx(Wt,{id:"venues-inquiry"}),i.jsx(Jt,{})]})},S2=()=>{const[o,s]=x.useState("all"),d=wn(o),u=x.useMemo(()=>Array.from(new Set(ku.map(g=>g.year))).sort((g,v)=>Number(v)-Number(g)),[]),m=x.useMemo(()=>o==="all"?ku:ku.filter(h=>h.year===o),[o]);return i.jsxs("main",{ref:d,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:"REAL RANCHI WEDDING DISPATCHES",title:"STORIES",lead:"Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsxs("div",{className:"story-filter-row",role:"group","aria-label":"Filter stories by year",children:[i.jsx("button",{type:"button",className:`story-filter-btn ${o==="all"?"active":""}`,onClick:()=>s("all"),children:"All Years"}),u.map(h=>i.jsx("button",{type:"button",className:`story-filter-btn ${o===h?"active":""}`,onClick:()=>s(h),children:h},h))]}),i.jsx("div",{className:"info-grid-3",children:m.map((h,g)=>i.jsxs("article",{className:`story-card ${g%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsxs("div",{className:"story-card-img",children:[i.jsx("img",{src:h.image,alt:`${h.title} — ${h.venue}`}),i.jsx("span",{className:"story-year-pill",children:h.year})]}),i.jsxs("div",{className:"story-card-body",children:[i.jsxs("p",{className:"info-card-meta",children:[i.jsx(Gu,{size:13,style:{verticalAlign:"middle",marginRight:6}}),h.venue]}),i.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.5rem",textTransform:"uppercase",color:"#133922",margin:0,textWrap:"balance"},children:h.title}),i.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"0.92rem",letterSpacing:"0.08em",textTransform:"uppercase",color:"#7C5F25",margin:0},children:h.carName}),i.jsx("p",{className:"info-copy info-prose",style:{margin:"6px 0 0",fontSize:"0.94rem"},children:Se(h.excerpt)})]})]},h.id))})]})}),i.jsx(Wt,{id:"stories-inquiry"}),i.jsx(Jt,{})]})},R2=()=>{var m;const[o,s]=x.useState(((m=Il[0])==null?void 0:m.id)??null),d=wn(),u=h=>{s(g=>g===h?null:h)};return i.jsxs("main",{ref:d,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:"TRANSPARENT RANCHI POLICIES",title:"FREQUENTLY ASKED QUESTIONS",lead:"Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsx("div",{className:"faq-accordion",role:"list",children:Il.map((h,g)=>{const v=o===h.id,j=`faq-panel-${h.id}`,z=`faq-trigger-${h.id}`;return i.jsxs("div",{className:`faq-row ${g%2===0?"mg-slide-left":"mg-slide-right"}`,"data-open":v?"true":"false",role:"listitem",children:[i.jsxs("button",{id:z,type:"button",className:"faq-row-trigger","aria-expanded":v,"aria-controls":j,onClick:()=>u(h.id),children:[i.jsx("span",{className:"faq-row-num",children:String(g+1).padStart(2,"0")}),i.jsx("span",{className:"faq-row-q",children:h.question}),i.jsx(Yb,{size:22,className:"faq-row-chevron","aria-hidden":"true"})]}),i.jsx("div",{id:j,role:"region","aria-labelledby":z,className:"faq-row-panel",children:i.jsx("div",{className:"faq-row-panel-inner",children:i.jsx("p",{className:"faq-row-answer",children:Se(h.answer)})})})]},h.id)})}),i.jsxs("div",{className:"faq-concierge-banner mg-slide-left",children:[i.jsxs("div",{children:[i.jsxs("p",{className:"info-card-meta",style:{marginBottom:6},children:[i.jsx(td,{size:13,style:{verticalAlign:"middle",marginRight:6}}),"STILL HAVE A QUESTION?"]}),i.jsx("p",{className:"info-copy",style:{color:"#ffffff",margin:"0 auto"},children:Se("Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability.")})]}),i.jsxs("a",{href:Ql("Royal Wedding Fleet"),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:[i.jsx(Lo,{size:16,style:{verticalAlign:"middle",marginRight:8}}),"WHATSAPP CONCIERGE",i.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})}),i.jsx(Wt,{id:"faq-inquiry"}),i.jsx(Jt,{})]})},E2=()=>{const o=wn();return i.jsxs("main",{ref:o,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:"KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH",title:"CONTACT US",lead:"Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."}),i.jsx("section",{className:"info-band sand",children:i.jsx("div",{className:"info-container",children:i.jsxs("div",{className:"info-contact-cards",children:[i.jsxs("div",{className:"info-card mg-slide-left",children:[i.jsx(Qi,{size:26,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Showroom Address"}),i.jsxs("p",{className:"info-copy",style:{margin:0},children:[We.company,i.jsx("br",{}),We.address,i.jsx("br",{}),Se(We.regNote)]})]}),i.jsxs("div",{className:"info-card mg-slide-right",children:[i.jsx(Oo,{size:26,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Direct Concierge"}),i.jsxs("p",{className:"info-copy",style:{margin:0},children:[i.jsx("a",{href:We.phoneHref,style:{color:"#133922",fontWeight:600},children:We.phone}),i.jsx("br",{}),i.jsx(Bo,{size:14,style:{verticalAlign:"middle",marginRight:6}}),i.jsx("a",{href:`mailto:${We.email}`,style:{color:"#133922"},children:We.email})]})]}),i.jsxs("div",{className:"info-card mg-slide-left",children:[i.jsx(Hg,{size:26,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Opening Hours"}),i.jsxs("p",{className:"info-copy",style:{margin:0},children:[We.hoursWeekday,i.jsx("br",{}),We.hoursPeak,i.jsx("br",{}),Se(We.hoursNote)]})]})]})})}),i.jsx(Wt,{id:"contact-form"}),i.jsx(Jt,{})]})},ig=[{slug:"privacy",label:"Privacy Policy"},{slug:"consent",label:"Inquiry Consent"},{slug:"terms",label:"Terms & Policies"},{slug:"sitemap",label:"Sitemap"},{slug:"hours",label:"Opening Hours"}],T2=()=>{const{slug:o="terms"}=Eg(),s=ig.some(h=>h.slug===o)?o:"terms",d=wn(s),m={privacy:{eyebrow:"DATA PROTECTION & DISCRETION",title:"PRIVACY POLICY",lead:"How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules."},consent:{eyebrow:"COMMUNICATION CONSENT",title:"INQUIRY CONSENT",lead:"Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request."},terms:{eyebrow:"BOOKING & FLEET STANDARDS",title:"TERMS & POLICIES",lead:"Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules."},sitemap:{eyebrow:"SITE DIRECTORY",title:"SITEMAP",lead:"Complete index of pages, luxury flagships, heritage vintage icons, and policy resources."},hours:{eyebrow:"SHOWROOM & DISPATCH SCHEDULE",title:"OPENING HOURS",lead:"Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand."}}[s];return i.jsxs("main",{ref:d,className:"info-page",children:[i.jsx("style",{children:Nn}),i.jsx(jn,{eyebrow:m.eyebrow,title:m.title,lead:m.lead}),i.jsx("section",{className:"info-band sand",children:i.jsxs("div",{className:"info-container",children:[i.jsx("nav",{className:"legal-tabs","aria-label":"Legal and information sections",children:ig.map(h=>i.jsx(J,{to:`/legal/${h.slug}`,className:`legal-tab ${s===h.slug?"active":""}`,children:h.label},h.slug))}),s==="privacy"&&i.jsxs("div",{className:"info-card mg-slide-left",children:[i.jsx("h3",{children:"Client Privacy & Discretion"}),i.jsx("p",{className:"info-copy info-prose",children:Se("We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number.")}),i.jsx("p",{className:"info-copy info-prose",children:Se("Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval.")}),i.jsxs("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:["To request deletion of your inquiry record, email"," ",i.jsx("a",{href:`mailto:${We.email}`,style:{color:"#7C5F25"},children:We.email}),"."]})]}),s==="consent"&&i.jsxs("div",{className:"info-card mg-slide-right",children:[i.jsx("h3",{children:"Inquiry & WhatsApp Consent"}),i.jsx("p",{className:"info-copy info-prose",children:Se("By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date.")}),i.jsx("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:Se("We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk.")})]}),s==="terms"&&i.jsx("div",{className:"info-grid-2",children:Il.map((h,g)=>i.jsxs("article",{className:`info-card ${g%2===0?"mg-slide-left":"mg-slide-right"}`,children:[i.jsx("h3",{children:h.question}),i.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.96rem"},children:Se(h.answer)})]},h.id))}),s==="hours"&&i.jsxs("div",{className:"info-grid-2",children:[i.jsxs("div",{className:"info-card mg-slide-left",children:[i.jsx(Hg,{size:26,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Showroom Viewing & Bookings"}),i.jsxs("p",{className:"info-copy",style:{margin:0},children:[We.hoursWeekday,i.jsx("br",{}),Se(We.hoursNote)]})]}),i.jsxs("div",{className:"info-card mg-slide-right",children:[i.jsx(_g,{size:26,color:"#7C5F25","aria-hidden":"true"}),i.jsx("h3",{children:"Chauffeur Dispatch Window"}),i.jsxs("p",{className:"info-copy",style:{margin:0},children:[We.hoursPeak,i.jsx("br",{}),Se(`${Fn.arrivalWindow} early staging ahead of scheduled muhurat times.`)]})]})]}),s==="sitemap"&&i.jsxs("div",{className:"sitemap-grid",children:[i.jsxs("div",{className:"info-card mg-slide-left",children:[i.jsx("h3",{children:"Core Pages"}),i.jsxs("ul",{className:"sitemap-list",children:[i.jsx("li",{children:i.jsx(J,{to:"/",children:"Home"})}),i.jsx("li",{children:i.jsx(J,{to:"/fleet",children:"All Wedding Fleet (12)"})}),i.jsx("li",{children:i.jsx(J,{to:"/vintage",children:"Heritage Vintage Fleet (6)"})}),i.jsx("li",{children:i.jsx(J,{to:"/convoy",children:"Convoy & Decor"})}),i.jsx("li",{children:i.jsx(J,{to:"/events",children:"Baraat & Events"})}),i.jsx("li",{children:i.jsx(J,{to:"/venues",children:"Venues & Partners"})}),i.jsx("li",{children:i.jsx(J,{to:"/stories",children:"Wedding Stories"})}),i.jsx("li",{children:i.jsx(J,{to:"/about",children:"About Our Heritage"})}),i.jsx("li",{children:i.jsx(J,{to:"/faq",children:"FAQ & Policies"})}),i.jsx("li",{children:i.jsx(J,{to:"/contact",children:"Contact Us"})})]})]}),i.jsxs("div",{className:"info-card mg-slide-right",children:[i.jsx("h3",{children:"Royal Luxury Fleet"}),i.jsx("ul",{className:"sitemap-list",children:et.filter(h=>h.category==="luxury").map(h=>i.jsx("li",{children:i.jsx(J,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]}),i.jsxs("div",{className:"info-card mg-slide-left",children:[i.jsx("h3",{children:"Heritage Vintage Fleet"}),i.jsx("ul",{className:"sitemap-list",children:et.filter(h=>h.category==="vintage").map(h=>i.jsx("li",{children:i.jsx(J,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]})]})]})}),i.jsx(Wt,{id:"legal-inquiry"}),i.jsx(Jt,{})]})},A2=()=>{const{pathname:o,hash:s}=Et();return x.useEffect(()=>{if(s){const d=document.getElementById(s.slice(1));if(d){d.scrollIntoView({behavior:"smooth",block:"start"});return}}window.scrollTo(0,0)},[o,s]),null},z2=()=>{const o=Et(),[s,d]=x.useState(!1),u=o.pathname==="/fleet"||o.pathname==="/vintage"||o.pathname.startsWith("/car/");return i.jsxs(i.Fragment,{children:[i.jsx(P1,{}),i.jsx(Db,{}),i.jsx(A2,{}),i.jsx(H1,{invert:u,searchOpen:s,onOpenSearch:()=>d(!0)}),i.jsx(X1,{isOpen:s,onClose:()=>d(!1)}),i.jsxs(Zv,{children:[i.jsx(gt,{path:"/",element:i.jsx(o2,{})}),i.jsx(gt,{path:"/fleet",element:i.jsx(ng,{initialCategory:"all"})}),i.jsx(gt,{path:"/vintage",element:i.jsx(ng,{initialCategory:"vintage"})}),i.jsx(gt,{path:"/car/:slug",element:i.jsx(h2,{})}),i.jsx(gt,{path:"/about",element:i.jsx(v2,{})}),i.jsx(gt,{path:"/convoy",element:i.jsx(w2,{})}),i.jsx(gt,{path:"/events",element:i.jsx(j2,{})}),i.jsx(gt,{path:"/venues",element:i.jsx(C2,{})}),i.jsx(gt,{path:"/stories",element:i.jsx(S2,{})}),i.jsx(gt,{path:"/faq",element:i.jsx(R2,{})}),i.jsx(gt,{path:"/contact",element:i.jsx(E2,{})}),i.jsx(gt,{path:"/wedding-car-rental-jamshedpur",element:i.jsx(lg,{city:"jamshedpur"})}),i.jsx(gt,{path:"/wedding-car-rental-dhanbad",element:i.jsx(lg,{city:"dhanbad"})}),i.jsx(gt,{path:"/legal/:slug",element:i.jsx(T2,{})}),i.jsx(gt,{path:"*",element:i.jsx(g2,{})})]})]})};function O2(){return i.jsx(bb,{basename:"/weddingrental/",children:i.jsx(z2,{})})}$x.createRoot(document.getElementById("root")).render(i.jsx(x.StrictMode,{children:i.jsx(O2,{})}));
