(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))u(h);new MutationObserver(h=>{for(const m of h)if(m.type==="childList")for(const g of m.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&u(g)}).observe(document,{childList:!0,subtree:!0});function d(h){const m={};return h.integrity&&(m.integrity=h.integrity),h.referrerPolicy&&(m.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?m.credentials="include":h.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function u(h){if(h.ep)return;h.ep=!0;const m=d(h);fetch(h.href,m)}})();var vu={exports:{}},Vi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rp;function Lx(){if(Rp)return Vi;Rp=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function d(u,h,m){var g=null;if(m!==void 0&&(g=""+m),h.key!==void 0&&(g=""+h.key),"key"in h){m={};for(var v in h)v!=="key"&&(m[v]=h[v])}else m=h;return h=m.ref,{$$typeof:o,type:u,key:g,ref:h!==void 0?h:null,props:m}}return Vi.Fragment=c,Vi.jsx=d,Vi.jsxs=d,Vi}var Ep;function Ux(){return Ep||(Ep=1,vu.exports=Lx()),vu.exports}var r=Ux(),bu={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tp;function qx(){if(Tp)return ce;Tp=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),g=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),E=Symbol.for("react.view_transition"),V=Symbol.iterator;function D(w){return w===null||typeof w!="object"?null:(w=V&&w[V]||w["@@iterator"],typeof w=="function"?w:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,Y={};function F(w,q,ee){this.props=w,this.context=q,this.refs=Y,this.updater=ee||_}F.prototype.isReactComponent={},F.prototype.setState=function(w,q){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,q,"setState")},F.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function B(){}B.prototype=F.prototype;function G(w,q,ee){this.props=w,this.context=q,this.refs=Y,this.updater=ee||_}var ne=G.prototype=new B;ne.constructor=G,H(ne,F.prototype),ne.isPureReactComponent=!0;var xe=Array.isArray;function U(){}var Z={H:null,A:null,T:null,S:null},fe=Object.prototype.hasOwnProperty;function Q(w,q,ee){var J=ee.ref;return{$$typeof:o,type:w,key:q,ref:J!==void 0?J:null,props:ee}}function le(w,q){return Q(w.type,q,w.props)}function ve(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function Ue(w){var q={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(ee){return q[ee]})}var We=/\/+/g;function ze(w,q){return typeof w=="object"&&w!==null&&w.key!=null?Ue(""+w.key):q.toString(36)}function X(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(U,U):(w.status="pending",w.then(function(q){w.status==="pending"&&(w.status="fulfilled",w.value=q)},function(q){w.status==="pending"&&(w.status="rejected",w.reason=q)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function ie(w,q,ee,J,Ne){var Se=typeof w;(Se==="undefined"||Se==="boolean")&&(w=null);var Ee=!1;if(w===null)Ee=!0;else switch(Se){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(w.$$typeof){case o:case c:Ee=!0;break;case R:return Ee=w._init,ie(Ee(w._payload),q,ee,J,Ne)}}if(Ee)return Ne=Ne(w),Ee=J===""?"."+ze(w,0):J,xe(Ne)?(ee="",Ee!=null&&(ee=Ee.replace(We,"$&/")+"/"),ie(Ne,q,ee,"",function(Ca){return Ca})):Ne!=null&&(ve(Ne)&&(Ne=le(Ne,ee+(Ne.key==null||w&&w.key===Ne.key?"":(""+Ne.key).replace(We,"$&/")+"/")+Ee)),q.push(Ne)),1;Ee=0;var P=J===""?".":J+":";if(xe(w))for(var se=0;se<w.length;se++)J=w[se],Se=P+ze(J,se),Ee+=ie(J,q,ee,Se,Ne);else if(se=D(w),typeof se=="function")for(w=se.call(w),se=0;!(J=w.next()).done;)J=J.value,Se=P+ze(J,se++),Ee+=ie(J,q,ee,Se,Ne);else if(Se==="object"){if(typeof w.then=="function")return ie(X(w),q,ee,J,Ne);throw q=String(w),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function re(w,q,ee){if(w==null)return w;var J=[],Ne=0;return ie(w,J,"","",function(Se){return q.call(ee,Se,Ne++)}),J}function L(w){if(w._status===-1){var q=w._result,ee=q();ee.then(function(J){(w._status===0||w._status===-1)&&(w._status=1,w._result=J,ee.status===void 0&&(ee.status="fulfilled",ee.value=J))},function(J){(w._status===0||w._status===-1)&&(w._status=2,w._result=J,ee.status===void 0&&(ee.status="rejected",ee.reason=J))}),w._status===-1&&(w._status=0,w._result=ee)}if(w._status===1)return w._result.default;throw w._result}var I=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Re(w){var q=Z.T,ee={};ee.types=q!==null?q.types:null,Z.T=ee;try{var J=w(),Ne=Z.S;Ne!==null&&Ne(ee,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(U,I)}catch(Se){I(Se)}finally{q!==null&&ee.types!==null&&(q.types=ee.types),Z.T=q}}function Qe(w){var q=Z.T;if(q!==null){var ee=q.types;ee===null?q.types=[w]:ee.indexOf(w)===-1&&ee.push(w)}else Re(Qe.bind(null,w))}var Pe={map:re,forEach:function(w,q,ee){re(w,function(){q.apply(this,arguments)},ee)},count:function(w){var q=0;return re(w,function(){q++}),q},toArray:function(w){return re(w,function(q){return q})||[]},only:function(w){if(!ve(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=p,ce.Children=Pe,ce.Component=F,ce.Fragment=d,ce.Profiler=h,ce.PureComponent=G,ce.StrictMode=u,ce.Suspense=S,ce.ViewTransition=E,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return Z.H.useMemoCache(w)}},ce.addTransitionType=Qe,ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,q,ee){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var J=H({},w.props),Ne=w.key;if(q!=null)for(Se in q.key!==void 0&&(Ne=""+q.key),q)!fe.call(q,Se)||Se==="key"||Se==="__self"||Se==="__source"||Se==="ref"&&q.ref===void 0||(J[Se]=q[Se]);var Se=arguments.length-2;if(Se===1)J.children=ee;else if(1<Se){for(var Ee=Array(Se),P=0;P<Se;P++)Ee[P]=arguments[P+2];J.children=Ee}return Q(w.type,Ne,J)},ce.createContext=function(w){return w={$$typeof:g,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:m,_context:w},w},ce.createElement=function(w,q,ee){var J,Ne={},Se=null;if(q!=null)for(J in q.key!==void 0&&(Se=""+q.key),q)fe.call(q,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(Ne[J]=q[J]);var Ee=arguments.length-2;if(Ee===1)Ne.children=ee;else if(1<Ee){for(var P=Array(Ee),se=0;se<Ee;se++)P[se]=arguments[se+2];Ne.children=P}if(w&&w.defaultProps)for(J in Ee=w.defaultProps,Ee)Ne[J]===void 0&&(Ne[J]=Ee[J]);return Q(w,Se,Ne)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:v,render:w}},ce.isValidElement=ve,ce.lazy=function(w){return{$$typeof:R,_payload:{_status:-1,_result:w},_init:L}},ce.memo=function(w,q){return{$$typeof:z,type:w,compare:q===void 0?null:q}},ce.startTransition=Re,ce.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},ce.use=function(w){return Z.H.use(w)},ce.useActionState=function(w,q,ee){return Z.H.useActionState(w,q,ee)},ce.useCallback=function(w,q){return Z.H.useCallback(w,q)},ce.useContext=function(w){return Z.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,q){return Z.H.useDeferredValue(w,q)},ce.useEffect=function(w,q){return Z.H.useEffect(w,q)},ce.useEffectEvent=function(w){return Z.H.useEffectEvent(w)},ce.useId=function(){return Z.H.useId()},ce.useImperativeHandle=function(w,q,ee){return Z.H.useImperativeHandle(w,q,ee)},ce.useInsertionEffect=function(w,q){return Z.H.useInsertionEffect(w,q)},ce.useLayoutEffect=function(w,q){return Z.H.useLayoutEffect(w,q)},ce.useMemo=function(w,q){return Z.H.useMemo(w,q)},ce.useOptimistic=function(w,q){return Z.H.useOptimistic(w,q)},ce.useReducer=function(w,q,ee){return Z.H.useReducer(w,q,ee)},ce.useRef=function(w){return Z.H.useRef(w)},ce.useState=function(w){return Z.H.useState(w)},ce.useSyncExternalStore=function(w,q,ee){return Z.H.useSyncExternalStore(w,q,ee)},ce.useTransition=function(){return Z.H.useTransition()},ce.version="19.3.1",ce}var Ap;function Xu(){return Ap||(Ap=1,bu.exports=qx()),bu.exports}var x=Xu(),wu={exports:{}},Ii={},Nu={exports:{}},Su={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function Vx(){return zp||(zp=1,(function(o){function c(X,ie){var re=X.length;X.push(ie);e:for(;0<re;){var L=re-1>>>1,I=X[L];if(0<h(I,ie))X[L]=ie,X[re]=I,re=L;else break e}}function d(X){return X.length===0?null:X[0]}function u(X){if(X.length===0)return null;var ie=X[0],re=X.pop();if(re!==ie){X[0]=re;e:for(var L=0,I=X.length,Re=I>>>1;L<Re;){var Qe=2*(L+1)-1,Pe=X[Qe],w=Qe+1,q=X[w];if(0>h(Pe,re))w<I&&0>h(q,Pe)?(X[L]=q,X[w]=re,L=w):(X[L]=Pe,X[Qe]=re,L=Qe);else if(w<I&&0>h(q,re))X[L]=q,X[w]=re,L=w;else break e}}return ie}function h(X,ie){var re=X.sortIndex-ie.sortIndex;return re!==0?re:X.id-ie.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;o.unstable_now=function(){return m.now()}}else{var g=Date,v=g.now();o.unstable_now=function(){return g.now()-v}}var S=[],z=[],R=1,p=null,E=3,V=!1,D=!1,_=!1,H=!1,Y=typeof setTimeout=="function"?setTimeout:null,F=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function G(X){for(var ie=d(z);ie!==null;){if(ie.callback===null)u(z);else if(ie.startTime<=X)u(z),ie.sortIndex=ie.expirationTime,c(S,ie);else break;ie=d(z)}}function ne(X){if(_=!1,G(X),!D)if(d(S)!==null)D=!0,xe||(xe=!0,ve());else{var ie=d(z);ie!==null&&ze(ne,ie.startTime-X)}}var xe=!1,U=-1,Z=5,fe=-1;function Q(){return H?!0:!(o.unstable_now()-fe<Z)}function le(){if(H=!1,xe){var X=o.unstable_now();fe=X;var ie=!0;try{e:{D=!1,_&&(_=!1,F(U),U=-1),V=!0;var re=E;try{t:{for(G(X),p=d(S);p!==null&&!(p.expirationTime>X&&Q());){var L=p.callback;if(typeof L=="function"){p.callback=null,E=p.priorityLevel;var I=L(p.expirationTime<=X);if(X=o.unstable_now(),typeof I=="function"){p.callback=I,G(X),ie=!0;break t}p===d(S)&&u(S),G(X)}else u(S);p=d(S)}if(p!==null)ie=!0;else{var Re=d(z);Re!==null&&ze(ne,Re.startTime-X),ie=!1}}break e}finally{p=null,E=re,V=!1}ie=void 0}}finally{ie?ve():xe=!1}}}var ve;if(typeof B=="function")ve=function(){B(le)};else if(typeof MessageChannel<"u"){var Ue=new MessageChannel,We=Ue.port2;Ue.port1.onmessage=le,ve=function(){We.postMessage(null)}}else ve=function(){Y(le,0)};function ze(X,ie){U=Y(function(){X(o.unstable_now())},ie)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Z=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return E},o.unstable_next=function(X){switch(E){case 1:case 2:case 3:var ie=3;break;default:ie=E}var re=E;E=ie;try{return X()}finally{E=re}},o.unstable_requestPaint=function(){H=!0},o.unstable_runWithPriority=function(X,ie){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var re=E;E=X;try{return ie()}finally{E=re}},o.unstable_scheduleCallback=function(X,ie,re){var L=o.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?L+re:L):re=L,X){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=re+I,X={id:R++,callback:ie,priorityLevel:X,startTime:re,expirationTime:I,sortIndex:-1},re>L?(X.sortIndex=re,c(z,X),d(S)===null&&X===d(z)&&(_?(F(U),U=-1):_=!0,ze(ne,re-L))):(X.sortIndex=I,c(S,X),D||V||(D=!0,xe||(xe=!0,ve()))),X},o.unstable_shouldYield=Q,o.unstable_wrapCallback=function(X){var ie=E;return function(){var re=E;E=ie;try{return X.apply(this,arguments)}finally{E=re}}}})(Su)),Su}var Op;function Ix(){return Op||(Op=1,Nu.exports=Vx()),Nu.exports}var ju={exports:{}},mt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dp;function Yx(){if(Dp)return mt;Dp=1;var o=Xu();function c(R){var p="https://react.dev/errors/"+R;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)p+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+R+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var u={d:{f:d,r:function(){throw Error(c(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},h=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),g=Symbol.for("react.optimistic_key");function v(R,p,E){var V=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:V==null?null:V===g?g:""+V,children:R,containerInfo:p,implementation:E}}var S=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(R,p){if(R==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return mt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,mt.browser=function(R){return{$$typeof:m,_reason:R}},mt.createPortal=function(R,p){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(c(299));return v(R,p,null,E)},mt.flushSync=function(R){var p=S.T,E=u.p;try{if(S.T=null,u.p=2,R)return R()}finally{S.T=p,u.p=E,u.d.f()}},mt.preconnect=function(R,p){typeof R=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,u.d.C(R,p))},mt.prefetchDNS=function(R){typeof R=="string"&&u.d.D(R)},mt.preinit=function(R,p){if(typeof R=="string"&&p&&typeof p.as=="string"){var E=p.as,V=z(E,p.crossOrigin),D=typeof p.integrity=="string"?p.integrity:void 0,_=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;E==="style"?u.d.S(R,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:V,integrity:D,fetchPriority:_}):E==="script"&&u.d.X(R,{crossOrigin:V,integrity:D,fetchPriority:_,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},mt.preinitModule=function(R,p){if(typeof R=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var E=z(p.as,p.crossOrigin);u.d.M(R,{crossOrigin:E,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&u.d.M(R)},mt.preload=function(R,p){if(typeof R=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var E=p.as,V=z(E,p.crossOrigin);u.d.L(R,E,{crossOrigin:V,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},mt.preloadModule=function(R,p){if(typeof R=="string")if(p){var E=z(p.as,p.crossOrigin);u.d.m(R,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:E,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else u.d.m(R)},mt.requestFormReset=function(R){u.d.r(R)},mt.unstable_batchedUpdates=function(R,p){return R(p)},mt.useFormState=function(R,p,E){return S.H.useFormState(R,p,E)},mt.useFormStatus=function(){return S.H.useHostTransitionStatus()},mt.version="19.3.1",mt}var kp;function Gx(){if(kp)return ju.exports;kp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),ju.exports=Yx(),ju.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mp;function Xx(){if(Mp)return Ii;Mp=1;var o=Ix(),c=Xu(),d=Gx();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function S(e){if(m(e)!==e)throw Error(u(188))}function z(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return S(l),e;if(i===n)return S(l),t;i=i.sibling}throw Error(u(188))}if(a.return!==n.return)a=l,n=i;else{for(var s=!1,f=l.child;f;){if(f===a){s=!0,a=l,n=i;break}if(f===n){s=!0,n=l,a=i;break}f=f.sibling}if(!s){for(f=i.child;f;){if(f===a){s=!0,a=i,n=l;break}if(f===n){s=!0,n=i,a=l;break}f=f.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==n)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function R(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=R(e),t!==null)return t;e=e.sibling}return null}function p(e,t,a,n,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,a,n,l,i))return!0;e=e.sibling}return!1}function E(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function V(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function D(e){var t=[null,null],a=E(e);return a===null||_(t,e,a.child,{foundSelf:!1}),t}function _(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&_(e,t,a.child,n))return!0;a=a.sibling}return!1}function H(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var Y=null,F=null;function B(e,t,a){return e===a?!0:e===t?(Y=e,!0):!1}function G(e,t,a){return e===a?(F=e,!1):e===t?(F!==null&&(Y=e),!0):!1}function ne(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function xe(e,t,a){for(var n=0,l=e;l;l=a(l))n++;l=0;for(var i=t;i;i=a(i))l++;for(;0<n-l;)e=a(e),n--;for(;0<l-n;)t=a(t),l--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var U=Object.assign,Z=Symbol.for("react.element"),fe=Symbol.for("react.transitional.element"),Q=Symbol.for("react.portal"),le=Symbol.for("react.fragment"),ve=Symbol.for("react.strict_mode"),Ue=Symbol.for("react.profiler"),We=Symbol.for("react.consumer"),ze=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),Re=Symbol.for("react.activity"),Qe=Symbol.for("react.legacy_hidden"),Pe=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),ee=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=ee&&e[ee]||e["@@iterator"],typeof e=="function"?e:null)}var Ne=Symbol.for("react.client.reference");function Se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ne?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case le:return"Fragment";case Ue:return"Profiler";case ve:return"StrictMode";case ie:return"Suspense";case re:return"SuspenseList";case Re:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Q:return"Portal";case ze:return e.displayName||"Context";case We:return(e._context.displayName||"Context")+".Consumer";case X:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case L:return t=e.displayName||null,t!==null?t:Se(e.type)||"Memo";case I:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var Ee=Array.isArray,P=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ca={pending:!1,data:null,method:null,action:null},Lo=[],Zn=-1;function sa(e){return{current:e}}function rt(e){0>Zn||(e.current=Lo[Zn],Lo[Zn]=null,Zn--)}function He(e,t){Zn++,Lo[Zn]=e.current,e.current=t}var ca=sa(null),Kl=sa(null),Ia=sa(null),$i=sa(null);function Fi(e,t){switch(He(Ia,t),He(Kl,e),He(ca,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?_h(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=_h(t),e=Hh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rt(ca),He(ca,e)}function $n(){rt(ca),rt(Kl),rt(Ia)}function Uo(e){var t=e.memoizedState;t!==null&&(Hl._currentValue=t.memoizedState,He($i,e)),t=ca.current;var a=Hh(t,e.type);t!==a&&(He(Kl,e),He(ca,a))}function Wi(e){Kl.current===e&&(rt(ca),rt(Kl)),$i.current===e&&(rt($i),Hl._currentValue=Ca)}var qo,td;function Ya(e){if(qo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);qo=t&&t[1]||"",td=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qo+e+td}var Vo=!1;function Io(e,t){if(!e||Vo)return"";Vo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(K){var N=K}Reflect.construct(e,[],M)}else{try{M.call()}catch(K){N=K}M=!1;try{var A=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(A!==void 0?Object.defineProperty(e.prototype,"props",A):delete e.prototype.props)}}}else{try{throw Error()}catch(K){N=K}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(K){if(K&&N&&typeof K.stack=="string")return[K.stack,N.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],f=i[1];if(s&&f){var y=s.split(`
`),C=f.split(`
`);for(l=n=0;n<y.length&&!y[n].includes("DetermineComponentFrameRoot");)n++;for(;l<C.length&&!C[l].includes("DetermineComponentFrameRoot");)l++;if(n===y.length||l===C.length)for(n=y.length-1,l=C.length-1;1<=n&&0<=l&&y[n]!==C[l];)l--;for(;1<=n&&0<=l;n--,l--)if(y[n]!==C[l]){if(n!==1||l!==1)do if(n--,l--,0>l||y[n]!==C[l]){var O=`
`+y[n].replace(" at new "," at ");return e.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",e.displayName)),O}while(1<=n&&0<=l);break}}}finally{Vo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ya(a):""}function Ig(e,t){switch(e.tag){case 26:case 27:case 5:return Ya(e.type);case 16:return Ya("Lazy");case 13:return e.child!==t&&t!==null?Ya("Suspense Fallback"):Ya("Suspense");case 19:return Ya("SuspenseList");case 0:case 15:return Io(e.type,!1);case 11:return Io(e.type.render,!1);case 1:return Io(e.type,!0);case 31:return Ya("Activity");case 30:return Ya("ViewTransition");default:return""}}function ad(e){try{var t="",a=null;do t+=Ig(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Yo=Object.prototype.hasOwnProperty,Go=o.unstable_scheduleCallback,Xo=o.unstable_cancelCallback,Yg=o.unstable_shouldYield,Gg=o.unstable_requestPaint,Tt=o.unstable_now,Xg=o.unstable_getCurrentPriorityLevel,nd=o.unstable_ImmediatePriority,ld=o.unstable_UserBlockingPriority,Ji=o.unstable_NormalPriority,Qg=o.unstable_LowPriority,id=o.unstable_IdlePriority,Kg=o.log,Zg=o.unstable_setDisableYieldValue,Zl=null,At=null;function Ga(e){if(typeof Kg=="function"&&Zg(e),At&&typeof At.setStrictMode=="function")try{At.setStrictMode(Zl,e)}catch{}}var zt=Math.clz32?Math.clz32:Wg,$g=Math.log,Fg=Math.LN2;function Wg(e){return e>>>=0,e===0?32:31-($g(e)/Fg|0)|0}var Pi=256,er=262144,tr=4194304;function Sn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ar(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var f=n&134217727;return f!==0?(n=f&~i,n!==0?l=Sn(n):(s&=f,s!==0?l=Sn(s):a||(a=f&~e,a!==0&&(l=Sn(a))))):(f=n&~i,f!==0?l=Sn(f):s!==0?l=Sn(s):a||(a=n&~e,a!==0&&(l=Sn(a)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:l}function $l(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rd(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-zt(a),l=1<<n;t|=e[n],a&=~l}return t}function Jg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function od(){var e=tr;return tr<<=1,(tr&62914560)===0&&(tr=4194304),e}function Qo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Fl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Pg(e,t,a,n,l,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,y=e.expirationTimes,C=e.hiddenUpdates;for(a=s&~a;0<a;){var O=31-zt(a),M=1<<O;f[O]=0,y[O]=-1;var N=C[O];if(N!==null)for(C[O]=null,O=0;O<N.length;O++){var A=N[O];A!==null&&(A.lane&=-536870913)}a&=~M}n!==0&&sd(e,n,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function sd(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-zt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function cd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-zt(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function ud(e,t){var a=t&-t;return a=(a&42)!==0?1:Ko(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ko(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dd(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:vp(e.type))}function fd(e,t){var a=se.p;try{return se.p=e,t()}finally{se.p=a}}var Ra=Math.random().toString(36).slice(2),ot="__reactFiber$"+Ra,bt="__reactProps$"+Ra,Fn="__reactContainer$"+Ra,md="__reactEvents$"+Ra,e0="__reactListeners$"+Ra,t0="__reactHandles$"+Ra,hd="__reactResources$"+Ra,Wl="__reactMarker$"+Ra,nr="__reactLoad$"+Ra;function lr(e){delete e[ot],delete e[bt],delete e[e0],delete e[t0]}function jn(e){var t;if(t=e[ot])return t;for(var a=e.parentNode;a;){if(t=a[Fn]||a[ot]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Ph(e);e!==null;){if(a=e[ot])return a;e=Ph(e)}return t}e=a,a=e.parentNode}return null}function Wn(e){if(e=e[ot]||e[Fn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Jl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Jn(e){var t=e[hd];return t||(t=e[hd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function et(e){e[Wl]=!0}function pd(e){e[nr]=void 0}var gd=new Set,yd={};function Cn(e,t){Pn(e,t),Pn(e+"Capture",t)}function Pn(e,t){for(yd[e]=t,e=0;e<t.length;e++)gd.add(t[e])}var a0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xd={},vd={};function n0(e){return Yo.call(vd,e)?!0:Yo.call(xd,e)?!1:a0.test(e)?vd[e]=!0:(xd[e]=!0,!1)}var je=!1;function bd(){var e=je;return je=!1,e}function ir(e,t,a){if(n0(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function rr(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ea(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function Ot(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function wd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function l0(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $o(e){if(!e._valueTracker){var t=wd(e)?"checked":"value";e._valueTracker=l0(e,t,""+e[t])}}function Nd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=wd(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var i0=/[\n"\\]/g;function qt(e){return e.replace(i0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Fo(e,t,a,n,l,i,s,f){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ot(t)):e.value!==""+Ot(t)&&(e.value=""+Ot(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Wo(e,Ot(e.value)):Wo(e,Ot(t)):a!=null?Wo(e,Ot(a)):n!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Ot(f):e.removeAttribute("name")}function Sd(e,t,a,n,l,i,s,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){$o(e);return}a=a!=null?""+Ot(a):"",t=t!=null?""+Ot(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=f?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),$o(e)}function Wo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function el(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Ot(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function jd(e,t,a){if(t!=null&&(t=""+Ot(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ot(a):""}function Cd(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(u(92));if(Ee(n)){if(1<n.length)throw Error(u(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Ot(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),$o(e)}function tl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var r0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Rd(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||r0.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Ed(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",je=!0);for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&(Rd(e,l,n),je=!0)}else for(var i in t)t.hasOwnProperty(i)&&Rd(e,i,t[i])}function Jo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var o0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),s0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function or(e){return s0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ua(){}var Po=null;function es(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var al=null,nl=null;function Td(e){var t=Wn(e);if(t&&(e=t.stateNode)){var a=e[bt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Fo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+qt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[bt]||null;if(!l)throw Error(u(90));Fo(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Nd(n)}break e;case"textarea":jd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&el(e,!!a.multiple,t,!1)}}}var ts=!1;function Ad(e,t,a){if(ts)return e(t,a);ts=!0;try{var n=e(t);return n}finally{if(ts=!1,(al!==null||nl!==null)&&(oo(),al&&(t=al,e=nl,nl=al=null,Td(t),e)))for(t=0;t<e.length;t++)Td(e[t])}}function Pl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[bt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),as=!1;if(Ta)try{var ei={};Object.defineProperty(ei,"passive",{get:function(){as=!0}}),window.addEventListener("test",ei,ei),window.removeEventListener("test",ei,ei)}catch{as=!1}var Xa=null,ns=null,sr=null;function zd(){if(sr)return sr;var e,t=ns,a=t.length,n,l="value"in Xa?Xa.value:Xa.textContent,i=l.length;for(e=0;e<a&&t[e]===l[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===l[i-n];n++);return sr=l.slice(e,1<n?1-n:void 0)}function cr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ur(){return!0}function Od(){return!1}function gt(e){function t(a,n,l,i,s){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ur:Od,this.isPropagationStopped=Od,this}return U(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ur)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ur)},persist:function(){},isPersistent:ur}),t}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dr=gt(Qa),ti=U({},Qa,{view:0,detail:0}),c0=gt(ti),ls,is,ai,fr=U({},ti,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:os,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ai&&(ai&&e.type==="mousemove"?(ls=e.screenX-ai.screenX,is=e.screenY-ai.screenY):is=ls=0,ai=e),ls)},movementY:function(e){return"movementY"in e?e.movementY:is}}),Dd=gt(fr),u0=U({},fr,{dataTransfer:0}),d0=gt(u0),f0=U({},ti,{relatedTarget:0}),rs=gt(f0),m0=U({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),h0=gt(m0),p0=U({},Qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),g0=gt(p0),y0=U({},Qa,{data:0}),kd=gt(y0),x0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},v0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},b0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function w0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=b0[e])?!!t[e]:!1}function os(){return w0}var N0=U({},ti,{key:function(e){if(e.key){var t=x0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=cr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?v0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:os,charCode:function(e){return e.type==="keypress"?cr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?cr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),S0=gt(N0),j0=U({},fr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Md=gt(j0),C0=U({},Qa,{submitter:0}),R0=gt(C0),E0=U({},ti,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:os}),T0=gt(E0),A0=U({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),z0=gt(A0),O0=U({},fr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),D0=gt(O0),k0=U({},Qa,{newState:0,oldState:0,source:0}),M0=gt(k0),_0=[9,13,27,32],ss=Ta&&"CompositionEvent"in window,ni=null;Ta&&"documentMode"in document&&(ni=document.documentMode);var H0=Ta&&"TextEvent"in window&&!ni,_d=Ta&&(!ss||ni&&8<ni&&11>=ni),Hd=" ",Bd=!1;function Ld(e,t){switch(e){case"keyup":return _0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ud(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ll=!1;function B0(e,t){switch(e){case"compositionend":return Ud(t);case"keypress":return t.which!==32?null:(Bd=!0,Hd);case"textInput":return e=t.data,e===Hd&&Bd?null:e;default:return null}}function L0(e,t){if(ll)return e==="compositionend"||!ss&&Ld(e,t)?(e=zd(),sr=ns=Xa=null,ll=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _d&&t.locale!=="ko"?null:t.data;default:return null}}var U0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!U0[e.type]:t==="textarea"}function Vd(e,t,a,n){al?nl?nl.push(n):nl=[n]:al=n,t=ho(t,"onChange"),0<t.length&&(a=new dr("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var li=null,ii=null;function q0(e){Ah(e,0)}function mr(e){var t=Jl(e);if(Nd(t))return e}function Id(e,t){if(e==="change")return t}var Yd=!1;if(Ta){var cs;if(Ta){var us="oninput"in document;if(!us){var Gd=document.createElement("div");Gd.setAttribute("oninput","return;"),us=typeof Gd.oninput=="function"}cs=us}else cs=!1;Yd=cs&&(!document.documentMode||9<document.documentMode)}function Xd(){li&&(li.detachEvent("onpropertychange",Qd),ii=li=null)}function Qd(e){if(e.propertyName==="value"&&mr(ii)){var t=[];Vd(t,ii,e,es(e)),Ad(q0,t)}}function V0(e,t,a){e==="focusin"?(Xd(),li=t,ii=a,li.attachEvent("onpropertychange",Qd)):e==="focusout"&&Xd()}function I0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return mr(ii)}function Y0(e,t){if(e==="click")return mr(t)}function G0(e,t){if(e==="input"||e==="change")return mr(t)}function X0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dt=typeof Object.is=="function"?Object.is:X0;function ri(e,t){if(Dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!Yo.call(t,l)||!Dt(e[l],t[l]))return!1}return!0}function ds(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Kd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zd(e,t){var a=Kd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Kd(a)}}function $d(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$d(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Fd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ds(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ds(e.document)}return t}function fs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Q0=Ta&&"documentMode"in document&&11>=document.documentMode,il=null,ms=null,oi=null,hs=!1;function Wd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hs||il==null||il!==ds(n)||(n=il,"selectionStart"in n&&fs(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),oi&&ri(oi,n)||(oi=n,n=ho(ms,"onSelect"),0<n.length&&(t=new dr("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=il)))}function Rn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var rl={animationend:Rn("Animation","AnimationEnd"),animationiteration:Rn("Animation","AnimationIteration"),animationstart:Rn("Animation","AnimationStart"),transitionrun:Rn("Transition","TransitionRun"),transitionstart:Rn("Transition","TransitionStart"),transitioncancel:Rn("Transition","TransitionCancel"),transitionend:Rn("Transition","TransitionEnd")},ps={},Jd={};Ta&&(Jd=document.createElement("div").style,"AnimationEvent"in window||(delete rl.animationend.animation,delete rl.animationiteration.animation,delete rl.animationstart.animation),"TransitionEvent"in window||delete rl.transitionend.transition);function En(e){if(ps[e])return ps[e];if(!rl[e])return e;var t=rl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Jd)return ps[e]=t[a];return e}var Pd=En("animationend"),ef=En("animationiteration"),tf=En("animationstart"),K0=En("transitionrun"),Z0=En("transitionstart"),$0=En("transitioncancel"),af=En("transitionend"),nf=new Map,gs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gs.push("scrollEnd");function Wt(e,t){nf.set(e,t),Cn(t,[e])}var F0=0;function Aa(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ta.identifierPrefix;var a=F0++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function lf(e){if(e==null||typeof e=="string")return e;var t=null,a=Rl;if(a!==null)for(var n=0;n<a.length;n++){var l=e[a[n]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function za(e,t){return e=lf(e),t=lf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var hr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Vt=[],ol=0,ys=0;function pr(){for(var e=ol,t=ys=ol=0;t<e;){var a=Vt[t];Vt[t++]=null;var n=Vt[t];Vt[t++]=null;var l=Vt[t];Vt[t++]=null;var i=Vt[t];if(Vt[t++]=null,n!==null&&l!==null){var s=n.pending;s===null?l.next=l:(l.next=s.next,s.next=l),n.pending=l}i!==0&&rf(a,l,i)}}function gr(e,t,a,n){Vt[ol++]=e,Vt[ol++]=t,Vt[ol++]=a,Vt[ol++]=n,ys|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function xs(e,t,a,n){return gr(e,t,a,n),yr(e)}function Tn(e,t){return gr(e,null,null,t),yr(e)}function rf(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=e.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-zt(a),e=i.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),i):null}function yr(e){if(50<Ai)throw Ai=0,ro=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var sl={};function W0(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wt(e,t,a,n){return new W0(e,t,a,n)}function vs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Oa(e,t){var a=e.alternate;return a===null?(a=wt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function of(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function xr(e,t,a,n,l,i){var s=0;if(n=e,typeof n=="function")vs(n)&&(s=1);else if(typeof n=="string")s=Cx(e,a,ca.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case Re:return e=wt(31,a,t,l),e.elementType=Re,e.lanes=i,e;case le:return An(a.children,l,i,t);case ve:s=8,l|=24;break;case Ue:return e=wt(12,a,t,l|2),e.elementType=Ue,e.lanes=i,e;case ie:return e=wt(13,a,t,l),e.elementType=ie,e.lanes=i,e;case re:return e=wt(19,a,t,l),e.elementType=re,e.lanes=i,e;case Qe:case w:return e=l|32,e=wt(30,a,t,e),e.elementType=w,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case ze:s=10;break e;case We:s=9;break e;case X:s=11;break e;case L:s=14;break e;case I:s=16,n=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),n=null}return t=wt(s,a,t,l),t.elementType=e,t.type=n,t.lanes=i,t}function An(e,t,a,n){return e=wt(7,e,n,t),e.lanes=a,e}function bs(e,t,a){return e=wt(6,e,null,t),e.lanes=a,e}function sf(e){var t=wt(18,null,null,0);return t.stateNode=e,t}function ws(e,t,a){return t=wt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var cf=new WeakMap;function It(e,t){if(typeof e=="object"&&e!==null){var a=cf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:ad(t)},cf.set(e,t),t)}return{value:e,source:t,stack:ad(t)}}var cl=[],ul=0,vr=null,si=0,Yt=[],Gt=0,Ka=null,da=1,fa="";function Da(e,t){cl[ul++]=si,cl[ul++]=vr,vr=e,si=t}function uf(e,t,a){Yt[Gt++]=da,Yt[Gt++]=fa,Yt[Gt++]=Ka,Ka=e;var n=da;e=fa;var l=32-zt(n)-1;n&=~(1<<l),a+=1;var i=32-zt(t)+l;if(30<i){var s=l-l%5;i=(n&(1<<s)-1).toString(32),n>>=s,l-=s,da=1<<32-zt(t)+l|a<<l|n,fa=i+e}else da=1<<i|a<<l|n,fa=e}function br(e){e.return!==null&&(Da(e,1),uf(e,1,0))}function Ns(e){for(;e===vr;)vr=cl[--ul],cl[ul]=null,si=cl[--ul],cl[ul]=null;for(;e===Ka;)Ka=Yt[--Gt],Yt[Gt]=null,fa=Yt[--Gt],Yt[Gt]=null,da=Yt[--Gt],Yt[Gt]=null}function df(e,t){Yt[Gt++]=da,Yt[Gt++]=fa,Yt[Gt++]=Ka,da=t.id,fa=t.overflow,Ka=e}var tt=null,Be=null,me=!1,Za=null,Xt=!1,Ss=Error(u(519));function $a(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ci(It(t,e)),Ss}function ff(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[ot]=e,t[bt]=n,a){case"dialog":pe("cancel",t),pe("close",t);break;case"iframe":case"object":case"embed":pe("load",t);break;case"video":case"audio":for(a=0;a<Oi.length;a++)pe(Oi[a],t);break;case"source":pe("error",t);break;case"img":case"image":case"link":pe("error",t),pe("load",t);break;case"details":pe("toggle",t);break;case"input":pe("invalid",t),Sd(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":pe("invalid",t);break;case"textarea":pe("invalid",t),Cd(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||kh(t.textContent,a)?(n.popover!=null&&(pe("beforetoggle",t),pe("toggle",t)),n.onScroll!=null&&pe("scroll",t),n.onScrollEnd!=null&&pe("scrollend",t),n.onClick!=null&&(t.onclick=ua),t=!0):t=!1,t||$a(e,!0)}function wr(e){for(tt=e.return;tt;)switch(tt.tag){case 5:case 31:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:tt=tt.return}}function dl(e){if(e!==tt)return!1;if(!me)return wr(e),me=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Pc(e.type,e.memoizedProps)),a=!a),a&&Be&&$a(e),wr(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Be=Jh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Be=Jh(e)}else t===27?(t=Be,fn(e.type)?(e=su,su=null,Be=e):Be=t):Be=tt?Kt(e.stateNode.nextSibling):null;return!0}function zn(){Be=tt=null,me=!1}function js(){var e=Za;return e!==null&&(jt===null?jt=e:jt.push.apply(jt,e),Za=null),e}function ci(e){Za===null?Za=[e]:Za.push(e)}var Cs=sa(null),On=null,ka=null;function Fa(e,t,a){He(Cs,t._currentValue),t._currentValue=a}function Ma(e){e._currentValue=Cs.current,rt(Cs)}function Nr(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Rs(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var s=l.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=l;for(var y=0;y<t.length;y++)if(f.context===t[y]){i.lanes|=a,f=i.alternate,f!==null&&(f.lanes|=a),Nr(i.return,a,e),n||(s=null);break e}i=f.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(u(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),Nr(s,a,e),s=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,s=l.alternate,s!==null&&(s.lanes|=a),Nr(l.return,a,e),s=l.child,s=s!==null?s.sibling:null):s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function Dn(e,t,a,n){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var f=l.type;Dt(l.pendingProps.value,s.value)||(e!==null?e.push(f):e=[f])}}else if(l===$i.current){if(s=l.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Hl):e=[Hl])}l=l.return}return e!==null&&Rs(t,e,a,n),t.flags|=262144,e!==null}function Sr(e){for(e=e.firstContext;e!==null;){if(!Dt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function kn(e){On=e,ka=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function st(e){return mf(On,e)}function jr(e,t){return On===null&&kn(e),mf(e,t)}function mf(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ka===null){if(e===null)throw Error(u(308));ka=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ka=ka.next=t;return a}var J0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},P0=o.unstable_scheduleCallback,ey=o.unstable_NormalPriority,Ke={$$typeof:ze,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Es(){return{controller:new J0,data:new Map,refCount:0}}function ui(e){e.refCount--,e.refCount===0&&P0(ey,function(){e.controller.abort()})}function hf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var di=null;function ty(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var fi=null,Ts=0,Mn=0,fl=null;function ay(e,t){if(fi===null){var a=fi=[];Ts=0,Mn=Gc(),fl={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Ts++,t.then(pf,pf),t}function pf(){if(--Ts===0&&(di=null,fi!==null)){fl!==null&&(fl.status="fulfilled");var e=fi;fi=null,Mn=0,fl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ny(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var gf=P.S;P.S=function(e,t){if(sh=Tt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ay(e,t),di!==null)for(var a=zl;a!==null;)hf(a,di),a=a.next;if(a=e.types,a!==null){for(var n=zl;n!==null;)hf(n,a),n=n.next;if(Mn!==0){n=di,n===null&&(n=di=[]);for(var l=0;l<a.length;l++){var i=a[l];n.indexOf(i)===-1&&n.push(i)}}}gf!==null&&gf(e,t)};var _n=sa(null);function As(){var e=_n.current;return e!==null?e:_e.pooledCache}function Cr(e,t){t===null?He(_n,_n.current):He(_n,t.pool)}function yf(){var e=As();return e===null?null:{parent:Ke._currentValue,pool:e}}var ml=Error(u(460)),zs=Error(u(474)),Rr=Error(u(542)),Er={then:function(){}};function xf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ua,ua),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wf(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(ua,ua);else{if(e=_e,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wf(e),e}throw Bn=t,ml}}function Hn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Bn=a,ml):a}}var Bn=null;function bf(){if(Bn===null)throw Error(u(459));var e=Bn;return Bn=null,e}function wf(e){if(e===ml||e===Rr)throw Error(u(483))}var hl=null,mi=0;function Tr(e){var t=mi;return mi+=1,hl===null&&(hl=[]),vf(hl,e,t)}function Wa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ar(e,t){throw t.$$typeof===Z?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Nf(e){function t(j,b){if(e){var T=j.deletions;T===null?(j.deletions=[b],j.flags|=16):T.push(b)}}function a(j,b){if(!e)return null;for(;b!==null;)t(j,b),b=b.sibling;return null}function n(j){for(var b=new Map;j!==null;)j.key===null?b.set(j.index,j):b.set(j.key,j),j=j.sibling;return b}function l(j,b){return j=Oa(j,b),j.index=0,j.sibling=null,j}function i(j,b,T){return j.index=T,e?(T=j.alternate,T!==null?(T=T.index,T<b?(j.flags|=2,b):T):(j.flags|=134217730,b)):(j.flags|=1048576,b)}function s(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function f(j,b,T,k){return b===null||b.tag!==6?(b=bs(T,j.mode,k),b.return=j,b):(b=l(b,T),b.return=j,b)}function y(j,b,T,k){var $=T.type;return $===le?(j=O(j,b,T.props.children,k,T.key),Wa(j,T),j):b!==null&&(b.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===I&&Hn($)===b.type)?(b=l(b,T.props),Wa(b,T),b.return=j,b):(b=xr(T.type,T.key,T.props,null,j.mode,k),Wa(b,T),b.return=j,b)}function C(j,b,T,k){return b===null||b.tag!==4||b.stateNode.containerInfo!==T.containerInfo||b.stateNode.implementation!==T.implementation?(b=ws(T,j.mode,k),b.return=j,b):(b=l(b,T.children||[]),b.return=j,b)}function O(j,b,T,k,$){return b===null||b.tag!==7?(b=An(T,j.mode,k,$),b.return=j,b):(b=l(b,T),b.return=j,b)}function M(j,b,T){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=bs(""+b,j.mode,T),b.return=j,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case fe:return T=xr(b.type,b.key,b.props,null,j.mode,T),Wa(T,b),T.return=j,T;case Q:return b=ws(b,j.mode,T),b.return=j,b;case I:return b=Hn(b),M(j,b,T)}if(Ee(b)||J(b))return b=An(b,j.mode,T,null),b.return=j,b;if(typeof b.then=="function")return M(j,Tr(b),T);if(b.$$typeof===ze)return M(j,jr(j,b),T);Ar(j,b)}return null}function N(j,b,T,k){var $=b!==null?b.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return $!==null?null:f(j,b,""+T,k);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case fe:return T.key===$?y(j,b,T,k):null;case Q:return T.key===$?C(j,b,T,k):null;case I:return T=Hn(T),N(j,b,T,k)}if(Ee(T)||J(T))return $!==null?null:O(j,b,T,k,null);if(typeof T.then=="function")return N(j,b,Tr(T),k);if(T.$$typeof===ze)return N(j,b,jr(j,T),k);Ar(j,T)}return null}function A(j,b,T,k,$){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return j=j.get(T)||null,f(b,j,""+k,$);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case fe:return j=j.get(k.key===null?T:k.key)||null,y(b,j,k,$);case Q:return j=j.get(k.key===null?T:k.key)||null,C(b,j,k,$);case I:return k=Hn(k),A(j,b,T,k,$)}if(Ee(k)||J(k))return j=j.get(T)||null,O(b,j,k,$,null);if(typeof k.then=="function")return A(j,b,T,Tr(k),$);if(k.$$typeof===ze)return A(j,b,T,jr(b,k),$);Ar(b,k)}return null}function K(j,b,T,k){for(var $=null,ye=null,te=b,oe=b=0,Fe=null;te!==null&&oe<T.length;oe++){te.index>oe?(Fe=te,te=null):Fe=te.sibling;var we=N(j,te,T[oe],k);if(we===null){te===null&&(te=Fe);break}e&&te&&we.alternate===null&&t(j,te),b=i(we,b,oe),ye===null?$=we:ye.sibling=we,ye=we,te=Fe}if(oe===T.length)return a(j,te),me&&Da(j,oe),$;if(te===null){for(;oe<T.length;oe++)te=M(j,T[oe],k),te!==null&&(b=i(te,b,oe),ye===null?$=te:ye.sibling=te,ye=te);return me&&Da(j,oe),$}for(te=n(te);oe<T.length;oe++)Fe=A(te,j,oe,T[oe],k),Fe!==null&&(e&&(we=Fe.alternate,we!==null&&te.delete(we.key===null?oe:we.key)),b=i(Fe,b,oe),ye===null?$=Fe:ye.sibling=Fe,ye=Fe);return e&&te.forEach(function(yn){return t(j,yn)}),me&&Da(j,oe),$}function W(j,b,T,k){if(T==null)throw Error(u(151));for(var $=null,ye=null,te=b,oe=b=0,Fe=null,we=T.next();te!==null&&!we.done;oe++,we=T.next()){te.index>oe?(Fe=te,te=null):Fe=te.sibling;var yn=N(j,te,we.value,k);if(yn===null){te===null&&(te=Fe);break}e&&te&&yn.alternate===null&&t(j,te),b=i(yn,b,oe),ye===null?$=yn:ye.sibling=yn,ye=yn,te=Fe}if(we.done)return a(j,te),me&&Da(j,oe),$;if(te===null){for(;!we.done;oe++,we=T.next())we=M(j,we.value,k),we!==null&&(b=i(we,b,oe),ye===null?$=we:ye.sibling=we,ye=we);return me&&Da(j,oe),$}for(te=n(te);!we.done;oe++,we=T.next())we=A(te,j,oe,we.value,k),we!==null&&(e&&(Fe=we.alternate,Fe!==null&&te.delete(Fe.key===null?oe:Fe.key)),b=i(we,b,oe),ye===null?$=we:ye.sibling=we,ye=we);return e&&te.forEach(function(Bx){return t(j,Bx)}),me&&Da(j,oe),$}function de(j,b,T,k){if(typeof T=="object"&&T!==null&&T.type===le&&T.key===null&&T.props.ref===void 0&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case fe:e:{for(var $=T.key;b!==null;){if(b.key===$){if($=T.type,$===le){if(b.tag===7){a(j,b.sibling),k=l(b,T.props.children),Wa(k,T),k.return=j,j=k;break e}}else if(b.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===I&&Hn($)===b.type){a(j,b.sibling),k=l(b,T.props),Wa(k,T),k.return=j,j=k;break e}a(j,b);break}else t(j,b);b=b.sibling}T.type===le?(k=An(T.props.children,j.mode,k,T.key),Wa(k,T),k.return=j,j=k):(k=xr(T.type,T.key,T.props,null,j.mode,k),Wa(k,T),k.return=j,j=k)}return s(j);case Q:e:{for($=T.key;b!==null;){if(b.key===$)if(b.tag===4&&b.stateNode.containerInfo===T.containerInfo&&b.stateNode.implementation===T.implementation){a(j,b.sibling),k=l(b,T.children||[]),k.return=j,j=k;break e}else{a(j,b);break}else t(j,b);b=b.sibling}k=ws(T,j.mode,k),k.return=j,j=k}return s(j);case I:return T=Hn(T),de(j,b,T,k)}if(Ee(T))return K(j,b,T,k);if(J(T)){if($=J(T),typeof $!="function")throw Error(u(150));return T=$.call(T),W(j,b,T,k)}if(typeof T.then=="function")return de(j,b,Tr(T),k);if(T.$$typeof===ze)return de(j,b,jr(j,T),k);Ar(j,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,b!==null&&b.tag===6?(a(j,b.sibling),k=l(b,T),k.return=j,j=k):(a(j,b),k=bs(T,j.mode,k),k.return=j,j=k),s(j)):a(j,b)}return function(j,b,T,k){try{mi=0;var $=de(j,b,T,k);return hl=null,$}catch(te){if(te===ml||te===Rr)throw te;var ye=wt(29,te,null,j.mode);return ye.lanes=k,ye.return=j,ye}finally{}}}var Ln=Nf(!0),Sf=Nf(!1),Ja=!1;function Os(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ds(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function en(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Te&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=yr(e),rf(e,null,a),t}return gr(e,n,t,a),yr(e)}function hi(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,cd(e,a)}}function ks(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?l=i=t:i=i.next=t}else l=i=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Ms=!1;function pi(){if(Ms){var e=fl;if(e!==null)throw e}}function gi(e,t,a,n){Ms=!1;var l=e.updateQueue;Ja=!1;var i=l.firstBaseUpdate,s=l.lastBaseUpdate,f=l.shared.pending;if(f!==null){l.shared.pending=null;var y=f,C=y.next;y.next=null,s===null?i=C:s.next=C,s=y;var O=e.alternate;O!==null&&(O=O.updateQueue,f=O.lastBaseUpdate,f!==s&&(f===null?O.firstBaseUpdate=C:f.next=C,O.lastBaseUpdate=y))}if(i!==null){var M=l.baseState;s=0,O=C=y=null,f=i;do{var N=f.lane&-536870913,A=N!==f.lane;if(A?(ge&N)===N:(n&N)===N){N!==0&&N===Mn&&(Ms=!0),O!==null&&(O=O.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var K=e,W=f;N=t;var de=a;switch(W.tag){case 1:if(K=W.payload,typeof K=="function"){M=K.call(de,M,N);break e}M=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=W.payload,N=typeof K=="function"?K.call(de,M,N):K,N==null)break e;M=U({},M,N);break e;case 2:Ja=!0}}N=f.callback,N!==null&&(e.flags|=64,A&&(e.flags|=8192),A=l.callbacks,A===null?l.callbacks=[N]:A.push(N))}else A={lane:N,tag:f.tag,payload:f.payload,callback:f.callback,next:null},O===null?(C=O=A,y=M):O=O.next=A,s|=N;if(f=f.next,f===null){if(f=l.shared.pending,f===null)break;A=f,f=A.next,A.next=null,l.lastBaseUpdate=A,l.shared.pending=null}}while(!0);O===null&&(y=M),l.baseState=y,l.firstBaseUpdate=C,l.lastBaseUpdate=O,i===null&&(l.shared.lanes=0),sn|=s,e.lanes=s,e.memoizedState=M}}function jf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Cf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)jf(a[e],t)}var tn=sa(null),zr=sa(0);function Rf(e,t){e=Ua,He(zr,e),He(tn,t),Ua=e|t.baseLanes}function _s(){He(zr,Ua),He(tn,tn.current)}function Hs(){Ua=zr.current,rt(tn),rt(zr)}var ct=sa(null),pt=null;function an(e){var t=e.alternate;He(ut,ut.current&1),He(ct,e),pt===null&&(t===null||tn.current!==null||t.memoizedState!==null)&&(pt=e)}function Bs(e){He(ut,ut.current),He(ct,e),pt===null&&(pt=e)}function Ef(e){e.tag===22?(He(ut,ut.current),He(ct,e),pt===null&&(pt=e)):nn()}function nn(){He(ut,ut.current),He(ct,ct.current)}function kt(e){rt(ct),pt===e&&(pt=null),rt(ut)}var ut=sa(0);function yi(e,t){He(ct,ct.current),He(ut,t)}function Ls(e){rt(ut),rt(ct),pt===e&&(pt=null)}function Or(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ru(a)||ou(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _a=0,ue=null,Me=null,Ze=null,Dr=!1,pl=!1,Un=!1,kr=0,xi=0,gl=null,ly=0;function Ye(){throw Error(u(321))}function Us(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Dt(e[a],t[a]))return!1;return!0}function qs(e,t,a,n,l,i){return _a=i,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?um:dm,Un=!1,i=a(n,l),Un=!1,pl&&(i=Af(t,a,n,l)),Tf(e),i}function Tf(e){P.H=qr;var t=Me!==null&&Me.next!==null;if(_a=0,Ze=Me=ue=null,Dr=!1,xi=0,gl=null,t)throw Error(u(300));e===null||$e||(e=e.dependencies,e!==null&&Sr(e)&&($e=!0))}function Af(e,t,a,n){ue=e;var l=0;do{if(pl&&(gl=null),xi=0,pl=!1,25<=l)throw Error(u(301));if(l+=1,Ze=Me=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}P.H=fy,i=t(a,n)}while(pl);return i}function iy(){var e=P.H,t=e.useState()[0];return t=typeof t.then=="function"?vi(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(ue.flags|=1024),t}function Vs(){var e=kr!==0;return kr=0,e}function Is(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Ys(e){if(Dr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Dr=!1}_a=0,Ze=Me=ue=null,pl=!1,xi=kr=0,gl=null}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?ue.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function Xe(){if(Me===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=Ze===null?ue.memoizedState:Ze.next;if(t!==null)Ze=t,Me=e;else{if(e===null)throw ue.alternate===null?Error(u(467)):Error(u(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Ze===null?ue.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function Mr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vi(e){var t=xi;return xi+=1,gl===null&&(gl=[]),e=vf(gl,e,t),t=ue,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?um:dm),e}function _r(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return vi(e);if(e.$$typeof===q)return;if(e.$$typeof===ze)return st(e)}throw Error(u(438,String(e)))}function Gs(e){var t=null,a=ue.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=ue.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Mr(),ue.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=Pe;return t.index++,a}function Ha(e,t){return typeof t=="function"?t(e):t}function Hr(e){var t=Xe();return Xs(t,Me,e)}function Xs(e,t,a){var n=e.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=a;var l=e.baseQueue,i=n.pending;if(i!==null){if(l!==null){var s=l.next;l.next=i.next,i.next=s}t.baseQueue=l=i,n.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var f=s=null,y=null,C=t,O=!1;do{var M=C.lane&-536870913;if(M!==C.lane?(ge&M)===M:(_a&M)===M){var N=C.revertLane;if(N===0)y!==null&&(y=y.next={lane:0,revertLane:0,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),M===Mn&&(O=!0);else if((_a&N)===N){C=C.next,N===Mn&&(O=!0);continue}else M={lane:0,revertLane:C.revertLane,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},y===null?(f=y=M,s=i):y=y.next=M,ue.lanes|=N,sn|=N;M=C.action,Un&&a(i,M),i=C.hasEagerState?C.eagerState:a(i,M)}else N={lane:M,revertLane:C.revertLane,gesture:C.gesture,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},y===null?(f=y=N,s=i):y=y.next=N,ue.lanes|=M,sn|=M;C=C.next}while(C!==null&&C!==t);if(y===null?s=i:y.next=f,!Dt(i,e.memoizedState)&&($e=!0,O&&(a=fl,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=y,n.lastRenderedState=i}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Qs(e){var t=Xe(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,i=t.memoizedState;if(l!==null){a.pending=null;var s=l=l.next;do i=e(i,s.action),s=s.next;while(s!==l);Dt(i,t.memoizedState)||($e=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function zf(e,t,a){var n=ue,l=Xe(),i=me;if(i){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!Dt((Me||l).memoizedState,a);if(s&&(l.memoizedState=a,$e=!0),l=l.queue,$s(kf.bind(null,n,l,e),[e]),e=l.getSnapshot!==t||s||Ze!==null&&(Ze.memoizedState.tag&1)!==0,yl(e?9:8,{destroy:void 0},Df.bind(null,n,l,a,t),null),e){if(n.flags|=2048,_e===null)throw Error(u(349));i||(_a&127)!==0||Of(n,t,a)}return a}function Of(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ue.updateQueue,t===null?(t=Mr(),ue.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Df(e,t,a,n){t.value=a,t.getSnapshot=n,Mf(t)&&_f(e)}function kf(e,t,a){return a(function(){Mf(t)&&_f(e)})}function Mf(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Dt(e,a)}catch{return!0}}function _f(e){var t=Tn(e,2);t!==null&&Ct(t,e,2)}function Ks(e){var t=yt();if(typeof e=="function"){var a=e;if(e=a(),Un){Ga(!0);try{a()}finally{Ga(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:e},t}function Hf(e,t,a,n){return e.baseState=a,Xs(e,Me,typeof n=="function"?n:Ha)}function ry(e,t,a,n,l){if(Ur(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};P.T!==null?a(!0):i.isTransition=!1,n(i),a=t.pending,a===null?(i.next=t.pending=i,Bf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Bf(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var i=P.T,s={};s.types=i!==null?i.types:null,P.T=s;try{var f=a(l,n),y=P.S;y!==null&&y(s,f),Lf(e,t,f)}catch(C){Zs(e,t,C)}finally{i!==null&&s.types!==null&&(i.types=s.types),P.T=i}}else try{i=a(l,n),Lf(e,t,i)}catch(C){Zs(e,t,C)}}function Lf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Uf(e,t,n)},function(n){return Zs(e,t,n)}):Uf(e,t,a)}function Uf(e,t,a){t.status="fulfilled",t.value=a,qf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Bf(e,a)))}function Zs(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,qf(t),t=t.next;while(t!==n)}e.action=null}function qf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Vf(e,t){return t}function If(e,t){if(me){var a=_e.formState;if(a!==null){e:{var n=ue;if(me){if(Be){t:{for(var l=Be,i=Xt;l.nodeType!==8;){if(!i){l=null;break t}if(l=Kt(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Be=Kt(l.nextSibling),n=l.data==="F!";break e}}$a(n)}n=!1}n&&(t=a[0])}}return a=yt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vf,lastRenderedState:t},a.queue=n,a=om.bind(null,ue,n),n.dispatch=a,n=Ks(!1),i=ec.bind(null,ue,!1,n.queue),n=yt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=ry.bind(null,ue,l,i,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function Yf(e){var t=Xe();return Gf(t,Me,e)}function Gf(e,t,a){if(t=Xs(e,t,Vf)[0],e=Hr(Ha)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=vi(t)}catch(s){throw s===ml?Rr:s}else n=t;t=Xe();var l=t.queue,i=l.dispatch;return a!==t.memoizedState&&(ue.flags|=2048,yl(9,{destroy:void 0},oy.bind(null,l,a),null)),[n,i,e]}function oy(e,t){e.action=t}function Xf(e){var t=Xe(),a=Me;if(a!==null)return Gf(t,a,e);Xe(),t=t.memoizedState,a=Xe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function yl(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=ue.updateQueue,t===null&&(t=Mr(),ue.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Qf(){return Xe().memoizedState}function Br(e,t,a,n){var l=yt();ue.flags|=e,l.memoizedState=yl(1|t,{destroy:void 0},a,n===void 0?null:n)}function Lr(e,t,a,n){var l=Xe();n=n===void 0?null:n;var i=l.memoizedState.inst;Me!==null&&n!==null&&Us(n,Me.memoizedState.deps)?l.memoizedState=yl(t,i,a,n):(ue.flags|=e,l.memoizedState=yl(1|t,i,a,n))}function Kf(e,t){Br(8390656,8,e,t)}function $s(e,t){Lr(2048,8,e,t)}function sy(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=Mr(),ue.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Zf(e){var t=Xe().memoizedState;return sy({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function $f(e,t){return Lr(4,2,e,t)}function Ff(e,t){return Lr(4,4,e,t)}function Wf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Jf(e,t,a){a=a!=null?a.concat([e]):null,Lr(4,4,Wf.bind(null,t,e),a)}function Fs(){}function Pf(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Us(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function em(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Us(t,n[1]))return n[0];if(n=e(),Un){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[n,t],n}function Ws(e,t,a){return a===void 0||(_a&1073741824)!==0&&(ge&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=uh(),ue.lanes|=e,sn|=e,a)}function tm(e,t,a,n){return Dt(a,t)?a:tn.current!==null?(e=Ws(e,a,n),Dt(e,t)||($e=!0),e):(_a&106)===0||(_a&1073741824)!==0&&(ge&261930)===0?($e=!0,e.memoizedState=a):(e=uh(),ue.lanes|=e,sn|=e,t)}function am(e,t,a,n,l){var i=se.p;se.p=i!==0&&8>i?i:8;var s=P.T,f={};f.types=s!==null?s.types:null,P.T=f,ec(e,!1,t,a);try{var y=l(),C=P.S;if(C!==null&&C(f,y),y!==null&&typeof y=="object"&&typeof y.then=="function"){var O=ny(y,n);bi(e,t,O,Bt(e))}else bi(e,t,n,Bt(e))}catch(M){bi(e,t,{then:function(){},status:"rejected",reason:M},Bt())}finally{se.p=i,s!==null&&f.types!==null&&(s.types=f.types),P.T=s}}function cy(){}function Js(e,t,a,n){if(e.tag!==5)throw Error(u(476));var l=nm(e).queue;am(e,l,t,Ca,a===null?cy:function(){return lm(e),a(n)})}function nm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ca,baseState:Ca,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:Ca},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function lm(e){var t=nm(e);t.next===null&&(t=e.alternate.memoizedState),bi(e,t.next.queue,{},Bt())}function Ps(){return st(Hl)}function im(){return Xe().memoizedState}function rm(){return Xe().memoizedState}function uy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Bt();e=Pa(a);var n=en(t,e,a);n!==null&&(Ct(n,t,a),hi(n,t,a)),t={cache:Es()},e.payload=t;return}t=t.return}}function dy(e,t,a){var n=Bt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ur(e)?sm(t,a):(a=xs(e,t,a,n),a!==null&&(Ct(a,e,n),cm(a,t,n)))}function om(e,t,a){var n=Bt();bi(e,t,a,n)}function bi(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ur(e))sm(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,f=i(s,a);if(l.hasEagerState=!0,l.eagerState=f,Dt(f,s))return gr(e,t,l,0),_e===null&&pr(),!1}catch{}finally{}if(a=xs(e,t,l,n),a!==null)return Ct(a,e,n),cm(a,t,n),!0}return!1}function ec(e,t,a,n){if(n={lane:2,revertLane:Gc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ur(e)){if(t)throw Error(u(479))}else t=xs(e,a,n,2),t!==null&&Ct(t,e,2)}function Ur(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function sm(e,t){pl=Dr=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function cm(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,cd(e,a)}}var qr={readContext:st,use:_r,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye,useEffectEvent:Ye},um={readContext:st,use:_r,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:Kf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Br(4194308,4,Wf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Br(4194308,4,e,t)},useInsertionEffect:function(e,t){Br(4,2,e,t)},useMemo:function(e,t){var a=yt();t=t===void 0?null:t;var n=e();if(Un){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=yt();if(a!==void 0){var l=a(t);if(Un){Ga(!0);try{a(t)}finally{Ga(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=dy.bind(null,ue,e),[n.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ks(e);var t=e.queue,a=om.bind(null,ue,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Fs,useDeferredValue:function(e,t){var a=yt();return Ws(a,e,t)},useTransition:function(){var e=Ks(!1);return e=am.bind(null,ue,e.queue,!0,!1),yt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=ue,l=yt();if(me){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),_e===null)throw Error(u(349));(ge&127)!==0||Of(n,t,a)}l.memoizedState=a;var i={value:a,getSnapshot:t};return l.queue=i,Kf(kf.bind(null,n,i,e),[e]),n.flags|=2048,yl(9,{destroy:void 0},Df.bind(null,n,i,a,t),null),a},useId:function(){var e=yt(),t=_e.identifierPrefix;if(me){var a=fa,n=da;a=(n&~(1<<32-zt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=kr++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=ly++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ps,useFormState:If,useActionState:If,useOptimistic:function(e){var t=yt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=ec.bind(null,ue,!0,a),a.dispatch=t,[e,t]},useMemoCache:Gs,useCacheRefresh:function(){return yt().memoizedState=uy.bind(null,ue)},useEffectEvent:function(e){var t=yt(),a={impl:e};return t.memoizedState=a,function(){if((Te&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},dm={readContext:st,use:_r,useCallback:Pf,useContext:st,useEffect:$s,useImperativeHandle:Jf,useInsertionEffect:$f,useLayoutEffect:Ff,useMemo:em,useReducer:Hr,useRef:Qf,useState:function(){return Hr(Ha)},useDebugValue:Fs,useDeferredValue:function(e,t){var a=Xe();return tm(a,Me.memoizedState,e,t)},useTransition:function(){var e=Hr(Ha)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:vi(e),t]},useSyncExternalStore:zf,useId:im,useHostTransitionStatus:Ps,useFormState:Yf,useActionState:Yf,useOptimistic:function(e,t){var a=Xe();return Hf(a,Me,e,t)},useMemoCache:Gs,useCacheRefresh:rm,useEffectEvent:Zf},fy={readContext:st,use:_r,useCallback:Pf,useContext:st,useEffect:$s,useImperativeHandle:Jf,useInsertionEffect:$f,useLayoutEffect:Ff,useMemo:em,useReducer:Qs,useRef:Qf,useState:function(){return Qs(Ha)},useDebugValue:Fs,useDeferredValue:function(e,t){var a=Xe();return Me===null?Ws(a,e,t):tm(a,Me.memoizedState,e,t)},useTransition:function(){var e=Qs(Ha)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:vi(e),t]},useSyncExternalStore:zf,useId:im,useHostTransitionStatus:Ps,useFormState:Xf,useActionState:Xf,useOptimistic:function(e,t){var a=Xe();return Me!==null?Hf(a,Me,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Gs,useCacheRefresh:rm,useEffectEvent:Zf};function tc(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:U({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ac={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Bt(),l=Pa(n);l.payload=t,a!=null&&(l.callback=a),t=en(e,l,n),t!==null&&(Ct(t,e,n),hi(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Bt(),l=Pa(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=en(e,l,n),t!==null&&(Ct(t,e,n),hi(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Bt(),n=Pa(a);n.tag=2,t!=null&&(n.callback=t),t=en(e,n,a),t!==null&&(Ct(t,e,a),hi(t,e,a))}};function fm(e,t,a,n,l,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!ri(a,n)||!ri(l,i):!0}function mm(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&ac.enqueueReplaceState(t,t.state,null)}function qn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=U({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function hm(e){hr(e)}function pm(e){console.error(e)}function gm(e){hr(e)}function Vr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function ym(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function nc(e,t,a){return a=Pa(a),a.tag=3,a.payload={element:null},a.callback=function(){Vr(e,t)},a}function xm(e){return e=Pa(e),e.tag=3,e}function vm(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;e.payload=function(){return l(i)},e.callback=function(){ym(t,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){ym(t,a,n),typeof l!="function"&&(cn===null?cn=new Set([this]):cn.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})})}function my(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Dn(t,a,l,!0),a=ct.current,a!==null){switch(a.tag){case 31:case 13:case 19:return pt===null?so():a.alternate===null&&Ge===0&&(Ge=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===Er?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Vc(e,n,l)),!1;case 22:return a.flags|=65536,n===Er?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Vc(e,n,l)),!1}throw Error(u(435,a.tag))}return Vc(e,n,l),so(),!1}if(me)return t=ct.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==Ss&&(e=Error(u(422),{cause:n}),ci(It(e,a)))):(n!==Ss&&(t=Error(u(423),{cause:n}),ci(It(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=It(n,a),l=nc(e.stateNode,n,l),ks(e,l),Ge!==4&&(Ge=2)),!1;var i=Error(u(520),{cause:n});if(i=It(i,a),Ti===null?Ti=[i]:Ti.push(i),Ge!==4&&(Ge=2),t===null)return!0;n=It(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=nc(a.stateNode,n,e),ks(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(cn===null||!cn.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=xm(l),vm(l,e,a,n),ks(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var lc=Error(u(461)),$e=!1;function Je(e,t,a,n){t.child=e===null?Sf(t,null,a,n):Ln(t,e.child,a,n)}function bm(e,t,a,n,l){a=a.render;var i=t.ref;if("ref"in n){var s={};for(var f in n)f!=="ref"&&(s[f]=n[f])}else s=n;return kn(t),n=qs(e,t,a,s,i,l),f=Vs(),e!==null&&!$e?(Is(e,t,l),Ba(e,t,l)):(me&&f&&br(t),t.flags|=1,Je(e,t,n,l),t.child)}function wm(e,t,a,n,l){if(e===null){var i=a.type;return typeof i=="function"&&!vs(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,Nm(e,t,i,n,l)):(e=xr(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!fc(e,l)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:ri,a(s,n)&&e.ref===t.ref)return Ba(e,t,l)}return t.flags|=1,e=Oa(i,n),e.ref=t.ref,e.return=t,t.child=e}function Nm(e,t,a,n,l){if(e!==null){var i=e.memoizedProps;if(ri(i,n)&&e.ref===t.ref)if($e=!1,t.pendingProps=n=i,fc(e,l))(e.flags&131072)!==0&&($e=!0);else return t.lanes=e.lanes,Ba(e,t,l)}return ic(e,t,a,n,l)}function Sm(e,t,a,n){var l=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,t.child=null;return jm(e,t,i,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Cr(t,i!==null?i.cachePool:null),i!==null?Rf(t,i):_s(),Ef(t);else return n=t.lanes=536870912,jm(e,t,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(Cr(t,i.cachePool),Rf(t,i),nn(),t.memoizedState=null):(e!==null&&Cr(t,null),_s(),nn());return Je(e,t,l,a),t.child}function wi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function jm(e,t,a,n,l){var i=As();return i=i===null?null:{parent:Ke._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Cr(t,null),_s(),Ef(t),e!==null&&Dn(e,t,n,!0),t.childLanes=l,null}function Ir(e,t){return t=Yr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Cm(e,t,a){return Ln(t,e.child,null,a),e=Ir(t,t.pendingProps),e.flags|=2,kt(t),t.memoizedState=null,e}function hy(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(me){if(n.mode==="hidden")return e=Ir(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},wi(null,e);if(Bs(t),(e=Be)?(e=Wh(e,Xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:da,overflow:fa}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,tt=t,Be=null)):e=null,e===null)throw $a(t);return t.lanes=536870912,null}return Ir(t,n)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(Bs(t),l)if(t.flags&256)t.flags&=-257,t=Cm(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if($e||Dn(e,t,a,!1),l=(a&e.childLanes)!==0,$e||l){if(tn.current===null){if(n=_e,n!==null&&(s=ud(n,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,Tn(e,s),Ct(n,e,s),lc;so()}t=Cm(e,t,a)}else e=i.treeContext,Be=Kt(s.nextSibling),tt=t,me=!0,Za=null,Xt=!1,e!==null&&df(t,e),t=Ir(t,n),t.flags|=134221824;return t}return e=Oa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function xl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function ic(e,t,a,n,l){return kn(t),a=qs(e,t,a,n,void 0,l),n=Vs(),e!==null&&!$e?(Is(e,t,l),Ba(e,t,l)):(me&&n&&br(t),t.flags|=1,Je(e,t,a,l),t.child)}function Rm(e,t,a,n,l,i){return kn(t),t.updateQueue=null,a=Af(t,n,a,l),Tf(e),n=Vs(),e!==null&&!$e?(Is(e,t,i),Ba(e,t,i)):(me&&n&&br(t),t.flags|=1,Je(e,t,a,i),t.child)}function Em(e,t,a,n,l){if(kn(t),t.stateNode===null){var i=sl,s=a.contextType;typeof s=="object"&&s!==null&&(i=st(s)),i=new a(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ac,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},Os(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?st(s):sl,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(tc(t,a,s,n),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&ac.enqueueReplaceState(i,i.state,null),gi(t,n,i,l),pi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var f=t.memoizedProps,y=qn(a,f);i.props=y;var C=i.context,O=a.contextType;s=sl,typeof O=="object"&&O!==null&&(s=st(O));var M=a.getDerivedStateFromProps;O=typeof M=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,O||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||C!==s)&&mm(t,i,n,s),Ja=!1;var N=t.memoizedState;i.state=N,gi(t,n,i,l),pi(),C=t.memoizedState,f||N!==C||Ja?(typeof M=="function"&&(tc(t,a,M,n),C=t.memoizedState),(y=Ja||fm(t,a,y,n,N,C,s))?(O||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=C),i.props=n,i.state=C,i.context=s,n=y):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Ds(e,t),s=t.memoizedProps,O=qn(a,s),i.props=O,M=t.pendingProps,N=i.context,C=a.contextType,y=sl,typeof C=="object"&&C!==null&&(y=st(C)),f=a.getDerivedStateFromProps,(C=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==M||N!==y)&&mm(t,i,n,y),Ja=!1,N=t.memoizedState,i.state=N,gi(t,n,i,l),pi();var A=t.memoizedState;s!==M||N!==A||Ja||e!==null&&e.dependencies!==null&&Sr(e.dependencies)?(typeof f=="function"&&(tc(t,a,f,n),A=t.memoizedState),(O=Ja||fm(t,a,O,n,N,A,y)||e!==null&&e.dependencies!==null&&Sr(e.dependencies))?(C||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,A,y),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,A,y)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=A),i.props=n,i.state=A,i.context=y,n=O):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,xl(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=Ln(t,e.child,null,l),t.child=Ln(t,null,a,l)):Je(e,t,a,l),t.memoizedState=i.state,e=t.child):e=Ba(e,t,l),e}function Tm(e,t,a,n){return zn(),t.flags|=256,Je(e,t,a,n),t.child}var rc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function oc(e){return{baseLanes:e,cachePool:yf()}}function sc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Ht),e}function Am(e,t,a){var n=t.pendingProps,l=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(ut.current&2)!==0),s&&(l=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(me){if(l?an(t):nn(),(e=Be)?(e=Wh(e,Xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:da,overflow:fa}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,tt=t,Be=null)):e=null,e===null)throw $a(t);return ou(e)?t.lanes=32:t.lanes=536870912,null}return i=n.children,n=n.fallback,l?(nn(),l=t.mode,i=Yr({mode:"hidden",children:i},l),n=An(n,l,a,null),i.return=t,n.return=t,i.sibling=n,t.child=i,n=t.child,n.memoizedState=oc(a),n.childLanes=sc(e,s,a),t.memoizedState=rc,wi(null,n)):(an(t),cc(t,i))}var f=e.memoizedState;if(f!==null){var y=f.dehydrated;if(y!==null)return py(e,t,i,s,n,y,f,a)}return l?(nn(),l=n.fallback,i=t.mode,f=e.child,y=f.sibling,n=Oa(f,{mode:"hidden",children:n.children}),n.subtreeFlags=f.subtreeFlags&1206910976,y!==null?l=Oa(y,l):(l=An(l,i,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,wi(null,n),n=t.child,l=e.child.memoizedState,l===null?l=oc(a):(i=l.cachePool,i!==null?(f=Ke._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=yf(),l={baseLanes:l.baseLanes|a,cachePool:i}),n.memoizedState=l,n.childLanes=sc(e,s,a),t.memoizedState=rc,wi(e.child,n)):(an(t),a=e.child,e=a.sibling,a=Oa(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function cc(e,t){return t=Yr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Yr(e,t){return e=wt(22,e,null,t),e.lanes=0,e}function Gr(e,t,a){return Ln(t,e.child,null,a),e=cc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function py(e,t,a,n,l,i,s,f){if(a)return t.flags&256?(an(t),t.flags&=-257,Gr(e,t,f)):t.memoizedState!==null?(nn(),t.child=e.child,t.flags|=128,null):(nn(),i=l.fallback,s=t.mode,l=Yr({mode:"visible",children:l.children},s),i=An(i,s,f,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,Ln(t,e.child,null,f),l=t.child,l.memoizedState=oc(f),l.childLanes=sc(e,n,f),t.memoizedState=rc,wi(null,l));if(an(t),ou(i)){if(n=i.nextSibling&&i.nextSibling.dataset,n)var y=n.dgst;return n=y,n!==""&&(l=Error(u(419)),l.stack="",l.digest=n,ci({value:l,source:null,stack:null})),Gr(e,t,f)}if($e||Dn(e,t,f,!1),n=(f&e.childLanes)!==0,$e||n){if(tn.current!==null)return Gr(e,t,f);if(n=_e,n!==null&&(l=ud(n,f),l!==0&&l!==s.retryLane))throw s.retryLane=l,Tn(e,l),Ct(n,e,l),lc;return ru(i)||so(),Gr(e,t,f)}return ru(i)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Be=Kt(i.nextSibling),tt=t,me=!0,Za=null,Xt=!1,e!==null&&df(t,e),t=cc(t,l.children),t.flags|=134221824,t)}function zm(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Nr(e.return,t,a)}function Om(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Or(a)===null&&(t=e),e=e.sibling}return t}function Xr(e,t,a,n,l,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=l,s.treeForkCount=i)}function uc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function dc(e,t,a){var n=t.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var s=ut.current;if(t.flags&128)return yi(t,s),null;var f=(s&2)!==0;if(f?(s=s&1|2,t.flags|=128):s&=1,yi(t,s),l==="backwards"&&e!==null?(uc(e),Je(e,t,n,a),uc(e)):Je(e,t,n,a),n=me?si:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zm(e,a,t);else if(e.tag===19)zm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":a=Om(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null,uc(t)),Xr(t,!0,l,null,i,n);break;case"unstable_legacy-backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Or(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Xr(t,!0,a,null,i,n);break;case"together":Xr(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=Om(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Xr(t,!1,l,a,i,n)}return t.child}function Dm(e,t,a){var n=t.pendingProps;return Fa(t,t.type,n.value),Je(e,t,n.children,a),t.child}function Ba(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),sn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Dn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Oa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Oa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function fc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Sr(e)))}function gy(e,t,a){switch(t.tag){case 3:Fi(t,t.stateNode.containerInfo),Fa(t,Ke,e.memoizedState.cache),zn();break;case 27:case 5:Uo(t);break;case 4:Fi(t,t.stateNode.containerInfo);break;case 10:Fa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bs(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return an(t),t.flags|=128,null;n=Dn(e,t,a,!1);var l=t.child.childLanes;return n||(a&l)!==0?Am(e,t,a):(an(t),e=Ba(e,t,a),e!==null?e.sibling:null)}an(t);break;case 19:if(t.flags&128)return dc(e,t,a);if(l=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(Dn(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return dc(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),yi(t,ut.current),n)break;return null;case 22:return t.lanes=0,Sm(e,t,a,t.pendingProps);case 24:Fa(t,Ke,e.memoizedState.cache)}return Ba(e,t,a)}function km(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)$e=!0;else{if(!fc(e,a)&&(t.flags&128)===0)return $e=!1,gy(e,t,a);$e=(e.flags&131072)!==0}else $e=!1,me&&(t.flags&1048576)!==0&&uf(t,si,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Hn(t.elementType),t.type=e,typeof e=="function")vs(e)?(n=qn(e,n),t.tag=1,t=Em(null,t,e,n,a)):(t.tag=0,t=ic(null,t,e,n,a));else{if(e!=null){var l=e.$$typeof;if(l===X){t.tag=11,t=bm(null,t,e,n,a);break e}else if(l===L){t.tag=14,t=wm(null,t,e,n,a);break e}else if(l===ze){t.tag=10,t.type=e,t=Dm(null,t,a);break e}}throw t=Se(e)||e,Error(u(306,t,""))}}return t;case 0:return ic(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=qn(n,t.pendingProps),Em(e,t,n,l,a);case 3:e:{if(Fi(t,t.stateNode.containerInfo),e===null)throw Error(u(387));n=t.pendingProps;var i=t.memoizedState;l=i.element,Ds(e,t),gi(t,n,null,a);var s=t.memoizedState;if(n=s.cache,Fa(t,Ke,n),n!==i.cache&&Rs(t,[Ke],a,!0),pi(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Tm(e,t,n,a);break e}else if(n!==l){l=It(Error(u(424)),t),ci(l),t=Tm(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Be=Kt(e.firstChild),tt=t,me=!0,Za=null,Xt=!0,a=Sf(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(zn(),n===l){t=Ba(e,t,a);break e}Je(e,t,n,a)}t=t.child}return t;case 26:return xl(e,t),e===null?(a=lp(t.type,null,t.pendingProps,null))?t.memoizedState=a:me||(t.stateNode=Bh(t.type,t.pendingProps,Ia.current,t)):t.memoizedState=lp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Uo(t),e===null&&me&&(n=t.stateNode=ep(t.type,t.pendingProps,Ia.current),tt=t,Xt=!0,l=Be,fn(t.type)?(su=l,Be=Kt(n.firstChild)):Be=l),Je(e,t,t.pendingProps.children,a),xl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&me&&((l=n=Be)&&(n=ux(n,t.type,t.pendingProps,Xt),n!==null?(t.stateNode=n,tt=t,Be=Kt(n.firstChild),Xt=!1,l=!0):l=!1),l||$a(t)),Uo(t),l=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,n=i.children,Pc(l,i)?n=null:s!==null&&Pc(l,s)&&(t.flags|=32),t.memoizedState!==null&&(l=qs(e,t,iy,null,null,a),Hl._currentValue=l),xl(e,t),Je(e,t,n,a),t.child;case 6:return e===null&&me&&((e=a=Be)&&(a=dx(a,t.pendingProps,Xt),a!==null?(t.stateNode=a,tt=t,Be=null,e=!0):e=!1),e||$a(t)),null;case 13:return Am(e,t,a);case 4:return Fi(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Ln(t,null,n,a):Je(e,t,n,a),t.child;case 11:return bm(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,xl(e,t),Je(e,t,n,a),t.child;case 8:return Je(e,t,t.pendingProps.children,a),t.child;case 12:return Je(e,t,t.pendingProps.children,a),t.child;case 10:return Dm(e,t,a);case 9:return l=t.type._context,n=t.pendingProps.children,kn(t),l=st(l),n=n(l),t.flags|=1,Je(e,t,n,a),t.child;case 14:return wm(e,t,t.type,t.pendingProps,a);case 15:return Nm(e,t,t.type,t.pendingProps,a);case 19:return dc(e,t,a);case 31:return hy(e,t,a);case 22:return Sm(e,t,a,t.pendingProps);case 24:return kn(t),n=st(Ke),e===null?(l=As(),l===null&&(l=_e,i=Es(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),t.memoizedState={parent:n,cache:l},Os(t),Fa(t,Ke,l)):((e.lanes&a)!==0&&(Ds(e,t),gi(t,null,null,a),pi()),l=e.memoizedState,i=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Fa(t,Ke,n)):(n=i.cache,Fa(t,Ke,n),n!==l.cache&&Rs(t,[Ke],a,!0))),Je(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:me&&br(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:xl(e,t),Je(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function La(e){e.flags|=4}function mc(e,t,a,n,l){var i;if((i=(e.mode&32)!==0)&&(i=a===null?sp(t,n):sp(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(hh())e.flags|=8192;else throw Bn=Er,zs}else e.flags&=-16777217}function Mm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!cp(t))if(hh())e.flags|=8192;else throw Bn=Er,zs}function Qr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?od():536870912,e.lanes|=t,Sl|=t)}function Ni(e,t){if(!me)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Le(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&1206910976,n|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function yy(e,t,a){var n=t.pendingProps;switch(Ns(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Le(t),null;case 1:return Le(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ma(Ke),$n(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(dl(t)?La(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,js())),Le(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(La(t),i!==null?(Le(t),Mm(t,i)):(Le(t),mc(t,l,null,n,a))):i?i!==e.memoizedState?(La(t),Le(t),Mm(t,i)):(Le(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&La(t),Le(t),mc(t,l,e,n,a)),null;case 27:if(Wi(t),a=Ia.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Le(t),t.subtreeFlags&=-33554433,null}e=ca.current,dl(t)?ff(t):(e=ep(l,n,a),t.stateNode=e,La(t))}return Le(t),t.subtreeFlags&=-33554433,null;case 5:if(Wi(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Le(t),t.subtreeFlags&=-33554433,null}if(i=ca.current,dl(t))ff(t);else{var s=ki(Ia.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?s.createElement(l,{is:n.is}):s.createElement(l)}}i[ot]=t,i[bt]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(ft(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&La(t)}}return Le(t),t.subtreeFlags&=-33554433,mc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(u(166));if(e=Ia.current,dl(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=tt,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[ot]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||kh(e.nodeValue,a)),e||$a(t,!0)}else e=ki(e).createTextNode(n),e[ot]=t,t.stateNode=e}return Le(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=dl(t),a!==null){if(e===null){if(!n)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[ot]=t}else zn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),e=!1}else a=js(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(kt(t),t):(kt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Le(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=dl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[ot]=t}else zn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),l=!1}else l=js(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(kt(t),t):(kt(t),null)}return kt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Qr(t,t.updateQueue),Le(t),null);case 4:return $n(),e===null&&Zc(t.stateNode.containerInfo),t.flags|=67108864,Le(t),null;case 10:return Ma(t.type),Le(t),null;case 19:if(Ls(t),n=t.memoizedState,n===null)return Le(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)Ni(n,!1);else{if(Ge!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Or(e),i!==null){for(t.flags|=128,Ni(n,!1),e=i.updateQueue,t.updateQueue=e,Qr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)of(a,e),a=a.sibling;return yi(t,ut.current&1|2),me&&Da(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Tt()>lo&&(t.flags|=128,l=!0,Ni(n,!1),t.lanes=4194304)}else{if(!l)if(e=Or(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Qr(t,e),Ni(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!i.alternate&&!me)return Le(t),null}else 2*Tt()-n.renderingStartTime>lo&&a!==536870912&&(t.flags|=128,l=!0,Ni(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Tt(),e.sibling=null,i=ut.current,i=l?i&1|2:i&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||me?yi(t,i):(a=i,He(ct,t),He(ut,a),pt===null&&(pt=t)),me&&Da(t,n.treeForkCount),e}return Le(t),null;case 22:case 23:return kt(t),Hs(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Le(t),t.subtreeFlags&6&&(t.flags|=8192)):Le(t),a=t.updateQueue,a!==null&&Qr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&rt(_n),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ma(Ke),Le(t),null;case 25:return null;case 30:return t.flags|=33554432,Le(t),null}throw Error(u(156,t.tag))}function xy(e,t){switch(Ns(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ma(Ke),$n(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Wi(t),null;case 31:if(t.memoizedState!==null){if(kt(t),t.alternate===null)throw Error(u(340));zn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));zn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ls(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return $n(),null;case 10:return Ma(t.type),null;case 22:case 23:return kt(t),Hs(),e!==null&&rt(_n),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ma(Ke),null;case 25:return null;default:return null}}function _m(e,t){switch(Ns(t),t.tag){case 3:Ma(Ke),$n();break;case 26:case 27:case 5:Wi(t);break;case 4:$n();break;case 31:t.memoizedState!==null&&kt(t);break;case 13:kt(t);break;case 19:Ls(t);break;case 10:Ma(t.type);break;case 22:case 23:kt(t),Hs(),e!==null&&rt(_n);break;case 24:Ma(Ke)}}function Si(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var i=a.create,s=a.inst;n=i(),s.destroy=n}a=a.next}while(a!==l)}}catch(f){De(t,t.return,f)}}function ln(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&e)===e){var s=n.inst,f=s.destroy;if(f!==void 0){s.destroy=void 0,l=t;var y=a,C=f;try{C()}catch(O){De(l,y,O)}}}n=n.next}while(n!==i)}}catch(O){De(t,t.return,O)}}function Hm(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Cf(t,a)}catch(n){De(e,e.return,n)}}}function Bm(e,t,a){a.props=qn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){De(e,t,n)}}function ma(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var l=e.stateNode,i=Aa(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Gh(i)),n=l.ref;break;case 7:if(e.stateNode===null){var s=new Lt(e);p(e.child,!1,sx,s,void 0,void 0),e.stateNode=s}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(f){De(e,t,f)}}function dt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){De(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){De(e,t,l)}else a.current=null}function Kr(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Fh(e.stateNode,t[a])}function Lm(e){for(var t=e.return;t!==null&&(pc(t)&&Fh(e.stateNode,t.stateNode),!hc(t));)t=t.return}function ji(e){for(var t=e.return;t!==null&&(pc(t)&&cx(e.stateNode,t.stateNode),!hc(t));)t=t.return}function hc(e){return e.tag===5||e.tag===3||e.tag===27}function pc(e){return e&&e.tag===7&&e.stateNode!==null}function gc(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){De(e,e.return,l)}}function yc(e,t,a){try{var n=e.stateNode;Gy(n,e.type,a,t),n[bt]=t}catch(l){De(e,e.return,l)}}function Um(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fn(e.type)||e.tag===4}function xc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Um(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vc(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ua)),Kr(e,n),je=!0;else if(l!==4&&(l===27&&(Kr(e,n),n=null,fn(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(vc(e,t,a,n),e=e.sibling;e!==null;)vc(e,t,a,n),e=e.sibling}function Zr(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?a.insertBefore(l,t):a.appendChild(l),Kr(e,n),je=!0;else if(l!==4&&(l===27&&(Kr(e,n),n=null,fn(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Zr(e,t,a,n),e=e.sibling;e!==null;)Zr(e,t,a,n),e=e.sibling}function qm(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);ft(t,n,a),t[ot]=e,t[bt]=a}catch(i){De(e,e.return,i)}}var $r=!1,Mt=null;function Vm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&($r=!0)}var ha=null;function Im(){var e=ha;return ha=null,e}var Nt=0;function vl(e,t,a,n,l){return Nt=0,Ym(e.child,t,a,n,l)}function Ym(e,t,a,n,l){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(n!==null){var f=au(s);n.push(f),f.view&&(i=!0)}else i||au(s).view&&(i=!0);$r=!0,Ih(s,Nt===0?t:t+"_"+Nt,a),Nt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Ym(e.child,t,a,n,l)&&(i=!0));e=e.sibling}return i}function pa(e,t){for(;e!==null;)e.tag===5?Yh(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||pa(e.child,t)),e=e.sibling}function Fr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Fr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=za(t.default,t.share),t!=="none"&&(vl(e,a,t,null,!1)||pa(e.child,!1))}e=e.sibling}}function bc(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,l=Aa(n,a),i=za(n.default,a.paired?n.share:n.enter);i!=="none"?vl(e,l,i,null,!1)?(Fr(e),a.paired||t||El(e,n.onEnter)):pa(e.child,!1):Fr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bc(e,t),e=e.sibling;else Fr(e)}function wc(e){if(Mt!==null&&Mt.size!==0){var t=Mt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var l=t.get(n);if(l!==void 0){var i=za(a.default,a.share);if(i!=="none"&&(vl(e,n,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,El(e,a.onShare)):pa(e.child,!1)),t.delete(n),t.size===0)break}}}wc(e)}e=e.sibling}}}function Nc(e){if(e.tag===30){var t=e.memoizedProps,a=Aa(t,e.stateNode),n=Mt!==null?Mt.get(a):void 0,l=za(t.default,n!==void 0?t.share:t.exit);l!=="none"&&(vl(e,a,l,null,!1)?n!==void 0?(l=e.stateNode,n.paired=l,l.paired=n,Mt.delete(a),El(e,t.onShare)):El(e,t.onExit):pa(e.child,!1)),Mt!==null&&wc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Nc(e),e=e.sibling;else Mt!==null&&wc(e)}function Gm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Aa(t,e.stateNode);t=za(t.default,t.update),e.flags&=-5,t!=="none"&&vl(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Gm(e);e=e.sibling}}function Sc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,pa(e.child,!1))}Sc(e)}e=e.sibling}}function Wr(e){if(e.tag===30)e.stateNode.paired=null,pa(e.child,!1),Sc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Wr(e),e=e.sibling;else Sc(e)}function Xm(e){for(e=e.child;e!==null;)e.tag===30?pa(e.child,!1):(e.subtreeFlags&33554432)!==0&&Xm(e),e=e.sibling}function jc(e,t,a,n,l,i,s){for(var f=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(i!==null&&Nt<i.length){var C=i[Nt],O=au(y);(C.view||O.view)&&(f=!0);var M;if(M=(e.flags&4)===0)if(O.clip)M=!0;else{M=C.rect;var N=O.rect;M=M.y!==N.y||M.x!==N.x||M.height!==N.height||M.width!==N.width}M&&(e.flags|=4),O.abs?O=!C.abs:(C=C.rect,O=O.rect,O=C.height!==O.height||C.width!==O.width),O&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Ih(y,Nt===0?a:a+"_"+Nt,l),f&&(e.flags&4)!==0||(ha===null&&(ha=[]),ha.push(y,Nt===0?n:n+"_"+Nt,t.memoizedProps)),Nt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:jc(e,t.child,a,n,l,i,s)&&(f=!0));t=t.sibling}return f}function Qm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,l=Aa(a,n),i=za(a.default,a.update),s;s=e.memoizedState,e.memoizedState=null,n=e;var f=e.child;Nt=0,l=jc(n,f,l,l,i,s,!1),(e.flags&4)!==0&&l&&El(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Qm(e);e=e.sibling}}var at=!1,Ae=!1,ga=!1,Cc=!1,Km=typeof WeakSet=="function"?WeakSet:Set,nt=null,ya=!1,Ci=!1,Jr=!1,Rc=!1;function vy(e,t,a){if(e=e.containerInfo,Wc=Bl,e=Fd(e),fs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var i=l.anchorOffset,s=l.focusNode;l=l.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var f=0,y=-1,C=-1,O=0,M=0,N=e,A=null;t:for(;;){for(var K;N!==n||i!==0&&N.nodeType!==3||(y=f+i),N!==s||l!==0&&N.nodeType!==3||(C=f+l),N.nodeType===3&&(f+=N.nodeValue.length),(K=N.firstChild)!==null;)A=N,N=K;for(;;){if(N===e)break t;if(A===n&&++O===i&&(y=f),A===s&&++M===l&&(C=f),(K=N.nextSibling)!==null)break;N=A,A=N.parentNode}N=K}n=y===-1||C===-1?null:{start:y,end:C}}else n=null}n=n||{start:0,end:0}}else n=null;for(Jc={focusedElem:e,selectionRange:n},Bl=!1,a=(a&335544064)===a,nt=t,t=a?9270:1024;nt!==null;){if(e=nt,a&&(n=e.deletions,n!==null))for(i=0;i<n.length;i++)a&&Nc(n[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&Vm(e),Pr(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Nc(n),Pr(a);continue}else if(n!==null&&n.memoizedState!==null){a&&Vm(e),Pr(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,nt=n):(a&&Gm(e),Pr(a))}}Mt=null}function Pr(e){for(;nt!==null;){var t=nt,a=e,n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){a=void 0,l=n.memoizedProps,n=n.memoizedState;var i=t.stateNode;try{var s=qn(t.type,l);a=i.getSnapshotBeforeUpdate(s,n),i.__reactInternalSnapshotBeforeUpdate=a}catch(f){De(t,t.return,f)}}break;case 3:if((l&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)iu(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":iu(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Aa(n.memoizedProps,n.stateNode),l=t.memoizedProps,l=za(l.default,l.update),l!=="none"&&vl(n,a,l,n.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(u(163))}if(n=t.sibling,n!==null){n.return=t.return,nt=n;break}nt=t.return}}function Zm(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:xa(e,a),n&4&&Si(5,a);break;case 1:if(xa(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){De(a,a.return,s)}else{var l=qn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){De(a,a.return,s)}}n&64&&Hm(a),n&512&&ma(a,a.return);break;case 3:if(xa(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Cf(e,t)}catch(s){De(a,a.return,s)}}break;case 27:t===null&&n&4&&qm(a);case 26:case 5:xa(e,a),t===null&&n&4&&gc(a),n&512&&ma(a,a.return);break;case 12:xa(e,a);break;case 31:xa(e,a),n&4&&Jm(e,a);break;case 13:xa(e,a),n&4&&Pm(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Oy.bind(null,a),fx(e,a))));break;case 22:if(n=a.memoizedState!==null||at,!n){var i=t!==null&&t.memoizedState!==null||Ae;t=at,l=Ae,at=n,(Ae=i)&&!l?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),ea(e,a,n)):xa(e,a),at=t,Ae=l}break;case 30:xa(e,a),n&512&&ma(a,a.return);break;case 7:n&512&&ma(a,a.return);default:xa(e,a)}}function Ec(e,t){for(e=e.child;e!==null;)$m(e,t),e=e.sibling}function $m(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(y){De(e,e.return,y)}Tc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,je=!0}catch(y){De(e,e.return,y)}break;case 18:try{var f=e.stateNode;t?Vh(f,!0):Vh(e.stateNode,!1)}catch(y){De(e,e.return,y)}break;case 22:case 23:e.memoizedState===null&&Ec(e,t);break;default:Ec(e,t)}}function Tc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:$m(a,n);break e;case 22:a.memoizedState===null&&Tc(a,n);break e;default:Tc(a,n)}}e=e.sibling}}function Fm(e){var t=e.alternate;t!==null&&(e.alternate=null,Fm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&lr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,St=!1;function Jt(e,t,a){for(a=a.child;a!==null;)Wm(e,t,a),a=a.sibling}function Wm(e,t,a){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(Zl,a)}catch{}switch(a.tag){case 26:Ae||dt(a,t),Jt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ae&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ae||dt(a,t),ji(a);var n=qe,l=St;fn(a.type)&&(qe=a.stateNode,St=!1),Jt(e,t,a),tp(a.stateNode,a.type,a.memoizedProps),qe=n,St=l;break;case 5:Ae||dt(a,t),ji(a);case 6:if(a.tag===6&&ji(a),n=qe,l=St,qe=null,Jt(e,t,a),qe=n,St=l,qe!==null)if(St)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(a.stateNode),je=!0}catch(i){De(a,t,i)}else try{qe.removeChild(a.stateNode),je=!0}catch(i){De(a,t,i)}break;case 18:qe!==null&&(St?(e=qe,qh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ll(e)):qh(qe,a.stateNode));break;case 4:n=qe,l=St,qe=a.stateNode.containerInfo,St=!0,Jt(e,t,a),qe=n,St=l;break;case 0:case 11:case 14:case 15:ln(2,a,t),Ae||ln(4,a,t),Jt(e,t,a);break;case 1:Ae||(dt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Bm(a,t,n)),Jt(e,t,a);break;case 21:Jt(e,t,a);break;case 22:Ae=(n=Ae)||a.memoizedState!==null,Jt(e,t,a),Ae=n;break;case 30:dt(a,t),Jt(e,t,a);break;case 7:Ae||dt(a,t),Jt(e,t,a);break;default:Jt(e,t,a)}}function Jm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ll(e)}catch(a){De(t,t.return,a)}}}function Pm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ll(e)}catch(a){De(t,t.return,a)}}function by(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Km),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Km),t;default:throw Error(u(435,e.tag))}}function eo(e,t){var a=by(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=Dy.bind(null,e,n);n.then(l,l)}})}function xt(e,t,a){var n=t.deletions;if(n!==null)for(var l=0;l<n.length;l++){var i=n[l],s=e,f=t,y=f;e:for(;y!==null;){switch(y.tag){case 27:if(fn(y.type)){qe=y.stateNode,St=!1;break e}break;case 5:qe=y.stateNode,St=!1;break e;case 3:case 4:qe=y.stateNode.containerInfo,St=!0;break e}y=y.return}if(qe===null)throw Error(u(160));Wm(s,f,i),qe=null,St=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)eh(t,e,a),t=t.sibling}var Pt=null;function eh(e,t,a){var n=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var i=0;i<n.length;i++){var s=n[i];s.ref.impl=s.nextImpl}xt(t,e,a),vt(e),l&4&&(ln(3,e,e.return),Si(3,e),ln(5,e,e.return));break;case 1:xt(t,e,a),vt(e),l&512&&(Ae||n===null||dt(n,n.return)),l&64&&at&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=Pt,xt(t,e,a),vt(e),l&512&&(Ae||n===null||dt(n,n.return)),l&4)if(l=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(at)e.stateNode=Bh(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":n=l.getElementsByTagName("title")[0],(!n||n[Wl]||n[ot]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(t),l.head.insertBefore(n,l.querySelector("head > title"))),ft(n,t,a),n[ot]=e,et(n),t=n;break e;case"link":if(i=op("link","href",l).get(t+(a.href||""))){for(s=0;s<i.length;s++)if(n=i[s],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(s,1);break t}}n=l.createElement(t),ft(n,t,a),l.head.appendChild(n);break;case"meta":if(i=op("meta","content",l).get(t+(a.content||""))){for(s=0;s<i.length;s++)if(n=i[s],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(s,1);break t}}n=l.createElement(t),ft(n,t,a),l.head.appendChild(n);break;default:throw Error(u(468,t))}n[ot]=e,et(n),t=n}e.stateNode=t}else at||fu(i,e.type,e.stateNode);else e.stateNode=rp(i,a,e.memoizedProps);else l!==a?(l===null?(t=n.stateNode,t===null||Ae||t.parentNode.removeChild(t)):l.count--,a===null?at||fu(i,e.type,e.stateNode):rp(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&yc(e,e.memoizedProps,n.memoizedProps);break;case 27:xt(t,e,a),vt(e),l&512&&(Ae||n===null||dt(n,n.return)),n!==null&&l&4&&yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(i=ga,ga=!1,xt(t,e,a),ga=i,vt(e),l&512&&(Ae||n===null||dt(n,n.return)),e.flags&32){t=e.stateNode;try{tl(t,""),je=!0}catch(O){De(e,e.return,O)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,yc(e,t,n!==null?n.memoizedProps:t)),l&1024&&(Cc=!0);break;case 6:if(xt(t,e,a),vt(e),l&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,je=!0}catch(O){De(e,e.return,O)}}break;case 3:if(je=!1,go=null,i=Pt,Pt=Mi(t.containerInfo),xt(t,e,a),Pt=i,vt(e),l&4&&n!==null&&n.memoizedState.isDehydrated)try{Ll(t.containerInfo)}catch(O){De(e,e.return,O)}Cc&&(Cc=!1,th(e)),je=!1;break;case 4:l=ga,ga=at,n=bd(),i=Pt,Pt=Mi(e.stateNode.containerInfo),xt(t,e,a),vt(e),Pt=i,je&&Ci&&(Jr=!0),je=n,ga=l;break;case 12:xt(t,e,a),vt(e);break;case 31:xt(t,e,a),vt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eo(e,t)));break;case 13:xt(t,e,a),vt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(no=Tt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eo(e,t)));break;case 22:i=e.memoizedState!==null,s=n!==null&&n.memoizedState!==null;var f=at,y=Ae,C=ga;at=f||i,ga=C||i,Ae=y||s,xt(t,e,a),Ae=y,ga=C,at=f,vt(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||n===null||s||at||Ae||(t=s||Ae,a=at,n=Ae,at=i||at,Ae=t,rn(e,2),at=a,Ae=n),!i&&ga||Ec(e,i)),l&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,eo(e,a))));break;case 19:xt(t,e,a),vt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eo(e,t)));break;case 30:l&512&&(Ae||n===null||dt(n,n.return)),l=bd(),i=Ci,s=(a&335544064)===a,f=e.memoizedProps,Ci=s&&za(f.default,f.update)!=="none",xt(t,e,a),vt(e),s&&n!==null&&je&&(e.flags|=4),Ci=i,je=l;break;case 21:break;case 7:l&512&&(Ae||n===null||dt(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:xt(t,e,a),vt(e)}}function vt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Um(n)){a=n;break}n=n.return}n=null;for(var l=e.return;l!==null;){if(pc(l)){var i=l.stateNode;n===null?n=[i]:n.push(i)}if(hc(l))break;l=l.return}var s=n;if(a==null)throw Error(u(160));switch(a.tag){case 27:var f=a.stateNode,y=xc(e);Zr(e,y,f,s);break;case 5:var C=a.stateNode;a.flags&32&&(tl(C,""),a.flags&=-33);var O=xc(e);Zr(e,O,C,s);break;case 3:case 4:var M=a.stateNode.containerInfo,N=xc(e);vc(e,N,M,s);break;default:throw Error(u(161))}}catch(A){De(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function th(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;th(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Bl=!0,t.reset(),Bl=!1),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ah(t,e),t=t.sibling;else Qm(t)}function ah(e,t){var a=e.alternate;if(a===null)bc(e,!1);else switch(e.tag){case 3:if(Rc=ya=!1,Im(),bl(t,e),!ya&&!Jr){if(e=ha,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var l=e[n+1];Yh(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rc=!0}ha=null;break;case 5:bl(t,e);break;case 4:n=ya,ya=!1,bl(t,e),ya&&(Jr=!0),ya=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?bc(e,!1):bl(t,e));break;case 30:n=ya,l=Im(),ya=!1,bl(t,e),ya&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;t=Aa(i,s),s=Aa(a.memoizedProps,s);var f=za(i.default,i.update);f==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,Nt=0,t=jc(e,a,t,s,f,i,!0),Nt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(El(e,e.memoizedProps.onUpdate),ha=l):l!==null&&(l.push.apply(l,ha),ha=l),ya=(e.flags&32)!==0?!0:n;break;default:bl(t,e)}}function xa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Zm(e,t.alternate,t),t=t.sibling}function rn(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:ln(4,a,a.return),rn(a,n);break;case 1:dt(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&Bm(a,a.return,l),rn(a,n);break;case 27:(n&2)!==0&&tp(a.stateNode,a.type,a.memoizedProps);case 5:dt(a,a.return),a.tag!==5&&a.tag!==27||ji(a),rn(a,n);break;case 6:ji(a);break;case 26:dt(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ae||l.parentNode.removeChild(l),rn(a,n);break;case 22:a.memoizedState===null&&rn(a,n);break;case 30:dt(a,a.return),rn(a,n);break;case 7:dt(a,a.return);default:rn(a,n)}e=e.sibling}}function ea(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,l=e,i=t,s=i.flags,f=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ea(l,i,a),Si(4,i);break;case 1:if(ea(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(O){De(n,n.return,O)}if(n=i,l=n.updateQueue,l!==null){var y=n.stateNode;try{var C=l.shared.hiddenCallbacks;if(C!==null)for(l.shared.hiddenCallbacks=null,l=0;l<C.length;l++)jf(C[l],y)}catch(O){De(n,n.return,O)}}f&&s&64&&Hm(i),ma(i,i.return);break;case 27:(a&2)!==0&&qm(i);case 5:i.tag!==5&&i.tag!==27||Lm(i),ea(l,i,a),f&&n===null&&s&4&&gc(i),ma(i,i.return);break;case 6:Lm(i);break;case 26:y=i.stateNode,i.memoizedState!==null||y===null||at||fu(Mi(y.ownerDocument),i.type,y),ea(l,i,a),f&&n===null&&s&4&&gc(i),ma(i,i.return);break;case 12:ea(l,i,a);break;case 31:ea(l,i,a),f&&s&4&&Jm(l,i);break;case 13:ea(l,i,a),f&&s&4&&Pm(l,i);break;case 22:i.memoizedState===null&&ea(l,i,a),ma(i,i.return);break;case 30:ea(l,i,a),ma(i,i.return);break;case 7:ma(i,i.return);default:ea(l,i,a)}t=t.sibling}}function Ac(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ui(a))}function zc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ui(e))}function Qt(e,t,a,n){var l=(a&335544064)===a;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)nh(e,t,a,n),t=t.sibling;else l&&Xm(t)}function nh(e,t,a,n){var l=(a&335544064)===a;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Wr(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Qt(e,t,a,n),i&2048&&Si(9,t);break;case 1:Qt(e,t,a,n);break;case 3:Qt(e,t,a,n),l&&Rc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&ui(i)));break;case 12:if(i&2048){Qt(e,t,a,n),i=t.stateNode;try{var s=t.memoizedProps,f=s.id,y=s.onPostCommit;typeof y=="function"&&y(f,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(C){De(t,t.return,C)}}else Qt(e,t,a,n);break;case 31:Qt(e,t,a,n);break;case 13:Qt(e,t,a,n);break;case 23:break;case 22:s=t.stateNode,f=t.alternate,t.memoizedState!==null?(l&&f!==null&&f.memoizedState===null&&Wr(f),s._visibility&2?Qt(e,t,a,n):Ri(e,t)):(l&&f!==null&&f.memoizedState!==null&&Wr(t),s._visibility&2?Qt(e,t,a,n):(s._visibility|=2,wl(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Ac(f,t);break;case 24:Qt(e,t,a,n),i&2048&&zc(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&(pa(i.child,!0),pa(t.child,!0))),Qt(e,t,a,n);break;default:Qt(e,t,a,n)}}function wl(e,t,a,n,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,f=a,y=n,C=s.flags;switch(s.tag){case 0:case 11:case 15:wl(i,s,f,y,l),Si(8,s);break;case 23:break;case 22:var O=s.stateNode;s.memoizedState!==null?O._visibility&2?wl(i,s,f,y,l):Ri(i,s):(O._visibility|=2,wl(i,s,f,y,l)),l&&C&2048&&Ac(s.alternate,s);break;case 24:wl(i,s,f,y,l),l&&C&2048&&zc(s.alternate,s);break;default:wl(i,s,f,y,l)}t=t.sibling}}function Ri(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Ri(a,n),l&2048&&Ac(n.alternate,n);break;case 24:Ri(a,n),l&2048&&zc(n.alternate,n);break;default:Ri(a,n)}t=t.sibling}}var Vn=8192;function In(e,t,a){if(e.subtreeFlags&Vn)for(e=e.child;e!==null;)lh(e,t,a),e=e.sibling}function lh(e,t,a){switch(e.tag){case 26:In(e,t,a),e.flags&Vn&&(e.memoizedState!==null?Rx(a,Pt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&dp(a,e)));break;case 5:In(e,t,a),e.flags&Vn&&(e=e.stateNode,(t&335544128)===t&&dp(a,e));break;case 3:case 4:var n=Pt;Pt=Mi(e.stateNode.containerInfo),In(e,t,a),Pt=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Vn,Vn=16777216,In(e,t,a),Vn=n):In(e,t,a));break;case 30:if((e.flags&Vn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var l=e.stateNode;l.paired=null,Mt===null&&(Mt=new Map),Mt.set(n,l)}In(e,t,a);break;default:In(e,t,a)}}function ih(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ei(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];nt=n,oh(n,e)}ih(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)rh(e),e=e.sibling}function rh(e){switch(e.tag){case 0:case 11:case 15:Ei(e),e.flags&2048&&ln(9,e,e.return);break;case 3:Ei(e);break;case 12:Ei(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,to(e)):Ei(e);break;default:Ei(e)}}function to(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];nt=n,oh(n,e)}ih(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ln(8,t,t.return),to(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,to(t));break;default:to(t)}e=e.sibling}}function oh(e,t){for(;nt!==null;){var a=nt;switch(a.tag){case 0:case 11:case 15:ln(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ui(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,nt=n;else e:for(a=e;nt!==null;){n=nt;var l=n.sibling,i=n.return;if(Fm(n),n===a){nt=null;break e}if(l!==null){l.return=i,nt=l;break e}nt=i}}}var wy={getCacheForType:function(e){var t=st(Ke),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return st(Ke).controller.signal}},Ny=typeof WeakMap=="function"?WeakMap:Map,Te=0,_e=null,he=null,ge=0,Oe=0,_t=null,on=!1,Nl=!1,Oc=!1,Ua=0,Ge=0,sn=0,Yn=0,ao=0,Ht=0,Sl=0,Ti=null,jt=null,Dc=!1,no=0,sh=0,lo=1/0,io=null,cn=null,Ve=0,ta=null,Gn=null,va=0,kc=0,Mc=null,ch=null,jl=null,Cl=null,Rl=null,Ai=0,ro=null;function Bt(){return(Te&2)!==0&&ge!==0?ge&-ge:P.T!==null?Gc():dd()}function uh(){if(Ht===0)if((ge&536870912)===0||me){var e=er;er<<=1,(er&3932160)===0&&(er=262144),Ht=e}else Ht=536870912;return e=ct.current,e!==null&&(e.flags|=32),Ht}function El(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=Gh(Aa(e.memoizedProps,a))),Cl===null&&(Cl=[]),Cl.push(t.bind(null,n))}}function Ct(e,t,a){(e===_e&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)&&(Tl(e,0),un(e,ge,Ht,!1)),Fl(e,a),((Te&2)===0||e!==_e)&&(e===_e&&((Te&2)===0&&(Yn|=a),Ge===4&&un(e,ge,Ht,!1)),ba(e))}function dh(e,t,a){if((Te&6)!==0)throw Error(u(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||$l(e,t),l=n?Cy(e,t):Hc(e,t,!0),i=n;do{if(l===0){Nl&&!n&&un(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Sy(a)){l=Hc(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var f=e;l=Ti;var y=f.current.memoizedState.isDehydrated;if(y&&(Tl(f,s).flags|=256),s=Hc(f,s,!1),s!==2&&s!==6){if(Oc&&!y){f.errorRecoveryDisabledLanes|=i,Yn|=i,l=4;break e}i=jt,jt=l,i!==null&&(jt===null?jt=i:jt.push.apply(jt,i))}l=s}if(i=!1,l!==2)continue}}if(l===1){Tl(e,0),un(e,t,0,!0);break}e:{switch(n=e,i=l,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:un(n,t,Ht,!on);break e;case 2:jt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(l=no+300-Tt(),10<l)){if(un(n,t,Ht,!on),ar(n,0,!0)!==0)break e;va=t,n.timeoutHandle=tu(fh.bind(null,n,a,jt,io,Dc,t,Ht,Yn,Sl,on,i,"Throttled",-0,0),l);break e}fh(n,a,jt,io,Dc,t,Ht,Yn,Sl,on,i,null,-0,0)}}break}while(!0);ba(e)}function fh(e,t,a,n,l,i,s,f,y,C,O,M,N,A){e.timeoutHandle=-1;var K=t.subtreeFlags,W=(i&335544064)===i;if(M=null,(W||K&8192||(K&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ua},Mt=null,lh(t,i,M),W&&(K=M,W=e.containerInfo,W=(W.nodeType===9?W:W.ownerDocument).__reactViewTransition,W!=null&&(K.count++,K.waitingForViewTransition=!0,K=Bi.bind(K),W.finished.then(K,K))),K=(i&62914560)===i?no-Tt():(i&4194048)===i?sh-Tt():0,K=Ex(M,K),K!==null)){va=i,e.cancelPendingCommit=K(bh.bind(null,e,t,i,a,n,l,s,f,y,C,O,M,null,N,A)),un(e,i,s,!C);return}bh(e,t,i,a,n,l,s,f,y,C,O,M)}function Sy(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Dt(i(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function un(e,t,a,n){t=rd(e,t),t&=~ao,t&=~Yn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var i=31-zt(l),s=1<<i;n[i]=-1,l&=~s}a!==0&&sd(e,a,t)}function oo(){return(Te&6)===0?(zi(0),!1):!0}function _c(){if(he!==null){if(Oe===0)var e=he.return;else e=he,ka=On=null,Ys(e),hl=null,mi=0,e=he;for(;e!==null;)_m(e.alternate,e),e=e.return;he=null}}function Tl(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Ky(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),va=0,_c(),_e=e,he=a=Oa(e.current,null),ge=t,Oe=0,_t=null,on=!1,Nl=$l(e,t),Oc=!1,Sl=Ht=ao=Yn=sn=Ge=0,jt=Ti=null,Dc=!1,Ua=rd(e,t),pr(),a}function mh(e,t){ue=null,P.H=qr,t===ml||t===Rr?(t=bf(),Oe=3):t===zs?(t=bf(),Oe=4):Oe=t===lc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_t=t,he===null&&(Ge=1,Vr(e,It(t,e.current)))}function hh(){var e=ct.current;return e===null?!0:(ge&4194048)===ge?pt===null:(ge&62914560)===ge||(ge&536870912)!==0?e===pt:!1}function ph(){var e=P.H;return P.H=qr,e===null?qr:e}function gh(){var e=P.A;return P.A=wy,e}function so(){Ge=4,on||(ge&4194048)!==ge&&ct.current!==null||(Nl=!0),(sn&134217727)===0&&(Yn&134217727)===0||_e===null||un(_e,ge,Ht,!1)}function Hc(e,t,a){var n=Te;Te|=2;var l=ph(),i=gh();(_e!==e||ge!==t)&&(io=null,Tl(e,t)),t=!1;var s=Ge;e:do try{if(Oe!==0&&he!==null){var f=he,y=_t;switch(Oe){case 8:_c(),s=6;break e;case 3:case 2:case 9:case 6:ct.current===null&&(t=!0);var C=Oe;if(Oe=0,_t=null,Al(e,f,y,C),a&&Nl){s=0;break e}break;default:C=Oe,Oe=0,_t=null,Al(e,f,y,C)}}jy(),s=Ge;break}catch(O){mh(e,O)}while(!0);return t&&e.shellSuspendCounter++,ka=On=null,Te=n,P.H=l,P.A=i,he===null&&(_e=null,ge=0,pr()),s}function jy(){for(;he!==null;)yh(he)}function Cy(e,t){var a=Te;Te|=2;var n=ph(),l=gh();_e!==e||ge!==t?(io=null,lo=Tt()+500,Tl(e,t)):Nl=$l(e,t);e:do try{if(Oe!==0&&he!==null){t=he;var i=_t;t:switch(Oe){case 1:Oe=0,_t=null,Al(e,t,i,1);break;case 2:case 9:if(xf(i)){Oe=0,_t=null,xh(t);break}t=function(){Oe!==2&&Oe!==9||_e!==e||(Oe=7),ba(e)},i.then(t,t);break e;case 3:Oe=7;break e;case 4:Oe=5;break e;case 7:xf(i)?(Oe=0,_t=null,xh(t)):(Oe=0,_t=null,Al(e,t,i,7));break;case 5:var s=null;switch(he.tag){case 26:s=he.memoizedState;case 5:case 27:var f=he;if(s?cp(s):f.stateNode.complete){Oe=0,_t=null;var y=f.sibling;if(y!==null)he=y;else{var C=f.return;C!==null?(he=C,co(C)):he=null}break t}}Oe=0,_t=null,Al(e,t,i,5);break;case 6:Oe=0,_t=null,Al(e,t,i,6);break;case 8:_c(),Ge=6;break e;default:throw Error(u(462))}}Ry();break}catch(O){mh(e,O)}while(!0);return ka=On=null,P.H=n,P.A=l,Te=a,he!==null?0:(_e=null,ge=0,pr(),Ge)}function Ry(){for(;he!==null&&!Yg();)yh(he)}function yh(e){var t=km(e.alternate,e,Ua);e.memoizedProps=e.pendingProps,t===null?co(e):he=t}function xh(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Rm(a,t,t.pendingProps,t.type,void 0,ge);break;case 11:t=Rm(a,t,t.pendingProps,t.type.render,t.ref,ge);break;case 5:Ys(t);var n=t;n===tt&&(me?(wr(n),n.tag===5&&n.stateNode!=null&&(Be=n.stateNode)):(wr(n),me=!0));default:_m(a,t),t=he=of(t,Ua),t=km(a,t,Ua)}e.memoizedProps=e.pendingProps,t===null?co(e):he=t}function Al(e,t,a,n){ka=On=null,Ys(t),hl=null,mi=0;var l=t.return;try{if(my(e,l,t,a,ge)){Ge=1,Vr(e,It(a,e.current)),he=null;return}}catch(i){if(l!==null)throw he=l,i;Ge=1,Vr(e,It(a,e.current)),he=null;return}t.flags&32768?(me||n===1?e=!0:Nl||(ge&536870912)!==0?e=!1:(on=e=!0,(n===2||n===9||n===3||n===6)&&(n=ct.current,n!==null&&n.tag===13&&(n.flags|=16384))),vh(t,e)):co(t)}function co(e){var t=e;do{if((t.flags&32768)!==0){vh(t,on);return}e=t.return;var a=yy(t.alternate,t,Ua);if(a!==null){he=a;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);Ge===0&&(Ge=5)}function vh(e,t){do{var a=xy(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Ge=6,he=null}function bh(e,t,a,n,l,i,s,f,y,C,O,M){e.cancelPendingCommit=null;do uo();while(Ve!==0);if((Te&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===_e&&(he=_e=null,ge=0),Gn=t,ta=e,va=a,Mc=l,ch=n,Ey(e,t,a,s,f,y,M)}}function Ey(e,t,a,n,l,i,s){var f=t.lanes|t.childLanes;if(kc=f,f|=ys,Pg(e,a,f,n,l,i),Cl=null,(a&335544064)===a?(Rl=ty(e),n=10262):(Rl=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,ky(Ji,function(){return qc(),null})):(e.callbackNode=null,e.callbackPriority=0),$r=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=P.T,P.T=null,l=se.p,se.p=2,i=Te,Te|=4;try{vy(e,t,a)}finally{Te=i,se.p=l,P.T=n}}Ve=1,$r?jl=Py(s,e.containerInfo,Rl,Bc,Lc,Ay,Uc,qc,Ty):(Bc(),Lc(),Uc())}function Ty(e){if(Ve!==0){var t=ta.onRecoverableError;t(e,{componentStack:null})}}function Ay(){Ve===3&&(Ve=0,ah(Gn,ta),Ve=4)}function Bc(){if(Ve===1){Ve=0;var e=ta,t=Gn,a=va,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=P.T,P.T=null;var l=se.p;se.p=2;var i=Te;Te|=4;try{Ci=Jr=!1,eh(t,e,a),a=Jc;var s=Fd(e.containerInfo),f=a.focusedElem,y=a.selectionRange;if(s!==f&&f&&f.ownerDocument&&$d(f.ownerDocument.documentElement,f)){if(y!==null&&fs(f)){var C=y.start,O=y.end;if(O===void 0&&(O=C),"selectionStart"in f)f.selectionStart=C,f.selectionEnd=Math.min(O,f.value.length);else{var M=f.ownerDocument||document,N=M&&M.defaultView||window;if(N.getSelection){var A=N.getSelection(),K=f.textContent.length,W=Math.min(y.start,K),de=y.end===void 0?W:Math.min(y.end,K);!A.extend&&W>de&&(s=de,de=W,W=s);var j=Zd(f,W),b=Zd(f,de);if(j&&b&&(A.rangeCount!==1||A.anchorNode!==j.node||A.anchorOffset!==j.offset||A.focusNode!==b.node||A.focusOffset!==b.offset)){var T=M.createRange();T.setStart(j.node,j.offset),A.removeAllRanges(),W>de?(A.addRange(T),A.extend(b.node,b.offset)):(T.setEnd(b.node,b.offset),A.addRange(T))}}}}for(M=[],A=f;A=A.parentNode;)A.nodeType===1&&M.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<M.length;f++){var k=M[f];k.element.scrollLeft=k.left,k.element.scrollTop=k.top}}Bl=!!Wc,Jc=Wc=null}finally{Te=i,se.p=l,P.T=n}}e.current=t,Ve=2}}function Lc(){if(Ve===2){Ve=0;var e=ta,t=Gn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var n=se.p;se.p=2;var l=Te;Te|=4;try{Zm(e,t.alternate,t)}finally{Te=l,se.p=n,P.T=a}}Ve=3}}function Uc(){if(Ve===4||Ve===3){Ve=0;var e=jl;jl=null,Gg();var t=ta,a=Gn,n=va,l=ch,i=(n&335544064)===n?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Ve=5:(Ve=0,Gn=ta=null,wh(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(cn=null),Zo(n),a=a.stateNode,At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(Zl,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=P.T,i=se.p,se.p=2,P.T=null;try{for(var s=t.onRecoverableError,f=0;f<l.length;f++){var y=l[f];s(y.value,{componentStack:y.stack})}}finally{P.T=a,se.p=i}}if(l=Cl,s=Rl,Rl=null,l!==null&&(Cl=null,s===null&&(s=[]),e!==null))for(y=0;y<l.length;y++)a=(0,l[y])(s),a!==void 0&&e.finished.finally(a);(va&3)!==0&&uo(),ba(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===ro?Ai++:(Ai=0,ro=t):(Ai=0,ro=null),zi(0)}}function wh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ui(t)))}function uo(){return jl!==null&&(jl.skipTransition(),jl=null),Bc(),Lc(),Uc(),qc()}function qc(){if(Ve!==5)return!1;var e=ta,t=kc;kc=0;var a=Zo(va),n=P.T,l=se.p;try{se.p=32>a?32:a,P.T=null,a=Mc,Mc=null;var i=ta,s=va;if(Ve=0,Gn=ta=null,va=0,(Te&6)!==0)throw Error(u(331));var f=Te;if(Te|=4,rh(i.current),nh(i,i.current,s,a),Te=f,zi(0,!1),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(Zl,i)}catch{}return!0}finally{se.p=l,P.T=n,wh(e,t)}}function Nh(e,t,a){t=It(a,t),t=nc(e.stateNode,t,2),e=en(e,t,2),e!==null&&(Fl(e,2),ba(e))}function De(e,t,a){if(e.tag===3)Nh(e,e,a);else for(;t!==null;){if(t.tag===3){Nh(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(cn===null||!cn.has(n))){e=It(a,e),a=xm(2),n=en(t,a,2),n!==null&&(vm(a,n,t,e),Fl(n,2),ba(n));break}}t=t.return}}function Vc(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Ny;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(Oc=!0,l.add(a),e=zy.bind(null,e,t,a),t.then(e,e))}function zy(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,_e===e&&(ge&a)===a&&((Ge===4||Ge===3&&(ge&62914560)===ge&&300>Tt()-no)&&(Te&2)===0?Tl(e,0):ao|=a,Sl===ge&&(Sl=0)),ba(e)}function Sh(e,t){t===0&&(t=od()),e=Tn(e,t),e!==null&&(Fl(e,t),ba(e))}function Oy(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Sh(e,a)}function Dy(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(u(314))}n!==null&&n.delete(t),Sh(e,a)}function ky(e,t){return Go(e,t)}var zl=null,Ol=null,Ic=!1,fo=!1,Yc=!1,dn=0;function ba(e){e!==Ol&&e.next===null&&(Ol===null?zl=Ol=e:Ol=Ol.next=e),fo=!0,Ic||(Ic=!0,_y())}function zi(e,t){if(!Yc&&fo){Yc=!0;do for(var a=!1,n=zl;n!==null;){if(e!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var s=n.suspendedLanes,f=n.pingedLanes;i=(1<<31-zt(42|e)+1)-1,i&=l&~(s&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Eh(n,i))}else i=ge,i=ar(n,n===_e?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||$l(n,i)||(a=!0,Eh(n,i));n=n.next}while(a);Yc=!1}}function My(){jh()}function jh(){fo=Ic=!1;var e=0;dn!==0&&Qy()&&(e=dn);for(var t=Tt(),a=null,n=zl;n!==null;){var l=n.next,i=Ch(n,t);i===0?(n.next=null,a===null?zl=l:a.next=l,l===null&&(Ol=a)):(a=n,(e!==0||(i&3)!==0)&&(fo=!0)),n=l}Ve!==0&&Ve!==5||zi(e),dn!==0&&(dn=0)}function Ch(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-zt(i),f=1<<s,y=l[s];y===-1?((f&a)===0||(f&n)!==0)&&(l[s]=Jg(f,t)):y<=t&&(e.expiredLanes|=f),i&=~f}if(t=_e,a=ge,a=ar(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Xo(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$l(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Xo(n),Zo(a)){case 2:case 8:a=ld;break;case 32:a=Ji;break;case 268435456:a=id;break;default:a=Ji}return n=Rh.bind(null,e),a=Go(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Xo(n),e.callbackPriority=2,e.callbackNode=null,2}function Rh(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(uo()&&e.callbackNode!==a)return null;var n=ge;return n=ar(e,e===_e?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(dh(e,n,t),Ch(e,Tt()),e.callbackNode!=null&&e.callbackNode===a?Rh.bind(null,e):null)}function Eh(e,t){if(uo())return null;dh(e,t,!0)}function _y(){Zy(function(){(Te&6)!==0?Go(nd,My):jh()})}function Gc(){if(dn===0){var e=Mn;e===0&&(e=Pi,Pi<<=1,(Pi&261888)===0&&(Pi=256)),dn=e}return dn}function Th(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:or(e)}function Hy(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var i=Th((l[bt]||null).action),s=n.submitter;s&&(t=(t=s[bt]||null)?Th(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var f=new dr("action","action",null,n,l);e.push({event:f,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(dn!==0){var y=new FormData(l,s);Js(a,{pending:!0,data:y,method:l.method,action:i},null,y)}}else typeof i=="function"&&(f.preventDefault(),y=new FormData(l,s),Js(a,{pending:!0,data:y,method:l.method,action:i},i,y))},currentTarget:l}]})}}for(var Xc=0;Xc<gs.length;Xc++){var Qc=gs[Xc],By=Qc.toLowerCase(),Ly=Qc[0].toUpperCase()+Qc.slice(1);Wt(By,"on"+Ly)}Wt(Pd,"onAnimationEnd"),Wt(ef,"onAnimationIteration"),Wt(tf,"onAnimationStart"),Wt("dblclick","onDoubleClick"),Wt("focusin","onFocus"),Wt("focusout","onBlur"),Wt(K0,"onTransitionRun"),Wt(Z0,"onTransitionStart"),Wt($0,"onTransitionCancel"),Wt(af,"onTransitionEnd"),Pn("onMouseEnter",["mouseout","mouseover"]),Pn("onMouseLeave",["mouseout","mouseover"]),Pn("onPointerEnter",["pointerout","pointerover"]),Pn("onPointerLeave",["pointerout","pointerover"]),Cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Uy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oi));function Ah(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var f=n[s],y=f.instance,C=f.currentTarget;if(f=f.listener,y!==i&&l.isPropagationStopped())break e;i=f,l.currentTarget=C;try{i(l)}catch(O){hr(O)}l.currentTarget=null,i=y}else for(s=0;s<n.length;s++){if(f=n[s],y=f.instance,C=f.currentTarget,f=f.listener,y!==i&&l.isPropagationStopped())break e;i=f,l.currentTarget=C;try{i(l)}catch(O){hr(O)}l.currentTarget=null,i=y}}}}function pe(e,t){var a=t[md];a===void 0&&(a=t[md]=new Set);var n=e+"__bubble";a.has(n)||(zh(t,e,2,!1),a.add(n))}function Kc(e,t,a){var n=0;t&&(n|=4),zh(a,e,n,t)}var mo="_reactListening"+Math.random().toString(36).slice(2);function Zc(e){if(!e[mo]){e[mo]=!0,gd.forEach(function(a){a!=="selectionchange"&&(Uy.has(a)||Kc(a,!1,e),Kc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[mo]||(t[mo]=!0,Kc("selectionchange",!1,t))}}function zh(e,t,a,n){switch(vp(t)){case 2:var l=Ox;break;case 8:l=Dx;break;default:l=hu}a=l.bind(null,t,a,e),l=void 0,!as||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function $c(e,t,a,n,l){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var f=n.stateNode.containerInfo;if(f===l)break;if(s===4)for(s=n.return;s!==null;){var y=s.tag;if((y===3||y===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;f!==null;){if(s=jn(f),s===null)return;if(y=s.tag,y===5||y===6||y===26||y===27){n=i=s;continue e}f=f.parentNode}}n=n.return}Ad(function(){var C=i,O=es(a),M=[];e:{var N=nf.get(e);if(N!==void 0){var A=dr,K=e;switch(e){case"keypress":if(cr(a)===0)break e;case"keydown":case"keyup":A=S0;break;case"focusin":K="focus",A=rs;break;case"focusout":K="blur",A=rs;break;case"beforeblur":case"afterblur":A=rs;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=Dd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=d0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=T0;break;case Pd:case ef:case tf:A=h0;break;case af:A=z0;break;case"scroll":case"scrollend":A=c0;break;case"wheel":A=D0;break;case"copy":case"cut":case"paste":A=g0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=Md;break;case"submit":A=R0;break;case"toggle":case"beforetoggle":A=M0}var W=(t&4)!==0,de=!W&&(e==="scroll"||e==="scrollend"),j=W?N!==null?N+"Capture":null:N;W=[];for(var b=C,T;b!==null;){var k=b;if(T=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||T===null||j===null||(k=Pl(b,j),k!=null&&W.push(Di(b,k,T))),de)break;b=b.return}0<W.length&&(N=new A(N,K,null,a,O),M.push({event:N,listeners:W}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",A&&a!==Po&&(K=a.relatedTarget||a.fromElement)&&(jn(K)||K[Fn]))break e;(N||A)&&(K=O.window===O?O:(A=O.ownerDocument)?A.defaultView||A.parentWindow:window,N?(A=a.relatedTarget||a.toElement,N=C,A=A?jn(A):null,A!==null&&(de=m(A),W=A.tag,A!==de||W!==5&&W!==27&&W!==6)&&(A=null)):(N=null,A=C),N!==A&&(W=Dd,k="onMouseLeave",j="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(W=Md,k="onPointerLeave",j="onPointerEnter",b="pointer"),de=N==null?K:Jl(N),T=A==null?K:Jl(A),K=new W(k,b+"leave",N,a,O),K.target=de,K.relatedTarget=T,k=null,jn(O)===C&&(W=new W(j,b+"enter",A,a,O),W.target=T,W.relatedTarget=de,k=W),de=k,W=N&&A?xe(N,A,qy):null,N!==null&&Oh(M,K,N,W,!1),A!==null&&de!==null&&Oh(M,de,A,W,!0)))}e:{if(N=C?Jl(C):window,A=N.nodeName&&N.nodeName.toLowerCase(),A==="select"||A==="input"&&N.type==="file")var $=Id;else if(qd(N))if(Yd)$=G0;else{$=I0;var ye=V0}else A=N.nodeName,!A||A.toLowerCase()!=="input"||N.type!=="checkbox"&&N.type!=="radio"?C&&Jo(C.elementType)&&($=Id):$=Y0;if($&&($=$(e,C))){Vd(M,$,a,O);break e}ye&&ye(e,N,C)}switch(ye=C?Jl(C):window,e){case"focusin":(qd(ye)||ye.contentEditable==="true")&&(il=ye,ms=C,oi=null);break;case"focusout":oi=ms=il=null;break;case"mousedown":hs=!0;break;case"contextmenu":case"mouseup":case"dragend":hs=!1,Wd(M,a,O);break;case"selectionchange":if(Q0)break;case"keydown":case"keyup":Wd(M,a,O)}var te;if(ss)e:{switch(e){case"compositionstart":var oe="onCompositionStart";break e;case"compositionend":oe="onCompositionEnd";break e;case"compositionupdate":oe="onCompositionUpdate";break e}oe=void 0}else ll?Ld(e,a)&&(oe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(_d&&a.locale!=="ko"&&(ll||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&ll&&(te=zd()):(Xa=O,ns="value"in Xa?Xa.value:Xa.textContent,ll=!0)),ye=ho(C,oe),0<ye.length&&(oe=new kd(oe,e,null,a,O),M.push({event:oe,listeners:ye}),te?oe.data=te:(te=Ud(a),te!==null&&(oe.data=te)))),(te=H0?B0(e,a):L0(e,a))&&(oe=ho(C,"onBeforeInput"),0<oe.length&&(ye=new kd("onBeforeInput","beforeinput",null,a,O),M.push({event:ye,listeners:oe}),ye.data=te)),Hy(M,e,C,a,O)}Ah(M,t)})}function Di(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ho(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Pl(e,a),l!=null&&n.unshift(Di(e,l,i)),l=Pl(e,t),l!=null&&n.push(Di(e,l,i))),e.tag===3)return n;e=e.return}return[]}function qy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Oh(e,t,a,n,l){for(var i=t._reactName,s=[];a!==null&&a!==n;){var f=a,y=f.alternate,C=f.stateNode;if(f=f.tag,y!==null&&y===n)break;f!==5&&f!==26&&f!==27||C===null||(y=C,l?(C=Pl(a,i),C!=null&&s.unshift(Di(a,C,y))):l||(C=Pl(a,i),C!=null&&s.push(Di(a,C,y)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Vy=/\r\n?/g,Iy=/\u0000|\uFFFD/g;function Dh(e){return(typeof e=="string"?e:""+e).replace(Vy,`
`).replace(Iy,"")}function kh(e,t){return t=Dh(t),Dh(e)===t}function ke(e,t,a,n,l,i){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||tl(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&tl(e,""+n);else return;break;case"className":rr(e,"class",n);break;case"tabIndex":rr(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":rr(e,a,n);break;case"style":Ed(e,n,i);return;case"data":if(t!=="object"){rr(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=or(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&ke(e,t,"name",l.name,l,null),ke(e,t,"formEncType",l.formEncType,l,null),ke(e,t,"formMethod",l.formMethod,l,null),ke(e,t,"formTarget",l.formTarget,l,null)):(ke(e,t,"encType",l.encType,l,null),ke(e,t,"method",l.method,l,null),ke(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=or(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=ua);return;case"onScroll":n!=null&&pe("scroll",e);return;case"onScrollEnd":n!=null&&pe("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=or(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":pe("beforetoggle",e),pe("toggle",e),ir(e,"popover",n);break;case"xlinkActuate":Ea(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ea(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ea(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ea(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ea(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ea(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ea(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ea(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ea(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":ir(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=o0.get(a)||a,ir(e,a,n);else return}je=!0}function Fc(e,t,a,n,l,i){switch(a){case"style":Ed(e,n,i);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")tl(e,n);else if(typeof n=="number"||typeof n=="bigint")tl(e,""+n);else return;break;case"onScroll":n!=null&&pe("scroll",e);return;case"onScrollEnd":n!=null&&pe("scrollend",e);return;case"onClick":n!=null&&(e.onclick=ua);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!yd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),i=a.slice(2,l?a.length-7:void 0),t=e[bt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,n,l);break e}je=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):ir(e,a,n)}return}je=!0}function ft(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",e),pe("load",e);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ke(e,t,i,s,a,null)}}l&&ke(e,t,"srcSet",a.srcSet,a,null),n&&ke(e,t,"src",a.src,a,null);return;case"input":pe("invalid",e);var f=i=s=l=null,y=null,C=null;for(n in a)if(a.hasOwnProperty(n)){var O=a[n];if(O!=null)switch(n){case"name":l=O;break;case"type":s=O;break;case"checked":y=O;break;case"defaultChecked":C=O;break;case"value":i=O;break;case"defaultValue":f=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(u(137,t));break;default:ke(e,t,n,O,a,null)}}Sd(e,i,f,y,C,s,l,!1);return;case"select":pe("invalid",e),n=s=i=null;for(l in a)if(a.hasOwnProperty(l)&&(f=a[l],f!=null))switch(l){case"value":i=f;break;case"defaultValue":s=f;break;case"multiple":n=f;default:ke(e,t,l,f,a,null)}t=i,a=s,e.multiple=!!n,t!=null?el(e,!!n,t,!1):a!=null&&el(e,!!n,a,!0);return;case"textarea":pe("invalid",e),i=l=n=null;for(s in a)if(a.hasOwnProperty(s)&&(f=a[s],f!=null))switch(s){case"value":n=f;break;case"defaultValue":l=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:ke(e,t,s,f,a,null)}Cd(e,n,l,i);return;case"option":for(y in a)if(a.hasOwnProperty(y)&&(n=a[y],n!=null))switch(y){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ke(e,t,y,n,a,null)}return;case"dialog":pe("beforetoggle",e),pe("toggle",e),pe("cancel",e),pe("close",e);break;case"iframe":case"object":pe("load",e);break;case"video":case"audio":for(n=0;n<Oi.length;n++)pe(Oi[n],e);break;case"image":pe("error",e),pe("load",e);break;case"details":pe("toggle",e);break;case"embed":case"source":case"link":pe("error",e),pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(C in a)if(a.hasOwnProperty(C)&&(n=a[C],n!=null))switch(C){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ke(e,t,C,n,a,null)}return;default:if(Jo(t)){for(O in a)a.hasOwnProperty(O)&&(n=a[O],n!==void 0&&Fc(e,t,O,n,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!=null&&ke(e,t,f,n,a,null))}var Yy={};function Gy(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,s=null,f=null,y=null,C=null,O=null;for(A in a){var M=a[A];if(a.hasOwnProperty(A)&&M!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":y=M;default:n.hasOwnProperty(A)||ke(e,t,A,null,n,M)}}for(var N in n){var A=n[N];if(M=a[N],n.hasOwnProperty(N)&&(A!=null||M!=null))switch(N){case"type":A!==M&&(je=!0),i=A;break;case"name":A!==M&&(je=!0),l=A;break;case"checked":A!==M&&(je=!0),C=A;break;case"defaultChecked":A!==M&&(je=!0),O=A;break;case"value":A!==M&&(je=!0),s=A;break;case"defaultValue":A!==M&&(je=!0),f=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(u(137,t));break;default:A!==M&&ke(e,t,N,A,n,M)}}Fo(e,s,f,y,C,O,i,l);return;case"select":A=s=f=N=null;for(i in a)if(y=a[i],a.hasOwnProperty(i)&&y!=null)switch(i){case"value":break;case"multiple":A=y;default:n.hasOwnProperty(i)||ke(e,t,i,null,n,y)}for(l in n)if(i=n[l],y=a[l],n.hasOwnProperty(l)&&(i!=null||y!=null))switch(l){case"value":i!==y&&(je=!0),N=i;break;case"defaultValue":i!==y&&(je=!0),f=i;break;case"multiple":i!==y&&(je=!0),s=i;default:i!==y&&ke(e,t,l,i,n,y)}t=f,a=s,n=A,N!=null?el(e,!!a,N,!1):!!n!=!!a&&(t!=null?el(e,!!a,t,!0):el(e,!!a,a?[]:"",!1));return;case"textarea":A=N=null;for(f in a)if(l=a[f],a.hasOwnProperty(f)&&l!=null&&!n.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:ke(e,t,f,null,n,l)}for(s in n)if(l=n[s],i=a[s],n.hasOwnProperty(s)&&(l!=null||i!=null))switch(s){case"value":l!==i&&(je=!0),N=l;break;case"defaultValue":l!==i&&(je=!0),A=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(u(91));break;default:l!==i&&ke(e,t,s,l,n,i)}jd(e,N,A);return;case"option":for(var K in a)if(N=a[K],a.hasOwnProperty(K)&&N!=null&&!n.hasOwnProperty(K))switch(K){case"selected":e.selected=!1;break;default:ke(e,t,K,null,n,N)}for(y in n)if(N=n[y],A=a[y],n.hasOwnProperty(y)&&N!==A&&(N!=null||A!=null))switch(y){case"selected":N!==A&&(je=!0),e.selected=N&&typeof N!="function"&&typeof N!="symbol";break;default:ke(e,t,y,N,n,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var W in a)N=a[W],a.hasOwnProperty(W)&&N!=null&&!n.hasOwnProperty(W)&&ke(e,t,W,null,n,N);for(C in n)if(N=n[C],A=a[C],n.hasOwnProperty(C)&&N!==A&&(N!=null||A!=null))switch(C){case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(u(137,t));break;default:ke(e,t,C,N,n,A)}return;default:if(Jo(t)){for(var de in a)N=a[de],a.hasOwnProperty(de)&&N!==void 0&&!n.hasOwnProperty(de)&&Fc(e,t,de,void 0,n,N);for(O in n)N=n[O],A=a[O],!n.hasOwnProperty(O)||N===A||N===void 0&&A===void 0||Fc(e,t,O,N,n,A);return}}for(var j in a)N=a[j],a.hasOwnProperty(j)&&N!=null&&!n.hasOwnProperty(j)&&ke(e,t,j,null,n,N);for(M in n)N=n[M],A=a[M],!n.hasOwnProperty(M)||N===A||N==null&&A==null||ke(e,t,M,N,n,A)}function Mh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Xy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],i=l.transferSize,s=l.initiatorType,f=l.duration;if(i&&f&&Mh(s)){for(s=0,f=l.responseEnd,n+=1;n<a.length;n++){var y=a[n],C=y.startTime;if(C>f)break;var O=y.transferSize,M=y.initiatorType;O&&Mh(M)&&(y=y.responseEnd,s+=O*(y<f?1:(f-C)/(y-C)))}if(--n,t+=8*(i+s)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wc=null,Jc=null;function ki(e){return e.nodeType===9?e:e.ownerDocument}function _h(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bh(e,t,a,n){return a=ki(a).createElement(e),a[ot]=n,a[bt]=t,ft(a,e,t),et(a),a}function Pc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var eu=null;function Qy(){var e=window.event;return e&&e.type==="popstate"?e===eu?!1:(eu=e,!0):(eu=null,!1)}var tu=typeof setTimeout=="function"?setTimeout:void 0,Ky=typeof clearTimeout=="function"?clearTimeout:void 0,Lh=typeof Promise=="function"?Promise:void 0,Uh=typeof requestAnimationFrame=="function"?requestAnimationFrame:tu,Zy=typeof queueMicrotask=="function"?queueMicrotask:typeof Lh<"u"?function(e){return Lh.resolve(null).then(e).catch($y)}:tu;function $y(e){setTimeout(function(){throw e})}function fn(e){return e==="head"}function qh(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),Ll(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")cu(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,cu(a);for(var i=a.firstChild;i;){var s=i.nextSibling,f=i.nodeName;i[Wl]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&cu(e.ownerDocument.body);a=l}while(a);Ll(t)}function Vh(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Ih(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var l=n=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Yh(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Fy(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function au(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Fy(t,a,e)}function Wy(e){return e.documentElement.clientHeight}function Jy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Py(e,t,a,n,l,i,s,f,y){var C=t.nodeType===9?t:t.ownerDocument;try{var O=C.startViewTransition({update:function(){var N=C.defaultView,A=N.navigation&&N.navigation.transition,K=C.fonts.status;n();var W=[];if(K==="loaded"&&(Wy(C),C.fonts.status==="loading"&&W.push(C.fonts.ready)),K=W.length,e!==null)for(var de=e.suspenseyImages,j=0,b=0;b<de.length;b++){var T=de[b];if(!T.complete){var k=T.getBoundingClientRect();if(0<k.bottom&&0<k.right&&k.top<N.innerHeight&&k.left<N.innerWidth){if(j+=up(T),j>yo){W.length=K;break}T=new Promise(Jy.bind(T)),W.push(T)}}}if(0<W.length)return N=Promise.race([Promise.all(W),new Promise(function($){return setTimeout($,500)})]).then(l,l),(A?Promise.allSettled([A.finished,N]):N).then(i,i);if(l(),A)return A.finished.then(i,i);i()},types:a});C.__reactViewTransition=O;var M=[];return O.ready.then(function(){for(var N=C.documentElement.getAnimations({subtree:!0}),A=0;A<N.length;A++){var K=N[A],W=K.effect,de=W.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){M.push(K),K=W.getKeyframes();for(var j=de=void 0,b=!0,T=0;T<K.length;T++){var k=K[T],$=k.width;if(de===void 0)de=$;else if(de!==$){b=!1;break}if($=k.height,j===void 0)j=$;else if(j!==$){b=!1;break}delete k.width,delete k.height,k.transform==="none"&&delete k.transform}b&&de!==void 0&&j!==void 0&&(W.setKeyframes(K),b=getComputedStyle(W.target,W.pseudoElement),b.width!==de||b.height!==j)&&(b=K[0],b.width=de,b.height=j,b=K[K.length-1],b.width=de,b.height=j,W.setKeyframes(K))}}s()},function(N){C.__reactViewTransition===O&&(C.__reactViewTransition=null);try{if(typeof N=="object"&&N!==null)switch(N.name){case"InvalidStateError":(N.message==="View transition was skipped because document visibility state is hidden."||N.message==="Skipping view transition because document visibility state has become hidden."||N.message==="Skipping view transition because viewport size changed."||N.message==="Transition was aborted because of invalid state")&&(N=null)}N!==null&&y(N)}finally{n(),l(),s()}}),O.finished.finally(function(){for(var N=0;N<M.length;N++)M[N].cancel();C.__reactViewTransition===O&&(C.__reactViewTransition=null),f()}),O}catch{return n(),l(),s(),null}}function Xn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Xn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:U({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Xn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],l=0;l<a.length;l++){var i=a[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&n.push(a[l])}return n},Xn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Gh(e){return{name:e,group:new Xn("group",e),imagePair:new Xn("image-pair",e),old:new Xn("old",e),new:new Xn("new",e)}}function Lt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Lt.prototype.addEventListener=function(e,t,a){var n=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Qh(i,e,t,a)===-1){var s=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(y){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,y):t.handleEvent(y)}),n!==null&&(l=s.removeEventListener.bind(s,e,t,a),n.addEventListener("abort",l,{once:!0}),l=n.removeEventListener.bind(n,"abort",l)),n=Dl(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:l}),p(this._fragmentFiber.child,!1,ex,e,f,n)}this._eventListeners=i}};function ex(e,t,a,n){return H(e).addEventListener(t,a,n),!1}Lt.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=Qh(n,e,t,a),t!==-1)){var l=n[t];a=l.attachedListener;var i=l.cleanup;l=Dl(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,tx,e,a,l),n.splice(t,1),i!==null&&i()}};function tx(e,t,a,n){return H(e).removeEventListener(t,a,n),!1}function Dl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Xh(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Qh(e,t,a,n){if(e.length===0)return-1;n=Xh(n);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===a&&Xh(i.optionsOrUseCapture)===n)return l}return-1}Lt.prototype.dispatchEvent=function(e){var t=E(this._fragmentFiber);if(t===null)return!0;t=H(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var i=a[l];n.addEventListener(i.type,i.attachedListener,Dl(i.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(l=0;l<a.length;l++)i=a[l],n.removeEventListener(i.type,i.attachedListener,Dl(i.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)},Lt.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Kh,e,void 0,void 0)};function Kh(e,t){return e.tag===6?!1:(e=H(e),mx(e,t))}Lt.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,nu,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Kh(t[a],e);a--);};function nu(e,t){return t.push(e),!1}Lt.prototype.blur=function(){var e=E(this._fragmentFiber);e!==null&&(e=H(e),e=ki(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,ax,e,void 0,void 0))};function ax(e,t){return e.tag===6?!1:(e=H(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Lt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,nx,e,void 0,void 0)};function nx(e,t){return e.tag===6||(e=H(e),t.observe(e)),!1}Lt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,lx,e,void 0,void 0);for(var a=t=0;a<aa.length;a++){var n=aa[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):aa[t++]=n}aa.length=t}};function lx(e,t){return e.tag===6||(e=H(e),t.unobserve(e)),!1}var aa=[],lu=!1;function ix(e,t,a){aa.push({fragmentInstance:e,observer:t,instance:a}),lu||(lu=!0,hx(function(){lu=!1;var n=aa;aa=[];for(var l=0;l<n.length;l++){var i=n[l];i.observer.unobserve(i.instance)}}))}Lt.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,rx,e,void 0,void 0),e};function rx(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=H(e),t.push.apply(t,e.getClientRects());return!1}Lt.prototype.getRootNode=function(e){var t=E(this._fragmentFiber);return t===null?this:H(t).getRootNode(e)},Lt.prototype.compareDocumentPosition=function(e){var t=E(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,nu,a,void 0,void 0);var n=H(t);if(a.length===0){if(a=n,V(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var l=n=a.compareDocumentPosition(e);return a===e?l=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=D(t)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=H(a).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=H(a[0]),l=H(a[a.length-1]);var i=V(this._fragmentFiber)?t.parentElement:n;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),f=l.compareDocumentPosition(e),y=s&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=n&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||i&&l===e||y||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ox(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ox(e,t,a,n,l){var i=jn(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=E(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=xe(a,i,ne),t===null?t=!1:(p(t,!0,B,i,a),i=Y,Y=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===n)&&(t=xe(n,i,ne),t===null?t=!1:(p(t,!0,G,i,n),i=Y,F=Y=null,t=i!==null)),t):!1}function Zh(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Lt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];p(this._fragmentFiber.child,!1,nu,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=D(this._fragmentFiber);if(n=a?n[1]||n[0]||E(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=H(n),Zh(e,a);return}if(n=H(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var l=t[n];l.tag===6?(l=H(l),Zh(l,a)):H(l).scrollIntoView(e),n+=a?-1:1}};function sx(e,t){return e=H(e),$h(e,t),!1}function $h(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Fh(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.addEventListener(l.type,l.attachedListener,Dl(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var s=0,f=0;f<aa.length;f++){var y=aa[f];(y.fragmentInstance!==t||y.observer!==i||y.instance!==e)&&(aa[s++]=y)}aa.length=s,i.observe(e)}),$h(e,t))}function cx(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.removeEventListener(l.type,l.attachedListener,Dl(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?ix(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function iu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":iu(a),lr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ux(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Wl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function dx(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Kt(e.nextSibling),e===null))return null;return e}function Wh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Kt(e.nextSibling),e===null))return null;return e}function ru(e){return e.data==="$?"||e.data==="$~"}function ou(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function fx(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var su=null;function Jh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Kt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Ph(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function mx(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function hx(e){Uh(function(){Uh(function(t){return e(t)})})}function ep(e,t,a){switch(t=ki(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function tp(e,t,a){for(var n in a){var l=a[n];a.hasOwnProperty(n)&&l!=null&&ke(e,t,n,null,Yy,l)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ua&&(e.onclick=null),lr(e)}function cu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);lr(e)}var Zt=new Map,ap=new Set;function Mi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var qa=se.d;se.d={f:px,r:gx,D:yx,C:xx,L:vx,m:bx,X:Nx,S:wx,M:Sx};function px(){var e=qa.f(),t=oo();return e||t}function gx(e){var t=Wn(e);t!==null&&t.tag===5&&t.type==="form"?lm(t):qa.r(e)}var kl=typeof document>"u"?null:document;function np(e,t,a){var n=kl;if(n&&typeof t=="string"&&t){var l=qt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),ap.has(l)||(ap.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),ft(t,"link",e),et(t),n.head.appendChild(t)))}}function yx(e){qa.D(e),np("dns-prefetch",e,null)}function xx(e,t){qa.C(e,t),np("preconnect",e,t)}function vx(e,t,a){qa.L(e,t,a);var n=kl;if(n&&e&&t){var l='link[rel="preload"][as="'+qt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+qt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+qt(a.imageSizes)+'"]')):l+='[href="'+qt(e)+'"]';var i=l;switch(t){case"style":i=Ml(e);break;case"script":i=_l(e)}if(!(Zt.has(i)||(e=U({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Zt.set(i,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(_i(i))||t==="script"&&n.querySelector(Hi(i))))){var s=n.createElement("link");ft(s,"link",e),t==="style"&&(s[nr]=!0,s.onload=s.onerror=function(){pd(s)}),et(s),n.head.appendChild(s)}}}function bx(e,t){qa.m(e,t);var a=kl;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+qt(n)+'"][href="'+qt(e)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=_l(e)}if(!Zt.has(i)&&(e=U({rel:"modulepreload",href:e},t),Zt.set(i,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Hi(i)))return}n=a.createElement("link"),ft(n,"link",e),et(n),a.head.appendChild(n)}}}function wx(e,t,a){qa.S(e,t,a);var n=kl;if(n&&e){var l=Jn(n).hoistableStyles,i=Ml(e);t=t||"default";var s=l.get(i);if(!s){var f={loading:0,preload:null};if(s=n.querySelector(_i(i)))f.loading=5;else{e=U({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Zt.get(i))&&uu(e,a);var y=s=n.createElement("link");et(y),ft(y,"link",e),y._p=new Promise(function(C,O){y.onload=C,y.onerror=O}),y.addEventListener("load",function(){f.loading|=1}),y.addEventListener("error",function(){f.loading|=2}),f.loading|=4,po(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:f},l.set(i,s)}}}function Nx(e,t){qa.X(e,t);var a=kl;if(a&&e){var n=Jn(a).hoistableScripts,l=_l(e),i=n.get(l);i||(i=a.querySelector(Hi(l)),i||(e=U({src:e,async:!0},t),(t=Zt.get(l))&&du(e,t),i=a.createElement("script"),et(i),ft(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Sx(e,t){qa.M(e,t);var a=kl;if(a&&e){var n=Jn(a).hoistableScripts,l=_l(e),i=n.get(l);i||(i=a.querySelector(Hi(l)),i||(e=U({src:e,async:!0,type:"module"},t),(t=Zt.get(l))&&du(e,t),i=a.createElement("script"),et(i),ft(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function lp(e,t,a,n){var l=(l=Ia.current)?Mi(l):null;if(!l)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ml(a.href),t=Jn(l).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Ml(a.href);var i=Jn(l).hoistableStyles,s=i.get(e);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=l.querySelector(_i(e)))?i._p||(s.instance=i,s.state.loading=5):(i=Zt.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Zt.set(e,i)),jx(l,e,i,s.state))),t&&n===null)throw Error(u(528,""));return s}if(t&&n!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=_l(a),t=Jn(l).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Ml(e){return'href="'+qt(e)+'"'}function _i(e){return'link[rel="stylesheet"]['+e+"]"}function ip(e){return U({},e,{"data-precedence":e.precedence,precedence:null})}function jx(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[nr]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[nr]=!0,t.onload=t.onerror=pd.bind(null,t),ft(t,"link",a),et(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function _l(e){return'[src="'+qt(e)+'"]'}function Hi(e){return"script[async]"+e}function rp(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+qt(a.href)+'"]');if(n)return t.instance=n,et(n),n;var l=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),et(n),ft(n,"style",l),po(n,a.precedence,e),t.instance=n;case"stylesheet":l=Ml(a.href);var i=e.querySelector(_i(l));if(i)return t.state.loading|=4,t.instance=i,et(i),i;n=ip(a),(l=Zt.get(l))&&uu(n,l),i=(e.ownerDocument||e).createElement("link"),et(i);var s=i;return s._p=new Promise(function(f,y){s.onload=f,s.onerror=y}),ft(i,"link",n),t.state.loading|=4,po(i,a.precedence,e),t.instance=i;case"script":return i=_l(a.src),(l=e.querySelector(Hi(i)))?(t.instance=l,et(l),l):(n=a,(l=Zt.get(i))&&(n=U({},a),du(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),et(l),ft(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,po(n,a.precedence,e));return t.instance}function po(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,s=0;s<n.length;s++){var f=n[s];if(f.dataset.precedence===t)i=f;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function uu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function du(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var go=null;function op(e,t,a){if(go===null){var n=new Map,l=go=new Map;l.set(a,n)}else l=go,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var i=a[l];if(!(i[Wl]||i[ot]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var f=n.get(s);f?f.push(i):n.set(s,[i])}}return n}function fu(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Cx(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function sp(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function cp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function up(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function dp(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=up(t),e.suspenseyImages.push(t)),e=Tx.bind(e),t.decode().then(e,e))}function Rx(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ml(n.href),i=t.querySelector(_i(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Bi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,et(i);return}i=t.ownerDocument||t,n=ip(n),(l=Zt.get(l))&&uu(n,l),i=i.createElement("link"),et(i);var s=i;s._p=new Promise(function(f,y){s.onload=f,s.onerror=y}),ft(i,"link",n),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Bi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var yo=0;function Ex(e,t){return e.stylesheets&&e.count===0&&vo(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&vo(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&yo===0&&(yo=62500*Xy());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&vo(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>yo?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function fp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)vo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Bi(){this.count--,fp(this)}function Tx(){this.imgCount--,fp(this)}var xo=null;function vo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,xo=new Map,t.forEach(Ax,e),xo=null,Bi.call(e))}function Ax(e,t){if(!(t.state.loading&4)){var a=xo.get(e);if(a)var n=a.get(null);else{a=new Map,xo.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var s=l[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}l=t.instance,s=l.getAttribute("data-precedence"),i=a.get(s)||n,i===n&&a.set(null,l),a.set(s,l),this.count++,n=Bi.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Hl={$$typeof:ze,Provider:null,Consumer:null,_currentValue:Ca,_currentValue2:Ca,_threadCount:0};function zx(e,t,a,n,l,i,s,f,y){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qo(0),this.hiddenUpdates=Qo(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=y,this.transitionTypes=null,this.incompleteTransitions=new Map}function mp(e,t,a,n,l,i,s,f,y,C,O,M){return e=new zx(e,t,a,s,y,C,O,M,f),t=1,i===!0&&(t|=24),i=wt(3,null,null,t),e.current=i,i.stateNode=e,t=Es(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:t},Os(i),e}function hp(e){return e?(e=sl,e):sl}function pp(e,t,a,n,l,i){l=hp(l),n.context===null?n.context=l:n.pendingContext=l,n=Pa(t),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=en(e,n,t),a!==null&&(Ct(a,e,t),hi(a,e,t))}function gp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function mu(e,t){gp(e,t),(e=e.alternate)&&gp(e,t)}function yp(e){if(e.tag===13||e.tag===31){var t=Tn(e,67108864);t!==null&&Ct(t,e,67108864),mu(e,67108864)}}function xp(e){if(e.tag===13||e.tag===31){var t=Bt();t=Ko(t);var a=Tn(e,t);a!==null&&Ct(a,e,t),mu(e,t)}}var Bl=!0;function Ox(e,t,a,n){var l=P.T;P.T=null;var i=se.p;try{se.p=2,hu(e,t,a,n)}finally{se.p=i,P.T=l}}function Dx(e,t,a,n){var l=P.T;P.T=null;var i=se.p;try{se.p=8,hu(e,t,a,n)}finally{se.p=i,P.T=l}}function hu(e,t,a,n){if(Bl){var l=pu(n);if(l===null)$c(e,t,n,bo,a),bp(e,n);else if(Mx(l,e,t,a,n))n.stopPropagation();else if(bp(e,n),t&4&&-1<kx.indexOf(e)){for(;l!==null;){var i=Wn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Sn(i.pendingLanes);if(s!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;s;){var y=1<<31-zt(s);f.entanglements[1]|=y,s&=~y}ba(i),(Te&6)===0&&(lo=Tt()+500,zi(0))}}break;case 31:case 13:f=Tn(i,2),f!==null&&Ct(f,i,2),oo(),mu(i,2)}if(i=pu(n),i===null&&$c(e,t,n,bo,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else $c(e,t,n,null,a)}}function pu(e){return e=es(e),gu(e)}var bo=null;function gu(e){if(bo=null,e=jn(e),e!==null){var t=m(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===31){if(e=v(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return bo=e,null}function vp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Xg()){case nd:return 2;case ld:return 8;case Ji:case Qg:return 32;case id:return 268435456;default:return 32}default:return 32}}var yu=!1,mn=null,hn=null,pn=null,Li=new Map,Ui=new Map,gn=[],kx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bp(e,t){switch(e){case"focusin":case"focusout":mn=null;break;case"dragenter":case"dragleave":hn=null;break;case"mouseover":case"mouseout":pn=null;break;case"pointerover":case"pointerout":Li.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ui.delete(t.pointerId)}}function qi(e,t,a,n,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Wn(t),t!==null&&yp(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Mx(e,t,a,n,l){switch(t){case"focusin":return mn=qi(mn,e,t,a,n,l),!0;case"dragenter":return hn=qi(hn,e,t,a,n,l),!0;case"mouseover":return pn=qi(pn,e,t,a,n,l),!0;case"pointerover":var i=l.pointerId;return Li.set(i,qi(Li.get(i)||null,e,t,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,Ui.set(i,qi(Ui.get(i)||null,e,t,a,n,l)),!0}return!1}function wp(e){var t=jn(e.target);if(t!==null){var a=m(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,fd(e.priority,function(){xp(a)});return}}else if(t===31){if(t=v(a),t!==null){e.blockedOn=t,fd(e.priority,function(){xp(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=pu(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Po=n,a.target.dispatchEvent(n),Po=null}else return t=Wn(a),t!==null&&yp(t),e.blockedOn=a,!1;t.shift()}return!0}function Np(e,t,a){wo(e)&&a.delete(t)}function _x(){yu=!1,mn!==null&&wo(mn)&&(mn=null),hn!==null&&wo(hn)&&(hn=null),pn!==null&&wo(pn)&&(pn=null),Li.forEach(Np),Ui.forEach(Np)}function No(e,t){e.blockedOn===t&&(e.blockedOn=null,yu||(yu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,_x)))}var So=null;function Sp(e){So!==e&&(So=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){So===e&&(So=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(gu(n||a)===null)continue;break}var i=Wn(a);i!==null&&(e.splice(t,3),t-=3,Js(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function Ll(e){function t(y){return No(y,e)}mn!==null&&No(mn,e),hn!==null&&No(hn,e),pn!==null&&No(pn,e),Li.forEach(t),Ui.forEach(t);for(var a=0;a<gn.length;a++){var n=gn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<gn.length&&(a=gn[0],a.blockedOn===null);)wp(a),a.blockedOn===null&&gn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],s=l[bt]||null;if(typeof i=="function")s||Sp(a);else if(s){var f=null;if(i&&i.hasAttribute("formAction")){if(l=i,s=i[bt]||null)f=s.formAction;else if(gu(l)!==null)continue}else f=s.action;typeof f=="function"?a[n+1]=f:(a.splice(n,3),n-=3),Sp(a)}}}function jp(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function xu(e){this._internalRoot=e}jo.prototype.render=xu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,n=Bt();pp(a,n,e,t,null,null)},jo.prototype.unmount=xu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;pp(e.current,2,null,e,null,null),oo(),t[Fn]=null}};function jo(e){this._internalRoot=e}jo.prototype.unstable_scheduleHydration=function(e){if(e){var t=dd();e={blockedOn:null,target:e,priority:t};for(var a=0;a<gn.length&&t!==0&&t<gn[a].priority;a++);gn.splice(a,0,e),a===0&&wp(e)}};var Cp=c.version;if(Cp!=="19.3.1")throw Error(u(527,Cp,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=z(t),e=e!==null?R(e):null,e=e===null?null:e.stateNode,e};var Hx={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Co=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Co.isDisabled&&Co.supportsFiber)try{Zl=Co.inject(Hx),At=Co}catch{}}return Ii.createRoot=function(e,t){if(!h(e))throw Error(u(299));var a=!1,n="",l=hm,i=pm,s=gm;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=mp(e,1,!1,null,null,a,n,null,l,i,s,jp),e[Fn]=t.current,Zc(e),new xu(t)},Ii.hydrateRoot=function(e,t,a){if(!h(e))throw Error(u(299));var n=!1,l="",i=hm,s=pm,f=gm,y=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(y=a.formState)),t=mp(e,1,!0,t,a??null,n,l,y,i,s,f,jp),t.context=hp(null),a=t.current,n=Bt(),n=Ko(n),l=Pa(n),l.callback=null,en(a,l,n),a=n,t.current.lanes=a,Fl(t,a),ba(t),e[Fn]=t.current,Zc(e),new jo(t)},Ii.version="19.3.1",Ii}var _p;function Qx(){if(_p)return wu.exports;_p=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),wu.exports=Xx(),wu.exports}var Kx=Qx();/**
 * react-router v7.18.7
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Do=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,ag=/^[\\/]{2}/;function Zx(o,c){return c+o.replace(/\\/g,"/")}var Hp="popstate";function Bp(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function $x(o={}){function c(u,h){var z;let m=(z=h.state)==null?void 0:z.masked,{pathname:g,search:v,hash:S}=m||u.location;return Lu("",{pathname:g,search:v,hash:S},h.state&&h.state.usr||null,h.state&&h.state.key||"default",m?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function d(u,h){return typeof h=="string"?h:Ul(h)}return Wx(c,d,null,o)}function Ie(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function ia(o,c){if(!o){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Fx(){return Math.random().toString(36).substring(2,10)}function Lp(o,c){return{usr:o.state,key:o.key,idx:c,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function Lu(o,c,d=null,u,h){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof c=="string"?Gl(c):c,state:d,key:c&&c.key||u||Fx(),mask:h}}function Ul({pathname:o="/",search:c="",hash:d=""}){return c&&c!=="?"&&(o+=c.charAt(0)==="?"?c:"?"+c),d&&d!=="#"&&(o+=d.charAt(0)==="#"?d:"#"+d),o}function Gl(o){let c={};if(o){let d=o.indexOf("#");d>=0&&(c.hash=o.substring(d),o=o.substring(0,d));let u=o.indexOf("?");u>=0&&(c.search=o.substring(u),o=o.substring(0,u)),o&&(c.pathname=o)}return c}function Wx(o,c,d,u={}){let{window:h=document.defaultView,v5Compat:m=!1}=u,g=h.history,v="POP",S=null,z=R();z==null&&(z=0,g.replaceState({...g.state,idx:z},""));function R(){return(g.state||{idx:null}).idx}function p(){v="POP";let H=R(),Y=H==null?null:H-z;z=H,S&&S({action:v,location:_.location,delta:Y})}function E(H,Y){v="PUSH";let F=Bp(H)?H:Lu(_.location,H,Y);z=R()+1;let B=Lp(F,z),G=_.createHref(F.mask||F);try{g.pushState(B,"",G)}catch(ne){if(ne instanceof DOMException&&ne.name==="DataCloneError")throw ne;h.location.assign(G)}m&&S&&S({action:v,location:_.location,delta:1})}function V(H,Y){v="REPLACE";let F=Bp(H)?H:Lu(_.location,H,Y);z=R();let B=Lp(F,z),G=_.createHref(F.mask||F);g.replaceState(B,"",G),m&&S&&S({action:v,location:_.location,delta:0})}function D(H){return Jx(h,H)}let _={get action(){return v},get location(){return o(h,g)},listen(H){if(S)throw new Error("A history only accepts one active listener");return h.addEventListener(Hp,p),S=H,()=>{h.removeEventListener(Hp,p),S=null}},createHref(H){return c(h,H)},createURL:D,encodeLocation(H){let Y=D(H);return{pathname:Y.pathname,search:Y.search,hash:Y.hash}},push:E,replace:V,go(H){return g.go(H)}};return _}function Jx(o,c,d=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),Ie(u,"No window.location.(origin|href) available to create URL");let h=typeof c=="string"?c:Ul(c);return h=h.replace(/ $/,"%20"),!d&&ag.test(h)&&(h=u+h),new URL(h,u)}var Uu=new URL("http://localhost");function ng(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),Uu)}catch{return Uu}}function Cu(o,c){return o.origin===c.origin&&(o.origin!=="null"||o.protocol===c.protocol&&o.host===c.host)}function lg(o,c){if(o.startsWith("//"))return!0;let d=c.protocol.toLowerCase();return o.toLowerCase().startsWith(d)?c.host===""||o.slice(d.length).startsWith("//"):!1}function ig(o){let c=o.replace(/[\t\n\r]/g,""),d=0;for(;c.charCodeAt(d)<=32;)d++;if(c=c.slice(d),!Do.test(c))return;let u;try{u=new URL(o,Uu)}catch{return}if(!lg(o,u))throw new Error("External navigation is not allowed")}function rg(o,c,d,u){let h=null;try{h=o==null?null:new URL(o,d)}catch{}let m=new URL(c,d),g=h!=null&&!Cu(h,d),v=!Cu(m,d);if(u==="reject"){if(g||v)throw new Error("External navigation is not allowed")}else if(v&&(h==null||!lg(o,h)||!Cu(h,m)))throw new Error("External navigation is not allowed")}function og(o,c,d="/"){return Px(o,c,d,!1)}function Px(o,c,d,u,h){let m=typeof c=="string"?Gl(c):c,g=Va(m.pathname||"/",d);if(g==null)return null;let v=ev(o),S=null,z=dv(g);for(let R=0;S==null&&R<v.length;++R)S=uv(v[R],z,u);return S}function ev(o){let c=sg(o);return tv(c),c}function sg(o,c=[],d=[],u="",h=!1){let m=(g,v,S=h,z)=>{let R={relativePath:z===void 0?g.path||"":z,caseSensitive:g.caseSensitive===!0,childrenIndex:v,route:g};if(R.relativePath.startsWith("/")){if(!R.relativePath.startsWith(u)&&S)return;Ie(R.relativePath.startsWith(u),`Absolute route path "${R.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),R.relativePath=R.relativePath.slice(u.length)}let p=la([u,R.relativePath]),E=d.concat(R);g.children&&g.children.length>0&&(Ie(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${p}".`),sg(g.children,c,E,p,S)),!(g.path==null&&!g.index)&&c.push({path:p,score:sv(p,g.index),routesMeta:E.map((V,D)=>{let[_,H]=dg(V.relativePath,V.caseSensitive,D===E.length-1);return{...V,matcher:_,compiledParams:H}})})};return o.forEach((g,v)=>{var S;if(g.path===""||!((S=g.path)!=null&&S.includes("?")))m(g,v);else for(let z of cg(g.path))m(g,v,!0,z)}),c}function cg(o){let c=o.split("/");if(c.length===0)return[];let[d,...u]=c,h=d.endsWith("?"),m=d.replace(/\?$/,"");if(u.length===0)return h?[m,""]:[m];let g=cg(u.join("/")),v=[];return v.push(...g.map(S=>S===""?m:[m,S].join("/"))),h&&v.push(...g),v.map(S=>o.startsWith("/")&&S===""?"/":S)}function tv(o){o.sort((c,d)=>c.score!==d.score?d.score-c.score:cv(c.routesMeta.map(u=>u.childrenIndex),d.routesMeta.map(u=>u.childrenIndex)))}var av=/^:[\w-]+$/,nv=3,lv=2,iv=1,rv=10,ov=-2,Up=o=>o==="*";function sv(o,c){let d=o.split("/"),u=d.length;return d.some(Up)&&(u+=ov),c&&(u+=lv),d.filter(h=>!Up(h)).reduce((h,m)=>h+(av.test(m)?nv:m===""?iv:rv),u)}function cv(o,c){return o.length===c.length&&o.slice(0,-1).every((u,h)=>u===c[h])?o[o.length-1]-c[c.length-1]:0}function uv(o,c,d=!1){let{routesMeta:u}=o,h={},m="/",g=[];for(let v=0;v<u.length;++v){let S=u[v],z=v===u.length-1,R=m==="/"?c:c.slice(m.length)||"/",p={path:S.relativePath,caseSensitive:S.caseSensitive,end:z},E=S.matcher&&S.compiledParams?ug(p,R,S.matcher,S.compiledParams):Ao(p,R),V=S.route;if(!E&&z&&d&&!u[u.length-1].route.index&&(E=Ao({path:S.relativePath,caseSensitive:S.caseSensitive,end:!1},R)),!E)return null;Object.assign(h,E.params),g.push({params:h,pathname:la([m,E.pathname]),pathnameBase:hv(la([m,E.pathnameBase])),route:V}),E.pathnameBase!=="/"&&(m=la([m,E.pathnameBase]))}return g}var qp=12;function Ao(o,c){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:d}=o,u=0;for(let g=d.indexOf("?");g!==-1;g=d.indexOf("?",g+1))if(++u>qp)throw new Error(`Path pattern ${JSON.stringify(d)} exceeds the limit of ${qp} optional segments.`);let[h,m]=dg(d,o.caseSensitive,o.end);return ug(o,c,h,m)}function ug(o,c,d,u){let h=c.match(d);if(!h)return null;let m=h[0],g=ql(m,1),v=h.slice(1);return{params:u.reduce((z,{paramName:R,isOptional:p},E)=>{if(R==="*"){let D=v[E]||"";g=ql(m.slice(0,m.length-D.length),1)}const V=v[E];return p&&!V?z[R]=void 0:z[R]=(V||"").replace(/%2F/g,"/"),z},{}),pathname:m,pathnameBase:g,pattern:o}}function dg(o,c=!1,d=!0){ia(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],h="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,v,S,z,R)=>{if(u.push({paramName:v,isOptional:S!=null}),S){let p=R.charAt(z+g.length);return p&&p!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),h+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):d?h+="\\/*$":o!==""&&o!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,c?void 0:"i"),u]}function dv(o){try{return o.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return ia(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),o}}function Va(o,c){if(c==="/")return o;if(!o.toLowerCase().startsWith(c.toLowerCase()))return null;let d=c.endsWith("/")?c.length-1:c.length,u=o.charAt(d);return u&&u!=="/"?null:o.slice(d)||"/"}function fv(o,c="/"){let{pathname:d,search:u="",hash:h=""}=typeof o=="string"?Gl(o):o,m;return d?(d=mg(d),d.startsWith("/")||d.startsWith("\\")?m=Vp(d.substring(1),"/"):m=Vp(d,c)):m=c,{pathname:m,search:pv(u),hash:gv(h)}}function Vp(o,c){let d=ql(c).split("/");return o.split("/").forEach(h=>{h===".."?d.length>1&&d.pop():h!=="."&&d.push(h)}),d.length>1?d.join("/"):"/"}function Ru(o,c,d,u){return`Cannot include a '${o}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function mv(o){return o.filter((c,d)=>d===0||c.route.path&&c.route.path.length>0)}function fg(o){let c=mv(o);return c.map((d,u)=>u===c.length-1?d.pathname:d.pathnameBase)}function Qu(o,c,d,u=!1){let h;typeof o=="string"?h=Gl(o):(h={...o},Ie(!h.pathname||!h.pathname.includes("?"),Ru("?","pathname","search",h)),Ie(!h.pathname||!h.pathname.includes("#"),Ru("#","pathname","hash",h)),Ie(!h.search||!h.search.includes("#"),Ru("#","search","hash",h)));let m=o===""||h.pathname==="",g=m?"/":h.pathname,v;if(g==null)v=d;else{let p=c.length-1;if(!u&&g.startsWith("..")){let E=g.split("/");for(;E[0]==="..";)E.shift(),p-=1;h.pathname=E.join("/")}v=p>=0?c[p]:"/"}let S=fv(h,v),z=g&&g!=="/"&&g.endsWith("/"),R=(m||g===".")&&d.endsWith("/");return!S.pathname.endsWith("/")&&(z||R)&&(S.pathname+="/"),S}var mg=o=>o.replace(/[\\/]{2,}/g,"/"),la=o=>mg(o.join("/"));function ql(o,c=0){let d=o.length;for(;d>c&&o.charCodeAt(d-1)===47;)d--;return d===o.length?o:o.slice(0,d)}var hv=o=>ql(o).replace(/^\/*/,"/"),pv=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,gv=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,yv=class{constructor(o,c,d,u=!1){this.status=o,this.statusText=c||"",this.internal=u,d instanceof Error?(this.data=d.toString(),this.error=d):this.data=d}};function xv(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function vv(o){let c=o.map(d=>d.route.path).filter(Boolean);return la(c)||"/"}var hg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function pg(o,c){let d=o;if(typeof d!="string"||!Do.test(d))return{absoluteURL:void 0,isExternal:!1,to:d};let u=d,h=!1;if(hg)try{let m=new URL(window.location.href),g=ag.test(d)?new URL(Zx(d,m.protocol)):new URL(d),v=Va(g.pathname,c);g.origin===m.origin&&v!=null?d=v+g.search+g.hash:h=!0}catch{ia(!1,`<Link to="${d}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:h,to:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var gg=["POST","PUT","PATCH","DELETE"];new Set(gg);var bv=["GET",...gg];new Set(bv);var wv=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function Nv(o){try{return wv.includes(new URL(o).protocol)}catch{return!1}}var Xl=x.createContext(null);Xl.displayName="DataRouter";var ko=x.createContext(null);ko.displayName="DataRouterState";var yg=x.createContext(!1);function Sv(){return x.useContext(yg)}var xg=x.createContext({isTransitioning:!1});xg.displayName="ViewTransition";var jv=x.createContext(new Map);jv.displayName="Fetchers";var Cv=x.createContext(null);Cv.displayName="Await";var Ft=x.createContext(null);Ft.displayName="Navigation";var Qi=x.createContext(null);Qi.displayName="Location";var ja=x.createContext({outlet:null,matches:[],isDataRoute:!1});ja.displayName="Route";var Ku=x.createContext(null);Ku.displayName="RouteError";var vg="REACT_ROUTER_ERROR",Rv="REDIRECT",Ev="ROUTE_ERROR_RESPONSE";function Tv(o){if(o.startsWith(`${vg}:${Rv}:{`))try{let c=JSON.parse(o.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch{}}function Av(o){if(o.startsWith(`${vg}:${Ev}:{`))try{let c=JSON.parse(o.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new yv(c.status,c.statusText,c.data)}catch{}}function zv(o,{relative:c}={}){Ie(Ki(),"useHref() may be used only in the context of a <Router> component.");let{basename:d,navigator:u}=x.useContext(Ft),{hash:h,pathname:m,search:g}=Zi(o,{relative:c}),v=m;return d!=="/"&&(v=m==="/"?d:la([d,m])),u.createHref({pathname:v,search:g,hash:h})}function Ki(){return x.useContext(Qi)!=null}function Et(){return Ie(Ki(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(Qi).location}var bg="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function wg(o){x.useContext(Ft).static||x.useLayoutEffect(o)}function Ng(){let{isDataRoute:o}=x.useContext(ja);return o?Yv():Ov()}function Ov(){Ie(Ki(),"useNavigate() may be used only in the context of a <Router> component.");let o=x.useContext(Xl),{basename:c,navigator:d}=x.useContext(Ft),{matches:u}=x.useContext(ja),{pathname:h}=Et(),m=JSON.stringify(fg(u)),g=x.useRef(!1);return wg(()=>{g.current=!0}),x.useCallback((S,z={})=>{if(ia(g.current,bg),!g.current)return;if(typeof S=="number"){d.go(S);return}let R=Qu(S,JSON.parse(m),h,z.relative==="path");o==null&&c!=="/"&&(R.pathname=R.pathname==="/"?c:la([c,R.pathname])),rg(typeof S=="string"?S:Ul(S),d.createHref(R),ng(d),"reject"),(z.replace?d.replace:d.push)(R,z.state,z)},[c,d,m,h,o])}x.createContext(null);function Sg(){let{matches:o}=x.useContext(ja),c=o[o.length-1];return(c==null?void 0:c.params)??{}}function Zi(o,{relative:c}={}){let{matches:d}=x.useContext(ja),{pathname:u}=Et(),h=JSON.stringify(fg(d));return x.useMemo(()=>Qu(o,JSON.parse(h),u,c==="path"),[o,h,u,c])}function Dv(o,c){return jg(o,c)}function jg(o,c,d){var H;Ie(Ki(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(Ft),{matches:h}=x.useContext(ja),m=h[h.length-1],g=m?m.params:{},v=m?m.pathname:"/",S=m?m.pathnameBase:"/",z=m&&m.route;{let Y=z&&z.path||"";Rg(v,!z||Y.endsWith("*")||Y.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${Y}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${Y}"> to <Route path="${Y==="/"?"*":`${Y}/*`}">.`)}let R=Et(),p;if(c){let Y=typeof c=="string"?Gl(c):c;Ie(S==="/"||((H=Y.pathname)==null?void 0:H.startsWith(S)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${S}" but pathname "${Y.pathname}" was given in the \`location\` prop.`),p=Y}else p=R;let E=p.pathname||"/",V=E;if(S!=="/"){let Y=S.replace(/^\//,"").split("/");V="/"+E.replace(/^\//,"").split("/").slice(Y.length).join("/")}let D=d&&d.state.matches.length?d.state.matches.map(Y=>Object.assign(Y,{route:d.manifest[Y.route.id]||Y.route})):og(o,{pathname:V});ia(z||D!=null,`No routes matched location "${p.pathname}${p.search}${p.hash}" `),ia(D==null||D[D.length-1].route.element!==void 0||D[D.length-1].route.Component!==void 0||D[D.length-1].route.lazy!==void 0,`Matched leaf route at location "${p.pathname}${p.search}${p.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=Bv(D&&D.map(Y=>Object.assign({},Y,{params:Object.assign({},g,Y.params),pathname:la([S,u.encodeLocation?u.encodeLocation(Y.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:Y.pathname]),pathnameBase:Y.pathnameBase==="/"?S:la([S,u.encodeLocation?u.encodeLocation(Y.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:Y.pathnameBase])})),h,d);return c&&_?x.createElement(Qi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...p},navigationType:"POP"}},_):_}function kv(){let o=Iv(),c=xv(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),d=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",h={padding:"0.5rem",backgroundColor:u},m={padding:"2px 4px",backgroundColor:u},g=null;return console.error("Error handled by React Router default ErrorBoundary:",o),g=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:m},"ErrorBoundary")," or"," ",x.createElement("code",{style:m},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},c),d?x.createElement("pre",{style:h},d):null,g)}var Mv=x.createElement(kv,null),Cg=class extends x.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,c){return c.location!==o.location||c.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:c.error,location:c.location,revalidation:o.revalidation||c.revalidation}}componentDidCatch(o,c){this.props.onError?this.props.onError(o,c):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const d=Av(o.digest);d&&(o=d)}let c=o!==void 0?x.createElement(ja.Provider,{value:this.props.routeContext},x.createElement(Ku.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?x.createElement(_v,{error:o},c):c}};Cg.contextType=yg;var Eu=new WeakMap;function _v({children:o,error:c}){let{basename:d,navigator:u}=x.useContext(Ft);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let h=Tv(c.digest);if(h){let m=Eu.get(c);if(m)throw m;let g=pg(h.location,d),v=g.absoluteURL||g.to;if(rg(h.location,v,ng(u),"allow-explicit"),Nv(v))throw new Error("Invalid redirect location");if(hg&&!Eu.get(c))if(g.isExternal||h.reloadDocument)window.location.href=v;else{const S=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(g.to,{replace:h.replace}));throw Eu.set(c,S),S}return x.createElement("meta",{httpEquiv:"refresh",content:`0;url=${v}`})}}return o}function Hv({routeContext:o,match:c,children:d}){let u=x.useContext(Xl);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),x.createElement(ja.Provider,{value:o},d)}function Bv(o,c=[],d){let u=d==null?void 0:d.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(c.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let h=o,m=u==null?void 0:u.errors;if(m!=null){let R=h.findIndex(p=>p.route.id&&(m==null?void 0:m[p.route.id])!==void 0);Ie(R>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),h=h.slice(0,Math.min(h.length,R+1))}let g=!1,v=-1;if(d&&u){g=u.renderFallback;for(let R=0;R<h.length;R++){let p=h[R];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(v=R),p.route.id){let{loaderData:E,errors:V}=u,D=p.route.loader&&!E.hasOwnProperty(p.route.id)&&(!V||V[p.route.id]===void 0);if(p.route.lazy||D){d.isStatic&&(g=!0),v>=0?h=h.slice(0,v+1):h=[h[0]];break}}}}let S=d==null?void 0:d.onError,z=u&&S?(R,p)=>{var E,V;S(R,{location:u.location,params:((V=(E=u.matches)==null?void 0:E[0])==null?void 0:V.params)??{},pattern:vv(u.matches),errorInfo:p})}:void 0;return h.reduceRight((R,p,E)=>{let V,D=!1,_=null,H=null;u&&(V=m&&p.route.id?m[p.route.id]:void 0,_=p.route.errorElement||Mv,g&&(v<0&&E===0?(Rg("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),D=!0,H=null):v===E&&(D=!0,H=p.route.hydrateFallbackElement||null)));let Y=c.concat(h.slice(0,E+1)),F=()=>{let B;return V?B=_:D?B=H:p.route.Component?B=x.createElement(p.route.Component,null):p.route.element?B=p.route.element:B=R,x.createElement(Hv,{match:p,routeContext:{outlet:R,matches:Y,isDataRoute:u!=null},children:B})};return u&&(p.route.ErrorBoundary||p.route.errorElement||E===0)?x.createElement(Cg,{location:u.location,revalidation:u.revalidation,component:_,error:V,children:F(),routeContext:{outlet:null,matches:Y,isDataRoute:!0},onError:z}):F()},null)}function Zu(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Lv(o){let c=x.useContext(Xl);return Ie(c,Zu(o)),c}function Uv(o){let c=x.useContext(ko);return Ie(c,Zu(o)),c}function qv(o){let c=x.useContext(ja);return Ie(c,Zu(o)),c}function $u(o){let c=qv(o),d=c.matches[c.matches.length-1];return Ie(d.route.id,`${o} can only be used on routes that contain a unique "id"`),d.route.id}function Vv(){return $u("useRouteId")}function Iv(){var u;let o=x.useContext(Ku),c=Uv("useRouteError"),d=$u("useRouteError");return o!==void 0?o:(u=c.errors)==null?void 0:u[d]}function Yv(){let{router:o}=Lv("useNavigate"),c=$u("useNavigate"),d=x.useRef(!1);return wg(()=>{d.current=!0}),x.useCallback(async(h,m={})=>{ia(d.current,bg),d.current&&(typeof h=="number"?await o.navigate(h):await o.navigate(h,{fromRouteId:c,...m}))},[o,c])}var Ip={};function Rg(o,c,d){!c&&!Ip[o]&&(Ip[o]=!0,ia(!1,d))}x.memo(Gv);function Gv({routes:o,manifest:c,future:d,state:u,isStatic:h,onError:m}){return jg(o,void 0,{manifest:c,state:u,isStatic:h,onError:m})}function Rt(o){Ie(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Xv({basename:o="/",children:c=null,location:d,navigationType:u="POP",navigator:h,static:m=!1,useTransitions:g}){Ie(!Ki(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let v=o.replace(/^\/*/,"/"),S=x.useMemo(()=>({basename:v,navigator:h,static:m,useTransitions:g,future:{}}),[v,h,m,g]);typeof d=="string"&&(d=Gl(d));let{pathname:z="/",search:R="",hash:p="",state:E=null,key:V="default",mask:D}=d,_=x.useMemo(()=>{let H=Va(z,v);return H==null?null:{location:{pathname:H,search:R,hash:p,state:E,key:V,mask:D},navigationType:u}},[v,z,R,p,E,V,u,D]);return ia(_!=null,`<Router basename="${v}"> is not able to match the URL "${z}${R}${p}" because it does not start with the basename, so the <Router> won't render anything.`),_==null?null:x.createElement(Ft.Provider,{value:S},x.createElement(Qi.Provider,{children:c,value:_}))}function Qv({children:o,location:c}){return Dv(qu(o),c)}function qu(o,c=[]){let d=[];return x.Children.forEach(o,(u,h)=>{if(!x.isValidElement(u))return;let m=[...c,h];if(u.type===x.Fragment){d.push.apply(d,qu(u.props.children,m));return}Ie(u.type===Rt,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ie(!u.props.index||!u.props.children,"An index route cannot have child routes.");let g={id:u.props.id||m.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(g.children=qu(u.props.children,m)),d.push(g)}),d}var Eo="get",To="application/x-www-form-urlencoded";function Mo(o){return typeof HTMLElement<"u"&&o instanceof HTMLElement}function Kv(o){return Mo(o)&&o.tagName.toLowerCase()==="button"}function Zv(o){return Mo(o)&&o.tagName.toLowerCase()==="form"}function $v(o){return Mo(o)&&o.tagName.toLowerCase()==="input"}function Fv(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Wv(o,c){return o.button===0&&(!c||c==="_self")&&!Fv(o)}function Vu(o=""){return new URLSearchParams(typeof o=="string"||Array.isArray(o)||o instanceof URLSearchParams?o:Object.keys(o).reduce((c,d)=>{let u=o[d];return c.concat(Array.isArray(u)?u.map(h=>[d,h]):[[d,u]])},[]))}function Jv(o,c){let d=Vu(o);return c&&c.forEach((u,h)=>{d.has(h)||c.getAll(h).forEach(m=>{d.append(h,m)})}),d}var Ro=null;function Pv(){if(Ro===null)try{new FormData(document.createElement("form"),0),Ro=!1}catch{Ro=!0}return Ro}var eb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Tu(o){return o!=null&&!eb.has(o)?(ia(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${To}"`),null):o}function tb(o,c){let d,u,h,m,g;if(Zv(o)){let v=o.getAttribute("action");u=v?Va(v,c):null,d=o.getAttribute("method")||Eo,h=Tu(o.getAttribute("enctype"))||To,m=new FormData(o)}else if(Kv(o)||$v(o)&&(o.type==="submit"||o.type==="image")){let v=o.form;if(v==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let S=o.getAttribute("formaction")||v.getAttribute("action");if(u=S?Va(S,c):null,d=o.getAttribute("formmethod")||v.getAttribute("method")||Eo,h=Tu(o.getAttribute("formenctype"))||Tu(v.getAttribute("enctype"))||To,m=new FormData(v,o),!Pv()){let{name:z,type:R,value:p}=o;if(R==="image"){let E=z?`${z}.`:"";m.append(`${E}x`,"0"),m.append(`${E}y`,"0")}else z&&m.append(z,p)}}else{if(Mo(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');d=Eo,u=null,h=To,g=o}return m&&h==="text/plain"&&(g=m,m=void 0),{action:u,method:d.toLowerCase(),encType:h,formData:m,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Fu(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function Eg(o,c,d,u){let h=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return d?h.pathname.endsWith("/")?h.pathname=`${h.pathname}_.${u}`:h.pathname=`${h.pathname}.${u}`:h.pathname==="/"?h.pathname=`_root.${u}`:c&&Va(h.pathname,c)==="/"?h.pathname=`${ql(c)}/_root.${u}`:h.pathname=`${ql(h.pathname)}.${u}`,h}async function ab(o,c){if(o.id in c)return c[o.id];try{let d=await import(o.module);return c[o.id]=d,d}catch(d){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(d),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function nb(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function lb(o,c,d){let u=await Promise.all(o.map(async h=>{let m=c.routes[h.route.id];if(m){let g=await ab(m,d);return g.links?g.links():[]}return[]}));return sb(u.flat(1).filter(nb).filter(h=>h.rel==="stylesheet"||h.rel==="preload").map(h=>h.rel==="stylesheet"?{...h,rel:"prefetch",as:"style"}:{...h,rel:"prefetch"}))}function Yp(o,c,d,u,h,m){let g=(S,z)=>d[z]?S.route.id!==d[z].route.id:!0,v=(S,z)=>{var R;return d[z].pathname!==S.pathname||((R=d[z].route.path)==null?void 0:R.endsWith("*"))&&d[z].params["*"]!==S.params["*"]};return m==="assets"?c.filter((S,z)=>g(S,z)||v(S,z)):m==="data"?c.filter((S,z)=>{var p;let R=u.routes[S.route.id];if(!R||!R.hasLoader)return!1;if(g(S,z)||v(S,z))return!0;if(S.route.shouldRevalidate){let E=S.route.shouldRevalidate({currentUrl:new URL(h.pathname+h.search+h.hash,window.origin),currentParams:((p=d[0])==null?void 0:p.params)||{},nextUrl:new URL(o,window.origin),nextParams:S.params,defaultShouldRevalidate:!0});if(typeof E=="boolean")return E}return!0}):[]}function ib(o,c,{includeHydrateFallback:d}={}){return rb(o.map(u=>{let h=c.routes[u.route.id];if(!h)return[];let m=[h.module];return h.clientActionModule&&(m=m.concat(h.clientActionModule)),h.clientLoaderModule&&(m=m.concat(h.clientLoaderModule)),d&&h.hydrateFallbackModule&&(m=m.concat(h.hydrateFallbackModule)),h.imports&&(m=m.concat(h.imports)),m}).flat(1))}function rb(o){return[...new Set(o)]}function ob(o){let c={},d=Object.keys(o).sort();for(let u of d)c[u]=o[u];return c}function sb(o,c){let d=new Set;return new Set(c),o.reduce((u,h)=>{let m=JSON.stringify(ob(h));return d.has(m)||(d.add(m),u.push({key:m,link:h})),u},[])}function Wu(){let o=x.useContext(Xl);return Fu(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function cb(){let o=x.useContext(ko);return Fu(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var Ju=x.createContext(void 0);Ju.displayName="FrameworkContext";function _o(){let o=x.useContext(Ju);return Fu(o,"You must render this element inside a <HydratedRouter> element"),o}function ub(o,c){let d=x.useContext(Ju),[u,h]=x.useState(!1),[m,g]=x.useState(!1),{onFocus:v,onBlur:S,onMouseEnter:z,onMouseLeave:R,onTouchStart:p}=c,E=x.useRef(null);x.useEffect(()=>{if(o==="render"&&g(!0),o==="viewport"){let _=Y=>{Y.forEach(F=>{g(F.isIntersecting)})},H=new IntersectionObserver(_,{threshold:.5});return E.current&&H.observe(E.current),()=>{H.disconnect()}}},[o]),x.useEffect(()=>{if(u){let _=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout(_)}}},[u]);let V=()=>{h(!0)},D=()=>{h(!1),g(!1)};return d?o!=="intent"?[m,E,{}]:[m,E,{onFocus:Yi(v,V),onBlur:Yi(S,D),onMouseEnter:Yi(z,V),onMouseLeave:Yi(R,D),onTouchStart:Yi(p,V)}]:[!1,E,{}]}function Yi(o,c){return d=>{o&&o(d),d.defaultPrevented||c(d)}}function db({page:o,...c}){let d=Sv(),{nonce:u}=_o(),{router:h}=Wu(),m=x.useMemo(()=>og(h.routes,o,h.basename),[h.routes,o,h.basename]);return m?(c.nonce==null&&u&&(c={...c,nonce:u}),d?x.createElement(mb,{page:o,matches:m,...c}):x.createElement(hb,{page:o,matches:m,...c})):null}function fb(o){let{manifest:c,routeModules:d}=_o(),[u,h]=x.useState([]);return x.useEffect(()=>{let m=!1;return lb(o,c,d).then(g=>{m||h(g)}),()=>{m=!0}},[o,c,d]),u}function mb({page:o,matches:c,...d}){let u=Et(),{future:h}=_o(),{basename:m}=Wu(),g=x.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let v=Eg(o,m,h.v8_trailingSlashAwareDataRequests,"rsc"),S=!1,z=[];for(let R of c)typeof R.route.shouldRevalidate=="function"?S=!0:z.push(R.route.id);return S&&z.length>0&&v.searchParams.set("_routes",z.join(",")),[v.pathname+v.search]},[m,h.v8_trailingSlashAwareDataRequests,o,u,c]);return x.createElement(x.Fragment,null,g.map(v=>x.createElement("link",{key:v,rel:"prefetch",as:"fetch",href:v,...d})))}function hb({page:o,matches:c,...d}){let u=Et(),{future:h,manifest:m,routeModules:g}=_o(),{basename:v}=Wu(),{loaderData:S,matches:z}=cb(),R=x.useMemo(()=>Yp(o,c,z,m,u,"data"),[o,c,z,m,u]),p=x.useMemo(()=>Yp(o,c,z,m,u,"assets"),[o,c,z,m,u]),E=x.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let _=new Set,H=!1;if(c.forEach(F=>{var G;let B=m.routes[F.route.id];!B||!B.hasLoader||(!R.some(ne=>ne.route.id===F.route.id)&&F.route.id in S&&((G=g[F.route.id])!=null&&G.shouldRevalidate)||B.hasClientLoader?H=!0:_.add(F.route.id))}),_.size===0)return[];let Y=Eg(o,v,h.v8_trailingSlashAwareDataRequests,"data");return H&&_.size>0&&Y.searchParams.set("_routes",c.filter(F=>_.has(F.route.id)).map(F=>F.route.id).join(",")),[Y.pathname+Y.search]},[v,h.v8_trailingSlashAwareDataRequests,S,u,m,R,c,o,g]),V=x.useMemo(()=>ib(p,m),[p,m]),D=fb(p);return x.createElement(x.Fragment,null,E.map(_=>x.createElement("link",{key:_,rel:"prefetch",as:"fetch",href:_,...d})),V.map(_=>x.createElement("link",{key:_,rel:"modulepreload",href:_,...d})),D.map(({key:_,link:H})=>x.createElement("link",{key:_,nonce:d.nonce,...H,crossOrigin:H.crossOrigin??d.crossOrigin})))}function pb(...o){return c=>{o.forEach(d=>{typeof d=="function"?d(c):d!=null&&(d.current=c)})}}var gb=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{gb&&(window.__reactRouterVersion="7.18.7")}catch{}function yb({basename:o,children:c,useTransitions:d,window:u}){let h=x.useRef();h.current==null&&(h.current=$x({window:u,v5Compat:!0}));let m=h.current,[g,v]=x.useState({action:m.action,location:m.location}),S=x.useCallback(z=>{d===!1?v(z):x.startTransition(()=>v(z))},[d]);return x.useLayoutEffect(()=>m.listen(S),[m,S]),x.createElement(Xv,{basename:o,children:c,location:g.location,navigationType:g.action,navigator:m,useTransitions:d})}var ae=x.forwardRef(function({onClick:c,discover:d="render",prefetch:u="none",relative:h,reloadDocument:m,replace:g,mask:v,state:S,target:z,to:R,preventScrollReset:p,viewTransition:E,defaultShouldRevalidate:V,...D},_){let{basename:H,navigator:Y,useTransitions:F}=x.useContext(Ft),B=typeof R=="string"&&Do.test(R),G=pg(R,H);R=G.to;let ne=zv(R,{relative:h}),xe=Et(),U=null;if(v){let X=Qu(v,[],xe.mask?xe.mask.pathname:"/",!0);H!=="/"&&(X.pathname=X.pathname==="/"?H:la([H,X.pathname])),U=Y.createHref(X)}let[Z,fe,Q]=ub(u,D),le=wb(R,{replace:g,mask:v,state:S,target:z,preventScrollReset:p,relative:h,viewTransition:E,defaultShouldRevalidate:V,useTransitions:F});function ve(X){c&&c(X),X.defaultPrevented||le(X)}let Ue=!(G.isExternal||m),We=(Ue?U:void 0)||G.absoluteURL||ne;ig(We);let ze=x.createElement("a",{...D,...Q,href:We,onClick:Ue?ve:c,ref:pb(_,fe),target:z,"data-discover":!B&&d==="render"?"true":void 0});return Z&&!B?x.createElement(x.Fragment,null,ze,x.createElement(db,{page:ne})):ze});ae.displayName="Link";var xb=x.forwardRef(function({"aria-current":c="page",caseSensitive:d=!1,className:u="",end:h=!1,style:m,to:g,viewTransition:v,children:S,...z},R){let p=Zi(g,{relative:z.relative}),E=Et(),V=x.useContext(ko),{navigator:D,basename:_}=x.useContext(Ft),H=V!=null&&Eb(p)&&v===!0,Y=D.encodeLocation?D.encodeLocation(p).pathname:p.pathname,F=E.pathname,B=V&&V.navigation&&V.navigation.location?V.navigation.location.pathname:null;d||(F=F.toLowerCase(),B=B?B.toLowerCase():null,Y=Y.toLowerCase()),B&&_&&(B=Va(B,_)||B);const G=Y!=="/"&&Y.endsWith("/")?Y.length-1:Y.length;let ne=F===Y||!h&&F.startsWith(Y)&&F.charAt(G)==="/",xe=B!=null&&(B===Y||!h&&B.startsWith(Y)&&B.charAt(Y.length)==="/"),U={isActive:ne,isPending:xe,isTransitioning:H},Z=ne?c:void 0,fe;typeof u=="function"?fe=u(U):fe=[u,ne?"active":null,xe?"pending":null,H?"transitioning":null].filter(Boolean).join(" ");let Q=typeof m=="function"?m(U):m;return x.createElement(ae,{...z,"aria-current":Z,className:fe,ref:R,style:Q,to:g,viewTransition:v},typeof S=="function"?S(U):S)});xb.displayName="NavLink";var vb=x.forwardRef(({discover:o="render",fetcherKey:c,navigate:d,reloadDocument:u,replace:h,state:m,method:g=Eo,action:v,onSubmit:S,relative:z,preventScrollReset:R,viewTransition:p,defaultShouldRevalidate:E,...V},D)=>{let{useTransitions:_}=x.useContext(Ft),H=Cb(),Y=Rb(v,{relative:z}),F=g.toLowerCase()==="get"?"get":"post",B=typeof v=="string"&&Do.test(v),G=ne=>{if(S&&S(ne),ne.defaultPrevented)return;ne.preventDefault();let xe=ne.nativeEvent.submitter,U=(xe==null?void 0:xe.getAttribute("formmethod"))||g,Z=()=>H(xe||ne.currentTarget,{fetcherKey:c,method:U,navigate:d,replace:h,state:m,relative:z,preventScrollReset:R,viewTransition:p,defaultShouldRevalidate:E});_&&d!==!1?x.startTransition(()=>Z()):Z()};return x.createElement("form",{ref:D,method:F,action:Y,onSubmit:u?S:G,...V,"data-discover":!B&&o==="render"?"true":void 0})});vb.displayName="Form";function bb(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Tg(o){let c=x.useContext(Xl);return Ie(c,bb(o)),c}function wb(o,{target:c,replace:d,mask:u,state:h,preventScrollReset:m,relative:g,viewTransition:v,defaultShouldRevalidate:S,useTransitions:z}={}){let R=Ng(),p=Et(),E=Zi(o,{relative:g});return x.useCallback(V=>{if(Wv(V,c)){V.preventDefault();let D=d!==void 0?d:Ul(p)===Ul(E),_=()=>R(o,{replace:D,mask:u,state:h,preventScrollReset:m,relative:g,viewTransition:v,defaultShouldRevalidate:S});z?x.startTransition(()=>_()):_()}},[p,R,E,d,u,h,c,o,m,g,v,S,z])}function Nb(o){ia(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=x.useRef(Vu(o)),d=x.useRef(!1),u=Et(),h=x.useMemo(()=>Jv(u.search,d.current?null:c.current),[u.search]),m=Ng(),g=x.useCallback((v,S)=>{const z=Vu(typeof v=="function"?v(new URLSearchParams(h)):v);d.current=!0,m("?"+z,S)},[m,h]);return[h,g]}var Sb=0,jb=()=>`__${String(++Sb)}__`;function Cb(){let{router:o}=Tg("useSubmit"),{basename:c}=x.useContext(Ft),d=Vv(),u=o.fetch,h=o.navigate;return x.useCallback(async(m,g={})=>{let{action:v,method:S,encType:z,formData:R,body:p}=tb(m,c);if(g.navigate===!1){let E=g.fetcherKey||jb();await u(E,d,g.action||v,{defaultShouldRevalidate:g.defaultShouldRevalidate,preventScrollReset:g.preventScrollReset,formData:R,body:p,formMethod:g.method||S,formEncType:g.encType||z,flushSync:g.flushSync})}else await h(g.action||v,{defaultShouldRevalidate:g.defaultShouldRevalidate,preventScrollReset:g.preventScrollReset,formData:R,body:p,formMethod:g.method||S,formEncType:g.encType||z,replace:g.replace,state:g.state,fromRouteId:d,flushSync:g.flushSync,viewTransition:g.viewTransition})},[u,h,c,d])}function Rb(o,{relative:c}={}){let{basename:d}=x.useContext(Ft),u=x.useContext(ja);Ie(u,"useFormAction must be used inside a RouteContext");let[h]=u.matches.slice(-1),m={...Zi(o||".",{relative:c})},g=Et();if(o==null){m.search=g.search;let S=new URLSearchParams(m.search),z=S.getAll("index");if(z.some(p=>p==="")){S.delete("index"),z.filter(E=>E).forEach(E=>S.append("index",E));let p=S.toString();m.search=p?`?${p}`:""}}(!o||o===".")&&h.route.index&&(m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index"),d!=="/"&&(m.pathname=m.pathname==="/"?d:la([d,m.pathname]));let v=Ul(m);return ig(v),v}function Eb(o,{relative:c}={}){let d=x.useContext(xg);Ie(d!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=Tg("useViewTransitionState"),h=Zi(o,{relative:c});if(!d.isTransitioning)return!1;let m=Va(d.currentLocation.pathname,u)||d.currentLocation.pathname,g=Va(d.nextLocation.pathname,u)||d.nextLocation.pathname;return Ao(h.pathname,g)!=null||Ao(h.pathname,m)!=null}const Tb="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",Ab=({onComplete:o})=>{const[c,d]=x.useState("visible");if(x.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){const v=window.setTimeout(()=>{d("done"),o==null||o()},150);return()=>window.clearTimeout(v)}const m=window.setTimeout(()=>{d("leaving")},550),g=window.setTimeout(()=>{d("done"),o==null||o()},1200);return()=>{window.clearTimeout(m),window.clearTimeout(g)}},[o]),c==="done")return null;const u=c==="leaving";return r.jsx("div",{role:"status","aria-label":"Loading Wedding Car Rental Ranchi","aria-live":"polite",onClick:()=>{d("leaving"),window.setTimeout(()=>{d("done"),o==null||o()},250)},style:{position:"fixed",inset:0,zIndex:9999,backgroundColor:"#152a16",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",userSelect:"none",transform:u?"translateY(-100%)":"translateY(0)",opacity:u?.92:1,transition:"transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease",pointerEvents:u?"none":"auto"},children:r.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"20px",padding:"24px",transform:u?"translateY(-24px) scale(0.96)":"translateY(0) scale(1)",opacity:u?0:1,transition:"transform 0.45s ease, opacity 0.35s ease"},children:[r.jsx("img",{src:Tb,alt:"Wedding Car Rental Ranchi",style:{width:"min(360px, 78vw)",height:"auto",display:"block"}}),r.jsx("span",{style:{width:"72px",height:"2px",backgroundColor:"#c2a05b",display:"block",transformOrigin:"center",transform:u?"scaleX(0)":"scaleX(1)",transition:"transform 0.45s ease"}})]})})};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ag=(...o)=>o.filter((c,d,u)=>!!c&&c.trim()!==""&&u.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ob={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=x.forwardRef(({color:o="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:u,className:h="",children:m,iconNode:g,...v},S)=>x.createElement("svg",{ref:S,...Ob,width:c,height:c,stroke:o,strokeWidth:u?Number(d)*24/Number(c):d,className:Ag("lucide",h),...v},[...g.map(([z,R])=>x.createElement(z,R)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=(o,c)=>{const d=x.forwardRef(({className:u,...h},m)=>x.createElement(Db,{ref:m,iconNode:c,className:Ag(`lucide-${zb(o)}`,u),...h}));return d.displayName=`${o}`,d};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],zg=be("Award",kb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],_b=be("Calculator",Mb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Iu=be("Camera",Hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],Lb=be("Car",Bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Kn=be("Check",Ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Vb=be("ChevronDown",qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Au=be("ChevronLeft",Ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Xi=be("ChevronRight",Yb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Xb=be("CircleCheck",Gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Og=be("Clock",Qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Zb=be("Copy",Kb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],Fb=be("Facebook",$b);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],Gp=be("Film",Wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],Yu=be("Flower2",Jb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["line",{x1:"3",x2:"15",y1:"22",y2:"22",key:"xegly4"}],["line",{x1:"4",x2:"14",y1:"9",y2:"9",key:"xcnuvu"}],["path",{d:"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18",key:"16j0yd"}],["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",key:"7cu91f"}]],e1=be("Fuel",Pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]],a1=be("Images",t1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],l1=be("Instagram",n1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],Ho=be("Mail",i1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Pu=be("MapPin",r1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],Bo=be("MessageCircle",o1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],c1=be("Navigation",s1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],Dg=be("Pause",u1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],zo=be("Phone",d1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Gu=be("Play",f1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],h1=be("RotateCcw",m1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],Oo=be("Search",p1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ed=be("ShieldCheck",g1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],x1=be("SkipBack",y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],b1=be("SkipForward",v1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],N1=be("SlidersHorizontal",w1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],kg=be("Sparkles",S1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],C1=be("Star",j1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],Mg=be("UserCheck",R1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Sa=be("X",E1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],A1=be("Youtube",T1),z1="919334224111";function Ql(o,c){const d=c&&c.trim().length>0?c.trim():"[Date]",u=`Hi, I'd like to check availability for the ${o} for my wedding in Ranchi on ${d}`;return`https://wa.me/${z1}?text=${encodeURIComponent(u)}`}const Ut={since:"2002",title:"Operating in Ranchi Since 2002",weddingsServed:"1,400+ Royal Baraats & Vidaais",venues:["Kanke Road","Morabadi","Radisson Blu","Chanakya BNR"],summary:"Two decades of white-glove wedding transport curated specifically for Ranchi families, hotel porte-cochères, and heritage baraat routes across Jharkhand."},Vl={arrivalWindow:"30–45 minutes",title:"On-Time Muhurat & Standby Backup Guarantee",description:"Every reserved vehicle arrives 30–45 minutes before your scheduled muhurat or pickup time, freshly detailed and fuelled. During peak lagan dates, we maintain a standby luxury backup vehicle in Ranchi so an unexpected delay, traffic snag, or mechanical check never disrupts your ceremony."},vn={primary:"Ranchi City",outstation:["Jamshedpur","Dhanbad","Hazaribagh","Bokaro","Deoghar"],terms:"Base packages include local Ranchi city limits (Kanke Road, Morabadi, Bariatu, Doranda, Lalpur, and Hinoo). Outstation weddings to Jamshedpur, Dhanbad, Hazaribagh, Bokaro, and Deoghar incur transparent highway per-km charges, NHAI tolls, state/parking permits, and driver overnight allowance quoted in advance. Heritage vintage cars travel to outstation venues strictly via flatbed carrier."},Il=[{id:"booking-deposit",question:"How far in advance should I book, and what is the deposit policy?",answer:"For peak Jharkhand lagan seasons (November–February and April–May), we recommend reserving flagship models like the 1934 Crimson & Silver Open-Top Tourer or Audi A3 Cabriolet 60–90 days in advance. A 30% booking deposit locks your vehicle and muhurat slot; the remaining 70% is payable 48 hours before dispatch (or on-site prior to departure for approved bookings). We accept UPI, NEFT/RTGS bank transfer, and cash."},{id:"overtime-delays",question:"How are baraat, pheras, or vidaai delays billed?",answer:"We understand Indian wedding schedules shift organically. A 20-minute grace period is always extended beyond your base 8-hour (luxury) or 6-hour (vintage) window. Additional time is billed transparently per extra hour at the vehicle’s listed overtime rate (typically ₹4,000–₹14,000/hr depending on the model) plus extra kilometres only if you exceed the included distance allowance."},{id:"decoration-rules",question:"What floral decoration is included, and can we bring our own florist?",answer:"Every booking includes curated fresh floral bonnet styling and satin ribbons matched to your chosen vehicle. You are welcome to hire your wedding florist at zero extra surcharge provided they follow our paint-safe mounting rules: only soft cotton/satin ties, florist foam collars, or padded suction mounts are permitted. Harsh adhesive tape, cellophane glue, metal wire, or wet dye-bleeding garlands are strictly prohibited on luxury and vintage lacquer."},{id:"cancellation-rescheduling",question:"What is your cancellation and wedding-date rescheduling policy?",answer:"Cancellations made 30 or more days before the event receive a 100% deposit refund (or full credit note). Cancellations 15–29 days prior receive a 50% refund; within 14 days the deposit is non-refundable as the lagan date is held exclusively. One complimentary wedding-date reschedule is permitted up to 15 days prior to dispatch, subject to vehicle availability on the revised date."},{id:"chauffeur-policy",question:"Can we self-drive, or are all cars chauffeur-driven?",answer:"Every vehicle in our Ranchi fleet — both modern luxury and heritage vintage — is strictly chauffeur-driven to ensure safety, insurance compliance, and seamless venue valet coordination. Modern luxury chauffeurs arrive in formal tailored dark suits with white gloves; vintage concours chauffeurs wear classic ceremonial attire or traditional turbaned livery on request."},{id:"vintage-practicalities",question:"Are vintage cars practical for full-day travel and highways?",answer:"Heritage classics like the 1934 Crimson & Silver Open-Top Tourer are curated for ceremonial baraat entries, short venue transfers (up to 30–40 km locally), and pre-wedding photoshoots. Open-canopy vintage models travel at ceremonial speeds (20–35 km/h), do not have modern air-conditioning, and are staged to your venue gate via flatbed carrier. For longer routes or late-night vidaais, we recommend pairing a vintage arrival car with a modern AC flagship such as the Mercedes-Benz E-Class or Audi A3 Cabriolet."}],zu="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",O1=[{label:"ABOUT US",to:"/about"},{label:"FLEET",to:"/fleet"},{label:"CONVOY & DECOR",to:"/convoy"}],D1=[{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES",to:"/venues"},{label:"CONTACT",to:"/contact"}],k1=[{label:"ABOUT US",to:"/about"},{label:"FLEET",to:"/fleet"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES",to:"/venues"},{label:"VINTAGE FLEET",to:"/vintage"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"CONTACT",to:"/contact"}],M1=({invert:o=!1,searchOpen:c=!1,onOpenSearch:d})=>{const[u,h]=x.useState(!1),m=Et(),g=Ql("Royal Wedding Fleet");x.useEffect(()=>{h(!1)},[m.pathname,m.search]),x.useEffect(()=>{if(!u)return;const D=document.body.style.overflow;document.body.style.overflow="hidden";const _=H=>{H.key==="Escape"&&h(!1)};return window.addEventListener("keydown",_),()=>{document.body.style.overflow=D,window.removeEventListener("keydown",_)}},[u]);const v=D=>D==="/"?m.pathname==="/":D==="/fleet"?m.pathname==="/fleet"||m.pathname.startsWith("/car/"):m.pathname===D||m.pathname.startsWith(`${D}/`),S=c?"#ffffff":o?"#7C5F25":"#c2a05b",z=c?"#ffffff":o?"#133922":"#ffffff",R=c?"#133922":o?"#7C5F25":"#c2a05b",p=c?"#133922":o?"#7C5F25":"#c2a05b",E=o&&!c,V=!o&&!c;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("header",{className:`ds wcr-ds-header${o?" invert":""}${c?" search":""}${V?" has-scrim":""}`,children:[r.jsxs("div",{className:"top wcr-ds-top",style:{color:S},children:[r.jsxs("div",{className:"phone wcr-ds-phone",children:[r.jsxs("a",{href:"tel:+919334224111",className:"number wcr-ds-phone-link",style:{color:S},children:[r.jsx("span",{className:"icon",style:{marginLeft:0,paddingTop:0,display:"inline-flex"},children:r.jsx(zo,{size:18,strokeWidth:1.8,color:S})}),r.jsx("span",{children:"+91 93342 24111"})]}),r.jsxs(ae,{to:"/vintage",className:"wcr-ds-badge",style:{color:S},children:[r.jsx("span",{children:"EST. 2002"}),r.jsx("span",{style:{opacity:.65},children:"·"}),r.jsx("span",{children:"VINTAGE"})]})]}),r.jsxs("div",{className:"search-lang-wrapper wcr-ds-utils",children:[r.jsx(ae,{to:"/stories",className:"wcr-ds-util-link",style:{color:v("/stories")?o&&!c?"#133922":"#ffffff":S,textDecoration:v("/stories")?"underline":"none"},children:"STORIES"}),r.jsx(ae,{to:"/faq",className:"magasin__link wcr-ds-util-link",style:{color:v("/faq")?o&&!c?"#133922":"#ffffff":S,textDecoration:v("/faq")?"underline":"none"},children:"FAQ"}),r.jsx("a",{href:g,target:"_blank",rel:"noopener noreferrer",className:"shop__link wcr-ds-util-link",style:{color:S},children:"WHATSAPP"}),r.jsx("button",{type:"button",className:"search wcr-ds-search-btn",onClick:d,"aria-label":"Search fleet, venues, and FAQ",style:{color:S},children:r.jsx(Oo,{size:20,strokeWidth:2,color:S})})]})]}),r.jsxs("nav",{className:"wcr-ds-nav","aria-label":"Primary navigation",children:[r.jsx("ul",{className:"left",children:O1.map(D=>{const _=v(D.to);return r.jsx("li",{children:r.jsx(ae,{to:D.to,style:{color:_?p:z,"--wcr-nav-hover":R,borderBottom:_?`2px solid ${p}`:"2px solid transparent"},children:D.label})},D.to)})}),r.jsx("div",{className:"logo-wrapper",children:r.jsx(ae,{to:"/",className:`wcr-ds-logo-link${E?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:zu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("ul",{className:"right",children:D1.map(D=>{const _=v(D.to);return r.jsx("li",{children:r.jsx(ae,{to:D.to,style:{color:_?p:z,"--wcr-nav-hover":R,borderBottom:_?`2px solid ${p}`:"2px solid transparent"},children:D.label})},D.to)})})]})]}),r.jsx("div",{className:"wcr-mb-topbar",children:r.jsx(ae,{to:"/",className:`wcr-mb-logo-link${E&&!u?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:zu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("div",{className:`curtain__header wcr-mb-curtain${u?" open":""}`,"aria-hidden":!u,children:r.jsxs("div",{className:"mb wcr-mb-curtain-inner",children:[r.jsxs("div",{children:[r.jsx("div",{className:"wcr-mb-drawer-logo",children:r.jsx(ae,{to:"/",onClick:()=>h(!1),children:r.jsx("img",{src:zu,alt:"Wedding Car Rental Ranchi"})})}),r.jsxs("ul",{className:"wcr-mb-contact-list",children:[r.jsxs("li",{children:[r.jsx(Pu,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{children:[r.jsx(zo,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"tel:+919334224111",children:"+91 93342 24111"})]}),r.jsxs("li",{children:[r.jsx(Ho,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]})]})]}),r.jsx("nav",{"aria-label":"Mobile navigation",children:r.jsx("ul",{className:"wcr-mb-links",children:k1.map(D=>{const _=v(D.to);return r.jsx("li",{children:r.jsx(ae,{to:D.to,onClick:()=>h(!1),style:{color:_?"#c2a05b":"#ffffff"},children:D.label})},D.to)})})})]})}),u?r.jsx("button",{type:"button",className:"cart-button wcr-mb-quick-btn","aria-label":"Open global search",onClick:()=>{h(!1),d()},children:r.jsx(Oo,{size:22,color:"#c2a05b",strokeWidth:2})}):r.jsx("a",{href:g,target:"_blank",rel:"noopener noreferrer",className:"cart-button wcr-mb-quick-btn","aria-label":"Chat on WhatsApp",children:r.jsx(Bo,{size:22,color:"#c2a05b",strokeWidth:1.8})}),r.jsxs("button",{type:"button",className:`nav-button wcr-mb-nav-btn${u?" close":""}`,"aria-label":u?"Close navigation menu":"Open navigation menu","aria-expanded":u,onClick:()=>h(D=>!D),children:[r.jsx("span",{className:"line line__1"}),r.jsx("span",{className:"line line__2"}),r.jsx("span",{className:"line line__3"})]})]})},_1={slug:"audi-a3-cabriolet-red",name:"Audi A3 Cabriolet (Misano Red)",category:"luxury",year:"2019",chauffeurTier:"Open-Top Baraat Specialist",decorStyle:"White Baby’s Breath & Crimson Rose Ribbon",locationHub:"Lalpur, Ranchi",seating:"4 Guests (2+2 Open-Top)",rate:"₹28,000 / 8 hrs",baseRateInr:28e3,coverage:"Ranchi, Patratu Valley, Kanke, Morabadi",plateCode:"JH 01 WR 0018",badgeAccent:"OPEN-TOP CABRIOLET",reviews:[{quote:"With the black soft top folded down, our Patratu Valley pre-wedding shoot and Chanakya BNR baraat entry looked straight out of cinema.",author:"Rohan & Ananya Verma · Lalpur",rating:5},{quote:"The Misano Red paint and brushed-silver windshield frame popped against every marigold garland at Morabadi.",author:"Siddharth & Kavya · Kanke Road",rating:5}],trailerQuoteWords:["OPEN","SKY","CRIMSON","ENTRY"],description:"Finished in Misano Red Pearl Effect with a 2-door silhouette, black acoustic soft top, and signature brushed-silver A-pillar trim. The 8V Audi A3 Cabriolet lowers its roof in 18 seconds at up to 50 km/h—built for open-air groom entries, sunset Vidaai portraits, and Patratu Valley couple drives.",specs:[{label:"Powertrain",value:"1.4L TFSI Turbo · 7-Speed S tronic"},{label:"Roof System",value:"18-Sec Acoustic Black Soft Top"},{label:"Exterior Trim",value:"Misano Red & Brushed-Silver A-Pillar"},{label:"Garland Decor",value:"White Baby’s Breath & Satin Door Bows"},{label:"Cabin Amenity",value:"Dual-Zone Climate & Wind Deflector"}],highlights:[{category:"Open-Top Ceremonies",items:["Baraat Groom Entry","Patratu Valley Couple Drive"]},{category:"Convertible Craft",items:["18-Second Power Soft Top","Brushed-Aluminum Windshield Frame"]},{category:"Photography Ready",items:["Unobstructed 360° Portrait Angles","LED Daytime Running Signatures"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:4e3,extraKmRateInr:140,fuelIncluded:"Included within 80 km Ranchi city & Patratu Valley corridor",chauffeurIncluded:"Uniformed open-top ceremonial chauffeur with roof-operation protocol",floralDecorOptions:{included:"Delicate baby’s breath & crimson rose mirror/door-handle accents (bonnet kept clear for airflow)",customizable:"Custom rear-deck floral trail or monogrammed ribbon crest via partner florist (at actuals)"},convoyPackage:{title:"The Red-Carpet Convertible Duo",composition:"Audi A3 Cabriolet (Misano Red) + 1 Mercedes-Benz E-Class family escort",startingRateInr:62e3,note:"Pairs open-top couple photography with executive family transport across Ranchi venues."}},realEvents:[{id:"a3c-ev-1",title:"Open-Top Baraat Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",caption:"Misano Red Audi A3 Cabriolet staged top-down with brushed-silver A-pillar trim gleaming in afternoon light."},{id:"a3c-ev-2",title:"Patratu Valley Sunset Drive",venue:"Patratu Valley, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a3-cabriolet-red-2.jpg",caption:"Rear three-quarter angle along the hill ascent with wind deflector deployed."},{id:"a3c-ev-3",title:"Crimson Convertible Arrival Reel",venue:"Radisson Blu, Ranchi",kind:"clip",src:"/weddingrental/videos/audi-a3-cabriolet-red.mp4",caption:"Short convertible arrival reel showcasing crimson bodywork and open-top silhouette."}],carPng:"/weddingrental/cars/audi-a3-cabriolet-red.jpg",showcaseImg:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",galleryImages:["/weddingrental/showcase/audi-a3-cabriolet-red.jpg","/weddingrental/showcase/audi-a3-cabriolet-red-2.jpg","/weddingrental/showcase/audi-a3-cabriolet-red-3.jpg"]},H1={slug:"honda-civic-white",name:"Honda Civic (White)",category:"luxury",year:"2010",chauffeurTier:"Ceremonial Executive Chauffeur",decorStyle:"White Jasmine & Crimson Rose Bonnet Spray",locationHub:"Lalpur, Ranchi",seating:"4 Guests",rate:"₹12,000 / 8 hrs",baseRateInr:12e3,coverage:"Ranchi, Kanke, Doranda, Hatia",plateCode:"JH 01 WR 0808",badgeAccent:"TAFFETA WHITE SUNROOF",reviews:[{quote:"The pearl-white Civic looked spotless with fresh mogra garlands for our Lalpur baraat and Tilak ceremony.",author:"Rohit & Ananya Verma · Lalpur",rating:5},{quote:"Smooth i-VTEC ride, chilled cabin, and a punctual uniformed driver who navigated Main Road traffic effortlessly.",author:"Sandeep Tirkey · Doranda",rating:5}],trailerQuoteWords:["CRISP","WHITE","CIVIC","POISE"],description:"Iconic 8th-generation Honda Civic FD sedan finished in Taffeta White with an electric sunroof, dual-zone climate control, and sweeping aerodynamic silhouette. A refined, approachable luxury sedan for Ranchi baraats, ring ceremonies, and bridal Vidaai convoys.",specs:[{label:"Powertrain",value:"1.8L i-VTEC SOHC 16V"},{label:"Chauffeur",value:"Uniformed Ceremonial Driver"},{label:"Garland Decor",value:"Fresh Mogra & Crimson Rose Ribbon"},{label:"Roofline",value:"Electric Tilt & Slide Sunroof"},{label:"Cabin Amenity",value:"Ivory Leatherette & Dual-Zone AC"}],highlights:[{category:"Ranchi Ceremonies",items:["Lalpur & Morabadi Baraats","Ring Ceremony & Vidaai Escort"]},{category:"Protocol & Punctuality",items:["30-Min Early Staging","Ribbon & Garland Ready"]},{category:"Signature Finish",items:["Taffeta White Gloss Polish","Low-Sill Bridal Entry"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:1500,extraKmRateInr:45,fuelIncluded:"Included within 80 km Ranchi city & Lalpur hub limit",chauffeurIncluded:"Uniformed ceremonial chauffeur (fuel & parking included)",floralDecorOptions:{included:"Fresh white jasmine & crimson rose bonnet spray with satin door ribbons",customizable:"Full orchid V-garland & custom couple nameplate via approved florist (at actuals)"},convoyPackage:{title:"The White Sedan Escort",composition:"White Honda Civic lead + 2 matching white sedans for family & groomsmen",startingRateInr:32e3,note:"Coordinated convoy timing, matching floral ribbons & Ranchi venue staging."}},realEvents:[{id:"hcw-ev-1",title:"Sunset Reception Staging",venue:"Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/honda-civic-white.jpg",caption:"Taffeta White 8th-gen Civic FD staged clean for an evening reception arrival."},{id:"hcw-ev-2",title:"Baraat Front Profile",venue:"Lalpur, Ranchi",kind:"photo",src:"/weddingrental/showcase/honda-civic-white-2.jpg",caption:"Crisp front-quarter profile ready for floral bonnet ribbons."},{id:"hcw-ev-3",title:"City Procession Reel",venue:"Main Road, Ranchi",kind:"clip",src:"/weddingrental/videos/honda-civic-white.mp4",caption:"White sedan cruising smoothly through city avenues for wedding arrival."}],carPng:"/weddingrental/cars/honda-civic-white.jpg",showcaseImg:"/weddingrental/showcase/honda-civic-white.jpg",galleryImages:["/weddingrental/showcase/honda-civic-white.jpg","/weddingrental/showcase/honda-civic-white-2.jpg","/weddingrental/showcase/honda-civic-white-3.jpg","/weddingrental/showcase/honda-civic-white-4.jpg"]},B1={slug:"mercedes-e-class-white",name:"Mercedes-Benz E-Class",category:"luxury",year:"2015",chauffeurTier:"Executive Ceremonial Chauffeur",decorStyle:"Ivory Rose & White Orchid Bonnet Spray",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹18,000 / 8 hrs",baseRateInr:18e3,coverage:"Ranchi, Hatia, Namkum, Patratu Valley",plateCode:"JH 01 WR 2120",badgeAccent:"POLAR WHITE W212",reviews:[{quote:"The Polar White E-Class looked timeless outside Radisson Blu Ranchi—our floral bonnet spray popped against the two-slat sport grille.",author:"Rohan & Ananya Verma · Kanke Road",rating:5},{quote:"Spotless cabin, punctual uniformed chauffeur, and a smooth, quiet ride for our daughter’s Vidaai from Chanakya BNR.",author:"Prakash Narayan Sinha · Morabadi",rating:5}],trailerQuoteWords:["POLAR","WHITE","CEREMONIAL","POISE"],description:"Facelifted W212 Mercedes-Benz E-Class finished in Polar White with panoramic sunroof, LED Intelligent Light System, and the signature two-slat sport grille. Tailored for Ranchi baraat processions, hotel portico arrivals, and serene Vidaai departures.",specs:[{label:"Powertrain",value:"2.1L Turbocharged Diesel · 7G-TRONIC"},{label:"Chauffeur",value:"Uniformed Ceremonial Specialist"},{label:"Garland Decor",value:"Ivory Rose & White Orchid Bonnet Spray"},{label:"Roof & Grille",value:"Electric Sunroof & Two-Slat Sport Grille"},{label:"Cabin Amenity",value:"Artico Tan/Black Lounge & 3-Zone Climate"}],highlights:[{category:"Preferred Ranchi Venues",items:["Radisson Blu Main Portico","Chanakya BNR & Capitol Hill"]},{category:"Bridal & Groom Comfort",items:["Wide-Opening Rear Doors","Plush Acoustic Cabin Isolation"]},{category:"Baraat & Vidaai Ready",items:["30-Min Early Venue Staging","Fresh Floral Ribbon Anchors"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:2500,extraKmRateInr:95,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Uniformed ceremonial chauffeur with protocol & umbrella escort",floralDecorOptions:{included:"Fresh ivory rose & white orchid bonnet spray with satin door ribbons",customizable:"Custom marigold-and-jasmine baraat garland or pastel floral theme (at actuals)"},convoyPackage:{title:"The White Executive Convoy",composition:"White Mercedes-Benz E-Class bridal lead + White Honda Civic & Toyota Innova Crysta family escorts",startingRateInr:36e3,note:"Coordinated all-white arrival across Ranchi venues with synchronized route timing."}},realEvents:[{id:"eclass-ev-1",title:"Grand Portico Arrival",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-e-class-white.jpg",caption:"Polar White W212 E-Class staged for a sunlit bridal portico arrival."},{id:"eclass-ev-2",title:"Afternoon Baraat Lineup",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-e-class-white-3.jpg",caption:"Sunroof & two-slat sport grille detailing ready for floral garland dressing."},{id:"eclass-ev-3",title:"Chauffeur Drive Reel",venue:"Patratu Valley Approach, Ranchi",kind:"clip",src:"/weddingrental/videos/mercedes-e-class-white.mp4",caption:"Smooth chauffeur-driven cruise reel from the Mercedes-Benz cockpit."}],carPng:"/weddingrental/cars/mercedes-e-class-white.jpg",showcaseImg:"/weddingrental/showcase/mercedes-e-class-white.jpg",galleryImages:["/weddingrental/showcase/mercedes-e-class-white.jpg","/weddingrental/showcase/mercedes-e-class-white-2.jpg","/weddingrental/showcase/mercedes-e-class-white-3.jpg"]},L1={slug:"toyota-innova-crysta-white",name:"Toyota Innova Crysta (White)",category:"luxury",year:"2024",chauffeurTier:"Executive Family & Baraat Chauffeur",decorStyle:"Pearl Jasmine & Ivory Satin Ribbon",locationHub:"Kanke Road, Ranchi",seating:"7 Guests (Captain Seats)",rate:"₹14,500 / 8 hrs",baseRateInr:14500,coverage:"Ranchi, Patratu Valley, Ormanjhi, Namkum",plateCode:"JH 01 WR 0240",badgeAccent:"EXECUTIVE BARAAT MPV",reviews:[{quote:"Our elders and outstation guests travelled from Birsa Munda Airport to Chanakya BNR in total comfort — spotless Pearl White finish and punctual to the minute.",author:"Anirudh & Shreya Verma · Kanke Road",rating:5},{quote:"Plush captain seats kept everyone fresh through the entire Patratu Valley pre-wedding shoot and evening reception.",author:"Prashant Tiwary · Bariatu",rating:5}],trailerQuoteWords:["GRACE","FOR","EVERY","GUEST"],description:"Finished in Super White with a bold chrome-slat grille and silver roof rails, our Toyota Innova Crysta 2.4 Z is Ranchi’s most trusted luxury MPV for VIP family transfers, bridal party convoys, and airport-to-venue hospitality.",specs:[{label:"Powertrain",value:"2.4L Turbo Diesel · Smooth Highway Torque"},{label:"Seating Layout",value:"7-Seater with 2nd-Row Plush Captain Chairs"},{label:"Chauffeur",value:"Uniformed Ceremonial Route Specialist"},{label:"Garland Decor",value:"Fresh Jasmine & Ivory Satin Door Ribbons"},{label:"Cabin Amenity",value:"Dual-Zone Rear AC, Ambient Cabin & Chilled Water"}],highlights:[{category:"Ranchi Wedding Hospitality",items:["Birsa Munda Airport VIP Pickups","Chanakya BNR & Radisson Blu Convoy Support"]},{category:"Family Comfort & Space",items:["Wide-Opening Rear Doors for Lehengas","Generous Trousseau & Luggage Bay"]},{category:"Signature Finish",items:["Chrome-Slat Grille & Silver Roof Rails","Zero-Clutter Discreet Ceremonial Prep"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:1500,extraKmRateInr:32,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Uniformed executive wedding chauffeur (fuel & highway tolls within Ranchi included)",floralDecorOptions:{included:"Fresh pearl jasmine bonnet accent & ivory satin door ribbons",customizable:"Full marigold-rose garland or matching convoy ribbon set via approved florist (at actuals)"},convoyPackage:{title:"The Royal Family Escort Trio",composition:"3x Pearl White Toyota Innova Crysta 2.4 Z synchronized guest & family fleet",startingRateInr:39e3,note:"Coordinated airport-to-hotel shuttles and synchronized baraat arrival across Ranchi."}},realEvents:[{id:"ticw-ev-1",title:"VIP Family Convoy Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",caption:"Super White Innova Crysta 2.4 Z staged in front-quarter profile for bridal family arrival."},{id:"ticw-ev-2",title:"Side-Profile Ceremonial Lineup",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/toyota-innova-crysta-white-2.jpg",caption:"Silver roof rails, chrome beltline, and wide rear access ready for grand wedding attire."},{id:"ticw-ev-3",title:"Golden-Hour Convoy Rolling Clip",venue:"Patratu Valley & Kanke Road, Ranchi",kind:"clip",src:"/weddingrental/videos/toyota-innova-crysta-white.mp4",caption:"Smooth sunset rolling footage showcasing white luxury escort presence en route to the venue."}],carPng:"/weddingrental/cars/toyota-innova-crysta-white.jpg",showcaseImg:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",galleryImages:["/weddingrental/showcase/toyota-innova-crysta-white.jpg","/weddingrental/showcase/toyota-innova-crysta-white-2.jpg","/weddingrental/showcase/toyota-innova-crysta-white-3.jpg"]},U1={slug:"vintage-open-tourer-red",name:"1934 Crimson & Silver Open-Top Tourer",category:"vintage",year:"1934",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Crimson Rose, Ivory Satin & Brass-Lamp Garland",locationHub:"Kanke Road, Ranchi",seating:"3 Guests",rate:"₹65,000 / 6 hrs",baseRateInr:65e3,coverage:"Ranchi City, Morabadi, Kanke & Patratu Estates",plateCode:"JH 01 WR 1934",badgeAccent:"CRIMSON HERITAGE ROADSTER",reviews:[{quote:"The crimson coachwork, chrome radiator grille, and tan convertible top stole every frame of our Chanakya BNR baraat.",author:"Raghav & Ananya Verma · Kanke Road",rating:5},{quote:"Open-top sightlines made the groom’s entry unforgettable, and the wire-spoked wheels looked straight out of a 1930s film.",author:"Devendra Singh · Morabadi",rating:5}],trailerQuoteWords:["CRIMSON","CHROME","OPEN","GRANDEUR"],description:"Coachbuilt 1930s-era open-top vintage roadster finished in deep crimson red with brushed silver trim, a vertical chrome waterfall grille, whitewall wire-spoked wheels, and a tan folding soft top. Staged via flatbed for grand Ranchi baraat processions and golden-hour couple portraits.",specs:[{label:"Powertrain",value:"5.0L Straight-Eight Heritage Tourer"},{label:"Exterior",value:"Crimson Red & Silver Chrome Trim"},{label:"Soft Top",value:"Hand-Stitched Tan Canvas Canopy"},{label:"Garland Decor",value:"Fresh Crimson Rose & Ivory Silk Ribbon"},{label:"Transport",value:"Flatbed Staged to Venue Portico"}],highlights:[{category:"Coachwork Presence",items:["Crimson & Chrome Two-Tone Finish","Whitewall Wire-Spoked Wheels"]},{category:"Baraat Theatre",items:["Full Open-Top Canopy Sightlines","Dual Brass Trumpet Horns"]},{category:"Concierge Care",items:["Turbaned Heritage Chauffeur","Dedicated Mechanical Attendant"]}],packageBreakdown:{baseDurationKm:"6 hrs / 30 km (Local Baraat & Venue)",extraHourRateInr:1e4,extraKmRateInr:350,fuelIncluded:"Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)",chauffeurIncluded:"Turbaned heritage concours chauffeur + dedicated mechanical attendant",floralDecorOptions:{included:"Fresh crimson rose & marigold grille garland with paint-safe cotton ties",customizable:"Tan-and-ivory silk bonnet ribbons or rose-petal aisle staging (no adhesive tape on lacquer)"},convoyPackage:{title:"The Crimson Heritage & Modern Vidaai Pair",composition:"1934 Crimson & Silver Open-Top Tourer (baraat) + Mercedes-Benz E-Class (AC vidaai)",startingRateInr:112e3,note:"Combines open-top vintage baraat drama with whisper-quiet air-conditioned luxury for the late-night vidaai."}},realEvents:[{id:"votr-ev-1",title:"Crimson Roadster Baraat Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",caption:"Bright crimson body and silver chrome grille staged 40 minutes early beneath the portico."},{id:"votr-ev-2",title:"Chrome Grille & Whitewall Detail",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/vintage-open-tourer-red-2.jpg",caption:"Polished twin headlamps and vintage radiator crest ready for pre-baraat couple portraits."},{id:"votr-ev-3",title:"Open-Top Convertible Entry Reel",venue:"Radisson Blu, Ranchi",kind:"clip",src:"/weddingrental/videos/vintage-open-tourer-red.mp4",caption:"Rolling open-top red convertible arrival clip for wedding highlight reels."}],carPng:"/weddingrental/cars/vintage-open-tourer-red.jpg",showcaseImg:"/weddingrental/showcase/vintage-open-tourer-red.jpg",galleryImages:["/weddingrental/showcase/vintage-open-tourer-red.jpg","/weddingrental/showcase/vintage-open-tourer-red-2.jpg","/weddingrental/showcase/vintage-open-tourer-red-3.jpg"]},_g=[B1,_1,H1,L1],Hg=[U1],it=[..._g,...Hg];function Bg(o){return it.find(c=>c.slug===o)}function q1(o){const c=it.findIndex(d=>d.slug===o);return c===-1?it[0]:it[(c+1)%it.length]}const V1=[{label:"All Wedding Cars (5)",to:"/fleet",keywords:"fleet all cars luxury vintage collection"},{label:"Royal Luxury Fleet",to:"/fleet",keywords:"luxury modern chauffeur sedan mpv convertible"},{label:"Heritage Vintage Fleet",to:"/vintage",keywords:"vintage classic heritage retro baraat"},{label:"Vintage Tourer",to:"/fleet?brand=Open-Top%20Tourer",keywords:"vintage open top tourer crimson red roadster"},{label:"Mercedes-Benz",to:"/fleet?brand=Mercedes-Benz",keywords:"mercedes benz e-class white sedan"},{label:"Audi Cabriolet",to:"/fleet?brand=Audi",keywords:"audi a3 cabriolet red convertible"},{label:"Honda Civic",to:"/fleet?brand=Honda",keywords:"honda civic white sedan"},{label:"Toyota Innova Crysta",to:"/fleet?brand=Toyota",keywords:"toyota innova crysta white mpv"},{label:"Convoy & Decor",to:"/convoy",keywords:"convoy decor flowers ribbon baraat escort"}],I1=["Vintage Tourer","Mercedes-Benz","Audi A3","Innova Crysta","Radisson Blu","Chanakya BNR"],Y1=({isOpen:o,onClose:c})=>{const[d,u]=x.useState(""),h=x.useRef(null);x.useEffect(()=>{if(!o)return;const v=document.body.style.overflow;document.body.style.overflow="hidden";const S=window.setTimeout(()=>{var R;(R=h.current)==null||R.focus()},180),z=R=>{R.key==="Escape"&&c()};return window.addEventListener("keydown",z),()=>{document.body.style.overflow=v,window.clearTimeout(S),window.removeEventListener("keydown",z)}},[o,c]);const m=d.trim().toLowerCase(),g=x.useMemo(()=>{if(!m)return{cars:[],collections:[],venues:[],faqs:[],total:0};const v=it.filter(E=>[E.name,E.slug,E.category,E.year,E.locationHub,E.decorStyle,E.badgeAccent,E.description,E.rate,E.coverage].join(" ").toLowerCase().includes(m)),S=V1.filter(E=>E.label.toLowerCase().includes(m)||E.keywords.toLowerCase().includes(m)),R=[...Ut.venues.map(E=>({label:E,meta:"Ranchi Flagship Venue",to:"/venues"})),{label:"Hotel Capitol Hill",meta:"Ranchi Venue",to:"/venues"},{label:"Gymkhana Club Ranchi",meta:"Ranchi Venue",to:"/venues"},{label:"Patratu Lake Resort",meta:"Destination Venue",to:"/venues"},...vn.outstation.map(E=>({label:E,meta:"Outstation Coverage",to:"/events"}))].filter(E=>E.label.toLowerCase().includes(m)||E.meta.toLowerCase().includes(m)),p=Il.filter(E=>E.question.toLowerCase().includes(m)||E.answer.toLowerCase().includes(m));return{cars:v,collections:S,venues:R,faqs:p,total:v.length+S.length+R.length+p.length}},[m]);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:`global-search wcr-global-search${o?" active":""}`,role:"dialog","aria-modal":"true","aria-label":"Global Fleet and Venue Search","aria-hidden":!o,children:[r.jsx("button",{type:"button",className:"close wcr-gs-close","aria-label":"Close search overlay",onClick:c,children:r.jsx(Sa,{size:36,strokeWidth:1.6})}),r.jsxs("div",{className:`wrapper wcr-gs-inner${m?" match has-query":""}`,children:[r.jsxs("div",{className:"input-wrapper wcr-gs-input-row",children:[r.jsx(Oo,{size:26,strokeWidth:2,color:"#ffffff","aria-hidden":"true"}),r.jsx("input",{ref:h,type:"text",className:"wcr-gs-input",value:d,onChange:v=>u(v.target.value),placeholder:"Search fleet, marques, Ranchi venues, FAQ...","aria-label":"Search fleet, marques, Ranchi venues, and FAQ"}),d&&r.jsx("button",{type:"button",className:"clear wcr-gs-clear","aria-label":"Clear search query",onClick:()=>{var v;u(""),(v=h.current)==null||v.focus()},children:r.jsx(Sa,{size:14,strokeWidth:2.4})})]}),!m&&r.jsx("div",{className:"wcr-gs-chips","aria-label":"Popular searches",children:I1.map(v=>r.jsx("button",{type:"button",className:"wcr-gs-chip",onClick:()=>{var S;u(v),(S=h.current)==null||S.focus()},children:v},v))}),m&&r.jsx("div",{className:"results wcr-gs-results",children:g.total===0?r.jsxs("div",{style:{textAlign:"center",padding:"24px 0"},children:[r.jsxs("h4",{style:{color:"#133922",fontFamily:"'DINBoldCondensed', sans-serif",fontSize:"1.6rem",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"12px"},children:["No direct matches for “",d.trim(),"”"]}),r.jsx("p",{style:{color:"#ffffff",marginBottom:"24px"},children:"Explore our complete chauffeur-driven fleet or contact our Ranchi concierge directly."}),r.jsxs(ae,{to:"/fleet",className:"wcr-gs-link",onClick:c,style:{display:"inline-flex"},children:[r.jsx("strong",{children:"Browse Full Wedding Fleet"}),r.jsx("span",{children:"12 Luxury & Vintage Cars"})]})]}):r.jsxs(r.Fragment,{children:[g.cars.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsxs("h4",{children:["Wedding Fleet (",g.cars.length,")"]}),r.jsx("ul",{className:"wcr-gs-list",children:g.cars.map(v=>r.jsx("li",{children:r.jsxs(ae,{to:`/car/${v.slug}`,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:v.name}),r.jsxs("span",{children:[v.year," · ",v.rate]})]})},v.slug))})]}),g.collections.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Collections & Marques"}),r.jsx("ul",{className:"wcr-gs-list",children:g.collections.map(v=>r.jsx("li",{children:r.jsxs(ae,{to:v.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:v.label}),r.jsx("span",{children:"Explore Collection"})]})},v.label))})]}),g.venues.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Ranchi Venues & Coverage"}),r.jsx("ul",{className:"wcr-gs-list",children:g.venues.map(v=>r.jsx("li",{children:r.jsxs(ae,{to:v.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:v.label}),r.jsx("span",{children:v.meta})]})},`${v.label}-${v.meta}`))})]}),g.faqs.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"FAQ & Policies"}),r.jsx("ul",{className:"wcr-gs-list",children:g.faqs.map(v=>r.jsx("li",{children:r.jsxs(ae,{to:"/faq",className:"wcr-gs-link",onClick:c,style:{maxWidth:"340px"},children:[r.jsx("strong",{children:v.question}),r.jsx("span",{children:"Read full policy answer"})]})},v.id))})]})]})})]})]})]})},Na="/weddingrental/",lt={company:"WEDDING CAR RENTAL RANCHI",address:"Kanke Road, Ranchi 834008, Jharkhand",phone:"+91 93342 24111",phoneHref:"tel:+919334224111",email:"concierge@weddingcarranchi.in",regNote:"EST. 2002 · 1,400+ WEDDINGS",hoursWeekday:"Mon – Sun: 08:00 – 21:00",hoursPeak:"Peak Lagan Season: 24/7 Dispatch",hoursNote:"Advance showroom viewings at Kanke Road by appointment."},Xp=[{name:"Vintage Tourer",brandFilter:"Open-Top Tourer",subtitle:"1934 Crimson & Silver Roadster"},{name:"Mercedes-Benz",brandFilter:"Mercedes-Benz",subtitle:"E-Class Polar White"},{name:"Audi",brandFilter:"Audi",subtitle:"A3 Cabriolet Misano Red"},{name:"Honda",brandFilter:"Honda",subtitle:"Civic Taffeta White"},{name:"Toyota",brandFilter:"Toyota",subtitle:"Innova Crysta White"}],Qp=[{src:`${Na}showcase/vintage-open-tourer-red.jpg`,title:"Crimson Heritage Baraat",subtitle:"1934 Open-Top Tourer · Chanakya BNR"},{src:`${Na}showcase/mercedes-e-class-white.jpg`,title:"Polar White Executive Poise",subtitle:"Mercedes-Benz E-Class · Radisson Blu"},{src:`${Na}showcase/audi-a3-cabriolet-red.jpg`,title:"Open-Sky Evening Theatre",subtitle:"Misano Red A3 Cabriolet · Patratu Valley"},{src:`${Na}showcase/honda-civic-white.jpg`,title:"Crisp Ceremonial Arrivals",subtitle:"Taffeta White Civic · Capitol Hill"},{src:`${Na}showcase/toyota-innova-crysta-white.jpg`,title:"VIP Family & Elder Comfort",subtitle:"Super White Innova Crysta · Kanke Road"}],Lg=[{name:"Radisson Blu Ranchi",category:"Preferred Venue",description:"Synchronized porte-cochère staging and valet coordination for 400+ guest receptions.",slug:"radisson-blu-ranchi"},{name:"Chanakya BNR Hotel",category:"Preferred Venue",description:"Heritage driveway choreography for Mercedes-Benz, Audi Cabriolet, and vintage open-top baraats.",slug:"chanakya-bnr-hotel"},{name:"Capitol Hill",category:"Preferred Venue",description:"Timed evening arrivals beneath the main portico with discreet waiting bays for standby units.",slug:"capitol-hill"},{name:"Kanke Road Estates",category:"Private Estates",description:"Direct dispatch from our flagship Kanke Road garage to Jade Square and private farmhouse lawns.",slug:"kanke-road-estates"},{name:"Morabadi Ground",category:"Grand Lawns",description:"Full multi-car convoy pacing and route-pilot escort across Ranchi’s largest wedding venues.",slug:"morabadi-ground"},{name:"Chauffeur Atelier",category:"Service Division",description:"In-house grooming and ceremonial etiquette academy for tuxedoed and turbaned protocol drivers.",slug:"chauffeur-atelier"},{name:"Floral & Ribbon Studio",category:"Service Division",description:"Paint-safe orchid, jasmine, and marigold bonnet styling using cotton ties and padded mounts.",slug:"floral-ribbon-studio"},{name:"Standby Backup Unit",category:"Service Division",description:"Dedicated peak-lagan reserve vehicle stationed in Ranchi so no muhurat window is ever missed.",slug:"standby-backup-unit"},{name:"Outstation Concierge",category:"Service Division",description:"Transparent highway dispatch and flatbed vintage transport to Jamshedpur, Dhanbad, and Bokaro.",slug:"outstation-concierge"},{name:"Heritage Restoration",category:"Service Division",description:"Concours-level mechanical care, brass polishing, and pre-event cooling checks for classics.",slug:"heritage-restoration"},{name:"Baraat Escort Fleet",category:"Service Division",description:"Matched Mercedes-Benz, Honda Civic, and Toyota Innova Crysta support vehicles coordinated with band timing.",slug:"baraat-escort-fleet"},{name:"VIP Airport Transfers",category:"Service Division",description:"Birsa Munda Airport tarmac-to-hotel pickups for bridal families, dignitaries, and outstation guests.",slug:"vip-airport-transfers"}],Ou=[{id:"story-chanakya-vintage",year:"2025",title:"Crimson Chrome Arrival Beneath the Portico",venue:"Chanakya BNR Hotel, Ranchi",carName:"1934 Crimson & Silver Open-Top Tourer",excerpt:"Dressed in fresh crimson roses and ivory satin, our open-top vintage roadster arrived 40 minutes early for Raghav and Ananya’s twilight baraat.",image:`${Na}showcase/vintage-open-tourer-red.jpg`},{id:"story-patratu-a3",year:"2025",title:"Open-Sky Sunset Over the Patratu Ridge",venue:"Patratu Lake Resort",carName:"Audi A3 Cabriolet (Misano Red)",excerpt:"With the acoustic soft top folded down, the Misano Red A3 Cabriolet glided along Patratu Valley for golden-hour couple portraits.",image:`${Na}showcase/audi-a3-cabriolet-red.jpg`},{id:"story-radisson-eclass",year:"2024",title:"Polar White Poise at Radisson Blu",venue:"Radisson Blu, Ranchi",carName:"Mercedes-Benz E-Class",excerpt:"Finished in Polar White with fresh orchid bonnet sprays, the W212 E-Class anchored a serene midnight Vidaai from the main portico.",image:`${Na}showcase/mercedes-e-class-white.jpg`},{id:"story-capitol-civic",year:"2024",title:"Crisp Taffeta White Reception Arrival",venue:"Hotel Capitol Hill, Ranchi",carName:"Honda Civic (White)",excerpt:"Paired with fresh mogra garlands and a uniformed ceremonial driver, our Taffeta White Civic delivered effortless Lalpur-to-Main Road poise.",image:`${Na}showcase/honda-civic-white.jpg`},{id:"story-kanke-innova",year:"2024",title:"VIP Family & Elder Comfort on Kanke Road",venue:"Kanke Road Estates, Ranchi",carName:"Toyota Innova Crysta (White)",excerpt:"Captain-chair comfort and coordinated airport-to-estate shuttles kept parents and outstation elders fresh through every wedding ritual.",image:`${Na}showcase/toyota-innova-crysta-white.jpg`}],ht={url:"https://www.weddingcarrentalranchi.com",name:"Wedding Car Rental Ranchi",telephone:"+919334224111",email:lt.email,foundingYear:"2002",priceRange:"₹12,000 – ₹65,000+",address:{streetAddress:"Kanke Road",addressLocality:"Ranchi",addressRegion:"JH",postalCode:"834008",addressCountry:"IN"},geo:{latitude:"23.3958",longitude:"85.3248"},defaultImage:"https://www.weddingcarrentalranchi.com/showcase/vintage-open-tourer-red.jpg"};function Yl(o){if(!o||o==="/")return`${ht.url}/`;const c=o.startsWith("/")?o:`/${o}`;return`${ht.url}${c}`}const G1={"/":{title:"Wedding Car Rental Ranchi — Luxury & Vintage Chauffeur Fleet (From ₹12,000)",description:"Chauffeur-driven luxury & 1934 vintage wedding cars in Ranchi since 2002. Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic & Innova Crysta for Baraat & Vidaai. Call +91 93342 24111.",keywords:"wedding car rental ranchi, luxury wedding car ranchi, vintage car rental ranchi, baraat car hire ranchi, mercedes wedding car ranchi, audi cabriolet wedding ranchi",canonicalPath:"/",breadcrumbs:[{name:"Home",path:"/"}]},"/fleet":{title:"Wedding Car Fleet in Ranchi — Mercedes, Audi, Civic & Vintage | WCR Ranchi",description:"Browse our chauffeur-driven wedding fleet in Ranchi: Mercedes-Benz E-Class (₹18,000), Audi A3 Cabriolet (₹28,000), 1934 Open-Top Tourer (₹65,000), Honda Civic & Innova Crysta.",keywords:"wedding car fleet ranchi, luxury car hire ranchi price, mercedes e class wedding ranchi, audi a3 cabriolet ranchi, innova crysta wedding ranchi",canonicalPath:"/fleet",breadcrumbs:[{name:"Home",path:"/"},{name:"Wedding Fleet",path:"/fleet"}]},"/vintage":{title:"Vintage Wedding Car Rental in Ranchi — 1934 Open-Top Tourer | WCR Ranchi",description:"Book our 1934 Crimson & Silver Open-Top Tourer for royal Baraat entries and pre-wedding shoots in Ranchi. Flatbed-staged with uniformed chauffeur & floral styling. ₹65,000 / 6 hrs.",keywords:"vintage wedding car ranchi, 1934 vintage car rental ranchi, open top baraat car ranchi, royal wedding car jharkhand",canonicalPath:"/vintage",breadcrumbs:[{name:"Home",path:"/"},{name:"Vintage Collection",path:"/vintage"}]},"/convoy":{title:"Wedding Convoy & Baraat Escort Packages in Ranchi | WCR Ranchi",description:"Coordinated multi-car wedding convoys in Ranchi: Crimson Heritage Convoy, White Executive Convoy, Red Carpet Convertible Duo & Royal Family Escort Trios.",keywords:"wedding convoy ranchi, baraat car convoy jharkhand, multi car wedding rental ranchi, vip family escort cars ranchi",canonicalPath:"/convoy",breadcrumbs:[{name:"Home",path:"/"},{name:"Convoy Packages",path:"/convoy"}]},"/events":{title:"Baraat, Vidaai & Pre-Wedding Car Packages in Ranchi | WCR Ranchi",description:"Curated chauffeur-driven wedding car packages for Baraat grand entries, Bridal Vidaai, pre-wedding cinema shoots at Patratu Valley, and VIP airport transfers in Ranchi.",keywords:"baraat car rental ranchi, vidaai car hire ranchi, pre wedding shoot car ranchi, birsa munda airport wedding transfer",canonicalPath:"/events",breadcrumbs:[{name:"Home",path:"/"},{name:"Events & Occasions",path:"/events"}]},"/venues":{title:"Ranchi Wedding Venues We Serve — Radisson Blu, Chanakya BNR & Kanke Road",description:"Seamless porte-cochère & baraat logistics at Radisson Blu Ranchi, Chanakya BNR, Capitol Hill, Kanke Road estates & Morabadi, plus outstation weddings across Jharkhand.",keywords:"radisson blu ranchi wedding car, chanakya bnr wedding car, kanke road wedding car rental, jharkhand outstation wedding car",canonicalPath:"/venues",breadcrumbs:[{name:"Home",path:"/"},{name:"Venues & Coverage",path:"/venues"}]},"/stories":{title:"Real Ranchi Wedding Stories & Baraat Chronicles | WCR Ranchi",description:"Explore real Ranchi & Patratu Valley wedding dispatches featuring our 1934 Open-Top Tourer, Mercedes-Benz E-Class, Audi A3 Cabriolet, and executive fleet.",keywords:"ranchi wedding car reviews, real baraat stories ranchi, luxury wedding fleet showcase jharkhand",canonicalPath:"/stories",breadcrumbs:[{name:"Home",path:"/"},{name:"Wedding Stories",path:"/stories"}]},"/about":{title:"About Wedding Car Rental Ranchi — Serving Jharkhand Since 2002",description:"Operating on Kanke Road, Ranchi since 2002 with 1,400+ weddings served. Learn about our standby backup guarantee, paint-safe floral studio & white-glove chauffeurs.",keywords:"about wedding car rental ranchi, kanke road wedding cars, trusted wedding car hire ranchi",canonicalPath:"/about",breadcrumbs:[{name:"Home",path:"/"},{name:"About Us",path:"/about"}]},"/faq":{title:"Wedding Car Rental Ranchi FAQ — Deposits, Overtime, Decor & Chauffeurs",description:"Answers to common questions on booking deposits, muhurat grace periods, paint-safe floral decoration rules, cancellation policy, and vintage car staging in Ranchi.",keywords:"wedding car rental faq ranchi, wedding car deposit policy, baraat car decoration rules",canonicalPath:"/faq",breadcrumbs:[{name:"Home",path:"/"},{name:"FAQ",path:"/faq"}]},"/contact":{title:"Book Wedding Car in Ranchi — Call +91 93342 24111 | WCR Ranchi",description:"Reserve your luxury or vintage wedding car in Ranchi. Visit Kanke Road, Ranchi 834008, call +91 93342 24111, or message WhatsApp concierge for instant lagan date availability.",keywords:"book wedding car ranchi, wedding car rental ranchi phone number, kanke road car rental contact",canonicalPath:"/contact",breadcrumbs:[{name:"Home",path:"/"},{name:"Contact & Booking",path:"/contact"}]},"/legal/terms":{title:"Terms & Booking Policies — Wedding Car Rental Ranchi",description:"Booking deposit, overtime billing, cancellation, and chauffeur terms for Wedding Car Rental Ranchi.",keywords:"wedding car rental terms ranchi, booking policy",canonicalPath:"/legal/terms",breadcrumbs:[{name:"Home",path:"/"},{name:"Terms & Policies",path:"/legal/terms"}]},"/legal/privacy":{title:"Privacy Policy — Wedding Car Rental Ranchi",description:"How Wedding Car Rental Ranchi handles inquiry details, wedding dates, and guest privacy.",keywords:"privacy policy wedding car rental ranchi",canonicalPath:"/legal/privacy",breadcrumbs:[{name:"Home",path:"/"},{name:"Privacy Policy",path:"/legal/privacy"}]},"/legal/consent":{title:"Inquiry Consent — Wedding Car Rental Ranchi",description:"Communication and WhatsApp concierge consent details for Wedding Car Rental Ranchi.",keywords:"inquiry consent wedding car rental ranchi",canonicalPath:"/legal/consent",breadcrumbs:[{name:"Home",path:"/"},{name:"Inquiry Consent",path:"/legal/consent"}]},"/legal/sitemap":{title:"HTML Sitemap — Wedding Car Rental Ranchi",description:"Complete directory of wedding car pages, fleet vehicles, convoy packages, and venue guides in Ranchi.",keywords:"sitemap wedding car rental ranchi",canonicalPath:"/legal/sitemap",breadcrumbs:[{name:"Home",path:"/"},{name:"Sitemap",path:"/legal/sitemap"}]},"/legal/hours":{title:"Opening Hours & Lagan Dispatch — Wedding Car Rental Ranchi",description:"Showroom appointment hours at Kanke Road, Ranchi and 24/7 peak lagan season dispatch schedule.",keywords:"opening hours wedding car rental ranchi",canonicalPath:"/legal/hours",breadcrumbs:[{name:"Home",path:"/"},{name:"Opening Hours",path:"/legal/hours"}]}};function X1(o){const c=`/car/${o.slug}`;return{title:`${o.name} Wedding Car Rental in Ranchi (${o.rate}) | WCR Ranchi`,description:`Rent ${o.name} with chauffeur & floral styling in Ranchi for ${o.rate}. ${o.seating}, ${o.coverage}. Book now at +91 93342 24111.`,keywords:`${o.name.toLowerCase()} wedding car ranchi, ${o.name.toLowerCase()} rental ranchi, wedding car hire ranchi`,canonicalPath:c,image:`${ht.url}/${o.showcaseImg.replace(/^\//,"")}`,breadcrumbs:[{name:"Home",path:"/"},{name:"Fleet",path:"/fleet"},{name:o.name,path:c}]}}function Du(){return{"@context":"https://schema.org","@type":["AutoRental","LocalBusiness"],"@id":`${ht.url}/#business`,name:ht.name,url:`${ht.url}/`,telephone:ht.telephone,email:ht.email,foundingDate:ht.foundingYear,priceRange:ht.priceRange,currenciesAccepted:"INR",paymentAccepted:"UPI, Bank Transfer, Cash",image:ht.defaultImage,description:"Chauffeur-driven luxury and 1934 heritage vintage wedding car rentals in Ranchi and across Jharkhand since 2002.",address:{"@type":"PostalAddress",...ht.address},geo:{"@type":"GeoCoordinates",latitude:ht.geo.latitude,longitude:ht.geo.longitude},areaServed:[{"@type":"City",name:"Ranchi"},...vn.outstation.map(o=>({"@type":"City",name:o})),{"@type":"State",name:"Jharkhand"}],openingHoursSpecification:[{"@type":"OpeningHoursSpecification",dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],opens:"08:00",closes:"21:00"}],hasOfferCatalog:{"@type":"OfferCatalog",name:"Ranchi Wedding Car Fleet",itemListElement:it.map(o=>({"@type":"Offer",name:o.name,url:Yl(`/car/${o.slug}`),priceCurrency:"INR",price:o.baseRateInr,availability:"https://schema.org/InStock"}))}}}function Kp(o){return{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:o.map((c,d)=>({"@type":"ListItem",position:d+1,name:c.name,item:Yl(c.path)}))}}function Q1(o){return{"@context":"https://schema.org","@type":"Service",name:o.name,description:o.description,url:Yl(o.path),provider:{"@id":`${ht.url}/#business`},areaServed:[{"@type":"City",name:"Ranchi"},...vn.outstation.map(c=>({"@type":"City",name:c}))]}}function K1(o){return{"@context":"https://schema.org","@type":"Product",name:`${o.name} — Chauffeur-Driven Wedding Rental`,description:o.description,image:`${ht.url}/${o.showcaseImg.replace(/^\//,"")}`,url:Yl(`/car/${o.slug}`),brand:{"@type":"Brand",name:o.name.split(" ")[0]},offers:{"@type":"Offer",url:Yl(`/car/${o.slug}`),priceCurrency:"INR",price:o.baseRateInr,availability:"https://schema.org/InStock",areaServed:{"@type":"City",name:"Ranchi"}}}}function Z1(){return{"@context":"https://schema.org","@type":"FAQPage",mainEntity:Il.map(o=>({"@type":"Question",name:o.question,acceptedAnswer:{"@type":"Answer",text:o.answer}}))}}function na(o,c,d){let u=document.head.querySelector(`meta[${o}="${c}"]`);u||(u=document.createElement("meta"),u.setAttribute(o,c),document.head.appendChild(u)),u.setAttribute("content",d)}function $1(o){let c=document.head.querySelector('link[rel="canonical"]');c||(c=document.createElement("link"),c.setAttribute("rel","canonical"),document.head.appendChild(c)),c.setAttribute("href",o)}function F1(o){if(o.startsWith("/car/")){const d=o.slice(5),u=Bg(d);if(u){const h=X1(u),m=[Du(),K1(u)];return h.breadcrumbs&&m.push(Kp(h.breadcrumbs)),{meta:h,schemas:m}}}const c=G1[o];if(c){const d=[Du()];return c.breadcrumbs&&d.push(Kp(c.breadcrumbs)),o==="/faq"&&d.push(Z1()),(o==="/convoy"||o==="/events"||o==="/venues")&&d.push(Q1({name:c.title,description:c.description,path:o})),{meta:c,schemas:d}}return{meta:{title:"Page Not Found — Wedding Car Rental Ranchi",description:"Explore our chauffeur-driven luxury and vintage wedding car fleet in Ranchi.",keywords:"wedding car rental ranchi",canonicalPath:o,noindex:!0},schemas:[Du()]}}const W1=()=>{const{pathname:o}=Et();return x.useEffect(()=>{const{meta:c,schemas:d}=F1(o),u=Yl(c.canonicalPath),h=c.image??ht.defaultImage;document.title=c.title,$1(u),na("name","description",c.description),na("name","keywords",c.keywords),na("name","robots",c.noindex?"noindex, follow":"index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"),na("property","og:title",c.title),na("property","og:description",c.description),na("property","og:url",u),na("property","og:image",h),na("property","og:type",c.ogType??"website"),na("name","twitter:title",c.title),na("name","twitter:description",c.description),na("name","twitter:image",h),document.head.querySelectorAll('script[data-wcr-jsonld="true"]').forEach(m=>m.remove()),d.forEach(m=>{const g=document.createElement("script");g.type="application/ld+json",g.dataset.wcrJsonld="true",g.textContent=JSON.stringify(m),document.head.appendChild(g)})},[o]),null},Ug=({car:o,className:c=""})=>{const d=o.badgeAccent||(o.category==="luxury"?"Royal Luxury":"Heritage Vintage");return r.jsx("article",{className:`car-card ${c}`.trim(),children:r.jsxs(ae,{to:`/car/${o.slug}`,className:"wrapper",style:{display:"block",textDecoration:"none",background:"#f2eee7",color:"#133922",boxShadow:"0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"},children:[r.jsx("div",{className:"image",style:{position:"relative",paddingBottom:"66%",overflow:"hidden",backgroundColor:"#dad6cc"},children:r.jsx("img",{src:o.showcaseImg,alt:`${o.name} — chauffeur-driven wedding car in Ranchi`,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}})}),r.jsxs("div",{className:"info",style:{padding:"22px 20px 28px",textAlign:"center",textTransform:"uppercase"},children:[r.jsx("h4",{className:"make-model",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"clamp(1.02rem, 1.25vw, 1.22rem)",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",margin:"0 0 6px",textWrap:"balance"},children:o.name}),r.jsx("h4",{className:"variant",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"0.96rem",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",minHeight:"15px",margin:0,opacity:.85},children:d}),r.jsxs("div",{className:"misc",style:{padding:"16px 0 18px",fontFamily:"DINLight, sans-serif",fontSize:"0.92rem",lineHeight:"1.3em",letterSpacing:"0.04em",color:"#133922"},children:[o.year," · ",o.packageBreakdown.baseDurationKm]}),r.jsx("div",{className:"price",children:r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.56rem",lineHeight:"0.95em",letterSpacing:"1px",color:"#7C5F25",margin:0},children:o.rate})})]})]})})},J1=["Kanke Road, Ranchi","Morabadi, Ranchi","Radisson Blu Ranchi","Chanakya BNR Hotel","Hotel Capitol Hill","Gymkhana Club Ranchi","Patratu Lake Resort","Bariatu, Ranchi","Doranda, Ranchi","Lalpur, Ranchi","Hinoo, Ranchi",...vn.outstation];function Zp(o){if(!o)return it[0].name;const c=o.trim().toLowerCase(),d=it.find(u=>u.name.toLowerCase()===c||u.slug.toLowerCase()===c);return d?d.name:it[0].name}function P1(o){const c=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o.trim());if(!c)return null;const d=Number(c[1]),u=Number(c[2]),h=Number(c[3]);if(u<1||u>12||h<1||h>31)return null;const m=new Date(d,u-1,h);return m.getFullYear()!==d||m.getMonth()!==u-1||m.getDate()!==h?null:m}function $p(o){const c=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o.trim());return c?`${c[3]}/${c[2]}/${c[1]}`:o}const ra=({preselectedCar:o,id:c})=>{const d=x.useMemo(()=>{const Q=new Date;return new Date(Q.getFullYear(),Q.getMonth(),Q.getDate())},[]),u=x.useMemo(()=>{const Q=d.getFullYear(),le=String(d.getMonth()+1).padStart(2,"0"),ve=String(d.getDate()).padStart(2,"0");return`${Q}-${le}-${ve}`},[d]),[h,m]=x.useState(""),[g,v]=x.useState(""),[S,z]=x.useState(()=>Zp(o)),[R,p]=x.useState(""),[E,V]=x.useState(!0),[D,_]=x.useState({}),[H,Y]=x.useState(null),F=x.useRef(null),B=x.useRef(null),[G,ne]=x.useState(!1),[xe,U]=x.useState(!1);x.useEffect(()=>{o&&z(Zp(o))},[o]),x.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){ne(!0),U(!0);return}const le=new IntersectionObserver(ve=>{ve.forEach(Ue=>{Ue.isIntersecting&&(Ue.target===F.current?(ne(!0),le.unobserve(Ue.target)):Ue.target===B.current&&(U(!0),le.unobserve(Ue.target)))})},{threshold:.14});return F.current&&le.observe(F.current),B.current&&le.observe(B.current),()=>le.disconnect()},[]);const Z=()=>{const Q={},le=P1(h);return h.trim()?le?le<d&&(Q.weddingDate="Please choose today or a future wedding date."):Q.weddingDate="Please choose a valid wedding date.":Q.weddingDate="Please select your wedding date.",g.trim().length<2&&(Q.pickupArea="Please enter pickup area or Ranchi venue."),R.replace(/\D/g,"").length<10&&(Q.phone="Enter a valid 10-digit phone or WhatsApp number."),E||(Q.consent="Please confirm consent so our concierge can contact you."),Q},fe=Q=>{Q.preventDefault();const le=Z();if(_(le),Object.keys(le).length>0){Y(null);return}const ve=$p(h),Ue=Ql(S,ve),We=encodeURIComponent(` | Pickup: ${g.trim()} | Phone: ${R.trim()}`),ze=`${Ue}${We}`;Y(ze)};return r.jsxs("section",{id:c,className:"page-bottom wcr-contact-band",style:{padding:"95px 0 60px",backgroundColor:"#152a16",color:"#ffffff",overflowX:"clip"},children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"wcr-cb-container",children:[r.jsxs("div",{ref:F,className:`contact-info wcr-cb-info mg-slide-left${G?" is-visible":""}`,children:[r.jsx("h2",{children:"CONTACT US"}),r.jsxs("p",{className:"wcr-cb-intro",children:["Reserve a chauffeur-driven luxury flagship or heritage vintage classic for your baraat, reception, or pre-wedding shoot across Ranchi and Jharkhand. Peak lagan dates fill"," ","early."]}),r.jsxs("div",{className:"contact",children:[r.jsx("h4",{children:"WEDDING CAR RENTAL RANCHI"}),r.jsxs("ul",{className:"icons wcr-cb-icons",children:[r.jsxs("li",{className:"address",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Pu,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{className:"phone",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(zo,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"tel:+919334224111",children:"+91 93342 24111"})]}),r.jsxs("li",{className:"email",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Ho,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(zg,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:Ut.title})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(c1,{size:20,strokeWidth:1.8})}),r.jsxs("span",{children:["Service: Ranchi & All"," ","Jharkhand"]})]})]})]})]}),r.jsxs("div",{ref:B,className:`form-wrapper mg-slide-right${xe?" is-visible":""}`,children:[r.jsx("h2",{style:{marginBottom:"22px"},children:"CHECK AVAILABILITY"}),r.jsxs("form",{onSubmit:fe,noValidate:!0,children:[r.jsxs("div",{className:`field wcr-cb-field${D.weddingDate?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-date",className:"wcr-cb-label",children:"Wedding Date"}),r.jsx("input",{id:"wcr-inquiry-date",type:"date",min:u,autoComplete:"off",className:"wcr-cb-input",value:h,onChange:Q=>{m(Q.target.value),D.weddingDate&&_(le=>({...le,weddingDate:""}))},"aria-invalid":!!D.weddingDate,required:!0}),D.weddingDate&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.weddingDate})]}),r.jsxs("div",{className:`field wcr-cb-field${D.pickupArea?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-venue",className:"wcr-cb-label",children:"Pickup Area / Venue"}),r.jsx("input",{id:"wcr-inquiry-venue",type:"text",list:"wcr-ranchi-venues",className:"wcr-cb-input",placeholder:"e.g. Radisson Blu, Chanakya BNR, Kanke Road",value:g,onChange:Q=>{v(Q.target.value),D.pickupArea&&_(le=>({...le,pickupArea:""}))},"aria-invalid":!!D.pickupArea,required:!0}),r.jsx("datalist",{id:"wcr-ranchi-venues",children:J1.map(Q=>r.jsx("option",{value:Q},Q))}),D.pickupArea&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.pickupArea})]}),r.jsxs("div",{className:"field wcr-cb-field",children:[r.jsx("label",{htmlFor:"wcr-inquiry-car",className:"wcr-cb-label",children:"Selected Car"}),r.jsxs("select",{id:"wcr-inquiry-car",className:"wcr-cb-select",value:S,onChange:Q=>z(Q.target.value),children:[r.jsx("optgroup",{label:"Royal Luxury Fleet",children:_g.map(Q=>r.jsxs("option",{value:Q.name,children:[Q.name," — ",Q.rate]},Q.slug))}),r.jsx("optgroup",{label:"Heritage Vintage Fleet",children:Hg.map(Q=>r.jsxs("option",{value:Q.name,children:[Q.name," — ",Q.rate]},Q.slug))})]})]}),r.jsxs("div",{className:`field wcr-cb-field${D.phone?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-phone",className:"wcr-cb-label",children:"Phone / WhatsApp Number"}),r.jsx("input",{id:"wcr-inquiry-phone",type:"tel",inputMode:"tel",autoComplete:"tel",className:"wcr-cb-input",placeholder:"+91 93342 XXXXX",value:R,onChange:Q=>{p(Q.target.value),D.phone&&_(le=>({...le,phone:""}))},"aria-invalid":!!D.phone,required:!0}),D.phone&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.phone})]}),r.jsxs("fieldset",{name:"interestgroup_field",className:"wcr-cb-consent",children:[r.jsxs("label",{htmlFor:"wcr-inquiry-consent",children:[r.jsx("input",{id:"wcr-inquiry-consent",type:"checkbox",checked:E,onChange:Q=>{V(Q.target.checked),D.consent&&_(le=>({...le,consent:""}))}}),r.jsx("span",{children:"Yes, please contact me regarding availability."})]}),D.consent&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.consent})]}),r.jsx("div",{className:"submit wcr-cb-actions",children:r.jsxs("button",{type:"submit",className:"button stroke gold wcr-cb-submit",children:["CHECK AVAILABILITY",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]}),H&&r.jsxs("div",{className:"wcr-cb-success",role:"status","aria-live":"polite",children:[r.jsxs("div",{className:"wcr-cb-success-head",children:[r.jsx(Xb,{size:20}),r.jsx("span",{children:"Availability Request Ready"})]}),r.jsxs("p",{style:{margin:0,fontSize:"0.92rem",color:"rgba(255,255,255,0.9)",textWrap:"pretty"},children:[S," for ",r.jsx("strong",{children:$p(h)})," at"," ",r.jsx("strong",{children:g.trim()}),". Tap below to send directly to our Ranchi WhatsApp concierge for instant"," ","confirmation."]}),r.jsx("div",{children:r.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{display:"inline-flex",alignItems:"center",gap:"8px"},children:["SEND ON WHATSAPP",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})]})]})]})},e2="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",t2="/weddingrental/logo/wcr-ranchi-heritage-atelier-mark-burgundy.svg",a2=[{label:"PRIVACY POLICY",to:"/legal/privacy"},{label:"CONSENT",to:"/legal/consent"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"HERITAGE",to:"/about"},{label:"TERMS & POLICIES",to:"/legal/terms"},{label:"SITEMAP",to:"/legal/sitemap"}],n2=["UPI","BANK TRANSFER","CASH","VISA / MASTERCARD"],oa=()=>{const o=Ql("Royal Wedding Fleet");return r.jsxs("footer",{className:"wcr-footer",style:{backgroundColor:"#152a16",position:"relative",overflow:"hidden",color:"#ffffff"},children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"top wcr-ft-top",children:[r.jsx("div",{className:"logo-wrapper wcr-ft-logo",children:r.jsx(ae,{to:"/","aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:e2,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("nav",{className:"wcr-ft-nav","aria-label":"Footer navigation",children:r.jsx("ul",{children:a2.map(c=>r.jsx("li",{children:r.jsx(ae,{to:c.to,children:c.label})},c.to))})}),r.jsx("div",{className:"wcr-ft-payments","aria-label":"Accepted payment methods",children:n2.map(c=>r.jsx("span",{className:"wcr-ft-payment-badge",children:c},c))})]}),r.jsx("div",{className:"wcr-ft-divider","aria-hidden":"true"}),r.jsxs("div",{className:"bottom wcr-ft-bottom",children:[r.jsxs("div",{className:"left wcr-ft-left",children:[r.jsx("h4",{children:"STAY UPDATED"}),r.jsxs("ul",{className:"icons wcr-ft-socials",children:[r.jsx("li",{children:r.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:r.jsx(l1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://facebook.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",children:r.jsx(Fb,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://youtube.com",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:r.jsx(A1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer","aria-label":"WhatsApp Concierge",children:r.jsx(Bo,{size:22,strokeWidth:1.7})})})]}),r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"WHATSAPP CONCIERGE"})]}),r.jsxs("div",{className:"right wcr-ft-right wcr-ft-hours",children:[r.jsx("h4",{children:"OPENING HOURS"}),r.jsxs("p",{children:[r.jsx("strong",{children:"Mon – Sun:"})," 08:00 – 21:00"]}),r.jsxs("p",{children:[r.jsx("strong",{children:"Peak Lagan Season:"})," 24/7"," ","Dispatch"]}),r.jsxs("p",{className:"wcr-ft-hours-note",children:["Advance showroom viewings at Kanke Road, Ranchi by"," ","appointment."]}),r.jsx("div",{className:"links",style:{marginTop:"20px"},children:r.jsxs(ae,{to:"/legal/hours",style:{color:"#c2a05b",fontFamily:"'DINCondensed', sans-serif",fontSize:"1.05rem",letterSpacing:"1px",textTransform:"uppercase",textDecoration:"none",borderBottom:"1px solid rgba(194,160,91,0.55)",paddingBottom:"2px"},children:["View Dispatch & Showroom"," ","Hours"]})})]})]}),r.jsx("div",{className:"wcr-ft-watermark-wrap","aria-hidden":"true",style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:1},children:r.jsx("img",{src:t2,alt:"",className:"wcr-ft-watermark"})}),r.jsxs("div",{className:"wcr-ft-copyright",children:["© ",new Date().getFullYear()," Wedding Car Rental Ranchi · Operating in Ranchi Since"," ","2002"]})]})},Gi=[{src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",title:"1934 Crimson & Silver Open-Top Tourer",subtitle:"Crimson Heritage Roadster · Chanakya BNR & Kanke Road",slug:"vintage-open-tourer-red"},{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",title:"Mercedes-Benz E-Class",subtitle:"Polar White W212 · Chauffeur-Driven in Ranchi",slug:"mercedes-e-class-white"},{src:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",title:"Audi A3 Cabriolet (Misano Red)",subtitle:"Open-Top Convertible · Patratu Valley & Morabadi",slug:"audi-a3-cabriolet-red"},{src:"/weddingrental/showcase/honda-civic-white.jpg",title:"Honda Civic (White)",subtitle:"Taffeta White Sunroof Sedan · Lalpur & Capitol Hill",slug:"honda-civic-white"},{src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",title:"Toyota Innova Crysta (White)",subtitle:"7-Seater Captain Chair MPV · VIP Family Escort",slug:"toyota-innova-crysta-white"}];function Fp(o){return o>=1200?4:o>=768?2:1}function Wp(o){return o>=1200?5:o>=768?3:2}function xn(o){return o.trim().replace(/\s+(\S+)$/," $1")}function Jp(o){return o.length<=1?o.join(""):o.length===2?`${o[0]} and ${o[1]}`:`${o.slice(0,-1).join(", ")}, and ${o[o.length-1]}`}function l2(){const[o,c]=x.useState(!1);return x.useEffect(()=>{var h;if(typeof window>"u"||!window.matchMedia)return;const d=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>c(d.matches);return u(),(h=d.addEventListener)==null||h.call(d,"change",u),()=>{var m;return(m=d.removeEventListener)==null?void 0:m.call(d,"change",u)}},[]),o}const i2=()=>{const o=l2(),c=x.useRef(null);x.useEffect(()=>{const L=c.current;if(!L)return;const I=Array.from(L.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(I.length===0)return;if(o||typeof IntersectionObserver>"u"){I.forEach(Qe=>Qe.classList.add("is-visible"));return}const Re=new IntersectionObserver(Qe=>{Qe.forEach(Pe=>{Pe.isIntersecting&&(Pe.target.classList.add("is-visible"),Re.unobserve(Pe.target))})},{threshold:.14});return I.forEach(Qe=>Re.observe(Qe)),()=>Re.disconnect()},[o]);const[d,u]=x.useState(0),[h,m]=x.useState(!0),g=x.useRef(null),v=x.useRef(null);x.useEffect(()=>{if(o)return;const L=window.setInterval(()=>{u(I=>(I+1)%Gi.length)},6e3);return()=>window.clearInterval(L)},[o]),x.useEffect(()=>{const L=()=>{var Re;const I=((Re=g.current)==null?void 0:Re.offsetHeight)??window.innerHeight;m(window.scrollY<I*.55)};return L(),window.addEventListener("scroll",L,{passive:!0}),()=>window.removeEventListener("scroll",L)},[]);const S=()=>{var L;(L=v.current)==null||L.scrollIntoView({behavior:o?"auto":"smooth",block:"start"})},[z,R]=x.useState(()=>typeof window>"u"?5:Wp(window.innerWidth)),[p,E]=x.useState(0),V=x.useRef(null),D=L=>{const I=L.touches[0];I&&(V.current={x:I.clientX,y:I.clientY})},_=(L,I,Re,Qe)=>{const Pe=V.current;V.current=null;const w=L.changedTouches[0];if(!Pe||!w)return;const q=w.clientX-Pe.x,ee=w.clientY-Pe.y;Math.abs(q)>40&&Math.abs(q)>Math.abs(ee)*1.2&&(q<0&&I<Re-1?Qe(J=>Math.min(Re-1,J+1)):q>0&&I>0&&Qe(J=>Math.max(0,J-1)))},H=x.useMemo(()=>{const L=[];for(let I=0;I<Xp.length;I+=z)L.push(Xp.slice(I,I+z));return L},[z]);x.useEffect(()=>{E(L=>Math.min(L,Math.max(0,H.length-1)))},[H.length]);const[Y,F]=x.useState(!1),[B,G]=x.useState(!1),[ne,xe]=x.useState(0),[U,Z]=x.useState(0),fe=x.useMemo(()=>Qp.length>0?Qp:Gi.map(L=>({src:L.src,title:L.title,subtitle:L.subtitle})),[]),Q=x.useCallback(()=>{F(!1),G(!1),Z(0)},[]),le=x.useCallback(L=>{xe(I=>(I+L+fe.length)%fe.length),Z(0)},[fe.length]);x.useEffect(()=>{if(!Y||B||o)return;const L=5e3,I=50,Re=window.setInterval(()=>{Z(Qe=>{const Pe=Qe+I/L*100;return Pe>=100?(xe(w=>(w+1)%fe.length),0):Pe})},I);return()=>window.clearInterval(Re)},[Y,B,o,fe.length]),x.useEffect(()=>{if(!Y)return;const L=I=>{I.key==="Escape"&&Q(),I.key==="ArrowRight"&&le(1),I.key==="ArrowLeft"&&le(-1)};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[Y,Q,le]);const[ve,Ue]=x.useState(()=>typeof window>"u"?4:Fp(window.innerWidth)),[We,ze]=x.useState(0);x.useEffect(()=>{const L=()=>{Ue(Fp(window.innerWidth)),R(Wp(window.innerWidth))};return window.addEventListener("resize",L,{passive:!0}),()=>window.removeEventListener("resize",L)},[]);const X=x.useMemo(()=>{const L=[];for(let I=0;I<it.length;I+=ve)L.push(it.slice(I,I+ve));return L},[ve]);x.useEffect(()=>{ze(L=>Math.min(L,Math.max(0,X.length-1)))},[X.length]);const ie=Gi[d],re=fe[ne];return r.jsxs("main",{ref:c,className:"mg-home-page",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{ref:g,className:"hero mg-home-hero","aria-label":"Flagship wedding fleet showcase",children:[Gi.map((L,I)=>r.jsx("div",{className:`mg-home-hero-slide${I===d?" is-active":""}`,"aria-hidden":I!==d,children:r.jsx("img",{src:L.src,alt:`${L.title} — ${L.subtitle}`,className:I===d&&!o?"animate-kb":"",loading:I===0?"eager":"lazy"})},L.slug)),r.jsx("div",{className:"mg-home-hero-overlay"}),r.jsx("div",{className:"mg-home-hero-caption",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-hero-caption-inner",children:[r.jsxs("div",{children:[r.jsx("p",{className:"mg-home-hero-eyebrow",children:xn(`${Ut.title} · Chauffeur-Driven`)}),r.jsx("h1",{className:"mg-home-hero-title",children:xn(ie.title)}),r.jsx("p",{className:"mg-home-hero-sub",children:xn(ie.subtitle)})]}),r.jsx("div",{className:"mg-home-hero-cta",children:r.jsxs(ae,{to:`/car/${ie.slug}`,className:"button stroke gold w200",children:["VIEW VEHICLE",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})}),r.jsx("div",{className:"mg-home-hero-dots",role:"tablist","aria-label":"Hero showcase slides",children:Gi.map((L,I)=>r.jsx("button",{type:"button",role:"tab","aria-selected":I===d,"aria-label":`Show ${L.title}`,className:`mg-home-hero-dot${I===d?" is-active":""}`,onClick:()=>u(I)},L.slug))})]})})}),r.jsxs("button",{id:"scroll-indicator",type:"button",onClick:S,"aria-label":"Scroll to fleet marques",className:`mg-home-scroll-btn${h?"":" is-hidden"}`,children:[r.jsx("span",{children:"SCROLL"}),r.jsx("div",{className:"indicator-wrapper","aria-hidden":"true",children:r.jsx("div",{className:"indicator"})})]})]}),r.jsx("section",{id:"marque-strip",ref:v,className:"partner-grid beige mg-home-marques","aria-label":"Fleet marques",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-marque-bar",children:[r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-prev",onClick:()=>E(L=>Math.max(0,L-1)),disabled:p===0,"aria-label":"Previous fleet marques",children:r.jsx(Au,{size:24,strokeWidth:2.25})}),r.jsx("div",{className:"mg-home-marque-viewport",onTouchStart:D,onTouchEnd:L=>_(L,p,H.length,E),children:r.jsx("div",{className:"mg-home-marque-track",style:{transform:`translateX(-${p*100}%)`},children:H.map((L,I)=>r.jsx("div",{className:"mg-home-marque-page",children:L.map(Re=>r.jsx(ae,{to:`/fleet?brand=${encodeURIComponent(Re.brandFilter)}`,className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{className:"mg-marque-title",children:Re.name}),r.jsx("span",{className:"mg-marque-subtitle",children:xn(Re.subtitle)})]})},Re.name))},`marque-page-${I}`))})}),r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-next",onClick:()=>E(L=>Math.min(H.length-1,L+1)),disabled:p>=H.length-1,"aria-label":"Next fleet marques",children:r.jsx(Xi,{size:24,strokeWidth:2.25})})]})})}),r.jsx("section",{className:"one-column beige",style:{background:"#ebe7de",paddingTop:"72px",paddingBottom:"26px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textWrap:"balance"},children:"WATCH THE STORY OF OUR ROYAL FLEET"})})})}),r.jsx("section",{className:"video-inline bg-sand",style:{background:"#ebe7de",padding:"24px 0 80px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"video mg-home-reel-frame mg-slide-right",children:Y?r.jsxs("div",{style:{position:"absolute",inset:0,background:"#152a16"},children:[fe.map((L,I)=>r.jsx("img",{src:L.src,alt:L.title,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:I===ne?1:0,transition:"opacity 0.7s ease",transform:I===ne&&!B&&!o?"scale(1.04)":"scale(1)"}},`${L.src}-${I}`)),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.55) 0%, rgba(21,42,22,0.12) 45%, rgba(21,42,22,0.82) 100%)",pointerEvents:"none"}}),r.jsxs("div",{style:{position:"absolute",top:"20px",left:"24px",right:"24px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:4},children:[r.jsxs("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.2em",color:"#c2a05b",textTransform:"uppercase"},children:["FRAME ",String(ne+1).padStart(2,"0")," /"," ",String(fe.length).padStart(2,"0")]}),r.jsx("button",{type:"button",onClick:Q,"aria-label":"Close showcase reel",style:{width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(194,160,91,0.75)",background:"rgba(21,42,22,0.75)",color:"#ffffff",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:r.jsx(Sa,{size:20})})]}),r.jsxs("div",{style:{position:"absolute",left:"24px",right:"24px",bottom:"22px",zIndex:4},children:[r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:"16px",marginBottom:"14px"},children:[r.jsxs("div",{children:[r.jsx("h3",{style:{fontFamily:"DINCondensed, sans-serif",color:"#ffffff",letterSpacing:"0.18rem",textTransform:"uppercase",margin:"0 0 6px",fontSize:"clamp(1.5rem, 3vw, 2.3rem)",textWrap:"balance"},children:xn(re.title)}),r.jsx("p",{style:{fontFamily:"DINLight, sans-serif",color:"rgba(255,255,255,0.88)",margin:0,fontSize:"0.95rem",textWrap:"pretty"},children:xn(re.subtitle)})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>le(-1),"aria-label":"Previous reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:r.jsx(Au,{size:20,strokeWidth:2.25})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>G(L=>!L),"aria-label":B?"Resume showcase reel":"Pause showcase reel",style:{color:"#152a16",background:"#c2a05b",borderColor:"#c2a05b"},children:B?r.jsx(Gu,{size:18,fill:"#152a16"}):r.jsx(Dg,{size:18})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>le(1),"aria-label":"Next reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:r.jsx(Xi,{size:20,strokeWidth:2.25})})]})]}),r.jsx("div",{style:{display:"flex",gap:"6px"},children:fe.map((L,I)=>r.jsx("button",{type:"button","aria-label":`Jump to frame ${I+1}: ${L.title}`,onClick:()=>{xe(I),Z(0)},style:{flex:1,height:"3px",border:"none",padding:0,background:"rgba(255,255,255,0.28)",cursor:"pointer",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,background:"#c2a05b",transformOrigin:"left",transform:I<ne?"scaleX(1)":I===ne?`scaleX(${Math.min(1,U/100)})`:"scaleX(0)",transition:I===ne?"transform 0.05s linear":"none"}})},`prog-${L.title}-${I}`))})]})]}):r.jsxs("div",{className:"controls active",style:{position:"absolute",inset:0,display:"flex",justifyContent:"center",alignItems:"center"},children:[r.jsx("div",{className:"poster",style:{position:"absolute",inset:0,backgroundImage:"url(/weddingrental/showcase/vintage-open-tourer-red.jpg)",backgroundPosition:"50%",backgroundRepeat:"no-repeat",backgroundSize:"cover"}}),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.18) 0%, rgba(21,42,22,0.48) 100%)"}}),r.jsx("button",{type:"button",className:"mg-home-reel-play",onClick:()=>{xe(0),Z(0),G(!1),F(!0)},"aria-label":"Play royal fleet showcase reel",children:r.jsx(Gu,{size:34,fill:"#ffffff",stroke:"#ffffff",style:{marginLeft:"4px"}})}),r.jsxs("div",{style:{position:"absolute",bottom:"24px",left:"28px",right:"28px",display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:"10px 28px",textAlign:"center",color:"#ffffff",zIndex:2},children:[r.jsx("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"#c2a05b",textWrap:"pretty"},children:xn(Ut.weddingsServed)}),r.jsx("span",{style:{fontFamily:"DINLight, sans-serif",fontSize:"0.88rem",letterSpacing:"0.08em",textTransform:"uppercase",textWrap:"pretty"},children:xn(`${fe.length} Curated Frames · Click Play`)})]})]})})})}),r.jsx("section",{className:"featured-cars bg-sand",style:{background:"#ebe7de",paddingTop:"95px",paddingBottom:"105px"},"aria-label":"Featured wedding rental cars",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-home-featured-header mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textAlign:"center",textWrap:"balance"},children:"FEATURED CARS FROM OUR WEDDING FLEET"}),r.jsxs("div",{className:"mg-home-featured-controls",children:[r.jsx("button",{type:"button",className:"mg-home-featured-prev mg-home-round-btn",onClick:()=>ze(L=>Math.max(0,L-1)),disabled:We===0,"aria-label":"Previous fleet vehicles",children:r.jsx(Au,{size:24,strokeWidth:2.25})}),r.jsx("button",{type:"button",className:"mg-home-featured-next mg-home-round-btn",onClick:()=>ze(L=>Math.min(X.length-1,L+1)),disabled:We>=X.length-1,"aria-label":"Next fleet vehicles",children:r.jsx(Xi,{size:24,strokeWidth:2.25})})]})]}),r.jsx("div",{className:"mg-home-carousel-viewport mg-slide-right",onTouchStart:D,onTouchEnd:L=>_(L,We,X.length,ze),children:r.jsx("div",{className:"mg-home-carousel-track",style:{transform:`translateX(-${We*100}%)`},children:X.map((L,I)=>r.jsx("div",{className:"mg-home-carousel-page",children:L.map(Re=>r.jsx(Ug,{car:Re},Re.slug))},`page-${I}`))})}),X.length>1&&r.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"8px",margin:"12px 0 36px"},children:X.map((L,I)=>r.jsx("button",{type:"button","aria-label":`Show fleet page ${I+1}`,onClick:()=>ze(I),style:{width:I===We?"36px":"16px",height:"3px",border:"none",padding:0,cursor:"pointer",background:I===We?"#7C5F25":"rgba(19,57,34,0.28)",transition:"width 0.3s ease, background 0.3s ease"}},`car-dot-${I}`))}),r.jsx("div",{style:{textAlign:"center",marginTop:"12px"},children:r.jsxs(ae,{to:"/fleet",className:"button stroke gold w250",children:["VIEW ALL RENTAL CARS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx("section",{className:"one-column-image bg-sand",style:{background:"#ebe7de",padding:"40px 0 70px"},children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"wrapper column-right mg-home-split-row",children:[r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-left",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",alt:"Polar White Mercedes-Benz E-Class bridal convoy and floral styling in Ranchi",loading:"lazy"})})}),r.jsxs("article",{className:"column mg-home-split-copy mg-slide-right",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"CONVOY & DECOR"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["Orchestrate an unmistakable baraat procession with coordinated multi-car escort convoys — pairing our 1934 Crimson & Silver Open-Top Tourer or Audi A3 Cabriolet with matching White Mercedes-Benz E-Class, Honda Civic, and Toyota Innova Crysta family vehicles timed under one ","route lead."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Every booking includes paint-safe fresh floral & silk ribbon styling, with zero harsh tape or glue, backed by our"," ",r.jsxs("strong",{style:{fontFamily:"DINBoldCondensed, sans-serif",letterSpacing:"0.5px"},children:[Vl.arrivalWindow," early arrival"]})," ","and peak-season standby backup vehicle policy."]}),r.jsxs(ae,{to:"/convoy",className:"button stroke gold w200",children:["READ MORE",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]}),r.jsxs("div",{className:"wrapper column-left mg-home-split-row reverse",children:[r.jsxs("article",{className:"column mg-home-split-copy mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"BARAAT & EVENTS"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["From royal open-canopy baraats and serene vidaais to sangeet nights and pre-wedding photoshoots, our chauffeur-driven fleet anchors celebrations across"," ",Jp(Ut.venues)," — with"," ",r.jsx("span",{style:{whiteSpace:"nowrap"},children:"white-glove"})," venue coordination at"," ","every porte-cochère."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Celebrating beyond the capital? We dispatch outstation wedding fleets across Jharkhand, including ",Jp(vn.outstation),", with flatbed staging for heritage vintage classics and transparent ","highway quotes."]}),r.jsxs(ae,{to:"/events",className:"button stroke gold w200",children:["SEE PACKAGES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}),r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-right",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",alt:"1934 Crimson & Silver Open-Top Tourer vintage baraat procession in Ranchi",loading:"lazy"})})})]})]})}),r.jsx("section",{className:"partner-grid beige",style:{background:"#ebe7de",padding:"85px 0 95px"},"aria-label":"Ranchi venues and service partners",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"18px",textWrap:"balance"},children:"MEET OUR RANCHI VENUES & PARTNERS"}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.15rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"#7C5F25",margin:"0 auto",maxWidth:"780px",textWrap:"pretty"},children:"OPERATING IN RANCHI SINCE 2002 · CHAUFFEUR, DECOR, CONVOY & HOSPITALITY"})]}),r.jsx("div",{className:"grid mg-home-venues-grid mg-slide-right",children:Lg.map(L=>r.jsx(ae,{to:"/venues",className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.22rem",letterSpacing:"0.08em",lineHeight:"1.1em",textTransform:"uppercase",color:"#133922"},children:L.name}),r.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.8rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.9)"},children:L.category})]})},L.slug))}),r.jsx("div",{style:{textAlign:"center",marginTop:"52px"},children:r.jsxs(ae,{to:"/venues",className:"button stroke gold w250",children:["EXPLORE ALL PARTNERS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx(ra,{id:"contact"}),r.jsx(oa,{})]})},qg=["Open-Top Tourer","Mercedes-Benz","Audi","Honda","Toyota"];function Pp(o){const c=o.toLowerCase(),d=qg.find(h=>c.includes(h.toLowerCase()));return d||o.replace(/^\d{4}\s+/,"").trim().split(" ")[0]||"Heritage"}const r2=(o,c)=>o==="luxury"||o==="vintage"||o==="all"?o:c,ku=o=>o.trim().replace(/\s+(\S+)$/," $1");function o2(o){const c=x.useRef(null);return x.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(g=>g.classList.add("is-visible"));return}const m=new IntersectionObserver(g=>{g.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),m.unobserve(v.target))})},{threshold:.12});return u.forEach(g=>{g.classList.contains("is-visible")||m.observe(g)}),()=>m.disconnect()},[o]),c}const eg=({initialCategory:o="all"})=>{const[c,d]=Nb(),[u,h]=x.useState(()=>c.get("q")??""),[m,g]=x.useState(()=>r2(c.get("collection"),o)),[v,S]=x.useState(()=>c.get("brand")??"all"),[z,R]=x.useState("featured");x.useEffect(()=>{const U=c.get("collection");g(U==="luxury"||U==="vintage"||U==="all"?U:o)},[o,c]),x.useEffect(()=>{const U=c.get("brand");if(U!==null){const fe=U.toLowerCase(),Q=qg.find(le=>le.toLowerCase()===fe||le.toLowerCase().includes(fe));S(Q??U)}else S("all");const Z=c.get("q");Z!==null&&h(Z)},[c]);const p=x.useMemo(()=>{const U=new Set;return it.forEach(Z=>U.add(Pp(Z.name))),Array.from(U).sort((Z,fe)=>Z.localeCompare(fe))},[]),E=U=>{const Z=new URLSearchParams(c);U.q!==void 0&&(U.q.trim()?Z.set("q",U.q.trim()):Z.delete("q")),U.brand!==void 0&&(U.brand&&U.brand!=="all"?Z.set("brand",U.brand):Z.delete("brand")),U.collection!==void 0&&(U.collection!==o?Z.set("collection",U.collection):Z.delete("collection")),d(Z,{replace:!0})},V=x.useMemo(()=>{const U=u.trim().toLowerCase(),fe=[...it.filter(Q=>{if(m!=="all"&&Q.category!==m)return!1;if(v!=="all"){const ve=Pp(Q.name).toLowerCase(),Ue=v.toLowerCase();if(ve!==Ue&&!ve.includes(Ue))return!1}return U?[Q.name,Q.category,Q.year,Q.chauffeurTier,Q.decorStyle,Q.locationHub,Q.coverage,Q.badgeAccent,Q.description,Q.plateCode,...Q.specs.map(ve=>`${ve.label} ${ve.value}`),...Q.highlights.flatMap(ve=>[ve.category,...ve.items])].join(" ").toLowerCase().includes(U):!0})];return z==="rate-asc"?fe.sort((Q,le)=>Q.baseRateInr-le.baseRateInr):z==="rate-desc"?fe.sort((Q,le)=>le.baseRateInr-Q.baseRateInr):z==="year-desc"&&fe.sort((Q,le)=>Number(le.year)-Number(Q.year)),fe},[v,m,u,z]),D=x.useMemo(()=>V.filter(U=>U.category==="luxury"),[V]),_=x.useMemo(()=>V.filter(U=>U.category==="vintage"),[V]),H=u.trim().length>0||m!==o||v!=="all"||z!=="featured",Y=m==="all"&&z==="featured"&&!u.trim()&&v==="all",F=()=>{h(""),g(o),S("all"),R("featured"),d({},{replace:!0})},B=o==="vintage"||m==="vintage"?"HERITAGE VINTAGE FLEET":m==="luxury"?"ROYAL LUXURY FLEET":"OUR WEDDING FLEET",G=o==="vintage"||m==="vintage"?"CENTENARY & CLASSIC COLLECTION · RANCHI":m==="luxury"?"MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI":"12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES",ne=o2(`${m}-${v}-${z}-${u}-${V.length}`),xe=U=>r.jsx("div",{className:"fleet-cards-grid",children:U.map(Z=>r.jsx(Ug,{car:Z},Z.slug))});return r.jsxs("main",{ref:ne,className:"fleet-page",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{className:"fleet-inner",children:[r.jsxs("header",{className:"fleet-header",children:[r.jsx("p",{className:"fleet-eyebrow",children:G}),r.jsx("h1",{children:B}),r.jsx("p",{className:"fleet-lead",children:ku("Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery.")})]}),r.jsxs("div",{className:"search-filter-wrapper fleet-filter-bar",role:"search","aria-label":"Filter wedding fleet",children:[r.jsxs("div",{className:"search-wrapper fleet-search-box",children:[r.jsx("span",{className:"fleet-search-icon","aria-hidden":"true",children:r.jsx(Oo,{size:20,strokeWidth:2.2})}),r.jsx("input",{type:"text",className:"fleet-search-input",value:u,onChange:U=>{h(U.target.value),E({q:U.target.value})},placeholder:"Search model, marque, or feature...","aria-label":"Search model, marque, or feature"}),u&&r.jsx("button",{type:"button",className:"fleet-clear-query",onClick:()=>{h(""),E({q:""})},"aria-label":"Clear search query",children:r.jsx(Sa,{size:18})})]}),r.jsxs("div",{className:"filter fleet-filters-group",children:[r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Collection"}),r.jsxs("select",{className:"fleet-select",value:m,onChange:U=>{const Z=U.target.value;g(Z),E({collection:Z})},children:[r.jsx("option",{value:"all",children:"All"}),r.jsx("option",{value:"luxury",children:"Royal Luxury"}),r.jsx("option",{value:"vintage",children:"Heritage Vintage"})]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Brand"}),r.jsxs("select",{className:"fleet-select",value:v,onChange:U=>{S(U.target.value),E({brand:U.target.value})},children:[r.jsx("option",{value:"all",children:"All Marques"}),p.map(U=>r.jsx("option",{value:U,children:U},U))]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Sort"}),r.jsxs("select",{className:"fleet-select",value:z,onChange:U=>R(U.target.value),children:[r.jsx("option",{value:"featured",children:"Featured"}),r.jsx("option",{value:"rate-asc",children:"Rate: Low to High"}),r.jsx("option",{value:"rate-desc",children:"Rate: High to Low"}),r.jsx("option",{value:"year-desc",children:"Year"})]})]}),r.jsxs("button",{type:"button",className:"filter-reset fleet-reset-btn",onClick:F,"aria-label":"Reset all filters",title:"Reset filters",children:[r.jsx(h1,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"Reset"})]})]})]}),r.jsxs("div",{className:"fleet-status-row",children:[r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx(N1,{size:16,color:"#7C5F25","aria-hidden":"true"}),r.jsxs("span",{children:["Showing ",V.length," of ",it.length," vehicles",v!=="all"?` · ${v}`:""]})]}),r.jsx("div",{className:"fleet-category-pills",role:"group","aria-label":"Quick collection switcher",children:[{id:"all",label:"All (12)"},{id:"luxury",label:"Royal Luxury (6)"},{id:"vintage",label:"Heritage Vintage (6)"}].map(U=>r.jsx("button",{type:"button",className:`fleet-pill ${m===U.id?"active":""}`,onClick:()=>{g(U.id),E({collection:U.id})},children:U.label},U.id))})]}),V.length===0?r.jsxs("div",{className:"fleet-empty",children:[r.jsx("h2",{children:"NO MATCHING VEHICLES"}),r.jsx("p",{children:ku("Try clearing your marque filter or searching for a broader feature like “V12”, “Patratu”, or “Open-top”.")}),r.jsxs("button",{type:"button",className:"button stroke gold w250",onClick:F,children:["RESET ALL FILTERS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}):Y?r.jsxs(r.Fragment,{children:[D.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Royal Luxury Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:"ROYAL LUXURY COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[D.length," Flagships · 8 hrs / 80 km base"]})]}),xe(D)]}),_.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Heritage Vintage Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-right",children:[r.jsx("h2",{children:"HERITAGE VINTAGE COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[_.length," Classics · 6 hrs local base"]})]}),xe(_)]})]}):r.jsxs("section",{className:"fleet-group-section","aria-label":"Filtered Fleet Results",children:[H&&r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:v!=="all"?`${v.toUpperCase()} SELECTION`:m==="vintage"?"HERITAGE VINTAGE RESULTS":m==="luxury"?"ROYAL LUXURY RESULTS":"FILTERED RESULTS"}),r.jsxs("span",{className:"fleet-group-count",children:[V.length," Matched"]})]}),xe(V)]}),r.jsxs("div",{className:"fleet-note-strip mg-slide-right",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Planning a Multi-Car Baraat Convoy?"}),r.jsx("p",{children:ku("Pair our Heritage Vintage Tourer, Audi A3 Cabriolet, or Mercedes-Benz E-Class with coordinated Honda Civic and Toyota Innova Crysta family escort vehicles dressed in matching paint-safe florals.")})]}),r.jsxs(ae,{to:"/convoy",className:"button stroke gold w250",children:["VIEW CONVOY PACKAGES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]}),r.jsx(ra,{id:"fleet-inquiry"}),r.jsx(oa,{})]})},s2=({isOpen:o,onClose:c,carTitle:d,images:u,initialIndex:h=0})=>{const[m,g]=x.useState(h),[v,S]=x.useState(!0),[z,R]=x.useState(0),p=u.length>0?u:["/weddingrental/showcase/vintage-open-tourer-red.jpg"];if(x.useEffect(()=>{o&&(g(h),R(0),S(!0))},[o,h]),x.useEffect(()=>{if(!o)return;const D=_=>{_.key==="Escape"?c():_.key==="ArrowRight"?(g(H=>(H+1)%p.length),R(0)):_.key==="ArrowLeft"?(g(H=>(H-1+p.length)%p.length),R(0)):_.key===" "&&(_.preventDefault(),S(H=>!H))};return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[o,c,p.length]),x.useEffect(()=>{if(!o||!v||p.length<=1)return;const D=50,H=D/3600*100,Y=window.setInterval(()=>{R(F=>F+H>=100?(g(B=>(B+1)%p.length),0):F+H)},D);return()=>window.clearInterval(Y)},[o,v,p.length]),!o)return null;const E=()=>{g(D=>(D-1+p.length)%p.length),R(0)},V=()=>{g(D=>(D+1)%p.length),R(0)};return r.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`${d} Gallery Reel`,style:{position:"fixed",inset:0,zIndex:5e3,backgroundColor:"rgba(34, 4, 11, 0.96)",backdropFilter:"blur(12px)",color:"var(--color-ivory)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"1.75em var(--gutter)"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Gallery Reel"}),r.jsx("h2",{className:"heading-xs",style:{marginTop:"0.2em",color:"var(--color-ivory)"},children:d})]}),r.jsxs("button",{type:"button",onClick:c,className:"hover-text eyebrow paragraph-xs","aria-label":"Close gallery reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-ivory)"},children:[r.jsx("span",{children:"CLOSE"}),r.jsx(Sa,{size:16,"aria-hidden":"true"})]})]}),r.jsxs("div",{style:{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",margin:"1.5em 0",overflow:"hidden",border:"0.5px solid var(--color-gold-dim)",backgroundColor:"var(--color-wine-deep)"},children:[r.jsx("img",{src:p[m],alt:`${d} editorial view ${m+1}`,style:{width:"100%",height:"100%",maxHeight:"68dvh",objectFit:"cover"}}),p.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",onClick:E,"aria-label":"Previous gallery frame",style:{position:"absolute",left:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(x1,{size:16})}),r.jsx("button",{type:"button",onClick:V,"aria-label":"Next gallery frame",style:{position:"absolute",right:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(b1,{size:16})})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25em",borderTop:"0.5px solid var(--color-gold-dim)",paddingTop:"1em"},children:[r.jsxs("button",{type:"button",onClick:()=>S(D=>!D),"aria-label":v?"Pause reel":"Play reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-gold)",minWidth:"5.5em"},children:[v?r.jsx(Dg,{size:16}):r.jsx(Gu,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:v?"PAUSE":"PLAY"})]}),r.jsx("div",{style:{flex:1,display:"flex",alignItems:"center",gap:"0.5em"},children:p.map((D,_)=>{const H=_===m,Y=H?z:_<m?100:0;return r.jsx("button",{type:"button","aria-label":`Jump to frame ${_+1}`,onClick:()=>{g(_),R(0)},style:{flex:1,height:"4px",backgroundColor:"rgba(212, 175, 55, 0.22)",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,width:`${Y}%`,backgroundColor:"var(--color-gold)",transition:H?"none":"width 0.25s ease"}})},`${D}-${_}`)})}),r.jsxs("span",{className:"paragraph-xs eyebrow",style:{color:"var(--color-ivory-muted)",fontVariantNumeric:"tabular-nums"},children:[String(m+1).padStart(2,"0")," / ",String(p.length).padStart(2,"0")]})]})]})},Mu=[{id:"kanke-road",label:"Kanke Road",surcharge:0},{id:"morabadi",label:"Morabadi",surcharge:0},{id:"bariatu",label:"Bariatu",surcharge:0},{id:"ormanjhi",label:"Ormanjhi",surcharge:2500},{id:"patratu-valley",label:"Patratu Valley",surcharge:4500}],_u=[{id:"baraat-4h",label:"Baraat Arrival · 4 Hrs",multiplier:.75},{id:"wedding-8h",label:"Full Wedding Day · 8 Hrs",multiplier:1},{id:"royal-24h",label:"Royal Weekend · 24 Hrs",multiplier:2.1}],Hu=[{id:"marigold-rose",label:"Fresh Marigold & Rose",cost:3500},{id:"white-orchid",label:"White Orchid Minimal",cost:5500},{id:"unadorned",label:"Unadorned (Factory Finish)",cost:0}],wa=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),c2=({isOpen:o,onClose:c,car:d})=>{const[u,h]=x.useState("2026-11-24"),[m,g]=x.useState("kanke-road"),[v,S]=x.useState("wedding-8h"),[z,R]=x.useState("marigold-rose"),[p,E]=x.useState(!1),V=x.useMemo(()=>Mu.find(G=>G.id===m)??Mu[0],[m]),D=x.useMemo(()=>_u.find(G=>G.id===v)??_u[1],[v]),_=x.useMemo(()=>Hu.find(G=>G.id===z)??Hu[0],[z]),H=x.useMemo(()=>{const G=Math.round(d.baseRateInr*D.multiplier),ne=G+V.surcharge+_.cost;return{packageRate:G,zoneSurcharge:V.surcharge,decorCost:_.cost,total:ne}},[d.baseRateInr,D.multiplier,V.surcharge,_.cost]);if(!o)return null;const Y=["WEDDING CAR RENTAL RANCHI — RESERVATION BRIEF",`Vehicle: ${d.name} (${d.year}, ${d.category.toUpperCase()})`,`Chauffeur: ${d.chauffeur} · Dispatch Hub: ${d.hub}`,`Wedding Date: ${u||"TBD"}`,`Ranchi Venue Zone: ${V.label}`,`Service Package: ${D.label}`,`Floral Decor: ${_.label}`,"---",`Package Fare: ${wa(H.packageRate)}`,`Zone Dispatch: ${wa(H.zoneSurcharge)}`,`Floral Styling: ${wa(H.decorCost)}`,`Estimated Total: ${wa(H.total)}`].join(`
`),F=`mailto:bookings@weddingcarrentalranchi.in?subject=${encodeURIComponent(`Wedding Car Inquiry: ${d.name} (${u||"Date TBD"})`)}&body=${encodeURIComponent(Y)}`,B=async()=>{try{await navigator.clipboard.writeText(Y),E(!0),window.setTimeout(()=>E(!1),2e3)}catch{E(!1)}};return r.jsx("div",{role:"dialog","aria-modal":"true","aria-label":`Book ${d.name}`,style:{position:"fixed",inset:0,zIndex:5200,backgroundColor:"rgba(34, 4, 11, 0.88)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.25em",overflowY:"auto"},onClick:G=>{G.target===G.currentTarget&&c()},children:r.jsxs("div",{style:{width:"100%",maxWidth:"44em",backgroundColor:"var(--color-wine)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"2em",position:"relative",maxHeight:"92dvh",overflowY:"auto"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em",marginBottom:"1.5em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Ranchi Wedding Reservation & Instant Fare Estimator"}),r.jsx("h2",{className:"heading-s",style:{marginTop:"0.25em",color:"var(--color-ivory)"},children:d.name})]}),r.jsx("button",{type:"button",onClick:c,"aria-label":"Close booking estimator",style:{color:"var(--color-ivory-muted)",padding:"0.25em"},children:r.jsx(Sa,{size:20})})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(16em, 1fr))",gap:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Wedding Date"}),r.jsx("input",{type:"date",value:u,onChange:G=>h(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"}})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Ranchi Venue / Zone"}),r.jsx("select",{value:m,onChange:G=>g(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Mu.map(G=>r.jsxs("option",{value:G.id,children:[G.label," ",G.surcharge>0?`(+${wa(G.surcharge)})`:"(Included)"]},G.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Service Package"}),r.jsx("select",{value:v,onChange:G=>S(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:_u.map(G=>r.jsx("option",{value:G.id,children:G.label},G.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Floral Decor Styling"}),r.jsx("select",{value:z,onChange:G=>R(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Hu.map(G=>r.jsxs("option",{value:G.id,children:[G.label," ",G.cost>0?`(+${wa(G.cost)})`:""]},G.id))})]})]}),r.jsxs("div",{style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",padding:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsx("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:D.label}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:wa(H.packageRate)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Zone Dispatch (",V.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:wa(H.zoneSurcharge)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.75em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.75em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Floral Styling (",_.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:wa(H.decorCost)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Estimated Total (Chauffeur & Fuel Included)"}),r.jsx("span",{className:"heading-s","data-testid":"booking-total",style:{color:"var(--color-gold-light)",fontVariantNumeric:"tabular-nums"},children:wa(H.total)})]})]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"1em",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("button",{type:"button",onClick:B,style:{display:"inline-flex",alignItems:"center",gap:"0.5em",padding:"0.8em 1.25em",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",backgroundColor:"var(--color-wine-mid)"},children:[p?r.jsx(Kn,{size:16,color:"#D4AF37"}):r.jsx(Zb,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:p?"Copied Brief":"Copy Booking Brief"})]}),r.jsxs("a",{href:F,style:{display:"inline-flex",alignItems:"center",gap:"0.6em",padding:"0.85em 1.5em",backgroundColor:"var(--color-gold)",color:"var(--color-wine-deep)",fontWeight:600},children:[r.jsx(Ho,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:"Dispatch Booking Email"})]})]})]})})},Bu=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),$t=o=>o.trim().replace(/\s+(\S+)$/," $1"),Qn=o=>{const c=$t(o),d=c.split(/(white-glove)/gi);return d.length===1?c:d.map((u,h)=>/^white-glove$/i.test(u)?r.jsx("span",{style:{whiteSpace:"nowrap"},children:u},h):u)};function u2(o){const c=x.useRef(null);return x.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(g=>g.classList.add("is-visible"));return}const m=new IntersectionObserver(g=>{g.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),m.unobserve(v.target))})},{threshold:.12});return u.forEach(g=>{g.classList.contains("is-visible")||m.observe(g)}),()=>m.disconnect()},[o]),c}const d2=()=>{const{slug:o}=Sg(),c=x.useMemo(()=>(o?Bg(o):void 0)??it[0],[o]),d=x.useMemo(()=>q1(c.slug),[c.slug]),u=u2(c.slug),[h,m]=x.useState(c.showcaseImg),[g,v]=x.useState(!1),[S,z]=x.useState(0),[R,p]=x.useState(!1);x.useEffect(()=>{m(c.showcaseImg),v(!1),z(0),p(!1),window.scrollTo(0,0)},[c.slug,c.showcaseImg]);const E=x.useMemo(()=>{const B=[],G=ne=>{ne&&!B.includes(ne)&&B.push(ne)};return G(c.showcaseImg),c.galleryImages.forEach(G),c.realEvents.forEach(ne=>{ne.kind!=="clip"&&G(ne.src)}),B},[c.showcaseImg,c.galleryImages,c.realEvents]),V=B=>{if(!B){z(0),v(!0);return}const G=E.indexOf(B);z(G>=0?G:0),v(!0)},D=()=>{const B=document.getElementById("car-inquiry");B?B.scrollIntoView({behavior:"smooth",block:"start"}):p(!0)},_=c.packageBreakdown,H=Ql(c.name),Y=c.category==="luxury"?"LUXURY":"VINTAGE",F=c.category==="luxury"?"/fleet?collection=luxury":"/vintage";return r.jsxs("main",{ref:u,className:"car-detail-mg",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{className:"detail-inner",children:[r.jsxs("nav",{className:"detail-breadcrumb","aria-label":"Breadcrumb",children:[r.jsx(ae,{to:"/fleet",children:"FLEET"}),r.jsx(Xi,{size:14,"aria-hidden":"true"}),r.jsx(ae,{to:F,children:Y}),r.jsx(Xi,{size:14,"aria-hidden":"true"}),r.jsx("span",{className:"current",children:c.name})]}),r.jsxs("header",{className:"detail-header",children:[r.jsxs("div",{children:[r.jsxs("span",{className:"detail-badge",children:[c.badgeAccent," · ",c.locationHub]}),r.jsx("h1",{children:c.name}),r.jsxs("p",{className:"detail-subtitle",children:[Qn(c.chauffeurTier)," · ",c.seating," · Plate ",c.plateCode]})]}),r.jsxs("div",{className:"detail-meta-strip",children:[r.jsxs("div",{className:"detail-misc-line",children:[r.jsxs("span",{children:["YEAR ",c.year]}),r.jsx("span",{className:"sep",children:"|"}),r.jsx("span",{children:_.baseDurationKm})]}),r.jsx("h3",{className:"detail-rate",children:c.rate}),r.jsxs("div",{className:"detail-cta-row",children:[r.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"detail-btn-solid-gold",children:[r.jsx(Bo,{size:18,"aria-hidden":"true"}),r.jsx("span",{children:"WHATSAPP AVAILABILITY"})]}),r.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:D,children:["REQUEST BOOKING",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]}),r.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:()=>p(!0),children:[r.jsx(_b,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"ESTIMATOR"})]})]})]})]}),r.jsxs("div",{className:"detail-gallery-stage",children:[r.jsxs("button",{type:"button",className:"detail-main-image-btn",onClick:()=>V(h),"aria-label":`Open ${c.name} full gallery lightbox`,children:[r.jsx("img",{src:h,alt:`${c.name} showcase`}),r.jsxs("span",{className:"detail-zoom-pill",children:[r.jsx(a1,{size:16,"aria-hidden":"true"}),r.jsxs("span",{children:["VIEW GALLERY (",E.length,")"]})]})]}),E.length>1&&r.jsx("div",{className:"detail-thumbs",role:"list","aria-label":"Vehicle gallery thumbnails",children:E.map((B,G)=>r.jsx("button",{type:"button",className:`detail-thumb-btn ${h===B?"active":""}`,onClick:()=>{m(B),V(B)},"aria-label":`View ${c.name} photo ${G+1}`,children:r.jsx("img",{src:B,alt:`${c.name} gallery thumbnail ${G+1}`})},`${B}-${G}`))})]})]}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"TECHNICAL & PACKAGE DATA"}),r.jsx("p",{className:"detail-section-sub",children:"Transparent Ranchi Chauffeur Tariff · Zero Hidden Surcharges"}),r.jsxs("div",{className:"specs-two-col",children:[r.jsxs("div",{className:"spec-table mg-slide-left",role:"table","aria-label":`${c.name} specifications`,children:[r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Collection"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.category==="luxury"?"Royal Luxury Fleet":"Heritage Vintage Fleet"})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Model Year"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.year})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Dispatch Hub"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.locationHub})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Service Coverage"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.coverage})]}),c.specs.map(B=>r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:B.label}),r.jsx("span",{className:"spec-val",role:"cell",children:Qn(B.value)})]},B.label))]}),r.jsxs("div",{className:"package-card-grid mg-slide-right",children:[r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(kg,{size:14,"aria-hidden":"true"}),"Base Duration & Distance"]}),r.jsx("p",{className:"package-cell-value",children:_.baseDurationKm}),r.jsx("p",{className:"package-cell-copy",children:$t(`Standard rate: ${c.rate}`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsx("span",{className:"package-cell-label",children:"Extra Hour / Extra Km Rate"}),r.jsxs("p",{className:"package-cell-value",children:[Bu(_.extraHourRateInr)," / hr"]}),r.jsx("p",{className:"package-cell-copy",children:$t(`Extra distance: ${Bu(_.extraKmRateInr)} / km beyond base limit`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(e1,{size:14,"aria-hidden":"true"}),"Fuel Included"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:$t(_.fuelIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Mg,{size:14,"aria-hidden":"true"}),"Uniformed Chauffeur"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Qn(_.chauffeurIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Yu,{size:14,"aria-hidden":"true"}),"Included Floral / Ribbon Decor"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:$t(_.floralDecorOptions.included)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Yu,{size:14,"aria-hidden":"true"}),"Custom Floral Upgrade"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:$t(_.floralDecorOptions.customizable)})]}),r.jsxs("div",{className:"package-cell full",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(ed,{size:14,"aria-hidden":"true"}),"Multi-Car Baraat Convoy Package"]}),r.jsx("p",{className:"package-cell-value",children:_.convoyPackage.title}),r.jsx("p",{className:"package-cell-copy",children:$t(_.convoyPackage.composition)}),r.jsx("p",{className:"package-cell-copy",children:$t(_.convoyPackage.note)}),r.jsxs("div",{className:"convoy-rate-line",children:[r.jsxs("span",{className:"convoy-rate-num",children:["Starting ",Bu(_.convoyPackage.startingRateInr)]}),r.jsxs(ae,{to:"/convoy",className:"button stroke gold",children:["EXPLORE CONVOY TIERS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})]})]})]})}),r.jsx("section",{className:"detail-section sand",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"DESCRIPTION"}),r.jsx("p",{className:"detail-section-sub",children:"Crafted for Ranchi Baraats, Vidaais & Grand Receptions"}),r.jsxs("div",{className:"description-grid",children:[r.jsxs("div",{className:"mg-slide-left",children:[r.jsx("p",{className:"description-copy",children:Qn(c.description)}),r.jsx("div",{className:"highlights-grid",children:c.highlights.map(B=>r.jsxs("div",{className:"highlight-box",children:[r.jsx("h4",{children:Qn(B.category)}),r.jsx("ul",{children:B.items.map(G=>r.jsxs("li",{children:[r.jsx(Kn,{size:15,color:"#7C5F25",style:{flexShrink:0},"aria-hidden":"true"}),r.jsx("span",{children:Qn(G)})]},G))})]},B.category))})]}),r.jsx("div",{className:"reviews-stack mg-slide-right",children:c.reviews.map((B,G)=>r.jsxs("blockquote",{className:"review-card",style:{margin:0},children:[r.jsx("div",{style:{display:"inline-flex",gap:4},"aria-label":`${B.rating} out of 5 stars`,children:[1,2,3,4,5].map(ne=>r.jsx(C1,{size:14,fill:ne<=Math.round(B.rating)?"#7C5F25":"transparent",stroke:"#7C5F25","aria-hidden":"true"},ne))}),r.jsxs("p",{className:"review-quote",children:["“",Qn(B.quote),"”"]}),r.jsx("div",{className:"review-author",children:B.author})]},G))})]}),r.jsxs("div",{className:"trust-inline-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsx("strong",{children:Vl.title}),r.jsx("span",{children:$t(`${Ut.title} · ${Ut.weddingsServed} · Arrives ${Vl.arrivalWindow} early with standby backup support.`)})]}),r.jsxs(ae,{to:"/faq",className:"button stroke gold",children:["READ BOOKING FAQ",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"REAL EVENT GALLERY & CLIPS"}),r.jsx("p",{className:"detail-section-sub",children:"Verified Ranchi Weddings & Upcoming Couple Media Slots"}),r.jsx("div",{className:"events-grid-mg",children:c.realEvents.map((B,G)=>B.src&&B.kind==="clip"?r.jsxs("div",{className:`event-photo-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{className:"event-photo-frame",children:[r.jsx("video",{src:B.src,controls:!0,playsInline:!0,muted:!0,loop:!0,preload:"metadata","aria-label":`${B.title} — ${B.venue}`,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),r.jsxs("span",{className:"event-badge-overlay",style:{pointerEvents:"none"},children:[r.jsx(Gp,{size:13,"aria-hidden":"true"}),r.jsx("span",{children:"EVENT CLIP"})]})]}),r.jsxs("div",{className:"event-body",children:[r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title}),r.jsx("p",{className:"event-caption",children:$t(B.caption)})]})]},B.id):B.src?r.jsxs("button",{type:"button",className:`event-photo-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,onClick:()=>V(B.src),"aria-label":`Open ${B.title} at ${B.venue}`,children:[r.jsxs("div",{className:"event-photo-frame",children:[r.jsx("img",{src:B.src,alt:`${B.title} — ${B.venue}`}),r.jsxs("span",{className:"event-badge-overlay",children:[r.jsx(Iu,{size:13,"aria-hidden":"true"}),r.jsx("span",{children:"REAL PHOTO"})]})]}),r.jsxs("div",{className:"event-body",children:[r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title}),r.jsx("p",{className:"event-caption",children:$t(B.caption)})]})]},B.id):r.jsxs("div",{className:`event-placeholder-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{children:[r.jsx("div",{className:"placeholder-icon-badge","aria-hidden":"true",children:B.kind==="clip"?r.jsx(Gp,{size:20}):r.jsx(Iu,{size:20})}),r.jsx("span",{className:"placeholder-tag",children:B.kind==="clip"?"WEDDING CLIP SLOT":"CLIENT PHOTO SLOT"}),r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title})]}),r.jsx("p",{className:"event-caption",children:$t(B.caption)})]},B.id))})]})}),r.jsx("section",{className:"next-car-band",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("p",{className:"detail-section-sub",style:{marginBottom:18},children:"NEXT VEHICLE"}),r.jsxs("div",{className:"next-car-card",children:[r.jsx(ae,{to:`/car/${d.slug}`,className:"next-car-image mg-slide-left",children:r.jsx("img",{src:d.showcaseImg,alt:d.name})}),r.jsxs("div",{className:"next-car-copy mg-slide-right",children:[r.jsxs("div",{className:"next-car-meta",children:[d.category==="luxury"?"ROYAL LUXURY":"HERITAGE VINTAGE"," · YEAR"," ",d.year," · ",d.packageBreakdown.baseDurationKm]}),r.jsx("h3",{children:d.name}),r.jsx("p",{className:"next-car-rate",children:d.rate}),r.jsx(ae,{to:`/car/${d.slug}`,className:"button stroke gold w250",children:r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx("span",{children:"EXPLORE VEHICLE"}),r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})]})]})}),r.jsx(ra,{id:"car-inquiry",preselectedCar:c.name}),r.jsx(oa,{}),r.jsx(s2,{isOpen:g,onClose:()=>v(!1),carTitle:c.name,images:E,initialIndex:S}),r.jsx(c2,{isOpen:R,onClose:()=>p(!1),car:{name:c.name,slug:c.slug,category:c.category,baseRateInr:c.baseRateInr,year:Number(c.year)||2024,hub:c.locationHub,chauffeur:c.chauffeurTier}})]})},f2=()=>r.jsx("main",{style:{minHeight:"75vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"6rem 1.5rem 4rem",background:"#152a16",color:"#f5efe6",textAlign:"center"},children:r.jsxs("div",{style:{maxWidth:"600px"},children:[r.jsx("p",{style:{letterSpacing:"0.18em",textTransform:"uppercase",fontSize:"0.8rem",opacity:.75},children:"404 — Page Not Found"}),r.jsx("h1",{style:{fontSize:"clamp(2rem, 4vw, 3rem)",margin:"0.75rem 0 1rem"},children:"This Route Is Not In Our Convoy"}),r.jsx("p",{style:{opacity:.85,lineHeight:1.6,marginBottom:"2rem"},children:"The page you requested may have moved. Explore our chauffeur-driven luxury and 1934 vintage wedding cars in Ranchi below, or call our concierge directly."}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",justifyContent:"center"},children:[r.jsx(ae,{to:"/",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Home"}),r.jsx(ae,{to:"/fleet",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Wedding Fleet"}),r.jsx(ae,{to:"/vintage",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"1934 Vintage Tourer"}),r.jsx(ae,{to:"/contact",style:{padding:"0.75rem 1.25rem",border:"1px solid rgba(245, 239, 230, 0.35)",color:"#f5efe6",textDecoration:"none"},children:"Book Now"}),r.jsxs("a",{href:lt.phoneHref,style:{padding:"0.75rem 1.25rem",background:"#f5efe6",color:"#152a16",textDecoration:"none",fontWeight:600},children:["Call ",lt.phone]})]})]})}),m2=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),Ce=o=>o.trim().replace(/\s+(\S+)$/," $1"),Vg=o=>{const c=Ce(o),d=c.split(/(white-glove)/gi);return d.length===1?c:d.map((u,h)=>/^white-glove$/i.test(u)?r.jsx("span",{style:{whiteSpace:"nowrap"},children:u},h):u)};function bn(o){const c=x.useRef(null);return x.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(g=>g.classList.add("is-visible"));return}const m=new IntersectionObserver(g=>{g.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),m.unobserve(v.target))})},{threshold:.12});return u.forEach(g=>{g.classList.contains("is-visible")||m.observe(g)}),()=>m.disconnect()},[o]),c}const wn=`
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
`,Nn=({eyebrow:o,title:c,lead:d})=>r.jsx("section",{className:"info-hero",children:r.jsxs("div",{className:"info-container",children:[r.jsx("p",{className:"info-eyebrow",children:o}),r.jsx("h1",{children:c}),r.jsx("p",{className:"info-hero-lead",children:Vg(d)})]})}),h2=[{year:"2002",title:"Founded on Kanke Road, Ranchi",detail:"Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures."},{year:"2011",title:"Preferred Partner Across Ranchi Hotels",detail:"Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals."},{year:"2018",title:"Heritage Vintage Restoration Wing",detail:"Introduced flatbed-staged classics led by the 1934 Crimson & Silver Open-Top Tourer for grand open-air Ranchi baraat entries."},{year:"2026",title:"1,400+ Royal Baraats & Vidaais",detail:"Operating Jharkhand’s curated fleet of 5 signature luxury and vintage wedding cars with dedicated standby backup protection on peak lagan dates."}],p2=()=>{const o=bn();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:`EST. ${Ut.since} · RANCHI, JHARKHAND`,title:"ABOUT OUR HERITAGE",lead:Ut.summary}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-stats-grid",children:[r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"2002"}),r.jsx("p",{className:"info-stat-label",children:"Serving Ranchi Since"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"1,400+"}),r.jsx("p",{className:"info-stat-label",children:"Royal Baraats & Vidaais"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"30–45 MIN"}),r.jsx("p",{className:"info-stat-label",children:"Early Muhurat Arrival"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"5"}),r.jsx("p",{className:"info-stat-label",children:"Luxury & Vintage Icons"})]})]})})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsx("div",{className:"info-image-frame mg-slide-left",children:r.jsx("img",{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",alt:"Polar White Mercedes-Benz E-Class flagship staged in Ranchi"})}),r.jsxs("div",{className:"info-split-copy mg-slide-right",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:Ut.title}),r.jsx("h2",{className:"info-band-title",children:"RANCHI'S WEDDING TRANSPORT ATELIER"}),r.jsx("p",{className:"info-copy",children:Ce(`Across ${Ut.venues.join(", ")}, our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs.`)}),r.jsxs("p",{className:"info-copy",children:[r.jsxs("strong",{children:[Vl.title,":"]})," ",Ce(Vl.description)]}),r.jsxs("div",{className:"info-cta-row",children:[r.jsxs(ae,{to:"/fleet",className:"button stroke gold w250",children:["EXPLORE THE FLEET",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]}),r.jsxs(ae,{to:"/faq",className:"button stroke gold w200",children:["READ POLICIES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CHAUFFEUR & PROTOCOL STANDARDS"}),r.jsxs("p",{className:"info-band-sub",children:["Strictly Chauffeur-Driven ·"," ",r.jsx("span",{style:{whiteSpace:"nowrap"},children:"White-Glove"})," Ceremonial Dress Code"]}),r.jsxs("div",{className:"info-grid-3",children:[r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(Mg,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Modern Luxury Livery"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Ce("Chauffeurs assigned to the Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic, and Toyota Innova Crysta arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol.")})]}),r.jsxs("article",{className:"info-card mg-slide-right",children:[r.jsx(zg,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Vintage Concours Attire"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Ce("Heritage models including the 1934 Crimson & Silver Open-Top Tourer are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant.")})]}),r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(ed,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Standby Backup Guarantee"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Ce("During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips.")})]})]})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"OUR JOURNEY"}),r.jsx("p",{className:"info-band-sub",children:"Two Decades of Royal Arrivals Across Jharkhand"}),r.jsx("div",{children:h2.map((c,d)=>r.jsxs("div",{className:`info-milestone-row ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("div",{className:"info-milestone-year",children:c.year}),r.jsxs("div",{children:[r.jsx("h3",{className:"info-milestone-title",children:c.title}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Ce(c.detail)})]})]},c.year))})]})}),r.jsx(ra,{id:"about-inquiry"}),r.jsx(oa,{})]})},g2=[{name:"THE WHITE EXECUTIVE CONVOY",tier:"FLAGSHIP + 2 FAMILY ESCORTS",rate:36e3,composition:"White Mercedes-Benz E-Class lead + White Honda Civic & Toyota Innova Crysta escorts",highlights:["Matching ivory phalaenopsis orchid & silk ribbon styling","Dedicated route pilot & 30–45 min early venue staging","Synchronized portico entrance at Chanakya BNR or Radisson Blu"]},{name:"ROYAL FAMILY ESCORT TRIO",tier:"VIP GUEST & ELDER SUITE",rate:39e3,composition:"3x Super White Toyota Innova Crysta 2.4 Z synchronized family & airport fleet",highlights:["Coordinated colour-matched jasmine garlands across every vehicle","Plush 2nd-row captain chairs for parents, elders & heavy bridal attire","Flexible extra-hour standby buffer for late-night vidaais"]},{name:"CRIMSON HERITAGE & AC VIDAAI",tier:"HERITAGE BARAAT + AC VIDAAI",rate:112e3,composition:"1934 Crimson & Silver Open-Top Tourer + White Mercedes-Benz E-Class (AC)",highlights:["Open-top 1930s roadster drama for the evening baraat procession","Whisper-quiet air-conditioned E-Class waiting for late-night vidaai","Flatbed staging & dedicated mechanical attendant included locally"]},{name:"RED-CARPET CONVERTIBLE DUO",tier:"OPEN-TOP CINEMA & FAMILY",rate:62e3,composition:"Audi A3 Cabriolet (Misano Red) + White Mercedes-Benz E-Class family escort",highlights:["18-second power soft top for open-air groom & couple portraits","Show-wax ceramic detailing ahead of evening venue spotlights","Optional minimal unadorned finish for cinematic wedding films"]}],y2=()=>{const o=bn();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:"MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS",title:"CONVOY & DECOR",lead:"Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"BARAAT & FAMILY CONVOY TIERS"}),r.jsx("p",{className:"info-band-sub",children:"Synchronized Multi-Car Arrivals Across Ranchi"}),r.jsx("div",{className:"info-grid-2",children:g2.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.tier}),r.jsx("h3",{children:c.name}),r.jsxs("p",{className:"info-card-rate",children:["Starting ",m2(c.rate)]}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Ce(c.composition)}),r.jsx("ul",{className:"info-checklist",children:c.highlights.map(u=>r.jsxs("li",{children:[r.jsx(Kn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce(u)})]},u))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:18},children:r.jsxs("a",{href:Ql(c.name),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:["CHECK CONVOY AVAILABILITY",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]},c.name))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"PAINT-SAFE BRIDAL FLORAL & RIBBON POLICY"}),r.jsx("p",{className:"info-band-sub",children:"Included Styling & Outside Florist Guidelines"}),r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Yu,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Permitted & Recommended"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(Kn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Soft cotton, organza, or satin ribbons tied around mirrors and handles")})]}),r.jsxs("li",{children:[r.jsx(Kn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Padded florist foam collars and paint-safe suction cups on modern clearcoats")})]}),r.jsxs("li",{children:[r.jsx(Kn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands")})]}),r.jsxs("li",{children:[r.jsx(Kn,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Outside wedding florists welcome at zero extra surcharge with prior coordination")})]})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",style:{borderTopColor:"#133922"},children:[r.jsx(ed,{size:28,color:"#133922","aria-hidden":"true"}),r.jsx("h3",{children:"Strictly Prohibited on Fleet Paint"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(Sa,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets")})]}),r.jsxs("li",{children:[r.jsx(Sa,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer")})]}),r.jsxs("li",{children:[r.jsx(Sa,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No wet dye-bleeding garlands or synthetic colour powders near open interiors")})]}),r.jsxs("li",{children:[r.jsx(Sa,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No heavy structural props mounted directly on heritage brass lamps or roofs")})]})]})]})]})]})}),r.jsx(ra,{id:"convoy-inquiry"}),r.jsx(oa,{})]})},x2=[{title:"BARAAT ARRIVAL",subtitle:"6–8 HRS · OPEN-TOP & CONVERTIBLE",description:"Staged 30–45 minutes before the band starts. Ideal for the 1934 Crimson & Silver Open-Top Tourer or Misano Red Audi A3 Cabriolet with route-pilot pacing.",recommended:"1934 Open-Top Tourer · Audi A3 Cabriolet"},{title:"VIDAAI & DEPARTURE",subtitle:"8 HRS · ACOUSTIC COMFORT",description:"Plush leather seating and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.",recommended:"Mercedes-Benz E-Class · Honda Civic"},{title:"GRAND RECEPTION",subtitle:"8 HRS / 80 KM · PORTICO PROTOCOL",description:"Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.",recommended:"Mercedes-Benz E-Class · Toyota Innova Crysta"},{title:"PRE-WEDDING SHOOTS",subtitle:"HALF-DAY & GOLDEN HOUR",description:'Curated vintage and convertible silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',recommended:"Audi A3 Cabriolet · 1934 Open-Top Tourer"}],v2=()=>{const o=bn();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:"RANCHI CITY & OUTSTATION JHARKHAND",title:"BARAAT & EVENTS",lead:"Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CEREMONY PACKAGES"}),r.jsx("p",{className:"info-band-sub",children:"Tailored Duration, Decor & Chauffeur Etiquette"}),r.jsx("div",{className:"info-grid-2",children:x2.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.subtitle}),r.jsx("h3",{children:c.title}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Vg(c.description)}),r.jsxs("p",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",letterSpacing:"0.06em",color:"#133922",margin:"8px 0 0",textTransform:"uppercase"},children:["Recommended: ",r.jsx("span",{style:{color:"#7C5F25"},children:c.recommended})]})]},c.title))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsxs("div",{className:"info-split-copy mg-slide-left",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:"PRIMARY & OUTSTATION COVERAGE"}),r.jsx("h2",{className:"info-band-title",children:"SERVING ALL JHARKHAND"}),r.jsx("p",{className:"info-copy",children:Ce(vn.terms)}),r.jsxs("div",{className:"coverage-chips",children:[r.jsxs("span",{className:"coverage-chip",children:[vn.primary," (Base)"]}),vn.outstation.map(c=>r.jsx("span",{className:"coverage-chip",children:c},c))]}),r.jsxs(ae,{to:"/fleet",className:"button stroke gold w250",children:["BROWSE ALL VEHICLES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}),r.jsx("div",{className:"info-image-frame mg-slide-right",children:r.jsx("img",{src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",alt:"White Toyota Innova Crysta staged for destination Jharkhand wedding"})})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"KEY BOOKING QUESTIONS"}),r.jsx("p",{className:"info-band-sub",children:"Quick Policy Preview Before You Reserve"}),r.jsx("div",{className:"info-grid-3",children:Il.slice(0,3).map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:c.question}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.94rem"},children:Ce(c.answer)})]},c.id))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:40},children:r.jsxs(ae,{to:"/faq",className:"button stroke gold w250",children:["VIEW ALL 6 FAQS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx(ra,{id:"events-inquiry"}),r.jsx(oa,{})]})},b2=()=>{const o=bn();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:"12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS",title:"VENUES & PARTNERS",lead:"Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"RANCHI HOSPITALITY & ATELIER NETWORK"}),r.jsxs("p",{className:"info-band-sub",children:[Ut.title," · ",Ut.weddingsServed]}),r.jsx("div",{className:"venue-partner-grid",children:Lg.map((c,d)=>r.jsx("article",{className:`venue-tile ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:r.jsxs("div",{children:[r.jsx("p",{className:"venue-tile-cat",children:c.category}),r.jsx("h3",{children:c.name}),r.jsx("p",{children:Ce(c.description)})]})},c.slug))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:52},children:r.jsxs(ae,{to:"/fleet",className:"button stroke gold w250",children:["VIEW MATCHING FLEET",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx(ra,{id:"venues-inquiry"}),r.jsx(oa,{})]})},w2=()=>{const[o,c]=x.useState("all"),d=bn(o),u=x.useMemo(()=>Array.from(new Set(Ou.map(g=>g.year))).sort((g,v)=>Number(v)-Number(g)),[]),h=x.useMemo(()=>o==="all"?Ou:Ou.filter(m=>m.year===o),[o]);return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:"REAL RANCHI WEDDING DISPATCHES",title:"STORIES",lead:"Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsxs("div",{className:"story-filter-row",role:"group","aria-label":"Filter stories by year",children:[r.jsx("button",{type:"button",className:`story-filter-btn ${o==="all"?"active":""}`,onClick:()=>c("all"),children:"All Years"}),u.map(m=>r.jsx("button",{type:"button",className:`story-filter-btn ${o===m?"active":""}`,onClick:()=>c(m),children:m},m))]}),r.jsx("div",{className:"info-grid-3",children:h.map((m,g)=>r.jsxs("article",{className:`story-card ${g%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{className:"story-card-img",children:[r.jsx("img",{src:m.image,alt:`${m.title} — ${m.venue}`}),r.jsx("span",{className:"story-year-pill",children:m.year})]}),r.jsxs("div",{className:"story-card-body",children:[r.jsxs("p",{className:"info-card-meta",children:[r.jsx(Iu,{size:13,style:{verticalAlign:"middle",marginRight:6}}),m.venue]}),r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.5rem",textTransform:"uppercase",color:"#133922",margin:0,textWrap:"balance"},children:m.title}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"0.92rem",letterSpacing:"0.08em",textTransform:"uppercase",color:"#7C5F25",margin:0},children:m.carName}),r.jsx("p",{className:"info-copy info-prose",style:{margin:"6px 0 0",fontSize:"0.94rem"},children:Ce(m.excerpt)})]})]},m.id))})]})}),r.jsx(ra,{id:"stories-inquiry"}),r.jsx(oa,{})]})},N2=()=>{var h;const[o,c]=x.useState(((h=Il[0])==null?void 0:h.id)??null),d=bn(),u=m=>{c(g=>g===m?null:m)};return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:"TRANSPARENT RANCHI POLICIES",title:"FREQUENTLY ASKED QUESTIONS",lead:"Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("div",{className:"faq-accordion",role:"list",children:Il.map((m,g)=>{const v=o===m.id,S=`faq-panel-${m.id}`,z=`faq-trigger-${m.id}`;return r.jsxs("div",{className:`faq-row ${g%2===0?"mg-slide-left":"mg-slide-right"}`,"data-open":v?"true":"false",role:"listitem",children:[r.jsxs("button",{id:z,type:"button",className:"faq-row-trigger","aria-expanded":v,"aria-controls":S,onClick:()=>u(m.id),children:[r.jsx("span",{className:"faq-row-num",children:String(g+1).padStart(2,"0")}),r.jsx("span",{className:"faq-row-q",children:m.question}),r.jsx(Vb,{size:22,className:"faq-row-chevron","aria-hidden":"true"})]}),r.jsx("div",{id:S,role:"region","aria-labelledby":z,className:"faq-row-panel",children:r.jsx("div",{className:"faq-row-panel-inner",children:r.jsx("p",{className:"faq-row-answer",children:Ce(m.answer)})})})]},m.id)})}),r.jsxs("div",{className:"faq-concierge-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsxs("p",{className:"info-card-meta",style:{marginBottom:6},children:[r.jsx(kg,{size:13,style:{verticalAlign:"middle",marginRight:6}}),"STILL HAVE A QUESTION?"]}),r.jsx("p",{className:"info-copy",style:{color:"#ffffff",margin:"0 auto"},children:Ce("Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability.")})]}),r.jsxs("a",{href:Ql("Royal Wedding Fleet"),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:[r.jsx(Bo,{size:16,style:{verticalAlign:"middle",marginRight:8}}),"WHATSAPP CONCIERGE",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})}),r.jsx(ra,{id:"faq-inquiry"}),r.jsx(oa,{})]})},S2=()=>{const o=bn();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:"KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH",title:"CONTACT US",lead:"Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-contact-cards",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Pu,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Address"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[lt.company,r.jsx("br",{}),lt.address,r.jsx("br",{}),Ce(lt.regNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(zo,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Direct Concierge"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[r.jsx("a",{href:lt.phoneHref,style:{color:"#133922",fontWeight:600},children:lt.phone}),r.jsx("br",{}),r.jsx(Ho,{size:14,style:{verticalAlign:"middle",marginRight:6}}),r.jsx("a",{href:`mailto:${lt.email}`,style:{color:"#133922"},children:lt.email})]})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Og,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Opening Hours"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[lt.hoursWeekday,r.jsx("br",{}),lt.hoursPeak,r.jsx("br",{}),Ce(lt.hoursNote)]})]})]})})}),r.jsx(ra,{id:"contact-form"}),r.jsx(oa,{})]})},tg=[{slug:"privacy",label:"Privacy Policy"},{slug:"consent",label:"Inquiry Consent"},{slug:"terms",label:"Terms & Policies"},{slug:"sitemap",label:"Sitemap"},{slug:"hours",label:"Opening Hours"}],j2=()=>{const{slug:o="terms"}=Sg(),c=tg.some(m=>m.slug===o)?o:"terms",d=bn(c),h={privacy:{eyebrow:"DATA PROTECTION & DISCRETION",title:"PRIVACY POLICY",lead:"How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules."},consent:{eyebrow:"COMMUNICATION CONSENT",title:"INQUIRY CONSENT",lead:"Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request."},terms:{eyebrow:"BOOKING & FLEET STANDARDS",title:"TERMS & POLICIES",lead:"Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules."},sitemap:{eyebrow:"SITE DIRECTORY",title:"SITEMAP",lead:"Complete index of pages, luxury flagships, heritage vintage icons, and policy resources."},hours:{eyebrow:"SHOWROOM & DISPATCH SCHEDULE",title:"OPENING HOURS",lead:"Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand."}}[c];return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:wn}),r.jsx(Nn,{eyebrow:h.eyebrow,title:h.title,lead:h.lead}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("nav",{className:"legal-tabs","aria-label":"Legal and information sections",children:tg.map(m=>r.jsx(ae,{to:`/legal/${m.slug}`,className:`legal-tab ${c===m.slug?"active":""}`,children:m.label},m.slug))}),c==="privacy"&&r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Client Privacy & Discretion"}),r.jsx("p",{className:"info-copy info-prose",children:Ce("We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number.")}),r.jsx("p",{className:"info-copy info-prose",children:Ce("Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval.")}),r.jsxs("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:["To request deletion of your inquiry record, email"," ",r.jsx("a",{href:`mailto:${lt.email}`,style:{color:"#7C5F25"},children:lt.email}),"."]})]}),c==="consent"&&r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Inquiry & WhatsApp Consent"}),r.jsx("p",{className:"info-copy info-prose",children:Ce("By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date.")}),r.jsx("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:Ce("We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk.")})]}),c==="terms"&&r.jsx("div",{className:"info-grid-2",children:Il.map((m,g)=>r.jsxs("article",{className:`info-card ${g%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:m.question}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.96rem"},children:Ce(m.answer)})]},m.id))}),c==="hours"&&r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Og,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Viewing & Bookings"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[lt.hoursWeekday,r.jsx("br",{}),Ce(lt.hoursNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(Lb,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Chauffeur Dispatch Window"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[lt.hoursPeak,r.jsx("br",{}),Ce(`${Vl.arrivalWindow} early staging ahead of scheduled muhurat times.`)]})]})]}),c==="sitemap"&&r.jsxs("div",{className:"sitemap-grid",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Core Pages"}),r.jsxs("ul",{className:"sitemap-list",children:[r.jsx("li",{children:r.jsx(ae,{to:"/",children:"Home"})}),r.jsx("li",{children:r.jsx(ae,{to:"/fleet",children:"All Wedding Fleet (12)"})}),r.jsx("li",{children:r.jsx(ae,{to:"/vintage",children:"Heritage Vintage Fleet (6)"})}),r.jsx("li",{children:r.jsx(ae,{to:"/convoy",children:"Convoy & Decor"})}),r.jsx("li",{children:r.jsx(ae,{to:"/events",children:"Baraat & Events"})}),r.jsx("li",{children:r.jsx(ae,{to:"/venues",children:"Venues & Partners"})}),r.jsx("li",{children:r.jsx(ae,{to:"/stories",children:"Wedding Stories"})}),r.jsx("li",{children:r.jsx(ae,{to:"/about",children:"About Our Heritage"})}),r.jsx("li",{children:r.jsx(ae,{to:"/faq",children:"FAQ & Policies"})}),r.jsx("li",{children:r.jsx(ae,{to:"/contact",children:"Contact Us"})})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Royal Luxury Fleet"}),r.jsx("ul",{className:"sitemap-list",children:it.filter(m=>m.category==="luxury").map(m=>r.jsx("li",{children:r.jsx(ae,{to:`/car/${m.slug}`,children:m.name})},m.slug))})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Heritage Vintage Fleet"}),r.jsx("ul",{className:"sitemap-list",children:it.filter(m=>m.category==="vintage").map(m=>r.jsx("li",{children:r.jsx(ae,{to:`/car/${m.slug}`,children:m.name})},m.slug))})]})]})]})}),r.jsx(ra,{id:"legal-inquiry"}),r.jsx(oa,{})]})},C2=()=>{const{pathname:o,hash:c}=Et();return x.useEffect(()=>{if(c){const d=document.getElementById(c.slice(1));if(d){d.scrollIntoView({behavior:"smooth",block:"start"});return}}window.scrollTo(0,0)},[o,c]),null},R2=()=>{const o=Et(),[c,d]=x.useState(!1),u=o.pathname==="/fleet"||o.pathname==="/vintage"||o.pathname.startsWith("/car/");return r.jsxs(r.Fragment,{children:[r.jsx(W1,{}),r.jsx(Ab,{}),r.jsx(C2,{}),r.jsx(M1,{invert:u,searchOpen:c,onOpenSearch:()=>d(!0)}),r.jsx(Y1,{isOpen:c,onClose:()=>d(!1)}),r.jsxs(Qv,{children:[r.jsx(Rt,{path:"/",element:r.jsx(i2,{})}),r.jsx(Rt,{path:"/fleet",element:r.jsx(eg,{initialCategory:"all"})}),r.jsx(Rt,{path:"/vintage",element:r.jsx(eg,{initialCategory:"vintage"})}),r.jsx(Rt,{path:"/car/:slug",element:r.jsx(d2,{})}),r.jsx(Rt,{path:"/about",element:r.jsx(p2,{})}),r.jsx(Rt,{path:"/convoy",element:r.jsx(y2,{})}),r.jsx(Rt,{path:"/events",element:r.jsx(v2,{})}),r.jsx(Rt,{path:"/venues",element:r.jsx(b2,{})}),r.jsx(Rt,{path:"/stories",element:r.jsx(w2,{})}),r.jsx(Rt,{path:"/faq",element:r.jsx(N2,{})}),r.jsx(Rt,{path:"/contact",element:r.jsx(S2,{})}),r.jsx(Rt,{path:"/legal/:slug",element:r.jsx(j2,{})}),r.jsx(Rt,{path:"*",element:r.jsx(f2,{})})]})]})};function E2(){return r.jsx(yb,{basename:"/weddingrental/",children:r.jsx(R2,{})})}Kx.createRoot(document.getElementById("root")).render(r.jsx(x.StrictMode,{children:r.jsx(E2,{})}));
