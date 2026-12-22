(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))u(h);new MutationObserver(h=>{for(const m of h)if(m.type==="childList")for(const y of m.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&u(y)}).observe(document,{childList:!0,subtree:!0});function d(h){const m={};return h.integrity&&(m.integrity=h.integrity),h.referrerPolicy&&(m.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?m.credentials="include":h.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function u(h){if(h.ep)return;h.ep=!0;const m=d(h);fetch(h.href,m)}})();var yu={exports:{}},Li={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ep;function Dx(){if(Ep)return Li;Ep=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function d(u,h,m){var y=null;if(m!==void 0&&(y=""+m),h.key!==void 0&&(y=""+h.key),"key"in h){m={};for(var v in h)v!=="key"&&(m[v]=h[v])}else m=h;return h=m.ref,{$$typeof:o,type:u,key:y,ref:h!==void 0?h:null,props:m}}return Li.Fragment=c,Li.jsx=d,Li.jsxs=d,Li}var Rp;function Mx(){return Rp||(Rp=1,yu.exports=Dx()),yu.exports}var r=Mx(),xu={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tp;function _x(){if(Tp)return ce;Tp=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),y=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),R=Symbol.for("react.view_transition"),V=Symbol.iterator;function D(w){return w===null||typeof w!="object"?null:(w=V&&w[V]||w["@@iterator"],typeof w=="function"?w:null)}var k={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,I={};function $(w,q,ee){this.props=w,this.context=q,this.refs=I,this.updater=ee||k}$.prototype.isReactComponent={},$.prototype.setState=function(w,q){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,q,"setState")},$.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function B(){}B.prototype=$.prototype;function G(w,q,ee){this.props=w,this.context=q,this.refs=I,this.updater=ee||k}var ae=G.prototype=new B;ae.constructor=G,H(ae,$.prototype),ae.isPureReactComponent=!0;var xe=Array.isArray;function U(){}var Z={H:null,A:null,T:null,S:null},fe=Object.prototype.hasOwnProperty;function Q(w,q,ee){var W=ee.ref;return{$$typeof:o,type:w,key:q,ref:W!==void 0?W:null,props:ee}}function le(w,q){return Q(w.type,q,w.props)}function ve(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function Ue(w){var q={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(ee){return q[ee]})}var Je=/\/+/g;function ze(w,q){return typeof w=="object"&&w!==null&&w.key!=null?Ue(""+w.key):q.toString(36)}function X(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(U,U):(w.status="pending",w.then(function(q){w.status==="pending"&&(w.status="fulfilled",w.value=q)},function(q){w.status==="pending"&&(w.status="rejected",w.reason=q)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function ne(w,q,ee,W,Ne){var je=typeof w;(je==="undefined"||je==="boolean")&&(w=null);var Re=!1;if(w===null)Re=!0;else switch(je){case"bigint":case"string":case"number":Re=!0;break;case"object":switch(w.$$typeof){case o:case c:Re=!0;break;case E:return Re=w._init,ne(Re(w._payload),q,ee,W,Ne)}}if(Re)return Ne=Ne(w),Re=W===""?"."+ze(w,0):W,xe(Ne)?(ee="",Re!=null&&(ee=Re.replace(Je,"$&/")+"/"),ne(Ne,q,ee,"",function(ja){return ja})):Ne!=null&&(ve(Ne)&&(Ne=le(Ne,ee+(Ne.key==null||w&&w.key===Ne.key?"":(""+Ne.key).replace(Je,"$&/")+"/")+Re)),q.push(Ne)),1;Re=0;var P=W===""?".":W+":";if(xe(w))for(var se=0;se<w.length;se++)W=w[se],je=P+ze(W,se),Re+=ne(W,q,ee,je,Ne);else if(se=D(w),typeof se=="function")for(w=se.call(w),se=0;!(W=w.next()).done;)W=W.value,je=P+ze(W,se++),Re+=ne(W,q,ee,je,Ne);else if(je==="object"){if(typeof w.then=="function")return ne(X(w),q,ee,W,Ne);throw q=String(w),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Re}function re(w,q,ee){if(w==null)return w;var W=[],Ne=0;return ne(w,W,"","",function(je){return q.call(ee,je,Ne++)}),W}function L(w){if(w._status===-1){var q=w._result,ee=q();ee.then(function(W){(w._status===0||w._status===-1)&&(w._status=1,w._result=W,ee.status===void 0&&(ee.status="fulfilled",ee.value=W))},function(W){(w._status===0||w._status===-1)&&(w._status=2,w._result=W,ee.status===void 0&&(ee.status="rejected",ee.reason=W))}),w._status===-1&&(w._status=0,w._result=ee)}if(w._status===1)return w._result.default;throw w._result}var Y=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Ee(w){var q=Z.T,ee={};ee.types=q!==null?q.types:null,Z.T=ee;try{var W=w(),Ne=Z.S;Ne!==null&&Ne(ee,W),typeof W=="object"&&W!==null&&typeof W.then=="function"&&W.then(U,Y)}catch(je){Y(je)}finally{q!==null&&ee.types!==null&&(q.types=ee.types),Z.T=q}}function Qe(w){var q=Z.T;if(q!==null){var ee=q.types;ee===null?q.types=[w]:ee.indexOf(w)===-1&&ee.push(w)}else Ee(Qe.bind(null,w))}var Pe={map:re,forEach:function(w,q,ee){re(w,function(){q.apply(this,arguments)},ee)},count:function(w){var q=0;return re(w,function(){q++}),q},toArray:function(w){return re(w,function(q){return q})||[]},only:function(w){if(!ve(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=p,ce.Children=Pe,ce.Component=$,ce.Fragment=d,ce.Profiler=h,ce.PureComponent=G,ce.StrictMode=u,ce.Suspense=j,ce.ViewTransition=R,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return Z.H.useMemoCache(w)}},ce.addTransitionType=Qe,ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,q,ee){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var W=H({},w.props),Ne=w.key;if(q!=null)for(je in q.key!==void 0&&(Ne=""+q.key),q)!fe.call(q,je)||je==="key"||je==="__self"||je==="__source"||je==="ref"&&q.ref===void 0||(W[je]=q[je]);var je=arguments.length-2;if(je===1)W.children=ee;else if(1<je){for(var Re=Array(je),P=0;P<je;P++)Re[P]=arguments[P+2];W.children=Re}return Q(w.type,Ne,W)},ce.createContext=function(w){return w={$$typeof:y,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:m,_context:w},w},ce.createElement=function(w,q,ee){var W,Ne={},je=null;if(q!=null)for(W in q.key!==void 0&&(je=""+q.key),q)fe.call(q,W)&&W!=="key"&&W!=="__self"&&W!=="__source"&&(Ne[W]=q[W]);var Re=arguments.length-2;if(Re===1)Ne.children=ee;else if(1<Re){for(var P=Array(Re),se=0;se<Re;se++)P[se]=arguments[se+2];Ne.children=P}if(w&&w.defaultProps)for(W in Re=w.defaultProps,Re)Ne[W]===void 0&&(Ne[W]=Re[W]);return Q(w,je,Ne)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:v,render:w}},ce.isValidElement=ve,ce.lazy=function(w){return{$$typeof:E,_payload:{_status:-1,_result:w},_init:L}},ce.memo=function(w,q){return{$$typeof:z,type:w,compare:q===void 0?null:q}},ce.startTransition=Ee,ce.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},ce.use=function(w){return Z.H.use(w)},ce.useActionState=function(w,q,ee){return Z.H.useActionState(w,q,ee)},ce.useCallback=function(w,q){return Z.H.useCallback(w,q)},ce.useContext=function(w){return Z.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,q){return Z.H.useDeferredValue(w,q)},ce.useEffect=function(w,q){return Z.H.useEffect(w,q)},ce.useEffectEvent=function(w){return Z.H.useEffectEvent(w)},ce.useId=function(){return Z.H.useId()},ce.useImperativeHandle=function(w,q,ee){return Z.H.useImperativeHandle(w,q,ee)},ce.useInsertionEffect=function(w,q){return Z.H.useInsertionEffect(w,q)},ce.useLayoutEffect=function(w,q){return Z.H.useLayoutEffect(w,q)},ce.useMemo=function(w,q){return Z.H.useMemo(w,q)},ce.useOptimistic=function(w,q){return Z.H.useOptimistic(w,q)},ce.useReducer=function(w,q,ee){return Z.H.useReducer(w,q,ee)},ce.useRef=function(w){return Z.H.useRef(w)},ce.useState=function(w){return Z.H.useState(w)},ce.useSyncExternalStore=function(w,q,ee){return Z.H.useSyncExternalStore(w,q,ee)},ce.useTransition=function(){return Z.H.useTransition()},ce.version="19.3.1",ce}var Ap;function Yu(){return Ap||(Ap=1,xu.exports=_x()),xu.exports}var x=Yu(),vu={exports:{}},Ui={},bu={exports:{}},wu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function kx(){return zp||(zp=1,(function(o){function c(X,ne){var re=X.length;X.push(ne);e:for(;0<re;){var L=re-1>>>1,Y=X[L];if(0<h(Y,ne))X[L]=ne,X[re]=Y,re=L;else break e}}function d(X){return X.length===0?null:X[0]}function u(X){if(X.length===0)return null;var ne=X[0],re=X.pop();if(re!==ne){X[0]=re;e:for(var L=0,Y=X.length,Ee=Y>>>1;L<Ee;){var Qe=2*(L+1)-1,Pe=X[Qe],w=Qe+1,q=X[w];if(0>h(Pe,re))w<Y&&0>h(q,Pe)?(X[L]=q,X[w]=re,L=w):(X[L]=Pe,X[Qe]=re,L=Qe);else if(w<Y&&0>h(q,re))X[L]=q,X[w]=re,L=w;else break e}}return ne}function h(X,ne){var re=X.sortIndex-ne.sortIndex;return re!==0?re:X.id-ne.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;o.unstable_now=function(){return m.now()}}else{var y=Date,v=y.now();o.unstable_now=function(){return y.now()-v}}var j=[],z=[],E=1,p=null,R=3,V=!1,D=!1,k=!1,H=!1,I=typeof setTimeout=="function"?setTimeout:null,$=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function G(X){for(var ne=d(z);ne!==null;){if(ne.callback===null)u(z);else if(ne.startTime<=X)u(z),ne.sortIndex=ne.expirationTime,c(j,ne);else break;ne=d(z)}}function ae(X){if(k=!1,G(X),!D)if(d(j)!==null)D=!0,xe||(xe=!0,ve());else{var ne=d(z);ne!==null&&ze(ae,ne.startTime-X)}}var xe=!1,U=-1,Z=5,fe=-1;function Q(){return H?!0:!(o.unstable_now()-fe<Z)}function le(){if(H=!1,xe){var X=o.unstable_now();fe=X;var ne=!0;try{e:{D=!1,k&&(k=!1,$(U),U=-1),V=!0;var re=R;try{t:{for(G(X),p=d(j);p!==null&&!(p.expirationTime>X&&Q());){var L=p.callback;if(typeof L=="function"){p.callback=null,R=p.priorityLevel;var Y=L(p.expirationTime<=X);if(X=o.unstable_now(),typeof Y=="function"){p.callback=Y,G(X),ne=!0;break t}p===d(j)&&u(j),G(X)}else u(j);p=d(j)}if(p!==null)ne=!0;else{var Ee=d(z);Ee!==null&&ze(ae,Ee.startTime-X),ne=!1}}break e}finally{p=null,R=re,V=!1}ne=void 0}}finally{ne?ve():xe=!1}}}var ve;if(typeof B=="function")ve=function(){B(le)};else if(typeof MessageChannel<"u"){var Ue=new MessageChannel,Je=Ue.port2;Ue.port1.onmessage=le,ve=function(){Je.postMessage(null)}}else ve=function(){I(le,0)};function ze(X,ne){U=I(function(){X(o.unstable_now())},ne)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Z=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return R},o.unstable_next=function(X){switch(R){case 1:case 2:case 3:var ne=3;break;default:ne=R}var re=R;R=ne;try{return X()}finally{R=re}},o.unstable_requestPaint=function(){H=!0},o.unstable_runWithPriority=function(X,ne){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var re=R;R=X;try{return ne()}finally{R=re}},o.unstable_scheduleCallback=function(X,ne,re){var L=o.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?L+re:L):re=L,X){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=re+Y,X={id:E++,callback:ne,priorityLevel:X,startTime:re,expirationTime:Y,sortIndex:-1},re>L?(X.sortIndex=re,c(z,X),d(j)===null&&X===d(z)&&(k?($(U),U=-1):k=!0,ze(ae,re-L))):(X.sortIndex=Y,c(j,X),D||V||(D=!0,xe||(xe=!0,ve()))),X},o.unstable_shouldYield=Q,o.unstable_wrapCallback=function(X){var ne=R;return function(){var re=R;R=ne;try{return X.apply(this,arguments)}finally{R=re}}}})(wu)),wu}var Op;function Hx(){return Op||(Op=1,bu.exports=kx()),bu.exports}var Nu={exports:{}},dt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dp;function Bx(){if(Dp)return dt;Dp=1;var o=Yu();function c(E){var p="https://react.dev/errors/"+E;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)p+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+E+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var u={d:{f:d,r:function(){throw Error(c(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},h=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),y=Symbol.for("react.optimistic_key");function v(E,p,R){var V=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:V==null?null:V===y?y:""+V,children:E,containerInfo:p,implementation:R}}var j=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(E,p){if(E==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,dt.browser=function(E){return{$$typeof:m,_reason:E}},dt.createPortal=function(E,p){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(c(299));return v(E,p,null,R)},dt.flushSync=function(E){var p=j.T,R=u.p;try{if(j.T=null,u.p=2,E)return E()}finally{j.T=p,u.p=R,u.d.f()}},dt.preconnect=function(E,p){typeof E=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,u.d.C(E,p))},dt.prefetchDNS=function(E){typeof E=="string"&&u.d.D(E)},dt.preinit=function(E,p){if(typeof E=="string"&&p&&typeof p.as=="string"){var R=p.as,V=z(R,p.crossOrigin),D=typeof p.integrity=="string"?p.integrity:void 0,k=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;R==="style"?u.d.S(E,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:V,integrity:D,fetchPriority:k}):R==="script"&&u.d.X(E,{crossOrigin:V,integrity:D,fetchPriority:k,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},dt.preinitModule=function(E,p){if(typeof E=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var R=z(p.as,p.crossOrigin);u.d.M(E,{crossOrigin:R,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&u.d.M(E)},dt.preload=function(E,p){if(typeof E=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var R=p.as,V=z(R,p.crossOrigin);u.d.L(E,R,{crossOrigin:V,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},dt.preloadModule=function(E,p){if(typeof E=="string")if(p){var R=z(p.as,p.crossOrigin);u.d.m(E,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:R,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else u.d.m(E)},dt.requestFormReset=function(E){u.d.r(E)},dt.unstable_batchedUpdates=function(E,p){return E(p)},dt.useFormState=function(E,p,R){return j.H.useFormState(E,p,R)},dt.useFormStatus=function(){return j.H.useHostTransitionStatus()},dt.version="19.3.1",dt}var Mp;function Lx(){if(Mp)return Nu.exports;Mp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),Nu.exports=Bx(),Nu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _p;function Ux(){if(_p)return Ui;_p=1;var o=Hx(),c=Yu(),d=Lx();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function j(e){if(m(e)!==e)throw Error(u(188))}function z(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return j(n),e;if(i===l)return j(n),t;i=i.sibling}throw Error(u(188))}if(a.return!==l.return)a=n,l=i;else{for(var s=!1,f=n.child;f;){if(f===a){s=!0,a=n,l=i;break}if(f===l){s=!0,l=n,a=i;break}f=f.sibling}if(!s){for(f=i.child;f;){if(f===a){s=!0,a=i,l=n;break}if(f===l){s=!0,l=i,a=n;break}f=f.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==l)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function E(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=E(e),t!==null)return t;e=e.sibling}return null}function p(e,t,a,l,n,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,l,n,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,a,l,n,i))return!0;e=e.sibling}return!1}function R(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function V(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function D(e){var t=[null,null],a=R(e);return a===null||k(t,e,a.child,{foundSelf:!1}),t}function k(e,t,a,l){for(;a!==null;){if(a===t)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&k(e,t,a.child,l))return!0;a=a.sibling}return!1}function H(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var I=null,$=null;function B(e,t,a){return e===a?!0:e===t?(I=e,!0):!1}function G(e,t,a){return e===a?($=e,!1):e===t?($!==null&&(I=e),!0):!1}function ae(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function xe(e,t,a){for(var l=0,n=e;n;n=a(n))l++;n=0;for(var i=t;i;i=a(i))n++;for(;0<l-n;)e=a(e),l--;for(;0<n-l;)t=a(t),n--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var U=Object.assign,Z=Symbol.for("react.element"),fe=Symbol.for("react.transitional.element"),Q=Symbol.for("react.portal"),le=Symbol.for("react.fragment"),ve=Symbol.for("react.strict_mode"),Ue=Symbol.for("react.profiler"),Je=Symbol.for("react.consumer"),ze=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),ne=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),Y=Symbol.for("react.lazy"),Ee=Symbol.for("react.activity"),Qe=Symbol.for("react.legacy_hidden"),Pe=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),ee=Symbol.iterator;function W(e){return e===null||typeof e!="object"?null:(e=ee&&e[ee]||e["@@iterator"],typeof e=="function"?e:null)}var Ne=Symbol.for("react.client.reference");function je(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ne?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case le:return"Fragment";case Ue:return"Profiler";case ve:return"StrictMode";case ne:return"Suspense";case re:return"SuspenseList";case Ee:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Q:return"Portal";case ze:return e.displayName||"Context";case Je:return(e._context.displayName||"Context")+".Consumer";case X:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case L:return t=e.displayName||null,t!==null?t:je(e.type)||"Memo";case Y:t=e._payload,e=e._init;try{return je(e(t))}catch{}}return null}var Re=Array.isArray,P=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ja={pending:!1,data:null,method:null,action:null},Ho=[],Xl=-1;function oa(e){return{current:e}}function nt(e){0>Xl||(e.current=Ho[Xl],Ho[Xl]=null,Xl--)}function He(e,t){Xl++,Ho[Xl]=e.current,e.current=t}var sa=oa(null),Gn=oa(null),qa=oa(null),Qi=oa(null);function Ki(e,t){switch(He(qa,t),He(Gn,e),He(sa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?kh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=kh(t),e=Hh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}nt(sa),He(sa,e)}function Ql(){nt(sa),nt(Gn),nt(qa)}function Bo(e){var t=e.memoizedState;t!==null&&(_n._currentValue=t.memoizedState,He(Qi,e)),t=sa.current;var a=Hh(t,e.type);t!==a&&(He(Gn,e),He(sa,a))}function Zi(e){Gn.current===e&&(nt(sa),nt(Gn)),Qi.current===e&&(nt(Qi),_n._currentValue=ja)}var Lo,td;function Va(e){if(Lo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Lo=t&&t[1]||"",td=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lo+e+td}var Uo=!1;function qo(e,t){if(!e||Uo)return"";Uo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(K){var N=K}Reflect.construct(e,[],_)}else{try{_.call()}catch(K){N=K}_=!1;try{var A=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_=!0,new e}finally{_&&(A!==void 0?Object.defineProperty(e.prototype,"props",A):delete e.prototype.props)}}}else{try{throw Error()}catch(K){N=K}(_=e())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(K){if(K&&N&&typeof K.stack=="string")return[K.stack,N.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),s=i[0],f=i[1];if(s&&f){var g=s.split(`
`),C=f.split(`
`);for(n=l=0;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;for(;n<C.length&&!C[n].includes("DetermineComponentFrameRoot");)n++;if(l===g.length||n===C.length)for(l=g.length-1,n=C.length-1;1<=l&&0<=n&&g[l]!==C[n];)n--;for(;1<=l&&0<=n;l--,n--)if(g[l]!==C[n]){if(l!==1||n!==1)do if(l--,n--,0>n||g[l]!==C[n]){var O=`
`+g[l].replace(" at new "," at ");return e.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",e.displayName)),O}while(1<=l&&0<=n);break}}}finally{Uo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Va(a):""}function Hg(e,t){switch(e.tag){case 26:case 27:case 5:return Va(e.type);case 16:return Va("Lazy");case 13:return e.child!==t&&t!==null?Va("Suspense Fallback"):Va("Suspense");case 19:return Va("SuspenseList");case 0:case 15:return qo(e.type,!1);case 11:return qo(e.type.render,!1);case 1:return qo(e.type,!0);case 31:return Va("Activity");case 30:return Va("ViewTransition");default:return""}}function ad(e){try{var t="",a=null;do t+=Hg(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Vo=Object.prototype.hasOwnProperty,Yo=o.unstable_scheduleCallback,Io=o.unstable_cancelCallback,Bg=o.unstable_shouldYield,Lg=o.unstable_requestPaint,Rt=o.unstable_now,Ug=o.unstable_getCurrentPriorityLevel,ld=o.unstable_ImmediatePriority,nd=o.unstable_UserBlockingPriority,Fi=o.unstable_NormalPriority,qg=o.unstable_LowPriority,id=o.unstable_IdlePriority,Vg=o.log,Yg=o.unstable_setDisableYieldValue,Xn=null,Tt=null;function Ya(e){if(typeof Vg=="function"&&Yg(e),Tt&&typeof Tt.setStrictMode=="function")try{Tt.setStrictMode(Xn,e)}catch{}}var At=Math.clz32?Math.clz32:Xg,Ig=Math.log,Gg=Math.LN2;function Xg(e){return e>>>=0,e===0?32:31-(Ig(e)/Gg|0)|0}var $i=256,Ji=262144,Wi=4194304;function vl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pi(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~i,l!==0?n=vl(l):(s&=f,s!==0?n=vl(s):a||(a=f&~e,a!==0&&(n=vl(a))))):(f=l&~i,f!==0?n=vl(f):s!==0?n=vl(s):a||(a=l&~e,a!==0&&(n=vl(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Qn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rd(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-At(a),n=1<<l;t|=e[l],a&=~n}return t}function Qg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function od(){var e=Wi;return Wi<<=1,(Wi&62914560)===0&&(Wi=4194304),e}function Go(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Kn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Kg(e,t,a,l,n,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,g=e.expirationTimes,C=e.hiddenUpdates;for(a=s&~a;0<a;){var O=31-At(a),_=1<<O;f[O]=0,g[O]=-1;var N=C[O];if(N!==null)for(C[O]=null,O=0;O<N.length;O++){var A=N[O];A!==null&&(A.lane&=-536870913)}a&=~_}l!==0&&sd(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function sd(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-At(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function cd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-At(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function ud(e,t){var a=t&-t;return a=(a&42)!==0?1:Xo(a),(a&(e.suspendedLanes|t))!==0?0:a}function Xo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Qo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dd(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:vp(e.type))}function fd(e,t){var a=se.p;try{return se.p=e,t()}finally{se.p=a}}var Sa=Math.random().toString(36).slice(2),it="__reactFiber$"+Sa,vt="__reactProps$"+Sa,Kl="__reactContainer$"+Sa,md="__reactEvents$"+Sa,Zg="__reactListeners$"+Sa,Fg="__reactHandles$"+Sa,hd="__reactResources$"+Sa,Zn="__reactMarker$"+Sa,er="__reactLoad$"+Sa;function tr(e){delete e[it],delete e[vt],delete e[Zg],delete e[Fg]}function bl(e){var t;if(t=e[it])return t;for(var a=e.parentNode;a;){if(t=a[Kl]||a[it]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Ph(e);e!==null;){if(a=e[it])return a;e=Ph(e)}return t}e=a,a=e.parentNode}return null}function Zl(e){if(e=e[it]||e[Kl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Fn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Fl(e){var t=e[hd];return t||(t=e[hd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function et(e){e[Zn]=!0}function pd(e){e[er]=void 0}var gd=new Set,yd={};function wl(e,t){$l(e,t),$l(e+"Capture",t)}function $l(e,t){for(yd[e]=t,e=0;e<t.length;e++)gd.add(t[e])}var $g=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xd={},vd={};function Jg(e){return Vo.call(vd,e)?!0:Vo.call(xd,e)?!1:$g.test(e)?vd[e]=!0:(xd[e]=!0,!1)}var Se=!1;function bd(){var e=Se;return Se=!1,e}function ar(e,t,a){if(Jg(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function lr(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ca(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,l)}}function zt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function wd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Wg(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ko(e){if(!e._valueTracker){var t=wd(e)?"checked":"value";e._valueTracker=Wg(e,t,""+e[t])}}function Nd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=wd(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}var Pg=/[\n"\\]/g;function qt(e){return e.replace(Pg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Zo(e,t,a,l,n,i,s,f){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+zt(t)):e.value!==""+zt(t)&&(e.value=""+zt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Fo(e,zt(e.value)):Fo(e,zt(t)):a!=null?Fo(e,zt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+zt(f):e.removeAttribute("name")}function jd(e,t,a,l,n,i,s,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Ko(e);return}a=a!=null?""+zt(a):"",t=t!=null?""+zt(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Ko(e)}function Fo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Jl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+zt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Sd(e,t,a){if(t!=null&&(t=""+zt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+zt(a):""}function Cd(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(u(92));if(Re(l)){if(1<l.length)throw Error(u(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=zt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),Ko(e)}function Wl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var e0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ed(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||e0.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Rd(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Se=!0);for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&(Ed(e,n,l),Se=!0)}else for(var i in t)t.hasOwnProperty(i)&&Ed(e,i,t[i])}function $o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var t0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),a0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nr(e){return a0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ca(){}var Jo=null;function Wo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Pl=null,en=null;function Td(e){var t=Zl(e);if(t&&(e=t.stateNode)){var a=e[vt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Zo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+qt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[vt]||null;if(!n)throw Error(u(90));Zo(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&Nd(l)}break e;case"textarea":Sd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Jl(e,!!a.multiple,t,!1)}}}var Po=!1;function Ad(e,t,a){if(Po)return e(t,a);Po=!0;try{var l=e(t);return l}finally{if(Po=!1,(Pl!==null||en!==null)&&(no(),Pl&&(t=Pl,e=en,en=Pl=null,Td(t),e)))for(t=0;t<e.length;t++)Td(e[t])}}function $n(e,t){var a=e.stateNode;if(a===null)return null;var l=a[vt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),es=!1;if(Ea)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){es=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{es=!1}var Ia=null,ts=null,ir=null;function zd(){if(ir)return ir;var e,t=ts,a=t.length,l,n="value"in Ia?Ia.value:Ia.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(l=1;l<=s&&t[a-l]===n[i-l];l++);return ir=n.slice(e,1<l?1-l:void 0)}function rr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function or(){return!0}function Od(){return!1}function ht(e){function t(a,l,n,i,s){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?or:Od,this.isPropagationStopped=Od,this}return U(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=or)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=or)},persist:function(){},isPersistent:or}),t}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sr=ht(Ga),Wn=U({},Ga,{view:0,detail:0}),l0=ht(Wn),as,ls,Pn,cr=U({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:is,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pn&&(Pn&&e.type==="mousemove"?(as=e.screenX-Pn.screenX,ls=e.screenY-Pn.screenY):ls=as=0,Pn=e),as)},movementY:function(e){return"movementY"in e?e.movementY:ls}}),Dd=ht(cr),n0=U({},cr,{dataTransfer:0}),i0=ht(n0),r0=U({},Wn,{relatedTarget:0}),ns=ht(r0),o0=U({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),s0=ht(o0),c0=U({},Ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),u0=ht(c0),d0=U({},Ga,{data:0}),Md=ht(d0),f0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},m0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},h0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function p0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=h0[e])?!!t[e]:!1}function is(){return p0}var g0=U({},Wn,{key:function(e){if(e.key){var t=f0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=rr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?m0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:is,charCode:function(e){return e.type==="keypress"?rr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?rr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),y0=ht(g0),x0=U({},cr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_d=ht(x0),v0=U({},Ga,{submitter:0}),b0=ht(v0),w0=U({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:is}),N0=ht(w0),j0=U({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),S0=ht(j0),C0=U({},cr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),E0=ht(C0),R0=U({},Ga,{newState:0,oldState:0,source:0}),T0=ht(R0),A0=[9,13,27,32],rs=Ea&&"CompositionEvent"in window,ei=null;Ea&&"documentMode"in document&&(ei=document.documentMode);var z0=Ea&&"TextEvent"in window&&!ei,kd=Ea&&(!rs||ei&&8<ei&&11>=ei),Hd=" ",Bd=!1;function Ld(e,t){switch(e){case"keyup":return A0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ud(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var tn=!1;function O0(e,t){switch(e){case"compositionend":return Ud(t);case"keypress":return t.which!==32?null:(Bd=!0,Hd);case"textInput":return e=t.data,e===Hd&&Bd?null:e;default:return null}}function D0(e,t){if(tn)return e==="compositionend"||!rs&&Ld(e,t)?(e=zd(),ir=ts=Ia=null,tn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return kd&&t.locale!=="ko"?null:t.data;default:return null}}var M0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!M0[e.type]:t==="textarea"}function Vd(e,t,a,l){Pl?en?en.push(l):en=[l]:Pl=l,t=uo(t,"onChange"),0<t.length&&(a=new sr("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var ti=null,ai=null;function _0(e){Ah(e,0)}function ur(e){var t=Fn(e);if(Nd(t))return e}function Yd(e,t){if(e==="change")return t}var Id=!1;if(Ea){var os;if(Ea){var ss="oninput"in document;if(!ss){var Gd=document.createElement("div");Gd.setAttribute("oninput","return;"),ss=typeof Gd.oninput=="function"}os=ss}else os=!1;Id=os&&(!document.documentMode||9<document.documentMode)}function Xd(){ti&&(ti.detachEvent("onpropertychange",Qd),ai=ti=null)}function Qd(e){if(e.propertyName==="value"&&ur(ai)){var t=[];Vd(t,ai,e,Wo(e)),Ad(_0,t)}}function k0(e,t,a){e==="focusin"?(Xd(),ti=t,ai=a,ti.attachEvent("onpropertychange",Qd)):e==="focusout"&&Xd()}function H0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ur(ai)}function B0(e,t){if(e==="click")return ur(t)}function L0(e,t){if(e==="input"||e==="change")return ur(t)}function U0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ot=typeof Object.is=="function"?Object.is:U0;function li(e,t){if(Ot(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Vo.call(t,n)||!Ot(e[n],t[n]))return!1}return!0}function cs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Kd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zd(e,t){var a=Kd(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Kd(a)}}function Fd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Fd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $d(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=cs(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=cs(e.document)}return t}function us(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var q0=Ea&&"documentMode"in document&&11>=document.documentMode,an=null,ds=null,ni=null,fs=!1;function Jd(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fs||an==null||an!==cs(l)||(l=an,"selectionStart"in l&&us(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ni&&li(ni,l)||(ni=l,l=uo(ds,"onSelect"),0<l.length&&(t=new sr("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=an)))}function Nl(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var ln={animationend:Nl("Animation","AnimationEnd"),animationiteration:Nl("Animation","AnimationIteration"),animationstart:Nl("Animation","AnimationStart"),transitionrun:Nl("Transition","TransitionRun"),transitionstart:Nl("Transition","TransitionStart"),transitioncancel:Nl("Transition","TransitionCancel"),transitionend:Nl("Transition","TransitionEnd")},ms={},Wd={};Ea&&(Wd=document.createElement("div").style,"AnimationEvent"in window||(delete ln.animationend.animation,delete ln.animationiteration.animation,delete ln.animationstart.animation),"TransitionEvent"in window||delete ln.transitionend.transition);function jl(e){if(ms[e])return ms[e];if(!ln[e])return e;var t=ln[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Wd)return ms[e]=t[a];return e}var Pd=jl("animationend"),ef=jl("animationiteration"),tf=jl("animationstart"),V0=jl("transitionrun"),Y0=jl("transitionstart"),I0=jl("transitioncancel"),af=jl("transitionend"),lf=new Map,hs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hs.push("scrollEnd");function Jt(e,t){lf.set(e,t),wl(t,[e])}var G0=0;function Ra(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ta.identifierPrefix;var a=G0++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function nf(e){if(e==null||typeof e=="string")return e;var t=null,a=Sn;if(a!==null)for(var l=0;l<a.length;l++){var n=e[a[l]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function Ta(e,t){return e=nf(e),t=nf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var dr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Vt=[],nn=0,ps=0;function fr(){for(var e=nn,t=ps=nn=0;t<e;){var a=Vt[t];Vt[t++]=null;var l=Vt[t];Vt[t++]=null;var n=Vt[t];Vt[t++]=null;var i=Vt[t];if(Vt[t++]=null,l!==null&&n!==null){var s=l.pending;s===null?n.next=n:(n.next=s.next,s.next=n),l.pending=n}i!==0&&rf(a,n,i)}}function mr(e,t,a,l){Vt[nn++]=e,Vt[nn++]=t,Vt[nn++]=a,Vt[nn++]=l,ps|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function gs(e,t,a,l){return mr(e,t,a,l),hr(e)}function Sl(e,t){return mr(e,null,null,t),hr(e)}function rf(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-At(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function hr(e){if(50<Ei)throw Ei=0,lo=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rn={};function X0(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bt(e,t,a,l){return new X0(e,t,a,l)}function ys(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Aa(e,t){var a=e.alternate;return a===null?(a=bt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function of(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function pr(e,t,a,l,n,i){var s=0;if(l=e,typeof l=="function")ys(l)&&(s=1);else if(typeof l=="string")s=vx(e,a,sa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ee:return e=bt(31,a,t,n),e.elementType=Ee,e.lanes=i,e;case le:return Cl(a.children,n,i,t);case ve:s=8,n|=24;break;case Ue:return e=bt(12,a,t,n|2),e.elementType=Ue,e.lanes=i,e;case ne:return e=bt(13,a,t,n),e.elementType=ne,e.lanes=i,e;case re:return e=bt(19,a,t,n),e.elementType=re,e.lanes=i,e;case Qe:case w:return e=n|32,e=bt(30,a,t,e),e.elementType=w,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case ze:s=10;break e;case Je:s=9;break e;case X:s=11;break e;case L:s=14;break e;case Y:s=16,l=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),l=null}return t=bt(s,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function Cl(e,t,a,l){return e=bt(7,e,l,t),e.lanes=a,e}function xs(e,t,a){return e=bt(6,e,null,t),e.lanes=a,e}function sf(e){var t=bt(18,null,null,0);return t.stateNode=e,t}function vs(e,t,a){return t=bt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var cf=new WeakMap;function Yt(e,t){if(typeof e=="object"&&e!==null){var a=cf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:ad(t)},cf.set(e,t),t)}return{value:e,source:t,stack:ad(t)}}var on=[],sn=0,gr=null,ii=0,It=[],Gt=0,Xa=null,ua=1,da="";function za(e,t){on[sn++]=ii,on[sn++]=gr,gr=e,ii=t}function uf(e,t,a){It[Gt++]=ua,It[Gt++]=da,It[Gt++]=Xa,Xa=e;var l=ua;e=da;var n=32-At(l)-1;l&=~(1<<n),a+=1;var i=32-At(t)+n;if(30<i){var s=n-n%5;i=(l&(1<<s)-1).toString(32),l>>=s,n-=s,ua=1<<32-At(t)+n|a<<n|l,da=i+e}else ua=1<<i|a<<n|l,da=e}function yr(e){e.return!==null&&(za(e,1),uf(e,1,0))}function bs(e){for(;e===gr;)gr=on[--sn],on[sn]=null,ii=on[--sn],on[sn]=null;for(;e===Xa;)Xa=It[--Gt],It[Gt]=null,da=It[--Gt],It[Gt]=null,ua=It[--Gt],It[Gt]=null}function df(e,t){It[Gt++]=ua,It[Gt++]=da,It[Gt++]=Xa,ua=t.id,da=t.overflow,Xa=e}var tt=null,Be=null,me=!1,Qa=null,Xt=!1,ws=Error(u(519));function Ka(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ri(Yt(t,e)),ws}function ff(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[it]=e,t[vt]=l,a){case"dialog":pe("cancel",t),pe("close",t);break;case"iframe":case"object":case"embed":pe("load",t);break;case"video":case"audio":for(a=0;a<Ti.length;a++)pe(Ti[a],t);break;case"source":pe("error",t);break;case"img":case"image":case"link":pe("error",t),pe("load",t);break;case"details":pe("toggle",t);break;case"input":pe("invalid",t),jd(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":pe("invalid",t);break;case"textarea":pe("invalid",t),Cd(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||Mh(t.textContent,a)?(l.popover!=null&&(pe("beforetoggle",t),pe("toggle",t)),l.onScroll!=null&&pe("scroll",t),l.onScrollEnd!=null&&pe("scrollend",t),l.onClick!=null&&(t.onclick=ca),t=!0):t=!1,t||Ka(e,!0)}function xr(e){for(tt=e.return;tt;)switch(tt.tag){case 5:case 31:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:tt=tt.return}}function cn(e){if(e!==tt)return!1;if(!me)return xr(e),me=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Jc(e.type,e.memoizedProps)),a=!a),a&&Be&&Ka(e),xr(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Be=Wh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Be=Wh(e)}else t===27?(t=Be,cl(e.type)?(e=ru,ru=null,Be=e):Be=t):Be=tt?Kt(e.stateNode.nextSibling):null;return!0}function El(){Be=tt=null,me=!1}function Ns(){var e=Qa;return e!==null&&(jt===null?jt=e:jt.push.apply(jt,e),Qa=null),e}function ri(e){Qa===null?Qa=[e]:Qa.push(e)}var js=oa(null),Rl=null,Oa=null;function Za(e,t,a){He(js,t._currentValue),t._currentValue=a}function Da(e){e._currentValue=js.current,nt(js)}function vr(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function Ss(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var s=n.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=n;for(var g=0;g<t.length;g++)if(f.context===t[g]){i.lanes|=a,f=i.alternate,f!==null&&(f.lanes|=a),vr(i.return,a,e),l||(s=null);break e}i=f.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(u(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),vr(s,a,e),s=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,s=n.alternate,s!==null&&(s.lanes|=a),vr(n.return,a,e),s=n.child,s=s!==null?s.sibling:null):s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function Tl(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var f=n.type;Ot(n.pendingProps.value,s.value)||(e!==null?e.push(f):e=[f])}}else if(n===Qi.current){if(s=n.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(_n):e=[_n])}n=n.return}return e!==null&&Ss(t,e,a,l),t.flags|=262144,e!==null}function br(e){for(e=e.firstContext;e!==null;){if(!Ot(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Al(e){Rl=e,Oa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function rt(e){return mf(Rl,e)}function wr(e,t){return Rl===null&&Al(e),mf(e,t)}function mf(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Oa===null){if(e===null)throw Error(u(308));Oa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Oa=Oa.next=t;return a}var Q0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},K0=o.unstable_scheduleCallback,Z0=o.unstable_NormalPriority,Ke={$$typeof:ze,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Cs(){return{controller:new Q0,data:new Map,refCount:0}}function oi(e){e.refCount--,e.refCount===0&&K0(Z0,function(){e.controller.abort()})}function hf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];a.indexOf(l)===-1&&a.push(l)}}}var si=null;function F0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ci=null,Es=0,zl=0,un=null;function $0(e,t){if(ci===null){var a=ci=[];Es=0,zl=Yc(),un={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Es++,t.then(pf,pf),t}function pf(){if(--Es===0&&(si=null,ci!==null)){un!==null&&(un.status="fulfilled");var e=ci;ci=null,zl=0,un=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function J0(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var gf=P.S;P.S=function(e,t){if(sh=Rt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&$0(e,t),si!==null)for(var a=Tn;a!==null;)hf(a,si),a=a.next;if(a=e.types,a!==null){for(var l=Tn;l!==null;)hf(l,a),l=l.next;if(zl!==0){l=si,l===null&&(l=si=[]);for(var n=0;n<a.length;n++){var i=a[n];l.indexOf(i)===-1&&l.push(i)}}}gf!==null&&gf(e,t)};var Ol=oa(null);function Rs(){var e=Ol.current;return e!==null?e:ke.pooledCache}function Nr(e,t){t===null?He(Ol,Ol.current):He(Ol,t.pool)}function yf(){var e=Rs();return e===null?null:{parent:Ke._currentValue,pool:e}}var dn=Error(u(460)),Ts=Error(u(474)),jr=Error(u(542)),Sr={then:function(){}};function xf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ca,ca),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wf(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(ca,ca);else{if(e=ke,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wf(e),e}throw Ml=t,dn}}function Dl(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ml=a,dn):a}}var Ml=null;function bf(){if(Ml===null)throw Error(u(459));var e=Ml;return Ml=null,e}function wf(e){if(e===dn||e===jr)throw Error(u(483))}var fn=null,ui=0;function Cr(e){var t=ui;return ui+=1,fn===null&&(fn=[]),vf(fn,e,t)}function Fa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Er(e,t){throw t.$$typeof===Z?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Nf(e){function t(S,b){if(e){var T=S.deletions;T===null?(S.deletions=[b],S.flags|=16):T.push(b)}}function a(S,b){if(!e)return null;for(;b!==null;)t(S,b),b=b.sibling;return null}function l(S){for(var b=new Map;S!==null;)S.key===null?b.set(S.index,S):b.set(S.key,S),S=S.sibling;return b}function n(S,b){return S=Aa(S,b),S.index=0,S.sibling=null,S}function i(S,b,T){return S.index=T,e?(T=S.alternate,T!==null?(T=T.index,T<b?(S.flags|=2,b):T):(S.flags|=134217730,b)):(S.flags|=1048576,b)}function s(S){return e&&S.alternate===null&&(S.flags|=134217730),S}function f(S,b,T,M){return b===null||b.tag!==6?(b=xs(T,S.mode,M),b.return=S,b):(b=n(b,T),b.return=S,b)}function g(S,b,T,M){var F=T.type;return F===le?(S=O(S,b,T.props.children,M,T.key),Fa(S,T),S):b!==null&&(b.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===Y&&Dl(F)===b.type)?(b=n(b,T.props),Fa(b,T),b.return=S,b):(b=pr(T.type,T.key,T.props,null,S.mode,M),Fa(b,T),b.return=S,b)}function C(S,b,T,M){return b===null||b.tag!==4||b.stateNode.containerInfo!==T.containerInfo||b.stateNode.implementation!==T.implementation?(b=vs(T,S.mode,M),b.return=S,b):(b=n(b,T.children||[]),b.return=S,b)}function O(S,b,T,M,F){return b===null||b.tag!==7?(b=Cl(T,S.mode,M,F),b.return=S,b):(b=n(b,T),b.return=S,b)}function _(S,b,T){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=xs(""+b,S.mode,T),b.return=S,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case fe:return T=pr(b.type,b.key,b.props,null,S.mode,T),Fa(T,b),T.return=S,T;case Q:return b=vs(b,S.mode,T),b.return=S,b;case Y:return b=Dl(b),_(S,b,T)}if(Re(b)||W(b))return b=Cl(b,S.mode,T,null),b.return=S,b;if(typeof b.then=="function")return _(S,Cr(b),T);if(b.$$typeof===ze)return _(S,wr(S,b),T);Er(S,b)}return null}function N(S,b,T,M){var F=b!==null?b.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return F!==null?null:f(S,b,""+T,M);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case fe:return T.key===F?g(S,b,T,M):null;case Q:return T.key===F?C(S,b,T,M):null;case Y:return T=Dl(T),N(S,b,T,M)}if(Re(T)||W(T))return F!==null?null:O(S,b,T,M,null);if(typeof T.then=="function")return N(S,b,Cr(T),M);if(T.$$typeof===ze)return N(S,b,wr(S,T),M);Er(S,T)}return null}function A(S,b,T,M,F){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return S=S.get(T)||null,f(b,S,""+M,F);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case fe:return S=S.get(M.key===null?T:M.key)||null,g(b,S,M,F);case Q:return S=S.get(M.key===null?T:M.key)||null,C(b,S,M,F);case Y:return M=Dl(M),A(S,b,T,M,F)}if(Re(M)||W(M))return S=S.get(T)||null,O(b,S,M,F,null);if(typeof M.then=="function")return A(S,b,T,Cr(M),F);if(M.$$typeof===ze)return A(S,b,T,wr(b,M),F);Er(b,M)}return null}function K(S,b,T,M){for(var F=null,ye=null,te=b,oe=b=0,$e=null;te!==null&&oe<T.length;oe++){te.index>oe?($e=te,te=null):$e=te.sibling;var we=N(S,te,T[oe],M);if(we===null){te===null&&(te=$e);break}e&&te&&we.alternate===null&&t(S,te),b=i(we,b,oe),ye===null?F=we:ye.sibling=we,ye=we,te=$e}if(oe===T.length)return a(S,te),me&&za(S,oe),F;if(te===null){for(;oe<T.length;oe++)te=_(S,T[oe],M),te!==null&&(b=i(te,b,oe),ye===null?F=te:ye.sibling=te,ye=te);return me&&za(S,oe),F}for(te=l(te);oe<T.length;oe++)$e=A(te,S,oe,T[oe],M),$e!==null&&(e&&(we=$e.alternate,we!==null&&te.delete(we.key===null?oe:we.key)),b=i($e,b,oe),ye===null?F=$e:ye.sibling=$e,ye=$e);return e&&te.forEach(function(hl){return t(S,hl)}),me&&za(S,oe),F}function J(S,b,T,M){if(T==null)throw Error(u(151));for(var F=null,ye=null,te=b,oe=b=0,$e=null,we=T.next();te!==null&&!we.done;oe++,we=T.next()){te.index>oe?($e=te,te=null):$e=te.sibling;var hl=N(S,te,we.value,M);if(hl===null){te===null&&(te=$e);break}e&&te&&hl.alternate===null&&t(S,te),b=i(hl,b,oe),ye===null?F=hl:ye.sibling=hl,ye=hl,te=$e}if(we.done)return a(S,te),me&&za(S,oe),F;if(te===null){for(;!we.done;oe++,we=T.next())we=_(S,we.value,M),we!==null&&(b=i(we,b,oe),ye===null?F=we:ye.sibling=we,ye=we);return me&&za(S,oe),F}for(te=l(te);!we.done;oe++,we=T.next())we=A(te,S,oe,we.value,M),we!==null&&(e&&($e=we.alternate,$e!==null&&te.delete($e.key===null?oe:$e.key)),b=i(we,b,oe),ye===null?F=we:ye.sibling=we,ye=we);return e&&te.forEach(function(Ox){return t(S,Ox)}),me&&za(S,oe),F}function de(S,b,T,M){if(typeof T=="object"&&T!==null&&T.type===le&&T.key===null&&T.props.ref===void 0&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case fe:e:{for(var F=T.key;b!==null;){if(b.key===F){if(F=T.type,F===le){if(b.tag===7){a(S,b.sibling),M=n(b,T.props.children),Fa(M,T),M.return=S,S=M;break e}}else if(b.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===Y&&Dl(F)===b.type){a(S,b.sibling),M=n(b,T.props),Fa(M,T),M.return=S,S=M;break e}a(S,b);break}else t(S,b);b=b.sibling}T.type===le?(M=Cl(T.props.children,S.mode,M,T.key),Fa(M,T),M.return=S,S=M):(M=pr(T.type,T.key,T.props,null,S.mode,M),Fa(M,T),M.return=S,S=M)}return s(S);case Q:e:{for(F=T.key;b!==null;){if(b.key===F)if(b.tag===4&&b.stateNode.containerInfo===T.containerInfo&&b.stateNode.implementation===T.implementation){a(S,b.sibling),M=n(b,T.children||[]),M.return=S,S=M;break e}else{a(S,b);break}else t(S,b);b=b.sibling}M=vs(T,S.mode,M),M.return=S,S=M}return s(S);case Y:return T=Dl(T),de(S,b,T,M)}if(Re(T))return K(S,b,T,M);if(W(T)){if(F=W(T),typeof F!="function")throw Error(u(150));return T=F.call(T),J(S,b,T,M)}if(typeof T.then=="function")return de(S,b,Cr(T),M);if(T.$$typeof===ze)return de(S,b,wr(S,T),M);Er(S,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,b!==null&&b.tag===6?(a(S,b.sibling),M=n(b,T),M.return=S,S=M):(a(S,b),M=xs(T,S.mode,M),M.return=S,S=M),s(S)):a(S,b)}return function(S,b,T,M){try{ui=0;var F=de(S,b,T,M);return fn=null,F}catch(te){if(te===dn||te===jr)throw te;var ye=bt(29,te,null,S.mode);return ye.lanes=M,ye.return=S,ye}finally{}}}var _l=Nf(!0),jf=Nf(!1),$a=!1;function As(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Te&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=hr(e),rf(e,null,a),t}return mr(e,l,t,a),hr(e)}function di(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,cd(e,a)}}function Os(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Ds=!1;function fi(){if(Ds){var e=un;if(e!==null)throw e}}function mi(e,t,a,l){Ds=!1;var n=e.updateQueue;$a=!1;var i=n.firstBaseUpdate,s=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var g=f,C=g.next;g.next=null,s===null?i=C:s.next=C,s=g;var O=e.alternate;O!==null&&(O=O.updateQueue,f=O.lastBaseUpdate,f!==s&&(f===null?O.firstBaseUpdate=C:f.next=C,O.lastBaseUpdate=g))}if(i!==null){var _=n.baseState;s=0,O=C=g=null,f=i;do{var N=f.lane&-536870913,A=N!==f.lane;if(A?(ge&N)===N:(l&N)===N){N!==0&&N===zl&&(Ds=!0),O!==null&&(O=O.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var K=e,J=f;N=t;var de=a;switch(J.tag){case 1:if(K=J.payload,typeof K=="function"){_=K.call(de,_,N);break e}_=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=J.payload,N=typeof K=="function"?K.call(de,_,N):K,N==null)break e;_=U({},_,N);break e;case 2:$a=!0}}N=f.callback,N!==null&&(e.flags|=64,A&&(e.flags|=8192),A=n.callbacks,A===null?n.callbacks=[N]:A.push(N))}else A={lane:N,tag:f.tag,payload:f.payload,callback:f.callback,next:null},O===null?(C=O=A,g=_):O=O.next=A,s|=N;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;A=f,f=A.next,A.next=null,n.lastBaseUpdate=A,n.shared.pending=null}}while(!0);O===null&&(g=_),n.baseState=g,n.firstBaseUpdate=C,n.lastBaseUpdate=O,i===null&&(n.shared.lanes=0),il|=s,e.lanes=s,e.memoizedState=_}}function Sf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Cf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Sf(a[e],t)}var Pa=oa(null),Rr=oa(0);function Ef(e,t){e=Ba,He(Rr,e),He(Pa,t),Ba=e|t.baseLanes}function Ms(){He(Rr,Ba),He(Pa,Pa.current)}function _s(){Ba=Rr.current,nt(Pa),nt(Rr)}var ot=oa(null),mt=null;function el(e){var t=e.alternate;He(st,st.current&1),He(ot,e),mt===null&&(t===null||Pa.current!==null||t.memoizedState!==null)&&(mt=e)}function ks(e){He(st,st.current),He(ot,e),mt===null&&(mt=e)}function Rf(e){e.tag===22?(He(st,st.current),He(ot,e),mt===null&&(mt=e)):tl()}function tl(){He(st,st.current),He(ot,ot.current)}function Dt(e){nt(ot),mt===e&&(mt=null),nt(st)}var st=oa(0);function hi(e,t){He(ot,ot.current),He(st,t)}function Hs(e){nt(st),nt(ot),mt===e&&(mt=null)}function Tr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nu(a)||iu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ma=0,ue=null,_e=null,Ze=null,Ar=!1,mn=!1,kl=!1,zr=0,pi=0,hn=null,W0=0;function Ie(){throw Error(u(321))}function Bs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Ot(e[a],t[a]))return!1;return!0}function Ls(e,t,a,l,n,i){return Ma=i,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?um:dm,kl=!1,i=a(l,n),kl=!1,mn&&(i=Af(t,a,l,n)),Tf(e),i}function Tf(e){P.H=Br;var t=_e!==null&&_e.next!==null;if(Ma=0,Ze=_e=ue=null,Ar=!1,pi=0,hn=null,t)throw Error(u(300));e===null||Fe||(e=e.dependencies,e!==null&&br(e)&&(Fe=!0))}function Af(e,t,a,l){ue=e;var n=0;do{if(mn&&(hn=null),pi=0,mn=!1,25<=n)throw Error(u(301));if(n+=1,Ze=_e=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}P.H=ry,i=t(a,l)}while(mn);return i}function P0(){var e=P.H,t=e.useState()[0];return t=typeof t.then=="function"?gi(t):t,e=e.useState()[0],(_e!==null?_e.memoizedState:null)!==e&&(ue.flags|=1024),t}function Us(){var e=zr!==0;return zr=0,e}function qs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Vs(e){if(Ar){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ar=!1}Ma=0,Ze=_e=ue=null,mn=!1,pi=zr=0,hn=null}function pt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?ue.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function Xe(){if(_e===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=Ze===null?ue.memoizedState:Ze.next;if(t!==null)Ze=t,_e=e;else{if(e===null)throw ue.alternate===null?Error(u(467)):Error(u(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},Ze===null?ue.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function Or(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gi(e){var t=pi;return pi+=1,hn===null&&(hn=[]),e=vf(hn,e,t),t=ue,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?um:dm),e}function Dr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return gi(e);if(e.$$typeof===q)return;if(e.$$typeof===ze)return rt(e)}throw Error(u(438,String(e)))}function Ys(e){var t=null,a=ue.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ue.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Or(),ue.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Pe;return t.index++,a}function _a(e,t){return typeof t=="function"?t(e):t}function Mr(e){var t=Xe();return Is(t,_e,e)}function Is(e,t,a){var l=e.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var s=n.next;n.next=i.next,i.next=s}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var f=s=null,g=null,C=t,O=!1;do{var _=C.lane&-536870913;if(_!==C.lane?(ge&_)===_:(Ma&_)===_){var N=C.revertLane;if(N===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),_===zl&&(O=!0);else if((Ma&N)===N){C=C.next,N===zl&&(O=!0);continue}else _={lane:0,revertLane:C.revertLane,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},g===null?(f=g=_,s=i):g=g.next=_,ue.lanes|=N,il|=N;_=C.action,kl&&a(i,_),i=C.hasEagerState?C.eagerState:a(i,_)}else N={lane:_,revertLane:C.revertLane,gesture:C.gesture,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},g===null?(f=g=N,s=i):g=g.next=N,ue.lanes|=_,il|=_;C=C.next}while(C!==null&&C!==t);if(g===null?s=i:g.next=f,!Ot(i,e.memoizedState)&&(Fe=!0,O&&(a=un,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=g,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Gs(e){var t=Xe(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do i=e(i,s.action),s=s.next;while(s!==n);Ot(i,t.memoizedState)||(Fe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function zf(e,t,a){var l=ue,n=Xe(),i=me;if(i){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!Ot((_e||n).memoizedState,a);if(s&&(n.memoizedState=a,Fe=!0),n=n.queue,Ks(Mf.bind(null,l,n,e),[e]),e=n.getSnapshot!==t||s||Ze!==null&&(Ze.memoizedState.tag&1)!==0,pn(e?9:8,{destroy:void 0},Df.bind(null,l,n,a,t),null),e){if(l.flags|=2048,ke===null)throw Error(u(349));i||(Ma&127)!==0||Of(l,t,a)}return a}function Of(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ue.updateQueue,t===null?(t=Or(),ue.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Df(e,t,a,l){t.value=a,t.getSnapshot=l,_f(t)&&kf(e)}function Mf(e,t,a){return a(function(){_f(t)&&kf(e)})}function _f(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Ot(e,a)}catch{return!0}}function kf(e){var t=Sl(e,2);t!==null&&St(t,e,2)}function Xs(e){var t=pt();if(typeof e=="function"){var a=e;if(e=a(),kl){Ya(!0);try{a()}finally{Ya(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:e},t}function Hf(e,t,a,l){return e.baseState=a,Is(e,_e,typeof l=="function"?l:_a)}function ey(e,t,a,l,n){if(Hr(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};P.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,Bf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Bf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=P.T,s={};s.types=i!==null?i.types:null,P.T=s;try{var f=a(n,l),g=P.S;g!==null&&g(s,f),Lf(e,t,f)}catch(C){Qs(e,t,C)}finally{i!==null&&s.types!==null&&(i.types=s.types),P.T=i}}else try{i=a(n,l),Lf(e,t,i)}catch(C){Qs(e,t,C)}}function Lf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Uf(e,t,l)},function(l){return Qs(e,t,l)}):Uf(e,t,a)}function Uf(e,t,a){t.status="fulfilled",t.value=a,qf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Bf(e,a)))}function Qs(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,qf(t),t=t.next;while(t!==l)}e.action=null}function qf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Vf(e,t){return t}function Yf(e,t){if(me){var a=ke.formState;if(a!==null){e:{var l=ue;if(me){if(Be){t:{for(var n=Be,i=Xt;n.nodeType!==8;){if(!i){n=null;break t}if(n=Kt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Be=Kt(n.nextSibling),l=n.data==="F!";break e}}Ka(l)}l=!1}l&&(t=a[0])}}return a=pt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vf,lastRenderedState:t},a.queue=l,a=om.bind(null,ue,l),l.dispatch=a,l=Xs(!1),i=Ws.bind(null,ue,!1,l.queue),l=pt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=ey.bind(null,ue,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function If(e){var t=Xe();return Gf(t,_e,e)}function Gf(e,t,a){if(t=Is(e,t,Vf)[0],e=Mr(_a)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=gi(t)}catch(s){throw s===dn?jr:s}else l=t;t=Xe();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ue.flags|=2048,pn(9,{destroy:void 0},ty.bind(null,n,a),null)),[l,i,e]}function ty(e,t){e.action=t}function Xf(e){var t=Xe(),a=_e;if(a!==null)return Gf(t,a,e);Xe(),t=t.memoizedState,a=Xe();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function pn(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ue.updateQueue,t===null&&(t=Or(),ue.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Qf(){return Xe().memoizedState}function _r(e,t,a,l){var n=pt();ue.flags|=e,n.memoizedState=pn(1|t,{destroy:void 0},a,l===void 0?null:l)}function kr(e,t,a,l){var n=Xe();l=l===void 0?null:l;var i=n.memoizedState.inst;_e!==null&&l!==null&&Bs(l,_e.memoizedState.deps)?n.memoizedState=pn(t,i,a,l):(ue.flags|=e,n.memoizedState=pn(1|t,i,a,l))}function Kf(e,t){_r(8390656,8,e,t)}function Ks(e,t){kr(2048,8,e,t)}function ay(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=Or(),ue.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Zf(e){var t=Xe().memoizedState;return ay({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Ff(e,t){return kr(4,2,e,t)}function $f(e,t){return kr(4,4,e,t)}function Jf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Wf(e,t,a){a=a!=null?a.concat([e]):null,kr(4,4,Jf.bind(null,t,e),a)}function Zs(){}function Pf(e,t){var a=Xe();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Bs(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function em(e,t){var a=Xe();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Bs(t,l[1]))return l[0];if(l=e(),kl){Ya(!0);try{e()}finally{Ya(!1)}}return a.memoizedState=[l,t],l}function Fs(e,t,a){return a===void 0||(Ma&1073741824)!==0&&(ge&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=uh(),ue.lanes|=e,il|=e,a)}function tm(e,t,a,l){return Ot(a,t)?a:Pa.current!==null?(e=Fs(e,a,l),Ot(e,t)||(Fe=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(ge&261930)===0?(Fe=!0,e.memoizedState=a):(e=uh(),ue.lanes|=e,il|=e,t)}function am(e,t,a,l,n){var i=se.p;se.p=i!==0&&8>i?i:8;var s=P.T,f={};f.types=s!==null?s.types:null,P.T=f,Ws(e,!1,t,a);try{var g=n(),C=P.S;if(C!==null&&C(f,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var O=J0(g,l);yi(e,t,O,Ht(e))}else yi(e,t,l,Ht(e))}catch(_){yi(e,t,{then:function(){},status:"rejected",reason:_},Ht())}finally{se.p=i,s!==null&&f.types!==null&&(s.types=f.types),P.T=s}}function ly(){}function $s(e,t,a,l){if(e.tag!==5)throw Error(u(476));var n=lm(e).queue;am(e,n,t,ja,a===null?ly:function(){return nm(e),a(l)})}function lm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ja,baseState:ja,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:ja},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function nm(e){var t=lm(e);t.next===null&&(t=e.alternate.memoizedState),yi(e,t.next.queue,{},Ht())}function Js(){return rt(_n)}function im(){return Xe().memoizedState}function rm(){return Xe().memoizedState}function ny(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ht();e=Ja(a);var l=Wa(t,e,a);l!==null&&(St(l,t,a),di(l,t,a)),t={cache:Cs()},e.payload=t;return}t=t.return}}function iy(e,t,a){var l=Ht();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Hr(e)?sm(t,a):(a=gs(e,t,a,l),a!==null&&(St(a,e,l),cm(a,t,l)))}function om(e,t,a){var l=Ht();yi(e,t,a,l)}function yi(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Hr(e))sm(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,f=i(s,a);if(n.hasEagerState=!0,n.eagerState=f,Ot(f,s))return mr(e,t,n,0),ke===null&&fr(),!1}catch{}finally{}if(a=gs(e,t,n,l),a!==null)return St(a,e,l),cm(a,t,l),!0}return!1}function Ws(e,t,a,l){if(l={lane:2,revertLane:Yc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Hr(e)){if(t)throw Error(u(479))}else t=gs(e,a,l,2),t!==null&&St(t,e,2)}function Hr(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function sm(e,t){mn=Ar=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function cm(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,cd(e,a)}}var Br={readContext:rt,use:Dr,useCallback:Ie,useContext:Ie,useEffect:Ie,useImperativeHandle:Ie,useLayoutEffect:Ie,useInsertionEffect:Ie,useMemo:Ie,useReducer:Ie,useRef:Ie,useState:Ie,useDebugValue:Ie,useDeferredValue:Ie,useTransition:Ie,useSyncExternalStore:Ie,useId:Ie,useHostTransitionStatus:Ie,useFormState:Ie,useActionState:Ie,useOptimistic:Ie,useMemoCache:Ie,useCacheRefresh:Ie,useEffectEvent:Ie},um={readContext:rt,use:Dr,useCallback:function(e,t){return pt().memoizedState=[e,t===void 0?null:t],e},useContext:rt,useEffect:Kf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,_r(4194308,4,Jf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return _r(4194308,4,e,t)},useInsertionEffect:function(e,t){_r(4,2,e,t)},useMemo:function(e,t){var a=pt();t=t===void 0?null:t;var l=e();if(kl){Ya(!0);try{e()}finally{Ya(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=pt();if(a!==void 0){var n=a(t);if(kl){Ya(!0);try{a(t)}finally{Ya(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=iy.bind(null,ue,e),[l.memoizedState,e]},useRef:function(e){var t=pt();return e={current:e},t.memoizedState=e},useState:function(e){e=Xs(e);var t=e.queue,a=om.bind(null,ue,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Zs,useDeferredValue:function(e,t){var a=pt();return Fs(a,e,t)},useTransition:function(){var e=Xs(!1);return e=am.bind(null,ue,e.queue,!0,!1),pt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ue,n=pt();if(me){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),ke===null)throw Error(u(349));(ge&127)!==0||Of(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,Kf(Mf.bind(null,l,i,e),[e]),l.flags|=2048,pn(9,{destroy:void 0},Df.bind(null,l,i,a,t),null),a},useId:function(){var e=pt(),t=ke.identifierPrefix;if(me){var a=da,l=ua;a=(l&~(1<<32-At(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=zr++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=W0++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Js,useFormState:Yf,useActionState:Yf,useOptimistic:function(e){var t=pt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ws.bind(null,ue,!0,a),a.dispatch=t,[e,t]},useMemoCache:Ys,useCacheRefresh:function(){return pt().memoizedState=ny.bind(null,ue)},useEffectEvent:function(e){var t=pt(),a={impl:e};return t.memoizedState=a,function(){if((Te&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},dm={readContext:rt,use:Dr,useCallback:Pf,useContext:rt,useEffect:Ks,useImperativeHandle:Wf,useInsertionEffect:Ff,useLayoutEffect:$f,useMemo:em,useReducer:Mr,useRef:Qf,useState:function(){return Mr(_a)},useDebugValue:Zs,useDeferredValue:function(e,t){var a=Xe();return tm(a,_e.memoizedState,e,t)},useTransition:function(){var e=Mr(_a)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:gi(e),t]},useSyncExternalStore:zf,useId:im,useHostTransitionStatus:Js,useFormState:If,useActionState:If,useOptimistic:function(e,t){var a=Xe();return Hf(a,_e,e,t)},useMemoCache:Ys,useCacheRefresh:rm,useEffectEvent:Zf},ry={readContext:rt,use:Dr,useCallback:Pf,useContext:rt,useEffect:Ks,useImperativeHandle:Wf,useInsertionEffect:Ff,useLayoutEffect:$f,useMemo:em,useReducer:Gs,useRef:Qf,useState:function(){return Gs(_a)},useDebugValue:Zs,useDeferredValue:function(e,t){var a=Xe();return _e===null?Fs(a,e,t):tm(a,_e.memoizedState,e,t)},useTransition:function(){var e=Gs(_a)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:gi(e),t]},useSyncExternalStore:zf,useId:im,useHostTransitionStatus:Js,useFormState:Xf,useActionState:Xf,useOptimistic:function(e,t){var a=Xe();return _e!==null?Hf(a,_e,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ys,useCacheRefresh:rm,useEffectEvent:Zf};function Ps(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:U({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ec={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=Ht(),n=Ja(l);n.payload=t,a!=null&&(n.callback=a),t=Wa(e,n,l),t!==null&&(St(t,e,l),di(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=Ht(),n=Ja(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Wa(e,n,l),t!==null&&(St(t,e,l),di(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ht(),l=Ja(a);l.tag=2,t!=null&&(l.callback=t),t=Wa(e,l,a),t!==null&&(St(t,e,a),di(t,e,a))}};function fm(e,t,a,l,n,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,s):t.prototype&&t.prototype.isPureReactComponent?!li(a,l)||!li(n,i):!0}function mm(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&ec.enqueueReplaceState(t,t.state,null)}function Hl(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=U({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function hm(e){dr(e)}function pm(e){console.error(e)}function gm(e){dr(e)}function Lr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function ym(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function tc(e,t,a){return a=Ja(a),a.tag=3,a.payload={element:null},a.callback=function(){Lr(e,t)},a}function xm(e){return e=Ja(e),e.tag=3,e}function vm(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){ym(t,a,l)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){ym(t,a,l),typeof n!="function"&&(rl===null?rl=new Set([this]):rl.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function oy(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Tl(t,a,n,!0),a=ot.current,a!==null){switch(a.tag){case 31:case 13:case 19:return mt===null?io():a.alternate===null&&Ge===0&&(Ge=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Sr?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Uc(e,l,n)),!1;case 22:return a.flags|=65536,l===Sr?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Uc(e,l,n)),!1}throw Error(u(435,a.tag))}return Uc(e,l,n),io(),!1}if(me)return t=ot.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==ws&&(e=Error(u(422),{cause:l}),ri(Yt(e,a)))):(l!==ws&&(t=Error(u(423),{cause:l}),ri(Yt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=Yt(l,a),n=tc(e.stateNode,l,n),Os(e,n),Ge!==4&&(Ge=2)),!1;var i=Error(u(520),{cause:l});if(i=Yt(i,a),Ci===null?Ci=[i]:Ci.push(i),Ge!==4&&(Ge=2),t===null)return!0;l=Yt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=tc(a.stateNode,l,e),Os(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(rl===null||!rl.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=xm(n),vm(n,e,a,l),Os(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ac=Error(u(461)),Fe=!1;function We(e,t,a,l){t.child=e===null?jf(t,null,a,l):_l(t,e.child,a,l)}function bm(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var s={};for(var f in l)f!=="ref"&&(s[f]=l[f])}else s=l;return Al(t),l=Ls(e,t,a,s,i,n),f=Us(),e!==null&&!Fe?(qs(e,t,n),ka(e,t,n)):(me&&f&&yr(t),t.flags|=1,We(e,t,l,n),t.child)}function wm(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!ys(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,Nm(e,t,i,l,n)):(e=pr(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!uc(e,n)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:li,a(s,l)&&e.ref===t.ref)return ka(e,t,n)}return t.flags|=1,e=Aa(i,l),e.ref=t.ref,e.return=t,t.child=e}function Nm(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(li(i,l)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=l=i,uc(e,n))(e.flags&131072)!==0&&(Fe=!0);else return t.lanes=e.lanes,ka(e,t,n)}return lc(e,t,a,l,n)}function jm(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return Sm(e,t,i,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nr(t,i!==null?i.cachePool:null),i!==null?Ef(t,i):Ms(),Rf(t);else return l=t.lanes=536870912,Sm(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(Nr(t,i.cachePool),Ef(t,i),tl(),t.memoizedState=null):(e!==null&&Nr(t,null),Ms(),tl());return We(e,t,n,a),t.child}function xi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Sm(e,t,a,l,n){var i=Rs();return i=i===null?null:{parent:Ke._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Nr(t,null),Ms(),Rf(t),e!==null&&Tl(e,t,l,!0),t.childLanes=n,null}function Ur(e,t){return t=qr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Cm(e,t,a){return _l(t,e.child,null,a),e=Ur(t,t.pendingProps),e.flags|=2,Dt(t),t.memoizedState=null,e}function sy(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(me){if(l.mode==="hidden")return e=Ur(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},xi(null,e);if(ks(t),(e=Be)?(e=Jh(e,Xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:ua,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,tt=t,Be=null)):e=null,e===null)throw Ka(t);return t.lanes=536870912,null}return Ur(t,l)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(ks(t),n)if(t.flags&256)t.flags&=-257,t=Cm(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Fe||Tl(e,t,a,!1),n=(a&e.childLanes)!==0,Fe||n){if(Pa.current===null){if(l=ke,l!==null&&(s=ud(l,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,Sl(e,s),St(l,e,s),ac;io()}t=Cm(e,t,a)}else e=i.treeContext,Be=Kt(s.nextSibling),tt=t,me=!0,Qa=null,Xt=!1,e!==null&&df(t,e),t=Ur(t,l),t.flags|=134221824;return t}return e=Aa(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function gn(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function lc(e,t,a,l,n){return Al(t),a=Ls(e,t,a,l,void 0,n),l=Us(),e!==null&&!Fe?(qs(e,t,n),ka(e,t,n)):(me&&l&&yr(t),t.flags|=1,We(e,t,a,n),t.child)}function Em(e,t,a,l,n,i){return Al(t),t.updateQueue=null,a=Af(t,l,a,n),Tf(e),l=Us(),e!==null&&!Fe?(qs(e,t,i),ka(e,t,i)):(me&&l&&yr(t),t.flags|=1,We(e,t,a,i),t.child)}function Rm(e,t,a,l,n){if(Al(t),t.stateNode===null){var i=rn,s=a.contextType;typeof s=="object"&&s!==null&&(i=rt(s)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ec,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},As(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?rt(s):rn,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Ps(t,a,s,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&ec.enqueueReplaceState(i,i.state,null),mi(t,l,i,n),fi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var f=t.memoizedProps,g=Hl(a,f);i.props=g;var C=i.context,O=a.contextType;s=rn,typeof O=="object"&&O!==null&&(s=rt(O));var _=a.getDerivedStateFromProps;O=typeof _=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,O||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||C!==s)&&mm(t,i,l,s),$a=!1;var N=t.memoizedState;i.state=N,mi(t,l,i,n),fi(),C=t.memoizedState,f||N!==C||$a?(typeof _=="function"&&(Ps(t,a,_,l),C=t.memoizedState),(g=$a||fm(t,a,g,l,N,C,s))?(O||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=C),i.props=l,i.state=C,i.context=s,l=g):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,zs(e,t),s=t.memoizedProps,O=Hl(a,s),i.props=O,_=t.pendingProps,N=i.context,C=a.contextType,g=rn,typeof C=="object"&&C!==null&&(g=rt(C)),f=a.getDerivedStateFromProps,(C=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==_||N!==g)&&mm(t,i,l,g),$a=!1,N=t.memoizedState,i.state=N,mi(t,l,i,n),fi();var A=t.memoizedState;s!==_||N!==A||$a||e!==null&&e.dependencies!==null&&br(e.dependencies)?(typeof f=="function"&&(Ps(t,a,f,l),A=t.memoizedState),(O=$a||fm(t,a,O,l,N,A,g)||e!==null&&e.dependencies!==null&&br(e.dependencies))?(C||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,A,g),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,A,g)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=A),i.props=l,i.state=A,i.context=g,l=O):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,gn(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=_l(t,e.child,null,n),t.child=_l(t,null,a,n)):We(e,t,a,n),t.memoizedState=i.state,e=t.child):e=ka(e,t,n),e}function Tm(e,t,a,l){return El(),t.flags|=256,We(e,t,a,l),t.child}var nc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ic(e){return{baseLanes:e,cachePool:yf()}}function rc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=kt),e}function Am(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(st.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(me){if(n?el(t):tl(),(e=Be)?(e=Jh(e,Xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:ua,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,tt=t,Be=null)):e=null,e===null)throw Ka(t);return iu(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,n?(tl(),n=t.mode,i=qr({mode:"hidden",children:i},n),l=Cl(l,n,a,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=ic(a),l.childLanes=rc(e,s,a),t.memoizedState=nc,xi(null,l)):(el(t),oc(t,i))}var f=e.memoizedState;if(f!==null){var g=f.dehydrated;if(g!==null)return cy(e,t,i,s,l,g,f,a)}return n?(tl(),n=l.fallback,i=t.mode,f=e.child,g=f.sibling,l=Aa(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,g!==null?n=Aa(g,n):(n=Cl(n,i,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,xi(null,l),l=t.child,n=e.child.memoizedState,n===null?n=ic(a):(i=n.cachePool,i!==null?(f=Ke._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=yf(),n={baseLanes:n.baseLanes|a,cachePool:i}),l.memoizedState=n,l.childLanes=rc(e,s,a),t.memoizedState=nc,xi(e.child,l)):(el(t),a=e.child,e=a.sibling,a=Aa(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function oc(e,t){return t=qr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function qr(e,t){return e=bt(22,e,null,t),e.lanes=0,e}function Vr(e,t,a){return _l(t,e.child,null,a),e=oc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function cy(e,t,a,l,n,i,s,f){if(a)return t.flags&256?(el(t),t.flags&=-257,Vr(e,t,f)):t.memoizedState!==null?(tl(),t.child=e.child,t.flags|=128,null):(tl(),i=n.fallback,s=t.mode,n=qr({mode:"visible",children:n.children},s),i=Cl(i,s,f,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,_l(t,e.child,null,f),n=t.child,n.memoizedState=ic(f),n.childLanes=rc(e,l,f),t.memoizedState=nc,xi(null,n));if(el(t),iu(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var g=l.dgst;return l=g,l!==""&&(n=Error(u(419)),n.stack="",n.digest=l,ri({value:n,source:null,stack:null})),Vr(e,t,f)}if(Fe||Tl(e,t,f,!1),l=(f&e.childLanes)!==0,Fe||l){if(Pa.current!==null)return Vr(e,t,f);if(l=ke,l!==null&&(n=ud(l,f),n!==0&&n!==s.retryLane))throw s.retryLane=n,Sl(e,n),St(l,e,n),ac;return nu(i)||io(),Vr(e,t,f)}return nu(i)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Be=Kt(i.nextSibling),tt=t,me=!0,Qa=null,Xt=!1,e!==null&&df(t,e),t=oc(t,n.children),t.flags|=134221824,t)}function zm(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),vr(e.return,t,a)}function Om(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Tr(a)===null&&(t=e),e=e.sibling}return t}function Yr(e,t,a,l,n,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=l,s.tail=a,s.tailMode=n,s.treeForkCount=i)}function sc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function cc(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var s=st.current;if(t.flags&128)return hi(t,s),null;var f=(s&2)!==0;if(f?(s=s&1|2,t.flags|=128):s&=1,hi(t,s),n==="backwards"&&e!==null?(sc(e),We(e,t,l,a),sc(e)):We(e,t,l,a),l=me?ii:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zm(e,a,t);else if(e.tag===19)zm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=Om(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,sc(t)),Yr(t,!0,n,null,i,l);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Tr(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Yr(t,!0,a,null,i,l);break;case"together":Yr(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:a=Om(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Yr(t,!1,n,a,i,l)}return t.child}function Dm(e,t,a){var l=t.pendingProps;return Za(t,t.type,l.value),We(e,t,l.children,a),t.child}function ka(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),il|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Tl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Aa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Aa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function uc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&br(e)))}function uy(e,t,a){switch(t.tag){case 3:Ki(t,t.stateNode.containerInfo),Za(t,Ke,e.memoizedState.cache),El();break;case 27:case 5:Bo(t);break;case 4:Ki(t,t.stateNode.containerInfo);break;case 10:Za(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ks(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return el(t),t.flags|=128,null;l=Tl(e,t,a,!1);var n=t.child.childLanes;return l||(a&n)!==0?Am(e,t,a):(el(t),e=ka(e,t,a),e!==null?e.sibling:null)}el(t);break;case 19:if(t.flags&128)return cc(e,t,a);if(n=(e.flags&128)!==0,l=(a&t.childLanes)!==0,l||(Tl(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return cc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),hi(t,st.current),l)break;return null;case 22:return t.lanes=0,jm(e,t,a,t.pendingProps);case 24:Za(t,Ke,e.memoizedState.cache)}return ka(e,t,a)}function Mm(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Fe=!0;else{if(!uc(e,a)&&(t.flags&128)===0)return Fe=!1,uy(e,t,a);Fe=(e.flags&131072)!==0}else Fe=!1,me&&(t.flags&1048576)!==0&&uf(t,ii,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Dl(t.elementType),t.type=e,typeof e=="function")ys(e)?(l=Hl(e,l),t.tag=1,t=Rm(null,t,e,l,a)):(t.tag=0,t=lc(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===X){t.tag=11,t=bm(null,t,e,l,a);break e}else if(n===L){t.tag=14,t=wm(null,t,e,l,a);break e}else if(n===ze){t.tag=10,t.type=e,t=Dm(null,t,a);break e}}throw t=je(e)||e,Error(u(306,t,""))}}return t;case 0:return lc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=Hl(l,t.pendingProps),Rm(e,t,l,n,a);case 3:e:{if(Ki(t,t.stateNode.containerInfo),e===null)throw Error(u(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,zs(e,t),mi(t,l,null,a);var s=t.memoizedState;if(l=s.cache,Za(t,Ke,l),l!==i.cache&&Ss(t,[Ke],a,!0),fi(),l=s.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Tm(e,t,l,a);break e}else if(l!==n){n=Yt(Error(u(424)),t),ri(n),t=Tm(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Be=Kt(e.firstChild),tt=t,me=!0,Qa=null,Xt=!0,a=jf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(El(),l===n){t=ka(e,t,a);break e}We(e,t,l,a)}t=t.child}return t;case 26:return gn(e,t),e===null?(a=np(t.type,null,t.pendingProps,null))?t.memoizedState=a:me||(t.stateNode=Bh(t.type,t.pendingProps,qa.current,t)):t.memoizedState=np(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Bo(t),e===null&&me&&(l=t.stateNode=ep(t.type,t.pendingProps,qa.current),tt=t,Xt=!0,n=Be,cl(t.type)?(ru=n,Be=Kt(l.firstChild)):Be=n),We(e,t,t.pendingProps.children,a),gn(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&me&&((n=l=Be)&&(l=nx(l,t.type,t.pendingProps,Xt),l!==null?(t.stateNode=l,tt=t,Be=Kt(l.firstChild),Xt=!1,n=!0):n=!1),n||Ka(t)),Bo(t),n=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,l=i.children,Jc(n,i)?l=null:s!==null&&Jc(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Ls(e,t,P0,null,null,a),_n._currentValue=n),gn(e,t),We(e,t,l,a),t.child;case 6:return e===null&&me&&((e=a=Be)&&(a=ix(a,t.pendingProps,Xt),a!==null?(t.stateNode=a,tt=t,Be=null,e=!0):e=!1),e||Ka(t)),null;case 13:return Am(e,t,a);case 4:return Ki(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=_l(t,null,l,a):We(e,t,l,a),t.child;case 11:return bm(e,t,t.type,t.pendingProps,a);case 7:return l=t.pendingProps,gn(e,t),We(e,t,l,a),t.child;case 8:return We(e,t,t.pendingProps.children,a),t.child;case 12:return We(e,t,t.pendingProps.children,a),t.child;case 10:return Dm(e,t,a);case 9:return n=t.type._context,l=t.pendingProps.children,Al(t),n=rt(n),l=l(n),t.flags|=1,We(e,t,l,a),t.child;case 14:return wm(e,t,t.type,t.pendingProps,a);case 15:return Nm(e,t,t.type,t.pendingProps,a);case 19:return cc(e,t,a);case 31:return sy(e,t,a);case 22:return jm(e,t,a,t.pendingProps);case 24:return Al(t),l=rt(Ke),e===null?(n=Rs(),n===null&&(n=ke,i=Cs(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},As(t),Za(t,Ke,n)):((e.lanes&a)!==0&&(zs(e,t),mi(t,null,null,a),fi()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Za(t,Ke,l)):(l=i.cache,Za(t,Ke,l),l!==n.cache&&Ss(t,[Ke],a,!0))),We(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:me&&yr(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:gn(e,t),We(e,t,l.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function Ha(e){e.flags|=4}function dc(e,t,a,l,n){var i;if((i=(e.mode&32)!==0)&&(i=a===null?sp(t,l):sp(t,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(hh())e.flags|=8192;else throw Ml=Sr,Ts}else e.flags&=-16777217}function _m(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!cp(t))if(hh())e.flags|=8192;else throw Ml=Sr,Ts}function Ir(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?od():536870912,e.lanes|=t,wn|=t)}function vi(e,t){if(!me)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Le(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function dy(e,t,a){var l=t.pendingProps;switch(bs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Le(t),null;case 1:return Le(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Da(Ke),Ql(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(cn(t)?Ha(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ns())),Le(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(Ha(t),i!==null?(Le(t),_m(t,i)):(Le(t),dc(t,n,null,l,a))):i?i!==e.memoizedState?(Ha(t),Le(t),_m(t,i)):(Le(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Ha(t),Le(t),dc(t,n,e,l,a)),null;case 27:if(Zi(t),a=qa.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Ha(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return Le(t),t.subtreeFlags&=-33554433,null}e=sa.current,cn(t)?ff(t):(e=ep(n,l,a),t.stateNode=e,Ha(t))}return Le(t),t.subtreeFlags&=-33554433,null;case 5:if(Zi(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Ha(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return Le(t),t.subtreeFlags&=-33554433,null}if(i=sa.current,cn(t))ff(t);else{var s=zi(qa.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?s.createElement("select",{is:l.is}):s.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?s.createElement(n,{is:l.is}):s.createElement(n)}}i[it]=t,i[vt]=l;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(ut(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Ha(t)}}return Le(t),t.subtreeFlags&=-33554433,dc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Ha(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(u(166));if(e=qa.current,cn(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=tt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[it]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Mh(e.nodeValue,a)),e||Ka(t,!0)}else e=zi(e).createTextNode(l),e[it]=t,t.stateNode=e}return Le(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=cn(t),a!==null){if(e===null){if(!l)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[it]=t}else El(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),e=!1}else a=Ns(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Dt(t),t):(Dt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Le(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=cn(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[it]=t}else El(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),n=!1}else n=Ns(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Dt(t),t):(Dt(t),null)}return Dt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Ir(t,t.updateQueue),Le(t),null);case 4:return Ql(),e===null&&Qc(t.stateNode.containerInfo),t.flags|=67108864,Le(t),null;case 10:return Da(t.type),Le(t),null;case 19:if(Hs(t),l=t.memoizedState,l===null)return Le(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)vi(l,!1);else{if(Ge!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Tr(e),i!==null){for(t.flags|=128,vi(l,!1),e=i.updateQueue,t.updateQueue=e,Ir(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)of(a,e),a=a.sibling;return hi(t,st.current&1|2),me&&za(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Rt()>to&&(t.flags|=128,n=!0,vi(l,!1),t.lanes=4194304)}else{if(!n)if(e=Tr(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Ir(t,e),vi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!me)return Le(t),null}else 2*Rt()-l.renderingStartTime>to&&a!==536870912&&(t.flags|=128,n=!0,vi(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Rt(),e.sibling=null,i=st.current,i=n?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||me?hi(t,i):(a=i,He(ot,t),He(st,a),mt===null&&(mt=t)),me&&za(t,l.treeForkCount),e}return Le(t),null;case 22:case 23:return Dt(t),_s(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(Le(t),t.subtreeFlags&6&&(t.flags|=8192)):Le(t),a=t.updateQueue,a!==null&&Ir(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&nt(Ol),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Da(Ke),Le(t),null;case 25:return null;case 30:return t.flags|=33554432,Le(t),null}throw Error(u(156,t.tag))}function fy(e,t){switch(bs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Da(Ke),Ql(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Zi(t),null;case 31:if(t.memoizedState!==null){if(Dt(t),t.alternate===null)throw Error(u(340));El()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Dt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));El()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Hs(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ql(),null;case 10:return Da(t.type),null;case 22:case 23:return Dt(t),_s(),e!==null&&nt(Ol),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Da(Ke),null;case 25:return null;default:return null}}function km(e,t){switch(bs(t),t.tag){case 3:Da(Ke),Ql();break;case 26:case 27:case 5:Zi(t);break;case 4:Ql();break;case 31:t.memoizedState!==null&&Dt(t);break;case 13:Dt(t);break;case 19:Hs(t);break;case 10:Da(t.type);break;case 22:case 23:Dt(t),_s(),e!==null&&nt(Ol);break;case 24:Da(Ke)}}function bi(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,s=a.inst;l=i(),s.destroy=l}a=a.next}while(a!==n)}}catch(f){De(t,t.return,f)}}function al(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var s=l.inst,f=s.destroy;if(f!==void 0){s.destroy=void 0,n=t;var g=a,C=f;try{C()}catch(O){De(n,g,O)}}}l=l.next}while(l!==i)}}catch(O){De(t,t.return,O)}}function Hm(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Cf(t,a)}catch(l){De(e,e.return,l)}}}function Bm(e,t,a){a.props=Hl(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){De(e,t,l)}}function fa(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,i=Ra(e.memoizedProps,n);(n.ref===null||n.ref.name!==i)&&(n.ref=Gh(i)),l=n.ref;break;case 7:if(e.stateNode===null){var s=new Bt(e);p(e.child,!1,ax,s,void 0,void 0),e.stateNode=s}l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(f){De(e,t,f)}}function ct(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){De(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){De(e,t,n)}else a.current=null}function Gr(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)$h(e.stateNode,t[a])}function Lm(e){for(var t=e.return;t!==null&&(mc(t)&&$h(e.stateNode,t.stateNode),!fc(t));)t=t.return}function wi(e){for(var t=e.return;t!==null&&(mc(t)&&lx(e.stateNode,t.stateNode),!fc(t));)t=t.return}function fc(e){return e.tag===5||e.tag===3||e.tag===27}function mc(e){return e&&e.tag===7&&e.stateNode!==null}function hc(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){De(e,e.return,n)}}function pc(e,t,a){try{var l=e.stateNode;Ly(l,e.type,a,t),l[vt]=t}catch(n){De(e,e.return,n)}}function Um(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&cl(e.type)||e.tag===4}function gc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Um(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&cl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yc(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ca)),Gr(e,l),Se=!0;else if(n!==4&&(n===27&&(Gr(e,l),l=null,cl(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(yc(e,t,a,l),e=e.sibling;e!==null;)yc(e,t,a,l),e=e.sibling}function Xr(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),Gr(e,l),Se=!0;else if(n!==4&&(n===27&&(Gr(e,l),l=null,cl(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Xr(e,t,a,l),e=e.sibling;e!==null;)Xr(e,t,a,l),e=e.sibling}function qm(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ut(t,l,a),t[it]=e,t[vt]=a}catch(i){De(e,e.return,i)}}var Qr=!1,Mt=null;function Vm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Qr=!0)}var ma=null;function Ym(){var e=ma;return ma=null,e}var wt=0;function yn(e,t,a,l,n){return wt=0,Im(e.child,t,a,l,n)}function Im(e,t,a,l,n){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(l!==null){var f=eu(s);l.push(f),f.view&&(i=!0)}else i||eu(s).view&&(i=!0);Qr=!0,Yh(s,wt===0?t:t+"_"+wt,a),wt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Im(e.child,t,a,l,n)&&(i=!0));e=e.sibling}return i}function ha(e,t){for(;e!==null;)e.tag===5?Ih(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ha(e.child,t)),e=e.sibling}function Kr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Kr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=Ta(t.default,t.share),t!=="none"&&(yn(e,a,t,null,!1)||ha(e.child,!1))}e=e.sibling}}function xc(e,t){if(e.tag===30){var a=e.stateNode,l=e.memoizedProps,n=Ra(l,a),i=Ta(l.default,a.paired?l.share:l.enter);i!=="none"?yn(e,n,i,null,!1)?(Kr(e),a.paired||t||Cn(e,l.onEnter)):ha(e.child,!1):Kr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xc(e,t),e=e.sibling;else Kr(e)}function vc(e){if(Mt!==null&&Mt.size!==0){var t=Mt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=t.get(l);if(n!==void 0){var i=Ta(a.default,a.share);if(i!=="none"&&(yn(e,l,i,null,!1)?(i=e.stateNode,n.paired=i,i.paired=n,Cn(e,a.onShare)):ha(e.child,!1)),t.delete(l),t.size===0)break}}}vc(e)}e=e.sibling}}}function bc(e){if(e.tag===30){var t=e.memoizedProps,a=Ra(t,e.stateNode),l=Mt!==null?Mt.get(a):void 0,n=Ta(t.default,l!==void 0?t.share:t.exit);n!=="none"&&(yn(e,a,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,Mt.delete(a),Cn(e,t.onShare)):Cn(e,t.onExit):ha(e.child,!1)),Mt!==null&&vc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bc(e),e=e.sibling;else Mt!==null&&vc(e)}function Gm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Ra(t,e.stateNode);t=Ta(t.default,t.update),e.flags&=-5,t!=="none"&&yn(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Gm(e);e=e.sibling}}function wc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,ha(e.child,!1))}wc(e)}e=e.sibling}}function Zr(e){if(e.tag===30)e.stateNode.paired=null,ha(e.child,!1),wc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zr(e),e=e.sibling;else wc(e)}function Xm(e){for(e=e.child;e!==null;)e.tag===30?ha(e.child,!1):(e.subtreeFlags&33554432)!==0&&Xm(e),e=e.sibling}function Nc(e,t,a,l,n,i,s){for(var f=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(i!==null&&wt<i.length){var C=i[wt],O=eu(g);(C.view||O.view)&&(f=!0);var _;if(_=(e.flags&4)===0)if(O.clip)_=!0;else{_=C.rect;var N=O.rect;_=_.y!==N.y||_.x!==N.x||_.height!==N.height||_.width!==N.width}_&&(e.flags|=4),O.abs?O=!C.abs:(C=C.rect,O=O.rect,O=C.height!==O.height||C.width!==O.width),O&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Yh(g,wt===0?a:a+"_"+wt,n),f&&(e.flags&4)!==0||(ma===null&&(ma=[]),ma.push(g,wt===0?l:l+"_"+wt,t.memoizedProps)),wt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:Nc(e,t.child,a,l,n,i,s)&&(f=!0));t=t.sibling}return f}function Qm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,l=e.stateNode,n=Ra(a,l),i=Ta(a.default,a.update),s;s=e.memoizedState,e.memoizedState=null,l=e;var f=e.child;wt=0,n=Nc(l,f,n,n,i,s,!1),(e.flags&4)!==0&&n&&Cn(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Qm(e);e=e.sibling}}var at=!1,Ae=!1,pa=!1,jc=!1,Km=typeof WeakSet=="function"?WeakSet:Set,lt=null,ga=!1,Ni=!1,Fr=!1,Sc=!1;function my(e,t,a){if(e=e.containerInfo,Fc=kn,e=$d(e),us(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{l.nodeType,s.nodeType}catch{l=null;break e}var f=0,g=-1,C=-1,O=0,_=0,N=e,A=null;t:for(;;){for(var K;N!==l||i!==0&&N.nodeType!==3||(g=f+i),N!==s||n!==0&&N.nodeType!==3||(C=f+n),N.nodeType===3&&(f+=N.nodeValue.length),(K=N.firstChild)!==null;)A=N,N=K;for(;;){if(N===e)break t;if(A===l&&++O===i&&(g=f),A===s&&++_===n&&(C=f),(K=N.nextSibling)!==null)break;N=A,A=N.parentNode}N=K}l=g===-1||C===-1?null:{start:g,end:C}}else l=null}l=l||{start:0,end:0}}else l=null;for($c={focusedElem:e,selectionRange:l},kn=!1,a=(a&335544064)===a,lt=t,t=a?9270:1024;lt!==null;){if(e=lt,a&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)a&&bc(l[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&Vm(e),$r(a);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&bc(l),$r(a);continue}else if(l!==null&&l.memoizedState!==null){a&&Vm(e),$r(a);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,lt=l):(a&&Gm(e),$r(a))}}Mt=null}function $r(e){for(;lt!==null;){var t=lt,a=e,l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var s=Hl(t.type,n);a=i.getSnapshotBeforeUpdate(s,l),i.__reactInternalSnapshotBeforeUpdate=a}catch(f){De(t,t.return,f)}}break;case 3:if((n&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)lu(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":lu(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=Ra(l.memoizedProps,l.stateNode),n=t.memoizedProps,n=Ta(n.default,n.update),n!=="none"&&yn(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(u(163))}if(l=t.sibling,l!==null){l.return=t.return,lt=l;break}lt=t.return}}function Zm(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ya(e,a),l&4&&bi(5,a);break;case 1:if(ya(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){De(a,a.return,s)}else{var n=Hl(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){De(a,a.return,s)}}l&64&&Hm(a),l&512&&fa(a,a.return);break;case 3:if(ya(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Cf(e,t)}catch(s){De(a,a.return,s)}}break;case 27:t===null&&l&4&&qm(a);case 26:case 5:ya(e,a),t===null&&l&4&&hc(a),l&512&&fa(a,a.return);break;case 12:ya(e,a);break;case 31:ya(e,a),l&4&&Wm(e,a);break;case 13:ya(e,a),l&4&&Pm(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Cy.bind(null,a),rx(e,a))));break;case 22:if(l=a.memoizedState!==null||at,!l){var i=t!==null&&t.memoizedState!==null||Ae;t=at,n=Ae,at=l,(Ae=i)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),ea(e,a,l)):ya(e,a),at=t,Ae=n}break;case 30:ya(e,a),l&512&&fa(a,a.return);break;case 7:l&512&&fa(a,a.return);default:ya(e,a)}}function Cc(e,t){for(e=e.child;e!==null;)Fm(e,t),e=e.sibling}function Fm(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;n.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(g){De(e,e.return,g)}Ec(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Se=!0}catch(g){De(e,e.return,g)}break;case 18:try{var f=e.stateNode;t?Vh(f,!0):Vh(e.stateNode,!1)}catch(g){De(e,e.return,g)}break;case 22:case 23:e.memoizedState===null&&Cc(e,t);break;default:Cc(e,t)}}function Ec(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,l=t;switch(a.tag){case 4:Fm(a,l);break e;case 22:a.memoizedState===null&&Ec(a,l);break e;default:Ec(a,l)}}e=e.sibling}}function $m(e){var t=e.alternate;t!==null&&(e.alternate=null,$m(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&tr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,Nt=!1;function Wt(e,t,a){for(a=a.child;a!==null;)Jm(e,t,a),a=a.sibling}function Jm(e,t,a){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(Xn,a)}catch{}switch(a.tag){case 26:Ae||ct(a,t),Wt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ae&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ae||ct(a,t),wi(a);var l=qe,n=Nt;cl(a.type)&&(qe=a.stateNode,Nt=!1),Wt(e,t,a),tp(a.stateNode,a.type,a.memoizedProps),qe=l,Nt=n;break;case 5:Ae||ct(a,t),wi(a);case 6:if(a.tag===6&&wi(a),l=qe,n=Nt,qe=null,Wt(e,t,a),qe=l,Nt=n,qe!==null)if(Nt)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(a.stateNode),Se=!0}catch(i){De(a,t,i)}else try{qe.removeChild(a.stateNode),Se=!0}catch(i){De(a,t,i)}break;case 18:qe!==null&&(Nt?(e=qe,qh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Hn(e)):qh(qe,a.stateNode));break;case 4:l=qe,n=Nt,qe=a.stateNode.containerInfo,Nt=!0,Wt(e,t,a),qe=l,Nt=n;break;case 0:case 11:case 14:case 15:al(2,a,t),Ae||al(4,a,t),Wt(e,t,a);break;case 1:Ae||(ct(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Bm(a,t,l)),Wt(e,t,a);break;case 21:Wt(e,t,a);break;case 22:Ae=(l=Ae)||a.memoizedState!==null,Wt(e,t,a),Ae=l;break;case 30:ct(a,t),Wt(e,t,a);break;case 7:Ae||ct(a,t),Wt(e,t,a);break;default:Wt(e,t,a)}}function Wm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hn(e)}catch(a){De(t,t.return,a)}}}function Pm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hn(e)}catch(a){De(t,t.return,a)}}function hy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Km),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Km),t;default:throw Error(u(435,e.tag))}}function Jr(e,t){var a=hy(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=Ey.bind(null,e,l);l.then(n,n)}})}function gt(e,t,a){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var i=l[n],s=e,f=t,g=f;e:for(;g!==null;){switch(g.tag){case 27:if(cl(g.type)){qe=g.stateNode,Nt=!1;break e}break;case 5:qe=g.stateNode,Nt=!1;break e;case 3:case 4:qe=g.stateNode.containerInfo,Nt=!0;break e}g=g.return}if(qe===null)throw Error(u(160));Jm(s,f,i),qe=null,Nt=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)eh(t,e,a),t=t.sibling}var Pt=null;function eh(e,t,a){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var s=l[i];s.ref.impl=s.nextImpl}gt(t,e,a),yt(e),n&4&&(al(3,e,e.return),bi(3,e),al(5,e,e.return));break;case 1:gt(t,e,a),yt(e),n&512&&(Ae||l===null||ct(l,l.return)),n&64&&at&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=Pt,gt(t,e,a),yt(e),n&512&&(Ae||l===null||ct(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null)if(at)e.stateNode=Bh(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=i.ownerDocument||i;t:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[Zn]||l[it]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),ut(l,t,a),l[it]=e,et(l),t=l;break e;case"link":if(i=op("link","href",n).get(t+(a.href||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(s,1);break t}}l=n.createElement(t),ut(l,t,a),n.head.appendChild(l);break;case"meta":if(i=op("meta","content",n).get(t+(a.content||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(s,1);break t}}l=n.createElement(t),ut(l,t,a),n.head.appendChild(l);break;default:throw Error(u(468,t))}l[it]=e,et(l),t=l}e.stateNode=t}else at||uu(i,e.type,e.stateNode);else e.stateNode=rp(i,a,e.memoizedProps);else n!==a?(n===null?(t=l.stateNode,t===null||Ae||t.parentNode.removeChild(t)):n.count--,a===null?at||uu(i,e.type,e.stateNode):rp(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&pc(e,e.memoizedProps,l.memoizedProps);break;case 27:gt(t,e,a),yt(e),n&512&&(Ae||l===null||ct(l,l.return)),l!==null&&n&4&&pc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=pa,pa=!1,gt(t,e,a),pa=i,yt(e),n&512&&(Ae||l===null||ct(l,l.return)),e.flags&32){t=e.stateNode;try{Wl(t,""),Se=!0}catch(O){De(e,e.return,O)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,pc(e,t,l!==null?l.memoizedProps:t)),n&1024&&(jc=!0);break;case 6:if(gt(t,e,a),yt(e),n&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,Se=!0}catch(O){De(e,e.return,O)}}break;case 3:if(Se=!1,mo=null,i=Pt,Pt=Oi(t.containerInfo),gt(t,e,a),Pt=i,yt(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{Hn(t.containerInfo)}catch(O){De(e,e.return,O)}jc&&(jc=!1,th(e)),Se=!1;break;case 4:n=pa,pa=at,l=bd(),i=Pt,Pt=Oi(e.stateNode.containerInfo),gt(t,e,a),yt(e),Pt=i,Se&&Ni&&(Fr=!0),Se=l,pa=n;break;case 12:gt(t,e,a),yt(e);break;case 31:gt(t,e,a),yt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Jr(e,t)));break;case 13:gt(t,e,a),yt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(eo=Rt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Jr(e,t)));break;case 22:i=e.memoizedState!==null,s=l!==null&&l.memoizedState!==null;var f=at,g=Ae,C=pa;at=f||i,pa=C||i,Ae=g||s,gt(t,e,a),Ae=g,pa=C,at=f,yt(e),n&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||s||at||Ae||(t=s||Ae,a=at,l=Ae,at=i||at,Ae=t,ll(e,2),at=a,Ae=l),!i&&pa||Cc(e,i)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Jr(e,a))));break;case 19:gt(t,e,a),yt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Jr(e,t)));break;case 30:n&512&&(Ae||l===null||ct(l,l.return)),n=bd(),i=Ni,s=(a&335544064)===a,f=e.memoizedProps,Ni=s&&Ta(f.default,f.update)!=="none",gt(t,e,a),yt(e),s&&l!==null&&Se&&(e.flags|=4),Ni=i,Se=n;break;case 21:break;case 7:n&512&&(Ae||l===null||ct(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:gt(t,e,a),yt(e)}}function yt(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(Um(l)){a=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(mc(n)){var i=n.stateNode;l===null?l=[i]:l.push(i)}if(fc(n))break;n=n.return}var s=l;if(a==null)throw Error(u(160));switch(a.tag){case 27:var f=a.stateNode,g=gc(e);Xr(e,g,f,s);break;case 5:var C=a.stateNode;a.flags&32&&(Wl(C,""),a.flags&=-33);var O=gc(e);Xr(e,O,C,s);break;case 3:case 4:var _=a.stateNode.containerInfo,N=gc(e);yc(e,N,_,s);break;default:throw Error(u(161))}}catch(A){De(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function th(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;th(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,kn=!0,t.reset(),kn=!1),e=e.sibling}}function xn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ah(t,e),t=t.sibling;else Qm(t)}function ah(e,t){var a=e.alternate;if(a===null)xc(e,!1);else switch(e.tag){case 3:if(Sc=ga=!1,Ym(),xn(t,e),!ga&&!Fr){if(e=ma,e!==null)for(var l=0;l<e.length;l+=3){a=e[l];var n=e[l+1];Ih(a,e[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sc=!0}ma=null;break;case 5:xn(t,e);break;case 4:l=ga,ga=!1,xn(t,e),ga&&(Fr=!0),ga=l;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?xc(e,!1):xn(t,e));break;case 30:l=ga,n=Ym(),ga=!1,xn(t,e),ga&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;t=Ra(i,s),s=Ra(a.memoizedProps,s);var f=Ta(i.default,i.update);f==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,wt=0,t=Nc(e,a,t,s,f,i,!0),wt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Cn(e,e.memoizedProps.onUpdate),ma=n):n!==null&&(n.push.apply(n,ma),ma=n),ga=(e.flags&32)!==0?!0:l;break;default:xn(t,e)}}function ya(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Zm(e,t.alternate,t),t=t.sibling}function ll(e,t){for(e=e.child;e!==null;){var a=e,l=t;switch(a.tag){case 0:case 11:case 14:case 15:al(4,a,a.return),ll(a,l);break;case 1:ct(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Bm(a,a.return,n),ll(a,l);break;case 27:(l&2)!==0&&tp(a.stateNode,a.type,a.memoizedProps);case 5:ct(a,a.return),a.tag!==5&&a.tag!==27||wi(a),ll(a,l);break;case 6:wi(a);break;case 26:ct(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||Ae||n.parentNode.removeChild(n),ll(a,l);break;case 22:a.memoizedState===null&&ll(a,l);break;case 30:ct(a,a.return),ll(a,l);break;case 7:ct(a,a.return);default:ll(a,l)}e=e.sibling}}function ea(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,s=i.flags,f=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ea(n,i,a),bi(4,i);break;case 1:if(ea(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(O){De(l,l.return,O)}if(l=i,n=l.updateQueue,n!==null){var g=l.stateNode;try{var C=n.shared.hiddenCallbacks;if(C!==null)for(n.shared.hiddenCallbacks=null,n=0;n<C.length;n++)Sf(C[n],g)}catch(O){De(l,l.return,O)}}f&&s&64&&Hm(i),fa(i,i.return);break;case 27:(a&2)!==0&&qm(i);case 5:i.tag!==5&&i.tag!==27||Lm(i),ea(n,i,a),f&&l===null&&s&4&&hc(i),fa(i,i.return);break;case 6:Lm(i);break;case 26:g=i.stateNode,i.memoizedState!==null||g===null||at||uu(Oi(g.ownerDocument),i.type,g),ea(n,i,a),f&&l===null&&s&4&&hc(i),fa(i,i.return);break;case 12:ea(n,i,a);break;case 31:ea(n,i,a),f&&s&4&&Wm(n,i);break;case 13:ea(n,i,a),f&&s&4&&Pm(n,i);break;case 22:i.memoizedState===null&&ea(n,i,a),fa(i,i.return);break;case 30:ea(n,i,a),fa(i,i.return);break;case 7:fa(i,i.return);default:ea(n,i,a)}t=t.sibling}}function Rc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&oi(a))}function Tc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oi(e))}function Qt(e,t,a,l){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)lh(e,t,a,l),t=t.sibling;else n&&Xm(t)}function lh(e,t,a,l){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Zr(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Qt(e,t,a,l),i&2048&&bi(9,t);break;case 1:Qt(e,t,a,l);break;case 3:Qt(e,t,a,l),n&&Sc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&oi(i)));break;case 12:if(i&2048){Qt(e,t,a,l),i=t.stateNode;try{var s=t.memoizedProps,f=s.id,g=s.onPostCommit;typeof g=="function"&&g(f,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(C){De(t,t.return,C)}}else Qt(e,t,a,l);break;case 31:Qt(e,t,a,l);break;case 13:Qt(e,t,a,l);break;case 23:break;case 22:s=t.stateNode,f=t.alternate,t.memoizedState!==null?(n&&f!==null&&f.memoizedState===null&&Zr(f),s._visibility&2?Qt(e,t,a,l):ji(e,t)):(n&&f!==null&&f.memoizedState!==null&&Zr(t),s._visibility&2?Qt(e,t,a,l):(s._visibility|=2,vn(e,t,a,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Rc(f,t);break;case 24:Qt(e,t,a,l),i&2048&&Tc(t.alternate,t);break;case 30:n&&(i=t.alternate,i!==null&&(ha(i.child,!0),ha(t.child,!0))),Qt(e,t,a,l);break;default:Qt(e,t,a,l)}}function vn(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,f=a,g=l,C=s.flags;switch(s.tag){case 0:case 11:case 15:vn(i,s,f,g,n),bi(8,s);break;case 23:break;case 22:var O=s.stateNode;s.memoizedState!==null?O._visibility&2?vn(i,s,f,g,n):ji(i,s):(O._visibility|=2,vn(i,s,f,g,n)),n&&C&2048&&Rc(s.alternate,s);break;case 24:vn(i,s,f,g,n),n&&C&2048&&Tc(s.alternate,s);break;default:vn(i,s,f,g,n)}t=t.sibling}}function ji(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:ji(a,l),n&2048&&Rc(l.alternate,l);break;case 24:ji(a,l),n&2048&&Tc(l.alternate,l);break;default:ji(a,l)}t=t.sibling}}var Bl=8192;function Ll(e,t,a){if(e.subtreeFlags&Bl)for(e=e.child;e!==null;)nh(e,t,a),e=e.sibling}function nh(e,t,a){switch(e.tag){case 26:Ll(e,t,a),e.flags&Bl&&(e.memoizedState!==null?bx(a,Pt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&dp(a,e)));break;case 5:Ll(e,t,a),e.flags&Bl&&(e=e.stateNode,(t&335544128)===t&&dp(a,e));break;case 3:case 4:var l=Pt;Pt=Oi(e.stateNode.containerInfo),Ll(e,t,a),Pt=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Bl,Bl=16777216,Ll(e,t,a),Bl=l):Ll(e,t,a));break;case 30:if((e.flags&Bl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,Mt===null&&(Mt=new Map),Mt.set(l,n)}Ll(e,t,a);break;default:Ll(e,t,a)}}function ih(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Si(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];lt=l,oh(l,e)}ih(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)rh(e),e=e.sibling}function rh(e){switch(e.tag){case 0:case 11:case 15:Si(e),e.flags&2048&&al(9,e,e.return);break;case 3:Si(e);break;case 12:Si(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Wr(e)):Si(e);break;default:Si(e)}}function Wr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];lt=l,oh(l,e)}ih(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:al(8,t,t.return),Wr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Wr(t));break;default:Wr(t)}e=e.sibling}}function oh(e,t){for(;lt!==null;){var a=lt;switch(a.tag){case 0:case 11:case 15:al(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:oi(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,lt=l;else e:for(a=e;lt!==null;){l=lt;var n=l.sibling,i=l.return;if($m(l),l===a){lt=null;break e}if(n!==null){n.return=i,lt=n;break e}lt=i}}}var py={getCacheForType:function(e){var t=rt(Ke),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return rt(Ke).controller.signal}},gy=typeof WeakMap=="function"?WeakMap:Map,Te=0,ke=null,he=null,ge=0,Oe=0,_t=null,nl=!1,bn=!1,Ac=!1,Ba=0,Ge=0,il=0,Ul=0,Pr=0,kt=0,wn=0,Ci=null,jt=null,zc=!1,eo=0,sh=0,to=1/0,ao=null,rl=null,Ye=0,ta=null,ql=null,xa=0,Oc=0,Dc=null,ch=null,Nn=null,jn=null,Sn=null,Ei=0,lo=null;function Ht(){return(Te&2)!==0&&ge!==0?ge&-ge:P.T!==null?Yc():dd()}function uh(){if(kt===0)if((ge&536870912)===0||me){var e=Ji;Ji<<=1,(Ji&3932160)===0&&(Ji=262144),kt=e}else kt=536870912;return e=ot.current,e!==null&&(e.flags|=32),kt}function Cn(e,t){if(t!=null){var a=e.stateNode,l=a.ref;l===null&&(l=a.ref=Gh(Ra(e.memoizedProps,a))),jn===null&&(jn=[]),jn.push(t.bind(null,l))}}function St(e,t,a){(e===ke&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)&&(En(e,0),ol(e,ge,kt,!1)),Kn(e,a),((Te&2)===0||e!==ke)&&(e===ke&&((Te&2)===0&&(Ul|=a),Ge===4&&ol(e,ge,kt,!1)),va(e))}function dh(e,t,a){if((Te&6)!==0)throw Error(u(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Qn(e,t),n=l?vy(e,t):_c(e,t,!0),i=l;do{if(n===0){bn&&!l&&ol(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!yy(a)){n=_c(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var f=e;n=Ci;var g=f.current.memoizedState.isDehydrated;if(g&&(En(f,s).flags|=256),s=_c(f,s,!1),s!==2&&s!==6){if(Ac&&!g){f.errorRecoveryDisabledLanes|=i,Ul|=i,n=4;break e}i=jt,jt=n,i!==null&&(jt===null?jt=i:jt.push.apply(jt,i))}n=s}if(i=!1,n!==2)continue}}if(n===1){En(e,0),ol(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ol(l,t,kt,!nl);break e;case 2:jt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=eo+300-Rt(),10<n)){if(ol(l,t,kt,!nl),Pi(l,0,!0)!==0)break e;xa=t,l.timeoutHandle=Pc(fh.bind(null,l,a,jt,ao,zc,t,kt,Ul,wn,nl,i,"Throttled",-0,0),n);break e}fh(l,a,jt,ao,zc,t,kt,Ul,wn,nl,i,null,-0,0)}}break}while(!0);va(e)}function fh(e,t,a,l,n,i,s,f,g,C,O,_,N,A){e.timeoutHandle=-1;var K=t.subtreeFlags,J=(i&335544064)===i;if(_=null,(J||K&8192||(K&16785408)===16785408)&&(_={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ca},Mt=null,nh(t,i,_),J&&(K=_,J=e.containerInfo,J=(J.nodeType===9?J:J.ownerDocument).__reactViewTransition,J!=null&&(K.count++,K.waitingForViewTransition=!0,K=_i.bind(K),J.finished.then(K,K))),K=(i&62914560)===i?eo-Rt():(i&4194048)===i?sh-Rt():0,K=wx(_,K),K!==null)){xa=i,e.cancelPendingCommit=K(bh.bind(null,e,t,i,a,l,n,s,f,g,C,O,_,null,N,A)),ol(e,i,s,!C);return}bh(e,t,i,a,l,n,s,f,g,C,O,_)}function yy(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!Ot(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ol(e,t,a,l){t=rd(e,t),t&=~Pr,t&=~Ul,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-At(n),s=1<<i;l[i]=-1,n&=~s}a!==0&&sd(e,a,t)}function no(){return(Te&6)===0?(Ri(0),!1):!0}function Mc(){if(he!==null){if(Oe===0)var e=he.return;else e=he,Oa=Rl=null,Vs(e),fn=null,ui=0,e=he;for(;e!==null;)km(e.alternate,e),e=e.return;he=null}}function En(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Vy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),xa=0,Mc(),ke=e,he=a=Aa(e.current,null),ge=t,Oe=0,_t=null,nl=!1,bn=Qn(e,t),Ac=!1,wn=kt=Pr=Ul=il=Ge=0,jt=Ci=null,zc=!1,Ba=rd(e,t),fr(),a}function mh(e,t){ue=null,P.H=Br,t===dn||t===jr?(t=bf(),Oe=3):t===Ts?(t=bf(),Oe=4):Oe=t===ac?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_t=t,he===null&&(Ge=1,Lr(e,Yt(t,e.current)))}function hh(){var e=ot.current;return e===null?!0:(ge&4194048)===ge?mt===null:(ge&62914560)===ge||(ge&536870912)!==0?e===mt:!1}function ph(){var e=P.H;return P.H=Br,e===null?Br:e}function gh(){var e=P.A;return P.A=py,e}function io(){Ge=4,nl||(ge&4194048)!==ge&&ot.current!==null||(bn=!0),(il&134217727)===0&&(Ul&134217727)===0||ke===null||ol(ke,ge,kt,!1)}function _c(e,t,a){var l=Te;Te|=2;var n=ph(),i=gh();(ke!==e||ge!==t)&&(ao=null,En(e,t)),t=!1;var s=Ge;e:do try{if(Oe!==0&&he!==null){var f=he,g=_t;switch(Oe){case 8:Mc(),s=6;break e;case 3:case 2:case 9:case 6:ot.current===null&&(t=!0);var C=Oe;if(Oe=0,_t=null,Rn(e,f,g,C),a&&bn){s=0;break e}break;default:C=Oe,Oe=0,_t=null,Rn(e,f,g,C)}}xy(),s=Ge;break}catch(O){mh(e,O)}while(!0);return t&&e.shellSuspendCounter++,Oa=Rl=null,Te=l,P.H=n,P.A=i,he===null&&(ke=null,ge=0,fr()),s}function xy(){for(;he!==null;)yh(he)}function vy(e,t){var a=Te;Te|=2;var l=ph(),n=gh();ke!==e||ge!==t?(ao=null,to=Rt()+500,En(e,t)):bn=Qn(e,t);e:do try{if(Oe!==0&&he!==null){t=he;var i=_t;t:switch(Oe){case 1:Oe=0,_t=null,Rn(e,t,i,1);break;case 2:case 9:if(xf(i)){Oe=0,_t=null,xh(t);break}t=function(){Oe!==2&&Oe!==9||ke!==e||(Oe=7),va(e)},i.then(t,t);break e;case 3:Oe=7;break e;case 4:Oe=5;break e;case 7:xf(i)?(Oe=0,_t=null,xh(t)):(Oe=0,_t=null,Rn(e,t,i,7));break;case 5:var s=null;switch(he.tag){case 26:s=he.memoizedState;case 5:case 27:var f=he;if(s?cp(s):f.stateNode.complete){Oe=0,_t=null;var g=f.sibling;if(g!==null)he=g;else{var C=f.return;C!==null?(he=C,ro(C)):he=null}break t}}Oe=0,_t=null,Rn(e,t,i,5);break;case 6:Oe=0,_t=null,Rn(e,t,i,6);break;case 8:Mc(),Ge=6;break e;default:throw Error(u(462))}}by();break}catch(O){mh(e,O)}while(!0);return Oa=Rl=null,P.H=l,P.A=n,Te=a,he!==null?0:(ke=null,ge=0,fr(),Ge)}function by(){for(;he!==null&&!Bg();)yh(he)}function yh(e){var t=Mm(e.alternate,e,Ba);e.memoizedProps=e.pendingProps,t===null?ro(e):he=t}function xh(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Em(a,t,t.pendingProps,t.type,void 0,ge);break;case 11:t=Em(a,t,t.pendingProps,t.type.render,t.ref,ge);break;case 5:Vs(t);var l=t;l===tt&&(me?(xr(l),l.tag===5&&l.stateNode!=null&&(Be=l.stateNode)):(xr(l),me=!0));default:km(a,t),t=he=of(t,Ba),t=Mm(a,t,Ba)}e.memoizedProps=e.pendingProps,t===null?ro(e):he=t}function Rn(e,t,a,l){Oa=Rl=null,Vs(t),fn=null,ui=0;var n=t.return;try{if(oy(e,n,t,a,ge)){Ge=1,Lr(e,Yt(a,e.current)),he=null;return}}catch(i){if(n!==null)throw he=n,i;Ge=1,Lr(e,Yt(a,e.current)),he=null;return}t.flags&32768?(me||l===1?e=!0:bn||(ge&536870912)!==0?e=!1:(nl=e=!0,(l===2||l===9||l===3||l===6)&&(l=ot.current,l!==null&&l.tag===13&&(l.flags|=16384))),vh(t,e)):ro(t)}function ro(e){var t=e;do{if((t.flags&32768)!==0){vh(t,nl);return}e=t.return;var a=dy(t.alternate,t,Ba);if(a!==null){he=a;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);Ge===0&&(Ge=5)}function vh(e,t){do{var a=fy(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Ge=6,he=null}function bh(e,t,a,l,n,i,s,f,g,C,O,_){e.cancelPendingCommit=null;do oo();while(Ye!==0);if((Te&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===ke&&(he=ke=null,ge=0),ql=t,ta=e,xa=a,Dc=n,ch=l,wy(e,t,a,s,f,g,_)}}function wy(e,t,a,l,n,i,s){var f=t.lanes|t.childLanes;if(Oc=f,f|=ps,Kg(e,a,f,l,n,i),jn=null,(a&335544064)===a?(Sn=F0(e),l=10262):(Sn=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Ry(Fi,function(){return Lc(),null})):(e.callbackNode=null,e.callbackPriority=0),Qr=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=P.T,P.T=null,n=se.p,se.p=2,i=Te,Te|=4;try{my(e,t,a)}finally{Te=i,se.p=n,P.T=l}}Ye=1,Qr?Nn=Ky(s,e.containerInfo,Sn,kc,Hc,jy,Bc,Lc,Ny):(kc(),Hc(),Bc())}function Ny(e){if(Ye!==0){var t=ta.onRecoverableError;t(e,{componentStack:null})}}function jy(){Ye===3&&(Ye=0,ah(ql,ta),Ye=4)}function kc(){if(Ye===1){Ye=0;var e=ta,t=ql,a=xa,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=P.T,P.T=null;var n=se.p;se.p=2;var i=Te;Te|=4;try{Ni=Fr=!1,eh(t,e,a),a=$c;var s=$d(e.containerInfo),f=a.focusedElem,g=a.selectionRange;if(s!==f&&f&&f.ownerDocument&&Fd(f.ownerDocument.documentElement,f)){if(g!==null&&us(f)){var C=g.start,O=g.end;if(O===void 0&&(O=C),"selectionStart"in f)f.selectionStart=C,f.selectionEnd=Math.min(O,f.value.length);else{var _=f.ownerDocument||document,N=_&&_.defaultView||window;if(N.getSelection){var A=N.getSelection(),K=f.textContent.length,J=Math.min(g.start,K),de=g.end===void 0?J:Math.min(g.end,K);!A.extend&&J>de&&(s=de,de=J,J=s);var S=Zd(f,J),b=Zd(f,de);if(S&&b&&(A.rangeCount!==1||A.anchorNode!==S.node||A.anchorOffset!==S.offset||A.focusNode!==b.node||A.focusOffset!==b.offset)){var T=_.createRange();T.setStart(S.node,S.offset),A.removeAllRanges(),J>de?(A.addRange(T),A.extend(b.node,b.offset)):(T.setEnd(b.node,b.offset),A.addRange(T))}}}}for(_=[],A=f;A=A.parentNode;)A.nodeType===1&&_.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<_.length;f++){var M=_[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}kn=!!Fc,$c=Fc=null}finally{Te=i,se.p=n,P.T=l}}e.current=t,Ye=2}}function Hc(){if(Ye===2){Ye=0;var e=ta,t=ql,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var l=se.p;se.p=2;var n=Te;Te|=4;try{Zm(e,t.alternate,t)}finally{Te=n,se.p=l,P.T=a}}Ye=3}}function Bc(){if(Ye===4||Ye===3){Ye=0;var e=Nn;Nn=null,Lg();var t=ta,a=ql,l=xa,n=ch,i=(l&335544064)===l?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Ye=5:(Ye=0,ql=ta=null,wh(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(rl=null),Qo(l),a=a.stateNode,Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(Xn,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=P.T,i=se.p,se.p=2,P.T=null;try{for(var s=t.onRecoverableError,f=0;f<n.length;f++){var g=n[f];s(g.value,{componentStack:g.stack})}}finally{P.T=a,se.p=i}}if(n=jn,s=Sn,Sn=null,n!==null&&(jn=null,s===null&&(s=[]),e!==null))for(g=0;g<n.length;g++)a=(0,n[g])(s),a!==void 0&&e.finished.finally(a);(xa&3)!==0&&oo(),va(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===lo?Ei++:(Ei=0,lo=t):(Ei=0,lo=null),Ri(0)}}function wh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,oi(t)))}function oo(){return Nn!==null&&(Nn.skipTransition(),Nn=null),kc(),Hc(),Bc(),Lc()}function Lc(){if(Ye!==5)return!1;var e=ta,t=Oc;Oc=0;var a=Qo(xa),l=P.T,n=se.p;try{se.p=32>a?32:a,P.T=null,a=Dc,Dc=null;var i=ta,s=xa;if(Ye=0,ql=ta=null,xa=0,(Te&6)!==0)throw Error(u(331));var f=Te;if(Te|=4,rh(i.current),lh(i,i.current,s,a),Te=f,Ri(0,!1),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(Xn,i)}catch{}return!0}finally{se.p=n,P.T=l,wh(e,t)}}function Nh(e,t,a){t=Yt(a,t),t=tc(e.stateNode,t,2),e=Wa(e,t,2),e!==null&&(Kn(e,2),va(e))}function De(e,t,a){if(e.tag===3)Nh(e,e,a);else for(;t!==null;){if(t.tag===3){Nh(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(rl===null||!rl.has(l))){e=Yt(a,e),a=xm(2),l=Wa(t,a,2),l!==null&&(vm(a,l,t,e),Kn(l,2),va(l));break}}t=t.return}}function Uc(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new gy;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(Ac=!0,n.add(a),e=Sy.bind(null,e,t,a),t.then(e,e))}function Sy(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ke===e&&(ge&a)===a&&((Ge===4||Ge===3&&(ge&62914560)===ge&&300>Rt()-eo)&&(Te&2)===0?En(e,0):Pr|=a,wn===ge&&(wn=0)),va(e)}function jh(e,t){t===0&&(t=od()),e=Sl(e,t),e!==null&&(Kn(e,t),va(e))}function Cy(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),jh(e,a)}function Ey(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(u(314))}l!==null&&l.delete(t),jh(e,a)}function Ry(e,t){return Yo(e,t)}var Tn=null,An=null,qc=!1,so=!1,Vc=!1,sl=0;function va(e){e!==An&&e.next===null&&(An===null?Tn=An=e:An=An.next=e),so=!0,qc||(qc=!0,Ay())}function Ri(e,t){if(!Vc&&so){Vc=!0;do for(var a=!1,l=Tn;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var s=l.suspendedLanes,f=l.pingedLanes;i=(1<<31-At(42|e)+1)-1,i&=n&~(s&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Rh(l,i))}else i=ge,i=Pi(l,l===ke?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Qn(l,i)||(a=!0,Rh(l,i));l=l.next}while(a);Vc=!1}}function Ty(){Sh()}function Sh(){so=qc=!1;var e=0;sl!==0&&qy()&&(e=sl);for(var t=Rt(),a=null,l=Tn;l!==null;){var n=l.next,i=Ch(l,t);i===0?(l.next=null,a===null?Tn=n:a.next=n,n===null&&(An=a)):(a=l,(e!==0||(i&3)!==0)&&(so=!0)),l=n}Ye!==0&&Ye!==5||Ri(e),sl!==0&&(sl=0)}function Ch(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-At(i),f=1<<s,g=n[s];g===-1?((f&a)===0||(f&l)!==0)&&(n[s]=Qg(f,t)):g<=t&&(e.expiredLanes|=f),i&=~f}if(t=ke,a=ge,a=Pi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Io(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Qn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Io(l),Qo(a)){case 2:case 8:a=nd;break;case 32:a=Fi;break;case 268435456:a=id;break;default:a=Fi}return l=Eh.bind(null,e),a=Yo(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Io(l),e.callbackPriority=2,e.callbackNode=null,2}function Eh(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(oo()&&e.callbackNode!==a)return null;var l=ge;return l=Pi(e,e===ke?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(dh(e,l,t),Ch(e,Rt()),e.callbackNode!=null&&e.callbackNode===a?Eh.bind(null,e):null)}function Rh(e,t){if(oo())return null;dh(e,t,!0)}function Ay(){Yy(function(){(Te&6)!==0?Yo(ld,Ty):Sh()})}function Yc(){if(sl===0){var e=zl;e===0&&(e=$i,$i<<=1,($i&261888)===0&&($i=256)),sl=e}return sl}function Th(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:nr(e)}function zy(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=Th((n[vt]||null).action),s=l.submitter;s&&(t=(t=s[vt]||null)?Th(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var f=new sr("action","action",null,l,n);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(sl!==0){var g=new FormData(n,s);$s(a,{pending:!0,data:g,method:n.method,action:i},null,g)}}else typeof i=="function"&&(f.preventDefault(),g=new FormData(n,s),$s(a,{pending:!0,data:g,method:n.method,action:i},i,g))},currentTarget:n}]})}}for(var Ic=0;Ic<hs.length;Ic++){var Gc=hs[Ic],Oy=Gc.toLowerCase(),Dy=Gc[0].toUpperCase()+Gc.slice(1);Jt(Oy,"on"+Dy)}Jt(Pd,"onAnimationEnd"),Jt(ef,"onAnimationIteration"),Jt(tf,"onAnimationStart"),Jt("dblclick","onDoubleClick"),Jt("focusin","onFocus"),Jt("focusout","onBlur"),Jt(V0,"onTransitionRun"),Jt(Y0,"onTransitionStart"),Jt(I0,"onTransitionCancel"),Jt(af,"onTransitionEnd"),$l("onMouseEnter",["mouseout","mouseover"]),$l("onMouseLeave",["mouseout","mouseover"]),$l("onPointerEnter",["pointerout","pointerover"]),$l("onPointerLeave",["pointerout","pointerover"]),wl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wl("onBeforeInput",["compositionend","keypress","textInput","paste"]),wl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ti="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),My=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ti));function Ah(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var s=l.length-1;0<=s;s--){var f=l[s],g=f.instance,C=f.currentTarget;if(f=f.listener,g!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=C;try{i(n)}catch(O){dr(O)}n.currentTarget=null,i=g}else for(s=0;s<l.length;s++){if(f=l[s],g=f.instance,C=f.currentTarget,f=f.listener,g!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=C;try{i(n)}catch(O){dr(O)}n.currentTarget=null,i=g}}}}function pe(e,t){var a=t[md];a===void 0&&(a=t[md]=new Set);var l=e+"__bubble";a.has(l)||(zh(t,e,2,!1),a.add(l))}function Xc(e,t,a){var l=0;t&&(l|=4),zh(a,e,l,t)}var co="_reactListening"+Math.random().toString(36).slice(2);function Qc(e){if(!e[co]){e[co]=!0,gd.forEach(function(a){a!=="selectionchange"&&(My.has(a)||Xc(a,!1,e),Xc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[co]||(t[co]=!0,Xc("selectionchange",!1,t))}}function zh(e,t,a,l){switch(vp(t)){case 2:var n=Cx;break;case 8:n=Ex;break;default:n=fu}a=n.bind(null,t,a,e),n=void 0,!es||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Kc(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var f=l.stateNode.containerInfo;if(f===n)break;if(s===4)for(s=l.return;s!==null;){var g=s.tag;if((g===3||g===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;f!==null;){if(s=bl(f),s===null)return;if(g=s.tag,g===5||g===6||g===26||g===27){l=i=s;continue e}f=f.parentNode}}l=l.return}Ad(function(){var C=i,O=Wo(a),_=[];e:{var N=lf.get(e);if(N!==void 0){var A=sr,K=e;switch(e){case"keypress":if(rr(a)===0)break e;case"keydown":case"keyup":A=y0;break;case"focusin":K="focus",A=ns;break;case"focusout":K="blur",A=ns;break;case"beforeblur":case"afterblur":A=ns;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=Dd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=i0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=N0;break;case Pd:case ef:case tf:A=s0;break;case af:A=S0;break;case"scroll":case"scrollend":A=l0;break;case"wheel":A=E0;break;case"copy":case"cut":case"paste":A=u0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=_d;break;case"submit":A=b0;break;case"toggle":case"beforetoggle":A=T0}var J=(t&4)!==0,de=!J&&(e==="scroll"||e==="scrollend"),S=J?N!==null?N+"Capture":null:N;J=[];for(var b=C,T;b!==null;){var M=b;if(T=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||T===null||S===null||(M=$n(b,S),M!=null&&J.push(Ai(b,M,T))),de)break;b=b.return}0<J.length&&(N=new A(N,K,null,a,O),_.push({event:N,listeners:J}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",A&&a!==Jo&&(K=a.relatedTarget||a.fromElement)&&(bl(K)||K[Kl]))break e;(N||A)&&(K=O.window===O?O:(A=O.ownerDocument)?A.defaultView||A.parentWindow:window,N?(A=a.relatedTarget||a.toElement,N=C,A=A?bl(A):null,A!==null&&(de=m(A),J=A.tag,A!==de||J!==5&&J!==27&&J!==6)&&(A=null)):(N=null,A=C),N!==A&&(J=Dd,M="onMouseLeave",S="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(J=_d,M="onPointerLeave",S="onPointerEnter",b="pointer"),de=N==null?K:Fn(N),T=A==null?K:Fn(A),K=new J(M,b+"leave",N,a,O),K.target=de,K.relatedTarget=T,M=null,bl(O)===C&&(J=new J(S,b+"enter",A,a,O),J.target=T,J.relatedTarget=de,M=J),de=M,J=N&&A?xe(N,A,_y):null,N!==null&&Oh(_,K,N,J,!1),A!==null&&de!==null&&Oh(_,de,A,J,!0)))}e:{if(N=C?Fn(C):window,A=N.nodeName&&N.nodeName.toLowerCase(),A==="select"||A==="input"&&N.type==="file")var F=Yd;else if(qd(N))if(Id)F=L0;else{F=H0;var ye=k0}else A=N.nodeName,!A||A.toLowerCase()!=="input"||N.type!=="checkbox"&&N.type!=="radio"?C&&$o(C.elementType)&&(F=Yd):F=B0;if(F&&(F=F(e,C))){Vd(_,F,a,O);break e}ye&&ye(e,N,C)}switch(ye=C?Fn(C):window,e){case"focusin":(qd(ye)||ye.contentEditable==="true")&&(an=ye,ds=C,ni=null);break;case"focusout":ni=ds=an=null;break;case"mousedown":fs=!0;break;case"contextmenu":case"mouseup":case"dragend":fs=!1,Jd(_,a,O);break;case"selectionchange":if(q0)break;case"keydown":case"keyup":Jd(_,a,O)}var te;if(rs)e:{switch(e){case"compositionstart":var oe="onCompositionStart";break e;case"compositionend":oe="onCompositionEnd";break e;case"compositionupdate":oe="onCompositionUpdate";break e}oe=void 0}else tn?Ld(e,a)&&(oe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(kd&&a.locale!=="ko"&&(tn||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&tn&&(te=zd()):(Ia=O,ts="value"in Ia?Ia.value:Ia.textContent,tn=!0)),ye=uo(C,oe),0<ye.length&&(oe=new Md(oe,e,null,a,O),_.push({event:oe,listeners:ye}),te?oe.data=te:(te=Ud(a),te!==null&&(oe.data=te)))),(te=z0?O0(e,a):D0(e,a))&&(oe=uo(C,"onBeforeInput"),0<oe.length&&(ye=new Md("onBeforeInput","beforeinput",null,a,O),_.push({event:ye,listeners:oe}),ye.data=te)),zy(_,e,C,a,O)}Ah(_,t)})}function Ai(e,t,a){return{instance:e,listener:t,currentTarget:a}}function uo(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=$n(e,a),n!=null&&l.unshift(Ai(e,n,i)),n=$n(e,t),n!=null&&l.push(Ai(e,n,i))),e.tag===3)return l;e=e.return}return[]}function _y(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Oh(e,t,a,l,n){for(var i=t._reactName,s=[];a!==null&&a!==l;){var f=a,g=f.alternate,C=f.stateNode;if(f=f.tag,g!==null&&g===l)break;f!==5&&f!==26&&f!==27||C===null||(g=C,n?(C=$n(a,i),C!=null&&s.unshift(Ai(a,C,g))):n||(C=$n(a,i),C!=null&&s.push(Ai(a,C,g)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var ky=/\r\n?/g,Hy=/\u0000|\uFFFD/g;function Dh(e){return(typeof e=="string"?e:""+e).replace(ky,`
`).replace(Hy,"")}function Mh(e,t){return t=Dh(t),Dh(e)===t}function Me(e,t,a,l,n,i){switch(a){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Wl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Wl(e,""+l);else return;break;case"className":lr(e,"class",l);break;case"tabIndex":lr(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":lr(e,a,l);break;case"style":Rd(e,l,i);return;case"data":if(t!=="object"){lr(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=nr(l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&Me(e,t,"name",n.name,n,null),Me(e,t,"formEncType",n.formEncType,n,null),Me(e,t,"formMethod",n.formMethod,n,null),Me(e,t,"formTarget",n.formTarget,n,null)):(Me(e,t,"encType",n.encType,n,null),Me(e,t,"method",n.method,n,null),Me(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=nr(l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=ca);return;case"onScroll":l!=null&&pe("scroll",e);return;case"onScrollEnd":l!=null&&pe("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=nr(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":pe("beforetoggle",e),pe("toggle",e),ar(e,"popover",l);break;case"xlinkActuate":Ca(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ca(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ca(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ca(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ca(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ca(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ar(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=t0.get(a)||a,ar(e,a,l);else return}Se=!0}function Zc(e,t,a,l,n,i){switch(a){case"style":Rd(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof l=="string")Wl(e,l);else if(typeof l=="number"||typeof l=="bigint")Wl(e,""+l);else return;break;case"onScroll":l!=null&&pe("scroll",e);return;case"onScrollEnd":l!=null&&pe("scrollend",e);return;case"onClick":l!=null&&(e.onclick=ca);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!yd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),i=a.slice(2,n?a.length-7:void 0),t=e[vt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,n),typeof l=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,l,n);break e}Se=!0,a in e?e[a]=l:l===!0?e.setAttribute(a,""):ar(e,a,l)}return}Se=!0}function ut(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",e),pe("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Me(e,t,i,s,a,null)}}n&&Me(e,t,"srcSet",a.srcSet,a,null),l&&Me(e,t,"src",a.src,a,null);return;case"input":pe("invalid",e);var f=i=s=n=null,g=null,C=null;for(l in a)if(a.hasOwnProperty(l)){var O=a[l];if(O!=null)switch(l){case"name":n=O;break;case"type":s=O;break;case"checked":g=O;break;case"defaultChecked":C=O;break;case"value":i=O;break;case"defaultValue":f=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(u(137,t));break;default:Me(e,t,l,O,a,null)}}jd(e,i,f,g,C,s,n,!1);return;case"select":pe("invalid",e),l=s=i=null;for(n in a)if(a.hasOwnProperty(n)&&(f=a[n],f!=null))switch(n){case"value":i=f;break;case"defaultValue":s=f;break;case"multiple":l=f;default:Me(e,t,n,f,a,null)}t=i,a=s,e.multiple=!!l,t!=null?Jl(e,!!l,t,!1):a!=null&&Jl(e,!!l,a,!0);return;case"textarea":pe("invalid",e),i=n=l=null;for(s in a)if(a.hasOwnProperty(s)&&(f=a[s],f!=null))switch(s){case"value":l=f;break;case"defaultValue":n=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:Me(e,t,s,f,a,null)}Cd(e,l,n,i);return;case"option":for(g in a)if(a.hasOwnProperty(g)&&(l=a[g],l!=null))switch(g){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Me(e,t,g,l,a,null)}return;case"dialog":pe("beforetoggle",e),pe("toggle",e),pe("cancel",e),pe("close",e);break;case"iframe":case"object":pe("load",e);break;case"video":case"audio":for(l=0;l<Ti.length;l++)pe(Ti[l],e);break;case"image":pe("error",e),pe("load",e);break;case"details":pe("toggle",e);break;case"embed":case"source":case"link":pe("error",e),pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(C in a)if(a.hasOwnProperty(C)&&(l=a[C],l!=null))switch(C){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Me(e,t,C,l,a,null)}return;default:if($o(t)){for(O in a)a.hasOwnProperty(O)&&(l=a[O],l!==void 0&&Zc(e,t,O,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&Me(e,t,f,l,a,null))}var By={};function Ly(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,s=null,f=null,g=null,C=null,O=null;for(A in a){var _=a[A];if(a.hasOwnProperty(A)&&_!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":g=_;default:l.hasOwnProperty(A)||Me(e,t,A,null,l,_)}}for(var N in l){var A=l[N];if(_=a[N],l.hasOwnProperty(N)&&(A!=null||_!=null))switch(N){case"type":A!==_&&(Se=!0),i=A;break;case"name":A!==_&&(Se=!0),n=A;break;case"checked":A!==_&&(Se=!0),C=A;break;case"defaultChecked":A!==_&&(Se=!0),O=A;break;case"value":A!==_&&(Se=!0),s=A;break;case"defaultValue":A!==_&&(Se=!0),f=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(u(137,t));break;default:A!==_&&Me(e,t,N,A,l,_)}}Zo(e,s,f,g,C,O,i,n);return;case"select":A=s=f=N=null;for(i in a)if(g=a[i],a.hasOwnProperty(i)&&g!=null)switch(i){case"value":break;case"multiple":A=g;default:l.hasOwnProperty(i)||Me(e,t,i,null,l,g)}for(n in l)if(i=l[n],g=a[n],l.hasOwnProperty(n)&&(i!=null||g!=null))switch(n){case"value":i!==g&&(Se=!0),N=i;break;case"defaultValue":i!==g&&(Se=!0),f=i;break;case"multiple":i!==g&&(Se=!0),s=i;default:i!==g&&Me(e,t,n,i,l,g)}t=f,a=s,l=A,N!=null?Jl(e,!!a,N,!1):!!l!=!!a&&(t!=null?Jl(e,!!a,t,!0):Jl(e,!!a,a?[]:"",!1));return;case"textarea":A=N=null;for(f in a)if(n=a[f],a.hasOwnProperty(f)&&n!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Me(e,t,f,null,l,n)}for(s in l)if(n=l[s],i=a[s],l.hasOwnProperty(s)&&(n!=null||i!=null))switch(s){case"value":n!==i&&(Se=!0),N=n;break;case"defaultValue":n!==i&&(Se=!0),A=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==i&&Me(e,t,s,n,l,i)}Sd(e,N,A);return;case"option":for(var K in a)if(N=a[K],a.hasOwnProperty(K)&&N!=null&&!l.hasOwnProperty(K))switch(K){case"selected":e.selected=!1;break;default:Me(e,t,K,null,l,N)}for(g in l)if(N=l[g],A=a[g],l.hasOwnProperty(g)&&N!==A&&(N!=null||A!=null))switch(g){case"selected":N!==A&&(Se=!0),e.selected=N&&typeof N!="function"&&typeof N!="symbol";break;default:Me(e,t,g,N,l,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in a)N=a[J],a.hasOwnProperty(J)&&N!=null&&!l.hasOwnProperty(J)&&Me(e,t,J,null,l,N);for(C in l)if(N=l[C],A=a[C],l.hasOwnProperty(C)&&N!==A&&(N!=null||A!=null))switch(C){case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(u(137,t));break;default:Me(e,t,C,N,l,A)}return;default:if($o(t)){for(var de in a)N=a[de],a.hasOwnProperty(de)&&N!==void 0&&!l.hasOwnProperty(de)&&Zc(e,t,de,void 0,l,N);for(O in l)N=l[O],A=a[O],!l.hasOwnProperty(O)||N===A||N===void 0&&A===void 0||Zc(e,t,O,N,l,A);return}}for(var S in a)N=a[S],a.hasOwnProperty(S)&&N!=null&&!l.hasOwnProperty(S)&&Me(e,t,S,null,l,N);for(_ in l)N=l[_],A=a[_],!l.hasOwnProperty(_)||N===A||N==null&&A==null||Me(e,t,_,N,l,A)}function _h(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Uy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,s=n.initiatorType,f=n.duration;if(i&&f&&_h(s)){for(s=0,f=n.responseEnd,l+=1;l<a.length;l++){var g=a[l],C=g.startTime;if(C>f)break;var O=g.transferSize,_=g.initiatorType;O&&_h(_)&&(g=g.responseEnd,s+=O*(g<f?1:(f-C)/(g-C)))}if(--l,t+=8*(i+s)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Fc=null,$c=null;function zi(e){return e.nodeType===9?e:e.ownerDocument}function kh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bh(e,t,a,l){return a=zi(a).createElement(e),a[it]=l,a[vt]=t,ut(a,e,t),et(a),a}function Jc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wc=null;function qy(){var e=window.event;return e&&e.type==="popstate"?e===Wc?!1:(Wc=e,!0):(Wc=null,!1)}var Pc=typeof setTimeout=="function"?setTimeout:void 0,Vy=typeof clearTimeout=="function"?clearTimeout:void 0,Lh=typeof Promise=="function"?Promise:void 0,Uh=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pc,Yy=typeof queueMicrotask=="function"?queueMicrotask:typeof Lh<"u"?function(e){return Lh.resolve(null).then(e).catch(Iy)}:Pc;function Iy(e){setTimeout(function(){throw e})}function cl(e){return e==="head"}function qh(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),Hn(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")ou(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ou(a);for(var i=a.firstChild;i;){var s=i.nextSibling,f=i.nodeName;i[Zn]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&ou(e.ownerDocument.body);a=n}while(a);Hn(t)}function Vh(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Yh(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var n=l=0;n<t.length;n++){var i=t[n];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Ih(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Gy(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function eu(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Gy(t,a,e)}function Xy(e){return e.documentElement.clientHeight}function Qy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ky(e,t,a,l,n,i,s,f,g){var C=t.nodeType===9?t:t.ownerDocument;try{var O=C.startViewTransition({update:function(){var N=C.defaultView,A=N.navigation&&N.navigation.transition,K=C.fonts.status;l();var J=[];if(K==="loaded"&&(Xy(C),C.fonts.status==="loading"&&J.push(C.fonts.ready)),K=J.length,e!==null)for(var de=e.suspenseyImages,S=0,b=0;b<de.length;b++){var T=de[b];if(!T.complete){var M=T.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<N.innerHeight&&M.left<N.innerWidth){if(S+=up(T),S>ho){J.length=K;break}T=new Promise(Qy.bind(T)),J.push(T)}}}if(0<J.length)return N=Promise.race([Promise.all(J),new Promise(function(F){return setTimeout(F,500)})]).then(n,n),(A?Promise.allSettled([A.finished,N]):N).then(i,i);if(n(),A)return A.finished.then(i,i);i()},types:a});C.__reactViewTransition=O;var _=[];return O.ready.then(function(){for(var N=C.documentElement.getAnimations({subtree:!0}),A=0;A<N.length;A++){var K=N[A],J=K.effect,de=J.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){_.push(K),K=J.getKeyframes();for(var S=de=void 0,b=!0,T=0;T<K.length;T++){var M=K[T],F=M.width;if(de===void 0)de=F;else if(de!==F){b=!1;break}if(F=M.height,S===void 0)S=F;else if(S!==F){b=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}b&&de!==void 0&&S!==void 0&&(J.setKeyframes(K),b=getComputedStyle(J.target,J.pseudoElement),b.width!==de||b.height!==S)&&(b=K[0],b.width=de,b.height=S,b=K[K.length-1],b.width=de,b.height=S,J.setKeyframes(K))}}s()},function(N){C.__reactViewTransition===O&&(C.__reactViewTransition=null);try{if(typeof N=="object"&&N!==null)switch(N.name){case"InvalidStateError":(N.message==="View transition was skipped because document visibility state is hidden."||N.message==="Skipping view transition because document visibility state has become hidden."||N.message==="Skipping view transition because viewport size changed."||N.message==="Transition was aborted because of invalid state")&&(N=null)}N!==null&&g(N)}finally{l(),n(),s()}}),O.finished.finally(function(){for(var N=0;N<_.length;N++)_[N].cancel();C.__reactViewTransition===O&&(C.__reactViewTransition=null),f()}),O}catch{return l(),n(),s(),null}}function Vl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Vl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:U({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Vl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var i=a[n].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(a[n])}return l},Vl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Gh(e){return{name:e,group:new Vl("group",e),imagePair:new Vl("image-pair",e),old:new Vl("old",e),new:new Vl("new",e)}}function Bt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Bt.prototype.addEventListener=function(e,t,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Qh(i,e,t,a)===-1){var s=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(g){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,g):t.handleEvent(g)}),l!==null&&(n=s.removeEventListener.bind(s,e,t,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=zn(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:n}),p(this._fragmentFiber.child,!1,Zy,e,f,l)}this._eventListeners=i}};function Zy(e,t,a,l){return H(e).addEventListener(t,a,l),!1}Bt.prototype.removeEventListener=function(e,t,a){var l=this._eventListeners;if(l!==null&&(t=Qh(l,e,t,a),t!==-1)){var n=l[t];a=n.attachedListener;var i=n.cleanup;n=zn(n.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Fy,e,a,n),l.splice(t,1),i!==null&&i()}};function Fy(e,t,a,l){return H(e).removeEventListener(t,a,l),!1}function zn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Xh(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Qh(e,t,a,l){if(e.length===0)return-1;l=Xh(l);for(var n=0;n<e.length;n++){var i=e[n];if(i.type===t&&i.listener===a&&Xh(i.optionsOrUseCapture)===l)return n}return-1}Bt.prototype.dispatchEvent=function(e){var t=R(this._fragmentFiber);if(t===null)return!0;t=H(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var i=a[n];l.addEventListener(i.type,i.attachedListener,zn(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),a)for(n=0;n<a.length;n++)i=a[n],l.removeEventListener(i.type,i.attachedListener,zn(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Bt.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Kh,e,void 0,void 0)};function Kh(e,t){return e.tag===6?!1:(e=H(e),ox(e,t))}Bt.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,tu,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Kh(t[a],e);a--);};function tu(e,t){return t.push(e),!1}Bt.prototype.blur=function(){var e=R(this._fragmentFiber);e!==null&&(e=H(e),e=zi(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,$y,e,void 0,void 0))};function $y(e,t){return e.tag===6?!1:(e=H(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Bt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,Jy,e,void 0,void 0)};function Jy(e,t){return e.tag===6||(e=H(e),t.observe(e)),!1}Bt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Wy,e,void 0,void 0);for(var a=t=0;a<aa.length;a++){var l=aa[a];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):aa[t++]=l}aa.length=t}};function Wy(e,t){return e.tag===6||(e=H(e),t.unobserve(e)),!1}var aa=[],au=!1;function Py(e,t,a){aa.push({fragmentInstance:e,observer:t,instance:a}),au||(au=!0,sx(function(){au=!1;var l=aa;aa=[];for(var n=0;n<l.length;n++){var i=l[n];i.observer.unobserve(i.instance)}}))}Bt.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,ex,e,void 0,void 0),e};function ex(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=H(e),t.push.apply(t,e.getClientRects());return!1}Bt.prototype.getRootNode=function(e){var t=R(this._fragmentFiber);return t===null?this:H(t).getRootNode(e)},Bt.prototype.compareDocumentPosition=function(e){var t=R(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,tu,a,void 0,void 0);var l=H(t);if(a.length===0){if(a=l,V(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=l=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=D(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=H(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=H(a[0]),n=H(a[a.length-1]);var i=V(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),f=n.compareDocumentPosition(e),g=s&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&n===e||g||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||tx(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function tx(e,t,a,l,n){var i=bl(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;e:{for(i=t,t=R(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=xe(a,i,ae),t===null?t=!1:(p(t,!0,B,i,a),i=I,I=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=xe(l,i,ae),t===null?t=!1:(p(t,!0,G,i,l),i=I,$=I=null,t=i!==null)),t):!1}function Zh(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Bt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];p(this._fragmentFiber.child,!1,tu,t,void 0,void 0);var a=e!==!1;if(t.length===0){var l=D(this._fragmentFiber);if(l=a?l[1]||l[0]||R(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=H(l),Zh(e,a);return}if(l=H(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=a?t.length-1:0;l!==(a?-1:t.length);){var n=t[l];n.tag===6?(n=H(n),Zh(n,a)):H(n).scrollIntoView(e),l+=a?-1:1}};function ax(e,t){return e=H(e),Fh(e,t),!1}function Fh(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $h(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.addEventListener(n.type,n.attachedListener,zn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var s=0,f=0;f<aa.length;f++){var g=aa[f];(g.fragmentInstance!==t||g.observer!==i||g.instance!==e)&&(aa[s++]=g)}aa.length=s,i.observe(e)}),Fh(e,t))}function lx(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.removeEventListener(n.type,n.attachedListener,zn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?Py(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function lu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":lu(a),tr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function nx(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Zn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function ix(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Kt(e.nextSibling),e===null))return null;return e}function Jh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Kt(e.nextSibling),e===null))return null;return e}function nu(e){return e.data==="$?"||e.data==="$~"}function iu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function rx(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var ru=null;function Wh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Kt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Ph(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function ox(e,t){function a(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return l}function sx(e){Uh(function(){Uh(function(t){return e(t)})})}function ep(e,t,a){switch(t=zi(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function tp(e,t,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&Me(e,t,l,null,By,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ca&&(e.onclick=null),tr(e)}function ou(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);tr(e)}var Zt=new Map,ap=new Set;function Oi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var La=se.d;se.d={f:cx,r:ux,D:dx,C:fx,L:mx,m:hx,X:gx,S:px,M:yx};function cx(){var e=La.f(),t=no();return e||t}function ux(e){var t=Zl(e);t!==null&&t.tag===5&&t.type==="form"?nm(t):La.r(e)}var On=typeof document>"u"?null:document;function lp(e,t,a){var l=On;if(l&&typeof t=="string"&&t){var n=qt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),ap.has(n)||(ap.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),ut(t,"link",e),et(t),l.head.appendChild(t)))}}function dx(e){La.D(e),lp("dns-prefetch",e,null)}function fx(e,t){La.C(e,t),lp("preconnect",e,t)}function mx(e,t,a){La.L(e,t,a);var l=On;if(l&&e&&t){var n='link[rel="preload"][as="'+qt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+qt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+qt(a.imageSizes)+'"]')):n+='[href="'+qt(e)+'"]';var i=n;switch(t){case"style":i=Dn(e);break;case"script":i=Mn(e)}if(!(Zt.has(i)||(e=U({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Zt.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Di(i))||t==="script"&&l.querySelector(Mi(i))))){var s=l.createElement("link");ut(s,"link",e),t==="style"&&(s[er]=!0,s.onload=s.onerror=function(){pd(s)}),et(s),l.head.appendChild(s)}}}function hx(e,t){La.m(e,t);var a=On;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+qt(l)+'"][href="'+qt(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Mn(e)}if(!Zt.has(i)&&(e=U({rel:"modulepreload",href:e},t),Zt.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Mi(i)))return}l=a.createElement("link"),ut(l,"link",e),et(l),a.head.appendChild(l)}}}function px(e,t,a){La.S(e,t,a);var l=On;if(l&&e){var n=Fl(l).hoistableStyles,i=Dn(e);t=t||"default";var s=n.get(i);if(!s){var f={loading:0,preload:null};if(s=l.querySelector(Di(i)))f.loading=5;else{e=U({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Zt.get(i))&&su(e,a);var g=s=l.createElement("link");et(g),ut(g,"link",e),g._p=new Promise(function(C,O){g.onload=C,g.onerror=O}),g.addEventListener("load",function(){f.loading|=1}),g.addEventListener("error",function(){f.loading|=2}),f.loading|=4,fo(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:f},n.set(i,s)}}}function gx(e,t){La.X(e,t);var a=On;if(a&&e){var l=Fl(a).hoistableScripts,n=Mn(e),i=l.get(n);i||(i=a.querySelector(Mi(n)),i||(e=U({src:e,async:!0},t),(t=Zt.get(n))&&cu(e,t),i=a.createElement("script"),et(i),ut(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function yx(e,t){La.M(e,t);var a=On;if(a&&e){var l=Fl(a).hoistableScripts,n=Mn(e),i=l.get(n);i||(i=a.querySelector(Mi(n)),i||(e=U({src:e,async:!0,type:"module"},t),(t=Zt.get(n))&&cu(e,t),i=a.createElement("script"),et(i),ut(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function np(e,t,a,l){var n=(n=qa.current)?Oi(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Dn(a.href),t=Fl(n).hoistableStyles,l=t.get(a),l||(l={type:"style",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Dn(a.href);var i=Fl(n).hoistableStyles,s=i.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=n.querySelector(Di(e)))?i._p||(s.instance=i,s.state.loading=5):(i=Zt.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Zt.set(e,i)),xx(n,e,i,s.state))),t&&l===null)throw Error(u(528,""));return s}if(t&&l!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Mn(a),t=Fl(n).hoistableScripts,l=t.get(a),l||(l={type:"script",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Dn(e){return'href="'+qt(e)+'"'}function Di(e){return'link[rel="stylesheet"]['+e+"]"}function ip(e){return U({},e,{"data-precedence":e.precedence,precedence:null})}function xx(e,t,a,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[er]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[er]=!0,t.onload=t.onerror=pd.bind(null,t),ut(t,"link",a),et(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Mn(e){return'[src="'+qt(e)+'"]'}function Mi(e){return"script[async]"+e}function rp(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+qt(a.href)+'"]');if(l)return t.instance=l,et(l),l;var n=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),et(l),ut(l,"style",n),fo(l,a.precedence,e),t.instance=l;case"stylesheet":n=Dn(a.href);var i=e.querySelector(Di(n));if(i)return t.state.loading|=4,t.instance=i,et(i),i;l=ip(a),(n=Zt.get(n))&&su(l,n),i=(e.ownerDocument||e).createElement("link"),et(i);var s=i;return s._p=new Promise(function(f,g){s.onload=f,s.onerror=g}),ut(i,"link",l),t.state.loading|=4,fo(i,a.precedence,e),t.instance=i;case"script":return i=Mn(a.src),(n=e.querySelector(Mi(i)))?(t.instance=n,et(n),n):(l=a,(n=Zt.get(i))&&(l=U({},a),cu(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),et(n),ut(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,fo(l,a.precedence,e));return t.instance}function fo(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,s=0;s<l.length;s++){var f=l[s];if(f.dataset.precedence===t)i=f;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function su(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function cu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var mo=null;function op(e,t,a){if(mo===null){var l=new Map,n=mo=new Map;n.set(a,l)}else n=mo,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[Zn]||i[it]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var f=l.get(s);f?f.push(i):l.set(s,[i])}}return l}function uu(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function vx(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function sp(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function cp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function up(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function dp(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=up(t),e.suspenseyImages.push(t)),e=Nx.bind(e),t.decode().then(e,e))}function bx(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=Dn(l.href),i=t.querySelector(Di(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=_i.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,et(i);return}i=t.ownerDocument||t,l=ip(l),(n=Zt.get(n))&&su(l,n),i=i.createElement("link"),et(i);var s=i;s._p=new Promise(function(f,g){s.onload=f,s.onerror=g}),ut(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=_i.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var ho=0;function wx(e,t){return e.stylesheets&&e.count===0&&go(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&go(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&ho===0&&(ho=62500*Uy());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&go(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>ho?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function fp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)go(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function _i(){this.count--,fp(this)}function Nx(){this.imgCount--,fp(this)}var po=null;function go(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,po=new Map,t.forEach(jx,e),po=null,_i.call(e))}function jx(e,t){if(!(t.state.loading&4)){var a=po.get(e);if(a)var l=a.get(null);else{a=new Map,po.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var s=n[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),l=s)}l&&a.set(null,l)}n=t.instance,s=n.getAttribute("data-precedence"),i=a.get(s)||l,i===l&&a.set(null,n),a.set(s,n),this.count++,l=_i.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var _n={$$typeof:ze,Provider:null,Consumer:null,_currentValue:ja,_currentValue2:ja,_threadCount:0};function Sx(e,t,a,l,n,i,s,f,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Go(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Go(0),this.hiddenUpdates=Go(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.transitionTypes=null,this.incompleteTransitions=new Map}function mp(e,t,a,l,n,i,s,f,g,C,O,_){return e=new Sx(e,t,a,s,g,C,O,_,f),t=1,i===!0&&(t|=24),i=bt(3,null,null,t),e.current=i,i.stateNode=e,t=Cs(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},As(i),e}function hp(e){return e?(e=rn,e):rn}function pp(e,t,a,l,n,i){n=hp(n),l.context===null?l.context=n:l.pendingContext=n,l=Ja(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Wa(e,l,t),a!==null&&(St(a,e,t),di(a,e,t))}function gp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function du(e,t){gp(e,t),(e=e.alternate)&&gp(e,t)}function yp(e){if(e.tag===13||e.tag===31){var t=Sl(e,67108864);t!==null&&St(t,e,67108864),du(e,67108864)}}function xp(e){if(e.tag===13||e.tag===31){var t=Ht();t=Xo(t);var a=Sl(e,t);a!==null&&St(a,e,t),du(e,t)}}var kn=!0;function Cx(e,t,a,l){var n=P.T;P.T=null;var i=se.p;try{se.p=2,fu(e,t,a,l)}finally{se.p=i,P.T=n}}function Ex(e,t,a,l){var n=P.T;P.T=null;var i=se.p;try{se.p=8,fu(e,t,a,l)}finally{se.p=i,P.T=n}}function fu(e,t,a,l){if(kn){var n=mu(l);if(n===null)Kc(e,t,l,yo,a),bp(e,l);else if(Tx(n,e,t,a,l))l.stopPropagation();else if(bp(e,l),t&4&&-1<Rx.indexOf(e)){for(;n!==null;){var i=Zl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=vl(i.pendingLanes);if(s!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;s;){var g=1<<31-At(s);f.entanglements[1]|=g,s&=~g}va(i),(Te&6)===0&&(to=Rt()+500,Ri(0))}}break;case 31:case 13:f=Sl(i,2),f!==null&&St(f,i,2),no(),du(i,2)}if(i=mu(l),i===null&&Kc(e,t,l,yo,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Kc(e,t,l,null,a)}}function mu(e){return e=Wo(e),hu(e)}var yo=null;function hu(e){if(yo=null,e=bl(e),e!==null){var t=m(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=y(t),e!==null)return e;e=null}else if(a===31){if(e=v(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return yo=e,null}function vp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ug()){case ld:return 2;case nd:return 8;case Fi:case qg:return 32;case id:return 268435456;default:return 32}default:return 32}}var pu=!1,ul=null,dl=null,fl=null,ki=new Map,Hi=new Map,ml=[],Rx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bp(e,t){switch(e){case"focusin":case"focusout":ul=null;break;case"dragenter":case"dragleave":dl=null;break;case"mouseover":case"mouseout":fl=null;break;case"pointerover":case"pointerout":ki.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hi.delete(t.pointerId)}}function Bi(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=Zl(t),t!==null&&yp(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function Tx(e,t,a,l,n){switch(t){case"focusin":return ul=Bi(ul,e,t,a,l,n),!0;case"dragenter":return dl=Bi(dl,e,t,a,l,n),!0;case"mouseover":return fl=Bi(fl,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return ki.set(i,Bi(ki.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Hi.set(i,Bi(Hi.get(i)||null,e,t,a,l,n)),!0}return!1}function wp(e){var t=bl(e.target);if(t!==null){var a=m(t);if(a!==null){if(t=a.tag,t===13){if(t=y(a),t!==null){e.blockedOn=t,fd(e.priority,function(){xp(a)});return}}else if(t===31){if(t=v(a),t!==null){e.blockedOn=t,fd(e.priority,function(){xp(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=mu(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Jo=l,a.target.dispatchEvent(l),Jo=null}else return t=Zl(a),t!==null&&yp(t),e.blockedOn=a,!1;t.shift()}return!0}function Np(e,t,a){xo(e)&&a.delete(t)}function Ax(){pu=!1,ul!==null&&xo(ul)&&(ul=null),dl!==null&&xo(dl)&&(dl=null),fl!==null&&xo(fl)&&(fl=null),ki.forEach(Np),Hi.forEach(Np)}function vo(e,t){e.blockedOn===t&&(e.blockedOn=null,pu||(pu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ax)))}var bo=null;function jp(e){bo!==e&&(bo=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){bo===e&&(bo=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(hu(l||a)===null)continue;break}var i=Zl(a);i!==null&&(e.splice(t,3),t-=3,$s(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Hn(e){function t(g){return vo(g,e)}ul!==null&&vo(ul,e),dl!==null&&vo(dl,e),fl!==null&&vo(fl,e),ki.forEach(t),Hi.forEach(t);for(var a=0;a<ml.length;a++){var l=ml[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<ml.length&&(a=ml[0],a.blockedOn===null);)wp(a),a.blockedOn===null&&ml.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],s=n[vt]||null;if(typeof i=="function")s||jp(a);else if(s){var f=null;if(i&&i.hasAttribute("formAction")){if(n=i,s=i[vt]||null)f=s.formAction;else if(hu(n)!==null)continue}else f=s.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),jp(a)}}}function Sp(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return n=s})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function gu(e){this._internalRoot=e}wo.prototype.render=gu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,l=Ht();pp(a,l,e,t,null,null)},wo.prototype.unmount=gu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;pp(e.current,2,null,e,null,null),no(),t[Kl]=null}};function wo(e){this._internalRoot=e}wo.prototype.unstable_scheduleHydration=function(e){if(e){var t=dd();e={blockedOn:null,target:e,priority:t};for(var a=0;a<ml.length&&t!==0&&t<ml[a].priority;a++);ml.splice(a,0,e),a===0&&wp(e)}};var Cp=c.version;if(Cp!=="19.3.1")throw Error(u(527,Cp,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=z(t),e=e!==null?E(e):null,e=e===null?null:e.stateNode,e};var zx={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var No=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!No.isDisabled&&No.supportsFiber)try{Xn=No.inject(zx),Tt=No}catch{}}return Ui.createRoot=function(e,t){if(!h(e))throw Error(u(299));var a=!1,l="",n=hm,i=pm,s=gm;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=mp(e,1,!1,null,null,a,l,null,n,i,s,Sp),e[Kl]=t.current,Qc(e),new gu(t)},Ui.hydrateRoot=function(e,t,a){if(!h(e))throw Error(u(299));var l=!1,n="",i=hm,s=pm,f=gm,g=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(g=a.formState)),t=mp(e,1,!0,t,a??null,l,n,g,i,s,f,Sp),t.context=hp(null),a=t.current,l=Ht(),l=Xo(l),n=Ja(l),n.callback=null,Wa(a,n,l),a=l,t.current.lanes=a,Kn(t,a),va(t),e[Kl]=t.current,Qc(e),new wo(t)},Ui.version="19.3.1",Ui}var kp;function qx(){if(kp)return vu.exports;kp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),vu.exports=Ux(),vu.exports}var Vx=qx();/**
 * react-router v7.18.7
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Ao=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,tg=/^[\\/]{2}/;function Yx(o,c){return c+o.replace(/\\/g,"/")}var Hp="popstate";function Bp(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Ix(o={}){function c(u,h){var z;let m=(z=h.state)==null?void 0:z.masked,{pathname:y,search:v,hash:j}=m||u.location;return ku("",{pathname:y,search:v,hash:j},h.state&&h.state.usr||null,h.state&&h.state.key||"default",m?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function d(u,h){return typeof h=="string"?h:Gl(h)}return Xx(c,d,null,o)}function Ve(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function $t(o,c){if(!o){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Gx(){return Math.random().toString(36).substring(2,10)}function Lp(o,c){return{usr:o.state,key:o.key,idx:c,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function ku(o,c,d=null,u,h){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof c=="string"?qn(c):c,state:d,key:c&&c.key||u||Gx(),mask:h}}function Gl({pathname:o="/",search:c="",hash:d=""}){return c&&c!=="?"&&(o+=c.charAt(0)==="?"?c:"?"+c),d&&d!=="#"&&(o+=d.charAt(0)==="#"?d:"#"+d),o}function qn(o){let c={};if(o){let d=o.indexOf("#");d>=0&&(c.hash=o.substring(d),o=o.substring(0,d));let u=o.indexOf("?");u>=0&&(c.search=o.substring(u),o=o.substring(0,u)),o&&(c.pathname=o)}return c}function Xx(o,c,d,u={}){let{window:h=document.defaultView,v5Compat:m=!1}=u,y=h.history,v="POP",j=null,z=E();z==null&&(z=0,y.replaceState({...y.state,idx:z},""));function E(){return(y.state||{idx:null}).idx}function p(){v="POP";let H=E(),I=H==null?null:H-z;z=H,j&&j({action:v,location:k.location,delta:I})}function R(H,I){v="PUSH";let $=Bp(H)?H:ku(k.location,H,I);z=E()+1;let B=Lp($,z),G=k.createHref($.mask||$);try{y.pushState(B,"",G)}catch(ae){if(ae instanceof DOMException&&ae.name==="DataCloneError")throw ae;h.location.assign(G)}m&&j&&j({action:v,location:k.location,delta:1})}function V(H,I){v="REPLACE";let $=Bp(H)?H:ku(k.location,H,I);z=E();let B=Lp($,z),G=k.createHref($.mask||$);y.replaceState(B,"",G),m&&j&&j({action:v,location:k.location,delta:0})}function D(H){return Qx(h,H)}let k={get action(){return v},get location(){return o(h,y)},listen(H){if(j)throw new Error("A history only accepts one active listener");return h.addEventListener(Hp,p),j=H,()=>{h.removeEventListener(Hp,p),j=null}},createHref(H){return c(h,H)},createURL:D,encodeLocation(H){let I=D(H);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:R,replace:V,go(H){return y.go(H)}};return k}function Qx(o,c,d=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),Ve(u,"No window.location.(origin|href) available to create URL");let h=typeof c=="string"?c:Gl(c);return h=h.replace(/ $/,"%20"),!d&&tg.test(h)&&(h=u+h),new URL(h,u)}var Hu=new URL("http://localhost");function Iu(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),Hu)}catch{return Hu}}function ju(o,c){return o.origin===c.origin&&(o.origin!=="null"||o.protocol===c.protocol&&o.host===c.host)}function ag(o,c){if(o.startsWith("//"))return!0;let d=c.protocol.toLowerCase();return o.toLowerCase().startsWith(d)?c.host===""||o.slice(d.length).startsWith("//"):!1}function lg(o){let c=o.replace(/[\t\n\r]/g,""),d=0;for(;c.charCodeAt(d)<=32;)d++;if(c=c.slice(d),!Ao.test(c))return;let u;try{u=new URL(o,Hu)}catch{return}if(!ag(o,u))throw new Error("External navigation is not allowed")}function Gu(o,c,d,u){let h=null;try{h=o==null?null:new URL(o,d)}catch{}let m=new URL(c,d),y=h!=null&&!ju(h,d),v=!ju(m,d);if(u==="reject"){if(y||v)throw new Error("External navigation is not allowed")}else if(v&&(h==null||!ag(o,h)||!ju(h,m)))throw new Error("External navigation is not allowed")}function ng(o,c,d="/"){return Kx(o,c,d,!1)}function Kx(o,c,d,u,h){let m=typeof c=="string"?qn(c):c,y=Ua(m.pathname||"/",d);if(y==null)return null;let v=Zx(o),j=null,z=iv(y);for(let E=0;j==null&&E<v.length;++E)j=nv(v[E],z,u);return j}function Zx(o){let c=ig(o);return Fx(c),c}function ig(o,c=[],d=[],u="",h=!1){let m=(y,v,j=h,z)=>{let E={relativePath:z===void 0?y.path||"":z,caseSensitive:y.caseSensitive===!0,childrenIndex:v,route:y};if(E.relativePath.startsWith("/")){if(!E.relativePath.startsWith(u)&&j)return;Ve(E.relativePath.startsWith(u),`Absolute route path "${E.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),E.relativePath=E.relativePath.slice(u.length)}let p=la([u,E.relativePath]),R=d.concat(E);y.children&&y.children.length>0&&(Ve(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${p}".`),ig(y.children,c,R,p,j)),!(y.path==null&&!y.index)&&c.push({path:p,score:av(p,y.index),routesMeta:R.map((V,D)=>{let[k,H]=sg(V.relativePath,V.caseSensitive,D===R.length-1);return{...V,matcher:k,compiledParams:H}})})};return o.forEach((y,v)=>{var j;if(y.path===""||!((j=y.path)!=null&&j.includes("?")))m(y,v);else for(let z of rg(y.path))m(y,v,!0,z)}),c}function rg(o){let c=o.split("/");if(c.length===0)return[];let[d,...u]=c,h=d.endsWith("?"),m=d.replace(/\?$/,"");if(u.length===0)return h?[m,""]:[m];let y=rg(u.join("/")),v=[];return v.push(...y.map(j=>j===""?m:[m,j].join("/"))),h&&v.push(...y),v.map(j=>o.startsWith("/")&&j===""?"/":j)}function Fx(o){o.sort((c,d)=>c.score!==d.score?d.score-c.score:lv(c.routesMeta.map(u=>u.childrenIndex),d.routesMeta.map(u=>u.childrenIndex)))}var $x=/^:[\w-]+$/,Jx=3,Wx=2,Px=1,ev=10,tv=-2,Up=o=>o==="*";function av(o,c){let d=o.split("/"),u=d.length;return d.some(Up)&&(u+=tv),c&&(u+=Wx),d.filter(h=>!Up(h)).reduce((h,m)=>h+($x.test(m)?Jx:m===""?Px:ev),u)}function lv(o,c){return o.length===c.length&&o.slice(0,-1).every((u,h)=>u===c[h])?o[o.length-1]-c[c.length-1]:0}function nv(o,c,d=!1){let{routesMeta:u}=o,h={},m="/",y=[];for(let v=0;v<u.length;++v){let j=u[v],z=v===u.length-1,E=m==="/"?c:c.slice(m.length)||"/",p={path:j.relativePath,caseSensitive:j.caseSensitive,end:z},R=j.matcher&&j.compiledParams?og(p,E,j.matcher,j.compiledParams):Eo(p,E),V=j.route;if(!R&&z&&d&&!u[u.length-1].route.index&&(R=Eo({path:j.relativePath,caseSensitive:j.caseSensitive,end:!1},E)),!R)return null;Object.assign(h,R.params),y.push({params:h,pathname:la([m,R.pathname]),pathnameBase:sv(la([m,R.pathnameBase])),route:V}),R.pathnameBase!=="/"&&(m=la([m,R.pathnameBase]))}return y}var qp=12;function Eo(o,c){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:d}=o,u=0;for(let y=d.indexOf("?");y!==-1;y=d.indexOf("?",y+1))if(++u>qp)throw new Error(`Path pattern ${JSON.stringify(d)} exceeds the limit of ${qp} optional segments.`);let[h,m]=sg(d,o.caseSensitive,o.end);return og(o,c,h,m)}function og(o,c,d,u){let h=c.match(d);if(!h)return null;let m=h[0],y=Ln(m,1),v=h.slice(1);return{params:u.reduce((z,{paramName:E,isOptional:p},R)=>{if(E==="*"){let D=v[R]||"";y=Ln(m.slice(0,m.length-D.length),1)}const V=v[R];return p&&!V?z[E]=void 0:z[E]=(V||"").replace(/%2F/g,"/"),z},{}),pathname:m,pathnameBase:y,pattern:o}}function sg(o,c=!1,d=!0){$t(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],h="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,v,j,z,E)=>{if(u.push({paramName:v,isOptional:j!=null}),j){let p=E.charAt(z+y.length);return p&&p!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),h+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):d?h+="\\/*$":o!==""&&o!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,c?void 0:"i"),u]}function iv(o){try{return o.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return $t(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),o}}function Ua(o,c){if(c==="/")return o;if(!o.toLowerCase().startsWith(c.toLowerCase()))return null;let d=c.endsWith("/")?c.length-1:c.length,u=o.charAt(d);return u&&u!=="/"?null:o.slice(d)||"/"}function rv(o,c="/"){let{pathname:d,search:u="",hash:h=""}=typeof o=="string"?qn(o):o,m;return d?(d=cg(d),d.startsWith("/")||d.startsWith("\\")?m=Vp(d.substring(1),"/"):m=Vp(d,c)):m=c,{pathname:m,search:cv(u),hash:uv(h)}}function Vp(o,c){let d=Ln(c).split("/");return o.split("/").forEach(h=>{h===".."?d.length>1&&d.pop():h!=="."&&d.push(h)}),d.length>1?d.join("/"):"/"}function Su(o,c,d,u){return`Cannot include a '${o}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ov(o){return o.filter((c,d)=>d===0||c.route.path&&c.route.path.length>0)}function Xu(o){let c=ov(o);return c.map((d,u)=>u===c.length-1?d.pathname:d.pathnameBase)}function zo(o,c,d,u=!1){let h;typeof o=="string"?h=qn(o):(h={...o},Ve(!h.pathname||!h.pathname.includes("?"),Su("?","pathname","search",h)),Ve(!h.pathname||!h.pathname.includes("#"),Su("#","pathname","hash",h)),Ve(!h.search||!h.search.includes("#"),Su("#","search","hash",h)));let m=o===""||h.pathname==="",y=m?"/":h.pathname,v;if(y==null)v=d;else{let p=c.length-1;if(!u&&y.startsWith("..")){let R=y.split("/");for(;R[0]==="..";)R.shift(),p-=1;h.pathname=R.join("/")}v=p>=0?c[p]:"/"}let j=rv(h,v),z=y&&y!=="/"&&y.endsWith("/"),E=(m||y===".")&&d.endsWith("/");return!j.pathname.endsWith("/")&&(z||E)&&(j.pathname+="/"),j}var cg=o=>o.replace(/[\\/]{2,}/g,"/"),la=o=>cg(o.join("/"));function Ln(o,c=0){let d=o.length;for(;d>c&&o.charCodeAt(d-1)===47;)d--;return d===o.length?o:o.slice(0,d)}var sv=o=>Ln(o).replace(/^\/*/,"/"),cv=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,uv=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,dv=class{constructor(o,c,d,u=!1){this.status=o,this.statusText=c||"",this.internal=u,d instanceof Error?(this.data=d.toString(),this.error=d):this.data=d}};function fv(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function mv(o){let c=o.map(d=>d.route.path).filter(Boolean);return la(c)||"/"}var ug=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function dg(o,c){let d=o;if(typeof d!="string"||!Ao.test(d))return{absoluteURL:void 0,isExternal:!1,to:d};let u=d,h=!1;if(ug)try{let m=new URL(window.location.href),y=tg.test(d)?new URL(Yx(d,m.protocol)):new URL(d),v=Ua(y.pathname,c);y.origin===m.origin&&v!=null?d=v+y.search+y.hash:h=!0}catch{$t(!1,`<Link to="${d}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:h,to:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var fg=["POST","PUT","PATCH","DELETE"];new Set(fg);var hv=["GET",...fg];new Set(hv);var pv=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function gv(o){try{return pv.includes(new URL(o).protocol)}catch{return!1}}var Vn=x.createContext(null);Vn.displayName="DataRouter";var Oo=x.createContext(null);Oo.displayName="DataRouterState";var mg=x.createContext(!1);function yv(){return x.useContext(mg)}var hg=x.createContext({isTransitioning:!1});hg.displayName="ViewTransition";var xv=x.createContext(new Map);xv.displayName="Fetchers";var vv=x.createContext(null);vv.displayName="Await";var Ut=x.createContext(null);Ut.displayName="Navigation";var Gi=x.createContext(null);Gi.displayName="Location";var na=x.createContext({outlet:null,matches:[],isDataRoute:!1});na.displayName="Route";var Qu=x.createContext(null);Qu.displayName="RouteError";var pg="REACT_ROUTER_ERROR",bv="REDIRECT",wv="ROUTE_ERROR_RESPONSE";function Nv(o){if(o.startsWith(`${pg}:${bv}:{`))try{let c=JSON.parse(o.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch{}}function jv(o){if(o.startsWith(`${pg}:${wv}:{`))try{let c=JSON.parse(o.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new dv(c.status,c.statusText,c.data)}catch{}}function Sv(o,{relative:c}={}){Ve(Yn(),"useHref() may be used only in the context of a <Router> component.");let{basename:d,navigator:u}=x.useContext(Ut),{hash:h,pathname:m,search:y}=Xi(o,{relative:c}),v=m;return d!=="/"&&(v=m==="/"?d:la([d,m])),u.createHref({pathname:v,search:y,hash:h})}function Yn(){return x.useContext(Gi)!=null}function Et(){return Ve(Yn(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(Gi).location}var gg="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function yg(o){x.useContext(Ut).static||x.useLayoutEffect(o)}function Ku(){let{isDataRoute:o}=x.useContext(na);return o?Bv():Cv()}function Cv(){Ve(Yn(),"useNavigate() may be used only in the context of a <Router> component.");let o=x.useContext(Vn),{basename:c,navigator:d}=x.useContext(Ut),{matches:u}=x.useContext(na),{pathname:h}=Et(),m=JSON.stringify(Xu(u)),y=x.useRef(!1);return yg(()=>{y.current=!0}),x.useCallback((j,z={})=>{if($t(y.current,gg),!y.current)return;if(typeof j=="number"){d.go(j);return}let E=zo(j,JSON.parse(m),h,z.relative==="path");o==null&&c!=="/"&&(E.pathname=E.pathname==="/"?c:la([c,E.pathname])),Gu(typeof j=="string"?j:Gl(j),d.createHref(E),Iu(d),"reject"),(z.replace?d.replace:d.push)(E,z.state,z)},[c,d,m,h,o])}x.createContext(null);function xg(){let{matches:o}=x.useContext(na),c=o[o.length-1];return(c==null?void 0:c.params)??{}}function Xi(o,{relative:c}={}){let{matches:d}=x.useContext(na),{pathname:u}=Et(),h=JSON.stringify(Xu(d));return x.useMemo(()=>zo(o,JSON.parse(h),u,c==="path"),[o,h,u,c])}function Ev(o,c){return vg(o,c)}function vg(o,c,d){var H;Ve(Yn(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(Ut),{matches:h}=x.useContext(na),m=h[h.length-1],y=m?m.params:{},v=m?m.pathname:"/",j=m?m.pathnameBase:"/",z=m&&m.route;{let I=z&&z.path||"";wg(v,!z||I.endsWith("*")||I.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${I}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${I}"> to <Route path="${I==="/"?"*":`${I}/*`}">.`)}let E=Et(),p;if(c){let I=typeof c=="string"?qn(c):c;Ve(j==="/"||((H=I.pathname)==null?void 0:H.startsWith(j)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${j}" but pathname "${I.pathname}" was given in the \`location\` prop.`),p=I}else p=E;let R=p.pathname||"/",V=R;if(j!=="/"){let I=j.replace(/^\//,"").split("/");V="/"+R.replace(/^\//,"").split("/").slice(I.length).join("/")}let D=d&&d.state.matches.length?d.state.matches.map(I=>Object.assign(I,{route:d.manifest[I.route.id]||I.route})):ng(o,{pathname:V});$t(z||D!=null,`No routes matched location "${p.pathname}${p.search}${p.hash}" `),$t(D==null||D[D.length-1].route.element!==void 0||D[D.length-1].route.Component!==void 0||D[D.length-1].route.lazy!==void 0,`Matched leaf route at location "${p.pathname}${p.search}${p.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let k=Ov(D&&D.map(I=>Object.assign({},I,{params:Object.assign({},y,I.params),pathname:la([j,u.encodeLocation?u.encodeLocation(I.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:I.pathname]),pathnameBase:I.pathnameBase==="/"?j:la([j,u.encodeLocation?u.encodeLocation(I.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:I.pathnameBase])})),h,d);return c&&k?x.createElement(Gi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...p},navigationType:"POP"}},k):k}function Rv(){let o=Hv(),c=fv(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),d=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",h={padding:"0.5rem",backgroundColor:u},m={padding:"2px 4px",backgroundColor:u},y=null;return console.error("Error handled by React Router default ErrorBoundary:",o),y=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:m},"ErrorBoundary")," or"," ",x.createElement("code",{style:m},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},c),d?x.createElement("pre",{style:h},d):null,y)}var Tv=x.createElement(Rv,null),bg=class extends x.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,c){return c.location!==o.location||c.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:c.error,location:c.location,revalidation:o.revalidation||c.revalidation}}componentDidCatch(o,c){this.props.onError?this.props.onError(o,c):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const d=jv(o.digest);d&&(o=d)}let c=o!==void 0?x.createElement(na.Provider,{value:this.props.routeContext},x.createElement(Qu.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?x.createElement(Av,{error:o},c):c}};bg.contextType=mg;var Cu=new WeakMap;function Av({children:o,error:c}){let{basename:d,navigator:u}=x.useContext(Ut);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let h=Nv(c.digest);if(h){let m=Cu.get(c);if(m)throw m;let y=dg(h.location,d),v=y.absoluteURL||y.to;if(Gu(h.location,v,Iu(u),"allow-explicit"),gv(v))throw new Error("Invalid redirect location");if(ug&&!Cu.get(c))if(y.isExternal||h.reloadDocument)window.location.href=v;else{const j=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(y.to,{replace:h.replace}));throw Cu.set(c,j),j}return x.createElement("meta",{httpEquiv:"refresh",content:`0;url=${v}`})}}return o}function zv({routeContext:o,match:c,children:d}){let u=x.useContext(Vn);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),x.createElement(na.Provider,{value:o},d)}function Ov(o,c=[],d){let u=d==null?void 0:d.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(c.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let h=o,m=u==null?void 0:u.errors;if(m!=null){let E=h.findIndex(p=>p.route.id&&(m==null?void 0:m[p.route.id])!==void 0);Ve(E>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),h=h.slice(0,Math.min(h.length,E+1))}let y=!1,v=-1;if(d&&u){y=u.renderFallback;for(let E=0;E<h.length;E++){let p=h[E];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(v=E),p.route.id){let{loaderData:R,errors:V}=u,D=p.route.loader&&!R.hasOwnProperty(p.route.id)&&(!V||V[p.route.id]===void 0);if(p.route.lazy||D){d.isStatic&&(y=!0),v>=0?h=h.slice(0,v+1):h=[h[0]];break}}}}let j=d==null?void 0:d.onError,z=u&&j?(E,p)=>{var R,V;j(E,{location:u.location,params:((V=(R=u.matches)==null?void 0:R[0])==null?void 0:V.params)??{},pattern:mv(u.matches),errorInfo:p})}:void 0;return h.reduceRight((E,p,R)=>{let V,D=!1,k=null,H=null;u&&(V=m&&p.route.id?m[p.route.id]:void 0,k=p.route.errorElement||Tv,y&&(v<0&&R===0?(wg("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),D=!0,H=null):v===R&&(D=!0,H=p.route.hydrateFallbackElement||null)));let I=c.concat(h.slice(0,R+1)),$=()=>{let B;return V?B=k:D?B=H:p.route.Component?B=x.createElement(p.route.Component,null):p.route.element?B=p.route.element:B=E,x.createElement(zv,{match:p,routeContext:{outlet:E,matches:I,isDataRoute:u!=null},children:B})};return u&&(p.route.ErrorBoundary||p.route.errorElement||R===0)?x.createElement(bg,{location:u.location,revalidation:u.revalidation,component:k,error:V,children:$(),routeContext:{outlet:null,matches:I,isDataRoute:!0},onError:z}):$()},null)}function Zu(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Dv(o){let c=x.useContext(Vn);return Ve(c,Zu(o)),c}function Mv(o){let c=x.useContext(Oo);return Ve(c,Zu(o)),c}function _v(o){let c=x.useContext(na);return Ve(c,Zu(o)),c}function Fu(o){let c=_v(o),d=c.matches[c.matches.length-1];return Ve(d.route.id,`${o} can only be used on routes that contain a unique "id"`),d.route.id}function kv(){return Fu("useRouteId")}function Hv(){var u;let o=x.useContext(Qu),c=Mv("useRouteError"),d=Fu("useRouteError");return o!==void 0?o:(u=c.errors)==null?void 0:u[d]}function Bv(){let{router:o}=Dv("useNavigate"),c=Fu("useNavigate"),d=x.useRef(!1);return yg(()=>{d.current=!0}),x.useCallback(async(h,m={})=>{$t(d.current,gg),d.current&&(typeof h=="number"?await o.navigate(h):await o.navigate(h,{fromRouteId:c,...m}))},[o,c])}var Yp={};function wg(o,c,d){!c&&!Yp[o]&&(Yp[o]=!0,$t(!1,d))}x.memo(Lv);function Lv({routes:o,manifest:c,future:d,state:u,isStatic:h,onError:m}){return vg(o,void 0,{manifest:c,state:u,isStatic:h,onError:m})}function Uv({to:o,replace:c,state:d,relative:u}){Ve(Yn(),"<Navigate> may be used only in the context of a <Router> component.");let{static:h,navigator:m}=x.useContext(Ut);$t(!h,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:y}=x.useContext(na),{pathname:v}=Et(),j=Ku(),z=zo(o,Xu(y),v,u==="path");Gu(typeof o=="string"?o:Gl(o),m.createHref(z),Iu(m),"reject");let E=JSON.stringify(z);return x.useEffect(()=>{j(JSON.parse(E),{replace:c,state:d,relative:u})},[j,E,u,c,d]),null}function Ct(o){Ve(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function qv({basename:o="/",children:c=null,location:d,navigationType:u="POP",navigator:h,static:m=!1,useTransitions:y}){Ve(!Yn(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let v=o.replace(/^\/*/,"/"),j=x.useMemo(()=>({basename:v,navigator:h,static:m,useTransitions:y,future:{}}),[v,h,m,y]);typeof d=="string"&&(d=qn(d));let{pathname:z="/",search:E="",hash:p="",state:R=null,key:V="default",mask:D}=d,k=x.useMemo(()=>{let H=Ua(z,v);return H==null?null:{location:{pathname:H,search:E,hash:p,state:R,key:V,mask:D},navigationType:u}},[v,z,E,p,R,V,u,D]);return $t(k!=null,`<Router basename="${v}"> is not able to match the URL "${z}${E}${p}" because it does not start with the basename, so the <Router> won't render anything.`),k==null?null:x.createElement(Ut.Provider,{value:j},x.createElement(Gi.Provider,{children:c,value:k}))}function Vv({children:o,location:c}){return Ev(Bu(o),c)}function Bu(o,c=[]){let d=[];return x.Children.forEach(o,(u,h)=>{if(!x.isValidElement(u))return;let m=[...c,h];if(u.type===x.Fragment){d.push.apply(d,Bu(u.props.children,m));return}Ve(u.type===Ct,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ve(!u.props.index||!u.props.children,"An index route cannot have child routes.");let y={id:u.props.id||m.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(y.children=Bu(u.props.children,m)),d.push(y)}),d}var So="get",Co="application/x-www-form-urlencoded";function Do(o){return typeof HTMLElement<"u"&&o instanceof HTMLElement}function Yv(o){return Do(o)&&o.tagName.toLowerCase()==="button"}function Iv(o){return Do(o)&&o.tagName.toLowerCase()==="form"}function Gv(o){return Do(o)&&o.tagName.toLowerCase()==="input"}function Xv(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Qv(o,c){return o.button===0&&(!c||c==="_self")&&!Xv(o)}function Lu(o=""){return new URLSearchParams(typeof o=="string"||Array.isArray(o)||o instanceof URLSearchParams?o:Object.keys(o).reduce((c,d)=>{let u=o[d];return c.concat(Array.isArray(u)?u.map(h=>[d,h]):[[d,u]])},[]))}function Kv(o,c){let d=Lu(o);return c&&c.forEach((u,h)=>{d.has(h)||c.getAll(h).forEach(m=>{d.append(h,m)})}),d}var jo=null;function Zv(){if(jo===null)try{new FormData(document.createElement("form"),0),jo=!1}catch{jo=!0}return jo}var Fv=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Eu(o){return o!=null&&!Fv.has(o)?($t(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Co}"`),null):o}function $v(o,c){let d,u,h,m,y;if(Iv(o)){let v=o.getAttribute("action");u=v?Ua(v,c):null,d=o.getAttribute("method")||So,h=Eu(o.getAttribute("enctype"))||Co,m=new FormData(o)}else if(Yv(o)||Gv(o)&&(o.type==="submit"||o.type==="image")){let v=o.form;if(v==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let j=o.getAttribute("formaction")||v.getAttribute("action");if(u=j?Ua(j,c):null,d=o.getAttribute("formmethod")||v.getAttribute("method")||So,h=Eu(o.getAttribute("formenctype"))||Eu(v.getAttribute("enctype"))||Co,m=new FormData(v,o),!Zv()){let{name:z,type:E,value:p}=o;if(E==="image"){let R=z?`${z}.`:"";m.append(`${R}x`,"0"),m.append(`${R}y`,"0")}else z&&m.append(z,p)}}else{if(Do(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');d=So,u=null,h=Co,y=o}return m&&h==="text/plain"&&(y=m,m=void 0),{action:u,method:d.toLowerCase(),encType:h,formData:m,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function $u(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function Ng(o,c,d,u){let h=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return d?h.pathname.endsWith("/")?h.pathname=`${h.pathname}_.${u}`:h.pathname=`${h.pathname}.${u}`:h.pathname==="/"?h.pathname=`_root.${u}`:c&&Ua(h.pathname,c)==="/"?h.pathname=`${Ln(c)}/_root.${u}`:h.pathname=`${Ln(h.pathname)}.${u}`,h}async function Jv(o,c){if(o.id in c)return c[o.id];try{let d=await import(o.module);return c[o.id]=d,d}catch(d){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(d),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Wv(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function Pv(o,c,d){let u=await Promise.all(o.map(async h=>{let m=c.routes[h.route.id];if(m){let y=await Jv(m,d);return y.links?y.links():[]}return[]}));return l1(u.flat(1).filter(Wv).filter(h=>h.rel==="stylesheet"||h.rel==="preload").map(h=>h.rel==="stylesheet"?{...h,rel:"prefetch",as:"style"}:{...h,rel:"prefetch"}))}function Ip(o,c,d,u,h,m){let y=(j,z)=>d[z]?j.route.id!==d[z].route.id:!0,v=(j,z)=>{var E;return d[z].pathname!==j.pathname||((E=d[z].route.path)==null?void 0:E.endsWith("*"))&&d[z].params["*"]!==j.params["*"]};return m==="assets"?c.filter((j,z)=>y(j,z)||v(j,z)):m==="data"?c.filter((j,z)=>{var p;let E=u.routes[j.route.id];if(!E||!E.hasLoader)return!1;if(y(j,z)||v(j,z))return!0;if(j.route.shouldRevalidate){let R=j.route.shouldRevalidate({currentUrl:new URL(h.pathname+h.search+h.hash,window.origin),currentParams:((p=d[0])==null?void 0:p.params)||{},nextUrl:new URL(o,window.origin),nextParams:j.params,defaultShouldRevalidate:!0});if(typeof R=="boolean")return R}return!0}):[]}function e1(o,c,{includeHydrateFallback:d}={}){return t1(o.map(u=>{let h=c.routes[u.route.id];if(!h)return[];let m=[h.module];return h.clientActionModule&&(m=m.concat(h.clientActionModule)),h.clientLoaderModule&&(m=m.concat(h.clientLoaderModule)),d&&h.hydrateFallbackModule&&(m=m.concat(h.hydrateFallbackModule)),h.imports&&(m=m.concat(h.imports)),m}).flat(1))}function t1(o){return[...new Set(o)]}function a1(o){let c={},d=Object.keys(o).sort();for(let u of d)c[u]=o[u];return c}function l1(o,c){let d=new Set;return new Set(c),o.reduce((u,h)=>{let m=JSON.stringify(a1(h));return d.has(m)||(d.add(m),u.push({key:m,link:h})),u},[])}function Ju(){let o=x.useContext(Vn);return $u(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function n1(){let o=x.useContext(Oo);return $u(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var Wu=x.createContext(void 0);Wu.displayName="FrameworkContext";function Mo(){let o=x.useContext(Wu);return $u(o,"You must render this element inside a <HydratedRouter> element"),o}function i1(o,c){let d=x.useContext(Wu),[u,h]=x.useState(!1),[m,y]=x.useState(!1),{onFocus:v,onBlur:j,onMouseEnter:z,onMouseLeave:E,onTouchStart:p}=c,R=x.useRef(null);x.useEffect(()=>{if(o==="render"&&y(!0),o==="viewport"){let k=I=>{I.forEach($=>{y($.isIntersecting)})},H=new IntersectionObserver(k,{threshold:.5});return R.current&&H.observe(R.current),()=>{H.disconnect()}}},[o]),x.useEffect(()=>{if(u){let k=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(k)}}},[u]);let V=()=>{h(!0)},D=()=>{h(!1),y(!1)};return d?o!=="intent"?[m,R,{}]:[m,R,{onFocus:qi(v,V),onBlur:qi(j,D),onMouseEnter:qi(z,V),onMouseLeave:qi(E,D),onTouchStart:qi(p,V)}]:[!1,R,{}]}function qi(o,c){return d=>{o&&o(d),d.defaultPrevented||c(d)}}function r1({page:o,...c}){let d=yv(),{nonce:u}=Mo(),{router:h}=Ju(),m=x.useMemo(()=>ng(h.routes,o,h.basename),[h.routes,o,h.basename]);return m?(c.nonce==null&&u&&(c={...c,nonce:u}),d?x.createElement(s1,{page:o,matches:m,...c}):x.createElement(c1,{page:o,matches:m,...c})):null}function o1(o){let{manifest:c,routeModules:d}=Mo(),[u,h]=x.useState([]);return x.useEffect(()=>{let m=!1;return Pv(o,c,d).then(y=>{m||h(y)}),()=>{m=!0}},[o,c,d]),u}function s1({page:o,matches:c,...d}){let u=Et(),{future:h}=Mo(),{basename:m}=Ju(),y=x.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let v=Ng(o,m,h.v8_trailingSlashAwareDataRequests,"rsc"),j=!1,z=[];for(let E of c)typeof E.route.shouldRevalidate=="function"?j=!0:z.push(E.route.id);return j&&z.length>0&&v.searchParams.set("_routes",z.join(",")),[v.pathname+v.search]},[m,h.v8_trailingSlashAwareDataRequests,o,u,c]);return x.createElement(x.Fragment,null,y.map(v=>x.createElement("link",{key:v,rel:"prefetch",as:"fetch",href:v,...d})))}function c1({page:o,matches:c,...d}){let u=Et(),{future:h,manifest:m,routeModules:y}=Mo(),{basename:v}=Ju(),{loaderData:j,matches:z}=n1(),E=x.useMemo(()=>Ip(o,c,z,m,u,"data"),[o,c,z,m,u]),p=x.useMemo(()=>Ip(o,c,z,m,u,"assets"),[o,c,z,m,u]),R=x.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let k=new Set,H=!1;if(c.forEach($=>{var G;let B=m.routes[$.route.id];!B||!B.hasLoader||(!E.some(ae=>ae.route.id===$.route.id)&&$.route.id in j&&((G=y[$.route.id])!=null&&G.shouldRevalidate)||B.hasClientLoader?H=!0:k.add($.route.id))}),k.size===0)return[];let I=Ng(o,v,h.v8_trailingSlashAwareDataRequests,"data");return H&&k.size>0&&I.searchParams.set("_routes",c.filter($=>k.has($.route.id)).map($=>$.route.id).join(",")),[I.pathname+I.search]},[v,h.v8_trailingSlashAwareDataRequests,j,u,m,E,c,o,y]),V=x.useMemo(()=>e1(p,m),[p,m]),D=o1(p);return x.createElement(x.Fragment,null,R.map(k=>x.createElement("link",{key:k,rel:"prefetch",as:"fetch",href:k,...d})),V.map(k=>x.createElement("link",{key:k,rel:"modulepreload",href:k,...d})),D.map(({key:k,link:H})=>x.createElement("link",{key:k,nonce:d.nonce,...H,crossOrigin:H.crossOrigin??d.crossOrigin})))}function u1(...o){return c=>{o.forEach(d=>{typeof d=="function"?d(c):d!=null&&(d.current=c)})}}var d1=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{d1&&(window.__reactRouterVersion="7.18.7")}catch{}function f1({basename:o,children:c,useTransitions:d,window:u}){let h=x.useRef();h.current==null&&(h.current=Ix({window:u,v5Compat:!0}));let m=h.current,[y,v]=x.useState({action:m.action,location:m.location}),j=x.useCallback(z=>{d===!1?v(z):x.startTransition(()=>v(z))},[d]);return x.useLayoutEffect(()=>m.listen(j),[m,j]),x.createElement(qv,{basename:o,children:c,location:y.location,navigationType:y.action,navigator:m,useTransitions:d})}var ie=x.forwardRef(function({onClick:c,discover:d="render",prefetch:u="none",relative:h,reloadDocument:m,replace:y,mask:v,state:j,target:z,to:E,preventScrollReset:p,viewTransition:R,defaultShouldRevalidate:V,...D},k){let{basename:H,navigator:I,useTransitions:$}=x.useContext(Ut),B=typeof E=="string"&&Ao.test(E),G=dg(E,H);E=G.to;let ae=Sv(E,{relative:h}),xe=Et(),U=null;if(v){let X=zo(v,[],xe.mask?xe.mask.pathname:"/",!0);H!=="/"&&(X.pathname=X.pathname==="/"?H:la([H,X.pathname])),U=I.createHref(X)}let[Z,fe,Q]=i1(u,D),le=g1(E,{replace:y,mask:v,state:j,target:z,preventScrollReset:p,relative:h,viewTransition:R,defaultShouldRevalidate:V,useTransitions:$});function ve(X){c&&c(X),X.defaultPrevented||le(X)}let Ue=!(G.isExternal||m),Je=(Ue?U:void 0)||G.absoluteURL||ae;lg(Je);let ze=x.createElement("a",{...D,...Q,href:Je,onClick:Ue?ve:c,ref:u1(k,fe),target:z,"data-discover":!B&&d==="render"?"true":void 0});return Z&&!B?x.createElement(x.Fragment,null,ze,x.createElement(r1,{page:ae})):ze});ie.displayName="Link";var m1=x.forwardRef(function({"aria-current":c="page",caseSensitive:d=!1,className:u="",end:h=!1,style:m,to:y,viewTransition:v,children:j,...z},E){let p=Xi(y,{relative:z.relative}),R=Et(),V=x.useContext(Oo),{navigator:D,basename:k}=x.useContext(Ut),H=V!=null&&N1(p)&&v===!0,I=D.encodeLocation?D.encodeLocation(p).pathname:p.pathname,$=R.pathname,B=V&&V.navigation&&V.navigation.location?V.navigation.location.pathname:null;d||($=$.toLowerCase(),B=B?B.toLowerCase():null,I=I.toLowerCase()),B&&k&&(B=Ua(B,k)||B);const G=I!=="/"&&I.endsWith("/")?I.length-1:I.length;let ae=$===I||!h&&$.startsWith(I)&&$.charAt(G)==="/",xe=B!=null&&(B===I||!h&&B.startsWith(I)&&B.charAt(I.length)==="/"),U={isActive:ae,isPending:xe,isTransitioning:H},Z=ae?c:void 0,fe;typeof u=="function"?fe=u(U):fe=[u,ae?"active":null,xe?"pending":null,H?"transitioning":null].filter(Boolean).join(" ");let Q=typeof m=="function"?m(U):m;return x.createElement(ie,{...z,"aria-current":Z,className:fe,ref:E,style:Q,to:y,viewTransition:v},typeof j=="function"?j(U):j)});m1.displayName="NavLink";var h1=x.forwardRef(({discover:o="render",fetcherKey:c,navigate:d,reloadDocument:u,replace:h,state:m,method:y=So,action:v,onSubmit:j,relative:z,preventScrollReset:E,viewTransition:p,defaultShouldRevalidate:R,...V},D)=>{let{useTransitions:k}=x.useContext(Ut),H=b1(),I=w1(v,{relative:z}),$=y.toLowerCase()==="get"?"get":"post",B=typeof v=="string"&&Ao.test(v),G=ae=>{if(j&&j(ae),ae.defaultPrevented)return;ae.preventDefault();let xe=ae.nativeEvent.submitter,U=(xe==null?void 0:xe.getAttribute("formmethod"))||y,Z=()=>H(xe||ae.currentTarget,{fetcherKey:c,method:U,navigate:d,replace:h,state:m,relative:z,preventScrollReset:E,viewTransition:p,defaultShouldRevalidate:R});k&&d!==!1?x.startTransition(()=>Z()):Z()};return x.createElement("form",{ref:D,method:$,action:I,onSubmit:u?j:G,...V,"data-discover":!B&&o==="render"?"true":void 0})});h1.displayName="Form";function p1(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function jg(o){let c=x.useContext(Vn);return Ve(c,p1(o)),c}function g1(o,{target:c,replace:d,mask:u,state:h,preventScrollReset:m,relative:y,viewTransition:v,defaultShouldRevalidate:j,useTransitions:z}={}){let E=Ku(),p=Et(),R=Xi(o,{relative:y});return x.useCallback(V=>{if(Qv(V,c)){V.preventDefault();let D=d!==void 0?d:Gl(p)===Gl(R),k=()=>E(o,{replace:D,mask:u,state:h,preventScrollReset:m,relative:y,viewTransition:v,defaultShouldRevalidate:j});z?x.startTransition(()=>k()):k()}},[p,E,R,d,u,h,c,o,m,y,v,j,z])}function y1(o){$t(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=x.useRef(Lu(o)),d=x.useRef(!1),u=Et(),h=x.useMemo(()=>Kv(u.search,d.current?null:c.current),[u.search]),m=Ku(),y=x.useCallback((v,j)=>{const z=Lu(typeof v=="function"?v(new URLSearchParams(h)):v);d.current=!0,m("?"+z,j)},[m,h]);return[h,y]}var x1=0,v1=()=>`__${String(++x1)}__`;function b1(){let{router:o}=jg("useSubmit"),{basename:c}=x.useContext(Ut),d=kv(),u=o.fetch,h=o.navigate;return x.useCallback(async(m,y={})=>{let{action:v,method:j,encType:z,formData:E,body:p}=$v(m,c);if(y.navigate===!1){let R=y.fetcherKey||v1();await u(R,d,y.action||v,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:E,body:p,formMethod:y.method||j,formEncType:y.encType||z,flushSync:y.flushSync})}else await h(y.action||v,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:E,body:p,formMethod:y.method||j,formEncType:y.encType||z,replace:y.replace,state:y.state,fromRouteId:d,flushSync:y.flushSync,viewTransition:y.viewTransition})},[u,h,c,d])}function w1(o,{relative:c}={}){let{basename:d}=x.useContext(Ut),u=x.useContext(na);Ve(u,"useFormAction must be used inside a RouteContext");let[h]=u.matches.slice(-1),m={...Xi(o||".",{relative:c})},y=Et();if(o==null){m.search=y.search;let j=new URLSearchParams(m.search),z=j.getAll("index");if(z.some(p=>p==="")){j.delete("index"),z.filter(R=>R).forEach(R=>j.append("index",R));let p=j.toString();m.search=p?`?${p}`:""}}(!o||o===".")&&h.route.index&&(m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index"),d!=="/"&&(m.pathname=m.pathname==="/"?d:la([d,m.pathname]));let v=Gl(m);return lg(v),v}function N1(o,{relative:c}={}){let d=x.useContext(hg);Ve(d!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=jg("useViewTransitionState"),h=Xi(o,{relative:c});if(!d.isTransitioning)return!1;let m=Ua(d.currentLocation.pathname,u)||d.currentLocation.pathname,y=Ua(d.nextLocation.pathname,u)||d.nextLocation.pathname;return Eo(h.pathname,y)!=null||Eo(h.pathname,m)!=null}const j1="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",S1=({onComplete:o})=>{const[c,d]=x.useState("visible");if(x.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){const v=window.setTimeout(()=>{d("done"),o==null||o()},150);return()=>window.clearTimeout(v)}const m=window.setTimeout(()=>{d("leaving")},550),y=window.setTimeout(()=>{d("done"),o==null||o()},1200);return()=>{window.clearTimeout(m),window.clearTimeout(y)}},[o]),c==="done")return null;const u=c==="leaving";return r.jsx("div",{role:"status","aria-label":"Loading Wedding Car Rental Ranchi","aria-live":"polite",onClick:()=>{d("leaving"),window.setTimeout(()=>{d("done"),o==null||o()},250)},style:{position:"fixed",inset:0,zIndex:9999,backgroundColor:"#152a16",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",userSelect:"none",transform:u?"translateY(-100%)":"translateY(0)",opacity:u?.92:1,transition:"transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease",pointerEvents:u?"none":"auto"},children:r.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"20px",padding:"24px",transform:u?"translateY(-24px) scale(0.96)":"translateY(0) scale(1)",opacity:u?0:1,transition:"transform 0.45s ease, opacity 0.35s ease"},children:[r.jsx("img",{src:j1,alt:"Wedding Car Rental Ranchi",style:{width:"min(360px, 78vw)",height:"auto",display:"block"}}),r.jsx("span",{style:{width:"72px",height:"2px",backgroundColor:"#c2a05b",display:"block",transformOrigin:"center",transform:u?"scaleX(0)":"scaleX(1)",transition:"transform 0.45s ease"}})]})})};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Sg=(...o)=>o.filter((c,d,u)=>!!c&&c.trim()!==""&&u.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=x.forwardRef(({color:o="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:u,className:h="",children:m,iconNode:y,...v},j)=>x.createElement("svg",{ref:j,...E1,width:c,height:c,stroke:o,strokeWidth:u?Number(d)*24/Number(c):d,className:Sg("lucide",h),...v},[...y.map(([z,E])=>x.createElement(z,E)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=(o,c)=>{const d=x.forwardRef(({className:u,...h},m)=>x.createElement(R1,{ref:m,iconNode:c,className:Sg(`lucide-${C1(o)}`,u),...h}));return d.displayName=`${o}`,d};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],Cg=be("Award",T1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],z1=be("Calculator",A1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Uu=be("Camera",O1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],M1=be("Car",D1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Il=be("Check",_1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],H1=be("ChevronDown",k1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Ru=be("ChevronLeft",B1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Yi=be("ChevronRight",L1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],q1=be("CircleCheck",U1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Eg=be("Clock",V1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],I1=be("Copy",Y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],X1=be("Facebook",G1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],Gp=be("Film",Q1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],qu=be("Flower2",K1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=[["line",{x1:"3",x2:"15",y1:"22",y2:"22",key:"xegly4"}],["line",{x1:"4",x2:"14",y1:"9",y2:"9",key:"xcnuvu"}],["path",{d:"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18",key:"16j0yd"}],["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",key:"7cu91f"}]],F1=be("Fuel",Z1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]],J1=be("Images",$1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],P1=be("Instagram",W1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],_o=be("Mail",eb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Pu=be("MapPin",tb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],ko=be("MessageCircle",ab);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],nb=be("Navigation",lb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],Rg=be("Pause",ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],Ro=be("Phone",rb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Vu=be("Play",ob);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],cb=be("RotateCcw",sb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],To=be("Search",ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ed=be("ShieldCheck",db);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],mb=be("SkipBack",fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],pb=be("SkipForward",hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],yb=be("SlidersHorizontal",gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Tg=be("Sparkles",xb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],bb=be("Star",vb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],Ag=be("UserCheck",wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Na=be("X",Nb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Sb=be("Youtube",jb),Cb="919334224111";function In(o,c){const d=c&&c.trim().length>0?c.trim():"[Date]",u=`Hi, I'd like to check availability for the ${o} for my wedding in Ranchi on ${d}`;return`https://wa.me/${Cb}?text=${encodeURIComponent(u)}`}const Lt={since:"2002",title:"Operating in Ranchi Since 2002",weddingsServed:"1,400+ Royal Baraats & Vidaais",venues:["Kanke Road","Morabadi","Radisson Blu","Chanakya BNR"],summary:"Two decades of white-glove wedding transport curated specifically for Ranchi families, hotel porte-cochères, and heritage baraat routes across Jharkhand."},Un={arrivalWindow:"30–45 minutes",title:"On-Time Muhurat & Standby Backup Guarantee",description:"Every reserved vehicle arrives 30–45 minutes before your scheduled muhurat or pickup time, freshly detailed and fuelled. During peak lagan dates, we maintain a standby luxury backup vehicle in Ranchi so an unexpected delay, traffic snag, or mechanical check never disrupts your ceremony."},Bn={primary:"Ranchi City",outstation:["Jamshedpur","Dhanbad","Hazaribagh","Bokaro","Deoghar"],terms:"Base packages include local Ranchi city limits (Kanke Road, Morabadi, Bariatu, Doranda, Lalpur, and Hinoo). Outstation weddings to Jamshedpur, Dhanbad, Hazaribagh, Bokaro, and Deoghar incur transparent highway per-km charges, NHAI tolls, state/parking permits, and driver overnight allowance quoted in advance. Heritage vintage cars travel to outstation venues strictly via flatbed carrier."},Ii=[{id:"booking-deposit",question:"How far in advance should I book, and what is the deposit policy?",answer:"For peak Jharkhand lagan seasons (November–February and April–May), we recommend reserving flagship models like the 1934 Crimson & Silver Open-Top Tourer or Audi A3 Cabriolet 60–90 days in advance. A 30% booking deposit locks your vehicle and muhurat slot; the remaining 70% is payable 48 hours before dispatch (or on-site prior to departure for approved bookings). We accept UPI, NEFT/RTGS bank transfer, and cash."},{id:"overtime-delays",question:"How are baraat, pheras, or vidaai delays billed?",answer:"We understand Indian wedding schedules shift organically. A 20-minute grace period is always extended beyond your base 8-hour (luxury) or 6-hour (vintage) window. Additional time is billed transparently per extra hour at the vehicle’s listed overtime rate (typically ₹4,000–₹14,000/hr depending on the model) plus extra kilometres only if you exceed the included distance allowance."},{id:"decoration-rules",question:"What floral decoration is included, and can we bring our own florist?",answer:"Every booking includes curated fresh floral bonnet styling and satin ribbons matched to your chosen vehicle. You are welcome to hire your wedding florist at zero extra surcharge provided they follow our paint-safe mounting rules: only soft cotton/satin ties, florist foam collars, or padded suction mounts are permitted. Harsh adhesive tape, cellophane glue, metal wire, or wet dye-bleeding garlands are strictly prohibited on luxury and vintage lacquer."},{id:"cancellation-rescheduling",question:"What is your cancellation and wedding-date rescheduling policy?",answer:"Cancellations made 30 or more days before the event receive a 100% deposit refund (or full credit note). Cancellations 15–29 days prior receive a 50% refund; within 14 days the deposit is non-refundable as the lagan date is held exclusively. One complimentary wedding-date reschedule is permitted up to 15 days prior to dispatch, subject to vehicle availability on the revised date."},{id:"chauffeur-policy",question:"Can we self-drive, or are all cars chauffeur-driven?",answer:"Every vehicle in our Ranchi fleet — both modern luxury and heritage vintage — is strictly chauffeur-driven to ensure safety, insurance compliance, and seamless venue valet coordination. Modern luxury chauffeurs arrive in formal tailored dark suits with white gloves; vintage concours chauffeurs wear classic ceremonial attire or traditional turbaned livery on request."},{id:"vintage-practicalities",question:"Are vintage cars practical for full-day travel and highways?",answer:"Heritage classics like the 1934 Crimson & Silver Open-Top Tourer are curated for ceremonial baraat entries, short venue transfers (up to 30–40 km locally), and pre-wedding photoshoots. Open-canopy vintage models travel at ceremonial speeds (20–35 km/h), do not have modern air-conditioning, and are staged to your venue gate via flatbed carrier. For longer routes or late-night vidaais, we recommend pairing a vintage arrival car with a modern AC flagship such as the Mercedes-Benz E-Class or Audi A3 Cabriolet."}],Tu="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",Eb=[{label:"ABOUT US",to:"/about"},{label:"FLEET",to:"/fleet"},{label:"CONVOY & DECOR",to:"/convoy"}],Rb=[{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES",to:"/venues"},{label:"CONTACT",to:"/contact"}],Tb=[{label:"ABOUT US",to:"/about"},{label:"FLEET",to:"/fleet"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES",to:"/venues"},{label:"VINTAGE FLEET",to:"/vintage"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"CONTACT",to:"/contact"}],Ab=({invert:o=!1,searchOpen:c=!1,onOpenSearch:d})=>{const[u,h]=x.useState(!1),m=Et(),y=In("Royal Wedding Fleet");x.useEffect(()=>{h(!1)},[m.pathname,m.search]),x.useEffect(()=>{if(!u)return;const D=document.body.style.overflow;document.body.style.overflow="hidden";const k=H=>{H.key==="Escape"&&h(!1)};return window.addEventListener("keydown",k),()=>{document.body.style.overflow=D,window.removeEventListener("keydown",k)}},[u]);const v=D=>D==="/"?m.pathname==="/":D==="/fleet"?m.pathname==="/fleet"||m.pathname.startsWith("/car/"):m.pathname===D||m.pathname.startsWith(`${D}/`),j=c?"#ffffff":o?"#7C5F25":"#c2a05b",z=c?"#ffffff":o?"#133922":"#ffffff",E=c?"#133922":o?"#7C5F25":"#c2a05b",p=c?"#133922":o?"#7C5F25":"#c2a05b",R=o&&!c,V=!o&&!c;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("header",{className:`ds wcr-ds-header${o?" invert":""}${c?" search":""}${V?" has-scrim":""}`,children:[r.jsxs("div",{className:"top wcr-ds-top",style:{color:j},children:[r.jsxs("div",{className:"phone wcr-ds-phone",children:[r.jsxs("a",{href:"tel:+919334224111",className:"number wcr-ds-phone-link",style:{color:j},children:[r.jsx("span",{className:"icon",style:{marginLeft:0,paddingTop:0,display:"inline-flex"},children:r.jsx(Ro,{size:18,strokeWidth:1.8,color:j})}),r.jsx("span",{children:"+91 93342 24111"})]}),r.jsxs(ie,{to:"/vintage",className:"wcr-ds-badge",style:{color:j},children:[r.jsx("span",{children:"EST. 2002"}),r.jsx("span",{style:{opacity:.65},children:"·"}),r.jsx("span",{children:"VINTAGE"})]})]}),r.jsxs("div",{className:"search-lang-wrapper wcr-ds-utils",children:[r.jsx(ie,{to:"/stories",className:"wcr-ds-util-link",style:{color:v("/stories")?o&&!c?"#133922":"#ffffff":j,textDecoration:v("/stories")?"underline":"none"},children:"STORIES"}),r.jsx(ie,{to:"/faq",className:"magasin__link wcr-ds-util-link",style:{color:v("/faq")?o&&!c?"#133922":"#ffffff":j,textDecoration:v("/faq")?"underline":"none"},children:"FAQ"}),r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"shop__link wcr-ds-util-link",style:{color:j},children:"WHATSAPP"}),r.jsx("button",{type:"button",className:"search wcr-ds-search-btn",onClick:d,"aria-label":"Search fleet, venues, and FAQ",style:{color:j},children:r.jsx(To,{size:20,strokeWidth:2,color:j})})]})]}),r.jsxs("nav",{className:"wcr-ds-nav","aria-label":"Primary navigation",children:[r.jsx("ul",{className:"left",children:Eb.map(D=>{const k=v(D.to);return r.jsx("li",{children:r.jsx(ie,{to:D.to,style:{color:k?p:z,"--wcr-nav-hover":E,borderBottom:k?`2px solid ${p}`:"2px solid transparent"},children:D.label})},D.to)})}),r.jsx("div",{className:"logo-wrapper",children:r.jsx(ie,{to:"/",className:`wcr-ds-logo-link${R?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Tu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("ul",{className:"right",children:Rb.map(D=>{const k=v(D.to);return r.jsx("li",{children:r.jsx(ie,{to:D.to,style:{color:k?p:z,"--wcr-nav-hover":E,borderBottom:k?`2px solid ${p}`:"2px solid transparent"},children:D.label})},D.to)})})]})]}),r.jsx("div",{className:"wcr-mb-topbar",children:r.jsx(ie,{to:"/",className:`wcr-mb-logo-link${R&&!u?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Tu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("div",{className:`curtain__header wcr-mb-curtain${u?" open":""}`,"aria-hidden":!u,children:r.jsxs("div",{className:"mb wcr-mb-curtain-inner",children:[r.jsxs("div",{children:[r.jsx("div",{className:"wcr-mb-drawer-logo",children:r.jsx(ie,{to:"/",onClick:()=>h(!1),children:r.jsx("img",{src:Tu,alt:"Wedding Car Rental Ranchi"})})}),r.jsxs("ul",{className:"wcr-mb-contact-list",children:[r.jsxs("li",{children:[r.jsx(Pu,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{children:[r.jsx(Ro,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"tel:+919334224111",children:"+91 93342 24111"})]}),r.jsxs("li",{children:[r.jsx(_o,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]})]})]}),r.jsx("nav",{"aria-label":"Mobile navigation",children:r.jsx("ul",{className:"wcr-mb-links",children:Tb.map(D=>{const k=v(D.to);return r.jsx("li",{children:r.jsx(ie,{to:D.to,onClick:()=>h(!1),style:{color:k?"#c2a05b":"#ffffff"},children:D.label})},D.to)})})})]})}),u?r.jsx("button",{type:"button",className:"cart-button wcr-mb-quick-btn","aria-label":"Open global search",onClick:()=>{h(!1),d()},children:r.jsx(To,{size:22,color:"#c2a05b",strokeWidth:2})}):r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"cart-button wcr-mb-quick-btn","aria-label":"Chat on WhatsApp",children:r.jsx(ko,{size:22,color:"#c2a05b",strokeWidth:1.8})}),r.jsxs("button",{type:"button",className:`nav-button wcr-mb-nav-btn${u?" close":""}`,"aria-label":u?"Close navigation menu":"Open navigation menu","aria-expanded":u,onClick:()=>h(D=>!D),children:[r.jsx("span",{className:"line line__1"}),r.jsx("span",{className:"line line__2"}),r.jsx("span",{className:"line line__3"})]})]})},zb={slug:"audi-a3-cabriolet-red",name:"Audi A3 Cabriolet (Misano Red)",category:"luxury",year:"2019",chauffeurTier:"Open-Top Baraat Specialist",decorStyle:"White Baby’s Breath & Crimson Rose Ribbon",locationHub:"Lalpur, Ranchi",seating:"4 Guests (2+2 Open-Top)",rate:"₹28,000 / 8 hrs",baseRateInr:28e3,coverage:"Ranchi, Patratu Valley, Kanke, Morabadi",plateCode:"JH 01 WR 0018",badgeAccent:"OPEN-TOP CABRIOLET",reviews:[{quote:"With the black soft top folded down, our Patratu Valley pre-wedding shoot and Chanakya BNR baraat entry looked straight out of cinema.",author:"Rohan & Ananya Verma · Lalpur",rating:5},{quote:"The Misano Red paint and brushed-silver windshield frame popped against every marigold garland at Morabadi.",author:"Siddharth & Kavya · Kanke Road",rating:5}],trailerQuoteWords:["OPEN","SKY","CRIMSON","ENTRY"],description:"Finished in Misano Red Pearl Effect with a 2-door silhouette, black acoustic soft top, and signature brushed-silver A-pillar trim. The 8V Audi A3 Cabriolet lowers its roof in 18 seconds at up to 50 km/h—built for open-air groom entries, sunset Vidaai portraits, and Patratu Valley couple drives.",specs:[{label:"Powertrain",value:"1.4L TFSI Turbo · 7-Speed S tronic"},{label:"Roof System",value:"18-Sec Acoustic Black Soft Top"},{label:"Exterior Trim",value:"Misano Red & Brushed-Silver A-Pillar"},{label:"Garland Decor",value:"White Baby’s Breath & Satin Door Bows"},{label:"Cabin Amenity",value:"Dual-Zone Climate & Wind Deflector"}],highlights:[{category:"Open-Top Ceremonies",items:["Baraat Groom Entry","Patratu Valley Couple Drive"]},{category:"Convertible Craft",items:["18-Second Power Soft Top","Brushed-Aluminum Windshield Frame"]},{category:"Photography Ready",items:["Unobstructed 360° Portrait Angles","LED Daytime Running Signatures"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:4e3,extraKmRateInr:140,fuelIncluded:"Included within 80 km Ranchi city & Patratu Valley corridor",chauffeurIncluded:"Uniformed open-top ceremonial chauffeur with roof-operation protocol",floralDecorOptions:{included:"Delicate baby’s breath & crimson rose mirror/door-handle accents (bonnet kept clear for airflow)",customizable:"Custom rear-deck floral trail or monogrammed ribbon crest via partner florist (at actuals)"},convoyPackage:{title:"The Red-Carpet Convertible Duo",composition:"Audi A3 Cabriolet (Misano Red) + 1 Mercedes-Benz E-Class family escort",startingRateInr:62e3,note:"Pairs open-top couple photography with executive family transport across Ranchi venues."}},realEvents:[{id:"a3c-ev-1",title:"Open-Top Baraat Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",caption:"Misano Red Audi A3 Cabriolet staged top-down with brushed-silver A-pillar trim gleaming in afternoon light."},{id:"a3c-ev-2",title:"Patratu Valley Sunset Drive",venue:"Patratu Valley, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a3-cabriolet-red-2.jpg",caption:"Rear three-quarter angle along the hill ascent with wind deflector deployed."},{id:"a3c-ev-3",title:"Crimson Convertible Arrival Reel",venue:"Radisson Blu, Ranchi",kind:"clip",src:"/weddingrental/videos/audi-a3-cabriolet-red.mp4",caption:"Short convertible arrival reel showcasing crimson bodywork and open-top silhouette."}],carPng:"/weddingrental/cars/audi-a3-cabriolet-red.jpg",showcaseImg:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",galleryImages:["/weddingrental/showcase/audi-a3-cabriolet-red.jpg","/weddingrental/showcase/audi-a3-cabriolet-red-2.jpg","/weddingrental/showcase/audi-a3-cabriolet-red-3.jpg"]},Ob={slug:"honda-civic-white",name:"Honda Civic (White)",category:"luxury",year:"2010",chauffeurTier:"Ceremonial Executive Chauffeur",decorStyle:"White Jasmine & Crimson Rose Bonnet Spray",locationHub:"Lalpur, Ranchi",seating:"4 Guests",rate:"₹12,000 / 8 hrs",baseRateInr:12e3,coverage:"Ranchi, Kanke, Doranda, Hatia",plateCode:"JH 01 WR 0808",badgeAccent:"TAFFETA WHITE SUNROOF",reviews:[{quote:"The pearl-white Civic looked spotless with fresh mogra garlands for our Lalpur baraat and Tilak ceremony.",author:"Rohit & Ananya Verma · Lalpur",rating:5},{quote:"Smooth i-VTEC ride, chilled cabin, and a punctual uniformed driver who navigated Main Road traffic effortlessly.",author:"Sandeep Tirkey · Doranda",rating:5}],trailerQuoteWords:["CRISP","WHITE","CIVIC","POISE"],description:"Iconic 8th-generation Honda Civic FD sedan finished in Taffeta White with an electric sunroof, dual-zone climate control, and sweeping aerodynamic silhouette. A refined, approachable luxury sedan for Ranchi baraats, ring ceremonies, and bridal Vidaai convoys.",specs:[{label:"Powertrain",value:"1.8L i-VTEC SOHC 16V"},{label:"Chauffeur",value:"Uniformed Ceremonial Driver"},{label:"Garland Decor",value:"Fresh Mogra & Crimson Rose Ribbon"},{label:"Roofline",value:"Electric Tilt & Slide Sunroof"},{label:"Cabin Amenity",value:"Ivory Leatherette & Dual-Zone AC"}],highlights:[{category:"Ranchi Ceremonies",items:["Lalpur & Morabadi Baraats","Ring Ceremony & Vidaai Escort"]},{category:"Protocol & Punctuality",items:["30-Min Early Staging","Ribbon & Garland Ready"]},{category:"Signature Finish",items:["Taffeta White Gloss Polish","Low-Sill Bridal Entry"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:1500,extraKmRateInr:45,fuelIncluded:"Included within 80 km Ranchi city & Lalpur hub limit",chauffeurIncluded:"Uniformed ceremonial chauffeur (fuel & parking included)",floralDecorOptions:{included:"Fresh white jasmine & crimson rose bonnet spray with satin door ribbons",customizable:"Full orchid V-garland & custom couple nameplate via approved florist (at actuals)"},convoyPackage:{title:"The White Sedan Escort",composition:"White Honda Civic lead + 2 matching white sedans for family & groomsmen",startingRateInr:32e3,note:"Coordinated convoy timing, matching floral ribbons & Ranchi venue staging."}},realEvents:[{id:"hcw-ev-1",title:"Sunset Reception Staging",venue:"Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/honda-civic-white.jpg",caption:"Taffeta White 8th-gen Civic FD staged clean for an evening reception arrival."},{id:"hcw-ev-2",title:"Baraat Front Profile",venue:"Lalpur, Ranchi",kind:"photo",src:"/weddingrental/showcase/honda-civic-white-2.jpg",caption:"Crisp front-quarter profile ready for floral bonnet ribbons."},{id:"hcw-ev-3",title:"City Procession Reel",venue:"Main Road, Ranchi",kind:"clip",src:"/weddingrental/videos/honda-civic-white.mp4",caption:"White sedan cruising smoothly through city avenues for wedding arrival."}],carPng:"/weddingrental/cars/honda-civic-white.jpg",showcaseImg:"/weddingrental/showcase/honda-civic-white.jpg",galleryImages:["/weddingrental/showcase/honda-civic-white.jpg","/weddingrental/showcase/honda-civic-white-2.jpg","/weddingrental/showcase/honda-civic-white-3.jpg","/weddingrental/showcase/honda-civic-white-4.jpg"]},Db={slug:"mercedes-e-class-white",name:"Mercedes-Benz E-Class",category:"luxury",year:"2015",chauffeurTier:"Executive Ceremonial Chauffeur",decorStyle:"Ivory Rose & White Orchid Bonnet Spray",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹18,000 / 8 hrs",baseRateInr:18e3,coverage:"Ranchi, Hatia, Namkum, Patratu Valley",plateCode:"JH 01 WR 2120",badgeAccent:"POLAR WHITE W212",reviews:[{quote:"The Polar White E-Class looked timeless outside Radisson Blu Ranchi—our floral bonnet spray popped against the two-slat sport grille.",author:"Rohan & Ananya Verma · Kanke Road",rating:5},{quote:"Spotless cabin, punctual uniformed chauffeur, and a smooth, quiet ride for our daughter’s Vidaai from Chanakya BNR.",author:"Prakash Narayan Sinha · Morabadi",rating:5}],trailerQuoteWords:["POLAR","WHITE","CEREMONIAL","POISE"],description:"Facelifted W212 Mercedes-Benz E-Class finished in Polar White with panoramic sunroof, LED Intelligent Light System, and the signature two-slat sport grille. Tailored for Ranchi baraat processions, hotel portico arrivals, and serene Vidaai departures.",specs:[{label:"Powertrain",value:"2.1L Turbocharged Diesel · 7G-TRONIC"},{label:"Chauffeur",value:"Uniformed Ceremonial Specialist"},{label:"Garland Decor",value:"Ivory Rose & White Orchid Bonnet Spray"},{label:"Roof & Grille",value:"Electric Sunroof & Two-Slat Sport Grille"},{label:"Cabin Amenity",value:"Artico Tan/Black Lounge & 3-Zone Climate"}],highlights:[{category:"Preferred Ranchi Venues",items:["Radisson Blu Main Portico","Chanakya BNR & Capitol Hill"]},{category:"Bridal & Groom Comfort",items:["Wide-Opening Rear Doors","Plush Acoustic Cabin Isolation"]},{category:"Baraat & Vidaai Ready",items:["30-Min Early Venue Staging","Fresh Floral Ribbon Anchors"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:2500,extraKmRateInr:95,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Uniformed ceremonial chauffeur with protocol & umbrella escort",floralDecorOptions:{included:"Fresh ivory rose & white orchid bonnet spray with satin door ribbons",customizable:"Custom marigold-and-jasmine baraat garland or pastel floral theme (at actuals)"},convoyPackage:{title:"The White Executive Convoy",composition:"White Mercedes-Benz E-Class bridal lead + White Honda Civic & Toyota Innova Crysta family escorts",startingRateInr:36e3,note:"Coordinated all-white arrival across Ranchi venues with synchronized route timing."}},realEvents:[{id:"eclass-ev-1",title:"Grand Portico Arrival",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-e-class-white.jpg",caption:"Polar White W212 E-Class staged for a sunlit bridal portico arrival."},{id:"eclass-ev-2",title:"Afternoon Baraat Lineup",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-e-class-white-3.jpg",caption:"Sunroof & two-slat sport grille detailing ready for floral garland dressing."},{id:"eclass-ev-3",title:"Chauffeur Drive Reel",venue:"Patratu Valley Approach, Ranchi",kind:"clip",src:"/weddingrental/videos/mercedes-e-class-white.mp4",caption:"Smooth chauffeur-driven cruise reel from the Mercedes-Benz cockpit."}],carPng:"/weddingrental/cars/mercedes-e-class-white.jpg",showcaseImg:"/weddingrental/showcase/mercedes-e-class-white.jpg",galleryImages:["/weddingrental/showcase/mercedes-e-class-white.jpg","/weddingrental/showcase/mercedes-e-class-white-2.jpg","/weddingrental/showcase/mercedes-e-class-white-3.jpg"]},Mb={slug:"toyota-innova-crysta-white",name:"Toyota Innova Crysta (White)",category:"luxury",year:"2024",chauffeurTier:"Executive Family & Baraat Chauffeur",decorStyle:"Pearl Jasmine & Ivory Satin Ribbon",locationHub:"Kanke Road, Ranchi",seating:"7 Guests (Captain Seats)",rate:"₹14,500 / 8 hrs",baseRateInr:14500,coverage:"Ranchi, Patratu Valley, Ormanjhi, Namkum",plateCode:"JH 01 WR 0240",badgeAccent:"EXECUTIVE BARAAT MPV",reviews:[{quote:"Our elders and outstation guests travelled from Birsa Munda Airport to Chanakya BNR in total comfort — spotless Pearl White finish and punctual to the minute.",author:"Anirudh & Shreya Verma · Kanke Road",rating:5},{quote:"Plush captain seats kept everyone fresh through the entire Patratu Valley pre-wedding shoot and evening reception.",author:"Prashant Tiwary · Bariatu",rating:5}],trailerQuoteWords:["GRACE","FOR","EVERY","GUEST"],description:"Finished in Super White with a bold chrome-slat grille and silver roof rails, our Toyota Innova Crysta 2.4 Z is Ranchi’s most trusted luxury MPV for VIP family transfers, bridal party convoys, and airport-to-venue hospitality.",specs:[{label:"Powertrain",value:"2.4L Turbo Diesel · Smooth Highway Torque"},{label:"Seating Layout",value:"7-Seater with 2nd-Row Plush Captain Chairs"},{label:"Chauffeur",value:"Uniformed Ceremonial Route Specialist"},{label:"Garland Decor",value:"Fresh Jasmine & Ivory Satin Door Ribbons"},{label:"Cabin Amenity",value:"Dual-Zone Rear AC, Ambient Cabin & Chilled Water"}],highlights:[{category:"Ranchi Wedding Hospitality",items:["Birsa Munda Airport VIP Pickups","Chanakya BNR & Radisson Blu Convoy Support"]},{category:"Family Comfort & Space",items:["Wide-Opening Rear Doors for Lehengas","Generous Trousseau & Luggage Bay"]},{category:"Signature Finish",items:["Chrome-Slat Grille & Silver Roof Rails","Zero-Clutter Discreet Ceremonial Prep"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:1500,extraKmRateInr:32,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Uniformed executive wedding chauffeur (fuel & highway tolls within Ranchi included)",floralDecorOptions:{included:"Fresh pearl jasmine bonnet accent & ivory satin door ribbons",customizable:"Full marigold-rose garland or matching convoy ribbon set via approved florist (at actuals)"},convoyPackage:{title:"The Royal Family Escort Trio",composition:"3x Pearl White Toyota Innova Crysta 2.4 Z synchronized guest & family fleet",startingRateInr:39e3,note:"Coordinated airport-to-hotel shuttles and synchronized baraat arrival across Ranchi."}},realEvents:[{id:"ticw-ev-1",title:"VIP Family Convoy Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",caption:"Super White Innova Crysta 2.4 Z staged in front-quarter profile for bridal family arrival."},{id:"ticw-ev-2",title:"Side-Profile Ceremonial Lineup",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/toyota-innova-crysta-white-2.jpg",caption:"Silver roof rails, chrome beltline, and wide rear access ready for grand wedding attire."},{id:"ticw-ev-3",title:"Golden-Hour Convoy Rolling Clip",venue:"Patratu Valley & Kanke Road, Ranchi",kind:"clip",src:"/weddingrental/videos/toyota-innova-crysta-white.mp4",caption:"Smooth sunset rolling footage showcasing white luxury escort presence en route to the venue."}],carPng:"/weddingrental/cars/toyota-innova-crysta-white.jpg",showcaseImg:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",galleryImages:["/weddingrental/showcase/toyota-innova-crysta-white.jpg","/weddingrental/showcase/toyota-innova-crysta-white-2.jpg","/weddingrental/showcase/toyota-innova-crysta-white-3.jpg"]},_b={slug:"vintage-open-tourer-red",name:"1934 Crimson & Silver Open-Top Tourer",category:"vintage",year:"1934",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Crimson Rose, Ivory Satin & Brass-Lamp Garland",locationHub:"Kanke Road, Ranchi",seating:"3 Guests",rate:"₹65,000 / 6 hrs",baseRateInr:65e3,coverage:"Ranchi City, Morabadi, Kanke & Patratu Estates",plateCode:"JH 01 WR 1934",badgeAccent:"CRIMSON HERITAGE ROADSTER",reviews:[{quote:"The crimson coachwork, chrome radiator grille, and tan convertible top stole every frame of our Chanakya BNR baraat.",author:"Raghav & Ananya Verma · Kanke Road",rating:5},{quote:"Open-top sightlines made the groom’s entry unforgettable, and the wire-spoked wheels looked straight out of a 1930s film.",author:"Devendra Singh · Morabadi",rating:5}],trailerQuoteWords:["CRIMSON","CHROME","OPEN","GRANDEUR"],description:"Coachbuilt 1930s-era open-top vintage roadster finished in deep crimson red with brushed silver trim, a vertical chrome waterfall grille, whitewall wire-spoked wheels, and a tan folding soft top. Staged via flatbed for grand Ranchi baraat processions and golden-hour couple portraits.",specs:[{label:"Powertrain",value:"5.0L Straight-Eight Heritage Tourer"},{label:"Exterior",value:"Crimson Red & Silver Chrome Trim"},{label:"Soft Top",value:"Hand-Stitched Tan Canvas Canopy"},{label:"Garland Decor",value:"Fresh Crimson Rose & Ivory Silk Ribbon"},{label:"Transport",value:"Flatbed Staged to Venue Portico"}],highlights:[{category:"Coachwork Presence",items:["Crimson & Chrome Two-Tone Finish","Whitewall Wire-Spoked Wheels"]},{category:"Baraat Theatre",items:["Full Open-Top Canopy Sightlines","Dual Brass Trumpet Horns"]},{category:"Concierge Care",items:["Turbaned Heritage Chauffeur","Dedicated Mechanical Attendant"]}],packageBreakdown:{baseDurationKm:"6 hrs / 30 km (Local Baraat & Venue)",extraHourRateInr:1e4,extraKmRateInr:350,fuelIncluded:"Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)",chauffeurIncluded:"Turbaned heritage concours chauffeur + dedicated mechanical attendant",floralDecorOptions:{included:"Fresh crimson rose & marigold grille garland with paint-safe cotton ties",customizable:"Tan-and-ivory silk bonnet ribbons or rose-petal aisle staging (no adhesive tape on lacquer)"},convoyPackage:{title:"The Crimson Heritage & Modern Vidaai Pair",composition:"1934 Crimson & Silver Open-Top Tourer (baraat) + Mercedes-Benz E-Class (AC vidaai)",startingRateInr:112e3,note:"Combines open-top vintage baraat drama with whisper-quiet air-conditioned luxury for the late-night vidaai."}},realEvents:[{id:"votr-ev-1",title:"Crimson Roadster Baraat Staging",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",caption:"Bright crimson body and silver chrome grille staged 40 minutes early beneath the portico."},{id:"votr-ev-2",title:"Chrome Grille & Whitewall Detail",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/vintage-open-tourer-red-2.jpg",caption:"Polished twin headlamps and vintage radiator crest ready for pre-baraat couple portraits."},{id:"votr-ev-3",title:"Open-Top Convertible Entry Reel",venue:"Radisson Blu, Ranchi",kind:"clip",src:"/weddingrental/videos/vintage-open-tourer-red.mp4",caption:"Rolling open-top red convertible arrival clip for wedding highlight reels."}],carPng:"/weddingrental/cars/vintage-open-tourer-red.jpg",showcaseImg:"/weddingrental/showcase/vintage-open-tourer-red.jpg",galleryImages:["/weddingrental/showcase/vintage-open-tourer-red.jpg","/weddingrental/showcase/vintage-open-tourer-red-2.jpg","/weddingrental/showcase/vintage-open-tourer-red-3.jpg"]},zg=[Db,zb,Ob,Mb],Og=[_b],ft=[...zg,...Og];function kb(o){return ft.find(c=>c.slug===o)}function Hb(o){const c=ft.findIndex(d=>d.slug===o);return c===-1?ft[0]:ft[(c+1)%ft.length]}const Bb=[{label:"All Wedding Cars (5)",to:"/fleet",keywords:"fleet all cars luxury vintage collection"},{label:"Royal Luxury Fleet",to:"/fleet",keywords:"luxury modern chauffeur sedan mpv convertible"},{label:"Heritage Vintage Fleet",to:"/vintage",keywords:"vintage classic heritage retro baraat"},{label:"Vintage Tourer",to:"/fleet?brand=Open-Top%20Tourer",keywords:"vintage open top tourer crimson red roadster"},{label:"Mercedes-Benz",to:"/fleet?brand=Mercedes-Benz",keywords:"mercedes benz e-class white sedan"},{label:"Audi Cabriolet",to:"/fleet?brand=Audi",keywords:"audi a3 cabriolet red convertible"},{label:"Honda Civic",to:"/fleet?brand=Honda",keywords:"honda civic white sedan"},{label:"Toyota Innova Crysta",to:"/fleet?brand=Toyota",keywords:"toyota innova crysta white mpv"},{label:"Convoy & Decor",to:"/convoy",keywords:"convoy decor flowers ribbon baraat escort"}],Lb=["Vintage Tourer","Mercedes-Benz","Audi A3","Innova Crysta","Radisson Blu","Chanakya BNR"],Ub=({isOpen:o,onClose:c})=>{const[d,u]=x.useState(""),h=x.useRef(null);x.useEffect(()=>{if(!o)return;const v=document.body.style.overflow;document.body.style.overflow="hidden";const j=window.setTimeout(()=>{var E;(E=h.current)==null||E.focus()},180),z=E=>{E.key==="Escape"&&c()};return window.addEventListener("keydown",z),()=>{document.body.style.overflow=v,window.clearTimeout(j),window.removeEventListener("keydown",z)}},[o,c]);const m=d.trim().toLowerCase(),y=x.useMemo(()=>{if(!m)return{cars:[],collections:[],venues:[],faqs:[],total:0};const v=ft.filter(R=>[R.name,R.slug,R.category,R.year,R.locationHub,R.decorStyle,R.badgeAccent,R.description,R.rate,R.coverage].join(" ").toLowerCase().includes(m)),j=Bb.filter(R=>R.label.toLowerCase().includes(m)||R.keywords.toLowerCase().includes(m)),E=[...Lt.venues.map(R=>({label:R,meta:"Ranchi Flagship Venue",to:"/venues"})),{label:"Hotel Capitol Hill",meta:"Ranchi Venue",to:"/venues"},{label:"Gymkhana Club Ranchi",meta:"Ranchi Venue",to:"/venues"},{label:"Patratu Lake Resort",meta:"Destination Venue",to:"/venues"},...Bn.outstation.map(R=>({label:R,meta:"Outstation Coverage",to:"/events"}))].filter(R=>R.label.toLowerCase().includes(m)||R.meta.toLowerCase().includes(m)),p=Ii.filter(R=>R.question.toLowerCase().includes(m)||R.answer.toLowerCase().includes(m));return{cars:v,collections:j,venues:E,faqs:p,total:v.length+j.length+E.length+p.length}},[m]);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:`global-search wcr-global-search${o?" active":""}`,role:"dialog","aria-modal":"true","aria-label":"Global Fleet and Venue Search","aria-hidden":!o,children:[r.jsx("button",{type:"button",className:"close wcr-gs-close","aria-label":"Close search overlay",onClick:c,children:r.jsx(Na,{size:36,strokeWidth:1.6})}),r.jsxs("div",{className:`wrapper wcr-gs-inner${m?" match has-query":""}`,children:[r.jsxs("div",{className:"input-wrapper wcr-gs-input-row",children:[r.jsx(To,{size:26,strokeWidth:2,color:"#ffffff","aria-hidden":"true"}),r.jsx("input",{ref:h,type:"text",className:"wcr-gs-input",value:d,onChange:v=>u(v.target.value),placeholder:"Search fleet, marques, Ranchi venues, FAQ...","aria-label":"Search fleet, marques, Ranchi venues, and FAQ"}),d&&r.jsx("button",{type:"button",className:"clear wcr-gs-clear","aria-label":"Clear search query",onClick:()=>{var v;u(""),(v=h.current)==null||v.focus()},children:r.jsx(Na,{size:14,strokeWidth:2.4})})]}),!m&&r.jsx("div",{className:"wcr-gs-chips","aria-label":"Popular searches",children:Lb.map(v=>r.jsx("button",{type:"button",className:"wcr-gs-chip",onClick:()=>{var j;u(v),(j=h.current)==null||j.focus()},children:v},v))}),m&&r.jsx("div",{className:"results wcr-gs-results",children:y.total===0?r.jsxs("div",{style:{textAlign:"center",padding:"24px 0"},children:[r.jsxs("h4",{style:{color:"#133922",fontFamily:"'DINBoldCondensed', sans-serif",fontSize:"1.6rem",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"12px"},children:["No direct matches for “",d.trim(),"”"]}),r.jsx("p",{style:{color:"#ffffff",marginBottom:"24px"},children:"Explore our complete chauffeur-driven fleet or contact our Ranchi concierge directly."}),r.jsxs(ie,{to:"/fleet",className:"wcr-gs-link",onClick:c,style:{display:"inline-flex"},children:[r.jsx("strong",{children:"Browse Full Wedding Fleet"}),r.jsx("span",{children:"12 Luxury & Vintage Cars"})]})]}):r.jsxs(r.Fragment,{children:[y.cars.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsxs("h4",{children:["Wedding Fleet (",y.cars.length,")"]}),r.jsx("ul",{className:"wcr-gs-list",children:y.cars.map(v=>r.jsx("li",{children:r.jsxs(ie,{to:`/car/${v.slug}`,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:v.name}),r.jsxs("span",{children:[v.year," · ",v.rate]})]})},v.slug))})]}),y.collections.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Collections & Marques"}),r.jsx("ul",{className:"wcr-gs-list",children:y.collections.map(v=>r.jsx("li",{children:r.jsxs(ie,{to:v.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:v.label}),r.jsx("span",{children:"Explore Collection"})]})},v.label))})]}),y.venues.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Ranchi Venues & Coverage"}),r.jsx("ul",{className:"wcr-gs-list",children:y.venues.map(v=>r.jsx("li",{children:r.jsxs(ie,{to:v.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:v.label}),r.jsx("span",{children:v.meta})]})},`${v.label}-${v.meta}`))})]}),y.faqs.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"FAQ & Policies"}),r.jsx("ul",{className:"wcr-gs-list",children:y.faqs.map(v=>r.jsx("li",{children:r.jsxs(ie,{to:"/faq",className:"wcr-gs-link",onClick:c,style:{maxWidth:"340px"},children:[r.jsx("strong",{children:v.question}),r.jsx("span",{children:"Read full policy answer"})]})},v.id))})]})]})})]})]})]})},wa="/weddingrental/",xt={company:"WEDDING CAR RENTAL RANCHI",address:"Kanke Road, Ranchi 834008, Jharkhand",phone:"+91 93342 24111",phoneHref:"tel:+919334224111",email:"concierge@weddingcarranchi.in",regNote:"EST. 2002 · 1,400+ WEDDINGS",hoursWeekday:"Mon – Sun: 08:00 – 21:00",hoursPeak:"Peak Lagan Season: 24/7 Dispatch",hoursNote:"Advance showroom viewings at Kanke Road by appointment."},Xp=[{name:"Vintage Tourer",brandFilter:"Open-Top Tourer",subtitle:"1934 Crimson & Silver Roadster"},{name:"Mercedes-Benz",brandFilter:"Mercedes-Benz",subtitle:"E-Class Polar White"},{name:"Audi",brandFilter:"Audi",subtitle:"A3 Cabriolet Misano Red"},{name:"Honda",brandFilter:"Honda",subtitle:"Civic Taffeta White"},{name:"Toyota",brandFilter:"Toyota",subtitle:"Innova Crysta White"}],Qp=[{src:`${wa}showcase/vintage-open-tourer-red.jpg`,title:"Crimson Heritage Baraat",subtitle:"1934 Open-Top Tourer · Chanakya BNR"},{src:`${wa}showcase/mercedes-e-class-white.jpg`,title:"Polar White Executive Poise",subtitle:"Mercedes-Benz E-Class · Radisson Blu"},{src:`${wa}showcase/audi-a3-cabriolet-red.jpg`,title:"Open-Sky Evening Theatre",subtitle:"Misano Red A3 Cabriolet · Patratu Valley"},{src:`${wa}showcase/honda-civic-white.jpg`,title:"Crisp Ceremonial Arrivals",subtitle:"Taffeta White Civic · Capitol Hill"},{src:`${wa}showcase/toyota-innova-crysta-white.jpg`,title:"VIP Family & Elder Comfort",subtitle:"Super White Innova Crysta · Kanke Road"}],Dg=[{name:"Radisson Blu Ranchi",category:"Preferred Venue",description:"Synchronized porte-cochère staging and valet coordination for 400+ guest receptions.",slug:"radisson-blu-ranchi"},{name:"Chanakya BNR Hotel",category:"Preferred Venue",description:"Heritage driveway choreography for Mercedes-Benz, Audi Cabriolet, and vintage open-top baraats.",slug:"chanakya-bnr-hotel"},{name:"Capitol Hill",category:"Preferred Venue",description:"Timed evening arrivals beneath the main portico with discreet waiting bays for standby units.",slug:"capitol-hill"},{name:"Kanke Road Estates",category:"Private Estates",description:"Direct dispatch from our flagship Kanke Road garage to Jade Square and private farmhouse lawns.",slug:"kanke-road-estates"},{name:"Morabadi Ground",category:"Grand Lawns",description:"Full multi-car convoy pacing and route-pilot escort across Ranchi’s largest wedding venues.",slug:"morabadi-ground"},{name:"Chauffeur Atelier",category:"Service Division",description:"In-house grooming and ceremonial etiquette academy for tuxedoed and turbaned protocol drivers.",slug:"chauffeur-atelier"},{name:"Floral & Ribbon Studio",category:"Service Division",description:"Paint-safe orchid, jasmine, and marigold bonnet styling using cotton ties and padded mounts.",slug:"floral-ribbon-studio"},{name:"Standby Backup Unit",category:"Service Division",description:"Dedicated peak-lagan reserve vehicle stationed in Ranchi so no muhurat window is ever missed.",slug:"standby-backup-unit"},{name:"Outstation Concierge",category:"Service Division",description:"Transparent highway dispatch and flatbed vintage transport to Jamshedpur, Dhanbad, and Bokaro.",slug:"outstation-concierge"},{name:"Heritage Restoration",category:"Service Division",description:"Concours-level mechanical care, brass polishing, and pre-event cooling checks for classics.",slug:"heritage-restoration"},{name:"Baraat Escort Fleet",category:"Service Division",description:"Matched Mercedes-Benz, Honda Civic, and Toyota Innova Crysta support vehicles coordinated with band timing.",slug:"baraat-escort-fleet"},{name:"VIP Airport Transfers",category:"Service Division",description:"Birsa Munda Airport tarmac-to-hotel pickups for bridal families, dignitaries, and outstation guests.",slug:"vip-airport-transfers"}],Au=[{id:"story-chanakya-vintage",year:"2025",title:"Crimson Chrome Arrival Beneath the Portico",venue:"Chanakya BNR Hotel, Ranchi",carName:"1934 Crimson & Silver Open-Top Tourer",excerpt:"Dressed in fresh crimson roses and ivory satin, our open-top vintage roadster arrived 40 minutes early for Raghav and Ananya’s twilight baraat.",image:`${wa}showcase/vintage-open-tourer-red.jpg`},{id:"story-patratu-a3",year:"2025",title:"Open-Sky Sunset Over the Patratu Ridge",venue:"Patratu Lake Resort",carName:"Audi A3 Cabriolet (Misano Red)",excerpt:"With the acoustic soft top folded down, the Misano Red A3 Cabriolet glided along Patratu Valley for golden-hour couple portraits.",image:`${wa}showcase/audi-a3-cabriolet-red.jpg`},{id:"story-radisson-eclass",year:"2024",title:"Polar White Poise at Radisson Blu",venue:"Radisson Blu, Ranchi",carName:"Mercedes-Benz E-Class",excerpt:"Finished in Polar White with fresh orchid bonnet sprays, the W212 E-Class anchored a serene midnight Vidaai from the main portico.",image:`${wa}showcase/mercedes-e-class-white.jpg`},{id:"story-capitol-civic",year:"2024",title:"Crisp Taffeta White Reception Arrival",venue:"Hotel Capitol Hill, Ranchi",carName:"Honda Civic (White)",excerpt:"Paired with fresh mogra garlands and a uniformed ceremonial driver, our Taffeta White Civic delivered effortless Lalpur-to-Main Road poise.",image:`${wa}showcase/honda-civic-white.jpg`},{id:"story-kanke-innova",year:"2024",title:"VIP Family & Elder Comfort on Kanke Road",venue:"Kanke Road Estates, Ranchi",carName:"Toyota Innova Crysta (White)",excerpt:"Captain-chair comfort and coordinated airport-to-estate shuttles kept parents and outstation elders fresh through every wedding ritual.",image:`${wa}showcase/toyota-innova-crysta-white.jpg`}],Mg=({car:o,className:c=""})=>{const d=o.badgeAccent||(o.category==="luxury"?"Royal Luxury":"Heritage Vintage");return r.jsx("article",{className:`car-card ${c}`.trim(),children:r.jsxs(ie,{to:`/car/${o.slug}`,className:"wrapper",style:{display:"block",textDecoration:"none",background:"#f2eee7",color:"#133922",boxShadow:"0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"},children:[r.jsx("div",{className:"image",style:{position:"relative",paddingBottom:"66%",overflow:"hidden",backgroundColor:"#dad6cc"},children:r.jsx("img",{src:o.showcaseImg,alt:`${o.name} — chauffeur-driven wedding car in Ranchi`,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}})}),r.jsxs("div",{className:"info",style:{padding:"22px 20px 28px",textAlign:"center",textTransform:"uppercase"},children:[r.jsx("h4",{className:"make-model",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"clamp(1.02rem, 1.25vw, 1.22rem)",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",margin:"0 0 6px",textWrap:"balance"},children:o.name}),r.jsx("h4",{className:"variant",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"0.96rem",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",minHeight:"15px",margin:0,opacity:.85},children:d}),r.jsxs("div",{className:"misc",style:{padding:"16px 0 18px",fontFamily:"DINLight, sans-serif",fontSize:"0.92rem",lineHeight:"1.3em",letterSpacing:"0.04em",color:"#133922"},children:[o.year," · ",o.packageBreakdown.baseDurationKm]}),r.jsx("div",{className:"price",children:r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.56rem",lineHeight:"0.95em",letterSpacing:"1px",color:"#7C5F25",margin:0},children:o.rate})})]})]})})},qb=["Kanke Road, Ranchi","Morabadi, Ranchi","Radisson Blu Ranchi","Chanakya BNR Hotel","Hotel Capitol Hill","Gymkhana Club Ranchi","Patratu Lake Resort","Bariatu, Ranchi","Doranda, Ranchi","Lalpur, Ranchi","Hinoo, Ranchi",...Bn.outstation];function Kp(o){if(!o)return ft[0].name;const c=o.trim().toLowerCase(),d=ft.find(u=>u.name.toLowerCase()===c||u.slug.toLowerCase()===c);return d?d.name:ft[0].name}function Vb(o){const c=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o.trim());if(!c)return null;const d=Number(c[1]),u=Number(c[2]),h=Number(c[3]);if(u<1||u>12||h<1||h>31)return null;const m=new Date(d,u-1,h);return m.getFullYear()!==d||m.getMonth()!==u-1||m.getDate()!==h?null:m}function Zp(o){const c=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o.trim());return c?`${c[3]}/${c[2]}/${c[1]}`:o}const ia=({preselectedCar:o,id:c})=>{const d=x.useMemo(()=>{const Q=new Date;return new Date(Q.getFullYear(),Q.getMonth(),Q.getDate())},[]),u=x.useMemo(()=>{const Q=d.getFullYear(),le=String(d.getMonth()+1).padStart(2,"0"),ve=String(d.getDate()).padStart(2,"0");return`${Q}-${le}-${ve}`},[d]),[h,m]=x.useState(""),[y,v]=x.useState(""),[j,z]=x.useState(()=>Kp(o)),[E,p]=x.useState(""),[R,V]=x.useState(!0),[D,k]=x.useState({}),[H,I]=x.useState(null),$=x.useRef(null),B=x.useRef(null),[G,ae]=x.useState(!1),[xe,U]=x.useState(!1);x.useEffect(()=>{o&&z(Kp(o))},[o]),x.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){ae(!0),U(!0);return}const le=new IntersectionObserver(ve=>{ve.forEach(Ue=>{Ue.isIntersecting&&(Ue.target===$.current?(ae(!0),le.unobserve(Ue.target)):Ue.target===B.current&&(U(!0),le.unobserve(Ue.target)))})},{threshold:.14});return $.current&&le.observe($.current),B.current&&le.observe(B.current),()=>le.disconnect()},[]);const Z=()=>{const Q={},le=Vb(h);return h.trim()?le?le<d&&(Q.weddingDate="Please choose today or a future wedding date."):Q.weddingDate="Please choose a valid wedding date.":Q.weddingDate="Please select your wedding date.",y.trim().length<2&&(Q.pickupArea="Please enter pickup area or Ranchi venue."),E.replace(/\D/g,"").length<10&&(Q.phone="Enter a valid 10-digit phone or WhatsApp number."),R||(Q.consent="Please confirm consent so our concierge can contact you."),Q},fe=Q=>{Q.preventDefault();const le=Z();if(k(le),Object.keys(le).length>0){I(null);return}const ve=Zp(h),Ue=In(j,ve),Je=encodeURIComponent(` | Pickup: ${y.trim()} | Phone: ${E.trim()}`),ze=`${Ue}${Je}`;I(ze)};return r.jsxs("section",{id:c,className:"page-bottom wcr-contact-band",style:{padding:"95px 0 60px",backgroundColor:"#152a16",color:"#ffffff",overflowX:"clip"},children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"wcr-cb-container",children:[r.jsxs("div",{ref:$,className:`contact-info wcr-cb-info mg-slide-left${G?" is-visible":""}`,children:[r.jsx("h2",{children:"CONTACT US"}),r.jsxs("p",{className:"wcr-cb-intro",children:["Reserve a chauffeur-driven luxury flagship or heritage vintage classic for your baraat, reception, or pre-wedding shoot across Ranchi and Jharkhand. Peak lagan dates fill"," ","early."]}),r.jsxs("div",{className:"contact",children:[r.jsx("h4",{children:"WEDDING CAR RENTAL RANCHI"}),r.jsxs("ul",{className:"icons wcr-cb-icons",children:[r.jsxs("li",{className:"address",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Pu,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{className:"phone",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Ro,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"tel:+919334224111",children:"+91 93342 24111"})]}),r.jsxs("li",{className:"email",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(_o,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Cg,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:Lt.title})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(nb,{size:20,strokeWidth:1.8})}),r.jsxs("span",{children:["Service: Ranchi & All"," ","Jharkhand"]})]})]})]})]}),r.jsxs("div",{ref:B,className:`form-wrapper mg-slide-right${xe?" is-visible":""}`,children:[r.jsx("h2",{style:{marginBottom:"22px"},children:"CHECK AVAILABILITY"}),r.jsxs("form",{onSubmit:fe,noValidate:!0,children:[r.jsxs("div",{className:`field wcr-cb-field${D.weddingDate?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-date",className:"wcr-cb-label",children:"Wedding Date"}),r.jsx("input",{id:"wcr-inquiry-date",type:"date",min:u,autoComplete:"off",className:"wcr-cb-input",value:h,onChange:Q=>{m(Q.target.value),D.weddingDate&&k(le=>({...le,weddingDate:""}))},"aria-invalid":!!D.weddingDate,required:!0}),D.weddingDate&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.weddingDate})]}),r.jsxs("div",{className:`field wcr-cb-field${D.pickupArea?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-venue",className:"wcr-cb-label",children:"Pickup Area / Venue"}),r.jsx("input",{id:"wcr-inquiry-venue",type:"text",list:"wcr-ranchi-venues",className:"wcr-cb-input",placeholder:"e.g. Radisson Blu, Chanakya BNR, Kanke Road",value:y,onChange:Q=>{v(Q.target.value),D.pickupArea&&k(le=>({...le,pickupArea:""}))},"aria-invalid":!!D.pickupArea,required:!0}),r.jsx("datalist",{id:"wcr-ranchi-venues",children:qb.map(Q=>r.jsx("option",{value:Q},Q))}),D.pickupArea&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.pickupArea})]}),r.jsxs("div",{className:"field wcr-cb-field",children:[r.jsx("label",{htmlFor:"wcr-inquiry-car",className:"wcr-cb-label",children:"Selected Car"}),r.jsxs("select",{id:"wcr-inquiry-car",className:"wcr-cb-select",value:j,onChange:Q=>z(Q.target.value),children:[r.jsx("optgroup",{label:"Royal Luxury Fleet",children:zg.map(Q=>r.jsxs("option",{value:Q.name,children:[Q.name," — ",Q.rate]},Q.slug))}),r.jsx("optgroup",{label:"Heritage Vintage Fleet",children:Og.map(Q=>r.jsxs("option",{value:Q.name,children:[Q.name," — ",Q.rate]},Q.slug))})]})]}),r.jsxs("div",{className:`field wcr-cb-field${D.phone?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-phone",className:"wcr-cb-label",children:"Phone / WhatsApp Number"}),r.jsx("input",{id:"wcr-inquiry-phone",type:"tel",inputMode:"tel",autoComplete:"tel",className:"wcr-cb-input",placeholder:"+91 93342 XXXXX",value:E,onChange:Q=>{p(Q.target.value),D.phone&&k(le=>({...le,phone:""}))},"aria-invalid":!!D.phone,required:!0}),D.phone&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.phone})]}),r.jsxs("fieldset",{name:"interestgroup_field",className:"wcr-cb-consent",children:[r.jsxs("label",{htmlFor:"wcr-inquiry-consent",children:[r.jsx("input",{id:"wcr-inquiry-consent",type:"checkbox",checked:R,onChange:Q=>{V(Q.target.checked),D.consent&&k(le=>({...le,consent:""}))}}),r.jsx("span",{children:"Yes, please contact me regarding availability."})]}),D.consent&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:D.consent})]}),r.jsx("div",{className:"submit wcr-cb-actions",children:r.jsxs("button",{type:"submit",className:"button stroke gold wcr-cb-submit",children:["CHECK AVAILABILITY",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]}),H&&r.jsxs("div",{className:"wcr-cb-success",role:"status","aria-live":"polite",children:[r.jsxs("div",{className:"wcr-cb-success-head",children:[r.jsx(q1,{size:20}),r.jsx("span",{children:"Availability Request Ready"})]}),r.jsxs("p",{style:{margin:0,fontSize:"0.92rem",color:"rgba(255,255,255,0.9)",textWrap:"pretty"},children:[j," for ",r.jsx("strong",{children:Zp(h)})," at"," ",r.jsx("strong",{children:y.trim()}),". Tap below to send directly to our Ranchi WhatsApp concierge for instant"," ","confirmation."]}),r.jsx("div",{children:r.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{display:"inline-flex",alignItems:"center",gap:"8px"},children:["SEND ON WHATSAPP",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})]})]})]})},Yb="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",Ib="/weddingrental/logo/wcr-ranchi-heritage-atelier-mark-burgundy.svg",Gb=[{label:"PRIVACY POLICY",to:"/legal/privacy"},{label:"CONSENT",to:"/legal/consent"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"HERITAGE",to:"/about"},{label:"TERMS & POLICIES",to:"/legal/terms"},{label:"SITEMAP",to:"/legal/sitemap"}],Xb=["UPI","BANK TRANSFER","CASH","VISA / MASTERCARD"],ra=()=>{const o=In("Royal Wedding Fleet");return r.jsxs("footer",{className:"wcr-footer",style:{backgroundColor:"#152a16",position:"relative",overflow:"hidden",color:"#ffffff"},children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"top wcr-ft-top",children:[r.jsx("div",{className:"logo-wrapper wcr-ft-logo",children:r.jsx(ie,{to:"/","aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Yb,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("nav",{className:"wcr-ft-nav","aria-label":"Footer navigation",children:r.jsx("ul",{children:Gb.map(c=>r.jsx("li",{children:r.jsx(ie,{to:c.to,children:c.label})},c.to))})}),r.jsx("div",{className:"wcr-ft-payments","aria-label":"Accepted payment methods",children:Xb.map(c=>r.jsx("span",{className:"wcr-ft-payment-badge",children:c},c))})]}),r.jsx("div",{className:"wcr-ft-divider","aria-hidden":"true"}),r.jsxs("div",{className:"bottom wcr-ft-bottom",children:[r.jsxs("div",{className:"left wcr-ft-left",children:[r.jsx("h4",{children:"STAY UPDATED"}),r.jsxs("ul",{className:"icons wcr-ft-socials",children:[r.jsx("li",{children:r.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:r.jsx(P1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://facebook.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",children:r.jsx(X1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://youtube.com",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:r.jsx(Sb,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer","aria-label":"WhatsApp Concierge",children:r.jsx(ko,{size:22,strokeWidth:1.7})})})]}),r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"WHATSAPP CONCIERGE"})]}),r.jsxs("div",{className:"right wcr-ft-right wcr-ft-hours",children:[r.jsx("h4",{children:"OPENING HOURS"}),r.jsxs("p",{children:[r.jsx("strong",{children:"Mon – Sun:"})," 08:00 – 21:00"]}),r.jsxs("p",{children:[r.jsx("strong",{children:"Peak Lagan Season:"})," 24/7"," ","Dispatch"]}),r.jsxs("p",{className:"wcr-ft-hours-note",children:["Advance showroom viewings at Kanke Road, Ranchi by"," ","appointment."]}),r.jsx("div",{className:"links",style:{marginTop:"20px"},children:r.jsxs(ie,{to:"/legal/hours",style:{color:"#c2a05b",fontFamily:"'DINCondensed', sans-serif",fontSize:"1.05rem",letterSpacing:"1px",textTransform:"uppercase",textDecoration:"none",borderBottom:"1px solid rgba(194,160,91,0.55)",paddingBottom:"2px"},children:["View Dispatch & Showroom"," ","Hours"]})})]})]}),r.jsx("div",{className:"wcr-ft-watermark-wrap","aria-hidden":"true",style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:1},children:r.jsx("img",{src:Ib,alt:"",className:"wcr-ft-watermark"})}),r.jsxs("div",{className:"wcr-ft-copyright",children:["© ",new Date().getFullYear()," Wedding Car Rental Ranchi · Operating in Ranchi Since"," ","2002"]})]})},Vi=[{src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",title:"1934 Crimson & Silver Open-Top Tourer",subtitle:"Crimson Heritage Roadster · Chanakya BNR & Kanke Road",slug:"vintage-open-tourer-red"},{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",title:"Mercedes-Benz E-Class",subtitle:"Polar White W212 · Chauffeur-Driven in Ranchi",slug:"mercedes-e-class-white"},{src:"/weddingrental/showcase/audi-a3-cabriolet-red.jpg",title:"Audi A3 Cabriolet (Misano Red)",subtitle:"Open-Top Convertible · Patratu Valley & Morabadi",slug:"audi-a3-cabriolet-red"},{src:"/weddingrental/showcase/honda-civic-white.jpg",title:"Honda Civic (White)",subtitle:"Taffeta White Sunroof Sedan · Lalpur & Capitol Hill",slug:"honda-civic-white"},{src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",title:"Toyota Innova Crysta (White)",subtitle:"7-Seater Captain Chair MPV · VIP Family Escort",slug:"toyota-innova-crysta-white"}];function Fp(o){return o>=1200?4:o>=768?2:1}function $p(o){return o>=1200?5:o>=768?3:2}function pl(o){return o.trim().replace(/\s+(\S+)$/," $1")}function Jp(o){return o.length<=1?o.join(""):o.length===2?`${o[0]} and ${o[1]}`:`${o.slice(0,-1).join(", ")}, and ${o[o.length-1]}`}function Qb(){const[o,c]=x.useState(!1);return x.useEffect(()=>{var h;if(typeof window>"u"||!window.matchMedia)return;const d=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>c(d.matches);return u(),(h=d.addEventListener)==null||h.call(d,"change",u),()=>{var m;return(m=d.removeEventListener)==null?void 0:m.call(d,"change",u)}},[]),o}const Kb=()=>{const o=Qb(),c=x.useRef(null);x.useEffect(()=>{const L=c.current;if(!L)return;const Y=Array.from(L.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(Y.length===0)return;if(o||typeof IntersectionObserver>"u"){Y.forEach(Qe=>Qe.classList.add("is-visible"));return}const Ee=new IntersectionObserver(Qe=>{Qe.forEach(Pe=>{Pe.isIntersecting&&(Pe.target.classList.add("is-visible"),Ee.unobserve(Pe.target))})},{threshold:.14});return Y.forEach(Qe=>Ee.observe(Qe)),()=>Ee.disconnect()},[o]);const[d,u]=x.useState(0),[h,m]=x.useState(!0),y=x.useRef(null),v=x.useRef(null);x.useEffect(()=>{if(o)return;const L=window.setInterval(()=>{u(Y=>(Y+1)%Vi.length)},6e3);return()=>window.clearInterval(L)},[o]),x.useEffect(()=>{const L=()=>{var Ee;const Y=((Ee=y.current)==null?void 0:Ee.offsetHeight)??window.innerHeight;m(window.scrollY<Y*.55)};return L(),window.addEventListener("scroll",L,{passive:!0}),()=>window.removeEventListener("scroll",L)},[]);const j=()=>{var L;(L=v.current)==null||L.scrollIntoView({behavior:o?"auto":"smooth",block:"start"})},[z,E]=x.useState(()=>typeof window>"u"?5:$p(window.innerWidth)),[p,R]=x.useState(0),V=x.useRef(null),D=L=>{const Y=L.touches[0];Y&&(V.current={x:Y.clientX,y:Y.clientY})},k=(L,Y,Ee,Qe)=>{const Pe=V.current;V.current=null;const w=L.changedTouches[0];if(!Pe||!w)return;const q=w.clientX-Pe.x,ee=w.clientY-Pe.y;Math.abs(q)>40&&Math.abs(q)>Math.abs(ee)*1.2&&(q<0&&Y<Ee-1?Qe(W=>Math.min(Ee-1,W+1)):q>0&&Y>0&&Qe(W=>Math.max(0,W-1)))},H=x.useMemo(()=>{const L=[];for(let Y=0;Y<Xp.length;Y+=z)L.push(Xp.slice(Y,Y+z));return L},[z]);x.useEffect(()=>{R(L=>Math.min(L,Math.max(0,H.length-1)))},[H.length]);const[I,$]=x.useState(!1),[B,G]=x.useState(!1),[ae,xe]=x.useState(0),[U,Z]=x.useState(0),fe=x.useMemo(()=>Qp.length>0?Qp:Vi.map(L=>({src:L.src,title:L.title,subtitle:L.subtitle})),[]),Q=x.useCallback(()=>{$(!1),G(!1),Z(0)},[]),le=x.useCallback(L=>{xe(Y=>(Y+L+fe.length)%fe.length),Z(0)},[fe.length]);x.useEffect(()=>{if(!I||B||o)return;const L=5e3,Y=50,Ee=window.setInterval(()=>{Z(Qe=>{const Pe=Qe+Y/L*100;return Pe>=100?(xe(w=>(w+1)%fe.length),0):Pe})},Y);return()=>window.clearInterval(Ee)},[I,B,o,fe.length]),x.useEffect(()=>{if(!I)return;const L=Y=>{Y.key==="Escape"&&Q(),Y.key==="ArrowRight"&&le(1),Y.key==="ArrowLeft"&&le(-1)};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[I,Q,le]);const[ve,Ue]=x.useState(()=>typeof window>"u"?4:Fp(window.innerWidth)),[Je,ze]=x.useState(0);x.useEffect(()=>{const L=()=>{Ue(Fp(window.innerWidth)),E($p(window.innerWidth))};return window.addEventListener("resize",L,{passive:!0}),()=>window.removeEventListener("resize",L)},[]);const X=x.useMemo(()=>{const L=[];for(let Y=0;Y<ft.length;Y+=ve)L.push(ft.slice(Y,Y+ve));return L},[ve]);x.useEffect(()=>{ze(L=>Math.min(L,Math.max(0,X.length-1)))},[X.length]);const ne=Vi[d],re=fe[ae];return r.jsxs("main",{ref:c,className:"mg-home-page",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{ref:y,className:"hero mg-home-hero","aria-label":"Flagship wedding fleet showcase",children:[Vi.map((L,Y)=>r.jsx("div",{className:`mg-home-hero-slide${Y===d?" is-active":""}`,"aria-hidden":Y!==d,children:r.jsx("img",{src:L.src,alt:`${L.title} — ${L.subtitle}`,className:Y===d&&!o?"animate-kb":"",loading:Y===0?"eager":"lazy"})},L.slug)),r.jsx("div",{className:"mg-home-hero-overlay"}),r.jsx("div",{className:"mg-home-hero-caption",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-hero-caption-inner",children:[r.jsxs("div",{children:[r.jsx("p",{className:"mg-home-hero-eyebrow",children:pl(`${Lt.title} · Chauffeur-Driven`)}),r.jsx("h1",{className:"mg-home-hero-title",children:pl(ne.title)}),r.jsx("p",{className:"mg-home-hero-sub",children:pl(ne.subtitle)})]}),r.jsx("div",{className:"mg-home-hero-cta",children:r.jsxs(ie,{to:`/car/${ne.slug}`,className:"button stroke gold w200",children:["VIEW VEHICLE",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})}),r.jsx("div",{className:"mg-home-hero-dots",role:"tablist","aria-label":"Hero showcase slides",children:Vi.map((L,Y)=>r.jsx("button",{type:"button",role:"tab","aria-selected":Y===d,"aria-label":`Show ${L.title}`,className:`mg-home-hero-dot${Y===d?" is-active":""}`,onClick:()=>u(Y)},L.slug))})]})})}),r.jsxs("button",{id:"scroll-indicator",type:"button",onClick:j,"aria-label":"Scroll to fleet marques",className:`mg-home-scroll-btn${h?"":" is-hidden"}`,children:[r.jsx("span",{children:"SCROLL"}),r.jsx("div",{className:"indicator-wrapper","aria-hidden":"true",children:r.jsx("div",{className:"indicator"})})]})]}),r.jsx("section",{id:"marque-strip",ref:v,className:"partner-grid beige mg-home-marques","aria-label":"Fleet marques",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-marque-bar",children:[r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-prev",onClick:()=>R(L=>Math.max(0,L-1)),disabled:p===0,"aria-label":"Previous fleet marques",children:r.jsx(Ru,{size:24,strokeWidth:2.25})}),r.jsx("div",{className:"mg-home-marque-viewport",onTouchStart:D,onTouchEnd:L=>k(L,p,H.length,R),children:r.jsx("div",{className:"mg-home-marque-track",style:{transform:`translateX(-${p*100}%)`},children:H.map((L,Y)=>r.jsx("div",{className:"mg-home-marque-page",children:L.map(Ee=>r.jsx(ie,{to:`/fleet?brand=${encodeURIComponent(Ee.brandFilter)}`,className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{className:"mg-marque-title",children:Ee.name}),r.jsx("span",{className:"mg-marque-subtitle",children:pl(Ee.subtitle)})]})},Ee.name))},`marque-page-${Y}`))})}),r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-next",onClick:()=>R(L=>Math.min(H.length-1,L+1)),disabled:p>=H.length-1,"aria-label":"Next fleet marques",children:r.jsx(Yi,{size:24,strokeWidth:2.25})})]})})}),r.jsx("section",{className:"one-column beige",style:{background:"#ebe7de",paddingTop:"72px",paddingBottom:"26px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textWrap:"balance"},children:"WATCH THE STORY OF OUR ROYAL FLEET"})})})}),r.jsx("section",{className:"video-inline bg-sand",style:{background:"#ebe7de",padding:"24px 0 80px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"video mg-home-reel-frame mg-slide-right",children:I?r.jsxs("div",{style:{position:"absolute",inset:0,background:"#152a16"},children:[fe.map((L,Y)=>r.jsx("img",{src:L.src,alt:L.title,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:Y===ae?1:0,transition:"opacity 0.7s ease",transform:Y===ae&&!B&&!o?"scale(1.04)":"scale(1)"}},`${L.src}-${Y}`)),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.55) 0%, rgba(21,42,22,0.12) 45%, rgba(21,42,22,0.82) 100%)",pointerEvents:"none"}}),r.jsxs("div",{style:{position:"absolute",top:"20px",left:"24px",right:"24px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:4},children:[r.jsxs("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.2em",color:"#c2a05b",textTransform:"uppercase"},children:["FRAME ",String(ae+1).padStart(2,"0")," /"," ",String(fe.length).padStart(2,"0")]}),r.jsx("button",{type:"button",onClick:Q,"aria-label":"Close showcase reel",style:{width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(194,160,91,0.75)",background:"rgba(21,42,22,0.75)",color:"#ffffff",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:r.jsx(Na,{size:20})})]}),r.jsxs("div",{style:{position:"absolute",left:"24px",right:"24px",bottom:"22px",zIndex:4},children:[r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:"16px",marginBottom:"14px"},children:[r.jsxs("div",{children:[r.jsx("h3",{style:{fontFamily:"DINCondensed, sans-serif",color:"#ffffff",letterSpacing:"0.18rem",textTransform:"uppercase",margin:"0 0 6px",fontSize:"clamp(1.5rem, 3vw, 2.3rem)",textWrap:"balance"},children:pl(re.title)}),r.jsx("p",{style:{fontFamily:"DINLight, sans-serif",color:"rgba(255,255,255,0.88)",margin:0,fontSize:"0.95rem",textWrap:"pretty"},children:pl(re.subtitle)})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>le(-1),"aria-label":"Previous reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:r.jsx(Ru,{size:20,strokeWidth:2.25})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>G(L=>!L),"aria-label":B?"Resume showcase reel":"Pause showcase reel",style:{color:"#152a16",background:"#c2a05b",borderColor:"#c2a05b"},children:B?r.jsx(Vu,{size:18,fill:"#152a16"}):r.jsx(Rg,{size:18})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>le(1),"aria-label":"Next reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:r.jsx(Yi,{size:20,strokeWidth:2.25})})]})]}),r.jsx("div",{style:{display:"flex",gap:"6px"},children:fe.map((L,Y)=>r.jsx("button",{type:"button","aria-label":`Jump to frame ${Y+1}: ${L.title}`,onClick:()=>{xe(Y),Z(0)},style:{flex:1,height:"3px",border:"none",padding:0,background:"rgba(255,255,255,0.28)",cursor:"pointer",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,background:"#c2a05b",transformOrigin:"left",transform:Y<ae?"scaleX(1)":Y===ae?`scaleX(${Math.min(1,U/100)})`:"scaleX(0)",transition:Y===ae?"transform 0.05s linear":"none"}})},`prog-${L.title}-${Y}`))})]})]}):r.jsxs("div",{className:"controls active",style:{position:"absolute",inset:0,display:"flex",justifyContent:"center",alignItems:"center"},children:[r.jsx("div",{className:"poster",style:{position:"absolute",inset:0,backgroundImage:"url(/weddingrental/showcase/vintage-open-tourer-red.jpg)",backgroundPosition:"50%",backgroundRepeat:"no-repeat",backgroundSize:"cover"}}),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.18) 0%, rgba(21,42,22,0.48) 100%)"}}),r.jsx("button",{type:"button",className:"mg-home-reel-play",onClick:()=>{xe(0),Z(0),G(!1),$(!0)},"aria-label":"Play royal fleet showcase reel",children:r.jsx(Vu,{size:34,fill:"#ffffff",stroke:"#ffffff",style:{marginLeft:"4px"}})}),r.jsxs("div",{style:{position:"absolute",bottom:"24px",left:"28px",right:"28px",display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:"10px 28px",textAlign:"center",color:"#ffffff",zIndex:2},children:[r.jsx("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"#c2a05b",textWrap:"pretty"},children:pl(Lt.weddingsServed)}),r.jsx("span",{style:{fontFamily:"DINLight, sans-serif",fontSize:"0.88rem",letterSpacing:"0.08em",textTransform:"uppercase",textWrap:"pretty"},children:pl(`${fe.length} Curated Frames · Click Play`)})]})]})})})}),r.jsx("section",{className:"featured-cars bg-sand",style:{background:"#ebe7de",paddingTop:"95px",paddingBottom:"105px"},"aria-label":"Featured wedding rental cars",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-home-featured-header mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textAlign:"center",textWrap:"balance"},children:"FEATURED CARS FROM OUR WEDDING FLEET"}),r.jsxs("div",{className:"mg-home-featured-controls",children:[r.jsx("button",{type:"button",className:"mg-home-featured-prev mg-home-round-btn",onClick:()=>ze(L=>Math.max(0,L-1)),disabled:Je===0,"aria-label":"Previous fleet vehicles",children:r.jsx(Ru,{size:24,strokeWidth:2.25})}),r.jsx("button",{type:"button",className:"mg-home-featured-next mg-home-round-btn",onClick:()=>ze(L=>Math.min(X.length-1,L+1)),disabled:Je>=X.length-1,"aria-label":"Next fleet vehicles",children:r.jsx(Yi,{size:24,strokeWidth:2.25})})]})]}),r.jsx("div",{className:"mg-home-carousel-viewport mg-slide-right",onTouchStart:D,onTouchEnd:L=>k(L,Je,X.length,ze),children:r.jsx("div",{className:"mg-home-carousel-track",style:{transform:`translateX(-${Je*100}%)`},children:X.map((L,Y)=>r.jsx("div",{className:"mg-home-carousel-page",children:L.map(Ee=>r.jsx(Mg,{car:Ee},Ee.slug))},`page-${Y}`))})}),X.length>1&&r.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"8px",margin:"12px 0 36px"},children:X.map((L,Y)=>r.jsx("button",{type:"button","aria-label":`Show fleet page ${Y+1}`,onClick:()=>ze(Y),style:{width:Y===Je?"36px":"16px",height:"3px",border:"none",padding:0,cursor:"pointer",background:Y===Je?"#7C5F25":"rgba(19,57,34,0.28)",transition:"width 0.3s ease, background 0.3s ease"}},`car-dot-${Y}`))}),r.jsx("div",{style:{textAlign:"center",marginTop:"12px"},children:r.jsxs(ie,{to:"/fleet",className:"button stroke gold w250",children:["VIEW ALL RENTAL CARS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx("section",{className:"one-column-image bg-sand",style:{background:"#ebe7de",padding:"40px 0 70px"},children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"wrapper column-right mg-home-split-row",children:[r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-left",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",alt:"Polar White Mercedes-Benz E-Class bridal convoy and floral styling in Ranchi",loading:"lazy"})})}),r.jsxs("article",{className:"column mg-home-split-copy mg-slide-right",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"CONVOY & DECOR"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["Orchestrate an unmistakable baraat procession with coordinated multi-car escort convoys — pairing our 1934 Crimson & Silver Open-Top Tourer or Audi A3 Cabriolet with matching White Mercedes-Benz E-Class, Honda Civic, and Toyota Innova Crysta family vehicles timed under one ","route lead."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Every booking includes paint-safe fresh floral & silk ribbon styling, with zero harsh tape or glue, backed by our"," ",r.jsxs("strong",{style:{fontFamily:"DINBoldCondensed, sans-serif",letterSpacing:"0.5px"},children:[Un.arrivalWindow," early arrival"]})," ","and peak-season standby backup vehicle policy."]}),r.jsxs(ie,{to:"/convoy",className:"button stroke gold w200",children:["READ MORE",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]}),r.jsxs("div",{className:"wrapper column-left mg-home-split-row reverse",children:[r.jsxs("article",{className:"column mg-home-split-copy mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"BARAAT & EVENTS"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["From royal open-canopy baraats and serene vidaais to sangeet nights and pre-wedding photoshoots, our chauffeur-driven fleet anchors celebrations across"," ",Jp(Lt.venues)," — with"," ",r.jsx("span",{style:{whiteSpace:"nowrap"},children:"white-glove"})," venue coordination at"," ","every porte-cochère."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Celebrating beyond the capital? We dispatch outstation wedding fleets across Jharkhand, including ",Jp(Bn.outstation),", with flatbed staging for heritage vintage classics and transparent ","highway quotes."]}),r.jsxs(ie,{to:"/events",className:"button stroke gold w200",children:["SEE PACKAGES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}),r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-right",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/vintage-open-tourer-red.jpg",alt:"1934 Crimson & Silver Open-Top Tourer vintage baraat procession in Ranchi",loading:"lazy"})})})]})]})}),r.jsx("section",{className:"partner-grid beige",style:{background:"#ebe7de",padding:"85px 0 95px"},"aria-label":"Ranchi venues and service partners",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"18px",textWrap:"balance"},children:"MEET OUR RANCHI VENUES & PARTNERS"}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.15rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"#7C5F25",margin:"0 auto",maxWidth:"780px",textWrap:"pretty"},children:"OPERATING IN RANCHI SINCE 2002 · CHAUFFEUR, DECOR, CONVOY & HOSPITALITY"})]}),r.jsx("div",{className:"grid mg-home-venues-grid mg-slide-right",children:Dg.map(L=>r.jsx(ie,{to:"/venues",className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.22rem",letterSpacing:"0.08em",lineHeight:"1.1em",textTransform:"uppercase",color:"#133922"},children:L.name}),r.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.8rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.9)"},children:L.category})]})},L.slug))}),r.jsx("div",{style:{textAlign:"center",marginTop:"52px"},children:r.jsxs(ie,{to:"/venues",className:"button stroke gold w250",children:["EXPLORE ALL PARTNERS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx(ia,{id:"contact"}),r.jsx(ra,{})]})},_g=["Open-Top Tourer","Mercedes-Benz","Audi","Honda","Toyota"];function Wp(o){const c=o.toLowerCase(),d=_g.find(h=>c.includes(h.toLowerCase()));return d||o.replace(/^\d{4}\s+/,"").trim().split(" ")[0]||"Heritage"}const Zb=(o,c)=>o==="luxury"||o==="vintage"||o==="all"?o:c,zu=o=>o.trim().replace(/\s+(\S+)$/," $1");function Fb(o){const c=x.useRef(null);return x.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const m=new IntersectionObserver(y=>{y.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),m.unobserve(v.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||m.observe(y)}),()=>m.disconnect()},[o]),c}const Pp=({initialCategory:o="all"})=>{const[c,d]=y1(),[u,h]=x.useState(()=>c.get("q")??""),[m,y]=x.useState(()=>Zb(c.get("collection"),o)),[v,j]=x.useState(()=>c.get("brand")??"all"),[z,E]=x.useState("featured");x.useEffect(()=>{const U=c.get("collection");y(U==="luxury"||U==="vintage"||U==="all"?U:o)},[o,c]),x.useEffect(()=>{const U=c.get("brand");if(U!==null){const fe=U.toLowerCase(),Q=_g.find(le=>le.toLowerCase()===fe||le.toLowerCase().includes(fe));j(Q??U)}else j("all");const Z=c.get("q");Z!==null&&h(Z)},[c]);const p=x.useMemo(()=>{const U=new Set;return ft.forEach(Z=>U.add(Wp(Z.name))),Array.from(U).sort((Z,fe)=>Z.localeCompare(fe))},[]),R=U=>{const Z=new URLSearchParams(c);U.q!==void 0&&(U.q.trim()?Z.set("q",U.q.trim()):Z.delete("q")),U.brand!==void 0&&(U.brand&&U.brand!=="all"?Z.set("brand",U.brand):Z.delete("brand")),U.collection!==void 0&&(U.collection!==o?Z.set("collection",U.collection):Z.delete("collection")),d(Z,{replace:!0})},V=x.useMemo(()=>{const U=u.trim().toLowerCase(),fe=[...ft.filter(Q=>{if(m!=="all"&&Q.category!==m)return!1;if(v!=="all"){const ve=Wp(Q.name).toLowerCase(),Ue=v.toLowerCase();if(ve!==Ue&&!ve.includes(Ue))return!1}return U?[Q.name,Q.category,Q.year,Q.chauffeurTier,Q.decorStyle,Q.locationHub,Q.coverage,Q.badgeAccent,Q.description,Q.plateCode,...Q.specs.map(ve=>`${ve.label} ${ve.value}`),...Q.highlights.flatMap(ve=>[ve.category,...ve.items])].join(" ").toLowerCase().includes(U):!0})];return z==="rate-asc"?fe.sort((Q,le)=>Q.baseRateInr-le.baseRateInr):z==="rate-desc"?fe.sort((Q,le)=>le.baseRateInr-Q.baseRateInr):z==="year-desc"&&fe.sort((Q,le)=>Number(le.year)-Number(Q.year)),fe},[v,m,u,z]),D=x.useMemo(()=>V.filter(U=>U.category==="luxury"),[V]),k=x.useMemo(()=>V.filter(U=>U.category==="vintage"),[V]),H=u.trim().length>0||m!==o||v!=="all"||z!=="featured",I=m==="all"&&z==="featured"&&!u.trim()&&v==="all",$=()=>{h(""),y(o),j("all"),E("featured"),d({},{replace:!0})},B=o==="vintage"||m==="vintage"?"HERITAGE VINTAGE FLEET":m==="luxury"?"ROYAL LUXURY FLEET":"OUR WEDDING FLEET",G=o==="vintage"||m==="vintage"?"CENTENARY & CLASSIC COLLECTION · RANCHI":m==="luxury"?"MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI":"12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES",ae=Fb(`${m}-${v}-${z}-${u}-${V.length}`),xe=U=>r.jsx("div",{className:"fleet-cards-grid",children:U.map(Z=>r.jsx(Mg,{car:Z},Z.slug))});return r.jsxs("main",{ref:ae,className:"fleet-page",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{className:"fleet-inner",children:[r.jsxs("header",{className:"fleet-header",children:[r.jsx("p",{className:"fleet-eyebrow",children:G}),r.jsx("h1",{children:B}),r.jsx("p",{className:"fleet-lead",children:zu("Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery.")})]}),r.jsxs("div",{className:"search-filter-wrapper fleet-filter-bar",role:"search","aria-label":"Filter wedding fleet",children:[r.jsxs("div",{className:"search-wrapper fleet-search-box",children:[r.jsx("span",{className:"fleet-search-icon","aria-hidden":"true",children:r.jsx(To,{size:20,strokeWidth:2.2})}),r.jsx("input",{type:"text",className:"fleet-search-input",value:u,onChange:U=>{h(U.target.value),R({q:U.target.value})},placeholder:"Search model, marque, or feature...","aria-label":"Search model, marque, or feature"}),u&&r.jsx("button",{type:"button",className:"fleet-clear-query",onClick:()=>{h(""),R({q:""})},"aria-label":"Clear search query",children:r.jsx(Na,{size:18})})]}),r.jsxs("div",{className:"filter fleet-filters-group",children:[r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Collection"}),r.jsxs("select",{className:"fleet-select",value:m,onChange:U=>{const Z=U.target.value;y(Z),R({collection:Z})},children:[r.jsx("option",{value:"all",children:"All"}),r.jsx("option",{value:"luxury",children:"Royal Luxury"}),r.jsx("option",{value:"vintage",children:"Heritage Vintage"})]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Brand"}),r.jsxs("select",{className:"fleet-select",value:v,onChange:U=>{j(U.target.value),R({brand:U.target.value})},children:[r.jsx("option",{value:"all",children:"All Marques"}),p.map(U=>r.jsx("option",{value:U,children:U},U))]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Sort"}),r.jsxs("select",{className:"fleet-select",value:z,onChange:U=>E(U.target.value),children:[r.jsx("option",{value:"featured",children:"Featured"}),r.jsx("option",{value:"rate-asc",children:"Rate: Low to High"}),r.jsx("option",{value:"rate-desc",children:"Rate: High to Low"}),r.jsx("option",{value:"year-desc",children:"Year"})]})]}),r.jsxs("button",{type:"button",className:"filter-reset fleet-reset-btn",onClick:$,"aria-label":"Reset all filters",title:"Reset filters",children:[r.jsx(cb,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"Reset"})]})]})]}),r.jsxs("div",{className:"fleet-status-row",children:[r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx(yb,{size:16,color:"#7C5F25","aria-hidden":"true"}),r.jsxs("span",{children:["Showing ",V.length," of ",ft.length," vehicles",v!=="all"?` · ${v}`:""]})]}),r.jsx("div",{className:"fleet-category-pills",role:"group","aria-label":"Quick collection switcher",children:[{id:"all",label:"All (12)"},{id:"luxury",label:"Royal Luxury (6)"},{id:"vintage",label:"Heritage Vintage (6)"}].map(U=>r.jsx("button",{type:"button",className:`fleet-pill ${m===U.id?"active":""}`,onClick:()=>{y(U.id),R({collection:U.id})},children:U.label},U.id))})]}),V.length===0?r.jsxs("div",{className:"fleet-empty",children:[r.jsx("h2",{children:"NO MATCHING VEHICLES"}),r.jsx("p",{children:zu("Try clearing your marque filter or searching for a broader feature like “V12”, “Patratu”, or “Open-top”.")}),r.jsxs("button",{type:"button",className:"button stroke gold w250",onClick:$,children:["RESET ALL FILTERS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}):I?r.jsxs(r.Fragment,{children:[D.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Royal Luxury Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:"ROYAL LUXURY COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[D.length," Flagships · 8 hrs / 80 km base"]})]}),xe(D)]}),k.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Heritage Vintage Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-right",children:[r.jsx("h2",{children:"HERITAGE VINTAGE COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[k.length," Classics · 6 hrs local base"]})]}),xe(k)]})]}):r.jsxs("section",{className:"fleet-group-section","aria-label":"Filtered Fleet Results",children:[H&&r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:v!=="all"?`${v.toUpperCase()} SELECTION`:m==="vintage"?"HERITAGE VINTAGE RESULTS":m==="luxury"?"ROYAL LUXURY RESULTS":"FILTERED RESULTS"}),r.jsxs("span",{className:"fleet-group-count",children:[V.length," Matched"]})]}),xe(V)]}),r.jsxs("div",{className:"fleet-note-strip mg-slide-right",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Planning a Multi-Car Baraat Convoy?"}),r.jsx("p",{children:zu("Pair our Heritage Vintage Tourer, Audi A3 Cabriolet, or Mercedes-Benz E-Class with coordinated Honda Civic and Toyota Innova Crysta family escort vehicles dressed in matching paint-safe florals.")})]}),r.jsxs(ie,{to:"/convoy",className:"button stroke gold w250",children:["VIEW CONVOY PACKAGES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]}),r.jsx(ia,{id:"fleet-inquiry"}),r.jsx(ra,{})]})},$b=({isOpen:o,onClose:c,carTitle:d,images:u,initialIndex:h=0})=>{const[m,y]=x.useState(h),[v,j]=x.useState(!0),[z,E]=x.useState(0),p=u.length>0?u:["/weddingrental/showcase/vintage-open-tourer-red.jpg"];if(x.useEffect(()=>{o&&(y(h),E(0),j(!0))},[o,h]),x.useEffect(()=>{if(!o)return;const D=k=>{k.key==="Escape"?c():k.key==="ArrowRight"?(y(H=>(H+1)%p.length),E(0)):k.key==="ArrowLeft"?(y(H=>(H-1+p.length)%p.length),E(0)):k.key===" "&&(k.preventDefault(),j(H=>!H))};return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[o,c,p.length]),x.useEffect(()=>{if(!o||!v||p.length<=1)return;const D=50,H=D/3600*100,I=window.setInterval(()=>{E($=>$+H>=100?(y(B=>(B+1)%p.length),0):$+H)},D);return()=>window.clearInterval(I)},[o,v,p.length]),!o)return null;const R=()=>{y(D=>(D-1+p.length)%p.length),E(0)},V=()=>{y(D=>(D+1)%p.length),E(0)};return r.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`${d} Gallery Reel`,style:{position:"fixed",inset:0,zIndex:5e3,backgroundColor:"rgba(34, 4, 11, 0.96)",backdropFilter:"blur(12px)",color:"var(--color-ivory)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"1.75em var(--gutter)"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Gallery Reel"}),r.jsx("h2",{className:"heading-xs",style:{marginTop:"0.2em",color:"var(--color-ivory)"},children:d})]}),r.jsxs("button",{type:"button",onClick:c,className:"hover-text eyebrow paragraph-xs","aria-label":"Close gallery reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-ivory)"},children:[r.jsx("span",{children:"CLOSE"}),r.jsx(Na,{size:16,"aria-hidden":"true"})]})]}),r.jsxs("div",{style:{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",margin:"1.5em 0",overflow:"hidden",border:"0.5px solid var(--color-gold-dim)",backgroundColor:"var(--color-wine-deep)"},children:[r.jsx("img",{src:p[m],alt:`${d} editorial view ${m+1}`,style:{width:"100%",height:"100%",maxHeight:"68dvh",objectFit:"cover"}}),p.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",onClick:R,"aria-label":"Previous gallery frame",style:{position:"absolute",left:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(mb,{size:16})}),r.jsx("button",{type:"button",onClick:V,"aria-label":"Next gallery frame",style:{position:"absolute",right:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(pb,{size:16})})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25em",borderTop:"0.5px solid var(--color-gold-dim)",paddingTop:"1em"},children:[r.jsxs("button",{type:"button",onClick:()=>j(D=>!D),"aria-label":v?"Pause reel":"Play reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-gold)",minWidth:"5.5em"},children:[v?r.jsx(Rg,{size:16}):r.jsx(Vu,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:v?"PAUSE":"PLAY"})]}),r.jsx("div",{style:{flex:1,display:"flex",alignItems:"center",gap:"0.5em"},children:p.map((D,k)=>{const H=k===m,I=H?z:k<m?100:0;return r.jsx("button",{type:"button","aria-label":`Jump to frame ${k+1}`,onClick:()=>{y(k),E(0)},style:{flex:1,height:"4px",backgroundColor:"rgba(212, 175, 55, 0.22)",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,width:`${I}%`,backgroundColor:"var(--color-gold)",transition:H?"none":"width 0.25s ease"}})},`${D}-${k}`)})}),r.jsxs("span",{className:"paragraph-xs eyebrow",style:{color:"var(--color-ivory-muted)",fontVariantNumeric:"tabular-nums"},children:[String(m+1).padStart(2,"0")," / ",String(p.length).padStart(2,"0")]})]})]})},Ou=[{id:"kanke-road",label:"Kanke Road",surcharge:0},{id:"morabadi",label:"Morabadi",surcharge:0},{id:"bariatu",label:"Bariatu",surcharge:0},{id:"ormanjhi",label:"Ormanjhi",surcharge:2500},{id:"patratu-valley",label:"Patratu Valley",surcharge:4500}],Du=[{id:"baraat-4h",label:"Baraat Arrival · 4 Hrs",multiplier:.75},{id:"wedding-8h",label:"Full Wedding Day · 8 Hrs",multiplier:1},{id:"royal-24h",label:"Royal Weekend · 24 Hrs",multiplier:2.1}],Mu=[{id:"marigold-rose",label:"Fresh Marigold & Rose",cost:3500},{id:"white-orchid",label:"White Orchid Minimal",cost:5500},{id:"unadorned",label:"Unadorned (Factory Finish)",cost:0}],ba=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),Jb=({isOpen:o,onClose:c,car:d})=>{const[u,h]=x.useState("2026-11-24"),[m,y]=x.useState("kanke-road"),[v,j]=x.useState("wedding-8h"),[z,E]=x.useState("marigold-rose"),[p,R]=x.useState(!1),V=x.useMemo(()=>Ou.find(G=>G.id===m)??Ou[0],[m]),D=x.useMemo(()=>Du.find(G=>G.id===v)??Du[1],[v]),k=x.useMemo(()=>Mu.find(G=>G.id===z)??Mu[0],[z]),H=x.useMemo(()=>{const G=Math.round(d.baseRateInr*D.multiplier),ae=G+V.surcharge+k.cost;return{packageRate:G,zoneSurcharge:V.surcharge,decorCost:k.cost,total:ae}},[d.baseRateInr,D.multiplier,V.surcharge,k.cost]);if(!o)return null;const I=["WEDDING CAR RENTAL RANCHI — RESERVATION BRIEF",`Vehicle: ${d.name} (${d.year}, ${d.category.toUpperCase()})`,`Chauffeur: ${d.chauffeur} · Dispatch Hub: ${d.hub}`,`Wedding Date: ${u||"TBD"}`,`Ranchi Venue Zone: ${V.label}`,`Service Package: ${D.label}`,`Floral Decor: ${k.label}`,"---",`Package Fare: ${ba(H.packageRate)}`,`Zone Dispatch: ${ba(H.zoneSurcharge)}`,`Floral Styling: ${ba(H.decorCost)}`,`Estimated Total: ${ba(H.total)}`].join(`
`),$=`mailto:bookings@weddingcarrentalranchi.in?subject=${encodeURIComponent(`Wedding Car Inquiry: ${d.name} (${u||"Date TBD"})`)}&body=${encodeURIComponent(I)}`,B=async()=>{try{await navigator.clipboard.writeText(I),R(!0),window.setTimeout(()=>R(!1),2e3)}catch{R(!1)}};return r.jsx("div",{role:"dialog","aria-modal":"true","aria-label":`Book ${d.name}`,style:{position:"fixed",inset:0,zIndex:5200,backgroundColor:"rgba(34, 4, 11, 0.88)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.25em",overflowY:"auto"},onClick:G=>{G.target===G.currentTarget&&c()},children:r.jsxs("div",{style:{width:"100%",maxWidth:"44em",backgroundColor:"var(--color-wine)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"2em",position:"relative",maxHeight:"92dvh",overflowY:"auto"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em",marginBottom:"1.5em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Ranchi Wedding Reservation & Instant Fare Estimator"}),r.jsx("h2",{className:"heading-s",style:{marginTop:"0.25em",color:"var(--color-ivory)"},children:d.name})]}),r.jsx("button",{type:"button",onClick:c,"aria-label":"Close booking estimator",style:{color:"var(--color-ivory-muted)",padding:"0.25em"},children:r.jsx(Na,{size:20})})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(16em, 1fr))",gap:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Wedding Date"}),r.jsx("input",{type:"date",value:u,onChange:G=>h(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"}})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Ranchi Venue / Zone"}),r.jsx("select",{value:m,onChange:G=>y(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Ou.map(G=>r.jsxs("option",{value:G.id,children:[G.label," ",G.surcharge>0?`(+${ba(G.surcharge)})`:"(Included)"]},G.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Service Package"}),r.jsx("select",{value:v,onChange:G=>j(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Du.map(G=>r.jsx("option",{value:G.id,children:G.label},G.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Floral Decor Styling"}),r.jsx("select",{value:z,onChange:G=>E(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Mu.map(G=>r.jsxs("option",{value:G.id,children:[G.label," ",G.cost>0?`(+${ba(G.cost)})`:""]},G.id))})]})]}),r.jsxs("div",{style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",padding:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsx("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:D.label}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:ba(H.packageRate)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Zone Dispatch (",V.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:ba(H.zoneSurcharge)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.75em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.75em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Floral Styling (",k.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:ba(H.decorCost)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Estimated Total (Chauffeur & Fuel Included)"}),r.jsx("span",{className:"heading-s","data-testid":"booking-total",style:{color:"var(--color-gold-light)",fontVariantNumeric:"tabular-nums"},children:ba(H.total)})]})]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"1em",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("button",{type:"button",onClick:B,style:{display:"inline-flex",alignItems:"center",gap:"0.5em",padding:"0.8em 1.25em",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",backgroundColor:"var(--color-wine-mid)"},children:[p?r.jsx(Il,{size:16,color:"#D4AF37"}):r.jsx(I1,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:p?"Copied Brief":"Copy Booking Brief"})]}),r.jsxs("a",{href:$,style:{display:"inline-flex",alignItems:"center",gap:"0.6em",padding:"0.85em 1.5em",backgroundColor:"var(--color-gold)",color:"var(--color-wine-deep)",fontWeight:600},children:[r.jsx(_o,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:"Dispatch Booking Email"})]})]})]})})},_u=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),Ft=o=>o.trim().replace(/\s+(\S+)$/," $1"),Yl=o=>{const c=Ft(o),d=c.split(/(white-glove)/gi);return d.length===1?c:d.map((u,h)=>/^white-glove$/i.test(u)?r.jsx("span",{style:{whiteSpace:"nowrap"},children:u},h):u)};function Wb(o){const c=x.useRef(null);return x.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const m=new IntersectionObserver(y=>{y.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),m.unobserve(v.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||m.observe(y)}),()=>m.disconnect()},[o]),c}const Pb=()=>{const{slug:o}=xg(),c=x.useMemo(()=>(o?kb(o):void 0)??ft[0],[o]),d=x.useMemo(()=>Hb(c.slug),[c.slug]),u=Wb(c.slug),[h,m]=x.useState(c.showcaseImg),[y,v]=x.useState(!1),[j,z]=x.useState(0),[E,p]=x.useState(!1);x.useEffect(()=>{m(c.showcaseImg),v(!1),z(0),p(!1),window.scrollTo(0,0)},[c.slug,c.showcaseImg]);const R=x.useMemo(()=>{const B=[],G=ae=>{ae&&!B.includes(ae)&&B.push(ae)};return G(c.showcaseImg),c.galleryImages.forEach(G),c.realEvents.forEach(ae=>{ae.kind!=="clip"&&G(ae.src)}),B},[c.showcaseImg,c.galleryImages,c.realEvents]),V=B=>{if(!B){z(0),v(!0);return}const G=R.indexOf(B);z(G>=0?G:0),v(!0)},D=()=>{const B=document.getElementById("car-inquiry");B?B.scrollIntoView({behavior:"smooth",block:"start"}):p(!0)},k=c.packageBreakdown,H=In(c.name),I=c.category==="luxury"?"LUXURY":"VINTAGE",$=c.category==="luxury"?"/fleet?collection=luxury":"/vintage";return r.jsxs("main",{ref:u,className:"car-detail-mg",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{className:"detail-inner",children:[r.jsxs("nav",{className:"detail-breadcrumb","aria-label":"Breadcrumb",children:[r.jsx(ie,{to:"/fleet",children:"FLEET"}),r.jsx(Yi,{size:14,"aria-hidden":"true"}),r.jsx(ie,{to:$,children:I}),r.jsx(Yi,{size:14,"aria-hidden":"true"}),r.jsx("span",{className:"current",children:c.name})]}),r.jsxs("header",{className:"detail-header",children:[r.jsxs("div",{children:[r.jsxs("span",{className:"detail-badge",children:[c.badgeAccent," · ",c.locationHub]}),r.jsx("h1",{children:c.name}),r.jsxs("p",{className:"detail-subtitle",children:[Yl(c.chauffeurTier)," · ",c.seating," · Plate ",c.plateCode]})]}),r.jsxs("div",{className:"detail-meta-strip",children:[r.jsxs("div",{className:"detail-misc-line",children:[r.jsxs("span",{children:["YEAR ",c.year]}),r.jsx("span",{className:"sep",children:"|"}),r.jsx("span",{children:k.baseDurationKm})]}),r.jsx("h3",{className:"detail-rate",children:c.rate}),r.jsxs("div",{className:"detail-cta-row",children:[r.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"detail-btn-solid-gold",children:[r.jsx(ko,{size:18,"aria-hidden":"true"}),r.jsx("span",{children:"WHATSAPP AVAILABILITY"})]}),r.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:D,children:["REQUEST BOOKING",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]}),r.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:()=>p(!0),children:[r.jsx(z1,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"ESTIMATOR"})]})]})]})]}),r.jsxs("div",{className:"detail-gallery-stage",children:[r.jsxs("button",{type:"button",className:"detail-main-image-btn",onClick:()=>V(h),"aria-label":`Open ${c.name} full gallery lightbox`,children:[r.jsx("img",{src:h,alt:`${c.name} showcase`}),r.jsxs("span",{className:"detail-zoom-pill",children:[r.jsx(J1,{size:16,"aria-hidden":"true"}),r.jsxs("span",{children:["VIEW GALLERY (",R.length,")"]})]})]}),R.length>1&&r.jsx("div",{className:"detail-thumbs",role:"list","aria-label":"Vehicle gallery thumbnails",children:R.map((B,G)=>r.jsx("button",{type:"button",className:`detail-thumb-btn ${h===B?"active":""}`,onClick:()=>{m(B),V(B)},"aria-label":`View ${c.name} photo ${G+1}`,children:r.jsx("img",{src:B,alt:`${c.name} gallery thumbnail ${G+1}`})},`${B}-${G}`))})]})]}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"TECHNICAL & PACKAGE DATA"}),r.jsx("p",{className:"detail-section-sub",children:"Transparent Ranchi Chauffeur Tariff · Zero Hidden Surcharges"}),r.jsxs("div",{className:"specs-two-col",children:[r.jsxs("div",{className:"spec-table mg-slide-left",role:"table","aria-label":`${c.name} specifications`,children:[r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Collection"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.category==="luxury"?"Royal Luxury Fleet":"Heritage Vintage Fleet"})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Model Year"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.year})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Dispatch Hub"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.locationHub})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Service Coverage"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.coverage})]}),c.specs.map(B=>r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:B.label}),r.jsx("span",{className:"spec-val",role:"cell",children:Yl(B.value)})]},B.label))]}),r.jsxs("div",{className:"package-card-grid mg-slide-right",children:[r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Tg,{size:14,"aria-hidden":"true"}),"Base Duration & Distance"]}),r.jsx("p",{className:"package-cell-value",children:k.baseDurationKm}),r.jsx("p",{className:"package-cell-copy",children:Ft(`Standard rate: ${c.rate}`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsx("span",{className:"package-cell-label",children:"Extra Hour / Extra Km Rate"}),r.jsxs("p",{className:"package-cell-value",children:[_u(k.extraHourRateInr)," / hr"]}),r.jsx("p",{className:"package-cell-copy",children:Ft(`Extra distance: ${_u(k.extraKmRateInr)} / km beyond base limit`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(F1,{size:14,"aria-hidden":"true"}),"Fuel Included"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Ft(k.fuelIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Ag,{size:14,"aria-hidden":"true"}),"Uniformed Chauffeur"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Yl(k.chauffeurIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(qu,{size:14,"aria-hidden":"true"}),"Included Floral / Ribbon Decor"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Ft(k.floralDecorOptions.included)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(qu,{size:14,"aria-hidden":"true"}),"Custom Floral Upgrade"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Ft(k.floralDecorOptions.customizable)})]}),r.jsxs("div",{className:"package-cell full",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(ed,{size:14,"aria-hidden":"true"}),"Multi-Car Baraat Convoy Package"]}),r.jsx("p",{className:"package-cell-value",children:k.convoyPackage.title}),r.jsx("p",{className:"package-cell-copy",children:Ft(k.convoyPackage.composition)}),r.jsx("p",{className:"package-cell-copy",children:Ft(k.convoyPackage.note)}),r.jsxs("div",{className:"convoy-rate-line",children:[r.jsxs("span",{className:"convoy-rate-num",children:["Starting ",_u(k.convoyPackage.startingRateInr)]}),r.jsxs(ie,{to:"/convoy",className:"button stroke gold",children:["EXPLORE CONVOY TIERS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})]})]})]})}),r.jsx("section",{className:"detail-section sand",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"DESCRIPTION"}),r.jsx("p",{className:"detail-section-sub",children:"Crafted for Ranchi Baraats, Vidaais & Grand Receptions"}),r.jsxs("div",{className:"description-grid",children:[r.jsxs("div",{className:"mg-slide-left",children:[r.jsx("p",{className:"description-copy",children:Yl(c.description)}),r.jsx("div",{className:"highlights-grid",children:c.highlights.map(B=>r.jsxs("div",{className:"highlight-box",children:[r.jsx("h4",{children:Yl(B.category)}),r.jsx("ul",{children:B.items.map(G=>r.jsxs("li",{children:[r.jsx(Il,{size:15,color:"#7C5F25",style:{flexShrink:0},"aria-hidden":"true"}),r.jsx("span",{children:Yl(G)})]},G))})]},B.category))})]}),r.jsx("div",{className:"reviews-stack mg-slide-right",children:c.reviews.map((B,G)=>r.jsxs("blockquote",{className:"review-card",style:{margin:0},children:[r.jsx("div",{style:{display:"inline-flex",gap:4},"aria-label":`${B.rating} out of 5 stars`,children:[1,2,3,4,5].map(ae=>r.jsx(bb,{size:14,fill:ae<=Math.round(B.rating)?"#7C5F25":"transparent",stroke:"#7C5F25","aria-hidden":"true"},ae))}),r.jsxs("p",{className:"review-quote",children:["“",Yl(B.quote),"”"]}),r.jsx("div",{className:"review-author",children:B.author})]},G))})]}),r.jsxs("div",{className:"trust-inline-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsx("strong",{children:Un.title}),r.jsx("span",{children:Ft(`${Lt.title} · ${Lt.weddingsServed} · Arrives ${Un.arrivalWindow} early with standby backup support.`)})]}),r.jsxs(ie,{to:"/faq",className:"button stroke gold",children:["READ BOOKING FAQ",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"REAL EVENT GALLERY & CLIPS"}),r.jsx("p",{className:"detail-section-sub",children:"Verified Ranchi Weddings & Upcoming Couple Media Slots"}),r.jsx("div",{className:"events-grid-mg",children:c.realEvents.map((B,G)=>B.src&&B.kind==="clip"?r.jsxs("div",{className:`event-photo-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{className:"event-photo-frame",children:[r.jsx("video",{src:B.src,controls:!0,playsInline:!0,muted:!0,loop:!0,preload:"metadata","aria-label":`${B.title} — ${B.venue}`,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),r.jsxs("span",{className:"event-badge-overlay",style:{pointerEvents:"none"},children:[r.jsx(Gp,{size:13,"aria-hidden":"true"}),r.jsx("span",{children:"EVENT CLIP"})]})]}),r.jsxs("div",{className:"event-body",children:[r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title}),r.jsx("p",{className:"event-caption",children:Ft(B.caption)})]})]},B.id):B.src?r.jsxs("button",{type:"button",className:`event-photo-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,onClick:()=>V(B.src),"aria-label":`Open ${B.title} at ${B.venue}`,children:[r.jsxs("div",{className:"event-photo-frame",children:[r.jsx("img",{src:B.src,alt:`${B.title} — ${B.venue}`}),r.jsxs("span",{className:"event-badge-overlay",children:[r.jsx(Uu,{size:13,"aria-hidden":"true"}),r.jsx("span",{children:"REAL PHOTO"})]})]}),r.jsxs("div",{className:"event-body",children:[r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title}),r.jsx("p",{className:"event-caption",children:Ft(B.caption)})]})]},B.id):r.jsxs("div",{className:`event-placeholder-tile ${G%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{children:[r.jsx("div",{className:"placeholder-icon-badge","aria-hidden":"true",children:B.kind==="clip"?r.jsx(Gp,{size:20}):r.jsx(Uu,{size:20})}),r.jsx("span",{className:"placeholder-tag",children:B.kind==="clip"?"WEDDING CLIP SLOT":"CLIENT PHOTO SLOT"}),r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title})]}),r.jsx("p",{className:"event-caption",children:Ft(B.caption)})]},B.id))})]})}),r.jsx("section",{className:"next-car-band",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("p",{className:"detail-section-sub",style:{marginBottom:18},children:"NEXT VEHICLE"}),r.jsxs("div",{className:"next-car-card",children:[r.jsx(ie,{to:`/car/${d.slug}`,className:"next-car-image mg-slide-left",children:r.jsx("img",{src:d.showcaseImg,alt:d.name})}),r.jsxs("div",{className:"next-car-copy mg-slide-right",children:[r.jsxs("div",{className:"next-car-meta",children:[d.category==="luxury"?"ROYAL LUXURY":"HERITAGE VINTAGE"," · YEAR"," ",d.year," · ",d.packageBreakdown.baseDurationKm]}),r.jsx("h3",{children:d.name}),r.jsx("p",{className:"next-car-rate",children:d.rate}),r.jsx(ie,{to:`/car/${d.slug}`,className:"button stroke gold w250",children:r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx("span",{children:"EXPLORE VEHICLE"}),r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})]})]})}),r.jsx(ia,{id:"car-inquiry",preselectedCar:c.name}),r.jsx(ra,{}),r.jsx($b,{isOpen:y,onClose:()=>v(!1),carTitle:c.name,images:R,initialIndex:j}),r.jsx(Jb,{isOpen:E,onClose:()=>p(!1),car:{name:c.name,slug:c.slug,category:c.category,baseRateInr:c.baseRateInr,year:Number(c.year)||2024,hub:c.locationHub,chauffeur:c.chauffeurTier}})]})},e2=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),Ce=o=>o.trim().replace(/\s+(\S+)$/," $1"),kg=o=>{const c=Ce(o),d=c.split(/(white-glove)/gi);return d.length===1?c:d.map((u,h)=>/^white-glove$/i.test(u)?r.jsx("span",{style:{whiteSpace:"nowrap"},children:u},h):u)};function gl(o){const c=x.useRef(null);return x.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const m=new IntersectionObserver(y=>{y.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),m.unobserve(v.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||m.observe(y)}),()=>m.disconnect()},[o]),c}const yl=`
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
`,xl=({eyebrow:o,title:c,lead:d})=>r.jsx("section",{className:"info-hero",children:r.jsxs("div",{className:"info-container",children:[r.jsx("p",{className:"info-eyebrow",children:o}),r.jsx("h1",{children:c}),r.jsx("p",{className:"info-hero-lead",children:kg(d)})]})}),t2=[{year:"2002",title:"Founded on Kanke Road, Ranchi",detail:"Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures."},{year:"2011",title:"Preferred Partner Across Ranchi Hotels",detail:"Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals."},{year:"2018",title:"Heritage Vintage Restoration Wing",detail:"Introduced flatbed-staged classics led by the 1934 Crimson & Silver Open-Top Tourer for grand open-air Ranchi baraat entries."},{year:"2026",title:"1,400+ Royal Baraats & Vidaais",detail:"Operating Jharkhand’s curated fleet of 5 signature luxury and vintage wedding cars with dedicated standby backup protection on peak lagan dates."}],a2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:`EST. ${Lt.since} · RANCHI, JHARKHAND`,title:"ABOUT OUR HERITAGE",lead:Lt.summary}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-stats-grid",children:[r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"2002"}),r.jsx("p",{className:"info-stat-label",children:"Serving Ranchi Since"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"1,400+"}),r.jsx("p",{className:"info-stat-label",children:"Royal Baraats & Vidaais"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"30–45 MIN"}),r.jsx("p",{className:"info-stat-label",children:"Early Muhurat Arrival"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"5"}),r.jsx("p",{className:"info-stat-label",children:"Luxury & Vintage Icons"})]})]})})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsx("div",{className:"info-image-frame mg-slide-left",children:r.jsx("img",{src:"/weddingrental/showcase/mercedes-e-class-white.jpg",alt:"Polar White Mercedes-Benz E-Class flagship staged in Ranchi"})}),r.jsxs("div",{className:"info-split-copy mg-slide-right",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:Lt.title}),r.jsx("h2",{className:"info-band-title",children:"RANCHI'S WEDDING TRANSPORT ATELIER"}),r.jsx("p",{className:"info-copy",children:Ce(`Across ${Lt.venues.join(", ")}, our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs.`)}),r.jsxs("p",{className:"info-copy",children:[r.jsxs("strong",{children:[Un.title,":"]})," ",Ce(Un.description)]}),r.jsxs("div",{className:"info-cta-row",children:[r.jsxs(ie,{to:"/fleet",className:"button stroke gold w250",children:["EXPLORE THE FLEET",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]}),r.jsxs(ie,{to:"/faq",className:"button stroke gold w200",children:["READ POLICIES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CHAUFFEUR & PROTOCOL STANDARDS"}),r.jsxs("p",{className:"info-band-sub",children:["Strictly Chauffeur-Driven ·"," ",r.jsx("span",{style:{whiteSpace:"nowrap"},children:"White-Glove"})," Ceremonial Dress Code"]}),r.jsxs("div",{className:"info-grid-3",children:[r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(Ag,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Modern Luxury Livery"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Ce("Chauffeurs assigned to the Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic, and Toyota Innova Crysta arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol.")})]}),r.jsxs("article",{className:"info-card mg-slide-right",children:[r.jsx(Cg,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Vintage Concours Attire"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Ce("Heritage models including the 1934 Crimson & Silver Open-Top Tourer are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant.")})]}),r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(ed,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Standby Backup Guarantee"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Ce("During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips.")})]})]})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"OUR JOURNEY"}),r.jsx("p",{className:"info-band-sub",children:"Two Decades of Royal Arrivals Across Jharkhand"}),r.jsx("div",{children:t2.map((c,d)=>r.jsxs("div",{className:`info-milestone-row ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("div",{className:"info-milestone-year",children:c.year}),r.jsxs("div",{children:[r.jsx("h3",{className:"info-milestone-title",children:c.title}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Ce(c.detail)})]})]},c.year))})]})}),r.jsx(ia,{id:"about-inquiry"}),r.jsx(ra,{})]})},l2=[{name:"THE WHITE EXECUTIVE CONVOY",tier:"FLAGSHIP + 2 FAMILY ESCORTS",rate:36e3,composition:"White Mercedes-Benz E-Class lead + White Honda Civic & Toyota Innova Crysta escorts",highlights:["Matching ivory phalaenopsis orchid & silk ribbon styling","Dedicated route pilot & 30–45 min early venue staging","Synchronized portico entrance at Chanakya BNR or Radisson Blu"]},{name:"ROYAL FAMILY ESCORT TRIO",tier:"VIP GUEST & ELDER SUITE",rate:39e3,composition:"3x Super White Toyota Innova Crysta 2.4 Z synchronized family & airport fleet",highlights:["Coordinated colour-matched jasmine garlands across every vehicle","Plush 2nd-row captain chairs for parents, elders & heavy bridal attire","Flexible extra-hour standby buffer for late-night vidaais"]},{name:"CRIMSON HERITAGE & AC VIDAAI",tier:"HERITAGE BARAAT + AC VIDAAI",rate:112e3,composition:"1934 Crimson & Silver Open-Top Tourer + White Mercedes-Benz E-Class (AC)",highlights:["Open-top 1930s roadster drama for the evening baraat procession","Whisper-quiet air-conditioned E-Class waiting for late-night vidaai","Flatbed staging & dedicated mechanical attendant included locally"]},{name:"RED-CARPET CONVERTIBLE DUO",tier:"OPEN-TOP CINEMA & FAMILY",rate:62e3,composition:"Audi A3 Cabriolet (Misano Red) + White Mercedes-Benz E-Class family escort",highlights:["18-second power soft top for open-air groom & couple portraits","Show-wax ceramic detailing ahead of evening venue spotlights","Optional minimal unadorned finish for cinematic wedding films"]}],n2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:"MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS",title:"CONVOY & DECOR",lead:"Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"BARAAT & FAMILY CONVOY TIERS"}),r.jsx("p",{className:"info-band-sub",children:"Synchronized Multi-Car Arrivals Across Ranchi"}),r.jsx("div",{className:"info-grid-2",children:l2.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.tier}),r.jsx("h3",{children:c.name}),r.jsxs("p",{className:"info-card-rate",children:["Starting ",e2(c.rate)]}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Ce(c.composition)}),r.jsx("ul",{className:"info-checklist",children:c.highlights.map(u=>r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce(u)})]},u))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:18},children:r.jsxs("a",{href:In(c.name),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:["CHECK CONVOY AVAILABILITY",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]},c.name))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"PAINT-SAFE BRIDAL FLORAL & RIBBON POLICY"}),r.jsx("p",{className:"info-band-sub",children:"Included Styling & Outside Florist Guidelines"}),r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(qu,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Permitted & Recommended"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Soft cotton, organza, or satin ribbons tied around mirrors and handles")})]}),r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Padded florist foam collars and paint-safe suction cups on modern clearcoats")})]}),r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands")})]}),r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("Outside wedding florists welcome at zero extra surcharge with prior coordination")})]})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",style:{borderTopColor:"#133922"},children:[r.jsx(ed,{size:28,color:"#133922","aria-hidden":"true"}),r.jsx("h3",{children:"Strictly Prohibited on Fleet Paint"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(Na,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets")})]}),r.jsxs("li",{children:[r.jsx(Na,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer")})]}),r.jsxs("li",{children:[r.jsx(Na,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No wet dye-bleeding garlands or synthetic colour powders near open interiors")})]}),r.jsxs("li",{children:[r.jsx(Na,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Ce("No heavy structural props mounted directly on heritage brass lamps or roofs")})]})]})]})]})]})}),r.jsx(ia,{id:"convoy-inquiry"}),r.jsx(ra,{})]})},i2=[{title:"BARAAT ARRIVAL",subtitle:"6–8 HRS · OPEN-TOP & CONVERTIBLE",description:"Staged 30–45 minutes before the band starts. Ideal for the 1934 Crimson & Silver Open-Top Tourer or Misano Red Audi A3 Cabriolet with route-pilot pacing.",recommended:"1934 Open-Top Tourer · Audi A3 Cabriolet"},{title:"VIDAAI & DEPARTURE",subtitle:"8 HRS · ACOUSTIC COMFORT",description:"Plush leather seating and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.",recommended:"Mercedes-Benz E-Class · Honda Civic"},{title:"GRAND RECEPTION",subtitle:"8 HRS / 80 KM · PORTICO PROTOCOL",description:"Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.",recommended:"Mercedes-Benz E-Class · Toyota Innova Crysta"},{title:"PRE-WEDDING SHOOTS",subtitle:"HALF-DAY & GOLDEN HOUR",description:'Curated vintage and convertible silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',recommended:"Audi A3 Cabriolet · 1934 Open-Top Tourer"}],r2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:"RANCHI CITY & OUTSTATION JHARKHAND",title:"BARAAT & EVENTS",lead:"Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CEREMONY PACKAGES"}),r.jsx("p",{className:"info-band-sub",children:"Tailored Duration, Decor & Chauffeur Etiquette"}),r.jsx("div",{className:"info-grid-2",children:i2.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.subtitle}),r.jsx("h3",{children:c.title}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:kg(c.description)}),r.jsxs("p",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",letterSpacing:"0.06em",color:"#133922",margin:"8px 0 0",textTransform:"uppercase"},children:["Recommended: ",r.jsx("span",{style:{color:"#7C5F25"},children:c.recommended})]})]},c.title))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsxs("div",{className:"info-split-copy mg-slide-left",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:"PRIMARY & OUTSTATION COVERAGE"}),r.jsx("h2",{className:"info-band-title",children:"SERVING ALL JHARKHAND"}),r.jsx("p",{className:"info-copy",children:Ce(Bn.terms)}),r.jsxs("div",{className:"coverage-chips",children:[r.jsxs("span",{className:"coverage-chip",children:[Bn.primary," (Base)"]}),Bn.outstation.map(c=>r.jsx("span",{className:"coverage-chip",children:c},c))]}),r.jsxs(ie,{to:"/fleet",className:"button stroke gold w250",children:["BROWSE ALL VEHICLES",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}),r.jsx("div",{className:"info-image-frame mg-slide-right",children:r.jsx("img",{src:"/weddingrental/showcase/toyota-innova-crysta-white.jpg",alt:"White Toyota Innova Crysta staged for destination Jharkhand wedding"})})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"KEY BOOKING QUESTIONS"}),r.jsx("p",{className:"info-band-sub",children:"Quick Policy Preview Before You Reserve"}),r.jsx("div",{className:"info-grid-3",children:Ii.slice(0,3).map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:c.question}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.94rem"},children:Ce(c.answer)})]},c.id))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:40},children:r.jsxs(ie,{to:"/faq",className:"button stroke gold w250",children:["VIEW ALL 6 FAQS",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx(ia,{id:"events-inquiry"}),r.jsx(ra,{})]})},o2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:"12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS",title:"VENUES & PARTNERS",lead:"Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"RANCHI HOSPITALITY & ATELIER NETWORK"}),r.jsxs("p",{className:"info-band-sub",children:[Lt.title," · ",Lt.weddingsServed]}),r.jsx("div",{className:"venue-partner-grid",children:Dg.map((c,d)=>r.jsx("article",{className:`venue-tile ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:r.jsxs("div",{children:[r.jsx("p",{className:"venue-tile-cat",children:c.category}),r.jsx("h3",{children:c.name}),r.jsx("p",{children:Ce(c.description)})]})},c.slug))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:52},children:r.jsxs(ie,{to:"/fleet",className:"button stroke gold w250",children:["VIEW MATCHING FLEET",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),r.jsx(ia,{id:"venues-inquiry"}),r.jsx(ra,{})]})},s2=()=>{const[o,c]=x.useState("all"),d=gl(o),u=x.useMemo(()=>Array.from(new Set(Au.map(y=>y.year))).sort((y,v)=>Number(v)-Number(y)),[]),h=x.useMemo(()=>o==="all"?Au:Au.filter(m=>m.year===o),[o]);return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:"REAL RANCHI WEDDING DISPATCHES",title:"STORIES",lead:"Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsxs("div",{className:"story-filter-row",role:"group","aria-label":"Filter stories by year",children:[r.jsx("button",{type:"button",className:`story-filter-btn ${o==="all"?"active":""}`,onClick:()=>c("all"),children:"All Years"}),u.map(m=>r.jsx("button",{type:"button",className:`story-filter-btn ${o===m?"active":""}`,onClick:()=>c(m),children:m},m))]}),r.jsx("div",{className:"info-grid-3",children:h.map((m,y)=>r.jsxs("article",{className:`story-card ${y%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{className:"story-card-img",children:[r.jsx("img",{src:m.image,alt:`${m.title} — ${m.venue}`}),r.jsx("span",{className:"story-year-pill",children:m.year})]}),r.jsxs("div",{className:"story-card-body",children:[r.jsxs("p",{className:"info-card-meta",children:[r.jsx(Uu,{size:13,style:{verticalAlign:"middle",marginRight:6}}),m.venue]}),r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.5rem",textTransform:"uppercase",color:"#133922",margin:0,textWrap:"balance"},children:m.title}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"0.92rem",letterSpacing:"0.08em",textTransform:"uppercase",color:"#7C5F25",margin:0},children:m.carName}),r.jsx("p",{className:"info-copy info-prose",style:{margin:"6px 0 0",fontSize:"0.94rem"},children:Ce(m.excerpt)})]})]},m.id))})]})}),r.jsx(ia,{id:"stories-inquiry"}),r.jsx(ra,{})]})},c2=()=>{var h;const[o,c]=x.useState(((h=Ii[0])==null?void 0:h.id)??null),d=gl(),u=m=>{c(y=>y===m?null:m)};return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:"TRANSPARENT RANCHI POLICIES",title:"FREQUENTLY ASKED QUESTIONS",lead:"Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("div",{className:"faq-accordion",role:"list",children:Ii.map((m,y)=>{const v=o===m.id,j=`faq-panel-${m.id}`,z=`faq-trigger-${m.id}`;return r.jsxs("div",{className:`faq-row ${y%2===0?"mg-slide-left":"mg-slide-right"}`,"data-open":v?"true":"false",role:"listitem",children:[r.jsxs("button",{id:z,type:"button",className:"faq-row-trigger","aria-expanded":v,"aria-controls":j,onClick:()=>u(m.id),children:[r.jsx("span",{className:"faq-row-num",children:String(y+1).padStart(2,"0")}),r.jsx("span",{className:"faq-row-q",children:m.question}),r.jsx(H1,{size:22,className:"faq-row-chevron","aria-hidden":"true"})]}),r.jsx("div",{id:j,role:"region","aria-labelledby":z,className:"faq-row-panel",children:r.jsx("div",{className:"faq-row-panel-inner",children:r.jsx("p",{className:"faq-row-answer",children:Ce(m.answer)})})})]},m.id)})}),r.jsxs("div",{className:"faq-concierge-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsxs("p",{className:"info-card-meta",style:{marginBottom:6},children:[r.jsx(Tg,{size:13,style:{verticalAlign:"middle",marginRight:6}}),"STILL HAVE A QUESTION?"]}),r.jsx("p",{className:"info-copy",style:{color:"#ffffff",margin:"0 auto"},children:Ce("Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability.")})]}),r.jsxs("a",{href:In("Royal Wedding Fleet"),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:[r.jsx(ko,{size:16,style:{verticalAlign:"middle",marginRight:8}}),"WHATSAPP CONCIERGE",r.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})}),r.jsx(ia,{id:"faq-inquiry"}),r.jsx(ra,{})]})},u2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:"KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH",title:"CONTACT US",lead:"Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-contact-cards",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Pu,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Address"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[xt.company,r.jsx("br",{}),xt.address,r.jsx("br",{}),Ce(xt.regNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(Ro,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Direct Concierge"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[r.jsx("a",{href:xt.phoneHref,style:{color:"#133922",fontWeight:600},children:xt.phone}),r.jsx("br",{}),r.jsx(_o,{size:14,style:{verticalAlign:"middle",marginRight:6}}),r.jsx("a",{href:`mailto:${xt.email}`,style:{color:"#133922"},children:xt.email})]})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Eg,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Opening Hours"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[xt.hoursWeekday,r.jsx("br",{}),xt.hoursPeak,r.jsx("br",{}),Ce(xt.hoursNote)]})]})]})})}),r.jsx(ia,{id:"contact-form"}),r.jsx(ra,{})]})},eg=[{slug:"privacy",label:"Privacy Policy"},{slug:"consent",label:"Inquiry Consent"},{slug:"terms",label:"Terms & Policies"},{slug:"sitemap",label:"Sitemap"},{slug:"hours",label:"Opening Hours"}],d2=()=>{const{slug:o="terms"}=xg(),c=eg.some(m=>m.slug===o)?o:"terms",d=gl(c),h={privacy:{eyebrow:"DATA PROTECTION & DISCRETION",title:"PRIVACY POLICY",lead:"How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules."},consent:{eyebrow:"COMMUNICATION CONSENT",title:"INQUIRY CONSENT",lead:"Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request."},terms:{eyebrow:"BOOKING & FLEET STANDARDS",title:"TERMS & POLICIES",lead:"Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules."},sitemap:{eyebrow:"SITE DIRECTORY",title:"SITEMAP",lead:"Complete index of pages, luxury flagships, heritage vintage icons, and policy resources."},hours:{eyebrow:"SHOWROOM & DISPATCH SCHEDULE",title:"OPENING HOURS",lead:"Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand."}}[c];return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:yl}),r.jsx(xl,{eyebrow:h.eyebrow,title:h.title,lead:h.lead}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("nav",{className:"legal-tabs","aria-label":"Legal and information sections",children:eg.map(m=>r.jsx(ie,{to:`/legal/${m.slug}`,className:`legal-tab ${c===m.slug?"active":""}`,children:m.label},m.slug))}),c==="privacy"&&r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Client Privacy & Discretion"}),r.jsx("p",{className:"info-copy info-prose",children:Ce("We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number.")}),r.jsx("p",{className:"info-copy info-prose",children:Ce("Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval.")}),r.jsxs("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:["To request deletion of your inquiry record, email"," ",r.jsx("a",{href:`mailto:${xt.email}`,style:{color:"#7C5F25"},children:xt.email}),"."]})]}),c==="consent"&&r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Inquiry & WhatsApp Consent"}),r.jsx("p",{className:"info-copy info-prose",children:Ce("By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date.")}),r.jsx("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:Ce("We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk.")})]}),c==="terms"&&r.jsx("div",{className:"info-grid-2",children:Ii.map((m,y)=>r.jsxs("article",{className:`info-card ${y%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:m.question}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.96rem"},children:Ce(m.answer)})]},m.id))}),c==="hours"&&r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Eg,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Viewing & Bookings"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[xt.hoursWeekday,r.jsx("br",{}),Ce(xt.hoursNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(M1,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Chauffeur Dispatch Window"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[xt.hoursPeak,r.jsx("br",{}),Ce(`${Un.arrivalWindow} early staging ahead of scheduled muhurat times.`)]})]})]}),c==="sitemap"&&r.jsxs("div",{className:"sitemap-grid",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Core Pages"}),r.jsxs("ul",{className:"sitemap-list",children:[r.jsx("li",{children:r.jsx(ie,{to:"/",children:"Home"})}),r.jsx("li",{children:r.jsx(ie,{to:"/fleet",children:"All Wedding Fleet (12)"})}),r.jsx("li",{children:r.jsx(ie,{to:"/vintage",children:"Heritage Vintage Fleet (6)"})}),r.jsx("li",{children:r.jsx(ie,{to:"/convoy",children:"Convoy & Decor"})}),r.jsx("li",{children:r.jsx(ie,{to:"/events",children:"Baraat & Events"})}),r.jsx("li",{children:r.jsx(ie,{to:"/venues",children:"Venues & Partners"})}),r.jsx("li",{children:r.jsx(ie,{to:"/stories",children:"Wedding Stories"})}),r.jsx("li",{children:r.jsx(ie,{to:"/about",children:"About Our Heritage"})}),r.jsx("li",{children:r.jsx(ie,{to:"/faq",children:"FAQ & Policies"})}),r.jsx("li",{children:r.jsx(ie,{to:"/contact",children:"Contact Us"})})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Royal Luxury Fleet"}),r.jsx("ul",{className:"sitemap-list",children:ft.filter(m=>m.category==="luxury").map(m=>r.jsx("li",{children:r.jsx(ie,{to:`/car/${m.slug}`,children:m.name})},m.slug))})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Heritage Vintage Fleet"}),r.jsx("ul",{className:"sitemap-list",children:ft.filter(m=>m.category==="vintage").map(m=>r.jsx("li",{children:r.jsx(ie,{to:`/car/${m.slug}`,children:m.name})},m.slug))})]})]})]})}),r.jsx(ia,{id:"legal-inquiry"}),r.jsx(ra,{})]})},f2=()=>{const{pathname:o,hash:c}=Et();return x.useEffect(()=>{if(c){const d=document.getElementById(c.slice(1));if(d){d.scrollIntoView({behavior:"smooth",block:"start"});return}}window.scrollTo(0,0)},[o,c]),null},m2=()=>{const o=Et(),[c,d]=x.useState(!1),u=o.pathname==="/fleet"||o.pathname==="/vintage"||o.pathname.startsWith("/car/");return r.jsxs(r.Fragment,{children:[r.jsx(S1,{}),r.jsx(f2,{}),r.jsx(Ab,{invert:u,searchOpen:c,onOpenSearch:()=>d(!0)}),r.jsx(Ub,{isOpen:c,onClose:()=>d(!1)}),r.jsxs(Vv,{children:[r.jsx(Ct,{path:"/",element:r.jsx(Kb,{})}),r.jsx(Ct,{path:"/fleet",element:r.jsx(Pp,{initialCategory:"all"})}),r.jsx(Ct,{path:"/vintage",element:r.jsx(Pp,{initialCategory:"vintage"})}),r.jsx(Ct,{path:"/car/:slug",element:r.jsx(Pb,{})}),r.jsx(Ct,{path:"/about",element:r.jsx(a2,{})}),r.jsx(Ct,{path:"/convoy",element:r.jsx(n2,{})}),r.jsx(Ct,{path:"/events",element:r.jsx(r2,{})}),r.jsx(Ct,{path:"/venues",element:r.jsx(o2,{})}),r.jsx(Ct,{path:"/stories",element:r.jsx(s2,{})}),r.jsx(Ct,{path:"/faq",element:r.jsx(c2,{})}),r.jsx(Ct,{path:"/contact",element:r.jsx(u2,{})}),r.jsx(Ct,{path:"/legal/:slug",element:r.jsx(d2,{})}),r.jsx(Ct,{path:"*",element:r.jsx(Uv,{to:"/",replace:!0})})]})]})};function h2(){return r.jsx(f1,{basename:"/weddingrental/",children:r.jsx(m2,{})})}Vx.createRoot(document.getElementById("root")).render(r.jsx(x.StrictMode,{children:r.jsx(h2,{})}));
