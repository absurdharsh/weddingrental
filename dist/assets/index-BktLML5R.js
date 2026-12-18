(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))u(h);new MutationObserver(h=>{for(const m of h)if(m.type==="childList")for(const y of m.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&u(y)}).observe(document,{childList:!0,subtree:!0});function d(h){const m={};return h.integrity&&(m.integrity=h.integrity),h.referrerPolicy&&(m.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?m.credentials="include":h.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function u(h){if(h.ep)return;h.ep=!0;const m=d(h);fetch(h.href,m)}})();var fu={exports:{}},Mi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xg;function xv(){if(xg)return Mi;xg=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function d(u,h,m){var y=null;if(m!==void 0&&(y=""+m),h.key!==void 0&&(y=""+h.key),"key"in h){m={};for(var x in h)x!=="key"&&(m[x]=h[x])}else m=h;return h=m.ref,{$$typeof:o,type:u,key:y,ref:h!==void 0?h:null,props:m}}return Mi.Fragment=c,Mi.jsx=d,Mi.jsxs=d,Mi}var wg;function wv(){return wg||(wg=1,fu.exports=xv()),fu.exports}var r=wv(),hu={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sg;function Sv(){if(Sg)return se;Sg=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),y=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),D=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),N=Symbol.for("react.view_transition"),k=Symbol.iterator;function B(w){return w===null||typeof w!="object"?null:(w=k&&w[k]||w["@@iterator"],typeof w=="function"?w:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,I={};function _(w,q,P){this.props=w,this.context=q,this.refs=I,this.updater=P||U}_.prototype.isReactComponent={},_.prototype.setState=function(w,q){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,q,"setState")},_.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function L(){}L.prototype=_.prototype;function G(w,q,P){this.props=w,this.context=q,this.refs=I,this.updater=P||U}var ce=G.prototype=new L;ce.constructor=G,H(ce,_.prototype),ce.isPureReactComponent=!0;var Y=Array.isArray;function X(){}var te={H:null,A:null,T:null,S:null},ie=Object.prototype.hasOwnProperty;function Re(w,q,P){var ee=P.ref;return{$$typeof:o,type:w,key:q,ref:ee!==void 0?ee:null,props:P}}function Me(w,q){return Re(w.type,q,w.props)}function K(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function J(w){var q={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(P){return q[P]})}var Ye=/\/+/g;function Ue(w,q){return typeof w=="object"&&w!==null&&w.key!=null?J(""+w.key):q.toString(36)}function V(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(X,X):(w.status="pending",w.then(function(q){w.status==="pending"&&(w.status="fulfilled",w.value=q)},function(q){w.status==="pending"&&(w.status="rejected",w.reason=q)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function le(w,q,P,ee,be){var xe=typeof w;(xe==="undefined"||xe==="boolean")&&(w=null);var Se=!1;if(w===null)Se=!0;else switch(xe){case"bigint":case"string":case"number":Se=!0;break;case"object":switch(w.$$typeof){case o:case c:Se=!0;break;case E:return Se=w._init,le(Se(w._payload),q,P,ee,be)}}if(Se)return be=be(w),Se=ee===""?"."+Ue(w,0):ee,Y(be)?(P="",Se!=null&&(P=Se.replace(Ye,"$&/")+"/"),le(be,q,P,"",function(xa){return xa})):be!=null&&(K(be)&&(be=Me(be,P+(be.key==null||w&&w.key===be.key?"":(""+be.key).replace(Ye,"$&/")+"/")+Se)),q.push(be)),1;Se=0;var $=ee===""?".":ee+":";if(Y(w))for(var oe=0;oe<w.length;oe++)ee=w[oe],xe=$+Ue(ee,oe),Se+=le(ee,q,P,xe,be);else if(oe=B(w),typeof oe=="function")for(w=oe.call(w),oe=0;!(ee=w.next()).done;)ee=ee.value,xe=$+Ue(ee,oe++),Se+=le(ee,q,P,xe,be);else if(xe==="object"){if(typeof w.then=="function")return le(V(w),q,P,ee,be);throw q=String(w),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Se}function re(w,q,P){if(w==null)return w;var ee=[],be=0;return le(w,ee,"","",function(xe){return q.call(P,xe,be++)}),ee}function De(w){if(w._status===-1){var q=w._result,P=q();P.then(function(ee){(w._status===0||w._status===-1)&&(w._status=1,w._result=ee,P.status===void 0&&(P.status="fulfilled",P.value=ee))},function(ee){(w._status===0||w._status===-1)&&(w._status=2,w._result=ee,P.status===void 0&&(P.status="rejected",P.reason=ee))}),w._status===-1&&(w._status=0,w._result=P)}if(w._status===1)return w._result.default;throw w._result}var je=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Qt(w){var q=te.T,P={};P.types=q!==null?q.types:null,te.T=P;try{var ee=w(),be=te.S;be!==null&&be(P,ee),typeof ee=="object"&&ee!==null&&typeof ee.then=="function"&&ee.then(X,je)}catch(xe){je(xe)}finally{q!==null&&P.types!==null&&(q.types=P.types),te.T=q}}function ba(w){var q=te.T;if(q!==null){var P=q.types;P===null?q.types=[w]:P.indexOf(w)===-1&&P.push(w)}else Qt(ba.bind(null,w))}var ml={map:re,forEach:function(w,q,P){re(w,function(){q.apply(this,arguments)},P)},count:function(w){var q=0;return re(w,function(){q++}),q},toArray:function(w){return re(w,function(q){return q})||[]},only:function(w){if(!K(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return se.Activity=g,se.Children=ml,se.Component=_,se.Fragment=d,se.Profiler=h,se.PureComponent=G,se.StrictMode=u,se.Suspense=R,se.ViewTransition=N,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=te,se.__COMPILER_RUNTIME={__proto__:null,c:function(w){return te.H.useMemoCache(w)}},se.addTransitionType=ba,se.cache=function(w){return function(){return w.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(w,q,P){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ee=H({},w.props),be=w.key;if(q!=null)for(xe in q.key!==void 0&&(be=""+q.key),q)!ie.call(q,xe)||xe==="key"||xe==="__self"||xe==="__source"||xe==="ref"&&q.ref===void 0||(ee[xe]=q[xe]);var xe=arguments.length-2;if(xe===1)ee.children=P;else if(1<xe){for(var Se=Array(xe),$=0;$<xe;$++)Se[$]=arguments[$+2];ee.children=Se}return Re(w.type,be,ee)},se.createContext=function(w){return w={$$typeof:y,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:m,_context:w},w},se.createElement=function(w,q,P){var ee,be={},xe=null;if(q!=null)for(ee in q.key!==void 0&&(xe=""+q.key),q)ie.call(q,ee)&&ee!=="key"&&ee!=="__self"&&ee!=="__source"&&(be[ee]=q[ee]);var Se=arguments.length-2;if(Se===1)be.children=P;else if(1<Se){for(var $=Array(Se),oe=0;oe<Se;oe++)$[oe]=arguments[oe+2];be.children=$}if(w&&w.defaultProps)for(ee in Se=w.defaultProps,Se)be[ee]===void 0&&(be[ee]=Se[ee]);return Re(w,xe,be)},se.createRef=function(){return{current:null}},se.forwardRef=function(w){return{$$typeof:x,render:w}},se.isValidElement=K,se.lazy=function(w){return{$$typeof:E,_payload:{_status:-1,_result:w},_init:De}},se.memo=function(w,q){return{$$typeof:D,type:w,compare:q===void 0?null:q}},se.startTransition=Qt,se.unstable_useCacheRefresh=function(){return te.H.useCacheRefresh()},se.use=function(w){return te.H.use(w)},se.useActionState=function(w,q,P){return te.H.useActionState(w,q,P)},se.useCallback=function(w,q){return te.H.useCallback(w,q)},se.useContext=function(w){return te.H.useContext(w)},se.useDebugValue=function(){},se.useDeferredValue=function(w,q){return te.H.useDeferredValue(w,q)},se.useEffect=function(w,q){return te.H.useEffect(w,q)},se.useEffectEvent=function(w){return te.H.useEffectEvent(w)},se.useId=function(){return te.H.useId()},se.useImperativeHandle=function(w,q,P){return te.H.useImperativeHandle(w,q,P)},se.useInsertionEffect=function(w,q){return te.H.useInsertionEffect(w,q)},se.useLayoutEffect=function(w,q){return te.H.useLayoutEffect(w,q)},se.useMemo=function(w,q){return te.H.useMemo(w,q)},se.useOptimistic=function(w,q){return te.H.useOptimistic(w,q)},se.useReducer=function(w,q,P){return te.H.useReducer(w,q,P)},se.useRef=function(w){return te.H.useRef(w)},se.useState=function(w){return te.H.useState(w)},se.useSyncExternalStore=function(w,q,P){return te.H.useSyncExternalStore(w,q,P)},se.useTransition=function(){return te.H.useTransition()},se.version="19.3.1",se}var Ng;function Hu(){return Ng||(Ng=1,hu.exports=Sv()),hu.exports}var v=Hu(),mu={exports:{}},ki={},gu={exports:{}},pu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rg;function Nv(){return Rg||(Rg=1,(function(o){function c(V,le){var re=V.length;V.push(le);e:for(;0<re;){var De=re-1>>>1,je=V[De];if(0<h(je,le))V[De]=le,V[re]=je,re=De;else break e}}function d(V){return V.length===0?null:V[0]}function u(V){if(V.length===0)return null;var le=V[0],re=V.pop();if(re!==le){V[0]=re;e:for(var De=0,je=V.length,Qt=je>>>1;De<Qt;){var ba=2*(De+1)-1,ml=V[ba],w=ba+1,q=V[w];if(0>h(ml,re))w<je&&0>h(q,ml)?(V[De]=q,V[w]=re,De=w):(V[De]=ml,V[ba]=re,De=ba);else if(w<je&&0>h(q,re))V[De]=q,V[w]=re,De=w;else break e}}return le}function h(V,le){var re=V.sortIndex-le.sortIndex;return re!==0?re:V.id-le.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;o.unstable_now=function(){return m.now()}}else{var y=Date,x=y.now();o.unstable_now=function(){return y.now()-x}}var R=[],D=[],E=1,g=null,N=3,k=!1,B=!1,U=!1,H=!1,I=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function G(V){for(var le=d(D);le!==null;){if(le.callback===null)u(D);else if(le.startTime<=V)u(D),le.sortIndex=le.expirationTime,c(R,le);else break;le=d(D)}}function ce(V){if(U=!1,G(V),!B)if(d(R)!==null)B=!0,Y||(Y=!0,K());else{var le=d(D);le!==null&&Ue(ce,le.startTime-V)}}var Y=!1,X=-1,te=5,ie=-1;function Re(){return H?!0:!(o.unstable_now()-ie<te)}function Me(){if(H=!1,Y){var V=o.unstable_now();ie=V;var le=!0;try{e:{B=!1,U&&(U=!1,_(X),X=-1),k=!0;var re=N;try{t:{for(G(V),g=d(R);g!==null&&!(g.expirationTime>V&&Re());){var De=g.callback;if(typeof De=="function"){g.callback=null,N=g.priorityLevel;var je=De(g.expirationTime<=V);if(V=o.unstable_now(),typeof je=="function"){g.callback=je,G(V),le=!0;break t}g===d(R)&&u(R),G(V)}else u(R);g=d(R)}if(g!==null)le=!0;else{var Qt=d(D);Qt!==null&&Ue(ce,Qt.startTime-V),le=!1}}break e}finally{g=null,N=re,k=!1}le=void 0}}finally{le?K():Y=!1}}}var K;if(typeof L=="function")K=function(){L(Me)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,Ye=J.port2;J.port1.onmessage=Me,K=function(){Ye.postMessage(null)}}else K=function(){I(Me,0)};function Ue(V,le){X=I(function(){V(o.unstable_now())},le)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return N},o.unstable_next=function(V){switch(N){case 1:case 2:case 3:var le=3;break;default:le=N}var re=N;N=le;try{return V()}finally{N=re}},o.unstable_requestPaint=function(){H=!0},o.unstable_runWithPriority=function(V,le){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var re=N;N=V;try{return le()}finally{N=re}},o.unstable_scheduleCallback=function(V,le,re){var De=o.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?De+re:De):re=De,V){case 1:var je=-1;break;case 2:je=250;break;case 5:je=1073741823;break;case 4:je=1e4;break;default:je=5e3}return je=re+je,V={id:E++,callback:le,priorityLevel:V,startTime:re,expirationTime:je,sortIndex:-1},re>De?(V.sortIndex=re,c(D,V),d(R)===null&&V===d(D)&&(U?(_(X),X=-1):U=!0,Ue(ce,re-De))):(V.sortIndex=je,c(R,V),B||k||(B=!0,Y||(Y=!0,K()))),V},o.unstable_shouldYield=Re,o.unstable_wrapCallback=function(V){var le=N;return function(){var re=N;N=le;try{return V.apply(this,arguments)}finally{N=re}}}})(pu)),pu}var jg;function Rv(){return jg||(jg=1,gu.exports=Nv()),gu.exports}var yu={exports:{}},ot={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cg;function jv(){if(Cg)return ot;Cg=1;var o=Hu();function c(E){var g="https://react.dev/errors/"+E;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)g+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+E+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var u={d:{f:d,r:function(){throw Error(c(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},h=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),y=Symbol.for("react.optimistic_key");function x(E,g,N){var k=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:k==null?null:k===y?y:""+k,children:E,containerInfo:g,implementation:N}}var R=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function D(E,g){if(E==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,ot.browser=function(E){return{$$typeof:m,_reason:E}},ot.createPortal=function(E,g){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(c(299));return x(E,g,null,N)},ot.flushSync=function(E){var g=R.T,N=u.p;try{if(R.T=null,u.p=2,E)return E()}finally{R.T=g,u.p=N,u.d.f()}},ot.preconnect=function(E,g){typeof E=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,u.d.C(E,g))},ot.prefetchDNS=function(E){typeof E=="string"&&u.d.D(E)},ot.preinit=function(E,g){if(typeof E=="string"&&g&&typeof g.as=="string"){var N=g.as,k=D(N,g.crossOrigin),B=typeof g.integrity=="string"?g.integrity:void 0,U=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;N==="style"?u.d.S(E,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:k,integrity:B,fetchPriority:U}):N==="script"&&u.d.X(E,{crossOrigin:k,integrity:B,fetchPriority:U,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},ot.preinitModule=function(E,g){if(typeof E=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var N=D(g.as,g.crossOrigin);u.d.M(E,{crossOrigin:N,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&u.d.M(E)},ot.preload=function(E,g){if(typeof E=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var N=g.as,k=D(N,g.crossOrigin);u.d.L(E,N,{crossOrigin:k,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},ot.preloadModule=function(E,g){if(typeof E=="string")if(g){var N=D(g.as,g.crossOrigin);u.d.m(E,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:N,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else u.d.m(E)},ot.requestFormReset=function(E){u.d.r(E)},ot.unstable_batchedUpdates=function(E,g){return E(g)},ot.useFormState=function(E,g,N){return R.H.useFormState(E,g,N)},ot.useFormStatus=function(){return R.H.useHostTransitionStatus()},ot.version="19.3.1",ot}var Eg;function Cv(){if(Eg)return yu.exports;Eg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),yu.exports=jv(),yu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tg;function Ev(){if(Tg)return ki;Tg=1;var o=Rv(),c=Hu(),d=Cv();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function R(e){if(m(e)!==e)throw Error(u(188))}function D(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return R(n),e;if(i===l)return R(n),t;i=i.sibling}throw Error(u(188))}if(a.return!==l.return)a=n,l=i;else{for(var s=!1,f=n.child;f;){if(f===a){s=!0,a=n,l=i;break}if(f===l){s=!0,l=n,a=i;break}f=f.sibling}if(!s){for(f=i.child;f;){if(f===a){s=!0,a=i,l=n;break}if(f===l){s=!0,l=i,a=n;break}f=f.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==l)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function E(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=E(e),t!==null)return t;e=e.sibling}return null}function g(e,t,a,l,n,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,l,n,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&g(e.child,t,a,l,n,i))return!0;e=e.sibling}return!1}function N(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function k(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function B(e){var t=[null,null],a=N(e);return a===null||U(t,e,a.child,{foundSelf:!1}),t}function U(e,t,a,l){for(;a!==null;){if(a===t)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(e,t,a.child,l))return!0;a=a.sibling}return!1}function H(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var I=null,_=null;function L(e,t,a){return e===a?!0:e===t?(I=e,!0):!1}function G(e,t,a){return e===a?(_=e,!1):e===t?(_!==null&&(I=e),!0):!1}function ce(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Y(e,t,a){for(var l=0,n=e;n;n=a(n))l++;n=0;for(var i=t;i;i=a(i))n++;for(;0<l-n;)e=a(e),l--;for(;0<n-l;)t=a(t),n--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var X=Object.assign,te=Symbol.for("react.element"),ie=Symbol.for("react.transitional.element"),Re=Symbol.for("react.portal"),Me=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),J=Symbol.for("react.profiler"),Ye=Symbol.for("react.consumer"),Ue=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),De=Symbol.for("react.memo"),je=Symbol.for("react.lazy"),Qt=Symbol.for("react.activity"),ba=Symbol.for("react.legacy_hidden"),ml=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),P=Symbol.iterator;function ee(e){return e===null||typeof e!="object"?null:(e=P&&e[P]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function xe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Me:return"Fragment";case J:return"Profiler";case K:return"StrictMode";case le:return"Suspense";case re:return"SuspenseList";case Qt:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Re:return"Portal";case Ue:return e.displayName||"Context";case Ye:return(e._context.displayName||"Context")+".Consumer";case V:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case De:return t=e.displayName||null,t!==null?t:xe(e.type)||"Memo";case je:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}var Se=Array.isArray,$=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xa={pending:!1,data:null,method:null,action:null},Do=[],ql=-1;function na(e){return{current:e}}function et(e){0>ql||(e.current=Do[ql],Do[ql]=null,ql--)}function ke(e,t){ql++,Do[ql]=e.current,e.current=t}var ia=na(null),Un=na(null),Ba=na(null),Gi=na(null);function Ii(e,t){switch(ke(Ba,t),ke(Un,e),ke(ia,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Am(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Am(t),e=zm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}et(ia),ke(ia,e)}function Gl(){et(ia),et(Un),et(Ba)}function Oo(e){var t=e.memoizedState;t!==null&&(An._currentValue=t.memoizedState,ke(Gi,e)),t=ia.current;var a=zm(t,e.type);t!==a&&(ke(Un,e),ke(ia,a))}function Vi(e){Un.current===e&&(et(ia),et(Un)),Gi.current===e&&(et(Gi),An._currentValue=xa)}var Mo,Fu;function La(e){if(Mo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Mo=t&&t[1]||"",Fu=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mo+e+Fu}var ko=!1;function _o(e,t){if(!e||ko)return"";ko=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(Q){var S=Q}Reflect.construct(e,[],M)}else{try{M.call()}catch(Q){S=Q}M=!1;try{var A=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(A!==void 0?Object.defineProperty(e.prototype,"props",A):delete e.prototype.props)}}}else{try{throw Error()}catch(Q){S=Q}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(Q){if(Q&&S&&typeof Q.stack=="string")return[Q.stack,S.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),s=i[0],f=i[1];if(s&&f){var p=s.split(`
`),C=f.split(`
`);for(n=l=0;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;for(;n<C.length&&!C[n].includes("DetermineComponentFrameRoot");)n++;if(l===p.length||n===C.length)for(l=p.length-1,n=C.length-1;1<=l&&0<=n&&p[l]!==C[n];)n--;for(;1<=l&&0<=n;l--,n--)if(p[l]!==C[n]){if(l!==1||n!==1)do if(l--,n--,0>n||p[l]!==C[n]){var z=`
`+p[l].replace(" at new "," at ");return e.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",e.displayName)),z}while(1<=l&&0<=n);break}}}finally{ko=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?La(a):""}function Rp(e,t){switch(e.tag){case 26:case 27:case 5:return La(e.type);case 16:return La("Lazy");case 13:return e.child!==t&&t!==null?La("Suspense Fallback"):La("Suspense");case 19:return La("SuspenseList");case 0:case 15:return _o(e.type,!1);case 11:return _o(e.type.render,!1);case 1:return _o(e.type,!0);case 31:return La("Activity");case 30:return La("ViewTransition");default:return""}}function Ju(e){try{var t="",a=null;do t+=Rp(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ho=Object.prototype.hasOwnProperty,Bo=o.unstable_scheduleCallback,Lo=o.unstable_cancelCallback,jp=o.unstable_shouldYield,Cp=o.unstable_requestPaint,Nt=o.unstable_now,Ep=o.unstable_getCurrentPriorityLevel,$u=o.unstable_ImmediatePriority,Wu=o.unstable_UserBlockingPriority,Yi=o.unstable_NormalPriority,Tp=o.unstable_LowPriority,Pu=o.unstable_IdlePriority,Ap=o.log,zp=o.unstable_setDisableYieldValue,qn=null,Rt=null;function Ua(e){if(typeof Ap=="function"&&zp(e),Rt&&typeof Rt.setStrictMode=="function")try{Rt.setStrictMode(qn,e)}catch{}}var jt=Math.clz32?Math.clz32:Mp,Dp=Math.log,Op=Math.LN2;function Mp(e){return e>>>=0,e===0?32:31-(Dp(e)/Op|0)|0}var Ki=256,Qi=262144,Xi=4194304;function gl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Zi(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~i,l!==0?n=gl(l):(s&=f,s!==0?n=gl(s):a||(a=f&~e,a!==0&&(n=gl(a))))):(f=l&~i,f!==0?n=gl(f):s!==0?n=gl(s):a||(a=l&~e,a!==0&&(n=gl(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Gn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ed(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-jt(a),n=1<<l;t|=e[l],a&=~n}return t}function kp(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function td(){var e=Xi;return Xi<<=1,(Xi&62914560)===0&&(Xi=4194304),e}function Uo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function In(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _p(e,t,a,l,n,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,p=e.expirationTimes,C=e.hiddenUpdates;for(a=s&~a;0<a;){var z=31-jt(a),M=1<<z;f[z]=0,p[z]=-1;var S=C[z];if(S!==null)for(C[z]=null,z=0;z<S.length;z++){var A=S[z];A!==null&&(A.lane&=-536870913)}a&=~M}l!==0&&ad(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function ad(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-jt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function ld(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-jt(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function nd(e,t){var a=t&-t;return a=(a&42)!==0?1:qo(a),(a&(e.suspendedLanes|t))!==0?0:a}function qo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Go(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function id(){var e=oe.p;return e!==0?e:(e=window.event,e===void 0?32:hg(e.type))}function rd(e,t){var a=oe.p;try{return oe.p=e,t()}finally{oe.p=a}}var wa=Math.random().toString(36).slice(2),tt="__reactFiber$"+wa,gt="__reactProps$"+wa,Il="__reactContainer$"+wa,od="__reactEvents$"+wa,Hp="__reactListeners$"+wa,Bp="__reactHandles$"+wa,sd="__reactResources$"+wa,Vn="__reactMarker$"+wa,Fi="__reactLoad$"+wa;function Ji(e){delete e[tt],delete e[gt],delete e[Hp],delete e[Bp]}function pl(e){var t;if(t=e[tt])return t;for(var a=e.parentNode;a;){if(t=a[Il]||a[tt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Xm(e);e!==null;){if(a=e[tt])return a;e=Xm(e)}return t}e=a,a=e.parentNode}return null}function Vl(e){if(e=e[tt]||e[Il]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Yn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Yl(e){var t=e[sd];return t||(t=e[sd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Je(e){e[Vn]=!0}function cd(e){e[Fi]=void 0}var ud=new Set,dd={};function yl(e,t){Kl(e,t),Kl(e+"Capture",t)}function Kl(e,t){for(dd[e]=t,e=0;e<t.length;e++)ud.add(t[e])}var Lp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fd={},hd={};function Up(e){return Ho.call(hd,e)?!0:Ho.call(fd,e)?!1:Lp.test(e)?hd[e]=!0:(fd[e]=!0,!1)}var we=!1;function md(){var e=we;return we=!1,e}function $i(e,t,a){if(Up(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Wi(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Sa(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,l)}}function Ct(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function gd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function qp(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Io(e){if(!e._valueTracker){var t=gd(e)?"checked":"value";e._valueTracker=qp(e,t,""+e[t])}}function pd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=gd(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}var Gp=/[\n"\\]/g;function Ht(e){return e.replace(Gp,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Vo(e,t,a,l,n,i,s,f){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ct(t)):e.value!==""+Ct(t)&&(e.value=""+Ct(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Yo(e,Ct(e.value)):Yo(e,Ct(t)):a!=null?Yo(e,Ct(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Ct(f):e.removeAttribute("name")}function yd(e,t,a,l,n,i,s,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Io(e);return}a=a!=null?""+Ct(a):"",t=t!=null?""+Ct(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Io(e)}function Yo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ql(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+Ct(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function vd(e,t,a){if(t!=null&&(t=""+Ct(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ct(a):""}function bd(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(u(92));if(Se(l)){if(1<l.length)throw Error(u(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=Ct(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),Io(e)}function Xl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Ip=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xd(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Ip.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function wd(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",we=!0);for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&(xd(e,n,l),we=!0)}else for(var i in t)t.hasOwnProperty(i)&&xd(e,i,t[i])}function Ko(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Yp=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pi(e){return Yp.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ra(){}var Qo=null;function Xo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zl=null,Fl=null;function Sd(e){var t=Vl(e);if(t&&(e=t.stateNode)){var a=e[gt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Vo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[gt]||null;if(!n)throw Error(u(90));Vo(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&pd(l)}break e;case"textarea":vd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Ql(e,!!a.multiple,t,!1)}}}var Zo=!1;function Nd(e,t,a){if(Zo)return e(t,a);Zo=!0;try{var l=e(t);return l}finally{if(Zo=!1,(Zl!==null||Fl!==null)&&(Pr(),Zl&&(t=Zl,e=Fl,Fl=Zl=null,Sd(t),e)))for(t=0;t<e.length;t++)Sd(e[t])}}function Kn(e,t){var a=e.stateNode;if(a===null)return null;var l=a[gt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Fo=!1;if(Na)try{var Qn={};Object.defineProperty(Qn,"passive",{get:function(){Fo=!0}}),window.addEventListener("test",Qn,Qn),window.removeEventListener("test",Qn,Qn)}catch{Fo=!1}var qa=null,Jo=null,er=null;function Rd(){if(er)return er;var e,t=Jo,a=t.length,l,n="value"in qa?qa.value:qa.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(l=1;l<=s&&t[a-l]===n[i-l];l++);return er=n.slice(e,1<l?1-l:void 0)}function tr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ar(){return!0}function jd(){return!1}function ut(e){function t(a,l,n,i,s){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ar:jd,this.isPropagationStopped=jd,this}return X(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ar)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ar)},persist:function(){},isPersistent:ar}),t}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lr=ut(Ga),Xn=X({},Ga,{view:0,detail:0}),Kp=ut(Xn),$o,Wo,Zn,nr=X({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:es,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zn&&(Zn&&e.type==="mousemove"?($o=e.screenX-Zn.screenX,Wo=e.screenY-Zn.screenY):Wo=$o=0,Zn=e),$o)},movementY:function(e){return"movementY"in e?e.movementY:Wo}}),Cd=ut(nr),Qp=X({},nr,{dataTransfer:0}),Xp=ut(Qp),Zp=X({},Xn,{relatedTarget:0}),Po=ut(Zp),Fp=X({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),Jp=ut(Fp),$p=X({},Ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Wp=ut($p),Pp=X({},Ga,{data:0}),Ed=ut(Pp),e0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},t0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},a0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function l0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=a0[e])?!!t[e]:!1}function es(){return l0}var n0=X({},Xn,{key:function(e){if(e.key){var t=e0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=tr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?t0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:es,charCode:function(e){return e.type==="keypress"?tr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?tr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),i0=ut(n0),r0=X({},nr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=ut(r0),o0=X({},Ga,{submitter:0}),s0=ut(o0),c0=X({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:es}),u0=ut(c0),d0=X({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),f0=ut(d0),h0=X({},nr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),m0=ut(h0),g0=X({},Ga,{newState:0,oldState:0,source:0}),p0=ut(g0),y0=[9,13,27,32],ts=Na&&"CompositionEvent"in window,Fn=null;Na&&"documentMode"in document&&(Fn=document.documentMode);var v0=Na&&"TextEvent"in window&&!Fn,Ad=Na&&(!ts||Fn&&8<Fn&&11>=Fn),zd=" ",Dd=!1;function Od(e,t){switch(e){case"keyup":return y0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Md(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jl=!1;function b0(e,t){switch(e){case"compositionend":return Md(t);case"keypress":return t.which!==32?null:(Dd=!0,zd);case"textInput":return e=t.data,e===zd&&Dd?null:e;default:return null}}function x0(e,t){if(Jl)return e==="compositionend"||!ts&&Od(e,t)?(e=Rd(),er=Jo=qa=null,Jl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ad&&t.locale!=="ko"?null:t.data;default:return null}}var w0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!w0[e.type]:t==="textarea"}function _d(e,t,a,l){Zl?Fl?Fl.push(l):Fl=[l]:Zl=l,t=io(t,"onChange"),0<t.length&&(a=new lr("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var Jn=null,$n=null;function S0(e){Nm(e,0)}function ir(e){var t=Yn(e);if(pd(t))return e}function Hd(e,t){if(e==="change")return t}var Bd=!1;if(Na){var as;if(Na){var ls="oninput"in document;if(!ls){var Ld=document.createElement("div");Ld.setAttribute("oninput","return;"),ls=typeof Ld.oninput=="function"}as=ls}else as=!1;Bd=as&&(!document.documentMode||9<document.documentMode)}function Ud(){Jn&&(Jn.detachEvent("onpropertychange",qd),$n=Jn=null)}function qd(e){if(e.propertyName==="value"&&ir($n)){var t=[];_d(t,$n,e,Xo(e)),Nd(S0,t)}}function N0(e,t,a){e==="focusin"?(Ud(),Jn=t,$n=a,Jn.attachEvent("onpropertychange",qd)):e==="focusout"&&Ud()}function R0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ir($n)}function j0(e,t){if(e==="click")return ir(t)}function C0(e,t){if(e==="input"||e==="change")return ir(t)}function E0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Et=typeof Object.is=="function"?Object.is:E0;function Wn(e,t){if(Et(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Ho.call(t,n)||!Et(e[n],t[n]))return!1}return!0}function ns(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Gd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Id(e,t){var a=Gd(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Gd(a)}}function Vd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ns(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ns(e.document)}return t}function is(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var T0=Na&&"documentMode"in document&&11>=document.documentMode,$l=null,rs=null,Pn=null,os=!1;function Kd(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;os||$l==null||$l!==ns(l)||(l=$l,"selectionStart"in l&&is(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Pn&&Wn(Pn,l)||(Pn=l,l=io(rs,"onSelect"),0<l.length&&(t=new lr("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=$l)))}function vl(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Wl={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionrun:vl("Transition","TransitionRun"),transitionstart:vl("Transition","TransitionStart"),transitioncancel:vl("Transition","TransitionCancel"),transitionend:vl("Transition","TransitionEnd")},ss={},Qd={};Na&&(Qd=document.createElement("div").style,"AnimationEvent"in window||(delete Wl.animationend.animation,delete Wl.animationiteration.animation,delete Wl.animationstart.animation),"TransitionEvent"in window||delete Wl.transitionend.transition);function bl(e){if(ss[e])return ss[e];if(!Wl[e])return e;var t=Wl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Qd)return ss[e]=t[a];return e}var Xd=bl("animationend"),Zd=bl("animationiteration"),Fd=bl("animationstart"),A0=bl("transitionrun"),z0=bl("transitionstart"),D0=bl("transitioncancel"),Jd=bl("transitionend"),$d=new Map,cs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cs.push("scrollEnd");function Xt(e,t){$d.set(e,t),yl(t,[e])}var O0=0;function Ra(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=$t.identifierPrefix;var a=O0++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Wd(e){if(e==null||typeof e=="string")return e;var t=null,a=bn;if(a!==null)for(var l=0;l<a.length;l++){var n=e[a[l]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function ja(e,t){return e=Wd(e),t=Wd(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var rr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Bt=[],Pl=0,us=0;function or(){for(var e=Pl,t=us=Pl=0;t<e;){var a=Bt[t];Bt[t++]=null;var l=Bt[t];Bt[t++]=null;var n=Bt[t];Bt[t++]=null;var i=Bt[t];if(Bt[t++]=null,l!==null&&n!==null){var s=l.pending;s===null?n.next=n:(n.next=s.next,s.next=n),l.pending=n}i!==0&&Pd(a,n,i)}}function sr(e,t,a,l){Bt[Pl++]=e,Bt[Pl++]=t,Bt[Pl++]=a,Bt[Pl++]=l,us|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ds(e,t,a,l){return sr(e,t,a,l),cr(e)}function xl(e,t){return sr(e,null,null,t),cr(e)}function Pd(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-jt(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function cr(e){if(50<wi)throw wi=0,Wr=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var en={};function M0(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,a,l){return new M0(e,t,a,l)}function fs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ca(e,t){var a=e.alternate;return a===null?(a=pt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function ef(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ur(e,t,a,l,n,i){var s=0;if(l=e,typeof l=="function")fs(l)&&(s=1);else if(typeof l=="string")s=ov(e,a,ia.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Qt:return e=pt(31,a,t,n),e.elementType=Qt,e.lanes=i,e;case Me:return wl(a.children,n,i,t);case K:s=8,n|=24;break;case J:return e=pt(12,a,t,n|2),e.elementType=J,e.lanes=i,e;case le:return e=pt(13,a,t,n),e.elementType=le,e.lanes=i,e;case re:return e=pt(19,a,t,n),e.elementType=re,e.lanes=i,e;case ba:case w:return e=n|32,e=pt(30,a,t,e),e.elementType=w,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Ue:s=10;break e;case Ye:s=9;break e;case V:s=11;break e;case De:s=14;break e;case je:s=16,l=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),l=null}return t=pt(s,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function wl(e,t,a,l){return e=pt(7,e,l,t),e.lanes=a,e}function hs(e,t,a){return e=pt(6,e,null,t),e.lanes=a,e}function tf(e){var t=pt(18,null,null,0);return t.stateNode=e,t}function ms(e,t,a){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var af=new WeakMap;function Lt(e,t){if(typeof e=="object"&&e!==null){var a=af.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Ju(t)},af.set(e,t),t)}return{value:e,source:t,stack:Ju(t)}}var tn=[],an=0,dr=null,ei=0,Ut=[],qt=0,Ia=null,oa=1,sa="";function Ea(e,t){tn[an++]=ei,tn[an++]=dr,dr=e,ei=t}function lf(e,t,a){Ut[qt++]=oa,Ut[qt++]=sa,Ut[qt++]=Ia,Ia=e;var l=oa;e=sa;var n=32-jt(l)-1;l&=~(1<<n),a+=1;var i=32-jt(t)+n;if(30<i){var s=n-n%5;i=(l&(1<<s)-1).toString(32),l>>=s,n-=s,oa=1<<32-jt(t)+n|a<<n|l,sa=i+e}else oa=1<<i|a<<n|l,sa=e}function fr(e){e.return!==null&&(Ea(e,1),lf(e,1,0))}function gs(e){for(;e===dr;)dr=tn[--an],tn[an]=null,ei=tn[--an],tn[an]=null;for(;e===Ia;)Ia=Ut[--qt],Ut[qt]=null,sa=Ut[--qt],Ut[qt]=null,oa=Ut[--qt],Ut[qt]=null}function nf(e,t){Ut[qt++]=oa,Ut[qt++]=sa,Ut[qt++]=Ia,oa=t.id,sa=t.overflow,Ia=e}var $e=null,_e=null,fe=!1,Va=null,Gt=!1,ps=Error(u(519));function Ya(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ti(Lt(t,e)),ps}function rf(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[tt]=e,t[gt]=l,a){case"dialog":me("cancel",t),me("close",t);break;case"iframe":case"object":case"embed":me("load",t);break;case"video":case"audio":for(a=0;a<Ni.length;a++)me(Ni[a],t);break;case"source":me("error",t);break;case"img":case"image":case"link":me("error",t),me("load",t);break;case"details":me("toggle",t);break;case"input":me("invalid",t),yd(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":me("invalid",t);break;case"textarea":me("invalid",t),bd(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||Em(t.textContent,a)?(l.popover!=null&&(me("beforetoggle",t),me("toggle",t)),l.onScroll!=null&&me("scroll",t),l.onScrollEnd!=null&&me("scrollend",t),l.onClick!=null&&(t.onclick=ra),t=!0):t=!1,t||Ya(e,!0)}function hr(e){for($e=e.return;$e;)switch($e.tag){case 5:case 31:case 13:Gt=!1;return;case 27:case 3:Gt=!0;return;default:$e=$e.return}}function ln(e){if(e!==$e)return!1;if(!fe)return hr(e),fe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Qc(e.type,e.memoizedProps)),a=!a),a&&_e&&Ya(e),hr(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));_e=Qm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));_e=Qm(e)}else t===27?(t=_e,rl(e.type)?(e=tu,tu=null,_e=e):_e=t):_e=$e?Vt(e.stateNode.nextSibling):null;return!0}function Sl(){_e=$e=null,fe=!1}function ys(){var e=Va;return e!==null&&(bt===null?bt=e:bt.push.apply(bt,e),Va=null),e}function ti(e){Va===null?Va=[e]:Va.push(e)}var vs=na(null),Nl=null,Ta=null;function Ka(e,t,a){ke(vs,t._currentValue),t._currentValue=a}function Aa(e){e._currentValue=vs.current,et(vs)}function mr(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function bs(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var s=n.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=n;for(var p=0;p<t.length;p++)if(f.context===t[p]){i.lanes|=a,f=i.alternate,f!==null&&(f.lanes|=a),mr(i.return,a,e),l||(s=null);break e}i=f.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(u(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),mr(s,a,e),s=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,s=n.alternate,s!==null&&(s.lanes|=a),mr(n.return,a,e),s=n.child,s=s!==null?s.sibling:null):s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function Rl(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var f=n.type;Et(n.pendingProps.value,s.value)||(e!==null?e.push(f):e=[f])}}else if(n===Gi.current){if(s=n.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(An):e=[An])}n=n.return}return e!==null&&bs(t,e,a,l),t.flags|=262144,e!==null}function gr(e){for(e=e.firstContext;e!==null;){if(!Et(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function jl(e){Nl=e,Ta=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function at(e){return of(Nl,e)}function pr(e,t){return Nl===null&&jl(e),of(e,t)}function of(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ta===null){if(e===null)throw Error(u(308));Ta=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ta=Ta.next=t;return a}var k0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},_0=o.unstable_scheduleCallback,H0=o.unstable_NormalPriority,Ke={$$typeof:Ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xs(){return{controller:new k0,data:new Map,refCount:0}}function ai(e){e.refCount--,e.refCount===0&&_0(H0,function(){e.controller.abort()})}function sf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];a.indexOf(l)===-1&&a.push(l)}}}var li=null;function B0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ni=null,ws=0,Cl=0,nn=null;function L0(e,t){if(ni===null){var a=ni=[];ws=0,Cl=Bc(),nn={status:"pending",value:void 0,then:function(l){a.push(l)}}}return ws++,t.then(cf,cf),t}function cf(){if(--ws===0&&(li=null,ni!==null)){nn!==null&&(nn.status="fulfilled");var e=ni;ni=null,Cl=0,nn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function U0(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var uf=$.S;$.S=function(e,t){if(am=Nt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&L0(e,t),li!==null)for(var a=Nn;a!==null;)sf(a,li),a=a.next;if(a=e.types,a!==null){for(var l=Nn;l!==null;)sf(l,a),l=l.next;if(Cl!==0){l=li,l===null&&(l=li=[]);for(var n=0;n<a.length;n++){var i=a[n];l.indexOf(i)===-1&&l.push(i)}}}uf!==null&&uf(e,t)};var El=na(null);function Ss(){var e=El.current;return e!==null?e:Oe.pooledCache}function yr(e,t){t===null?ke(El,El.current):ke(El,t.pool)}function df(){var e=Ss();return e===null?null:{parent:Ke._currentValue,pool:e}}var rn=Error(u(460)),Ns=Error(u(474)),vr=Error(u(542)),br={then:function(){}};function ff(e){return e=e.status,e==="fulfilled"||e==="rejected"}function hf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ra,ra),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gf(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(ra,ra);else{if(e=Oe,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gf(e),e}throw Al=t,rn}}function Tl(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Al=a,rn):a}}var Al=null;function mf(){if(Al===null)throw Error(u(459));var e=Al;return Al=null,e}function gf(e){if(e===rn||e===vr)throw Error(u(483))}var on=null,ii=0;function xr(e){var t=ii;return ii+=1,on===null&&(on=[]),hf(on,e,t)}function Qa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function wr(e,t){throw t.$$typeof===te?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function pf(e){function t(j,b){if(e){var T=j.deletions;T===null?(j.deletions=[b],j.flags|=16):T.push(b)}}function a(j,b){if(!e)return null;for(;b!==null;)t(j,b),b=b.sibling;return null}function l(j){for(var b=new Map;j!==null;)j.key===null?b.set(j.index,j):b.set(j.key,j),j=j.sibling;return b}function n(j,b){return j=Ca(j,b),j.index=0,j.sibling=null,j}function i(j,b,T){return j.index=T,e?(T=j.alternate,T!==null?(T=T.index,T<b?(j.flags|=2,b):T):(j.flags|=134217730,b)):(j.flags|=1048576,b)}function s(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function f(j,b,T,O){return b===null||b.tag!==6?(b=hs(T,j.mode,O),b.return=j,b):(b=n(b,T),b.return=j,b)}function p(j,b,T,O){var Z=T.type;return Z===Me?(j=z(j,b,T.props.children,O,T.key),Qa(j,T),j):b!==null&&(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===je&&Tl(Z)===b.type)?(b=n(b,T.props),Qa(b,T),b.return=j,b):(b=ur(T.type,T.key,T.props,null,j.mode,O),Qa(b,T),b.return=j,b)}function C(j,b,T,O){return b===null||b.tag!==4||b.stateNode.containerInfo!==T.containerInfo||b.stateNode.implementation!==T.implementation?(b=ms(T,j.mode,O),b.return=j,b):(b=n(b,T.children||[]),b.return=j,b)}function z(j,b,T,O,Z){return b===null||b.tag!==7?(b=wl(T,j.mode,O,Z),b.return=j,b):(b=n(b,T),b.return=j,b)}function M(j,b,T){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=hs(""+b,j.mode,T),b.return=j,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ie:return T=ur(b.type,b.key,b.props,null,j.mode,T),Qa(T,b),T.return=j,T;case Re:return b=ms(b,j.mode,T),b.return=j,b;case je:return b=Tl(b),M(j,b,T)}if(Se(b)||ee(b))return b=wl(b,j.mode,T,null),b.return=j,b;if(typeof b.then=="function")return M(j,xr(b),T);if(b.$$typeof===Ue)return M(j,pr(j,b),T);wr(j,b)}return null}function S(j,b,T,O){var Z=b!==null?b.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return Z!==null?null:f(j,b,""+T,O);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case ie:return T.key===Z?p(j,b,T,O):null;case Re:return T.key===Z?C(j,b,T,O):null;case je:return T=Tl(T),S(j,b,T,O)}if(Se(T)||ee(T))return Z!==null?null:z(j,b,T,O,null);if(typeof T.then=="function")return S(j,b,xr(T),O);if(T.$$typeof===Ue)return S(j,b,pr(j,T),O);wr(j,T)}return null}function A(j,b,T,O,Z){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return j=j.get(T)||null,f(b,j,""+O,Z);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case ie:return j=j.get(O.key===null?T:O.key)||null,p(b,j,O,Z);case Re:return j=j.get(O.key===null?T:O.key)||null,C(b,j,O,Z);case je:return O=Tl(O),A(j,b,T,O,Z)}if(Se(O)||ee(O))return j=j.get(T)||null,z(b,j,O,Z,null);if(typeof O.then=="function")return A(j,b,T,xr(O),Z);if(O.$$typeof===Ue)return A(j,b,T,pr(b,O),Z);wr(b,O)}return null}function Q(j,b,T,O){for(var Z=null,pe=null,W=b,ne=b=0,Ze=null;W!==null&&ne<T.length;ne++){W.index>ne?(Ze=W,W=null):Ze=W.sibling;var ve=S(j,W,T[ne],O);if(ve===null){W===null&&(W=Ze);break}e&&W&&ve.alternate===null&&t(j,W),b=i(ve,b,ne),pe===null?Z=ve:pe.sibling=ve,pe=ve,W=Ze}if(ne===T.length)return a(j,W),fe&&Ea(j,ne),Z;if(W===null){for(;ne<T.length;ne++)W=M(j,T[ne],O),W!==null&&(b=i(W,b,ne),pe===null?Z=W:pe.sibling=W,pe=W);return fe&&Ea(j,ne),Z}for(W=l(W);ne<T.length;ne++)Ze=A(W,j,ne,T[ne],O),Ze!==null&&(e&&(ve=Ze.alternate,ve!==null&&W.delete(ve.key===null?ne:ve.key)),b=i(Ze,b,ne),pe===null?Z=Ze:pe.sibling=Ze,pe=Ze);return e&&W.forEach(function(dl){return t(j,dl)}),fe&&Ea(j,ne),Z}function F(j,b,T,O){if(T==null)throw Error(u(151));for(var Z=null,pe=null,W=b,ne=b=0,Ze=null,ve=T.next();W!==null&&!ve.done;ne++,ve=T.next()){W.index>ne?(Ze=W,W=null):Ze=W.sibling;var dl=S(j,W,ve.value,O);if(dl===null){W===null&&(W=Ze);break}e&&W&&dl.alternate===null&&t(j,W),b=i(dl,b,ne),pe===null?Z=dl:pe.sibling=dl,pe=dl,W=Ze}if(ve.done)return a(j,W),fe&&Ea(j,ne),Z;if(W===null){for(;!ve.done;ne++,ve=T.next())ve=M(j,ve.value,O),ve!==null&&(b=i(ve,b,ne),pe===null?Z=ve:pe.sibling=ve,pe=ve);return fe&&Ea(j,ne),Z}for(W=l(W);!ve.done;ne++,ve=T.next())ve=A(W,j,ne,ve.value,O),ve!==null&&(e&&(Ze=ve.alternate,Ze!==null&&W.delete(Ze.key===null?ne:Ze.key)),b=i(ve,b,ne),pe===null?Z=ve:pe.sibling=ve,pe=ve);return e&&W.forEach(function(bv){return t(j,bv)}),fe&&Ea(j,ne),Z}function de(j,b,T,O){if(typeof T=="object"&&T!==null&&T.type===Me&&T.key===null&&T.props.ref===void 0&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case ie:e:{for(var Z=T.key;b!==null;){if(b.key===Z){if(Z=T.type,Z===Me){if(b.tag===7){a(j,b.sibling),O=n(b,T.props.children),Qa(O,T),O.return=j,j=O;break e}}else if(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===je&&Tl(Z)===b.type){a(j,b.sibling),O=n(b,T.props),Qa(O,T),O.return=j,j=O;break e}a(j,b);break}else t(j,b);b=b.sibling}T.type===Me?(O=wl(T.props.children,j.mode,O,T.key),Qa(O,T),O.return=j,j=O):(O=ur(T.type,T.key,T.props,null,j.mode,O),Qa(O,T),O.return=j,j=O)}return s(j);case Re:e:{for(Z=T.key;b!==null;){if(b.key===Z)if(b.tag===4&&b.stateNode.containerInfo===T.containerInfo&&b.stateNode.implementation===T.implementation){a(j,b.sibling),O=n(b,T.children||[]),O.return=j,j=O;break e}else{a(j,b);break}else t(j,b);b=b.sibling}O=ms(T,j.mode,O),O.return=j,j=O}return s(j);case je:return T=Tl(T),de(j,b,T,O)}if(Se(T))return Q(j,b,T,O);if(ee(T)){if(Z=ee(T),typeof Z!="function")throw Error(u(150));return T=Z.call(T),F(j,b,T,O)}if(typeof T.then=="function")return de(j,b,xr(T),O);if(T.$$typeof===Ue)return de(j,b,pr(j,T),O);wr(j,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,b!==null&&b.tag===6?(a(j,b.sibling),O=n(b,T),O.return=j,j=O):(a(j,b),O=hs(T,j.mode,O),O.return=j,j=O),s(j)):a(j,b)}return function(j,b,T,O){try{ii=0;var Z=de(j,b,T,O);return on=null,Z}catch(W){if(W===rn||W===vr)throw W;var pe=pt(29,W,null,j.mode);return pe.lanes=O,pe.return=j,pe}finally{}}}var zl=pf(!0),yf=pf(!1),Xa=!1;function Rs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function js(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ne&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=cr(e),Pd(e,null,a),t}return sr(e,l,t,a),cr(e)}function ri(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,ld(e,a)}}function Cs(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Es=!1;function oi(){if(Es){var e=nn;if(e!==null)throw e}}function si(e,t,a,l){Es=!1;var n=e.updateQueue;Xa=!1;var i=n.firstBaseUpdate,s=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var p=f,C=p.next;p.next=null,s===null?i=C:s.next=C,s=p;var z=e.alternate;z!==null&&(z=z.updateQueue,f=z.lastBaseUpdate,f!==s&&(f===null?z.firstBaseUpdate=C:f.next=C,z.lastBaseUpdate=p))}if(i!==null){var M=n.baseState;s=0,z=C=p=null,f=i;do{var S=f.lane&-536870913,A=S!==f.lane;if(A?(ge&S)===S:(l&S)===S){S!==0&&S===Cl&&(Es=!0),z!==null&&(z=z.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var Q=e,F=f;S=t;var de=a;switch(F.tag){case 1:if(Q=F.payload,typeof Q=="function"){M=Q.call(de,M,S);break e}M=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=F.payload,S=typeof Q=="function"?Q.call(de,M,S):Q,S==null)break e;M=X({},M,S);break e;case 2:Xa=!0}}S=f.callback,S!==null&&(e.flags|=64,A&&(e.flags|=8192),A=n.callbacks,A===null?n.callbacks=[S]:A.push(S))}else A={lane:S,tag:f.tag,payload:f.payload,callback:f.callback,next:null},z===null?(C=z=A,p=M):z=z.next=A,s|=S;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;A=f,f=A.next,A.next=null,n.lastBaseUpdate=A,n.shared.pending=null}}while(!0);z===null&&(p=M),n.baseState=p,n.firstBaseUpdate=C,n.lastBaseUpdate=z,i===null&&(n.shared.lanes=0),al|=s,e.lanes=s,e.memoizedState=M}}function vf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function bf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)vf(a[e],t)}var Ja=na(null),Sr=na(0);function xf(e,t){e=ka,ke(Sr,e),ke(Ja,t),ka=e|t.baseLanes}function Ts(){ke(Sr,ka),ke(Ja,Ja.current)}function As(){ka=Sr.current,et(Ja),et(Sr)}var lt=na(null),ct=null;function $a(e){var t=e.alternate;ke(nt,nt.current&1),ke(lt,e),ct===null&&(t===null||Ja.current!==null||t.memoizedState!==null)&&(ct=e)}function zs(e){ke(nt,nt.current),ke(lt,e),ct===null&&(ct=e)}function wf(e){e.tag===22?(ke(nt,nt.current),ke(lt,e),ct===null&&(ct=e)):Wa()}function Wa(){ke(nt,nt.current),ke(lt,lt.current)}function Tt(e){et(lt),ct===e&&(ct=null),et(nt)}var nt=na(0);function ci(e,t){ke(lt,lt.current),ke(nt,t)}function Ds(e){et(nt),et(lt),ct===e&&(ct=null)}function Nr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Pc(a)||eu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var za=0,ue=null,ze=null,Qe=null,Rr=!1,sn=!1,Dl=!1,jr=0,ui=0,cn=null,q0=0;function Ge(){throw Error(u(321))}function Os(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Et(e[a],t[a]))return!1;return!0}function Ms(e,t,a,l,n,i){return za=i,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,$.H=e===null||e.memoizedState===null?nh:ih,Dl=!1,i=a(l,n),Dl=!1,sn&&(i=Nf(t,a,l,n)),Sf(e),i}function Sf(e){$.H=Or;var t=ze!==null&&ze.next!==null;if(za=0,Qe=ze=ue=null,Rr=!1,ui=0,cn=null,t)throw Error(u(300));e===null||Xe||(e=e.dependencies,e!==null&&gr(e)&&(Xe=!0))}function Nf(e,t,a,l){ue=e;var n=0;do{if(sn&&(cn=null),ui=0,sn=!1,25<=n)throw Error(u(301));if(n+=1,Qe=ze=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}$.H=Z0,i=t(a,l)}while(sn);return i}function G0(){var e=$.H,t=e.useState()[0];return t=typeof t.then=="function"?di(t):t,e=e.useState()[0],(ze!==null?ze.memoizedState:null)!==e&&(ue.flags|=1024),t}function ks(){var e=jr!==0;return jr=0,e}function _s(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Hs(e){if(Rr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Rr=!1}za=0,Qe=ze=ue=null,sn=!1,ui=jr=0,cn=null}function dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?ue.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ve(){if(ze===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var t=Qe===null?ue.memoizedState:Qe.next;if(t!==null)Qe=t,ze=e;else{if(e===null)throw ue.alternate===null?Error(u(467)):Error(u(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},Qe===null?ue.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function Cr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function di(e){var t=ui;return ui+=1,cn===null&&(cn=[]),e=hf(cn,e,t),t=ue,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,$.H=t===null||t.memoizedState===null?nh:ih),e}function Er(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return di(e);if(e.$$typeof===q)return;if(e.$$typeof===Ue)return at(e)}throw Error(u(438,String(e)))}function Bs(e){var t=null,a=ue.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ue.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Cr(),ue.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=ml;return t.index++,a}function Da(e,t){return typeof t=="function"?t(e):t}function Tr(e){var t=Ve();return Ls(t,ze,e)}function Ls(e,t,a){var l=e.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var s=n.next;n.next=i.next,i.next=s}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var f=s=null,p=null,C=t,z=!1;do{var M=C.lane&-536870913;if(M!==C.lane?(ge&M)===M:(za&M)===M){var S=C.revertLane;if(S===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),M===Cl&&(z=!0);else if((za&S)===S){C=C.next,S===Cl&&(z=!0);continue}else M={lane:0,revertLane:C.revertLane,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},p===null?(f=p=M,s=i):p=p.next=M,ue.lanes|=S,al|=S;M=C.action,Dl&&a(i,M),i=C.hasEagerState?C.eagerState:a(i,M)}else S={lane:M,revertLane:C.revertLane,gesture:C.gesture,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},p===null?(f=p=S,s=i):p=p.next=S,ue.lanes|=M,al|=M;C=C.next}while(C!==null&&C!==t);if(p===null?s=i:p.next=f,!Et(i,e.memoizedState)&&(Xe=!0,z&&(a=nn,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=p,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Us(e){var t=Ve(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do i=e(i,s.action),s=s.next;while(s!==n);Et(i,t.memoizedState)||(Xe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function Rf(e,t,a){var l=ue,n=Ve(),i=fe;if(i){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!Et((ze||n).memoizedState,a);if(s&&(n.memoizedState=a,Xe=!0),n=n.queue,Is(Ef.bind(null,l,n,e),[e]),e=n.getSnapshot!==t||s||Qe!==null&&(Qe.memoizedState.tag&1)!==0,un(e?9:8,{destroy:void 0},Cf.bind(null,l,n,a,t),null),e){if(l.flags|=2048,Oe===null)throw Error(u(349));i||(za&127)!==0||jf(l,t,a)}return a}function jf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ue.updateQueue,t===null?(t=Cr(),ue.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Cf(e,t,a,l){t.value=a,t.getSnapshot=l,Tf(t)&&Af(e)}function Ef(e,t,a){return a(function(){Tf(t)&&Af(e)})}function Tf(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Et(e,a)}catch{return!0}}function Af(e){var t=xl(e,2);t!==null&&xt(t,e,2)}function qs(e){var t=dt();if(typeof e=="function"){var a=e;if(e=a(),Dl){Ua(!0);try{a()}finally{Ua(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Da,lastRenderedState:e},t}function zf(e,t,a,l){return e.baseState=a,Ls(e,ze,typeof l=="function"?l:Da)}function I0(e,t,a,l,n){if(Dr(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};$.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,Df(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Df(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=$.T,s={};s.types=i!==null?i.types:null,$.T=s;try{var f=a(n,l),p=$.S;p!==null&&p(s,f),Of(e,t,f)}catch(C){Gs(e,t,C)}finally{i!==null&&s.types!==null&&(i.types=s.types),$.T=i}}else try{i=a(n,l),Of(e,t,i)}catch(C){Gs(e,t,C)}}function Of(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Mf(e,t,l)},function(l){return Gs(e,t,l)}):Mf(e,t,a)}function Mf(e,t,a){t.status="fulfilled",t.value=a,kf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Df(e,a)))}function Gs(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,kf(t),t=t.next;while(t!==l)}e.action=null}function kf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function _f(e,t){return t}function Hf(e,t){if(fe){var a=Oe.formState;if(a!==null){e:{var l=ue;if(fe){if(_e){t:{for(var n=_e,i=Gt;n.nodeType!==8;){if(!i){n=null;break t}if(n=Vt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){_e=Vt(n.nextSibling),l=n.data==="F!";break e}}Ya(l)}l=!1}l&&(t=a[0])}}return a=dt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_f,lastRenderedState:t},a.queue=l,a=th.bind(null,ue,l),l.dispatch=a,l=qs(!1),i=Xs.bind(null,ue,!1,l.queue),l=dt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=I0.bind(null,ue,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Bf(e){var t=Ve();return Lf(t,ze,e)}function Lf(e,t,a){if(t=Ls(e,t,_f)[0],e=Tr(Da)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=di(t)}catch(s){throw s===rn?vr:s}else l=t;t=Ve();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ue.flags|=2048,un(9,{destroy:void 0},V0.bind(null,n,a),null)),[l,i,e]}function V0(e,t){e.action=t}function Uf(e){var t=Ve(),a=ze;if(a!==null)return Lf(t,a,e);Ve(),t=t.memoizedState,a=Ve();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function un(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ue.updateQueue,t===null&&(t=Cr(),ue.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function qf(){return Ve().memoizedState}function Ar(e,t,a,l){var n=dt();ue.flags|=e,n.memoizedState=un(1|t,{destroy:void 0},a,l===void 0?null:l)}function zr(e,t,a,l){var n=Ve();l=l===void 0?null:l;var i=n.memoizedState.inst;ze!==null&&l!==null&&Os(l,ze.memoizedState.deps)?n.memoizedState=un(t,i,a,l):(ue.flags|=e,n.memoizedState=un(1|t,i,a,l))}function Gf(e,t){Ar(8390656,8,e,t)}function Is(e,t){zr(2048,8,e,t)}function Y0(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=Cr(),ue.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function If(e){var t=Ve().memoizedState;return Y0({ref:t,nextImpl:e}),function(){if((Ne&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Vf(e,t){return zr(4,2,e,t)}function Yf(e,t){return zr(4,4,e,t)}function Kf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qf(e,t,a){a=a!=null?a.concat([e]):null,zr(4,4,Kf.bind(null,t,e),a)}function Vs(){}function Xf(e,t){var a=Ve();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Os(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Zf(e,t){var a=Ve();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Os(t,l[1]))return l[0];if(l=e(),Dl){Ua(!0);try{e()}finally{Ua(!1)}}return a.memoizedState=[l,t],l}function Ys(e,t,a){return a===void 0||(za&1073741824)!==0&&(ge&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=nm(),ue.lanes|=e,al|=e,a)}function Ff(e,t,a,l){return Et(a,t)?a:Ja.current!==null?(e=Ys(e,a,l),Et(e,t)||(Xe=!0),e):(za&106)===0||(za&1073741824)!==0&&(ge&261930)===0?(Xe=!0,e.memoizedState=a):(e=nm(),ue.lanes|=e,al|=e,t)}function Jf(e,t,a,l,n){var i=oe.p;oe.p=i!==0&&8>i?i:8;var s=$.T,f={};f.types=s!==null?s.types:null,$.T=f,Xs(e,!1,t,a);try{var p=n(),C=$.S;if(C!==null&&C(f,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var z=U0(p,l);fi(e,t,z,Ot(e))}else fi(e,t,l,Ot(e))}catch(M){fi(e,t,{then:function(){},status:"rejected",reason:M},Ot())}finally{oe.p=i,s!==null&&f.types!==null&&(s.types=f.types),$.T=s}}function K0(){}function Ks(e,t,a,l){if(e.tag!==5)throw Error(u(476));var n=$f(e).queue;Jf(e,n,t,xa,a===null?K0:function(){return Wf(e),a(l)})}function $f(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:xa,baseState:xa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Da,lastRenderedState:xa},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Da,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Wf(e){var t=$f(e);t.next===null&&(t=e.alternate.memoizedState),fi(e,t.next.queue,{},Ot())}function Qs(){return at(An)}function Pf(){return Ve().memoizedState}function eh(){return Ve().memoizedState}function Q0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ot();e=Za(a);var l=Fa(t,e,a);l!==null&&(xt(l,t,a),ri(l,t,a)),t={cache:xs()},e.payload=t;return}t=t.return}}function X0(e,t,a){var l=Ot();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Dr(e)?ah(t,a):(a=ds(e,t,a,l),a!==null&&(xt(a,e,l),lh(a,t,l)))}function th(e,t,a){var l=Ot();fi(e,t,a,l)}function fi(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Dr(e))ah(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,f=i(s,a);if(n.hasEagerState=!0,n.eagerState=f,Et(f,s))return sr(e,t,n,0),Oe===null&&or(),!1}catch{}finally{}if(a=ds(e,t,n,l),a!==null)return xt(a,e,l),lh(a,t,l),!0}return!1}function Xs(e,t,a,l){if(l={lane:2,revertLane:Bc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Dr(e)){if(t)throw Error(u(479))}else t=ds(e,a,l,2),t!==null&&xt(t,e,2)}function Dr(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function ah(e,t){sn=Rr=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function lh(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,ld(e,a)}}var Or={readContext:at,use:Er,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge,useEffectEvent:Ge},nh={readContext:at,use:Er,useCallback:function(e,t){return dt().memoizedState=[e,t===void 0?null:t],e},useContext:at,useEffect:Gf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Ar(4194308,4,Kf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ar(4194308,4,e,t)},useInsertionEffect:function(e,t){Ar(4,2,e,t)},useMemo:function(e,t){var a=dt();t=t===void 0?null:t;var l=e();if(Dl){Ua(!0);try{e()}finally{Ua(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=dt();if(a!==void 0){var n=a(t);if(Dl){Ua(!0);try{a(t)}finally{Ua(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=X0.bind(null,ue,e),[l.memoizedState,e]},useRef:function(e){var t=dt();return e={current:e},t.memoizedState=e},useState:function(e){e=qs(e);var t=e.queue,a=th.bind(null,ue,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Vs,useDeferredValue:function(e,t){var a=dt();return Ys(a,e,t)},useTransition:function(){var e=qs(!1);return e=Jf.bind(null,ue,e.queue,!0,!1),dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ue,n=dt();if(fe){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),Oe===null)throw Error(u(349));(ge&127)!==0||jf(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,Gf(Ef.bind(null,l,i,e),[e]),l.flags|=2048,un(9,{destroy:void 0},Cf.bind(null,l,i,a,t),null),a},useId:function(){var e=dt(),t=Oe.identifierPrefix;if(fe){var a=sa,l=oa;a=(l&~(1<<32-jt(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=jr++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=q0++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Qs,useFormState:Hf,useActionState:Hf,useOptimistic:function(e){var t=dt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Xs.bind(null,ue,!0,a),a.dispatch=t,[e,t]},useMemoCache:Bs,useCacheRefresh:function(){return dt().memoizedState=Q0.bind(null,ue)},useEffectEvent:function(e){var t=dt(),a={impl:e};return t.memoizedState=a,function(){if((Ne&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},ih={readContext:at,use:Er,useCallback:Xf,useContext:at,useEffect:Is,useImperativeHandle:Qf,useInsertionEffect:Vf,useLayoutEffect:Yf,useMemo:Zf,useReducer:Tr,useRef:qf,useState:function(){return Tr(Da)},useDebugValue:Vs,useDeferredValue:function(e,t){var a=Ve();return Ff(a,ze.memoizedState,e,t)},useTransition:function(){var e=Tr(Da)[0],t=Ve().memoizedState;return[typeof e=="boolean"?e:di(e),t]},useSyncExternalStore:Rf,useId:Pf,useHostTransitionStatus:Qs,useFormState:Bf,useActionState:Bf,useOptimistic:function(e,t){var a=Ve();return zf(a,ze,e,t)},useMemoCache:Bs,useCacheRefresh:eh,useEffectEvent:If},Z0={readContext:at,use:Er,useCallback:Xf,useContext:at,useEffect:Is,useImperativeHandle:Qf,useInsertionEffect:Vf,useLayoutEffect:Yf,useMemo:Zf,useReducer:Us,useRef:qf,useState:function(){return Us(Da)},useDebugValue:Vs,useDeferredValue:function(e,t){var a=Ve();return ze===null?Ys(a,e,t):Ff(a,ze.memoizedState,e,t)},useTransition:function(){var e=Us(Da)[0],t=Ve().memoizedState;return[typeof e=="boolean"?e:di(e),t]},useSyncExternalStore:Rf,useId:Pf,useHostTransitionStatus:Qs,useFormState:Uf,useActionState:Uf,useOptimistic:function(e,t){var a=Ve();return ze!==null?zf(a,ze,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Bs,useCacheRefresh:eh,useEffectEvent:If};function Zs(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:X({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Fs={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=Ot(),n=Za(l);n.payload=t,a!=null&&(n.callback=a),t=Fa(e,n,l),t!==null&&(xt(t,e,l),ri(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=Ot(),n=Za(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Fa(e,n,l),t!==null&&(xt(t,e,l),ri(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ot(),l=Za(a);l.tag=2,t!=null&&(l.callback=t),t=Fa(e,l,a),t!==null&&(xt(t,e,a),ri(t,e,a))}};function rh(e,t,a,l,n,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,s):t.prototype&&t.prototype.isPureReactComponent?!Wn(a,l)||!Wn(n,i):!0}function oh(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Fs.enqueueReplaceState(t,t.state,null)}function Ol(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=X({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function sh(e){rr(e)}function ch(e){console.error(e)}function uh(e){rr(e)}function Mr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function dh(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Js(e,t,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){Mr(e,t)},a}function fh(e){return e=Za(e),e.tag=3,e}function hh(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){dh(t,a,l)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){dh(t,a,l),typeof n!="function"&&(ll===null?ll=new Set([this]):ll.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function F0(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Rl(t,a,n,!0),a=lt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ct===null?eo():a.alternate===null&&Ie===0&&(Ie=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===br?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),kc(e,l,n)),!1;case 22:return a.flags|=65536,l===br?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),kc(e,l,n)),!1}throw Error(u(435,a.tag))}return kc(e,l,n),eo(),!1}if(fe)return t=lt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==ps&&(e=Error(u(422),{cause:l}),ti(Lt(e,a)))):(l!==ps&&(t=Error(u(423),{cause:l}),ti(Lt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=Lt(l,a),n=Js(e.stateNode,l,n),Cs(e,n),Ie!==4&&(Ie=2)),!1;var i=Error(u(520),{cause:l});if(i=Lt(i,a),xi===null?xi=[i]:xi.push(i),Ie!==4&&(Ie=2),t===null)return!0;l=Lt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=Js(a.stateNode,l,e),Cs(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ll===null||!ll.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=fh(n),hh(n,e,a,l),Cs(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $s=Error(u(461)),Xe=!1;function Fe(e,t,a,l){t.child=e===null?yf(t,null,a,l):zl(t,e.child,a,l)}function mh(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var s={};for(var f in l)f!=="ref"&&(s[f]=l[f])}else s=l;return jl(t),l=Ms(e,t,a,s,i,n),f=ks(),e!==null&&!Xe?(_s(e,t,n),Oa(e,t,n)):(fe&&f&&fr(t),t.flags|=1,Fe(e,t,l,n),t.child)}function gh(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!fs(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,ph(e,t,i,l,n)):(e=ur(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!ic(e,n)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:Wn,a(s,l)&&e.ref===t.ref)return Oa(e,t,n)}return t.flags|=1,e=Ca(i,l),e.ref=t.ref,e.return=t,t.child=e}function ph(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(Wn(i,l)&&e.ref===t.ref)if(Xe=!1,t.pendingProps=l=i,ic(e,n))(e.flags&131072)!==0&&(Xe=!0);else return t.lanes=e.lanes,Oa(e,t,n)}return Ws(e,t,a,l,n)}function yh(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return vh(e,t,i,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&yr(t,i!==null?i.cachePool:null),i!==null?xf(t,i):Ts(),wf(t);else return l=t.lanes=536870912,vh(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(yr(t,i.cachePool),xf(t,i),Wa(),t.memoizedState=null):(e!==null&&yr(t,null),Ts(),Wa());return Fe(e,t,n,a),t.child}function hi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function vh(e,t,a,l,n){var i=Ss();return i=i===null?null:{parent:Ke._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&yr(t,null),Ts(),wf(t),e!==null&&Rl(e,t,l,!0),t.childLanes=n,null}function kr(e,t){return t=_r({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function bh(e,t,a){return zl(t,e.child,null,a),e=kr(t,t.pendingProps),e.flags|=2,Tt(t),t.memoizedState=null,e}function J0(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(fe){if(l.mode==="hidden")return e=kr(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},hi(null,e);if(zs(t),(e=_e)?(e=Km(e,Gt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ia!==null?{id:oa,overflow:sa}:null,retryLane:536870912,hydrationErrors:null},a=tf(e),a.return=t,t.child=a,$e=t,_e=null)):e=null,e===null)throw Ya(t);return t.lanes=536870912,null}return kr(t,l)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(zs(t),n)if(t.flags&256)t.flags&=-257,t=bh(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Xe||Rl(e,t,a,!1),n=(a&e.childLanes)!==0,Xe||n){if(Ja.current===null){if(l=Oe,l!==null&&(s=nd(l,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,xl(e,s),xt(l,e,s),$s;eo()}t=bh(e,t,a)}else e=i.treeContext,_e=Vt(s.nextSibling),$e=t,fe=!0,Va=null,Gt=!1,e!==null&&nf(t,e),t=kr(t,l),t.flags|=134221824;return t}return e=Ca(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function dn(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Ws(e,t,a,l,n){return jl(t),a=Ms(e,t,a,l,void 0,n),l=ks(),e!==null&&!Xe?(_s(e,t,n),Oa(e,t,n)):(fe&&l&&fr(t),t.flags|=1,Fe(e,t,a,n),t.child)}function xh(e,t,a,l,n,i){return jl(t),t.updateQueue=null,a=Nf(t,l,a,n),Sf(e),l=ks(),e!==null&&!Xe?(_s(e,t,i),Oa(e,t,i)):(fe&&l&&fr(t),t.flags|=1,Fe(e,t,a,i),t.child)}function wh(e,t,a,l,n){if(jl(t),t.stateNode===null){var i=en,s=a.contextType;typeof s=="object"&&s!==null&&(i=at(s)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Fs,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Rs(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?at(s):en,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Zs(t,a,s,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Fs.enqueueReplaceState(i,i.state,null),si(t,l,i,n),oi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var f=t.memoizedProps,p=Ol(a,f);i.props=p;var C=i.context,z=a.contextType;s=en,typeof z=="object"&&z!==null&&(s=at(z));var M=a.getDerivedStateFromProps;z=typeof M=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,z||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||C!==s)&&oh(t,i,l,s),Xa=!1;var S=t.memoizedState;i.state=S,si(t,l,i,n),oi(),C=t.memoizedState,f||S!==C||Xa?(typeof M=="function"&&(Zs(t,a,M,l),C=t.memoizedState),(p=Xa||rh(t,a,p,l,S,C,s))?(z||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=C),i.props=l,i.state=C,i.context=s,l=p):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,js(e,t),s=t.memoizedProps,z=Ol(a,s),i.props=z,M=t.pendingProps,S=i.context,C=a.contextType,p=en,typeof C=="object"&&C!==null&&(p=at(C)),f=a.getDerivedStateFromProps,(C=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==M||S!==p)&&oh(t,i,l,p),Xa=!1,S=t.memoizedState,i.state=S,si(t,l,i,n),oi();var A=t.memoizedState;s!==M||S!==A||Xa||e!==null&&e.dependencies!==null&&gr(e.dependencies)?(typeof f=="function"&&(Zs(t,a,f,l),A=t.memoizedState),(z=Xa||rh(t,a,z,l,S,A,p)||e!==null&&e.dependencies!==null&&gr(e.dependencies))?(C||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,A,p),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,A,p)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=A),i.props=l,i.state=A,i.context=p,l=z):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,dn(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=zl(t,e.child,null,n),t.child=zl(t,null,a,n)):Fe(e,t,a,n),t.memoizedState=i.state,e=t.child):e=Oa(e,t,n),e}function Sh(e,t,a,l){return Sl(),t.flags|=256,Fe(e,t,a,l),t.child}var Ps={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ec(e){return{baseLanes:e,cachePool:df()}}function tc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Dt),e}function Nh(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(nt.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(n?$a(t):Wa(),(e=_e)?(e=Km(e,Gt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ia!==null?{id:oa,overflow:sa}:null,retryLane:536870912,hydrationErrors:null},a=tf(e),a.return=t,t.child=a,$e=t,_e=null)):e=null,e===null)throw Ya(t);return eu(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,n?(Wa(),n=t.mode,i=_r({mode:"hidden",children:i},n),l=wl(l,n,a,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=ec(a),l.childLanes=tc(e,s,a),t.memoizedState=Ps,hi(null,l)):($a(t),ac(t,i))}var f=e.memoizedState;if(f!==null){var p=f.dehydrated;if(p!==null)return $0(e,t,i,s,l,p,f,a)}return n?(Wa(),n=l.fallback,i=t.mode,f=e.child,p=f.sibling,l=Ca(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,p!==null?n=Ca(p,n):(n=wl(n,i,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,hi(null,l),l=t.child,n=e.child.memoizedState,n===null?n=ec(a):(i=n.cachePool,i!==null?(f=Ke._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=df(),n={baseLanes:n.baseLanes|a,cachePool:i}),l.memoizedState=n,l.childLanes=tc(e,s,a),t.memoizedState=Ps,hi(e.child,l)):($a(t),a=e.child,e=a.sibling,a=Ca(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function ac(e,t){return t=_r({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function _r(e,t){return e=pt(22,e,null,t),e.lanes=0,e}function Hr(e,t,a){return zl(t,e.child,null,a),e=ac(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function $0(e,t,a,l,n,i,s,f){if(a)return t.flags&256?($a(t),t.flags&=-257,Hr(e,t,f)):t.memoizedState!==null?(Wa(),t.child=e.child,t.flags|=128,null):(Wa(),i=n.fallback,s=t.mode,n=_r({mode:"visible",children:n.children},s),i=wl(i,s,f,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,zl(t,e.child,null,f),n=t.child,n.memoizedState=ec(f),n.childLanes=tc(e,l,f),t.memoizedState=Ps,hi(null,n));if($a(t),eu(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var p=l.dgst;return l=p,l!==""&&(n=Error(u(419)),n.stack="",n.digest=l,ti({value:n,source:null,stack:null})),Hr(e,t,f)}if(Xe||Rl(e,t,f,!1),l=(f&e.childLanes)!==0,Xe||l){if(Ja.current!==null)return Hr(e,t,f);if(l=Oe,l!==null&&(n=nd(l,f),n!==0&&n!==s.retryLane))throw s.retryLane=n,xl(e,n),xt(l,e,n),$s;return Pc(i)||eo(),Hr(e,t,f)}return Pc(i)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,_e=Vt(i.nextSibling),$e=t,fe=!0,Va=null,Gt=!1,e!==null&&nf(t,e),t=ac(t,n.children),t.flags|=134221824,t)}function Rh(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),mr(e.return,t,a)}function jh(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Nr(a)===null&&(t=e),e=e.sibling}return t}function Br(e,t,a,l,n,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=l,s.tail=a,s.tailMode=n,s.treeForkCount=i)}function lc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function nc(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var s=nt.current;if(t.flags&128)return ci(t,s),null;var f=(s&2)!==0;if(f?(s=s&1|2,t.flags|=128):s&=1,ci(t,s),n==="backwards"&&e!==null?(lc(e),Fe(e,t,l,a),lc(e)):Fe(e,t,l,a),l=fe?ei:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Rh(e,a,t);else if(e.tag===19)Rh(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=jh(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,lc(t)),Br(t,!0,n,null,i,l);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Nr(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Br(t,!0,a,null,i,l);break;case"together":Br(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:a=jh(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Br(t,!1,n,a,i,l)}return t.child}function Ch(e,t,a){var l=t.pendingProps;return Ka(t,t.type,l.value),Fe(e,t,l.children,a),t.child}function Oa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),al|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Rl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Ca(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ca(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function ic(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&gr(e)))}function W0(e,t,a){switch(t.tag){case 3:Ii(t,t.stateNode.containerInfo),Ka(t,Ke,e.memoizedState.cache),Sl();break;case 27:case 5:Oo(t);break;case 4:Ii(t,t.stateNode.containerInfo);break;case 10:Ka(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,zs(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return $a(t),t.flags|=128,null;l=Rl(e,t,a,!1);var n=t.child.childLanes;return l||(a&n)!==0?Nh(e,t,a):($a(t),e=Oa(e,t,a),e!==null?e.sibling:null)}$a(t);break;case 19:if(t.flags&128)return nc(e,t,a);if(n=(e.flags&128)!==0,l=(a&t.childLanes)!==0,l||(Rl(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return nc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),ci(t,nt.current),l)break;return null;case 22:return t.lanes=0,yh(e,t,a,t.pendingProps);case 24:Ka(t,Ke,e.memoizedState.cache)}return Oa(e,t,a)}function Eh(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Xe=!0;else{if(!ic(e,a)&&(t.flags&128)===0)return Xe=!1,W0(e,t,a);Xe=(e.flags&131072)!==0}else Xe=!1,fe&&(t.flags&1048576)!==0&&lf(t,ei,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Tl(t.elementType),t.type=e,typeof e=="function")fs(e)?(l=Ol(e,l),t.tag=1,t=wh(null,t,e,l,a)):(t.tag=0,t=Ws(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===V){t.tag=11,t=mh(null,t,e,l,a);break e}else if(n===De){t.tag=14,t=gh(null,t,e,l,a);break e}else if(n===Ue){t.tag=10,t.type=e,t=Ch(null,t,a);break e}}throw t=xe(e)||e,Error(u(306,t,""))}}return t;case 0:return Ws(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=Ol(l,t.pendingProps),wh(e,t,l,n,a);case 3:e:{if(Ii(t,t.stateNode.containerInfo),e===null)throw Error(u(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,js(e,t),si(t,l,null,a);var s=t.memoizedState;if(l=s.cache,Ka(t,Ke,l),l!==i.cache&&bs(t,[Ke],a,!0),oi(),l=s.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Sh(e,t,l,a);break e}else if(l!==n){n=Lt(Error(u(424)),t),ti(n),t=Sh(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(_e=Vt(e.firstChild),$e=t,fe=!0,Va=null,Gt=!0,a=yf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Sl(),l===n){t=Oa(e,t,a);break e}Fe(e,t,l,a)}t=t.child}return t;case 26:return dn(e,t),e===null?(a=Wm(t.type,null,t.pendingProps,null))?t.memoizedState=a:fe||(t.stateNode=Dm(t.type,t.pendingProps,Ba.current,t)):t.memoizedState=Wm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Oo(t),e===null&&fe&&(l=t.stateNode=Zm(t.type,t.pendingProps,Ba.current),$e=t,Gt=!0,n=_e,rl(t.type)?(tu=n,_e=Vt(l.firstChild)):_e=n),Fe(e,t,t.pendingProps.children,a),dn(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((n=l=_e)&&(l=Qy(l,t.type,t.pendingProps,Gt),l!==null?(t.stateNode=l,$e=t,_e=Vt(l.firstChild),Gt=!1,n=!0):n=!1),n||Ya(t)),Oo(t),n=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,l=i.children,Qc(n,i)?l=null:s!==null&&Qc(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Ms(e,t,G0,null,null,a),An._currentValue=n),dn(e,t),Fe(e,t,l,a),t.child;case 6:return e===null&&fe&&((e=a=_e)&&(a=Xy(a,t.pendingProps,Gt),a!==null?(t.stateNode=a,$e=t,_e=null,e=!0):e=!1),e||Ya(t)),null;case 13:return Nh(e,t,a);case 4:return Ii(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=zl(t,null,l,a):Fe(e,t,l,a),t.child;case 11:return mh(e,t,t.type,t.pendingProps,a);case 7:return l=t.pendingProps,dn(e,t),Fe(e,t,l,a),t.child;case 8:return Fe(e,t,t.pendingProps.children,a),t.child;case 12:return Fe(e,t,t.pendingProps.children,a),t.child;case 10:return Ch(e,t,a);case 9:return n=t.type._context,l=t.pendingProps.children,jl(t),n=at(n),l=l(n),t.flags|=1,Fe(e,t,l,a),t.child;case 14:return gh(e,t,t.type,t.pendingProps,a);case 15:return ph(e,t,t.type,t.pendingProps,a);case 19:return nc(e,t,a);case 31:return J0(e,t,a);case 22:return yh(e,t,a,t.pendingProps);case 24:return jl(t),l=at(Ke),e===null?(n=Ss(),n===null&&(n=Oe,i=xs(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},Rs(t),Ka(t,Ke,n)):((e.lanes&a)!==0&&(js(e,t),si(t,null,null,a),oi()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Ka(t,Ke,l)):(l=i.cache,Ka(t,Ke,l),l!==n.cache&&bs(t,[Ke],a,!0))),Fe(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:fe&&fr(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:dn(e,t),Fe(e,t,l.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function Ma(e){e.flags|=4}function rc(e,t,a,l,n){var i;if((i=(e.mode&32)!==0)&&(i=a===null?ag(t,l):ag(t,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(sm())e.flags|=8192;else throw Al=br,Ns}else e.flags&=-16777217}function Th(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!lg(t))if(sm())e.flags|=8192;else throw Al=br,Ns}function Lr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?td():536870912,e.lanes|=t,pn|=t)}function mi(e,t){if(!fe)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function He(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function P0(e,t,a){var l=t.pendingProps;switch(gs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(t),null;case 1:return He(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Aa(Ke),Gl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ln(t)?Ma(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ys())),He(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(Ma(t),i!==null?(He(t),Th(t,i)):(He(t),rc(t,n,null,l,a))):i?i!==e.memoizedState?(Ma(t),He(t),Th(t,i)):(He(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Ma(t),He(t),rc(t,n,e,l,a)),null;case 27:if(Vi(t),a=Ba.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Ma(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return He(t),t.subtreeFlags&=-33554433,null}e=ia.current,ln(t)?rf(t):(e=Zm(n,l,a),t.stateNode=e,Ma(t))}return He(t),t.subtreeFlags&=-33554433,null;case 5:if(Vi(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Ma(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return He(t),t.subtreeFlags&=-33554433,null}if(i=ia.current,ln(t))rf(t);else{var s=ji(Ba.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?s.createElement("select",{is:l.is}):s.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?s.createElement(n,{is:l.is}):s.createElement(n)}}i[tt]=t,i[gt]=l;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(rt(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Ma(t)}}return He(t),t.subtreeFlags&=-33554433,rc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Ma(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(u(166));if(e=Ba.current,ln(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=$e,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[tt]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Em(e.nodeValue,a)),e||Ya(t,!0)}else e=ji(e).createTextNode(l),e[tt]=t,t.stateNode=e}return He(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=ln(t),a!==null){if(e===null){if(!l)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[tt]=t}else Sl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),e=!1}else a=ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Tt(t),t):(Tt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return He(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=ln(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[tt]=t}else Sl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),n=!1}else n=ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Tt(t),t):(Tt(t),null)}return Tt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Lr(t,t.updateQueue),He(t),null);case 4:return Gl(),e===null&&Gc(t.stateNode.containerInfo),t.flags|=67108864,He(t),null;case 10:return Aa(t.type),He(t),null;case 19:if(Ds(t),l=t.memoizedState,l===null)return He(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)mi(l,!1);else{if(Ie!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Nr(e),i!==null){for(t.flags|=128,mi(l,!1),e=i.updateQueue,t.updateQueue=e,Lr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)ef(a,e),a=a.sibling;return ci(t,nt.current&1|2),fe&&Ea(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Nt()>Jr&&(t.flags|=128,n=!0,mi(l,!1),t.lanes=4194304)}else{if(!n)if(e=Nr(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Lr(t,e),mi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!fe)return He(t),null}else 2*Nt()-l.renderingStartTime>Jr&&a!==536870912&&(t.flags|=128,n=!0,mi(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Nt(),e.sibling=null,i=nt.current,i=n?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||fe?ci(t,i):(a=i,ke(lt,t),ke(nt,a),ct===null&&(ct=t)),fe&&Ea(t,l.treeForkCount),e}return He(t),null;case 22:case 23:return Tt(t),As(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(He(t),t.subtreeFlags&6&&(t.flags|=8192)):He(t),a=t.updateQueue,a!==null&&Lr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&et(El),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Aa(Ke),He(t),null;case 25:return null;case 30:return t.flags|=33554432,He(t),null}throw Error(u(156,t.tag))}function ey(e,t){switch(gs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Aa(Ke),Gl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Vi(t),null;case 31:if(t.memoizedState!==null){if(Tt(t),t.alternate===null)throw Error(u(340));Sl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Tt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Sl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ds(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Gl(),null;case 10:return Aa(t.type),null;case 22:case 23:return Tt(t),As(),e!==null&&et(El),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Aa(Ke),null;case 25:return null;default:return null}}function Ah(e,t){switch(gs(t),t.tag){case 3:Aa(Ke),Gl();break;case 26:case 27:case 5:Vi(t);break;case 4:Gl();break;case 31:t.memoizedState!==null&&Tt(t);break;case 13:Tt(t);break;case 19:Ds(t);break;case 10:Aa(t.type);break;case 22:case 23:Tt(t),As(),e!==null&&et(El);break;case 24:Aa(Ke)}}function gi(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,s=a.inst;l=i(),s.destroy=l}a=a.next}while(a!==n)}}catch(f){Te(t,t.return,f)}}function Pa(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var s=l.inst,f=s.destroy;if(f!==void 0){s.destroy=void 0,n=t;var p=a,C=f;try{C()}catch(z){Te(n,p,z)}}}l=l.next}while(l!==i)}}catch(z){Te(t,t.return,z)}}function zh(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{bf(t,a)}catch(l){Te(e,e.return,l)}}}function Dh(e,t,a){a.props=Ol(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){Te(e,t,l)}}function ca(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,i=Ra(e.memoizedProps,n);(n.ref===null||n.ref.name!==i)&&(n.ref=Lm(i)),l=n.ref;break;case 7:if(e.stateNode===null){var s=new Mt(e);g(e.child,!1,Yy,s,void 0,void 0),e.stateNode=s}l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(f){Te(e,t,f)}}function it(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Te(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Te(e,t,n)}else a.current=null}function Ur(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Ym(e.stateNode,t[a])}function Oh(e){for(var t=e.return;t!==null&&(sc(t)&&Ym(e.stateNode,t.stateNode),!oc(t));)t=t.return}function pi(e){for(var t=e.return;t!==null&&(sc(t)&&Ky(e.stateNode,t.stateNode),!oc(t));)t=t.return}function oc(e){return e.tag===5||e.tag===3||e.tag===27}function sc(e){return e&&e.tag===7&&e.stateNode!==null}function cc(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Te(e,e.return,n)}}function uc(e,t,a){try{var l=e.stateNode;Cy(l,e.type,a,t),l[gt]=t}catch(n){Te(e,e.return,n)}}function Mh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&rl(e.type)||e.tag===4}function dc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Mh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&rl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fc(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ra)),Ur(e,l),we=!0;else if(n!==4&&(n===27&&(Ur(e,l),l=null,rl(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(fc(e,t,a,l),e=e.sibling;e!==null;)fc(e,t,a,l),e=e.sibling}function qr(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),Ur(e,l),we=!0;else if(n!==4&&(n===27&&(Ur(e,l),l=null,rl(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(qr(e,t,a,l),e=e.sibling;e!==null;)qr(e,t,a,l),e=e.sibling}function kh(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);rt(t,l,a),t[tt]=e,t[gt]=a}catch(i){Te(e,e.return,i)}}var Gr=!1,At=null;function _h(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Gr=!0)}var ua=null;function Hh(){var e=ua;return ua=null,e}var yt=0;function fn(e,t,a,l,n){return yt=0,Bh(e.child,t,a,l,n)}function Bh(e,t,a,l,n){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(l!==null){var f=Fc(s);l.push(f),f.view&&(i=!0)}else i||Fc(s).view&&(i=!0);Gr=!0,Hm(s,yt===0?t:t+"_"+yt,a),yt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Bh(e.child,t,a,l,n)&&(i=!0));e=e.sibling}return i}function da(e,t){for(;e!==null;)e.tag===5?Bm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||da(e.child,t)),e=e.sibling}function Ir(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ir(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=ja(t.default,t.share),t!=="none"&&(fn(e,a,t,null,!1)||da(e.child,!1))}e=e.sibling}}function hc(e,t){if(e.tag===30){var a=e.stateNode,l=e.memoizedProps,n=Ra(l,a),i=ja(l.default,a.paired?l.share:l.enter);i!=="none"?fn(e,n,i,null,!1)?(Ir(e),a.paired||t||xn(e,l.onEnter)):da(e.child,!1):Ir(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)hc(e,t),e=e.sibling;else Ir(e)}function mc(e){if(At!==null&&At.size!==0){var t=At;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=t.get(l);if(n!==void 0){var i=ja(a.default,a.share);if(i!=="none"&&(fn(e,l,i,null,!1)?(i=e.stateNode,n.paired=i,i.paired=n,xn(e,a.onShare)):da(e.child,!1)),t.delete(l),t.size===0)break}}}mc(e)}e=e.sibling}}}function gc(e){if(e.tag===30){var t=e.memoizedProps,a=Ra(t,e.stateNode),l=At!==null?At.get(a):void 0,n=ja(t.default,l!==void 0?t.share:t.exit);n!=="none"&&(fn(e,a,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,At.delete(a),xn(e,t.onShare)):xn(e,t.onExit):da(e.child,!1)),At!==null&&mc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gc(e),e=e.sibling;else At!==null&&mc(e)}function Lh(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Ra(t,e.stateNode);t=ja(t.default,t.update),e.flags&=-5,t!=="none"&&fn(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Lh(e);e=e.sibling}}function pc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,da(e.child,!1))}pc(e)}e=e.sibling}}function Vr(e){if(e.tag===30)e.stateNode.paired=null,da(e.child,!1),pc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vr(e),e=e.sibling;else pc(e)}function Uh(e){for(e=e.child;e!==null;)e.tag===30?da(e.child,!1):(e.subtreeFlags&33554432)!==0&&Uh(e),e=e.sibling}function yc(e,t,a,l,n,i,s){for(var f=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(i!==null&&yt<i.length){var C=i[yt],z=Fc(p);(C.view||z.view)&&(f=!0);var M;if(M=(e.flags&4)===0)if(z.clip)M=!0;else{M=C.rect;var S=z.rect;M=M.y!==S.y||M.x!==S.x||M.height!==S.height||M.width!==S.width}M&&(e.flags|=4),z.abs?z=!C.abs:(C=C.rect,z=z.rect,z=C.height!==z.height||C.width!==z.width),z&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Hm(p,yt===0?a:a+"_"+yt,n),f&&(e.flags&4)!==0||(ua===null&&(ua=[]),ua.push(p,yt===0?l:l+"_"+yt,t.memoizedProps)),yt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:yc(e,t.child,a,l,n,i,s)&&(f=!0));t=t.sibling}return f}function qh(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,l=e.stateNode,n=Ra(a,l),i=ja(a.default,a.update),s;s=e.memoizedState,e.memoizedState=null,l=e;var f=e.child;yt=0,n=yc(l,f,n,n,i,s,!1),(e.flags&4)!==0&&n&&xn(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&qh(e);e=e.sibling}}var We=!1,Ce=!1,fa=!1,vc=!1,Gh=typeof WeakSet=="function"?WeakSet:Set,Pe=null,ha=!1,yi=!1,Yr=!1,bc=!1;function ty(e,t,a){if(e=e.containerInfo,Yc=zn,e=Yd(e),is(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{l.nodeType,s.nodeType}catch{l=null;break e}var f=0,p=-1,C=-1,z=0,M=0,S=e,A=null;t:for(;;){for(var Q;S!==l||i!==0&&S.nodeType!==3||(p=f+i),S!==s||n!==0&&S.nodeType!==3||(C=f+n),S.nodeType===3&&(f+=S.nodeValue.length),(Q=S.firstChild)!==null;)A=S,S=Q;for(;;){if(S===e)break t;if(A===l&&++z===i&&(p=f),A===s&&++M===n&&(C=f),(Q=S.nextSibling)!==null)break;S=A,A=S.parentNode}S=Q}l=p===-1||C===-1?null:{start:p,end:C}}else l=null}l=l||{start:0,end:0}}else l=null;for(Kc={focusedElem:e,selectionRange:l},zn=!1,a=(a&335544064)===a,Pe=t,t=a?9270:1024;Pe!==null;){if(e=Pe,a&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)a&&gc(l[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&_h(e),Kr(a);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&gc(l),Kr(a);continue}else if(l!==null&&l.memoizedState!==null){a&&_h(e),Kr(a);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,Pe=l):(a&&Lh(e),Kr(a))}}At=null}function Kr(e){for(;Pe!==null;){var t=Pe,a=e,l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var s=Ol(t.type,n);a=i.getSnapshotBeforeUpdate(s,l),i.__reactInternalSnapshotBeforeUpdate=a}catch(f){Te(t,t.return,f)}}break;case 3:if((n&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)Wc(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Wc(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=Ra(l.memoizedProps,l.stateNode),n=t.memoizedProps,n=ja(n.default,n.update),n!=="none"&&fn(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(u(163))}if(l=t.sibling,l!==null){l.return=t.return,Pe=l;break}Pe=t.return}}function Ih(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ma(e,a),l&4&&gi(5,a);break;case 1:if(ma(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Te(a,a.return,s)}else{var n=Ol(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Te(a,a.return,s)}}l&64&&zh(a),l&512&&ca(a,a.return);break;case 3:if(ma(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{bf(e,t)}catch(s){Te(a,a.return,s)}}break;case 27:t===null&&l&4&&kh(a);case 26:case 5:ma(e,a),t===null&&l&4&&cc(a),l&512&&ca(a,a.return);break;case 12:ma(e,a);break;case 31:ma(e,a),l&4&&Qh(e,a);break;case 13:ma(e,a),l&4&&Xh(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=hy.bind(null,a),Zy(e,a))));break;case 22:if(l=a.memoizedState!==null||We,!l){var i=t!==null&&t.memoizedState!==null||Ce;t=We,n=Ce,We=l,(Ce=i)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),Jt(e,a,l)):ma(e,a),We=t,Ce=n}break;case 30:ma(e,a),l&512&&ca(a,a.return);break;case 7:l&512&&ca(a,a.return);default:ma(e,a)}}function xc(e,t){for(e=e.child;e!==null;)Vh(e,t),e=e.sibling}function Vh(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;n.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(p){Te(e,e.return,p)}wc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,we=!0}catch(p){Te(e,e.return,p)}break;case 18:try{var f=e.stateNode;t?_m(f,!0):_m(e.stateNode,!1)}catch(p){Te(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&xc(e,t);break;default:xc(e,t)}}function wc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,l=t;switch(a.tag){case 4:Vh(a,l);break e;case 22:a.memoizedState===null&&wc(a,l);break e;default:wc(a,l)}}e=e.sibling}}function Yh(e){var t=e.alternate;t!==null&&(e.alternate=null,Yh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ji(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,vt=!1;function Zt(e,t,a){for(a=a.child;a!==null;)Kh(e,t,a),a=a.sibling}function Kh(e,t,a){if(Rt&&typeof Rt.onCommitFiberUnmount=="function")try{Rt.onCommitFiberUnmount(qn,a)}catch{}switch(a.tag){case 26:Ce||it(a,t),Zt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ce&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ce||it(a,t),pi(a);var l=Be,n=vt;rl(a.type)&&(Be=a.stateNode,vt=!1),Zt(e,t,a),Fm(a.stateNode,a.type,a.memoizedProps),Be=l,vt=n;break;case 5:Ce||it(a,t),pi(a);case 6:if(a.tag===6&&pi(a),l=Be,n=vt,Be=null,Zt(e,t,a),Be=l,vt=n,Be!==null)if(vt)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(a.stateNode),we=!0}catch(i){Te(a,t,i)}else try{Be.removeChild(a.stateNode),we=!0}catch(i){Te(a,t,i)}break;case 18:Be!==null&&(vt?(e=Be,km(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Dn(e)):km(Be,a.stateNode));break;case 4:l=Be,n=vt,Be=a.stateNode.containerInfo,vt=!0,Zt(e,t,a),Be=l,vt=n;break;case 0:case 11:case 14:case 15:Pa(2,a,t),Ce||Pa(4,a,t),Zt(e,t,a);break;case 1:Ce||(it(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Dh(a,t,l)),Zt(e,t,a);break;case 21:Zt(e,t,a);break;case 22:Ce=(l=Ce)||a.memoizedState!==null,Zt(e,t,a),Ce=l;break;case 30:it(a,t),Zt(e,t,a);break;case 7:Ce||it(a,t),Zt(e,t,a);break;default:Zt(e,t,a)}}function Qh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Dn(e)}catch(a){Te(t,t.return,a)}}}function Xh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Dn(e)}catch(a){Te(t,t.return,a)}}function ay(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Gh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Gh),t;default:throw Error(u(435,e.tag))}}function Qr(e,t){var a=ay(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=my.bind(null,e,l);l.then(n,n)}})}function ft(e,t,a){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var i=l[n],s=e,f=t,p=f;e:for(;p!==null;){switch(p.tag){case 27:if(rl(p.type)){Be=p.stateNode,vt=!1;break e}break;case 5:Be=p.stateNode,vt=!1;break e;case 3:case 4:Be=p.stateNode.containerInfo,vt=!0;break e}p=p.return}if(Be===null)throw Error(u(160));Kh(s,f,i),Be=null,vt=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Zh(t,e,a),t=t.sibling}var Ft=null;function Zh(e,t,a){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var s=l[i];s.ref.impl=s.nextImpl}ft(t,e,a),ht(e),n&4&&(Pa(3,e,e.return),gi(3,e),Pa(5,e,e.return));break;case 1:ft(t,e,a),ht(e),n&512&&(Ce||l===null||it(l,l.return)),n&64&&We&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=Ft,ft(t,e,a),ht(e),n&512&&(Ce||l===null||it(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null)if(We)e.stateNode=Dm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=i.ownerDocument||i;t:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[Vn]||l[tt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),rt(l,t,a),l[tt]=e,Je(l),t=l;break e;case"link":if(i=tg("link","href",n).get(t+(a.href||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(s,1);break t}}l=n.createElement(t),rt(l,t,a),n.head.appendChild(l);break;case"meta":if(i=tg("meta","content",n).get(t+(a.content||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(s,1);break t}}l=n.createElement(t),rt(l,t,a),n.head.appendChild(l);break;default:throw Error(u(468,t))}l[tt]=e,Je(l),t=l}e.stateNode=t}else We||iu(i,e.type,e.stateNode);else e.stateNode=eg(i,a,e.memoizedProps);else n!==a?(n===null?(t=l.stateNode,t===null||Ce||t.parentNode.removeChild(t)):n.count--,a===null?We||iu(i,e.type,e.stateNode):eg(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&uc(e,e.memoizedProps,l.memoizedProps);break;case 27:ft(t,e,a),ht(e),n&512&&(Ce||l===null||it(l,l.return)),l!==null&&n&4&&uc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=fa,fa=!1,ft(t,e,a),fa=i,ht(e),n&512&&(Ce||l===null||it(l,l.return)),e.flags&32){t=e.stateNode;try{Xl(t,""),we=!0}catch(z){Te(e,e.return,z)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,uc(e,t,l!==null?l.memoizedProps:t)),n&1024&&(vc=!0);break;case 6:if(ft(t,e,a),ht(e),n&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,we=!0}catch(z){Te(e,e.return,z)}}break;case 3:if(we=!1,oo=null,i=Ft,Ft=Ci(t.containerInfo),ft(t,e,a),Ft=i,ht(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{Dn(t.containerInfo)}catch(z){Te(e,e.return,z)}vc&&(vc=!1,Fh(e)),we=!1;break;case 4:n=fa,fa=We,l=md(),i=Ft,Ft=Ci(e.stateNode.containerInfo),ft(t,e,a),ht(e),Ft=i,we&&yi&&(Yr=!0),we=l,fa=n;break;case 12:ft(t,e,a),ht(e);break;case 31:ft(t,e,a),ht(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Qr(e,t)));break;case 13:ft(t,e,a),ht(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Fr=Nt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Qr(e,t)));break;case 22:i=e.memoizedState!==null,s=l!==null&&l.memoizedState!==null;var f=We,p=Ce,C=fa;We=f||i,fa=C||i,Ce=p||s,ft(t,e,a),Ce=p,fa=C,We=f,ht(e),n&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||s||We||Ce||(t=s||Ce,a=We,l=Ce,We=i||We,Ce=t,el(e,2),We=a,Ce=l),!i&&fa||xc(e,i)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Qr(e,a))));break;case 19:ft(t,e,a),ht(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Qr(e,t)));break;case 30:n&512&&(Ce||l===null||it(l,l.return)),n=md(),i=yi,s=(a&335544064)===a,f=e.memoizedProps,yi=s&&ja(f.default,f.update)!=="none",ft(t,e,a),ht(e),s&&l!==null&&we&&(e.flags|=4),yi=i,we=n;break;case 21:break;case 7:n&512&&(Ce||l===null||it(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ft(t,e,a),ht(e)}}function ht(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(Mh(l)){a=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(sc(n)){var i=n.stateNode;l===null?l=[i]:l.push(i)}if(oc(n))break;n=n.return}var s=l;if(a==null)throw Error(u(160));switch(a.tag){case 27:var f=a.stateNode,p=dc(e);qr(e,p,f,s);break;case 5:var C=a.stateNode;a.flags&32&&(Xl(C,""),a.flags&=-33);var z=dc(e);qr(e,z,C,s);break;case 3:case 4:var M=a.stateNode.containerInfo,S=dc(e);fc(e,S,M,s);break;default:throw Error(u(161))}}catch(A){Te(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Fh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Fh(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,zn=!0,t.reset(),zn=!1),e=e.sibling}}function hn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Jh(t,e),t=t.sibling;else qh(t)}function Jh(e,t){var a=e.alternate;if(a===null)hc(e,!1);else switch(e.tag){case 3:if(bc=ha=!1,Hh(),hn(t,e),!ha&&!Yr){if(e=ua,e!==null)for(var l=0;l<e.length;l+=3){a=e[l];var n=e[l+1];Bm(a,e[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bc=!0}ua=null;break;case 5:hn(t,e);break;case 4:l=ha,ha=!1,hn(t,e),ha&&(Yr=!0),ha=l;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?hc(e,!1):hn(t,e));break;case 30:l=ha,n=Hh(),ha=!1,hn(t,e),ha&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;t=Ra(i,s),s=Ra(a.memoizedProps,s);var f=ja(i.default,i.update);f==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,yt=0,t=yc(e,a,t,s,f,i,!0),yt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(xn(e,e.memoizedProps.onUpdate),ua=n):n!==null&&(n.push.apply(n,ua),ua=n),ha=(e.flags&32)!==0?!0:l;break;default:hn(t,e)}}function ma(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ih(e,t.alternate,t),t=t.sibling}function el(e,t){for(e=e.child;e!==null;){var a=e,l=t;switch(a.tag){case 0:case 11:case 14:case 15:Pa(4,a,a.return),el(a,l);break;case 1:it(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Dh(a,a.return,n),el(a,l);break;case 27:(l&2)!==0&&Fm(a.stateNode,a.type,a.memoizedProps);case 5:it(a,a.return),a.tag!==5&&a.tag!==27||pi(a),el(a,l);break;case 6:pi(a);break;case 26:it(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||Ce||n.parentNode.removeChild(n),el(a,l);break;case 22:a.memoizedState===null&&el(a,l);break;case 30:it(a,a.return),el(a,l);break;case 7:it(a,a.return);default:el(a,l)}e=e.sibling}}function Jt(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,s=i.flags,f=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:Jt(n,i,a),gi(4,i);break;case 1:if(Jt(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(z){Te(l,l.return,z)}if(l=i,n=l.updateQueue,n!==null){var p=l.stateNode;try{var C=n.shared.hiddenCallbacks;if(C!==null)for(n.shared.hiddenCallbacks=null,n=0;n<C.length;n++)vf(C[n],p)}catch(z){Te(l,l.return,z)}}f&&s&64&&zh(i),ca(i,i.return);break;case 27:(a&2)!==0&&kh(i);case 5:i.tag!==5&&i.tag!==27||Oh(i),Jt(n,i,a),f&&l===null&&s&4&&cc(i),ca(i,i.return);break;case 6:Oh(i);break;case 26:p=i.stateNode,i.memoizedState!==null||p===null||We||iu(Ci(p.ownerDocument),i.type,p),Jt(n,i,a),f&&l===null&&s&4&&cc(i),ca(i,i.return);break;case 12:Jt(n,i,a);break;case 31:Jt(n,i,a),f&&s&4&&Qh(n,i);break;case 13:Jt(n,i,a),f&&s&4&&Xh(n,i);break;case 22:i.memoizedState===null&&Jt(n,i,a),ca(i,i.return);break;case 30:Jt(n,i,a),ca(i,i.return);break;case 7:ca(i,i.return);default:Jt(n,i,a)}t=t.sibling}}function Sc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ai(a))}function Nc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ai(e))}function It(e,t,a,l){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)$h(e,t,a,l),t=t.sibling;else n&&Uh(t)}function $h(e,t,a,l){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Vr(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:It(e,t,a,l),i&2048&&gi(9,t);break;case 1:It(e,t,a,l);break;case 3:It(e,t,a,l),n&&bc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&ai(i)));break;case 12:if(i&2048){It(e,t,a,l),i=t.stateNode;try{var s=t.memoizedProps,f=s.id,p=s.onPostCommit;typeof p=="function"&&p(f,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(C){Te(t,t.return,C)}}else It(e,t,a,l);break;case 31:It(e,t,a,l);break;case 13:It(e,t,a,l);break;case 23:break;case 22:s=t.stateNode,f=t.alternate,t.memoizedState!==null?(n&&f!==null&&f.memoizedState===null&&Vr(f),s._visibility&2?It(e,t,a,l):vi(e,t)):(n&&f!==null&&f.memoizedState!==null&&Vr(t),s._visibility&2?It(e,t,a,l):(s._visibility|=2,mn(e,t,a,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Sc(f,t);break;case 24:It(e,t,a,l),i&2048&&Nc(t.alternate,t);break;case 30:n&&(i=t.alternate,i!==null&&(da(i.child,!0),da(t.child,!0))),It(e,t,a,l);break;default:It(e,t,a,l)}}function mn(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,f=a,p=l,C=s.flags;switch(s.tag){case 0:case 11:case 15:mn(i,s,f,p,n),gi(8,s);break;case 23:break;case 22:var z=s.stateNode;s.memoizedState!==null?z._visibility&2?mn(i,s,f,p,n):vi(i,s):(z._visibility|=2,mn(i,s,f,p,n)),n&&C&2048&&Sc(s.alternate,s);break;case 24:mn(i,s,f,p,n),n&&C&2048&&Nc(s.alternate,s);break;default:mn(i,s,f,p,n)}t=t.sibling}}function vi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:vi(a,l),n&2048&&Sc(l.alternate,l);break;case 24:vi(a,l),n&2048&&Nc(l.alternate,l);break;default:vi(a,l)}t=t.sibling}}var Ml=8192;function kl(e,t,a){if(e.subtreeFlags&Ml)for(e=e.child;e!==null;)Wh(e,t,a),e=e.sibling}function Wh(e,t,a){switch(e.tag){case 26:kl(e,t,a),e.flags&Ml&&(e.memoizedState!==null?sv(a,Ft,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&ig(a,e)));break;case 5:kl(e,t,a),e.flags&Ml&&(e=e.stateNode,(t&335544128)===t&&ig(a,e));break;case 3:case 4:var l=Ft;Ft=Ci(e.stateNode.containerInfo),kl(e,t,a),Ft=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Ml,Ml=16777216,kl(e,t,a),Ml=l):kl(e,t,a));break;case 30:if((e.flags&Ml)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,At===null&&(At=new Map),At.set(l,n)}kl(e,t,a);break;default:kl(e,t,a)}}function Ph(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function bi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Pe=l,tm(l,e)}Ph(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)em(e),e=e.sibling}function em(e){switch(e.tag){case 0:case 11:case 15:bi(e),e.flags&2048&&Pa(9,e,e.return);break;case 3:bi(e);break;case 12:bi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xr(e)):bi(e);break;default:bi(e)}}function Xr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Pe=l,tm(l,e)}Ph(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Pa(8,t,t.return),Xr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Xr(t));break;default:Xr(t)}e=e.sibling}}function tm(e,t){for(;Pe!==null;){var a=Pe;switch(a.tag){case 0:case 11:case 15:Pa(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:ai(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Pe=l;else e:for(a=e;Pe!==null;){l=Pe;var n=l.sibling,i=l.return;if(Yh(l),l===a){Pe=null;break e}if(n!==null){n.return=i,Pe=n;break e}Pe=i}}}var ly={getCacheForType:function(e){var t=at(Ke),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return at(Ke).controller.signal}},ny=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Oe=null,he=null,ge=0,Ee=0,zt=null,tl=!1,gn=!1,Rc=!1,ka=0,Ie=0,al=0,_l=0,Zr=0,Dt=0,pn=0,xi=null,bt=null,jc=!1,Fr=0,am=0,Jr=1/0,$r=null,ll=null,qe=0,$t=null,Hl=null,ga=0,Cc=0,Ec=null,lm=null,yn=null,vn=null,bn=null,wi=0,Wr=null;function Ot(){return(Ne&2)!==0&&ge!==0?ge&-ge:$.T!==null?Bc():id()}function nm(){if(Dt===0)if((ge&536870912)===0||fe){var e=Qi;Qi<<=1,(Qi&3932160)===0&&(Qi=262144),Dt=e}else Dt=536870912;return e=lt.current,e!==null&&(e.flags|=32),Dt}function xn(e,t){if(t!=null){var a=e.stateNode,l=a.ref;l===null&&(l=a.ref=Lm(Ra(e.memoizedProps,a))),vn===null&&(vn=[]),vn.push(t.bind(null,l))}}function xt(e,t,a){(e===Oe&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(wn(e,0),nl(e,ge,Dt,!1)),In(e,a),((Ne&2)===0||e!==Oe)&&(e===Oe&&((Ne&2)===0&&(_l|=a),Ie===4&&nl(e,ge,Dt,!1)),pa(e))}function im(e,t,a){if((Ne&6)!==0)throw Error(u(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Gn(e,t),n=l?oy(e,t):Ac(e,t,!0),i=l;do{if(n===0){gn&&!l&&nl(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!iy(a)){n=Ac(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var f=e;n=xi;var p=f.current.memoizedState.isDehydrated;if(p&&(wn(f,s).flags|=256),s=Ac(f,s,!1),s!==2&&s!==6){if(Rc&&!p){f.errorRecoveryDisabledLanes|=i,_l|=i,n=4;break e}i=bt,bt=n,i!==null&&(bt===null?bt=i:bt.push.apply(bt,i))}n=s}if(i=!1,n!==2)continue}}if(n===1){wn(e,0),nl(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:nl(l,t,Dt,!tl);break e;case 2:bt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=Fr+300-Nt(),10<n)){if(nl(l,t,Dt,!tl),Zi(l,0,!0)!==0)break e;ga=t,l.timeoutHandle=Zc(rm.bind(null,l,a,bt,$r,jc,t,Dt,_l,pn,tl,i,"Throttled",-0,0),n);break e}rm(l,a,bt,$r,jc,t,Dt,_l,pn,tl,i,null,-0,0)}}break}while(!0);pa(e)}function rm(e,t,a,l,n,i,s,f,p,C,z,M,S,A){e.timeoutHandle=-1;var Q=t.subtreeFlags,F=(i&335544064)===i;if(M=null,(F||Q&8192||(Q&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ra},At=null,Wh(t,i,M),F&&(Q=M,F=e.containerInfo,F=(F.nodeType===9?F:F.ownerDocument).__reactViewTransition,F!=null&&(Q.count++,Q.waitingForViewTransition=!0,Q=Ai.bind(Q),F.finished.then(Q,Q))),Q=(i&62914560)===i?Fr-Nt():(i&4194048)===i?am-Nt():0,Q=cv(M,Q),Q!==null)){ga=i,e.cancelPendingCommit=Q(mm.bind(null,e,t,i,a,l,n,s,f,p,C,z,M,null,S,A)),nl(e,i,s,!C);return}mm(e,t,i,a,l,n,s,f,p,C,z,M)}function iy(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!Et(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function nl(e,t,a,l){t=ed(e,t),t&=~Zr,t&=~_l,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-jt(n),s=1<<i;l[i]=-1,n&=~s}a!==0&&ad(e,a,t)}function Pr(){return(Ne&6)===0?(Si(0),!1):!0}function Tc(){if(he!==null){if(Ee===0)var e=he.return;else e=he,Ta=Nl=null,Hs(e),on=null,ii=0,e=he;for(;e!==null;)Ah(e.alternate,e),e=e.return;he=null}}function wn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Ay(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ga=0,Tc(),Oe=e,he=a=Ca(e.current,null),ge=t,Ee=0,zt=null,tl=!1,gn=Gn(e,t),Rc=!1,pn=Dt=Zr=_l=al=Ie=0,bt=xi=null,jc=!1,ka=ed(e,t),or(),a}function om(e,t){ue=null,$.H=Or,t===rn||t===vr?(t=mf(),Ee=3):t===Ns?(t=mf(),Ee=4):Ee=t===$s?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,zt=t,he===null&&(Ie=1,Mr(e,Lt(t,e.current)))}function sm(){var e=lt.current;return e===null?!0:(ge&4194048)===ge?ct===null:(ge&62914560)===ge||(ge&536870912)!==0?e===ct:!1}function cm(){var e=$.H;return $.H=Or,e===null?Or:e}function um(){var e=$.A;return $.A=ly,e}function eo(){Ie=4,tl||(ge&4194048)!==ge&&lt.current!==null||(gn=!0),(al&134217727)===0&&(_l&134217727)===0||Oe===null||nl(Oe,ge,Dt,!1)}function Ac(e,t,a){var l=Ne;Ne|=2;var n=cm(),i=um();(Oe!==e||ge!==t)&&($r=null,wn(e,t)),t=!1;var s=Ie;e:do try{if(Ee!==0&&he!==null){var f=he,p=zt;switch(Ee){case 8:Tc(),s=6;break e;case 3:case 2:case 9:case 6:lt.current===null&&(t=!0);var C=Ee;if(Ee=0,zt=null,Sn(e,f,p,C),a&&gn){s=0;break e}break;default:C=Ee,Ee=0,zt=null,Sn(e,f,p,C)}}ry(),s=Ie;break}catch(z){om(e,z)}while(!0);return t&&e.shellSuspendCounter++,Ta=Nl=null,Ne=l,$.H=n,$.A=i,he===null&&(Oe=null,ge=0,or()),s}function ry(){for(;he!==null;)dm(he)}function oy(e,t){var a=Ne;Ne|=2;var l=cm(),n=um();Oe!==e||ge!==t?($r=null,Jr=Nt()+500,wn(e,t)):gn=Gn(e,t);e:do try{if(Ee!==0&&he!==null){t=he;var i=zt;t:switch(Ee){case 1:Ee=0,zt=null,Sn(e,t,i,1);break;case 2:case 9:if(ff(i)){Ee=0,zt=null,fm(t);break}t=function(){Ee!==2&&Ee!==9||Oe!==e||(Ee=7),pa(e)},i.then(t,t);break e;case 3:Ee=7;break e;case 4:Ee=5;break e;case 7:ff(i)?(Ee=0,zt=null,fm(t)):(Ee=0,zt=null,Sn(e,t,i,7));break;case 5:var s=null;switch(he.tag){case 26:s=he.memoizedState;case 5:case 27:var f=he;if(s?lg(s):f.stateNode.complete){Ee=0,zt=null;var p=f.sibling;if(p!==null)he=p;else{var C=f.return;C!==null?(he=C,to(C)):he=null}break t}}Ee=0,zt=null,Sn(e,t,i,5);break;case 6:Ee=0,zt=null,Sn(e,t,i,6);break;case 8:Tc(),Ie=6;break e;default:throw Error(u(462))}}sy();break}catch(z){om(e,z)}while(!0);return Ta=Nl=null,$.H=l,$.A=n,Ne=a,he!==null?0:(Oe=null,ge=0,or(),Ie)}function sy(){for(;he!==null&&!jp();)dm(he)}function dm(e){var t=Eh(e.alternate,e,ka);e.memoizedProps=e.pendingProps,t===null?to(e):he=t}function fm(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=xh(a,t,t.pendingProps,t.type,void 0,ge);break;case 11:t=xh(a,t,t.pendingProps,t.type.render,t.ref,ge);break;case 5:Hs(t);var l=t;l===$e&&(fe?(hr(l),l.tag===5&&l.stateNode!=null&&(_e=l.stateNode)):(hr(l),fe=!0));default:Ah(a,t),t=he=ef(t,ka),t=Eh(a,t,ka)}e.memoizedProps=e.pendingProps,t===null?to(e):he=t}function Sn(e,t,a,l){Ta=Nl=null,Hs(t),on=null,ii=0;var n=t.return;try{if(F0(e,n,t,a,ge)){Ie=1,Mr(e,Lt(a,e.current)),he=null;return}}catch(i){if(n!==null)throw he=n,i;Ie=1,Mr(e,Lt(a,e.current)),he=null;return}t.flags&32768?(fe||l===1?e=!0:gn||(ge&536870912)!==0?e=!1:(tl=e=!0,(l===2||l===9||l===3||l===6)&&(l=lt.current,l!==null&&l.tag===13&&(l.flags|=16384))),hm(t,e)):to(t)}function to(e){var t=e;do{if((t.flags&32768)!==0){hm(t,tl);return}e=t.return;var a=P0(t.alternate,t,ka);if(a!==null){he=a;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);Ie===0&&(Ie=5)}function hm(e,t){do{var a=ey(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Ie=6,he=null}function mm(e,t,a,l,n,i,s,f,p,C,z,M){e.cancelPendingCommit=null;do ao();while(qe!==0);if((Ne&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===Oe&&(he=Oe=null,ge=0),Hl=t,$t=e,ga=a,Ec=n,lm=l,cy(e,t,a,s,f,p,M)}}function cy(e,t,a,l,n,i,s){var f=t.lanes|t.childLanes;if(Cc=f,f|=us,_p(e,a,f,l,n,i),vn=null,(a&335544064)===a?(bn=B0(e),l=10262):(bn=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,gy(Yi,function(){return Mc(),null})):(e.callbackNode=null,e.callbackPriority=0),Gr=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=$.T,$.T=null,n=oe.p,oe.p=2,i=Ne,Ne|=4;try{ty(e,t,a)}finally{Ne=i,oe.p=n,$.T=l}}qe=1,Gr?yn=_y(s,e.containerInfo,bn,zc,Dc,dy,Oc,Mc,uy):(zc(),Dc(),Oc())}function uy(e){if(qe!==0){var t=$t.onRecoverableError;t(e,{componentStack:null})}}function dy(){qe===3&&(qe=0,Jh(Hl,$t),qe=4)}function zc(){if(qe===1){qe=0;var e=$t,t=Hl,a=ga,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=$.T,$.T=null;var n=oe.p;oe.p=2;var i=Ne;Ne|=4;try{yi=Yr=!1,Zh(t,e,a),a=Kc;var s=Yd(e.containerInfo),f=a.focusedElem,p=a.selectionRange;if(s!==f&&f&&f.ownerDocument&&Vd(f.ownerDocument.documentElement,f)){if(p!==null&&is(f)){var C=p.start,z=p.end;if(z===void 0&&(z=C),"selectionStart"in f)f.selectionStart=C,f.selectionEnd=Math.min(z,f.value.length);else{var M=f.ownerDocument||document,S=M&&M.defaultView||window;if(S.getSelection){var A=S.getSelection(),Q=f.textContent.length,F=Math.min(p.start,Q),de=p.end===void 0?F:Math.min(p.end,Q);!A.extend&&F>de&&(s=de,de=F,F=s);var j=Id(f,F),b=Id(f,de);if(j&&b&&(A.rangeCount!==1||A.anchorNode!==j.node||A.anchorOffset!==j.offset||A.focusNode!==b.node||A.focusOffset!==b.offset)){var T=M.createRange();T.setStart(j.node,j.offset),A.removeAllRanges(),F>de?(A.addRange(T),A.extend(b.node,b.offset)):(T.setEnd(b.node,b.offset),A.addRange(T))}}}}for(M=[],A=f;A=A.parentNode;)A.nodeType===1&&M.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<M.length;f++){var O=M[f];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}zn=!!Yc,Kc=Yc=null}finally{Ne=i,oe.p=n,$.T=l}}e.current=t,qe=2}}function Dc(){if(qe===2){qe=0;var e=$t,t=Hl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=$.T,$.T=null;var l=oe.p;oe.p=2;var n=Ne;Ne|=4;try{Ih(e,t.alternate,t)}finally{Ne=n,oe.p=l,$.T=a}}qe=3}}function Oc(){if(qe===4||qe===3){qe=0;var e=yn;yn=null,Cp();var t=$t,a=Hl,l=ga,n=lm,i=(l&335544064)===l?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?qe=5:(qe=0,Hl=$t=null,gm(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(ll=null),Go(l),a=a.stateNode,Rt&&typeof Rt.onCommitFiberRoot=="function")try{Rt.onCommitFiberRoot(qn,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=$.T,i=oe.p,oe.p=2,$.T=null;try{for(var s=t.onRecoverableError,f=0;f<n.length;f++){var p=n[f];s(p.value,{componentStack:p.stack})}}finally{$.T=a,oe.p=i}}if(n=vn,s=bn,bn=null,n!==null&&(vn=null,s===null&&(s=[]),e!==null))for(p=0;p<n.length;p++)a=(0,n[p])(s),a!==void 0&&e.finished.finally(a);(ga&3)!==0&&ao(),pa(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===Wr?wi++:(wi=0,Wr=t):(wi=0,Wr=null),Si(0)}}function gm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ai(t)))}function ao(){return yn!==null&&(yn.skipTransition(),yn=null),zc(),Dc(),Oc(),Mc()}function Mc(){if(qe!==5)return!1;var e=$t,t=Cc;Cc=0;var a=Go(ga),l=$.T,n=oe.p;try{oe.p=32>a?32:a,$.T=null,a=Ec,Ec=null;var i=$t,s=ga;if(qe=0,Hl=$t=null,ga=0,(Ne&6)!==0)throw Error(u(331));var f=Ne;if(Ne|=4,em(i.current),$h(i,i.current,s,a),Ne=f,Si(0,!1),Rt&&typeof Rt.onPostCommitFiberRoot=="function")try{Rt.onPostCommitFiberRoot(qn,i)}catch{}return!0}finally{oe.p=n,$.T=l,gm(e,t)}}function pm(e,t,a){t=Lt(a,t),t=Js(e.stateNode,t,2),e=Fa(e,t,2),e!==null&&(In(e,2),pa(e))}function Te(e,t,a){if(e.tag===3)pm(e,e,a);else for(;t!==null;){if(t.tag===3){pm(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ll===null||!ll.has(l))){e=Lt(a,e),a=fh(2),l=Fa(t,a,2),l!==null&&(hh(a,l,t,e),In(l,2),pa(l));break}}t=t.return}}function kc(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new ny;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(Rc=!0,n.add(a),e=fy.bind(null,e,t,a),t.then(e,e))}function fy(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Oe===e&&(ge&a)===a&&((Ie===4||Ie===3&&(ge&62914560)===ge&&300>Nt()-Fr)&&(Ne&2)===0?wn(e,0):Zr|=a,pn===ge&&(pn=0)),pa(e)}function ym(e,t){t===0&&(t=td()),e=xl(e,t),e!==null&&(In(e,t),pa(e))}function hy(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),ym(e,a)}function my(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(u(314))}l!==null&&l.delete(t),ym(e,a)}function gy(e,t){return Bo(e,t)}var Nn=null,Rn=null,_c=!1,lo=!1,Hc=!1,il=0;function pa(e){e!==Rn&&e.next===null&&(Rn===null?Nn=Rn=e:Rn=Rn.next=e),lo=!0,_c||(_c=!0,yy())}function Si(e,t){if(!Hc&&lo){Hc=!0;do for(var a=!1,l=Nn;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var s=l.suspendedLanes,f=l.pingedLanes;i=(1<<31-jt(42|e)+1)-1,i&=n&~(s&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,wm(l,i))}else i=ge,i=Zi(l,l===Oe?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Gn(l,i)||(a=!0,wm(l,i));l=l.next}while(a);Hc=!1}}function py(){vm()}function vm(){lo=_c=!1;var e=0;il!==0&&Ty()&&(e=il);for(var t=Nt(),a=null,l=Nn;l!==null;){var n=l.next,i=bm(l,t);i===0?(l.next=null,a===null?Nn=n:a.next=n,n===null&&(Rn=a)):(a=l,(e!==0||(i&3)!==0)&&(lo=!0)),l=n}qe!==0&&qe!==5||Si(e),il!==0&&(il=0)}function bm(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-jt(i),f=1<<s,p=n[s];p===-1?((f&a)===0||(f&l)!==0)&&(n[s]=kp(f,t)):p<=t&&(e.expiredLanes|=f),i&=~f}if(t=Oe,a=ge,a=Zi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Lo(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Gn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Lo(l),Go(a)){case 2:case 8:a=Wu;break;case 32:a=Yi;break;case 268435456:a=Pu;break;default:a=Yi}return l=xm.bind(null,e),a=Bo(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Lo(l),e.callbackPriority=2,e.callbackNode=null,2}function xm(e,t){if(qe!==0&&qe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ao()&&e.callbackNode!==a)return null;var l=ge;return l=Zi(e,e===Oe?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(im(e,l,t),bm(e,Nt()),e.callbackNode!=null&&e.callbackNode===a?xm.bind(null,e):null)}function wm(e,t){if(ao())return null;im(e,t,!0)}function yy(){zy(function(){(Ne&6)!==0?Bo($u,py):vm()})}function Bc(){if(il===0){var e=Cl;e===0&&(e=Ki,Ki<<=1,(Ki&261888)===0&&(Ki=256)),il=e}return il}function Sm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pi(e)}function vy(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=Sm((n[gt]||null).action),s=l.submitter;s&&(t=(t=s[gt]||null)?Sm(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var f=new lr("action","action",null,l,n);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(il!==0){var p=new FormData(n,s);Ks(a,{pending:!0,data:p,method:n.method,action:i},null,p)}}else typeof i=="function"&&(f.preventDefault(),p=new FormData(n,s),Ks(a,{pending:!0,data:p,method:n.method,action:i},i,p))},currentTarget:n}]})}}for(var Lc=0;Lc<cs.length;Lc++){var Uc=cs[Lc],by=Uc.toLowerCase(),xy=Uc[0].toUpperCase()+Uc.slice(1);Xt(by,"on"+xy)}Xt(Xd,"onAnimationEnd"),Xt(Zd,"onAnimationIteration"),Xt(Fd,"onAnimationStart"),Xt("dblclick","onDoubleClick"),Xt("focusin","onFocus"),Xt("focusout","onBlur"),Xt(A0,"onTransitionRun"),Xt(z0,"onTransitionStart"),Xt(D0,"onTransitionCancel"),Xt(Jd,"onTransitionEnd"),Kl("onMouseEnter",["mouseout","mouseover"]),Kl("onMouseLeave",["mouseout","mouseover"]),Kl("onPointerEnter",["pointerout","pointerover"]),Kl("onPointerLeave",["pointerout","pointerover"]),yl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),yl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),yl("onBeforeInput",["compositionend","keypress","textInput","paste"]),yl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),yl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),yl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ni="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ni));function Nm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var s=l.length-1;0<=s;s--){var f=l[s],p=f.instance,C=f.currentTarget;if(f=f.listener,p!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=C;try{i(n)}catch(z){rr(z)}n.currentTarget=null,i=p}else for(s=0;s<l.length;s++){if(f=l[s],p=f.instance,C=f.currentTarget,f=f.listener,p!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=C;try{i(n)}catch(z){rr(z)}n.currentTarget=null,i=p}}}}function me(e,t){var a=t[od];a===void 0&&(a=t[od]=new Set);var l=e+"__bubble";a.has(l)||(Rm(t,e,2,!1),a.add(l))}function qc(e,t,a){var l=0;t&&(l|=4),Rm(a,e,l,t)}var no="_reactListening"+Math.random().toString(36).slice(2);function Gc(e){if(!e[no]){e[no]=!0,ud.forEach(function(a){a!=="selectionchange"&&(wy.has(a)||qc(a,!1,e),qc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[no]||(t[no]=!0,qc("selectionchange",!1,t))}}function Rm(e,t,a,l){switch(hg(t)){case 2:var n=hv;break;case 8:n=mv;break;default:n=ou}a=n.bind(null,t,a,e),n=void 0,!Fo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Ic(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var f=l.stateNode.containerInfo;if(f===n)break;if(s===4)for(s=l.return;s!==null;){var p=s.tag;if((p===3||p===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;f!==null;){if(s=pl(f),s===null)return;if(p=s.tag,p===5||p===6||p===26||p===27){l=i=s;continue e}f=f.parentNode}}l=l.return}Nd(function(){var C=i,z=Xo(a),M=[];e:{var S=$d.get(e);if(S!==void 0){var A=lr,Q=e;switch(e){case"keypress":if(tr(a)===0)break e;case"keydown":case"keyup":A=i0;break;case"focusin":Q="focus",A=Po;break;case"focusout":Q="blur",A=Po;break;case"beforeblur":case"afterblur":A=Po;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=Cd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=Xp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=u0;break;case Xd:case Zd:case Fd:A=Jp;break;case Jd:A=f0;break;case"scroll":case"scrollend":A=Kp;break;case"wheel":A=m0;break;case"copy":case"cut":case"paste":A=Wp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=Td;break;case"submit":A=s0;break;case"toggle":case"beforetoggle":A=p0}var F=(t&4)!==0,de=!F&&(e==="scroll"||e==="scrollend"),j=F?S!==null?S+"Capture":null:S;F=[];for(var b=C,T;b!==null;){var O=b;if(T=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||T===null||j===null||(O=Kn(b,j),O!=null&&F.push(Ri(b,O,T))),de)break;b=b.return}0<F.length&&(S=new A(S,Q,null,a,z),M.push({event:S,listeners:F}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",A&&a!==Qo&&(Q=a.relatedTarget||a.fromElement)&&(pl(Q)||Q[Il]))break e;(S||A)&&(Q=z.window===z?z:(A=z.ownerDocument)?A.defaultView||A.parentWindow:window,S?(A=a.relatedTarget||a.toElement,S=C,A=A?pl(A):null,A!==null&&(de=m(A),F=A.tag,A!==de||F!==5&&F!==27&&F!==6)&&(A=null)):(S=null,A=C),S!==A&&(F=Cd,O="onMouseLeave",j="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(F=Td,O="onPointerLeave",j="onPointerEnter",b="pointer"),de=S==null?Q:Yn(S),T=A==null?Q:Yn(A),Q=new F(O,b+"leave",S,a,z),Q.target=de,Q.relatedTarget=T,O=null,pl(z)===C&&(F=new F(j,b+"enter",A,a,z),F.target=T,F.relatedTarget=de,O=F),de=O,F=S&&A?Y(S,A,Sy):null,S!==null&&jm(M,Q,S,F,!1),A!==null&&de!==null&&jm(M,de,A,F,!0)))}e:{if(S=C?Yn(C):window,A=S.nodeName&&S.nodeName.toLowerCase(),A==="select"||A==="input"&&S.type==="file")var Z=Hd;else if(kd(S))if(Bd)Z=C0;else{Z=R0;var pe=N0}else A=S.nodeName,!A||A.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?C&&Ko(C.elementType)&&(Z=Hd):Z=j0;if(Z&&(Z=Z(e,C))){_d(M,Z,a,z);break e}pe&&pe(e,S,C)}switch(pe=C?Yn(C):window,e){case"focusin":(kd(pe)||pe.contentEditable==="true")&&($l=pe,rs=C,Pn=null);break;case"focusout":Pn=rs=$l=null;break;case"mousedown":os=!0;break;case"contextmenu":case"mouseup":case"dragend":os=!1,Kd(M,a,z);break;case"selectionchange":if(T0)break;case"keydown":case"keyup":Kd(M,a,z)}var W;if(ts)e:{switch(e){case"compositionstart":var ne="onCompositionStart";break e;case"compositionend":ne="onCompositionEnd";break e;case"compositionupdate":ne="onCompositionUpdate";break e}ne=void 0}else Jl?Od(e,a)&&(ne="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(Ad&&a.locale!=="ko"&&(Jl||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&Jl&&(W=Rd()):(qa=z,Jo="value"in qa?qa.value:qa.textContent,Jl=!0)),pe=io(C,ne),0<pe.length&&(ne=new Ed(ne,e,null,a,z),M.push({event:ne,listeners:pe}),W?ne.data=W:(W=Md(a),W!==null&&(ne.data=W)))),(W=v0?b0(e,a):x0(e,a))&&(ne=io(C,"onBeforeInput"),0<ne.length&&(pe=new Ed("onBeforeInput","beforeinput",null,a,z),M.push({event:pe,listeners:ne}),pe.data=W)),vy(M,e,C,a,z)}Nm(M,t)})}function Ri(e,t,a){return{instance:e,listener:t,currentTarget:a}}function io(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Kn(e,a),n!=null&&l.unshift(Ri(e,n,i)),n=Kn(e,t),n!=null&&l.push(Ri(e,n,i))),e.tag===3)return l;e=e.return}return[]}function Sy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jm(e,t,a,l,n){for(var i=t._reactName,s=[];a!==null&&a!==l;){var f=a,p=f.alternate,C=f.stateNode;if(f=f.tag,p!==null&&p===l)break;f!==5&&f!==26&&f!==27||C===null||(p=C,n?(C=Kn(a,i),C!=null&&s.unshift(Ri(a,C,p))):n||(C=Kn(a,i),C!=null&&s.push(Ri(a,C,p)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Ny=/\r\n?/g,Ry=/\u0000|\uFFFD/g;function Cm(e){return(typeof e=="string"?e:""+e).replace(Ny,`
`).replace(Ry,"")}function Em(e,t){return t=Cm(t),Cm(e)===t}function Ae(e,t,a,l,n,i){switch(a){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Xl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Xl(e,""+l);else return;break;case"className":Wi(e,"class",l);break;case"tabIndex":Wi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Wi(e,a,l);break;case"style":wd(e,l,i);return;case"data":if(t!=="object"){Wi(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Pi(l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&Ae(e,t,"name",n.name,n,null),Ae(e,t,"formEncType",n.formEncType,n,null),Ae(e,t,"formMethod",n.formMethod,n,null),Ae(e,t,"formTarget",n.formTarget,n,null)):(Ae(e,t,"encType",n.encType,n,null),Ae(e,t,"method",n.method,n,null),Ae(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Pi(l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=ra);return;case"onScroll":l!=null&&me("scroll",e);return;case"onScrollEnd":l!=null&&me("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=Pi(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":me("beforetoggle",e),me("toggle",e),$i(e,"popover",l);break;case"xlinkActuate":Sa(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Sa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Sa(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Sa(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Sa(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Sa(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Sa(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Sa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Sa(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":$i(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Vp.get(a)||a,$i(e,a,l);else return}we=!0}function Vc(e,t,a,l,n,i){switch(a){case"style":wd(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof l=="string")Xl(e,l);else if(typeof l=="number"||typeof l=="bigint")Xl(e,""+l);else return;break;case"onScroll":l!=null&&me("scroll",e);return;case"onScrollEnd":l!=null&&me("scrollend",e);return;case"onClick":l!=null&&(e.onclick=ra);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!dd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),i=a.slice(2,n?a.length-7:void 0),t=e[gt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,n),typeof l=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,l,n);break e}we=!0,a in e?e[a]=l:l===!0?e.setAttribute(a,""):$i(e,a,l)}return}we=!0}function rt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",e),me("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ae(e,t,i,s,a,null)}}n&&Ae(e,t,"srcSet",a.srcSet,a,null),l&&Ae(e,t,"src",a.src,a,null);return;case"input":me("invalid",e);var f=i=s=n=null,p=null,C=null;for(l in a)if(a.hasOwnProperty(l)){var z=a[l];if(z!=null)switch(l){case"name":n=z;break;case"type":s=z;break;case"checked":p=z;break;case"defaultChecked":C=z;break;case"value":i=z;break;case"defaultValue":f=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(u(137,t));break;default:Ae(e,t,l,z,a,null)}}yd(e,i,f,p,C,s,n,!1);return;case"select":me("invalid",e),l=s=i=null;for(n in a)if(a.hasOwnProperty(n)&&(f=a[n],f!=null))switch(n){case"value":i=f;break;case"defaultValue":s=f;break;case"multiple":l=f;default:Ae(e,t,n,f,a,null)}t=i,a=s,e.multiple=!!l,t!=null?Ql(e,!!l,t,!1):a!=null&&Ql(e,!!l,a,!0);return;case"textarea":me("invalid",e),i=n=l=null;for(s in a)if(a.hasOwnProperty(s)&&(f=a[s],f!=null))switch(s){case"value":l=f;break;case"defaultValue":n=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:Ae(e,t,s,f,a,null)}bd(e,l,n,i);return;case"option":for(p in a)if(a.hasOwnProperty(p)&&(l=a[p],l!=null))switch(p){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ae(e,t,p,l,a,null)}return;case"dialog":me("beforetoggle",e),me("toggle",e),me("cancel",e),me("close",e);break;case"iframe":case"object":me("load",e);break;case"video":case"audio":for(l=0;l<Ni.length;l++)me(Ni[l],e);break;case"image":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"embed":case"source":case"link":me("error",e),me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(C in a)if(a.hasOwnProperty(C)&&(l=a[C],l!=null))switch(C){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ae(e,t,C,l,a,null)}return;default:if(Ko(t)){for(z in a)a.hasOwnProperty(z)&&(l=a[z],l!==void 0&&Vc(e,t,z,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&Ae(e,t,f,l,a,null))}var jy={};function Cy(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,s=null,f=null,p=null,C=null,z=null;for(A in a){var M=a[A];if(a.hasOwnProperty(A)&&M!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":p=M;default:l.hasOwnProperty(A)||Ae(e,t,A,null,l,M)}}for(var S in l){var A=l[S];if(M=a[S],l.hasOwnProperty(S)&&(A!=null||M!=null))switch(S){case"type":A!==M&&(we=!0),i=A;break;case"name":A!==M&&(we=!0),n=A;break;case"checked":A!==M&&(we=!0),C=A;break;case"defaultChecked":A!==M&&(we=!0),z=A;break;case"value":A!==M&&(we=!0),s=A;break;case"defaultValue":A!==M&&(we=!0),f=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(u(137,t));break;default:A!==M&&Ae(e,t,S,A,l,M)}}Vo(e,s,f,p,C,z,i,n);return;case"select":A=s=f=S=null;for(i in a)if(p=a[i],a.hasOwnProperty(i)&&p!=null)switch(i){case"value":break;case"multiple":A=p;default:l.hasOwnProperty(i)||Ae(e,t,i,null,l,p)}for(n in l)if(i=l[n],p=a[n],l.hasOwnProperty(n)&&(i!=null||p!=null))switch(n){case"value":i!==p&&(we=!0),S=i;break;case"defaultValue":i!==p&&(we=!0),f=i;break;case"multiple":i!==p&&(we=!0),s=i;default:i!==p&&Ae(e,t,n,i,l,p)}t=f,a=s,l=A,S!=null?Ql(e,!!a,S,!1):!!l!=!!a&&(t!=null?Ql(e,!!a,t,!0):Ql(e,!!a,a?[]:"",!1));return;case"textarea":A=S=null;for(f in a)if(n=a[f],a.hasOwnProperty(f)&&n!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Ae(e,t,f,null,l,n)}for(s in l)if(n=l[s],i=a[s],l.hasOwnProperty(s)&&(n!=null||i!=null))switch(s){case"value":n!==i&&(we=!0),S=n;break;case"defaultValue":n!==i&&(we=!0),A=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==i&&Ae(e,t,s,n,l,i)}vd(e,S,A);return;case"option":for(var Q in a)if(S=a[Q],a.hasOwnProperty(Q)&&S!=null&&!l.hasOwnProperty(Q))switch(Q){case"selected":e.selected=!1;break;default:Ae(e,t,Q,null,l,S)}for(p in l)if(S=l[p],A=a[p],l.hasOwnProperty(p)&&S!==A&&(S!=null||A!=null))switch(p){case"selected":S!==A&&(we=!0),e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:Ae(e,t,p,S,l,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var F in a)S=a[F],a.hasOwnProperty(F)&&S!=null&&!l.hasOwnProperty(F)&&Ae(e,t,F,null,l,S);for(C in l)if(S=l[C],A=a[C],l.hasOwnProperty(C)&&S!==A&&(S!=null||A!=null))switch(C){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(u(137,t));break;default:Ae(e,t,C,S,l,A)}return;default:if(Ko(t)){for(var de in a)S=a[de],a.hasOwnProperty(de)&&S!==void 0&&!l.hasOwnProperty(de)&&Vc(e,t,de,void 0,l,S);for(z in l)S=l[z],A=a[z],!l.hasOwnProperty(z)||S===A||S===void 0&&A===void 0||Vc(e,t,z,S,l,A);return}}for(var j in a)S=a[j],a.hasOwnProperty(j)&&S!=null&&!l.hasOwnProperty(j)&&Ae(e,t,j,null,l,S);for(M in l)S=l[M],A=a[M],!l.hasOwnProperty(M)||S===A||S==null&&A==null||Ae(e,t,M,S,l,A)}function Tm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ey(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,s=n.initiatorType,f=n.duration;if(i&&f&&Tm(s)){for(s=0,f=n.responseEnd,l+=1;l<a.length;l++){var p=a[l],C=p.startTime;if(C>f)break;var z=p.transferSize,M=p.initiatorType;z&&Tm(M)&&(p=p.responseEnd,s+=z*(p<f?1:(f-C)/(p-C)))}if(--l,t+=8*(i+s)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Yc=null,Kc=null;function ji(e){return e.nodeType===9?e:e.ownerDocument}function Am(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function zm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Dm(e,t,a,l){return a=ji(a).createElement(e),a[tt]=l,a[gt]=t,rt(a,e,t),Je(a),a}function Qc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Xc=null;function Ty(){var e=window.event;return e&&e.type==="popstate"?e===Xc?!1:(Xc=e,!0):(Xc=null,!1)}var Zc=typeof setTimeout=="function"?setTimeout:void 0,Ay=typeof clearTimeout=="function"?clearTimeout:void 0,Om=typeof Promise=="function"?Promise:void 0,Mm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zc,zy=typeof queueMicrotask=="function"?queueMicrotask:typeof Om<"u"?function(e){return Om.resolve(null).then(e).catch(Dy)}:Zc;function Dy(e){setTimeout(function(){throw e})}function rl(e){return e==="head"}function km(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),Dn(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")au(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,au(a);for(var i=a.firstChild;i;){var s=i.nextSibling,f=i.nodeName;i[Vn]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&au(e.ownerDocument.body);a=n}while(a);Dn(t)}function _m(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Hm(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var n=l=0;n<t.length;n++){var i=t[n];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Bm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Oy(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Fc(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Oy(t,a,e)}function My(e){return e.documentElement.clientHeight}function ky(e){this.addEventListener("load",e),this.addEventListener("error",e)}function _y(e,t,a,l,n,i,s,f,p){var C=t.nodeType===9?t:t.ownerDocument;try{var z=C.startViewTransition({update:function(){var S=C.defaultView,A=S.navigation&&S.navigation.transition,Q=C.fonts.status;l();var F=[];if(Q==="loaded"&&(My(C),C.fonts.status==="loading"&&F.push(C.fonts.ready)),Q=F.length,e!==null)for(var de=e.suspenseyImages,j=0,b=0;b<de.length;b++){var T=de[b];if(!T.complete){var O=T.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<S.innerHeight&&O.left<S.innerWidth){if(j+=ng(T),j>so){F.length=Q;break}T=new Promise(ky.bind(T)),F.push(T)}}}if(0<F.length)return S=Promise.race([Promise.all(F),new Promise(function(Z){return setTimeout(Z,500)})]).then(n,n),(A?Promise.allSettled([A.finished,S]):S).then(i,i);if(n(),A)return A.finished.then(i,i);i()},types:a});C.__reactViewTransition=z;var M=[];return z.ready.then(function(){for(var S=C.documentElement.getAnimations({subtree:!0}),A=0;A<S.length;A++){var Q=S[A],F=Q.effect,de=F.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){M.push(Q),Q=F.getKeyframes();for(var j=de=void 0,b=!0,T=0;T<Q.length;T++){var O=Q[T],Z=O.width;if(de===void 0)de=Z;else if(de!==Z){b=!1;break}if(Z=O.height,j===void 0)j=Z;else if(j!==Z){b=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}b&&de!==void 0&&j!==void 0&&(F.setKeyframes(Q),b=getComputedStyle(F.target,F.pseudoElement),b.width!==de||b.height!==j)&&(b=Q[0],b.width=de,b.height=j,b=Q[Q.length-1],b.width=de,b.height=j,F.setKeyframes(Q))}}s()},function(S){C.__reactViewTransition===z&&(C.__reactViewTransition=null);try{if(typeof S=="object"&&S!==null)switch(S.name){case"InvalidStateError":(S.message==="View transition was skipped because document visibility state is hidden."||S.message==="Skipping view transition because document visibility state has become hidden."||S.message==="Skipping view transition because viewport size changed."||S.message==="Transition was aborted because of invalid state")&&(S=null)}S!==null&&p(S)}finally{l(),n(),s()}}),z.finished.finally(function(){for(var S=0;S<M.length;S++)M[S].cancel();C.__reactViewTransition===z&&(C.__reactViewTransition=null),f()}),z}catch{return l(),n(),s(),null}}function Bl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Bl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:X({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Bl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var i=a[n].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(a[n])}return l},Bl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Lm(e){return{name:e,group:new Bl("group",e),imagePair:new Bl("image-pair",e),old:new Bl("old",e),new:new Bl("new",e)}}function Mt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Mt.prototype.addEventListener=function(e,t,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(qm(i,e,t,a)===-1){var s=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(p){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,p):t.handleEvent(p)}),l!==null&&(n=s.removeEventListener.bind(s,e,t,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=jn(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:n}),g(this._fragmentFiber.child,!1,Hy,e,f,l)}this._eventListeners=i}};function Hy(e,t,a,l){return H(e).addEventListener(t,a,l),!1}Mt.prototype.removeEventListener=function(e,t,a){var l=this._eventListeners;if(l!==null&&(t=qm(l,e,t,a),t!==-1)){var n=l[t];a=n.attachedListener;var i=n.cleanup;n=jn(n.optionsOrUseCapture),g(this._fragmentFiber.child,!1,By,e,a,n),l.splice(t,1),i!==null&&i()}};function By(e,t,a,l){return H(e).removeEventListener(t,a,l),!1}function jn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Um(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function qm(e,t,a,l){if(e.length===0)return-1;l=Um(l);for(var n=0;n<e.length;n++){var i=e[n];if(i.type===t&&i.listener===a&&Um(i.optionsOrUseCapture)===l)return n}return-1}Mt.prototype.dispatchEvent=function(e){var t=N(this._fragmentFiber);if(t===null)return!0;t=H(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var i=a[n];l.addEventListener(i.type,i.attachedListener,jn(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),a)for(n=0;n<a.length;n++)i=a[n],l.removeEventListener(i.type,i.attachedListener,jn(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Mt.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Gm,e,void 0,void 0)};function Gm(e,t){return e.tag===6?!1:(e=H(e),Fy(e,t))}Mt.prototype.focusLast=function(e){var t=[];g(this._fragmentFiber.child,!0,Jc,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Gm(t[a],e);a--);};function Jc(e,t){return t.push(e),!1}Mt.prototype.blur=function(){var e=N(this._fragmentFiber);e!==null&&(e=H(e),e=ji(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Ly,e,void 0,void 0))};function Ly(e,t){return e.tag===6?!1:(e=H(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Mt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Uy,e,void 0,void 0)};function Uy(e,t){return e.tag===6||(e=H(e),t.observe(e)),!1}Mt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),g(this._fragmentFiber.child,!1,qy,e,void 0,void 0);for(var a=t=0;a<Wt.length;a++){var l=Wt[a];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Wt[t++]=l}Wt.length=t}};function qy(e,t){return e.tag===6||(e=H(e),t.unobserve(e)),!1}var Wt=[],$c=!1;function Gy(e,t,a){Wt.push({fragmentInstance:e,observer:t,instance:a}),$c||($c=!0,Jy(function(){$c=!1;var l=Wt;Wt=[];for(var n=0;n<l.length;n++){var i=l[n];i.observer.unobserve(i.instance)}}))}Mt.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Iy,e,void 0,void 0),e};function Iy(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=H(e),t.push.apply(t,e.getClientRects());return!1}Mt.prototype.getRootNode=function(e){var t=N(this._fragmentFiber);return t===null?this:H(t).getRootNode(e)},Mt.prototype.compareDocumentPosition=function(e){var t=N(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Jc,a,void 0,void 0);var l=H(t);if(a.length===0){if(a=l,k(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=l=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=B(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=H(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=H(a[0]),n=H(a[a.length-1]);var i=k(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),f=n.compareDocumentPosition(e),p=s&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&n===e||p||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Vy(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Vy(e,t,a,l,n){var i=pl(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;e:{for(i=t,t=N(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=Y(a,i,ce),t===null?t=!1:(g(t,!0,L,i,a),i=I,I=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=Y(l,i,ce),t===null?t=!1:(g(t,!0,G,i,l),i=I,_=I=null,t=i!==null)),t):!1}function Im(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Mt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];g(this._fragmentFiber.child,!1,Jc,t,void 0,void 0);var a=e!==!1;if(t.length===0){var l=B(this._fragmentFiber);if(l=a?l[1]||l[0]||N(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=H(l),Im(e,a);return}if(l=H(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=a?t.length-1:0;l!==(a?-1:t.length);){var n=t[l];n.tag===6?(n=H(n),Im(n,a)):H(n).scrollIntoView(e),l+=a?-1:1}};function Yy(e,t){return e=H(e),Vm(e,t),!1}function Vm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Ym(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.addEventListener(n.type,n.attachedListener,jn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var s=0,f=0;f<Wt.length;f++){var p=Wt[f];(p.fragmentInstance!==t||p.observer!==i||p.instance!==e)&&(Wt[s++]=p)}Wt.length=s,i.observe(e)}),Vm(e,t))}function Ky(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.removeEventListener(n.type,n.attachedListener,jn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?Gy(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Wc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Wc(a),Ji(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Qy(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Vn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Vt(e.nextSibling),e===null)break}return null}function Xy(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Vt(e.nextSibling),e===null))return null;return e}function Km(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Vt(e.nextSibling),e===null))return null;return e}function Pc(e){return e.data==="$?"||e.data==="$~"}function eu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Zy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Vt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var tu=null;function Qm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Vt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Xm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Fy(e,t){function a(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return l}function Jy(e){Mm(function(){Mm(function(t){return e(t)})})}function Zm(e,t,a){switch(t=ji(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function Fm(e,t,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&Ae(e,t,l,null,jy,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ra&&(e.onclick=null),Ji(e)}function au(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ji(e)}var Yt=new Map,Jm=new Set;function Ci(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var _a=oe.d;oe.d={f:$y,r:Wy,D:Py,C:ev,L:tv,m:av,X:nv,S:lv,M:iv};function $y(){var e=_a.f(),t=Pr();return e||t}function Wy(e){var t=Vl(e);t!==null&&t.tag===5&&t.type==="form"?Wf(t):_a.r(e)}var Cn=typeof document>"u"?null:document;function $m(e,t,a){var l=Cn;if(l&&typeof t=="string"&&t){var n=Ht(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),Jm.has(n)||(Jm.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),rt(t,"link",e),Je(t),l.head.appendChild(t)))}}function Py(e){_a.D(e),$m("dns-prefetch",e,null)}function ev(e,t){_a.C(e,t),$m("preconnect",e,t)}function tv(e,t,a){_a.L(e,t,a);var l=Cn;if(l&&e&&t){var n='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Ht(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Ht(a.imageSizes)+'"]')):n+='[href="'+Ht(e)+'"]';var i=n;switch(t){case"style":i=En(e);break;case"script":i=Tn(e)}if(!(Yt.has(i)||(e=X({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Yt.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Ei(i))||t==="script"&&l.querySelector(Ti(i))))){var s=l.createElement("link");rt(s,"link",e),t==="style"&&(s[Fi]=!0,s.onload=s.onerror=function(){cd(s)}),Je(s),l.head.appendChild(s)}}}function av(e,t){_a.m(e,t);var a=Cn;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Ht(l)+'"][href="'+Ht(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Tn(e)}if(!Yt.has(i)&&(e=X({rel:"modulepreload",href:e},t),Yt.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ti(i)))return}l=a.createElement("link"),rt(l,"link",e),Je(l),a.head.appendChild(l)}}}function lv(e,t,a){_a.S(e,t,a);var l=Cn;if(l&&e){var n=Yl(l).hoistableStyles,i=En(e);t=t||"default";var s=n.get(i);if(!s){var f={loading:0,preload:null};if(s=l.querySelector(Ei(i)))f.loading=5;else{e=X({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Yt.get(i))&&lu(e,a);var p=s=l.createElement("link");Je(p),rt(p,"link",e),p._p=new Promise(function(C,z){p.onload=C,p.onerror=z}),p.addEventListener("load",function(){f.loading|=1}),p.addEventListener("error",function(){f.loading|=2}),f.loading|=4,ro(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:f},n.set(i,s)}}}function nv(e,t){_a.X(e,t);var a=Cn;if(a&&e){var l=Yl(a).hoistableScripts,n=Tn(e),i=l.get(n);i||(i=a.querySelector(Ti(n)),i||(e=X({src:e,async:!0},t),(t=Yt.get(n))&&nu(e,t),i=a.createElement("script"),Je(i),rt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function iv(e,t){_a.M(e,t);var a=Cn;if(a&&e){var l=Yl(a).hoistableScripts,n=Tn(e),i=l.get(n);i||(i=a.querySelector(Ti(n)),i||(e=X({src:e,async:!0,type:"module"},t),(t=Yt.get(n))&&nu(e,t),i=a.createElement("script"),Je(i),rt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function Wm(e,t,a,l){var n=(n=Ba.current)?Ci(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=En(a.href),t=Yl(n).hoistableStyles,l=t.get(a),l||(l={type:"style",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=En(a.href);var i=Yl(n).hoistableStyles,s=i.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=n.querySelector(Ei(e)))?i._p||(s.instance=i,s.state.loading=5):(i=Yt.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Yt.set(e,i)),rv(n,e,i,s.state))),t&&l===null)throw Error(u(528,""));return s}if(t&&l!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Tn(a),t=Yl(n).hoistableScripts,l=t.get(a),l||(l={type:"script",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function En(e){return'href="'+Ht(e)+'"'}function Ei(e){return'link[rel="stylesheet"]['+e+"]"}function Pm(e){return X({},e,{"data-precedence":e.precedence,precedence:null})}function rv(e,t,a,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Fi]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Fi]=!0,t.onload=t.onerror=cd.bind(null,t),rt(t,"link",a),Je(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Tn(e){return'[src="'+Ht(e)+'"]'}function Ti(e){return"script[async]"+e}function eg(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Ht(a.href)+'"]');if(l)return t.instance=l,Je(l),l;var n=X({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Je(l),rt(l,"style",n),ro(l,a.precedence,e),t.instance=l;case"stylesheet":n=En(a.href);var i=e.querySelector(Ei(n));if(i)return t.state.loading|=4,t.instance=i,Je(i),i;l=Pm(a),(n=Yt.get(n))&&lu(l,n),i=(e.ownerDocument||e).createElement("link"),Je(i);var s=i;return s._p=new Promise(function(f,p){s.onload=f,s.onerror=p}),rt(i,"link",l),t.state.loading|=4,ro(i,a.precedence,e),t.instance=i;case"script":return i=Tn(a.src),(n=e.querySelector(Ti(i)))?(t.instance=n,Je(n),n):(l=a,(n=Yt.get(i))&&(l=X({},a),nu(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Je(n),rt(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,ro(l,a.precedence,e));return t.instance}function ro(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,s=0;s<l.length;s++){var f=l[s];if(f.dataset.precedence===t)i=f;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function lu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function nu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var oo=null;function tg(e,t,a){if(oo===null){var l=new Map,n=oo=new Map;n.set(a,l)}else n=oo,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[Vn]||i[tt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var f=l.get(s);f?f.push(i):l.set(s,[i])}}return l}function iu(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function ov(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function ag(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function lg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ng(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ig(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=ng(t),e.suspenseyImages.push(t)),e=uv.bind(e),t.decode().then(e,e))}function sv(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=En(l.href),i=t.querySelector(Ei(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ai.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,Je(i);return}i=t.ownerDocument||t,l=Pm(l),(n=Yt.get(n))&&lu(l,n),i=i.createElement("link"),Je(i);var s=i;s._p=new Promise(function(f,p){s.onload=f,s.onerror=p}),rt(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ai.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var so=0;function cv(e,t){return e.stylesheets&&e.count===0&&uo(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&uo(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&so===0&&(so=62500*Ey());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&uo(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>so?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function rg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)uo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ai(){this.count--,rg(this)}function uv(){this.imgCount--,rg(this)}var co=null;function uo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,co=new Map,t.forEach(dv,e),co=null,Ai.call(e))}function dv(e,t){if(!(t.state.loading&4)){var a=co.get(e);if(a)var l=a.get(null);else{a=new Map,co.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var s=n[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),l=s)}l&&a.set(null,l)}n=t.instance,s=n.getAttribute("data-precedence"),i=a.get(s)||l,i===l&&a.set(null,n),a.set(s,n),this.count++,l=Ai.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var An={$$typeof:Ue,Provider:null,Consumer:null,_currentValue:xa,_currentValue2:xa,_threadCount:0};function fv(e,t,a,l,n,i,s,f,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Uo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uo(0),this.hiddenUpdates=Uo(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function og(e,t,a,l,n,i,s,f,p,C,z,M){return e=new fv(e,t,a,s,p,C,z,M,f),t=1,i===!0&&(t|=24),i=pt(3,null,null,t),e.current=i,i.stateNode=e,t=xs(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},Rs(i),e}function sg(e){return e?(e=en,e):en}function cg(e,t,a,l,n,i){n=sg(n),l.context===null?l.context=n:l.pendingContext=n,l=Za(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Fa(e,l,t),a!==null&&(xt(a,e,t),ri(a,e,t))}function ug(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function ru(e,t){ug(e,t),(e=e.alternate)&&ug(e,t)}function dg(e){if(e.tag===13||e.tag===31){var t=xl(e,67108864);t!==null&&xt(t,e,67108864),ru(e,67108864)}}function fg(e){if(e.tag===13||e.tag===31){var t=Ot();t=qo(t);var a=xl(e,t);a!==null&&xt(a,e,t),ru(e,t)}}var zn=!0;function hv(e,t,a,l){var n=$.T;$.T=null;var i=oe.p;try{oe.p=2,ou(e,t,a,l)}finally{oe.p=i,$.T=n}}function mv(e,t,a,l){var n=$.T;$.T=null;var i=oe.p;try{oe.p=8,ou(e,t,a,l)}finally{oe.p=i,$.T=n}}function ou(e,t,a,l){if(zn){var n=su(l);if(n===null)Ic(e,t,l,fo,a),mg(e,l);else if(pv(n,e,t,a,l))l.stopPropagation();else if(mg(e,l),t&4&&-1<gv.indexOf(e)){for(;n!==null;){var i=Vl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=gl(i.pendingLanes);if(s!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;s;){var p=1<<31-jt(s);f.entanglements[1]|=p,s&=~p}pa(i),(Ne&6)===0&&(Jr=Nt()+500,Si(0))}}break;case 31:case 13:f=xl(i,2),f!==null&&xt(f,i,2),Pr(),ru(i,2)}if(i=su(l),i===null&&Ic(e,t,l,fo,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Ic(e,t,l,null,a)}}function su(e){return e=Xo(e),cu(e)}var fo=null;function cu(e){if(fo=null,e=pl(e),e!==null){var t=m(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=y(t),e!==null)return e;e=null}else if(a===31){if(e=x(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fo=e,null}function hg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ep()){case $u:return 2;case Wu:return 8;case Yi:case Tp:return 32;case Pu:return 268435456;default:return 32}default:return 32}}var uu=!1,ol=null,sl=null,cl=null,zi=new Map,Di=new Map,ul=[],gv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function mg(e,t){switch(e){case"focusin":case"focusout":ol=null;break;case"dragenter":case"dragleave":sl=null;break;case"mouseover":case"mouseout":cl=null;break;case"pointerover":case"pointerout":zi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Di.delete(t.pointerId)}}function Oi(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=Vl(t),t!==null&&dg(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function pv(e,t,a,l,n){switch(t){case"focusin":return ol=Oi(ol,e,t,a,l,n),!0;case"dragenter":return sl=Oi(sl,e,t,a,l,n),!0;case"mouseover":return cl=Oi(cl,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return zi.set(i,Oi(zi.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Di.set(i,Oi(Di.get(i)||null,e,t,a,l,n)),!0}return!1}function gg(e){var t=pl(e.target);if(t!==null){var a=m(t);if(a!==null){if(t=a.tag,t===13){if(t=y(a),t!==null){e.blockedOn=t,rd(e.priority,function(){fg(a)});return}}else if(t===31){if(t=x(a),t!==null){e.blockedOn=t,rd(e.priority,function(){fg(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ho(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=su(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Qo=l,a.target.dispatchEvent(l),Qo=null}else return t=Vl(a),t!==null&&dg(t),e.blockedOn=a,!1;t.shift()}return!0}function pg(e,t,a){ho(e)&&a.delete(t)}function yv(){uu=!1,ol!==null&&ho(ol)&&(ol=null),sl!==null&&ho(sl)&&(sl=null),cl!==null&&ho(cl)&&(cl=null),zi.forEach(pg),Di.forEach(pg)}function mo(e,t){e.blockedOn===t&&(e.blockedOn=null,uu||(uu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,yv)))}var go=null;function yg(e){go!==e&&(go=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){go===e&&(go=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(cu(l||a)===null)continue;break}var i=Vl(a);i!==null&&(e.splice(t,3),t-=3,Ks(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Dn(e){function t(p){return mo(p,e)}ol!==null&&mo(ol,e),sl!==null&&mo(sl,e),cl!==null&&mo(cl,e),zi.forEach(t),Di.forEach(t);for(var a=0;a<ul.length;a++){var l=ul[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<ul.length&&(a=ul[0],a.blockedOn===null);)gg(a),a.blockedOn===null&&ul.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],s=n[gt]||null;if(typeof i=="function")s||yg(a);else if(s){var f=null;if(i&&i.hasAttribute("formAction")){if(n=i,s=i[gt]||null)f=s.formAction;else if(cu(n)!==null)continue}else f=s.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),yg(a)}}}function vg(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return n=s})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function du(e){this._internalRoot=e}po.prototype.render=du.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,l=Ot();cg(a,l,e,t,null,null)},po.prototype.unmount=du.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cg(e.current,2,null,e,null,null),Pr(),t[Il]=null}};function po(e){this._internalRoot=e}po.prototype.unstable_scheduleHydration=function(e){if(e){var t=id();e={blockedOn:null,target:e,priority:t};for(var a=0;a<ul.length&&t!==0&&t<ul[a].priority;a++);ul.splice(a,0,e),a===0&&gg(e)}};var bg=c.version;if(bg!=="19.3.1")throw Error(u(527,bg,"19.3.1"));oe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=D(t),e=e!==null?E(e):null,e=e===null?null:e.stateNode,e};var vv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yo.isDisabled&&yo.supportsFiber)try{qn=yo.inject(vv),Rt=yo}catch{}}return ki.createRoot=function(e,t){if(!h(e))throw Error(u(299));var a=!1,l="",n=sh,i=ch,s=uh;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=og(e,1,!1,null,null,a,l,null,n,i,s,vg),e[Il]=t.current,Gc(e),new du(t)},ki.hydrateRoot=function(e,t,a){if(!h(e))throw Error(u(299));var l=!1,n="",i=sh,s=ch,f=uh,p=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(p=a.formState)),t=og(e,1,!0,t,a??null,l,n,p,i,s,f,vg),t.context=sg(null),a=t.current,l=Ot(),l=qo(l),n=Za(l),n.callback=null,Fa(a,n,l),a=l,t.current.lanes=a,In(t,a),pa(t),e[Il]=t.current,Gc(e),new po(t)},ki.version="19.3.1",ki}var Ag;function Tv(){if(Ag)return mu.exports;Ag=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),mu.exports=Ev(),mu.exports}var Av=Tv();/**
 * react-router v7.18.7
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Ro=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,Yg=/^[\\/]{2}/;function zv(o,c){return c+o.replace(/\\/g,"/")}var zg="popstate";function Dg(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Dv(o={}){function c(u,h){var D;let m=(D=h.state)==null?void 0:D.masked,{pathname:y,search:x,hash:R}=m||u.location;return Au("",{pathname:y,search:x,hash:R},h.state&&h.state.usr||null,h.state&&h.state.key||"default",m?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function d(u,h){return typeof h=="string"?h:Ul(h)}return Mv(c,d,null,o)}function Le(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function Kt(o,c){if(!o){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Ov(){return Math.random().toString(36).substring(2,10)}function Og(o,c){return{usr:o.state,key:o.key,idx:c,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function Au(o,c,d=null,u,h){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof c=="string"?_n(c):c,state:d,key:c&&c.key||u||Ov(),mask:h}}function Ul({pathname:o="/",search:c="",hash:d=""}){return c&&c!=="?"&&(o+=c.charAt(0)==="?"?c:"?"+c),d&&d!=="#"&&(o+=d.charAt(0)==="#"?d:"#"+d),o}function _n(o){let c={};if(o){let d=o.indexOf("#");d>=0&&(c.hash=o.substring(d),o=o.substring(0,d));let u=o.indexOf("?");u>=0&&(c.search=o.substring(u),o=o.substring(0,u)),o&&(c.pathname=o)}return c}function Mv(o,c,d,u={}){let{window:h=document.defaultView,v5Compat:m=!1}=u,y=h.history,x="POP",R=null,D=E();D==null&&(D=0,y.replaceState({...y.state,idx:D},""));function E(){return(y.state||{idx:null}).idx}function g(){x="POP";let H=E(),I=H==null?null:H-D;D=H,R&&R({action:x,location:U.location,delta:I})}function N(H,I){x="PUSH";let _=Dg(H)?H:Au(U.location,H,I);D=E()+1;let L=Og(_,D),G=U.createHref(_.mask||_);try{y.pushState(L,"",G)}catch(ce){if(ce instanceof DOMException&&ce.name==="DataCloneError")throw ce;h.location.assign(G)}m&&R&&R({action:x,location:U.location,delta:1})}function k(H,I){x="REPLACE";let _=Dg(H)?H:Au(U.location,H,I);D=E();let L=Og(_,D),G=U.createHref(_.mask||_);y.replaceState(L,"",G),m&&R&&R({action:x,location:U.location,delta:0})}function B(H){return kv(h,H)}let U={get action(){return x},get location(){return o(h,y)},listen(H){if(R)throw new Error("A history only accepts one active listener");return h.addEventListener(zg,g),R=H,()=>{h.removeEventListener(zg,g),R=null}},createHref(H){return c(h,H)},createURL:B,encodeLocation(H){let I=B(H);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:N,replace:k,go(H){return y.go(H)}};return U}function kv(o,c,d=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),Le(u,"No window.location.(origin|href) available to create URL");let h=typeof c=="string"?c:Ul(c);return h=h.replace(/ $/,"%20"),!d&&Yg.test(h)&&(h=u+h),new URL(h,u)}var zu=new URL("http://localhost");function Bu(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),zu)}catch{return zu}}function vu(o,c){return o.origin===c.origin&&(o.origin!=="null"||o.protocol===c.protocol&&o.host===c.host)}function Kg(o,c){if(o.startsWith("//"))return!0;let d=c.protocol.toLowerCase();return o.toLowerCase().startsWith(d)?c.host===""||o.slice(d.length).startsWith("//"):!1}function Qg(o){let c=o.replace(/[\t\n\r]/g,""),d=0;for(;c.charCodeAt(d)<=32;)d++;if(c=c.slice(d),!Ro.test(c))return;let u;try{u=new URL(o,zu)}catch{return}if(!Kg(o,u))throw new Error("External navigation is not allowed")}function Lu(o,c,d,u){let h=null;try{h=o==null?null:new URL(o,d)}catch{}let m=new URL(c,d),y=h!=null&&!vu(h,d),x=!vu(m,d);if(u==="reject"){if(y||x)throw new Error("External navigation is not allowed")}else if(x&&(h==null||!Kg(o,h)||!vu(h,m)))throw new Error("External navigation is not allowed")}function Xg(o,c,d="/"){return _v(o,c,d,!1)}function _v(o,c,d,u,h){let m=typeof c=="string"?_n(c):c,y=Ha(m.pathname||"/",d);if(y==null)return null;let x=Hv(o),R=null,D=Xv(y);for(let E=0;R==null&&E<x.length;++E)R=Qv(x[E],D,u);return R}function Hv(o){let c=Zg(o);return Bv(c),c}function Zg(o,c=[],d=[],u="",h=!1){let m=(y,x,R=h,D)=>{let E={relativePath:D===void 0?y.path||"":D,caseSensitive:y.caseSensitive===!0,childrenIndex:x,route:y};if(E.relativePath.startsWith("/")){if(!E.relativePath.startsWith(u)&&R)return;Le(E.relativePath.startsWith(u),`Absolute route path "${E.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),E.relativePath=E.relativePath.slice(u.length)}let g=ea([u,E.relativePath]),N=d.concat(E);y.children&&y.children.length>0&&(Le(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),Zg(y.children,c,N,g,R)),!(y.path==null&&!y.index)&&c.push({path:g,score:Yv(g,y.index),routesMeta:N.map((k,B)=>{let[U,H]=$g(k.relativePath,k.caseSensitive,B===N.length-1);return{...k,matcher:U,compiledParams:H}})})};return o.forEach((y,x)=>{var R;if(y.path===""||!((R=y.path)!=null&&R.includes("?")))m(y,x);else for(let D of Fg(y.path))m(y,x,!0,D)}),c}function Fg(o){let c=o.split("/");if(c.length===0)return[];let[d,...u]=c,h=d.endsWith("?"),m=d.replace(/\?$/,"");if(u.length===0)return h?[m,""]:[m];let y=Fg(u.join("/")),x=[];return x.push(...y.map(R=>R===""?m:[m,R].join("/"))),h&&x.push(...y),x.map(R=>o.startsWith("/")&&R===""?"/":R)}function Bv(o){o.sort((c,d)=>c.score!==d.score?d.score-c.score:Kv(c.routesMeta.map(u=>u.childrenIndex),d.routesMeta.map(u=>u.childrenIndex)))}var Lv=/^:[\w-]+$/,Uv=3,qv=2,Gv=1,Iv=10,Vv=-2,Mg=o=>o==="*";function Yv(o,c){let d=o.split("/"),u=d.length;return d.some(Mg)&&(u+=Vv),c&&(u+=qv),d.filter(h=>!Mg(h)).reduce((h,m)=>h+(Lv.test(m)?Uv:m===""?Gv:Iv),u)}function Kv(o,c){return o.length===c.length&&o.slice(0,-1).every((u,h)=>u===c[h])?o[o.length-1]-c[c.length-1]:0}function Qv(o,c,d=!1){let{routesMeta:u}=o,h={},m="/",y=[];for(let x=0;x<u.length;++x){let R=u[x],D=x===u.length-1,E=m==="/"?c:c.slice(m.length)||"/",g={path:R.relativePath,caseSensitive:R.caseSensitive,end:D},N=R.matcher&&R.compiledParams?Jg(g,E,R.matcher,R.compiledParams):wo(g,E),k=R.route;if(!N&&D&&d&&!u[u.length-1].route.index&&(N=wo({path:R.relativePath,caseSensitive:R.caseSensitive,end:!1},E)),!N)return null;Object.assign(h,N.params),y.push({params:h,pathname:ea([m,N.pathname]),pathnameBase:Jv(ea([m,N.pathnameBase])),route:k}),N.pathnameBase!=="/"&&(m=ea([m,N.pathnameBase]))}return y}var kg=12;function wo(o,c){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:d}=o,u=0;for(let y=d.indexOf("?");y!==-1;y=d.indexOf("?",y+1))if(++u>kg)throw new Error(`Path pattern ${JSON.stringify(d)} exceeds the limit of ${kg} optional segments.`);let[h,m]=$g(d,o.caseSensitive,o.end);return Jg(o,c,h,m)}function Jg(o,c,d,u){let h=c.match(d);if(!h)return null;let m=h[0],y=Mn(m,1),x=h.slice(1);return{params:u.reduce((D,{paramName:E,isOptional:g},N)=>{if(E==="*"){let B=x[N]||"";y=Mn(m.slice(0,m.length-B.length),1)}const k=x[N];return g&&!k?D[E]=void 0:D[E]=(k||"").replace(/%2F/g,"/"),D},{}),pathname:m,pathnameBase:y,pattern:o}}function $g(o,c=!1,d=!0){Kt(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],h="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,x,R,D,E)=>{if(u.push({paramName:x,isOptional:R!=null}),R){let g=E.charAt(D+y.length);return g&&g!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),h+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):d?h+="\\/*$":o!==""&&o!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,c?void 0:"i"),u]}function Xv(o){try{return o.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return Kt(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),o}}function Ha(o,c){if(c==="/")return o;if(!o.toLowerCase().startsWith(c.toLowerCase()))return null;let d=c.endsWith("/")?c.length-1:c.length,u=o.charAt(d);return u&&u!=="/"?null:o.slice(d)||"/"}function Zv(o,c="/"){let{pathname:d,search:u="",hash:h=""}=typeof o=="string"?_n(o):o,m;return d?(d=Wg(d),d.startsWith("/")||d.startsWith("\\")?m=_g(d.substring(1),"/"):m=_g(d,c)):m=c,{pathname:m,search:$v(u),hash:Wv(h)}}function _g(o,c){let d=Mn(c).split("/");return o.split("/").forEach(h=>{h===".."?d.length>1&&d.pop():h!=="."&&d.push(h)}),d.length>1?d.join("/"):"/"}function bu(o,c,d,u){return`Cannot include a '${o}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Fv(o){return o.filter((c,d)=>d===0||c.route.path&&c.route.path.length>0)}function Uu(o){let c=Fv(o);return c.map((d,u)=>u===c.length-1?d.pathname:d.pathnameBase)}function jo(o,c,d,u=!1){let h;typeof o=="string"?h=_n(o):(h={...o},Le(!h.pathname||!h.pathname.includes("?"),bu("?","pathname","search",h)),Le(!h.pathname||!h.pathname.includes("#"),bu("#","pathname","hash",h)),Le(!h.search||!h.search.includes("#"),bu("#","search","hash",h)));let m=o===""||h.pathname==="",y=m?"/":h.pathname,x;if(y==null)x=d;else{let g=c.length-1;if(!u&&y.startsWith("..")){let N=y.split("/");for(;N[0]==="..";)N.shift(),g-=1;h.pathname=N.join("/")}x=g>=0?c[g]:"/"}let R=Zv(h,x),D=y&&y!=="/"&&y.endsWith("/"),E=(m||y===".")&&d.endsWith("/");return!R.pathname.endsWith("/")&&(D||E)&&(R.pathname+="/"),R}var Wg=o=>o.replace(/[\\/]{2,}/g,"/"),ea=o=>Wg(o.join("/"));function Mn(o,c=0){let d=o.length;for(;d>c&&o.charCodeAt(d-1)===47;)d--;return d===o.length?o:o.slice(0,d)}var Jv=o=>Mn(o).replace(/^\/*/,"/"),$v=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,Wv=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,Pv=class{constructor(o,c,d,u=!1){this.status=o,this.statusText=c||"",this.internal=u,d instanceof Error?(this.data=d.toString(),this.error=d):this.data=d}};function eb(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function tb(o){let c=o.map(d=>d.route.path).filter(Boolean);return ea(c)||"/"}var Pg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function ep(o,c){let d=o;if(typeof d!="string"||!Ro.test(d))return{absoluteURL:void 0,isExternal:!1,to:d};let u=d,h=!1;if(Pg)try{let m=new URL(window.location.href),y=Yg.test(d)?new URL(zv(d,m.protocol)):new URL(d),x=Ha(y.pathname,c);y.origin===m.origin&&x!=null?d=x+y.search+y.hash:h=!0}catch{Kt(!1,`<Link to="${d}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:h,to:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var tp=["POST","PUT","PATCH","DELETE"];new Set(tp);var ab=["GET",...tp];new Set(ab);var lb=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function nb(o){try{return lb.includes(new URL(o).protocol)}catch{return!1}}var Hn=v.createContext(null);Hn.displayName="DataRouter";var Co=v.createContext(null);Co.displayName="DataRouterState";var ap=v.createContext(!1);function ib(){return v.useContext(ap)}var lp=v.createContext({isTransitioning:!1});lp.displayName="ViewTransition";var rb=v.createContext(new Map);rb.displayName="Fetchers";var ob=v.createContext(null);ob.displayName="Await";var _t=v.createContext(null);_t.displayName="Navigation";var Ui=v.createContext(null);Ui.displayName="Location";var ta=v.createContext({outlet:null,matches:[],isDataRoute:!1});ta.displayName="Route";var qu=v.createContext(null);qu.displayName="RouteError";var np="REACT_ROUTER_ERROR",sb="REDIRECT",cb="ROUTE_ERROR_RESPONSE";function ub(o){if(o.startsWith(`${np}:${sb}:{`))try{let c=JSON.parse(o.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch{}}function db(o){if(o.startsWith(`${np}:${cb}:{`))try{let c=JSON.parse(o.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new Pv(c.status,c.statusText,c.data)}catch{}}function fb(o,{relative:c}={}){Le(Bn(),"useHref() may be used only in the context of a <Router> component.");let{basename:d,navigator:u}=v.useContext(_t),{hash:h,pathname:m,search:y}=qi(o,{relative:c}),x=m;return d!=="/"&&(x=m==="/"?d:ea([d,m])),u.createHref({pathname:x,search:y,hash:h})}function Bn(){return v.useContext(Ui)!=null}function St(){return Le(Bn(),"useLocation() may be used only in the context of a <Router> component."),v.useContext(Ui).location}var ip="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function rp(o){v.useContext(_t).static||v.useLayoutEffect(o)}function Gu(){let{isDataRoute:o}=v.useContext(ta);return o?jb():hb()}function hb(){Le(Bn(),"useNavigate() may be used only in the context of a <Router> component.");let o=v.useContext(Hn),{basename:c,navigator:d}=v.useContext(_t),{matches:u}=v.useContext(ta),{pathname:h}=St(),m=JSON.stringify(Uu(u)),y=v.useRef(!1);return rp(()=>{y.current=!0}),v.useCallback((R,D={})=>{if(Kt(y.current,ip),!y.current)return;if(typeof R=="number"){d.go(R);return}let E=jo(R,JSON.parse(m),h,D.relative==="path");o==null&&c!=="/"&&(E.pathname=E.pathname==="/"?c:ea([c,E.pathname])),Lu(typeof R=="string"?R:Ul(R),d.createHref(E),Bu(d),"reject"),(D.replace?d.replace:d.push)(E,D.state,D)},[c,d,m,h,o])}v.createContext(null);function op(){let{matches:o}=v.useContext(ta),c=o[o.length-1];return(c==null?void 0:c.params)??{}}function qi(o,{relative:c}={}){let{matches:d}=v.useContext(ta),{pathname:u}=St(),h=JSON.stringify(Uu(d));return v.useMemo(()=>jo(o,JSON.parse(h),u,c==="path"),[o,h,u,c])}function mb(o,c){return sp(o,c)}function sp(o,c,d){var H;Le(Bn(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=v.useContext(_t),{matches:h}=v.useContext(ta),m=h[h.length-1],y=m?m.params:{},x=m?m.pathname:"/",R=m?m.pathnameBase:"/",D=m&&m.route;{let I=D&&D.path||"";up(x,!D||I.endsWith("*")||I.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${x}" (under <Route path="${I}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${I}"> to <Route path="${I==="/"?"*":`${I}/*`}">.`)}let E=St(),g;if(c){let I=typeof c=="string"?_n(c):c;Le(R==="/"||((H=I.pathname)==null?void 0:H.startsWith(R)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${R}" but pathname "${I.pathname}" was given in the \`location\` prop.`),g=I}else g=E;let N=g.pathname||"/",k=N;if(R!=="/"){let I=R.replace(/^\//,"").split("/");k="/"+N.replace(/^\//,"").split("/").slice(I.length).join("/")}let B=d&&d.state.matches.length?d.state.matches.map(I=>Object.assign(I,{route:d.manifest[I.route.id]||I.route})):Xg(o,{pathname:k});Kt(D||B!=null,`No routes matched location "${g.pathname}${g.search}${g.hash}" `),Kt(B==null||B[B.length-1].route.element!==void 0||B[B.length-1].route.Component!==void 0||B[B.length-1].route.lazy!==void 0,`Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let U=bb(B&&B.map(I=>Object.assign({},I,{params:Object.assign({},y,I.params),pathname:ea([R,u.encodeLocation?u.encodeLocation(I.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:I.pathname]),pathnameBase:I.pathnameBase==="/"?R:ea([R,u.encodeLocation?u.encodeLocation(I.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:I.pathnameBase])})),h,d);return c&&U?v.createElement(Ui.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...g},navigationType:"POP"}},U):U}function gb(){let o=Rb(),c=eb(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),d=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",h={padding:"0.5rem",backgroundColor:u},m={padding:"2px 4px",backgroundColor:u},y=null;return console.error("Error handled by React Router default ErrorBoundary:",o),y=v.createElement(v.Fragment,null,v.createElement("p",null,"💿 Hey developer 👋"),v.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",v.createElement("code",{style:m},"ErrorBoundary")," or"," ",v.createElement("code",{style:m},"errorElement")," prop on your route.")),v.createElement(v.Fragment,null,v.createElement("h2",null,"Unexpected Application Error!"),v.createElement("h3",{style:{fontStyle:"italic"}},c),d?v.createElement("pre",{style:h},d):null,y)}var pb=v.createElement(gb,null),cp=class extends v.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,c){return c.location!==o.location||c.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:c.error,location:c.location,revalidation:o.revalidation||c.revalidation}}componentDidCatch(o,c){this.props.onError?this.props.onError(o,c):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const d=db(o.digest);d&&(o=d)}let c=o!==void 0?v.createElement(ta.Provider,{value:this.props.routeContext},v.createElement(qu.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?v.createElement(yb,{error:o},c):c}};cp.contextType=ap;var xu=new WeakMap;function yb({children:o,error:c}){let{basename:d,navigator:u}=v.useContext(_t);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let h=ub(c.digest);if(h){let m=xu.get(c);if(m)throw m;let y=ep(h.location,d),x=y.absoluteURL||y.to;if(Lu(h.location,x,Bu(u),"allow-explicit"),nb(x))throw new Error("Invalid redirect location");if(Pg&&!xu.get(c))if(y.isExternal||h.reloadDocument)window.location.href=x;else{const R=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(y.to,{replace:h.replace}));throw xu.set(c,R),R}return v.createElement("meta",{httpEquiv:"refresh",content:`0;url=${x}`})}}return o}function vb({routeContext:o,match:c,children:d}){let u=v.useContext(Hn);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),v.createElement(ta.Provider,{value:o},d)}function bb(o,c=[],d){let u=d==null?void 0:d.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(c.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let h=o,m=u==null?void 0:u.errors;if(m!=null){let E=h.findIndex(g=>g.route.id&&(m==null?void 0:m[g.route.id])!==void 0);Le(E>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),h=h.slice(0,Math.min(h.length,E+1))}let y=!1,x=-1;if(d&&u){y=u.renderFallback;for(let E=0;E<h.length;E++){let g=h[E];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(x=E),g.route.id){let{loaderData:N,errors:k}=u,B=g.route.loader&&!N.hasOwnProperty(g.route.id)&&(!k||k[g.route.id]===void 0);if(g.route.lazy||B){d.isStatic&&(y=!0),x>=0?h=h.slice(0,x+1):h=[h[0]];break}}}}let R=d==null?void 0:d.onError,D=u&&R?(E,g)=>{var N,k;R(E,{location:u.location,params:((k=(N=u.matches)==null?void 0:N[0])==null?void 0:k.params)??{},pattern:tb(u.matches),errorInfo:g})}:void 0;return h.reduceRight((E,g,N)=>{let k,B=!1,U=null,H=null;u&&(k=m&&g.route.id?m[g.route.id]:void 0,U=g.route.errorElement||pb,y&&(x<0&&N===0?(up("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),B=!0,H=null):x===N&&(B=!0,H=g.route.hydrateFallbackElement||null)));let I=c.concat(h.slice(0,N+1)),_=()=>{let L;return k?L=U:B?L=H:g.route.Component?L=v.createElement(g.route.Component,null):g.route.element?L=g.route.element:L=E,v.createElement(vb,{match:g,routeContext:{outlet:E,matches:I,isDataRoute:u!=null},children:L})};return u&&(g.route.ErrorBoundary||g.route.errorElement||N===0)?v.createElement(cp,{location:u.location,revalidation:u.revalidation,component:U,error:k,children:_(),routeContext:{outlet:null,matches:I,isDataRoute:!0},onError:D}):_()},null)}function Iu(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function xb(o){let c=v.useContext(Hn);return Le(c,Iu(o)),c}function wb(o){let c=v.useContext(Co);return Le(c,Iu(o)),c}function Sb(o){let c=v.useContext(ta);return Le(c,Iu(o)),c}function Vu(o){let c=Sb(o),d=c.matches[c.matches.length-1];return Le(d.route.id,`${o} can only be used on routes that contain a unique "id"`),d.route.id}function Nb(){return Vu("useRouteId")}function Rb(){var u;let o=v.useContext(qu),c=wb("useRouteError"),d=Vu("useRouteError");return o!==void 0?o:(u=c.errors)==null?void 0:u[d]}function jb(){let{router:o}=xb("useNavigate"),c=Vu("useNavigate"),d=v.useRef(!1);return rp(()=>{d.current=!0}),v.useCallback(async(h,m={})=>{Kt(d.current,ip),d.current&&(typeof h=="number"?await o.navigate(h):await o.navigate(h,{fromRouteId:c,...m}))},[o,c])}var Hg={};function up(o,c,d){!c&&!Hg[o]&&(Hg[o]=!0,Kt(!1,d))}v.memo(Cb);function Cb({routes:o,manifest:c,future:d,state:u,isStatic:h,onError:m}){return sp(o,void 0,{manifest:c,state:u,isStatic:h,onError:m})}function Eb({to:o,replace:c,state:d,relative:u}){Le(Bn(),"<Navigate> may be used only in the context of a <Router> component.");let{static:h,navigator:m}=v.useContext(_t);Kt(!h,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:y}=v.useContext(ta),{pathname:x}=St(),R=Gu(),D=jo(o,Uu(y),x,u==="path");Lu(typeof o=="string"?o:Ul(o),m.createHref(D),Bu(m),"reject");let E=JSON.stringify(D);return v.useEffect(()=>{R(JSON.parse(E),{replace:c,state:d,relative:u})},[R,E,u,c,d]),null}function wt(o){Le(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Tb({basename:o="/",children:c=null,location:d,navigationType:u="POP",navigator:h,static:m=!1,useTransitions:y}){Le(!Bn(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let x=o.replace(/^\/*/,"/"),R=v.useMemo(()=>({basename:x,navigator:h,static:m,useTransitions:y,future:{}}),[x,h,m,y]);typeof d=="string"&&(d=_n(d));let{pathname:D="/",search:E="",hash:g="",state:N=null,key:k="default",mask:B}=d,U=v.useMemo(()=>{let H=Ha(D,x);return H==null?null:{location:{pathname:H,search:E,hash:g,state:N,key:k,mask:B},navigationType:u}},[x,D,E,g,N,k,u,B]);return Kt(U!=null,`<Router basename="${x}"> is not able to match the URL "${D}${E}${g}" because it does not start with the basename, so the <Router> won't render anything.`),U==null?null:v.createElement(_t.Provider,{value:R},v.createElement(Ui.Provider,{children:c,value:U}))}function Ab({children:o,location:c}){return mb(Du(o),c)}function Du(o,c=[]){let d=[];return v.Children.forEach(o,(u,h)=>{if(!v.isValidElement(u))return;let m=[...c,h];if(u.type===v.Fragment){d.push.apply(d,Du(u.props.children,m));return}Le(u.type===wt,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Le(!u.props.index||!u.props.children,"An index route cannot have child routes.");let y={id:u.props.id||m.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(y.children=Du(u.props.children,m)),d.push(y)}),d}var bo="get",xo="application/x-www-form-urlencoded";function Eo(o){return typeof HTMLElement<"u"&&o instanceof HTMLElement}function zb(o){return Eo(o)&&o.tagName.toLowerCase()==="button"}function Db(o){return Eo(o)&&o.tagName.toLowerCase()==="form"}function Ob(o){return Eo(o)&&o.tagName.toLowerCase()==="input"}function Mb(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function kb(o,c){return o.button===0&&(!c||c==="_self")&&!Mb(o)}function Ou(o=""){return new URLSearchParams(typeof o=="string"||Array.isArray(o)||o instanceof URLSearchParams?o:Object.keys(o).reduce((c,d)=>{let u=o[d];return c.concat(Array.isArray(u)?u.map(h=>[d,h]):[[d,u]])},[]))}function _b(o,c){let d=Ou(o);return c&&c.forEach((u,h)=>{d.has(h)||c.getAll(h).forEach(m=>{d.append(h,m)})}),d}var vo=null;function Hb(){if(vo===null)try{new FormData(document.createElement("form"),0),vo=!1}catch{vo=!0}return vo}var Bb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function wu(o){return o!=null&&!Bb.has(o)?(Kt(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${xo}"`),null):o}function Lb(o,c){let d,u,h,m,y;if(Db(o)){let x=o.getAttribute("action");u=x?Ha(x,c):null,d=o.getAttribute("method")||bo,h=wu(o.getAttribute("enctype"))||xo,m=new FormData(o)}else if(zb(o)||Ob(o)&&(o.type==="submit"||o.type==="image")){let x=o.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let R=o.getAttribute("formaction")||x.getAttribute("action");if(u=R?Ha(R,c):null,d=o.getAttribute("formmethod")||x.getAttribute("method")||bo,h=wu(o.getAttribute("formenctype"))||wu(x.getAttribute("enctype"))||xo,m=new FormData(x,o),!Hb()){let{name:D,type:E,value:g}=o;if(E==="image"){let N=D?`${D}.`:"";m.append(`${N}x`,"0"),m.append(`${N}y`,"0")}else D&&m.append(D,g)}}else{if(Eo(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');d=bo,u=null,h=xo,y=o}return m&&h==="text/plain"&&(y=m,m=void 0),{action:u,method:d.toLowerCase(),encType:h,formData:m,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Yu(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function dp(o,c,d,u){let h=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return d?h.pathname.endsWith("/")?h.pathname=`${h.pathname}_.${u}`:h.pathname=`${h.pathname}.${u}`:h.pathname==="/"?h.pathname=`_root.${u}`:c&&Ha(h.pathname,c)==="/"?h.pathname=`${Mn(c)}/_root.${u}`:h.pathname=`${Mn(h.pathname)}.${u}`,h}async function Ub(o,c){if(o.id in c)return c[o.id];try{let d=await import(o.module);return c[o.id]=d,d}catch(d){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(d),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function qb(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function Gb(o,c,d){let u=await Promise.all(o.map(async h=>{let m=c.routes[h.route.id];if(m){let y=await Ub(m,d);return y.links?y.links():[]}return[]}));return Kb(u.flat(1).filter(qb).filter(h=>h.rel==="stylesheet"||h.rel==="preload").map(h=>h.rel==="stylesheet"?{...h,rel:"prefetch",as:"style"}:{...h,rel:"prefetch"}))}function Bg(o,c,d,u,h,m){let y=(R,D)=>d[D]?R.route.id!==d[D].route.id:!0,x=(R,D)=>{var E;return d[D].pathname!==R.pathname||((E=d[D].route.path)==null?void 0:E.endsWith("*"))&&d[D].params["*"]!==R.params["*"]};return m==="assets"?c.filter((R,D)=>y(R,D)||x(R,D)):m==="data"?c.filter((R,D)=>{var g;let E=u.routes[R.route.id];if(!E||!E.hasLoader)return!1;if(y(R,D)||x(R,D))return!0;if(R.route.shouldRevalidate){let N=R.route.shouldRevalidate({currentUrl:new URL(h.pathname+h.search+h.hash,window.origin),currentParams:((g=d[0])==null?void 0:g.params)||{},nextUrl:new URL(o,window.origin),nextParams:R.params,defaultShouldRevalidate:!0});if(typeof N=="boolean")return N}return!0}):[]}function Ib(o,c,{includeHydrateFallback:d}={}){return Vb(o.map(u=>{let h=c.routes[u.route.id];if(!h)return[];let m=[h.module];return h.clientActionModule&&(m=m.concat(h.clientActionModule)),h.clientLoaderModule&&(m=m.concat(h.clientLoaderModule)),d&&h.hydrateFallbackModule&&(m=m.concat(h.hydrateFallbackModule)),h.imports&&(m=m.concat(h.imports)),m}).flat(1))}function Vb(o){return[...new Set(o)]}function Yb(o){let c={},d=Object.keys(o).sort();for(let u of d)c[u]=o[u];return c}function Kb(o,c){let d=new Set;return new Set(c),o.reduce((u,h)=>{let m=JSON.stringify(Yb(h));return d.has(m)||(d.add(m),u.push({key:m,link:h})),u},[])}function Ku(){let o=v.useContext(Hn);return Yu(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function Qb(){let o=v.useContext(Co);return Yu(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var Qu=v.createContext(void 0);Qu.displayName="FrameworkContext";function To(){let o=v.useContext(Qu);return Yu(o,"You must render this element inside a <HydratedRouter> element"),o}function Xb(o,c){let d=v.useContext(Qu),[u,h]=v.useState(!1),[m,y]=v.useState(!1),{onFocus:x,onBlur:R,onMouseEnter:D,onMouseLeave:E,onTouchStart:g}=c,N=v.useRef(null);v.useEffect(()=>{if(o==="render"&&y(!0),o==="viewport"){let U=I=>{I.forEach(_=>{y(_.isIntersecting)})},H=new IntersectionObserver(U,{threshold:.5});return N.current&&H.observe(N.current),()=>{H.disconnect()}}},[o]),v.useEffect(()=>{if(u){let U=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(U)}}},[u]);let k=()=>{h(!0)},B=()=>{h(!1),y(!1)};return d?o!=="intent"?[m,N,{}]:[m,N,{onFocus:_i(x,k),onBlur:_i(R,B),onMouseEnter:_i(D,k),onMouseLeave:_i(E,B),onTouchStart:_i(g,k)}]:[!1,N,{}]}function _i(o,c){return d=>{o&&o(d),d.defaultPrevented||c(d)}}function Zb({page:o,...c}){let d=ib(),{nonce:u}=To(),{router:h}=Ku(),m=v.useMemo(()=>Xg(h.routes,o,h.basename),[h.routes,o,h.basename]);return m?(c.nonce==null&&u&&(c={...c,nonce:u}),d?v.createElement(Jb,{page:o,matches:m,...c}):v.createElement($b,{page:o,matches:m,...c})):null}function Fb(o){let{manifest:c,routeModules:d}=To(),[u,h]=v.useState([]);return v.useEffect(()=>{let m=!1;return Gb(o,c,d).then(y=>{m||h(y)}),()=>{m=!0}},[o,c,d]),u}function Jb({page:o,matches:c,...d}){let u=St(),{future:h}=To(),{basename:m}=Ku(),y=v.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let x=dp(o,m,h.v8_trailingSlashAwareDataRequests,"rsc"),R=!1,D=[];for(let E of c)typeof E.route.shouldRevalidate=="function"?R=!0:D.push(E.route.id);return R&&D.length>0&&x.searchParams.set("_routes",D.join(",")),[x.pathname+x.search]},[m,h.v8_trailingSlashAwareDataRequests,o,u,c]);return v.createElement(v.Fragment,null,y.map(x=>v.createElement("link",{key:x,rel:"prefetch",as:"fetch",href:x,...d})))}function $b({page:o,matches:c,...d}){let u=St(),{future:h,manifest:m,routeModules:y}=To(),{basename:x}=Ku(),{loaderData:R,matches:D}=Qb(),E=v.useMemo(()=>Bg(o,c,D,m,u,"data"),[o,c,D,m,u]),g=v.useMemo(()=>Bg(o,c,D,m,u,"assets"),[o,c,D,m,u]),N=v.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let U=new Set,H=!1;if(c.forEach(_=>{var G;let L=m.routes[_.route.id];!L||!L.hasLoader||(!E.some(ce=>ce.route.id===_.route.id)&&_.route.id in R&&((G=y[_.route.id])!=null&&G.shouldRevalidate)||L.hasClientLoader?H=!0:U.add(_.route.id))}),U.size===0)return[];let I=dp(o,x,h.v8_trailingSlashAwareDataRequests,"data");return H&&U.size>0&&I.searchParams.set("_routes",c.filter(_=>U.has(_.route.id)).map(_=>_.route.id).join(",")),[I.pathname+I.search]},[x,h.v8_trailingSlashAwareDataRequests,R,u,m,E,c,o,y]),k=v.useMemo(()=>Ib(g,m),[g,m]),B=Fb(g);return v.createElement(v.Fragment,null,N.map(U=>v.createElement("link",{key:U,rel:"prefetch",as:"fetch",href:U,...d})),k.map(U=>v.createElement("link",{key:U,rel:"modulepreload",href:U,...d})),B.map(({key:U,link:H})=>v.createElement("link",{key:U,nonce:d.nonce,...H,crossOrigin:H.crossOrigin??d.crossOrigin})))}function Wb(...o){return c=>{o.forEach(d=>{typeof d=="function"?d(c):d!=null&&(d.current=c)})}}var Pb=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Pb&&(window.__reactRouterVersion="7.18.7")}catch{}function ex({basename:o,children:c,useTransitions:d,window:u}){let h=v.useRef();h.current==null&&(h.current=Dv({window:u,v5Compat:!0}));let m=h.current,[y,x]=v.useState({action:m.action,location:m.location}),R=v.useCallback(D=>{d===!1?x(D):v.startTransition(()=>x(D))},[d]);return v.useLayoutEffect(()=>m.listen(R),[m,R]),v.createElement(Tb,{basename:o,children:c,location:y.location,navigationType:y.action,navigator:m,useTransitions:d})}var ae=v.forwardRef(function({onClick:c,discover:d="render",prefetch:u="none",relative:h,reloadDocument:m,replace:y,mask:x,state:R,target:D,to:E,preventScrollReset:g,viewTransition:N,defaultShouldRevalidate:k,...B},U){let{basename:H,navigator:I,useTransitions:_}=v.useContext(_t),L=typeof E=="string"&&Ro.test(E),G=ep(E,H);E=G.to;let ce=fb(E,{relative:h}),Y=St(),X=null;if(x){let V=jo(x,[],Y.mask?Y.mask.pathname:"/",!0);H!=="/"&&(V.pathname=V.pathname==="/"?H:ea([H,V.pathname])),X=I.createHref(V)}let[te,ie,Re]=Xb(u,B),Me=nx(E,{replace:y,mask:x,state:R,target:D,preventScrollReset:g,relative:h,viewTransition:N,defaultShouldRevalidate:k,useTransitions:_});function K(V){c&&c(V),V.defaultPrevented||Me(V)}let J=!(G.isExternal||m),Ye=(J?X:void 0)||G.absoluteURL||ce;Qg(Ye);let Ue=v.createElement("a",{...B,...Re,href:Ye,onClick:J?K:c,ref:Wb(U,ie),target:D,"data-discover":!L&&d==="render"?"true":void 0});return te&&!L?v.createElement(v.Fragment,null,Ue,v.createElement(Zb,{page:ce})):Ue});ae.displayName="Link";var tx=v.forwardRef(function({"aria-current":c="page",caseSensitive:d=!1,className:u="",end:h=!1,style:m,to:y,viewTransition:x,children:R,...D},E){let g=qi(y,{relative:D.relative}),N=St(),k=v.useContext(Co),{navigator:B,basename:U}=v.useContext(_t),H=k!=null&&ux(g)&&x===!0,I=B.encodeLocation?B.encodeLocation(g).pathname:g.pathname,_=N.pathname,L=k&&k.navigation&&k.navigation.location?k.navigation.location.pathname:null;d||(_=_.toLowerCase(),L=L?L.toLowerCase():null,I=I.toLowerCase()),L&&U&&(L=Ha(L,U)||L);const G=I!=="/"&&I.endsWith("/")?I.length-1:I.length;let ce=_===I||!h&&_.startsWith(I)&&_.charAt(G)==="/",Y=L!=null&&(L===I||!h&&L.startsWith(I)&&L.charAt(I.length)==="/"),X={isActive:ce,isPending:Y,isTransitioning:H},te=ce?c:void 0,ie;typeof u=="function"?ie=u(X):ie=[u,ce?"active":null,Y?"pending":null,H?"transitioning":null].filter(Boolean).join(" ");let Re=typeof m=="function"?m(X):m;return v.createElement(ae,{...D,"aria-current":te,className:ie,ref:E,style:Re,to:y,viewTransition:x},typeof R=="function"?R(X):R)});tx.displayName="NavLink";var ax=v.forwardRef(({discover:o="render",fetcherKey:c,navigate:d,reloadDocument:u,replace:h,state:m,method:y=bo,action:x,onSubmit:R,relative:D,preventScrollReset:E,viewTransition:g,defaultShouldRevalidate:N,...k},B)=>{let{useTransitions:U}=v.useContext(_t),H=sx(),I=cx(x,{relative:D}),_=y.toLowerCase()==="get"?"get":"post",L=typeof x=="string"&&Ro.test(x),G=ce=>{if(R&&R(ce),ce.defaultPrevented)return;ce.preventDefault();let Y=ce.nativeEvent.submitter,X=(Y==null?void 0:Y.getAttribute("formmethod"))||y,te=()=>H(Y||ce.currentTarget,{fetcherKey:c,method:X,navigate:d,replace:h,state:m,relative:D,preventScrollReset:E,viewTransition:g,defaultShouldRevalidate:N});U&&d!==!1?v.startTransition(()=>te()):te()};return v.createElement("form",{ref:B,method:_,action:I,onSubmit:u?R:G,...k,"data-discover":!L&&o==="render"?"true":void 0})});ax.displayName="Form";function lx(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function fp(o){let c=v.useContext(Hn);return Le(c,lx(o)),c}function nx(o,{target:c,replace:d,mask:u,state:h,preventScrollReset:m,relative:y,viewTransition:x,defaultShouldRevalidate:R,useTransitions:D}={}){let E=Gu(),g=St(),N=qi(o,{relative:y});return v.useCallback(k=>{if(kb(k,c)){k.preventDefault();let B=d!==void 0?d:Ul(g)===Ul(N),U=()=>E(o,{replace:B,mask:u,state:h,preventScrollReset:m,relative:y,viewTransition:x,defaultShouldRevalidate:R});D?v.startTransition(()=>U()):U()}},[g,E,N,d,u,h,c,o,m,y,x,R,D])}function ix(o){Kt(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=v.useRef(Ou(o)),d=v.useRef(!1),u=St(),h=v.useMemo(()=>_b(u.search,d.current?null:c.current),[u.search]),m=Gu(),y=v.useCallback((x,R)=>{const D=Ou(typeof x=="function"?x(new URLSearchParams(h)):x);d.current=!0,m("?"+D,R)},[m,h]);return[h,y]}var rx=0,ox=()=>`__${String(++rx)}__`;function sx(){let{router:o}=fp("useSubmit"),{basename:c}=v.useContext(_t),d=Nb(),u=o.fetch,h=o.navigate;return v.useCallback(async(m,y={})=>{let{action:x,method:R,encType:D,formData:E,body:g}=Lb(m,c);if(y.navigate===!1){let N=y.fetcherKey||ox();await u(N,d,y.action||x,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:E,body:g,formMethod:y.method||R,formEncType:y.encType||D,flushSync:y.flushSync})}else await h(y.action||x,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:E,body:g,formMethod:y.method||R,formEncType:y.encType||D,replace:y.replace,state:y.state,fromRouteId:d,flushSync:y.flushSync,viewTransition:y.viewTransition})},[u,h,c,d])}function cx(o,{relative:c}={}){let{basename:d}=v.useContext(_t),u=v.useContext(ta);Le(u,"useFormAction must be used inside a RouteContext");let[h]=u.matches.slice(-1),m={...qi(o||".",{relative:c})},y=St();if(o==null){m.search=y.search;let R=new URLSearchParams(m.search),D=R.getAll("index");if(D.some(g=>g==="")){R.delete("index"),D.filter(N=>N).forEach(N=>R.append("index",N));let g=R.toString();m.search=g?`?${g}`:""}}(!o||o===".")&&h.route.index&&(m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index"),d!=="/"&&(m.pathname=m.pathname==="/"?d:ea([d,m.pathname]));let x=Ul(m);return Qg(x),x}function ux(o,{relative:c}={}){let d=v.useContext(lp);Le(d!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=fp("useViewTransitionState"),h=qi(o,{relative:c});if(!d.isTransitioning)return!1;let m=Ha(d.currentLocation.pathname,u)||d.currentLocation.pathname,y=Ha(d.nextLocation.pathname,u)||d.nextLocation.pathname;return wo(h.pathname,y)!=null||wo(h.pathname,m)!=null}const dx="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",fx=({onComplete:o})=>{const[c,d]=v.useState("visible");if(v.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){const x=window.setTimeout(()=>{d("done"),o==null||o()},150);return()=>window.clearTimeout(x)}const m=window.setTimeout(()=>{d("leaving")},550),y=window.setTimeout(()=>{d("done"),o==null||o()},1200);return()=>{window.clearTimeout(m),window.clearTimeout(y)}},[o]),c==="done")return null;const u=c==="leaving";return r.jsx("div",{role:"status","aria-label":"Loading Wedding Car Rental Ranchi","aria-live":"polite",onClick:()=>{d("leaving"),window.setTimeout(()=>{d("done"),o==null||o()},250)},style:{position:"fixed",inset:0,zIndex:9999,backgroundColor:"#152a16",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",userSelect:"none",transform:u?"translateY(-100%)":"translateY(0)",opacity:u?.92:1,transition:"transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease",pointerEvents:u?"none":"auto"},children:r.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"20px",padding:"24px",transform:u?"translateY(-24px) scale(0.96)":"translateY(0) scale(1)",opacity:u?0:1,transition:"transform 0.45s ease, opacity 0.35s ease"},children:[r.jsx("img",{src:dx,alt:"Wedding Car Rental Ranchi",style:{width:"clamp(220px, 34vw, 340px)",height:"auto",display:"block"}}),r.jsx("span",{style:{width:"72px",height:"2px",backgroundColor:"#c2a05b",display:"block",transformOrigin:"center",transform:u?"scaleX(0)":"scaleX(1)",transition:"transform 0.45s ease"}})]})})};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),hp=(...o)=>o.filter((c,d,u)=>!!c&&c.trim()!==""&&u.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=v.forwardRef(({color:o="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:u,className:h="",children:m,iconNode:y,...x},R)=>v.createElement("svg",{ref:R,...mx,width:c,height:c,stroke:o,strokeWidth:u?Number(d)*24/Number(c):d,className:hp("lucide",h),...x},[...y.map(([D,E])=>v.createElement(D,E)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=(o,c)=>{const d=v.forwardRef(({className:u,...h},m)=>v.createElement(gx,{ref:m,iconNode:c,className:hp(`lucide-${hx(o)}`,u),...h}));return d.displayName=`${o}`,d};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],yx=ye("ArrowRight",px);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],mp=ye("Award",vx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bx=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],xx=ye("Calculator",bx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Mu=ye("Camera",wx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],Nx=ye("Car",Sx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rx=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ll=ye("Check",Rx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Cx=ye("ChevronDown",jx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Su=ye("ChevronLeft",Ex);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Bi=ye("ChevronRight",Tx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],zx=ye("CircleCheck",Ax);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],gp=ye("Clock",Dx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Mx=ye("Copy",Ox);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kx=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],_x=ye("Facebook",kx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],Bx=ye("Film",Hx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],ku=ye("Flower2",Lx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=[["line",{x1:"3",x2:"15",y1:"22",y2:"22",key:"xegly4"}],["line",{x1:"4",x2:"14",y1:"9",y2:"9",key:"xcnuvu"}],["path",{d:"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18",key:"16j0yd"}],["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",key:"7cu91f"}]],qx=ye("Fuel",Ux);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]],Ix=ye("Images",Gx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],Yx=ye("Instagram",Vx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],Ao=ye("Mail",Kx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Xu=ye("MapPin",Qx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],zo=ye("MessageCircle",Xx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],Fx=ye("Navigation",Zx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],pp=ye("Pause",Jx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],So=ye("Phone",$x);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],_u=ye("Play",Wx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],e1=ye("RotateCcw",Px);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],No=ye("Search",t1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Zu=ye("ShieldCheck",a1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],n1=ye("SkipBack",l1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],r1=ye("SkipForward",i1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],s1=ye("SlidersHorizontal",o1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],yp=ye("Sparkles",c1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],d1=ye("Star",u1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],vp=ye("UserCheck",f1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],va=ye("X",h1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],g1=ye("Youtube",m1),p1="919835000000";function Ln(o,c){const d=c&&c.trim().length>0?c.trim():"[Date]",u=`Hi, I'd like to check availability for the ${o} for my wedding in Ranchi on ${d}`;return`https://wa.me/${p1}?text=${encodeURIComponent(u)}`}const kt={since:"2002",title:"Operating in Ranchi Since 2002",weddingsServed:"1,400+ Royal Baraats & Vidaais",venues:["Kanke Road","Morabadi","Radisson Blu","Chanakya BNR"],summary:"Two decades of white-glove wedding transport curated specifically for Ranchi families, hotel porte-cochères, and heritage baraat routes across Jharkhand."},kn={arrivalWindow:"30–45 minutes",title:"On-Time Muhurat & Standby Backup Guarantee",description:"Every reserved vehicle arrives 30–45 minutes before your scheduled muhurat or pickup time, freshly detailed and fuelled. During peak lagan dates, we maintain a standby luxury backup vehicle in Ranchi so an unexpected delay, traffic snag, or mechanical check never disrupts your ceremony."},On={primary:"Ranchi City",outstation:["Jamshedpur","Dhanbad","Hazaribagh","Bokaro","Deoghar"],terms:"Base packages include local Ranchi city limits (Kanke Road, Morabadi, Bariatu, Doranda, Lalpur, and Hinoo). Outstation weddings to Jamshedpur, Dhanbad, Hazaribagh, Bokaro, and Deoghar incur transparent highway per-km charges, NHAI tolls, state/parking permits, and driver overnight allowance quoted in advance. Heritage vintage cars travel to outstation venues strictly via flatbed carrier."},Li=[{id:"booking-deposit",question:"How far in advance should I book, and what is the deposit policy?",answer:"For peak Jharkhand lagan seasons (November–February and April–May), we recommend reserving flagship models like the Rolls-Royce Ghost or 1923 Silver Ghost 60–90 days in advance. A 30% booking deposit locks your vehicle and muhurat slot; the remaining 70% is payable 48 hours before dispatch (or on-site prior to departure for approved bookings). We accept UPI, NEFT/RTGS bank transfer, and cash."},{id:"overtime-delays",question:"How are baraat, pheras, or vidaai delays billed?",answer:"We understand Indian wedding schedules shift organically. A 20-minute grace period is always extended beyond your base 8-hour (luxury) or 6-hour (vintage) window. Additional time is billed transparently per extra hour at the vehicle’s listed overtime rate (typically ₹4,000–₹14,000/hr depending on the model) plus extra kilometres only if you exceed the included distance allowance."},{id:"decoration-rules",question:"What floral decoration is included, and can we bring our own florist?",answer:"Every booking includes curated fresh floral bonnet styling and satin ribbons matched to your chosen vehicle. You are welcome to hire your wedding florist at zero extra surcharge provided they follow our paint-safe mounting rules: only soft cotton/satin ties, florist foam collars, or padded suction mounts are permitted. Harsh adhesive tape, cellophane glue, metal wire, or wet dye-bleeding garlands are strictly prohibited on luxury and vintage lacquer."},{id:"cancellation-rescheduling",question:"What is your cancellation and wedding-date rescheduling policy?",answer:"Cancellations made 30 or more days before the event receive a 100% deposit refund (or full credit note). Cancellations 15–29 days prior receive a 50% refund; within 14 days the deposit is non-refundable as the lagan date is held exclusively. One complimentary wedding-date reschedule is permitted up to 15 days prior to dispatch, subject to vehicle availability on the revised date."},{id:"chauffeur-policy",question:"Can we self-drive, or are all cars chauffeur-driven?",answer:"Every vehicle in our Ranchi fleet—both modern luxury and heritage vintage—is strictly chauffeur-driven to ensure safety, insurance compliance, and seamless venue valet coordination. Modern luxury chauffeurs arrive in formal tailored dark suits with white gloves; vintage concours chauffeurs wear classic ceremonial attire or traditional turbaned livery on request."},{id:"vintage-practicalities",question:"Are vintage cars practical for full-day travel and highways?",answer:"Heritage classics like the 1923 Rolls-Royce Silver Ghost, 1956 Cadillac Series 62, and 1966 Eldorado are curated for ceremonial baraat entries, short venue transfers (up to 30–40 km locally), and pre-wedding photoshoots. Century-old open-canopy models travel at ceremonial speeds (20–35 km/h), do not have modern air-conditioning, and are staged to your venue gate via flatbed carrier. For longer routes or late-night vidaais, we recommend pairing a vintage arrival car with a modern AC flagship such as the Maybach S680 or Rolls-Royce Ghost."}],Nu="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",y1=[{label:"ABOUT US",to:"/about"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"FLEET",to:"/fleet"}],v1=[{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES & PARTNERS",to:"/venues"},{label:"STORIES",to:"/stories"},{label:"CONTACT",to:"/contact"}],b1=[{label:"ABOUT US",to:"/about"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"FLEET",to:"/fleet"},{label:"VINTAGE FLEET",to:"/vintage"},{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES & PARTNERS",to:"/venues"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"CONTACT",to:"/contact"}],x1=({invert:o=!1,searchOpen:c=!1,onOpenSearch:d})=>{const[u,h]=v.useState(!1),m=St(),y=Ln("Royal Wedding Fleet");v.useEffect(()=>{h(!1)},[m.pathname,m.search]),v.useEffect(()=>{if(!u)return;const N=document.body.style.overflow;document.body.style.overflow="hidden";const k=B=>{B.key==="Escape"&&h(!1)};return window.addEventListener("keydown",k),()=>{document.body.style.overflow=N,window.removeEventListener("keydown",k)}},[u]);const x=N=>N==="/"?m.pathname==="/":N==="/fleet"?m.pathname==="/fleet"||m.pathname.startsWith("/car/"):m.pathname===N||m.pathname.startsWith(`${N}/`),R=c?"#ffffff":o?"#9a7a38":"#c2a05b",D=c?"#ffffff":o?"#133922":"#ffffff",E=c?"#133922":"#c2a05b",g=o&&!c;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .wcr-ds-header {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 99;
        }
        .wcr-ds-header .wcr-ds-top {
          width: 100%;
          padding: 15px 30px;
          display: flex;
          flex-flow: row nowrap;
          justify-content: space-between;
          align-items: center;
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          letter-spacing: 1px;
          font-weight: 400;
          font-size: 1rem;
        }
        .wcr-ds-header .wcr-ds-phone {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .wcr-ds-header .wcr-ds-phone-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          letter-spacing: 0.6px;
          transition: opacity 0.25s ease;
        }
        .wcr-ds-header .wcr-ds-phone-link:hover {
          opacity: 0.8;
          text-decoration: none;
        }
        .wcr-ds-header .wcr-ds-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px 3px;
          border: 1px solid currentColor;
          font-family: 'DINCondensed', sans-serif;
          font-size: 0.9rem;
          letter-spacing: 1.4px;
          line-height: 1;
          text-transform: uppercase;
          text-decoration: none;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .wcr-ds-header .wcr-ds-badge:hover {
          background-color: #c2a05b;
          border-color: #c2a05b;
          color: #152a16 !important;
          text-decoration: none;
        }
        .wcr-ds-header .wcr-ds-utils {
          display: flex;
          align-items: center;
          gap: 18px;
        }
        .wcr-ds-header .wcr-ds-util-link {
          font-family: 'DINCondensed', sans-serif;
          font-size: 1.1rem;
          letter-spacing: 0.9px;
          line-height: 1;
          text-transform: uppercase;
          text-decoration: none;
          padding: 6px 2px 4px;
          transition: opacity 0.25s ease;
        }
        .wcr-ds-header .wcr-ds-util-link:hover {
          opacity: 0.78;
          text-decoration: none;
        }
        .wcr-ds-header .wcr-ds-search-btn {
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
        .wcr-ds-header .wcr-ds-search-btn:hover {
          transform: scale(1.08);
          opacity: 0.85;
        }
        .wcr-ds-header nav.wcr-ds-nav {
          height: 70px;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          padding: 0 24px;
        }
        .wcr-ds-header nav.wcr-ds-nav ul {
          height: 100%;
          width: calc(50vw - 108px);
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-flow: row nowrap;
          align-items: flex-end;
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          letter-spacing: 1px;
          font-weight: 400;
          font-size: 1.15rem;
          text-transform: uppercase;
        }
        .wcr-ds-header nav.wcr-ds-nav ul.left {
          justify-content: flex-end;
          padding-right: 22px;
        }
        .wcr-ds-header nav.wcr-ds-nav ul.right {
          justify-content: flex-start;
          padding-left: 22px;
        }
        .wcr-ds-header nav.wcr-ds-nav ul li {
          display: inline-block;
          margin: 0 16px -4px;
          line-height: 1;
          white-space: nowrap;
        }
        .wcr-ds-header nav.wcr-ds-nav ul li a {
          text-decoration: none;
          display: block;
          transition: color 0.3s ease;
          padding-bottom: 6px;
        }
        .wcr-ds-header nav.wcr-ds-nav ul li a:hover {
          color: var(--wcr-nav-hover) !important;
          text-decoration: none;
        }
        .wcr-ds-header .wcr-ds-logo-link {
          height: 74px;
          min-width: 156px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          text-decoration: none;
          transition: transform 0.3s ease;
        }
        .wcr-ds-header .wcr-ds-logo-link:hover {
          transform: scale(1.025);
        }
        .wcr-ds-header .wcr-ds-logo-link.is-badged {
          background-color: #152a16;
          border: 1px solid rgba(194, 160, 91, 0.55);
          padding: 6px 14px;
          height: 76px;
          box-shadow: 0 10px 24px -6px rgba(21, 42, 22, 0.28);
        }
        .wcr-ds-header .wcr-ds-logo-link img {
          height: 100%;
          width: auto;
          max-width: 162px;
          object-fit: contain;
          display: block;
        }

        /* Compact desktop spacing so labels never wrap or collide around 1025-1240px */
        @media only screen and (min-width: 1025px) and (max-width: 1260px) {
          .wcr-ds-header nav.wcr-ds-nav ul {
            font-size: 1rem;
            width: calc(50vw - 92px);
          }
          .wcr-ds-header nav.wcr-ds-nav ul li {
            margin: 0 10px -4px;
          }
          .wcr-ds-header nav.wcr-ds-nav ul.left {
            padding-right: 14px;
          }
          .wcr-ds-header nav.wcr-ds-nav ul.right {
            padding-left: 14px;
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
            padding: 16px 16px 0;
            z-index: 98;
            pointer-events: none;
          }
          .wcr-mb-topbar a {
            pointer-events: auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
          }
          .wcr-mb-topbar a.is-badged {
            background-color: #152a16;
            border: 1px solid rgba(194, 160, 91, 0.55);
            padding: 6px 14px;
            box-shadow: 0 10px 24px -8px rgba(21, 42, 22, 0.35);
          }
          .wcr-mb-topbar img {
            height: 60px;
            width: auto;
            max-width: 150px;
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
            transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1);
            overflow-y: auto;
          }
          .wcr-mb-curtain.open {
            transform: scaleY(1);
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
          .wcr-mb-drawer-logo img {
            height: 68px;
            width: auto;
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
            bottom: 24px;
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
            bottom: 24px;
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
        }
      `}),r.jsxs("header",{className:`ds wcr-ds-header${o?" invert":""}${c?" search":""}`,children:[r.jsxs("div",{className:"top wcr-ds-top",style:{color:R},children:[r.jsxs("div",{className:"phone wcr-ds-phone",children:[r.jsxs("a",{href:"tel:+919835000000",className:"number wcr-ds-phone-link",style:{color:R},children:[r.jsx("span",{className:"icon",style:{marginLeft:0,paddingTop:0,display:"inline-flex"},children:r.jsx(So,{size:18,strokeWidth:1.8})}),r.jsx("span",{children:"+91 98350 00000"})]}),r.jsxs(ae,{to:"/vintage",className:"wcr-ds-badge",style:{color:R,borderColor:R},children:[r.jsx("span",{children:"EST. 2002"}),r.jsx("span",{style:{opacity:.65},children:"·"}),r.jsx("span",{children:"VINTAGE"})]})]}),r.jsxs("div",{className:"search-lang-wrapper wcr-ds-utils",children:[r.jsx(ae,{to:"/faq",className:"magasin__link wcr-ds-util-link",style:{color:x("/faq")?"#ffffff":R,textDecoration:x("/faq")?"underline":"none"},children:"FAQ"}),r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"shop__link wcr-ds-util-link",style:{color:R},children:"WHATSAPP"}),r.jsx("button",{type:"button",className:"search wcr-ds-search-btn",onClick:d,"aria-label":"Search fleet, venues, and FAQ",style:{color:R},children:r.jsx(No,{size:20,strokeWidth:2})})]})]}),r.jsxs("nav",{className:"wcr-ds-nav","aria-label":"Primary navigation",children:[r.jsx("ul",{className:"left",children:y1.map(N=>{const k=x(N.to);return r.jsx("li",{children:r.jsx(ae,{to:N.to,style:{color:k?c?"#133922":"#c2a05b":D,"--wcr-nav-hover":E,borderBottom:k?"2px solid #c2a05b":"2px solid transparent"},children:N.label})},N.to)})}),r.jsx("div",{className:"logo-wrapper",children:r.jsx(ae,{to:"/",className:`wcr-ds-logo-link${g?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Nu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("ul",{className:"right",children:v1.map(N=>{const k=x(N.to);return r.jsx("li",{children:r.jsx(ae,{to:N.to,style:{color:k?c?"#133922":"#c2a05b":D,"--wcr-nav-hover":E,borderBottom:k?"2px solid #c2a05b":"2px solid transparent"},children:N.label})},N.to)})})]})]}),r.jsx("div",{className:"wcr-mb-topbar",children:r.jsx(ae,{to:"/",className:g&&!u?"is-badged":void 0,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Nu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("div",{className:`curtain__header wcr-mb-curtain${u?" open":""}`,"aria-hidden":!u,children:r.jsxs("div",{className:"mb wcr-mb-curtain-inner",children:[r.jsxs("div",{children:[r.jsx("div",{className:"wcr-mb-drawer-logo",children:r.jsx(ae,{to:"/",onClick:()=>h(!1),children:r.jsx("img",{src:Nu,alt:"Wedding Car Rental Ranchi"})})}),r.jsxs("ul",{className:"wcr-mb-contact-list",children:[r.jsxs("li",{children:[r.jsx(Xu,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{children:[r.jsx(So,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"tel:+919835000000",children:"+91 98350 00000"})]}),r.jsxs("li",{children:[r.jsx(Ao,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]})]})]}),r.jsx("nav",{"aria-label":"Mobile navigation",children:r.jsx("ul",{className:"wcr-mb-links",children:b1.map(N=>{const k=x(N.to);return r.jsx("li",{children:r.jsx(ae,{to:N.to,onClick:()=>h(!1),style:{color:k?"#c2a05b":"#ffffff"},children:N.label})},N.to)})})})]})}),u?r.jsx("button",{type:"button",className:"cart-button wcr-mb-quick-btn","aria-label":"Open global search",onClick:()=>{h(!1),d()},children:r.jsx(No,{size:22,color:"#c2a05b",strokeWidth:2})}):r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"cart-button wcr-mb-quick-btn","aria-label":"Chat on WhatsApp",children:r.jsx(zo,{size:22,color:"#c2a05b",strokeWidth:1.8})}),r.jsxs("button",{type:"button",className:`nav-button wcr-mb-nav-btn${u?" close":""}`,"aria-label":u?"Close navigation menu":"Open navigation menu","aria-expanded":u,onClick:()=>h(N=>!N),children:[r.jsx("span",{className:"line line__1"}),r.jsx("span",{className:"line line__2"}),r.jsx("span",{className:"line line__3"})]})]})},bp=[{slug:"rolls-royce-ghost",name:"Rolls-Royce Ghost",category:"luxury",year:"2024",chauffeurTier:"Sovereign White-Glove Chauffeur",decorStyle:"Ivory Phalaenopsis Orchid & Gold Silk",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹85,000 / 8 hrs",baseRateInr:85e3,coverage:"Ranchi, Patratu Valley, Ormanjhi",plateCode:"JH 01 WR 0001",badgeAccent:"SOVEREIGN FLAGSHIP",reviews:[{quote:"The Starlight headliner and whisper-quiet arrival at Chanakya BNR left every guest breathless.",author:"Aarav & Meera Singhania · Kanke Road",rating:5},{quote:"Impeccable white-glove timing for our daughter’s Vidaai from Radisson Blu Ranchi.",author:"Rajeshwar Prasad · Morabadi",rating:5}],trailerQuoteWords:["ARRIVE","IN","ROYAL","SILENCE"],description:"Hand-finished in English White for Ranchi’s grandest baraat processions and Chanakya BNR receptions. Its Planar Suspension glides effortlessly over Kanke Road and Patratu Valley approaches in absolute acoustic calm.",specs:[{label:"Powertrain",value:"6.75L Twin-Turbo V12"},{label:"Chauffeur",value:"Bespoke Tuxedoed Protocol Lead"},{label:"Garland Decor",value:"Fresh Thai Orchid & Gold Ribbon"},{label:"Red Carpet",value:"6-Metre Velvet Aisle & Brass Stanchions"},{label:"Cabin Amenity",value:"Starlight Headliner & Chilled Rosewater"}],highlights:[{category:"Ranchi Royal Weddings",items:["Chanakya BNR Grand Portico","Radisson Blu Main Lawn"]},{category:"Protocol & Punctuality",items:["30-Min Early Venue Staging","Dedicated Route Pilot"]},{category:"Signature Finish",items:["Coach Doors & Lambswool Mats","Zero-Logo Discreet Plates"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:12e3,extraKmRateInr:350,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Sovereign white-glove tuxedoed chauffeur (fuel & protocol included)",floralDecorOptions:{included:"Fresh ivory phalaenopsis orchid bonnet spray & silk door ribbons",customizable:"Custom floral canopy, monogrammed crest, or matching rose petals via approved florist (at actuals)"},convoyPackage:{title:"The Royal Baraat Trio",composition:"Rolls-Royce Ghost lead + 2 Mercedes-Maybach / BMW 7 Series escorts",startingRateInr:145e3,note:"Coordinated arrival timing, matching ivory floral theme & dedicated route pilot across Ranchi."}},realEvents:[{id:"rrg-ev-1",title:"Evening Baraat Arrival",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/rolls-royce-ghost.jpg",caption:"English White Ghost staged 40 minutes early beneath the Chanakya BNR portico."},{id:"rrg-ev-2",title:"Starlight Vidaai Portrait",venue:"Radisson Blu, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified Ranchi wedding photography."},{id:"rrg-ev-3",title:"Baraat Entry Reel",venue:"Kanke Road, Ranchi",kind:"clip",caption:"Short wedding clip slot — whisper-quiet coach-door arrival reel."}],carPng:"/weddingrental/cars/rolls-royce-ghost.png",showcaseImg:"/weddingrental/showcase/rolls-royce-ghost.jpg",galleryImages:["/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/bentley-flying-spur.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg"]},{slug:"mercedes-maybach-s680",name:"Mercedes-Maybach S680",category:"luxury",year:"2024",chauffeurTier:"Executive Ceremonial Chauffeur",decorStyle:"Crimson Rose & Marigold Garland",locationHub:"Morabadi, Ranchi",seating:"4 Guests",rate:"₹55,000 / 8 hrs",baseRateInr:55e3,coverage:"Ranchi, Hatia, Namkum, Patratu",plateCode:"JH 01 WR 0007",badgeAccent:"FIRST-CLASS LOUNGE",reviews:[{quote:"Reclining executive seats kept the groom’s sherwani pristine all the way to Capitol Hill.",author:"Vikramaditya & Tanya · Bariatu",rating:5},{quote:"Smooth power doors and chilled flutes made our Morabadi baraat feel effortless.",author:"Shubham Kejriwal · Lalpur",rating:5}],trailerQuoteWords:["POISE","CRAFTED","FOR","CEREMONY"],description:"Extended-wheelbase Maybach serenity tailored for long bridal lehengas and ceremonial arrivals across Morabadi and Capitol Hill. Electric comfort doors open with a whisper beneath the porte-cochère.",specs:[{label:"Powertrain",value:"6.0L Biturbo V12 4MATIC"},{label:"Chauffeur",value:"Uniformed Ceremonial Specialist"},{label:"Garland Decor",value:"Crimson Rose & Gold Tissue Bonnet"},{label:"Red Carpet",value:"Burgundy Runner & Umbrella Escort"},{label:"Cabin Amenity",value:"43.5° Recliner & Burmester 4D"}],highlights:[{category:"Preferred Venues",items:["Hotel Capitol Hill","Gymkhana Club Ranchi"]},{category:"Bridal Comfort",items:["Extended Rear Legroom","4-Zone Fragrance Air Balance"]},{category:"Baraat Ready",items:["Acoustic Glass Isolation","Ambient Gold Cabin Lighting"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:8e3,extraKmRateInr:240,fuelIncluded:"Included within 80 km Ranchi city & Patratu approach limit",chauffeurIncluded:"Uniformed executive ceremonial chauffeur with umbrella escort",floralDecorOptions:{included:"Crimson rose & marigold garland bonnet accent with gold tissue ribbons",customizable:"Orchid-and-pearl bridal styling or custom colour palette matching lehenga/sherwani"},convoyPackage:{title:"The Sovereign Family Convoy",composition:"Maybach S680 bridal car + 2 Audi A8 L family sedans",startingRateInr:108e3,note:"Ideal for synchronized baraat & VIP family arrivals at Capitol Hill or Morabadi lawns."}},realEvents:[{id:"maybach-ev-1",title:"Ceremonial Portico Arrival",venue:"Hotel Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",caption:"First-class rear lounge dressed in crimson rose garlands for a Morabadi baraat."},{id:"maybach-ev-2",title:"Bridal Suite Pickup",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for real bridal departure frames."},{id:"maybach-ev-3",title:"Night Reception Exit Clip",venue:"Gymkhana Club, Ranchi",kind:"clip",caption:"Short wedding clip slot — ambient cabin & power-door departure reel."}],carPng:"/weddingrental/cars/mercedes-maybach-s680.png",showcaseImg:"/weddingrental/showcase/mercedes-maybach-s680.jpg",galleryImages:["/weddingrental/showcase/mercedes-maybach-s680.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/audi-a8-l.jpg"]},{slug:"range-rover-autobiography",name:"Range Rover Autobiography",category:"luxury",year:"2024",chauffeurTier:"Royal Escort Chauffeur",decorStyle:"White Jasmine & Gold Zari Ribbon",locationHub:"Bariatu, Ranchi",seating:"4 Guests",rate:"₹48,000 / 8 hrs",baseRateInr:48e3,coverage:"Ranchi, Patratu Valley, Netarhat",plateCode:"JH 01 WR 0011",badgeAccent:"SOVEREIGN SUV",reviews:[{quote:"Commanding presence for our Patratu Valley destination pheras and sunset portraits.",author:"Rohan & Kritika · Bariatu",rating:5},{quote:"Tall, regal stance that stood out even amidst a 300-guest baraat.",author:"Ananya Verma · Doranda",rating:4.5}],trailerQuoteWords:["COMMAND","EVERY","RANCHI","HORIZON"],description:"Pearl-white Autobiography authority built for grand hill-resort weddings in Patratu Valley and sprawling lawns along Ring Road. Air suspension kneels gracefully for effortless bridal entry.",specs:[{label:"Powertrain",value:"4.4L Twin-Turbo V8 Mild Hybrid"},{label:"Chauffeur",value:"Highway & Hill-Route Specialist"},{label:"Garland Decor",value:"Fresh Jasmine & Gold Satin Trim"},{label:"Red Carpet",value:"All-Terrain Ceremonial Mat"},{label:"Cabin Amenity",value:"Executive Class Rear Seating"}],highlights:[{category:"Destination Routes",items:["Patratu Lake Resort","Ormanjhi Farmhouse Estates"]},{category:"Arrival Stance",items:["Auto-Kneeling Entry","Panoramic Glass Roof"]},{category:"Convoy Presence",items:["Signature LED DRLs","Meridian Signature Audio"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:7e3,extraKmRateInr:220,fuelIncluded:"Included within 80 km Ranchi, Bariatu & Ring Road limit",chauffeurIncluded:"Royal escort chauffeur trained for hill-resort & highway convoys",floralDecorOptions:{included:"Fresh white jasmine strands & gold zari satin ribbon trim",customizable:"Patratu destination botanical bonnet drape or pastel floral handle ties"},convoyPackage:{title:"The Patratu Valley Estate Convoy",composition:"Range Rover Autobiography lead + 2 BMW 7 Series escorts",startingRateInr:11e4,note:"Curated for Patratu Lake Resort & Ormanjhi farmhouse weddings with hill-route timing."}},realEvents:[{id:"rr-ev-1",title:"Destination Hill Approach",venue:"Patratu Lake Resort",kind:"photo",src:"/weddingrental/showcase/range-rover-autobiography.jpg",caption:"Pearl-white Autobiography staged for sunset pheras along the Patratu ridge."},{id:"rr-ev-2",title:"Baraat Escort Lineup",venue:"Ormanjhi Farmhouse Estates",kind:"photo",caption:"Client event photo slot — ready for verified convoy arrival shots."},{id:"rr-ev-3",title:"Ring Road Procession Clip",venue:"Bariatu, Ranchi",kind:"clip",caption:"Short wedding clip slot — rolling sunset convoy video reel."}],carPng:"/weddingrental/cars/range-rover-autobiography.png",showcaseImg:"/weddingrental/showcase/range-rover-autobiography.jpg",galleryImages:["/weddingrental/showcase/range-rover-autobiography.jpg","/weddingrental/showcase/bmw-7-series.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg"]},{slug:"bmw-7-series",name:"BMW 7 Series",category:"luxury",year:"2024",chauffeurTier:"Executive Chauffeur",decorStyle:"Marigold & Champagne Rose Spray",locationHub:"Doranda, Ranchi",seating:"4 Guests",rate:"₹36,000 / 8 hrs",baseRateInr:36e3,coverage:"Ranchi, Hatia, Tupudana, Kanke",plateCode:"JH 01 WR 0021",badgeAccent:"MODERN EXECUTIVE",reviews:[{quote:"Bronze-gold finish photographed like liquid fire under the Radisson Blu chandeliers.",author:"Siddharth & Pooja · Doranda",rating:5},{quote:"Punctual, spotless, and the chauffeur knew every backroad to avoid baraat traffic.",author:"Manish Tiwari · Hinoo",rating:4.5}],trailerQuoteWords:["SCULPTED","IN","LIQUID","BRONZE"],description:"Finished in warm metallic bronze that echoes Ranchi’s twilight gold, the 7 Series brings contemporary executive poise to Doranda and Hinoo celebrations. Whisper-quiet cabin insulation keeps pre-ceremony nerves calm.",specs:[{label:"Powertrain",value:"3.0L TwinPower Turbo Inline-6"},{label:"Chauffeur",value:"Senior City Protocol Driver"},{label:"Garland Decor",value:"Champagne Rose & Gold Ribbon"},{label:"Red Carpet",value:"Curated Entry Runner"},{label:"Cabin Amenity",value:"Lounge Seating & Sky Lounge Roof"}],highlights:[{category:"City Coverage",items:["Radisson Blu Ranchi","Le Lac Sarovar Portico"]},{category:"Design Detail",items:["Crystal Headlight Facets","Cashmere Wool Upholstery"]},{category:"Service Standard",items:["Live GPS Share for Planners","Bottled Artesian Water"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:5e3,extraKmRateInr:160,fuelIncluded:"Included within 80 km Ranchi city limits",chauffeurIncluded:"Senior uniformed city protocol chauffeur with live GPS sharing",floralDecorOptions:{included:"Champagne rose & marigold bonnet spray with satin ribbon ties",customizable:"Minimal white orchid trim or themed floral crest for reception exits"},convoyPackage:{title:"The Executive Baraat Lineup",composition:"BMW 7 Series lead + 2 Audi A8 L escort sedans",startingRateInr:92e3,note:"Popular for Radisson Blu & Le Lac Sarovar Portico multi-car family arrivals."}},realEvents:[{id:"bmw7-ev-1",title:"Chandelier Reception Drop",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/bmw-7-series.jpg",caption:"Metallic bronze finish photographed beneath warm evening porte-cochère lights."},{id:"bmw7-ev-2",title:"Groom Departure Frame",venue:"Doranda, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified client wedding photos."},{id:"bmw7-ev-3",title:"Sky Lounge Vidaai Clip",venue:"Le Lac Sarovar Portico",kind:"clip",caption:"Short wedding clip slot — illuminated grille & reception exit reel."}],carPng:"/weddingrental/cars/bmw-7-series.png",showcaseImg:"/weddingrental/showcase/bmw-7-series.jpg",galleryImages:["/weddingrental/showcase/bmw-7-series.jpg","/weddingrental/showcase/audi-a8-l.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg"]},{slug:"bentley-flying-spur",name:"Bentley Flying Spur",category:"luxury",year:"2023",chauffeurTier:"Sovereign White-Glove Chauffeur",decorStyle:"White Tuberose & Antique Gold Ribbon",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹72,000 / 8 hrs",baseRateInr:72e3,coverage:"Ranchi, Patratu, Kanke, Ormanjhi",plateCode:"JH 01 WR 0003",badgeAccent:"BRITISH GRAND TOURER",reviews:[{quote:"That illuminated Flying B mascot leading the baraat into Chanakya BNR was pure cinema.",author:"Devansh & Rhea · Kanke Road",rating:5},{quote:"Hand-stitched leather aroma and effortless W12 grace for our reception exit.",author:"Neha Agarwal · Main Road",rating:5}],trailerQuoteWords:["HANDCRAFTED","HERITAGE","IN","MOTION"],description:"Silver-mist British coachbuilding with diamond-knurled switchgear and an illuminated Flying B mascot. Reserved for Ranchi couples seeking timeless aristocratic warmth from Kanke Road to Patratu.",specs:[{label:"Powertrain",value:"6.0L Twin-Turbo W12"},{label:"Chauffeur",value:"White-Glove Heritage Specialist"},{label:"Garland Decor",value:"Tuberose & Antique Gold Silk"},{label:"Red Carpet",value:"Velvet Runner & Floral Petals"},{label:"Cabin Amenity",value:"Diamond-Quilted Hide & Veneer"}],highlights:[{category:"Signature Moments",items:["Illuminated Flying B Hood","Rotating Veneer Fascia"]},{category:"Ranchi Venues",items:["Chanakya BNR Lawn","Jade Square Kanke"]},{category:"White-Glove Care",items:["Pre-Arrival Detail Polish","Dedicated Floral Stylist"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:10500,extraKmRateInr:300,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"White-glove heritage specialist chauffeur in formal dark suit",floralDecorOptions:{included:"White tuberose garland & antique gold silk ribbon accents",customizable:"Bespoke orchid-and-hydrangea styling coordinated with your venue floral theme"},convoyPackage:{title:"The Grand British Procession",composition:"Bentley Flying Spur lead + 1 Range Rover Autobiography + 1 BMW 7 Series",startingRateInr:142e3,note:"Staged 30–45 minutes early with matching antique-gold ribbon dressing."}},realEvents:[{id:"bentley-ev-1",title:"Illuminated Flying B Entry",venue:"Chanakya BNR Lawn",kind:"photo",src:"/weddingrental/showcase/bentley-flying-spur.jpg",caption:"Silver-mist Flying Spur leading an intimate royal baraat on Kanke Road."},{id:"bentley-ev-2",title:"Veneer Cabin Portrait",venue:"Jade Square, Kanke",kind:"photo",caption:"Client event photo slot — ready for couple cabin portrait submissions."},{id:"bentley-ev-3",title:"Grand Driveway Clip",venue:"Kanke Road, Ranchi",kind:"clip",caption:"Short wedding clip slot — slow-motion W12 arrival reel."}],carPng:"/weddingrental/cars/bentley-flying-spur.png",showcaseImg:"/weddingrental/showcase/bentley-flying-spur.jpg",galleryImages:["/weddingrental/showcase/bentley-flying-spur.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/bmw-7-series.jpg"]},{slug:"audi-a8-l",name:"Audi A8 L",category:"luxury",year:"2024",chauffeurTier:"Executive Chauffeur",decorStyle:"Ivory Rose & Gold Organza",locationHub:"Lalpur, Ranchi",seating:"4 Guests",rate:"₹32,000 / 8 hrs",baseRateInr:32e3,coverage:"Ranchi, Lalpur, Bariatu, Namkum",plateCode:"JH 01 WR 0033",badgeAccent:"UNDERSTATED GRACE",reviews:[{quote:"Sleek silver lines paired beautifully with our pastel-and-gold reception theme.",author:"Kabir & Ishita · Lalpur",rating:5},{quote:"Best value flagship sedan in Ranchi—spotless interior and courteous driver.",author:"Prashant Sinha · Morabadi",rating:4.5}],trailerQuoteWords:["PURE","ARCHITECTURAL","GERMAN","CALM"],description:"Long-wheelbase precision in Florett Silver, ideal for modern reception entrances across Lalpur, Bariatu, and Capitol Hill. Matrix LED choreography announces your arrival with subtle distinction.",specs:[{label:"Powertrain",value:"3.0L V6 TFSI Quattro"},{label:"Chauffeur",value:"Uniformed Executive Driver"},{label:"Garland Decor",value:"Ivory Rose & Gold Organza"},{label:"Red Carpet",value:"Ceremonial Entry Mat"},{label:"Cabin Amenity",value:"Rear Relaxation Footrest"}],highlights:[{category:"Ideal For",items:["Sangeet & Cocktail Arrivals","VIP Family Transfers"]},{category:"Ranchi Hubs",items:["Capitol Hill","Bariatu Banquet Lawns"]},{category:"Comfort",items:["Predictive Active Suspension","Valcona Leather Cabin"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:4500,extraKmRateInr:140,fuelIncluded:"Included within 80 km Ranchi, Lalpur & Bariatu limit",chauffeurIncluded:"Uniformed executive chauffeur trained in reception etiquette",floralDecorOptions:{included:"Ivory rose bouquet bonnet accent & gold organza ribbons",customizable:"Soft pastel floral runners or marigold-only traditional styling"},convoyPackage:{title:"The Reception VIP Fleet",composition:"3× Audi A8 L coordinated sedans (or paired with Maybach S680)",startingRateInr:86e3,note:"Designed for seamless sangeet, cocktail, and VIP family guest transfers."}},realEvents:[{id:"audi-ev-1",title:"Cocktail Night Arrival",venue:"Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a8-l.jpg",caption:"Florett Silver A8 L styled with ivory roses for a pastel reception theme."},{id:"audi-ev-2",title:"Family VIP Transfer",venue:"Bariatu Banquet Lawns",kind:"photo",caption:"Client event photo slot — ready for real event photography."},{id:"audi-ev-3",title:"Matrix LED Arrival Clip",venue:"Lalpur, Ranchi",kind:"clip",caption:"Short wedding clip slot — evening lighting choreography reel."}],carPng:"/weddingrental/cars/audi-a8-l.png",showcaseImg:"/weddingrental/showcase/audi-a8-l.jpg",galleryImages:["/weddingrental/showcase/audi-a8-l.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg","/weddingrental/showcase/bmw-7-series.jpg"]}],xp=[{slug:"rolls-royce-silver-ghost",name:"1923 Rolls-Royce Silver Ghost",category:"vintage",year:"1923",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Royal Marigold & Brass-Lamp Garland",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹95,000 / 6 hrs",baseRateInr:95e3,coverage:"Ranchi City & Kanke Heritage Estates",plateCode:"JH 01 WR 1923",badgeAccent:"CENTENARY BARAAT",reviews:[{quote:"Arriving in a 1923 open-canopy Rolls-Royce made our Ranchi baraat feel like a maharaja’s procession.",author:"Yuvraj & Nandini · Kanke Road",rating:5},{quote:"Every photographer at Chanakya BNR stopped to capture the brass lamps and spoked wheels.",author:"Saurabh Roy · Morabadi",rating:5}],trailerQuoteWords:["A","CENTURY","OF","MAJESTY"],description:"Museum-grade open-canopy tourer with wire-spoked wheels, coachwork running boards, and brass headlamps. Restored for royal Ranchi baraat processions where heritage commands the entire avenue.",specs:[{label:"Powertrain",value:"7.4L Inline-6 Heritage Tourer"},{label:"Chauffeur",value:"Turbaned Heritage Concours Driver"},{label:"Garland Decor",value:"Marigold & Jasmine Brass-Lamp Drape"},{label:"Red Carpet",value:"Royal Maharaja Procession Runner"},{label:"Transport",value:"Flatbed Staged to Venue Gate"}],highlights:[{category:"Heritage Provenance",items:["1920s Coachbuilt Tourer","Hand-Polished Brass Trim"]},{category:"Baraat Theatre",items:["Open Canopy Sightlines","Standing Running Boards"]},{category:"Concierge Care",items:["Dedicated Mechanical Attendant","Zero-Heat Idle Cooling"]}],packageBreakdown:{baseDurationKm:"6 hrs / 30 km (Local Baraat & Venue)",extraHourRateInr:14e3,extraKmRateInr:450,fuelIncluded:"Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)",chauffeurIncluded:"Turbaned heritage concours chauffeur + dedicated mechanical attendant",floralDecorOptions:{included:"Royal marigold & jasmine brass-lamp drape with paint-safe cotton ties",customizable:"Heritage rose petal arch or soft ivory silk canopy ties (no adhesive tape on vintage lacquer)"},convoyPackage:{title:"The Maharaja Centenary Convoy",composition:"1923 Rolls-Royce Silver Ghost + Rolls-Royce Ghost (AC vidaai) + 1 escort sedan",startingRateInr:175e3,note:"Pairs open-canopy baraat theatre with an air-conditioned modern flagship for the late-night vidaai."}},realEvents:[{id:"rrsg-ev-1",title:"Centenary Baraat Procession",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",caption:"Hand-polished brass lamps and open canopy staged via flatbed at the venue gate."},{id:"rrsg-ev-2",title:"Portico Heritage Portrait",venue:"Chanakya BNR, Ranchi",kind:"photo",caption:"Client event photo slot — ready for real royal baraat photography."},{id:"rrsg-ev-3",title:"Open-Canopy Baraat Clip",venue:"Morabadi, Ranchi",kind:"clip",caption:"Short wedding clip slot — brass-band procession & confetti reel."}],carPng:"/weddingrental/cars/rolls-royce-silver-ghost.png",showcaseImg:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",galleryImages:["/weddingrental/showcase/rolls-royce-silver-ghost.jpg","/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg"]},{slug:"volkswagen-beetle",name:"1967 Volkswagen Beetle",category:"vintage",year:"1967",chauffeurTier:"Vintage Heritage Chauffeur",decorStyle:"Baby’s Breath & Pastel Ribbon",locationHub:"Morabadi, Ranchi",seating:"3 Guests",rate:"₹28,000 / 6 hrs",baseRateInr:28e3,coverage:"Ranchi, Morabadi, Lalpur, Kanke",plateCode:"JH 01 WR 1967",badgeAccent:"IVORY SWEETHEART",reviews:[{quote:"The ivory Beetle was the star of our haldi and pre-wedding shoot by Kanke Dam.",author:"Riya & Siddhant · Morabadi",rating:5},{quote:"Charming, photogenic, and effortless to weave through festive Ranchi lanes.",author:"Ankit & Shreya · Lalpur",rating:4.5}],trailerQuoteWords:["TIMELESS","CHARM","IN","IVORY"],description:"Pearl-ivory classic silhouette beloved for haldi mornings, mehendi entrances, and golden-hour portraits at Kanke Dam. Compact curves and chrome hubcaps radiate effortless vintage romance.",specs:[{label:"Powertrain",value:"1.5L Air-Cooled Flat-Four"},{label:"Chauffeur",value:"Classic Attire Chauffeur"},{label:"Garland Decor",value:"Baby’s Breath & Satin Bow"},{label:"Red Carpet",value:"Vintage Floral Step Mat"},{label:"Photo Prop",value:'Custom "Just Married" Brass Plate'}],highlights:[{category:"Best Occasions",items:["Haldi & Mehendi Entries","Kanke Dam Pre-Wedding Shoots"]},{category:"Classic Details",items:["Chrome Bumpers & Hubcaps","Ivory Leatherette Cabin"]},{category:"Ranchi Favourite",items:["Most-Requested Vidaai Car","Compact Venue Access"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:4e3,extraKmRateInr:120,fuelIncluded:"Included within 40 km Ranchi, Morabadi & Kanke limit",chauffeurIncluded:"Classic attire heritage chauffeur familiar with tight venue lanes",floralDecorOptions:{included:"Baby's breath garland, pastel satin bow & 'Just Married' brass plate",customizable:"Fresh yellow marigold haldi theme or pink carnation photo-shoot styling"},convoyPackage:{title:"The Haldi & Vidaai Pair",composition:"1967 VW Beetle + Audi A8 L family escort",startingRateInr:56e3,note:"Built for haldi/mehendi mornings and charming Kanke Dam pre-wedding shoots."}},realEvents:[{id:"beetle-ev-1",title:"Golden-Hour Pre-Wedding",venue:"Kanke Dam, Ranchi",kind:"photo",src:"/weddingrental/showcase/volkswagen-beetle.jpg",caption:"Ivory 1967 Beetle paired with baby’s breath ribbons by the lake."},{id:"beetle-ev-2",title:"Haldi Morning Entry",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for candid haldi & mehendi photos."},{id:"beetle-ev-3",title:"Just Married Vidaai Clip",venue:"Lalpur, Ranchi",kind:"clip",caption:"Short wedding clip slot — confetti-lined vintage send-off reel."}],carPng:"/weddingrental/cars/volkswagen-beetle.png",showcaseImg:"/weddingrental/showcase/volkswagen-beetle.jpg",galleryImages:["/weddingrental/showcase/volkswagen-beetle.jpg","/weddingrental/showcase/cadillac-series-62.jpg","/weddingrental/showcase/ford-mustang-1966.jpg"]},{slug:"cadillac-eldorado",name:"1966 Cadillac Eldorado",category:"vintage",year:"1966",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Crimson Rose & Gold Tassel",locationHub:"Bariatu, Ranchi",seating:"4 Guests",rate:"₹62,000 / 6 hrs",baseRateInr:62e3,coverage:"Ranchi City & Capitol Hill",plateCode:"JH 01 WR 1966",badgeAccent:"OPEN-TOP BARAAT",reviews:[{quote:"With the top down and red paint gleaming, our groom’s baraat entry felt like old Hollywood.",author:"Karanveer & Simran · Bariatu",rating:5},{quote:"Whitewall tires and chrome fins made every drone shot unforgettable.",author:"Prateek & Aarti · Kanke",rating:5}],trailerQuoteWords:["OPEN","SKY","CRIMSON","GLORY"],description:"Ruby-crimson open-top American boulevard cruiser with wide whitewall tires and sweeping chrome trim. Designed for dramatic standing-ovation baraat entries under Ranchi’s evening fireworks.",specs:[{label:"Powertrain",value:"7.0L V8 Smooth Cruiser"},{label:"Chauffeur",value:"Formal Vintage Chauffeur"},{label:"Garland Decor",value:"Crimson Rose & Gold Tassel"},{label:"Red Carpet",value:"Grand Convertible Entry Runner"},{label:"Roof",value:"Power-Folding Open-Air Soft Top"}],highlights:[{category:"Baraat Impact",items:["360° Open-Air Groom View","Mirror-Finish Chrome Grille"]},{category:"Signature Look",items:["Wide Whitewall Tires","Ivory Bench Upholstery"]},{category:"Ranchi Venues",items:["Radisson Blu Portico","Capitol Hill Drive"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:9e3,extraKmRateInr:260,fuelIncluded:"Included within 40 km Ranchi city & Capitol Hill limit",chauffeurIncluded:"Formal vintage chauffeur experienced with open-top baraat pacing",floralDecorOptions:{included:"Crimson rose & gold tassel bonnet ribbon (paint-safe magnetic/tie mounts)",customizable:"White orchid contrast drape or custom monogrammed rear deck ribbon"},convoyPackage:{title:"The Old-Hollywood Baraat Trio",composition:"1966 Cadillac Eldorado open-top + 2 BMW 7 Series escorts",startingRateInr:124e3,note:"Ideal for dramatic evening baraat entries with modern AC family support right behind."}},realEvents:[{id:"eldorado-ev-1",title:"Open-Top Fireworks Entry",venue:"Radisson Blu Portico",kind:"photo",src:"/weddingrental/showcase/cadillac-eldorado.jpg",caption:"Ruby-crimson convertible with whitewall tires gleaming beneath evening chandeliers."},{id:"eldorado-ev-2",title:"Drone Baraat Frame",venue:"Capitol Hill Drive",kind:"photo",caption:"Client event photo slot — ready for aerial open-top baraat shots."},{id:"eldorado-ev-3",title:"Chrome Convertible Clip",venue:"Bariatu, Ranchi",kind:"clip",caption:"Short wedding clip slot — cold-spark baraat drive-in reel."}],carPng:"/weddingrental/cars/cadillac-eldorado.png",showcaseImg:"/weddingrental/showcase/cadillac-eldorado.jpg",galleryImages:["/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/rolls-royce-silver-ghost.jpg","/weddingrental/showcase/chevrolet-camaro-1968.jpg"]},{slug:"cadillac-series-62",name:"1956 Cadillac Series 62",category:"vintage",year:"1956",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Jasmine Strand & Vintage Ivory",locationHub:"Doranda, Ranchi",seating:"4 Guests",rate:"₹58,000 / 6 hrs",baseRateInr:58e3,coverage:"Ranchi, Doranda, Hinoo, Morabadi",plateCode:"JH 01 WR 1956",badgeAccent:"JET-AGE TAILFINS",reviews:[{quote:"The turquoise paint and towering chrome fins were an instant conversation starter at Doranda Club.",author:"Nikhil & Shweta · Doranda",rating:5},{quote:"Spacious rear bench easily accommodated a heavy bridal lehenga.",author:"Pallavi Mishra · Bariatu",rating:4.5}],trailerQuoteWords:["CHROME","FINS","GOLDEN","ERA"],description:"Celeste-turquoise 1950s sculpture featuring iconic Dagmar bumpers, wraparound windshield, and jet-age tailfins. Brings unmistakable mid-century glamour to Doranda and Morabadi receptions.",specs:[{label:"Powertrain",value:"6.0L V8 Hydra-Matic"},{label:"Chauffeur",value:"Vintage Protocol Specialist"},{label:"Garland Decor",value:"White Jasmine & Ivory Satin"},{label:"Red Carpet",value:"Classic Velvet Step Runner"},{label:"Cabin",value:"Two-Tone Retro Bench Seating"}],highlights:[{category:"Collector Specs",items:["1956 Jet-Age Tailfins","Wraparound Panoramic Glass"]},{category:"Editorial Appeal",items:["Pastel Turquoise Coachwork","Whitewall Bias-Ply Tires"]},{category:"Service",items:["Climate-Checked Staging","Backup Support Vehicle"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:8500,extraKmRateInr:240,fuelIncluded:"Included within 40 km Ranchi, Doranda & Morabadi limit",chauffeurIncluded:"Vintage protocol specialist chauffeur with formal uniform",floralDecorOptions:{included:"White jasmine strand & vintage ivory satin ribbon dressing",customizable:"Pastel rose & eucalyptus accents tailored to turquoise coachwork"},convoyPackage:{title:"The Golden-Era Reception Pair",composition:"1956 Cadillac Series 62 + 1966 Cadillac Eldorado (or modern Maybach S680)",startingRateInr:108e3,note:"Includes backup climate-controlled staging vehicle on standby."}},realEvents:[{id:"cad62-ev-1",title:"Mid-Century Club Arrival",venue:"Doranda Club, Ranchi",kind:"photo",src:"/weddingrental/showcase/cadillac-series-62.jpg",caption:"Celeste-turquoise tailfins framed by ivory jasmine garlands."},{id:"cad62-ev-2",title:"Bridal Lehenga Cabin Shot",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified reception photography."},{id:"cad62-ev-3",title:"Tailfin Sunset Roll Clip",venue:"Hinoo, Ranchi",kind:"clip",caption:"Short wedding clip slot — classic jet-age silhouette video reel."}],carPng:"/weddingrental/cars/cadillac-series-62.png",showcaseImg:"/weddingrental/showcase/cadillac-series-62.jpg",galleryImages:["/weddingrental/showcase/cadillac-series-62.jpg","/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/volkswagen-beetle.jpg"]},{slug:"ford-mustang-1966",name:"1966 Ford Mustang Fastback",category:"vintage",year:"1966",chauffeurTier:"Classic Touring Chauffeur",decorStyle:"Gold Silk Ribbon & Deep Red Rose",locationHub:"Kanke Road, Ranchi",seating:"3 Guests",rate:"₹42,000 / 6 hrs",baseRateInr:42e3,coverage:"Ranchi, Patratu Valley, Kanke",plateCode:"JH 01 WR 1966M",badgeAccent:"PONY CAR ICON",reviews:[{quote:"That deep V8 rumble echoing through Patratu Valley gave our wedding film goosebumps.",author:"Arjun & Tara · Kanke Road",rating:5},{quote:"Sleek black fastback silhouette looked razor-sharp against our gold-themed stage.",author:"Harshvardhan · Main Road",rating:5}],trailerQuoteWords:["PURE","AMERICAN","IRON","SOUL"],description:"Raven-black 1966 Fastback with chrome louvers and an unmistakable V8 soundtrack. A bold choice for Ranchi grooms making a cinematic solo entry or Patratu sunset getaway.",specs:[{label:"Powertrain",value:"4.7L 289ci Windsor V8"},{label:"Chauffeur",value:"Vintage Performance Specialist"},{label:"Garland Decor",value:"Gold Silk & Deep Red Rose"},{label:"Red Carpet",value:"Black & Gold Entry Mat"},{label:"Exhaust",value:"Authentic Dual Chrome Pipes"}],highlights:[{category:"Cinematography",items:["Fastback Louver Profile","Iconic Tri-Bar Pony Grille"]},{category:"Routes",items:["Patratu Valley Hairpins","Kanke Dam Sunset Drive"]},{category:"Care",items:["Ceramic Show-Wax Finish","Dedicated Escort Van"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi & Kanke)",extraHourRateInr:6500,extraKmRateInr:190,fuelIncluded:"Included within 40 km Ranchi & Kanke Dam route limit",chauffeurIncluded:"Vintage performance specialist chauffeur (strictly chauffeur-driven)",floralDecorOptions:{included:"Gold silk ribbon & deep red rose grille accent",customizable:"Minimalist unadorned show-wax look for cinematic pre-wedding reels"},convoyPackage:{title:"The Classic Muscle Duo",composition:"1966 Ford Mustang Fastback + 1968 Chevrolet Camaro SS",startingRateInr:82e3,note:"Synchronized V8 groom-and-brothers entrance for sangeet & baraat nights."}},realEvents:[{id:"mustang-ev-1",title:"Fastback Sunset Shoot",venue:"Patratu Valley Hairpins",kind:"photo",src:"/weddingrental/showcase/ford-mustang-1966.jpg",caption:"Raven-black 1966 Fastback waxed to mirror depth for golden-hour portraits."},{id:"mustang-ev-2",title:"Groom Solo Entry Frame",venue:"Kanke Road, Ranchi",kind:"photo",caption:"Client event photo slot — ready for sangeet & groom entry photos."},{id:"mustang-ev-3",title:"V8 Exhaust Soundtrack Clip",venue:"Kanke Dam, Ranchi",kind:"clip",caption:"Short wedding clip slot — authentic 289ci V8 cinematic audio reel."}],carPng:"/weddingrental/cars/ford-mustang-1966.png",showcaseImg:"/weddingrental/showcase/ford-mustang-1966.jpg",galleryImages:["/weddingrental/showcase/ford-mustang-1966.jpg","/weddingrental/showcase/chevrolet-camaro-1968.jpg","/weddingrental/showcase/volkswagen-beetle.jpg"]},{slug:"chevrolet-camaro-1968",name:"1968 Chevrolet Camaro SS",category:"vintage",year:"1968",chauffeurTier:"Classic Touring Chauffeur",decorStyle:"Ivory Orchid & Gold Crest Ribbon",locationHub:"Morabadi, Ranchi",seating:"3 Guests",rate:"₹44,000 / 6 hrs",baseRateInr:44e3,coverage:"Ranchi, Morabadi, Ormanjhi",plateCode:"JH 01 WR 1968",badgeAccent:"CRIMSON MUSCLE",reviews:[{quote:"Flame-red 1968 Camaro SS brought serious charisma to our sangeet night at Gymkhana Club.",author:"Rishabh & Devika · Morabadi",rating:5},{quote:"Immaculate restoration—looks and sounds like it rolled out of 1968 yesterday.",author:"Gaurav Sharma · Harmu",rating:4.5}],trailerQuoteWords:["BOLD","CRIMSON","HERITAGE","ROAR"],description:"Garnet-red 1968 Camaro SS with classic chrome bumpers and rally wheels. Turns sangeet entrances and Ranchi club receptions into unforgettable high-octane theatre.",specs:[{label:"Powertrain",value:"5.7L 350ci Small-Block V8"},{label:"Chauffeur",value:"Classic Touring Specialist"},{label:"Garland Decor",value:"Ivory Orchid & Gold Crest Ribbon"},{label:"Red Carpet",value:"Ceremonial Entry Runner"},{label:"Trim",value:"Super Sport Chrome & Rally Wheels"}],highlights:[{category:"Sangeet & Baraat",items:["Gymkhana Club Entrance","Chanakya BNR Driveway"]},{category:"Heritage Trim",items:["SS Badged Mesh Grille","Chrome Mirror & Bumpers"]},{category:"Assurance",items:["Pre-Event Mechanical Check","On-Site Concierge"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:6500,extraKmRateInr:190,fuelIncluded:"Included within 40 km Ranchi, Morabadi & Ormanjhi approach limit",chauffeurIncluded:"Classic touring specialist chauffeur in formal attire",floralDecorOptions:{included:"Ivory orchid & gold crest ribbon across the hood line",customizable:"Sleek crimson-only show finish or subtle white floral door ties"},convoyPackage:{title:"The Sangeet Heritage Pair",composition:"1968 Chevrolet Camaro SS + Range Rover Autobiography escort",startingRateInr:88e3,note:"Pairs classic American muscle presence with spacious family comfort."}},realEvents:[{id:"camaro-ev-1",title:"Sangeet Night Theatre",venue:"Gymkhana Club, Ranchi",kind:"photo",src:"/weddingrental/showcase/chevrolet-camaro-1968.jpg",caption:"Garnet-red 1968 Camaro SS framed beneath warm club courtyard lights."},{id:"camaro-ev-2",title:"Couple Stage Approach",venue:"Chanakya BNR Driveway",kind:"photo",caption:"Client event photo slot — ready for verified wedding photography."},{id:"camaro-ev-3",title:"Crimson Muscle Roll-In Clip",venue:"Morabadi, Ranchi",kind:"clip",caption:"Short wedding clip slot — evening SS entrance highlight reel."}],carPng:"/weddingrental/cars/chevrolet-camaro-1968.png",showcaseImg:"/weddingrental/showcase/chevrolet-camaro-1968.jpg",galleryImages:["/weddingrental/showcase/chevrolet-camaro-1968.jpg","/weddingrental/showcase/ford-mustang-1966.jpg","/weddingrental/showcase/cadillac-eldorado.jpg"]}],st=[...bp,...xp];function w1(o){return st.find(c=>c.slug===o)}function S1(o){const c=st.findIndex(d=>d.slug===o);return c===-1?st[0]:st[(c+1)%st.length]}const N1=[{label:"All Wedding Cars (12)",to:"/fleet",keywords:"fleet all cars luxury vintage collection"},{label:"Royal Luxury Fleet",to:"/fleet",keywords:"luxury modern chauffeur sedan suv limousine"},{label:"Heritage Vintage Fleet",to:"/vintage",keywords:"vintage classic heritage retro baraat"},{label:"Rolls-Royce",to:"/fleet?brand=Rolls-Royce",keywords:"rolls royce ghost silver"},{label:"Mercedes-Maybach",to:"/fleet?brand=Mercedes-Maybach",keywords:"mercedes maybach s680"},{label:"Bentley",to:"/fleet?brand=Bentley",keywords:"bentley flying spur"},{label:"Range Rover",to:"/fleet?brand=Range Rover",keywords:"range rover autobiography suv"},{label:"Cadillac",to:"/fleet?brand=Cadillac",keywords:"cadillac eldorado series 62"},{label:"Convoy & Decor",to:"/convoy",keywords:"convoy decor flowers ribbon baraat escort"}],R1=["Rolls-Royce","Vintage","Maybach","Radisson Blu","Deposit","Chanakya BNR"],j1=({isOpen:o,onClose:c})=>{const[d,u]=v.useState(""),h=v.useRef(null);v.useEffect(()=>{if(!o)return;const x=document.body.style.overflow;document.body.style.overflow="hidden";const R=window.setTimeout(()=>{var E;(E=h.current)==null||E.focus()},180),D=E=>{E.key==="Escape"&&c()};return window.addEventListener("keydown",D),()=>{document.body.style.overflow=x,window.clearTimeout(R),window.removeEventListener("keydown",D)}},[o,c]);const m=d.trim().toLowerCase(),y=v.useMemo(()=>{if(!m)return{cars:[],collections:[],venues:[],faqs:[],total:0};const x=st.filter(N=>[N.name,N.slug,N.category,N.year,N.locationHub,N.decorStyle,N.badgeAccent,N.description,N.rate,N.coverage].join(" ").toLowerCase().includes(m)),R=N1.filter(N=>N.label.toLowerCase().includes(m)||N.keywords.toLowerCase().includes(m)),E=[...kt.venues.map(N=>({label:N,meta:"Ranchi Flagship Venue",to:"/venues"})),{label:"Hotel Capitol Hill",meta:"Ranchi Venue",to:"/venues"},{label:"Gymkhana Club Ranchi",meta:"Ranchi Venue",to:"/venues"},{label:"Patratu Lake Resort",meta:"Destination Venue",to:"/venues"},...On.outstation.map(N=>({label:N,meta:"Outstation Coverage",to:"/events"}))].filter(N=>N.label.toLowerCase().includes(m)||N.meta.toLowerCase().includes(m)),g=Li.filter(N=>N.question.toLowerCase().includes(m)||N.answer.toLowerCase().includes(m));return{cars:x,collections:R,venues:E,faqs:g,total:x.length+R.length+E.length+g.length}},[m]);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          background: none;
          border: 1px solid rgba(255, 255, 255, 0.75);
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
          background-color: #152a16;
          border-color: #152a16;
          color: #c2a05b;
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
      `}),r.jsxs("div",{className:`global-search wcr-global-search${o?" active":""}`,role:"dialog","aria-modal":"true","aria-label":"Global Fleet and Venue Search","aria-hidden":!o,children:[r.jsx("button",{type:"button",className:"close wcr-gs-close","aria-label":"Close search overlay",onClick:c,children:r.jsx(va,{size:36,strokeWidth:1.6})}),r.jsxs("div",{className:`wrapper wcr-gs-inner${m?" match has-query":""}`,children:[r.jsxs("div",{className:"input-wrapper wcr-gs-input-row",children:[r.jsx(No,{size:26,strokeWidth:2,color:"#ffffff","aria-hidden":"true"}),r.jsx("input",{ref:h,type:"text",className:"wcr-gs-input",value:d,onChange:x=>u(x.target.value),placeholder:"Search fleet, marques, Ranchi venues, FAQ...","aria-label":"Search fleet, marques, Ranchi venues, and FAQ"}),d&&r.jsx("button",{type:"button",className:"clear wcr-gs-clear","aria-label":"Clear search query",onClick:()=>{var x;u(""),(x=h.current)==null||x.focus()},children:r.jsx(va,{size:14,strokeWidth:2.4})})]}),!m&&r.jsx("div",{className:"wcr-gs-chips","aria-label":"Popular searches",children:R1.map(x=>r.jsx("button",{type:"button",className:"wcr-gs-chip",onClick:()=>{var R;u(x),(R=h.current)==null||R.focus()},children:x},x))}),m&&r.jsx("div",{className:"results wcr-gs-results",children:y.total===0?r.jsxs("div",{style:{textAlign:"center",padding:"24px 0"},children:[r.jsxs("h4",{style:{color:"#133922",fontFamily:"'DINBoldCondensed', sans-serif",fontSize:"1.6rem",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"12px"},children:["No direct matches for “",d.trim(),"”"]}),r.jsx("p",{style:{color:"#ffffff",marginBottom:"24px"},children:"Explore our complete chauffeur-driven fleet or contact our Ranchi concierge directly."}),r.jsxs(ae,{to:"/fleet",className:"wcr-gs-link",onClick:c,style:{display:"inline-flex"},children:[r.jsx("strong",{children:"Browse Full Wedding Fleet"}),r.jsx("span",{children:"12 Luxury & Vintage Cars"})]})]}):r.jsxs(r.Fragment,{children:[y.cars.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsxs("h4",{children:["Wedding Fleet (",y.cars.length,")"]}),r.jsx("ul",{className:"wcr-gs-list",children:y.cars.map(x=>r.jsx("li",{children:r.jsxs(ae,{to:`/car/${x.slug}`,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.name}),r.jsxs("span",{children:[x.year," · ",x.rate]})]})},x.slug))})]}),y.collections.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Collections & Marques"}),r.jsx("ul",{className:"wcr-gs-list",children:y.collections.map(x=>r.jsx("li",{children:r.jsxs(ae,{to:x.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.label}),r.jsx("span",{children:"Explore Collection"})]})},x.label))})]}),y.venues.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Ranchi Venues & Coverage"}),r.jsx("ul",{className:"wcr-gs-list",children:y.venues.map(x=>r.jsx("li",{children:r.jsxs(ae,{to:x.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.label}),r.jsx("span",{children:x.meta})]})},`${x.label}-${x.meta}`))})]}),y.faqs.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"FAQ & Policies"}),r.jsx("ul",{className:"wcr-gs-list",children:y.faqs.map(x=>r.jsx("li",{children:r.jsxs(ae,{to:"/faq",className:"wcr-gs-link",onClick:c,style:{maxWidth:"340px"},children:[r.jsx("strong",{children:x.question}),r.jsx("span",{children:"Read full policy answer"})]})},x.id))})]})]})})]})]})]})},Pt="/weddingrental/",mt={company:"WEDDING CAR RENTAL RANCHI",address:"Kanke Road, Ranchi 834008, Jharkhand",phone:"+91 98350 00000",phoneHref:"tel:+919835000000",email:"concierge@weddingcarranchi.in",regNote:"EST. 2002 · 1,400+ WEDDINGS",hoursWeekday:"Mon – Sun: 08.00 – 21.00",hoursPeak:"Peak Lagan Season: 24/7 Chauffeur Dispatch",hoursNote:"Advance showroom viewings at Kanke Road by appointment."},C1=[{name:"Rolls-Royce",brandFilter:"Rolls-Royce",subtitle:"Ghost & 1923 Silver Ghost"},{name:"Mercedes-Maybach",brandFilter:"Maybach",subtitle:"S680 First-Class Lounge"},{name:"Bentley",brandFilter:"Bentley",subtitle:"Flying Spur W12"},{name:"Range Rover",brandFilter:"Range Rover",subtitle:"Autobiography LWB"},{name:"BMW",brandFilter:"BMW",subtitle:"7 Series Executive"},{name:"Audi",brandFilter:"Audi",subtitle:"A8 L Quattro"},{name:"Cadillac",brandFilter:"Cadillac",subtitle:"1966 Eldorado & 1956 Series 62"},{name:"Ford",brandFilter:"Ford",subtitle:"1966 Mustang Fastback"},{name:"Chevrolet",brandFilter:"Chevrolet",subtitle:"1968 Camaro SS"},{name:"Volkswagen",brandFilter:"Volkswagen",subtitle:"1967 Ivory Beetle"}],Lg=[{src:`${Pt}showcase/rolls-royce-ghost.jpg`,title:"Royal Baraat Arrivals",subtitle:"Chanakya BNR & Kanke Road Processions"},{src:`${Pt}showcase/rolls-royce-silver-ghost.jpg`,title:"1923 Centenary Heritage",subtitle:"Open-Canopy Tourer · Flatbed Staged"},{src:`${Pt}showcase/mercedes-maybach-s680.jpg`,title:"First-Class Vidaai Calm",subtitle:"Extended Rear Lounge · White-Glove Escort"},{src:`${Pt}showcase/cadillac-eldorado.jpg`,title:"Open-Sky Evening Theatre",subtitle:"Ruby-Crimson Convertible · Capitol Hill Drive"},{src:`${Pt}showcase/bentley-flying-spur.jpg`,title:"Handcrafted British Poise",subtitle:"Illuminated Flying B · Night Receptions"}],wp=[{name:"Radisson Blu Ranchi",category:"Preferred Venue",description:"Synchronized porte-cochère staging and valet coordination for 400+ guest receptions.",slug:"radisson-blu-ranchi"},{name:"Chanakya BNR Hotel",category:"Preferred Venue",description:"Heritage driveway choreography for Rolls-Royce, Bentley, and vintage open-canopy baraats.",slug:"chanakya-bnr-hotel"},{name:"Capitol Hill",category:"Preferred Venue",description:"Timed evening arrivals beneath the main portico with discreet waiting bays for standby units.",slug:"capitol-hill"},{name:"Kanke Road Estates",category:"Private Estates",description:"Direct dispatch from our flagship Kanke Road garage to Jade Square and private farmhouse lawns.",slug:"kanke-road-estates"},{name:"Morabadi Ground",category:"Grand Lawns",description:"Full multi-car convoy pacing and route-pilot escort across Ranchi’s largest wedding venues.",slug:"morabadi-ground"},{name:"Chauffeur Atelier",category:"Service Division",description:"In-house grooming and ceremonial etiquette academy for tuxedoed and turbaned protocol drivers.",slug:"chauffeur-atelier"},{name:"Floral & Ribbon Studio",category:"Service Division",description:"Paint-safe orchid, jasmine, and marigold bonnet styling using cotton ties and padded mounts.",slug:"floral-ribbon-studio"},{name:"Standby Backup Unit",category:"Service Division",description:"Dedicated peak-lagan reserve vehicle stationed in Ranchi so no muhurat window is ever missed.",slug:"standby-backup-unit"},{name:"Outstation Concierge",category:"Service Division",description:"Transparent highway dispatch and flatbed vintage transport to Jamshedpur, Dhanbad, and Bokaro.",slug:"outstation-concierge"},{name:"Heritage Restoration",category:"Service Division",description:"Concours-level mechanical care, brass polishing, and pre-event cooling checks for classics.",slug:"heritage-restoration"},{name:"Baraat Escort Fleet",category:"Service Division",description:"Matched Audi, BMW, and Maybach support sedans coordinated with band and fireworks timing.",slug:"baraat-escort-fleet"},{name:"VIP Airport Transfers",category:"Service Division",description:"Birsa Munda Airport tarmac-to-hotel pickups for bridal families, dignitaries, and outstation guests.",slug:"vip-airport-transfers"}],Ru=[{id:"story-chanakya-ghost",year:"2025",title:"Whisper-Quiet Arrival Beneath the Portico",venue:"Chanakya BNR Hotel, Ranchi",carName:"Rolls-Royce Ghost",excerpt:"Dressed in fresh ivory phalaenopsis orchids, the English White Ghost arrived 40 minutes early for Aarav and Meera’s twilight baraat.",image:`${Pt}showcase/rolls-royce-ghost.jpg`},{id:"story-patratu-autobiography",year:"2025",title:"Sunset Pheras Over the Patratu Ridge",venue:"Patratu Lake Resort",carName:"Range Rover Autobiography",excerpt:"Three Range Rover and BMW escorts ascended Patratu Valley in formation, delivering the bridal party ahead of golden hour.",image:`${Pt}showcase/range-rover-autobiography.jpg`},{id:"story-kanke-silver-ghost",year:"2024",title:"A Century of Majesty on Kanke Road",venue:"Kanke Road Estates, Ranchi",carName:"1923 Rolls-Royce Silver Ghost",excerpt:"Flatbed-staged to the estate gate with hand-polished brass lamps, our open-canopy tourer led a 350-guest royal procession.",image:`${Pt}showcase/rolls-royce-silver-ghost.jpg`},{id:"story-radisson-eldorado",year:"2024",title:"Open-Top Fireworks at Radisson Blu",venue:"Radisson Blu, Ranchi",carName:"1966 Cadillac Eldorado",excerpt:"Wide whitewall tires and ruby-crimson lacquer gleamed beneath cold sparks as Karanveer made his standing-ovation groom entry.",image:`${Pt}showcase/cadillac-eldorado.jpg`},{id:"story-dam-beetle",year:"2024",title:"Ivory Morning by Kanke Dam",venue:"Kanke Dam & Morabadi",carName:"1967 Volkswagen Beetle",excerpt:"Paired with baby’s breath ribbons and a brass Just Married plate, our pearl-ivory Beetle anchored an intimate haldi and portrait session.",image:`${Pt}showcase/volkswagen-beetle.jpg`},{id:"story-capitol-maybach",year:"2023",title:"First-Class Serenity for a Midnight Vidaai",venue:"Hotel Capitol Hill, Ranchi",carName:"Mercedes-Maybach S680",excerpt:"Reclining rear comfort seats and acoustic glass turned the post-ceremony drive from Capitol Hill to Bariatu into pure calm.",image:`${Pt}showcase/mercedes-maybach-s680.jpg`}],Sp=({car:o,className:c=""})=>{const d=o.badgeAccent||(o.category==="luxury"?"Royal Luxury":"Heritage Vintage");return r.jsx("article",{className:`car-card ${c}`.trim(),children:r.jsxs(ae,{to:`/car/${o.slug}`,className:"wrapper",style:{display:"block",textDecoration:"none",background:"#f2eee7",color:"#133922",boxShadow:"0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"},children:[r.jsx("div",{className:"image",style:{position:"relative",paddingBottom:"66%",overflow:"hidden",backgroundColor:"#dad6cc"},children:r.jsx("img",{src:o.showcaseImg,alt:`${o.name} — chauffeur-driven wedding car in Ranchi`,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}})}),r.jsxs("div",{className:"info",style:{padding:"20px 15px 30px",textAlign:"center",textTransform:"uppercase"},children:[r.jsx("h4",{className:"make-model",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.25rem",lineHeight:"1.05em",letterSpacing:"1px",color:"#133922",margin:"0 0 6px"},children:o.name}),r.jsx("h4",{className:"variant",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",lineHeight:"1.1em",letterSpacing:"1px",color:"#133922",minHeight:"15px",margin:0,opacity:.85},children:d}),r.jsxs("div",{className:"misc",style:{padding:"18px 0 20px",fontFamily:"DINLight, sans-serif",fontSize:"0.95rem",lineHeight:"1.3em",color:"#133922"},children:[r.jsxs("span",{children:["YEAR: ",o.year]}),r.jsx("span",{className:"line",style:{marginLeft:"10px",marginRight:"10px",opacity:.55},children:"|"}),r.jsx("span",{children:o.packageBreakdown.baseDurationKm})]}),r.jsx("div",{className:"price",children:r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.56rem",lineHeight:"0.95em",letterSpacing:"1px",color:"#c2a05b",margin:0},children:o.rate})})]})]})})},E1=["Kanke Road, Ranchi","Morabadi, Ranchi","Radisson Blu Ranchi","Chanakya BNR Hotel","Hotel Capitol Hill","Gymkhana Club Ranchi","Patratu Lake Resort","Bariatu, Ranchi","Doranda, Ranchi","Lalpur, Ranchi","Hinoo, Ranchi",...On.outstation];function Ug(o){if(!o)return st[0].name;const c=o.trim().toLowerCase(),d=st.find(u=>u.name.toLowerCase()===c||u.slug.toLowerCase()===c);return d?d.name:st[0].name}const aa=({preselectedCar:o,id:c})=>{const d=v.useMemo(()=>{const L=new Date,G=L.getFullYear(),ce=String(L.getMonth()+1).padStart(2,"0"),Y=String(L.getDate()).padStart(2,"0");return`${G}-${ce}-${Y}`},[]),[u,h]=v.useState(""),[m,y]=v.useState(""),[x,R]=v.useState(()=>Ug(o)),[D,E]=v.useState(""),[g,N]=v.useState(!0),[k,B]=v.useState({}),[U,H]=v.useState(null);v.useEffect(()=>{o&&R(Ug(o))},[o]);const I=()=>{const L={};return u||(L.weddingDate="Please choose your wedding date."),m.trim().length<2&&(L.pickupArea="Please enter pickup area or Ranchi venue."),D.replace(/\D/g,"").length<10&&(L.phone="Enter a valid 10-digit phone or WhatsApp number."),g||(L.consent="Please confirm consent so our concierge can contact you."),L},_=L=>{L.preventDefault();const G=I();if(B(G),Object.keys(G).length>0){H(null);return}const ce=Ln(x,u),Y=encodeURIComponent(` | Pickup: ${m.trim()} | Phone: ${D.trim()}`),X=`${ce}${Y}`;H(X)};return r.jsxs("section",{id:c,className:"page-bottom wcr-contact-band",style:{padding:"95px 0 60px",backgroundColor:"#152a16",color:"#ffffff"},children:[r.jsx("style",{children:`
        .wcr-contact-band .wcr-cb-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
          gap: 64px;
          align-items: start;
        }
        .wcr-contact-band h2 {
          color: #c2a05b;
          font-family: 'DINCondensed', sans-serif;
          font-size: clamp(2.4rem, 4.2vw, 4rem);
          line-height: 0.95em;
          letter-spacing: 0.28rem;
          text-transform: uppercase;
          margin: 0 0 28px;
        }
        .wcr-contact-band .wcr-cb-intro {
          color: rgba(255, 255, 255, 0.88);
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
          line-height: 1.65;
          max-width: 440px;
          margin: 0 0 36px;
        }
        .wcr-contact-band .wcr-cb-info h4 {
          color: #ffffff;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.35rem;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin: 0 0 22px;
        }
        .wcr-contact-band ul.wcr-cb-icons {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .wcr-contact-band ul.wcr-cb-icons li {
          display: flex;
          align-items: center;
          gap: 16px;
          color: #ffffff;
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
        }
        .wcr-contact-band ul.wcr-cb-icons li span.icon {
          min-width: 24px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #c2a05b;
        }
        .wcr-contact-band ul.wcr-cb-icons li a {
          color: #ffffff;
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .wcr-contact-band ul.wcr-cb-icons li a:hover {
          color: #c2a05b;
          text-decoration: underline;
        }
        .wcr-contact-band .wcr-cb-field {
          position: relative;
          margin-bottom: 18px;
        }
        .wcr-contact-band .wcr-cb-field.error::after {
          display: none !important;
          content: none !important;
        }
        .wcr-contact-band .wcr-cb-label {
          display: block;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: 0.92rem;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #c2a05b;
          margin-bottom: 2px;
        }
        .wcr-contact-band .wcr-cb-input,
        .wcr-contact-band .wcr-cb-select {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 2px solid #ffffff;
          border-radius: 0;
          padding: 12px 0 12px;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: 1.12rem;
          letter-spacing: 0.7px;
          color: #ffffff;
          outline: none;
          transition: border-color 0.25s ease;
          color-scheme: dark;
        }
        .wcr-contact-band .wcr-cb-input:focus,
        .wcr-contact-band .wcr-cb-select:focus {
          border-bottom-color: #c2a05b;
        }
        .wcr-contact-band .wcr-cb-input::placeholder {
          color: rgba(194, 160, 91, 0.85);
          text-transform: uppercase;
        }
        .wcr-contact-band .wcr-cb-select {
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
        .wcr-contact-band .wcr-cb-select option,
        .wcr-contact-band .wcr-cb-select optgroup {
          background-color: #152a16;
          color: #ffffff;
        }
        .wcr-contact-band .wcr-cb-error {
          display: block;
          color: #f3c68c;
          font-family: 'DINRegular', sans-serif;
          font-size: 0.82rem;
          margin-top: 6px;
        }
        .wcr-contact-band .wcr-cb-consent {
          border: none;
          margin: 14px 0 0;
          padding: 0;
          display: flex;
          flex-direction: column;
        }
        .wcr-contact-band .wcr-cb-consent label {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          color: #c2a05b;
          font-family: 'DINLight', sans-serif;
          font-size: 0.92rem;
          padding: 10px 0;
        }
        .wcr-contact-band .wcr-cb-consent input[type='checkbox'] {
          width: 18px;
          height: 18px;
          accent-color: #c2a05b;
          cursor: pointer;
          flex-shrink: 0;
        }
        .wcr-contact-band .wcr-cb-actions {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 16px;
          padding-top: 22px;
          flex-wrap: wrap;
        }
        .wcr-contact-band .wcr-cb-submit {
          color: #ffffff !important;
          background: transparent;
          border: 2px solid #c2a05b;
          padding: 18px 28px 16px;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.1rem;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
        }
        .wcr-contact-band .wcr-cb-success {
          margin-top: 24px;
          padding: 18px 20px;
          border: 1px solid #c2a05b;
          background-color: rgba(12, 33, 13, 0.72);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .wcr-contact-band .wcr-cb-success-head {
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
          .wcr-contact-band .wcr-cb-container {
            grid-template-columns: 1fr;
            gap: 48px;
            padding: 0 22px;
          }
          .wcr-contact-band .wcr-cb-actions {
            justify-content: flex-start;
          }
        }
      `}),r.jsxs("div",{className:"wcr-cb-container",children:[r.jsxs("div",{className:"contact-info wcr-cb-info",children:[r.jsx("h2",{children:"CONTACT US"}),r.jsx("p",{className:"wcr-cb-intro",children:"Reserve a chauffeur-driven luxury flagship or heritage vintage classic for your baraat, reception, or pre-wedding shoot across Ranchi and Jharkhand. Peak lagan dates fill early."}),r.jsxs("div",{className:"contact",children:[r.jsx("h4",{children:"WEDDING CAR RENTAL RANCHI"}),r.jsxs("ul",{className:"icons wcr-cb-icons",children:[r.jsxs("li",{className:"address",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Xu,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{className:"phone",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(So,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"tel:+919835000000",children:"+91 98350 00000"})]}),r.jsxs("li",{className:"email",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Ao,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(mp,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:kt.title})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Fx,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:"Service: Ranchi & All Jharkhand"})]})]})]})]}),r.jsxs("div",{className:"form-wrapper",children:[r.jsx("h2",{style:{marginBottom:"22px"},children:"CHECK AVAILABILITY"}),r.jsxs("form",{onSubmit:_,noValidate:!0,children:[r.jsxs("div",{className:`field wcr-cb-field${k.weddingDate?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-date",className:"wcr-cb-label",children:"Wedding Date"}),r.jsx("input",{id:"wcr-inquiry-date",type:"date",className:"wcr-cb-input",min:d,value:u,onChange:L=>{h(L.target.value),k.weddingDate&&B(G=>({...G,weddingDate:""}))},"aria-invalid":!!k.weddingDate,required:!0}),k.weddingDate&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.weddingDate})]}),r.jsxs("div",{className:`field wcr-cb-field${k.pickupArea?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-venue",className:"wcr-cb-label",children:"Pickup Area / Venue"}),r.jsx("input",{id:"wcr-inquiry-venue",type:"text",list:"wcr-ranchi-venues",className:"wcr-cb-input",placeholder:"e.g. Radisson Blu, Chanakya BNR, Kanke Road",value:m,onChange:L=>{y(L.target.value),k.pickupArea&&B(G=>({...G,pickupArea:""}))},"aria-invalid":!!k.pickupArea,required:!0}),r.jsx("datalist",{id:"wcr-ranchi-venues",children:E1.map(L=>r.jsx("option",{value:L},L))}),k.pickupArea&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.pickupArea})]}),r.jsxs("div",{className:"field wcr-cb-field",children:[r.jsx("label",{htmlFor:"wcr-inquiry-car",className:"wcr-cb-label",children:"Selected Car"}),r.jsxs("select",{id:"wcr-inquiry-car",className:"wcr-cb-select",value:x,onChange:L=>R(L.target.value),children:[r.jsx("optgroup",{label:"Royal Luxury Fleet",children:bp.map(L=>r.jsxs("option",{value:L.name,children:[L.name," — ",L.rate]},L.slug))}),r.jsx("optgroup",{label:"Heritage Vintage Fleet",children:xp.map(L=>r.jsxs("option",{value:L.name,children:[L.name," — ",L.rate]},L.slug))})]})]}),r.jsxs("div",{className:`field wcr-cb-field${k.phone?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-phone",className:"wcr-cb-label",children:"Phone / WhatsApp Number"}),r.jsx("input",{id:"wcr-inquiry-phone",type:"tel",className:"wcr-cb-input",placeholder:"+91 98350 XXXXX",value:D,onChange:L=>{E(L.target.value),k.phone&&B(G=>({...G,phone:""}))},"aria-invalid":!!k.phone,required:!0}),k.phone&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.phone})]}),r.jsxs("fieldset",{name:"interestgroup_field",className:"wcr-cb-consent",children:[r.jsxs("label",{htmlFor:"wcr-inquiry-consent",children:[r.jsx("input",{id:"wcr-inquiry-consent",type:"checkbox",checked:g,onChange:L=>{N(L.target.checked),k.consent&&B(G=>({...G,consent:""}))}}),r.jsx("span",{children:"Yes, please contact me regarding availability."})]}),k.consent&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.consent})]}),r.jsx("div",{className:"submit wcr-cb-actions",children:r.jsx("button",{type:"submit",className:"button stroke gold wcr-cb-submit",children:"CHECK AVAILABILITY"})})]}),U&&r.jsxs("div",{className:"wcr-cb-success",role:"status","aria-live":"polite",children:[r.jsxs("div",{className:"wcr-cb-success-head",children:[r.jsx(zx,{size:20}),r.jsx("span",{children:"Availability Request Ready"})]}),r.jsxs("p",{style:{margin:0,fontSize:"0.92rem",color:"rgba(255,255,255,0.9)"},children:[x," for ",r.jsx("strong",{children:u})," at"," ",r.jsx("strong",{children:m.trim()}),". Tap below to send directly to our Ranchi WhatsApp concierge for instant confirmation."]}),r.jsx("div",{children:r.jsx("a",{href:U,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"SEND ON WHATSAPP"})})]})]})]})]})},T1="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",A1="/weddingrental/logo/wcr-ranchi-heritage-atelier-mark-burgundy.svg",z1=[{label:"PRIVACY POLICY",to:"/legal/privacy"},{label:"CONSENT",to:"/legal/consent"},{label:"FAQ",to:"/faq"},{label:"HERITAGE",to:"/about"},{label:"TERMS & POLICIES",to:"/legal/terms"},{label:"SITEMAP",to:"/legal/sitemap"}],D1=["UPI","BANK TRANSFER","CASH","VISA / MASTERCARD"],la=()=>{const o=Ln("Royal Wedding Fleet");return r.jsxs("footer",{className:"wcr-footer",style:{backgroundColor:"#152a16",position:"relative",overflow:"hidden",color:"#ffffff"},children:[r.jsx("style",{children:`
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
        .wcr-footer .wcr-ft-logo img {
          height: 82px;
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
        .wcr-footer .wcr-ft-bottom {
          position: relative;
          max-width: 1240px;
          margin: 0 auto;
          padding: 58px 32px 72px;
          display: flex;
          flex-flow: row nowrap;
          gap: 32px;
          z-index: 2;
        }
        .wcr-footer .wcr-ft-bottom::before {
          display: none !important;
          content: none !important;
        }
        .wcr-footer .wcr-ft-divider {
          height: 2px;
          width: calc(100% - 30px);
          margin: 0 15px;
          background-color: #c2a05b;
        }
        .wcr-footer .wcr-ft-bottom h4 {
          color: #c2a05b;
          font-family: 'DINCondensed', 'DINBoldCondensed', sans-serif;
          font-size: 1.45rem;
          line-height: 1;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          margin: 0 0 24px;
        }
        .wcr-footer .wcr-ft-left {
          width: 50%;
          padding-left: 8%;
          padding-right: 6%;
        }
        .wcr-footer .wcr-ft-socials {
          list-style: none;
          margin: 0 0 26px;
          padding: 0;
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .wcr-footer .wcr-ft-socials a {
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .wcr-footer .wcr-ft-socials a:hover {
          color: #c2a05b;
          transform: translateY(-2px);
        }
        .wcr-footer .wcr-ft-right {
          width: 50%;
          padding-left: 24px;
        }
        .wcr-footer .wcr-ft-hours p {
          margin: 0 0 8px;
          color: rgba(255, 255, 255, 0.9);
          font-family: 'DINLight', sans-serif;
          font-size: 0.95rem;
          line-height: 1.6;
        }
        .wcr-footer .wcr-ft-hours strong {
          color: #c2a05b;
          font-family: 'DINMediumCondensed', sans-serif;
          font-weight: 500;
          letter-spacing: 0.7px;
          text-transform: uppercase;
        }
        .wcr-footer .wcr-ft-watermark {
          position: absolute;
          right: -6%;
          bottom: -24%;
          width: min(460px, 56vw);
          height: auto;
          pointer-events: none;
          user-select: none;
          z-index: 1;
          opacity: 0.42;
          filter: brightness(0);
        }
        .wcr-footer .wcr-ft-copyright {
          position: relative;
          z-index: 2;
          border-top: 1px solid rgba(194, 160, 91, 0.22);
          padding: 18px 24px 26px;
          text-align: center;
          color: rgba(255, 255, 255, 0.62);
          font-family: 'DINLight', sans-serif;
          font-size: 0.82rem;
          letter-spacing: 0.6px;
        }
        @media only screen and (max-width: 767px) {
          .wcr-footer .wcr-ft-nav ul {
            gap: 10px 20px;
            font-size: 1.05rem;
          }
          .wcr-footer .wcr-ft-bottom {
            flex-direction: column;
            padding: 48px 20px 64px;
            gap: 42px;
            text-align: center;
          }
          .wcr-footer .wcr-ft-left {
            width: 100%;
            padding: 0;
            order: 2;
          }
          .wcr-footer .wcr-ft-socials {
            justify-content: center;
          }
          .wcr-footer .wcr-ft-right {
            width: 100%;
            padding: 0;
            order: 1;
          }
          .wcr-footer .wcr-ft-watermark {
            width: 280px;
            right: -60px;
            bottom: -40px;
          }
        }
      `}),r.jsxs("div",{className:"top wcr-ft-top",children:[r.jsx("div",{className:"logo-wrapper wcr-ft-logo",children:r.jsx(ae,{to:"/","aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:T1,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("nav",{className:"wcr-ft-nav","aria-label":"Footer navigation",children:r.jsx("ul",{children:z1.map(c=>r.jsx("li",{children:r.jsx(ae,{to:c.to,children:c.label})},c.to))})}),r.jsx("div",{className:"wcr-ft-payments","aria-label":"Accepted payment methods",children:D1.map(c=>r.jsx("span",{className:"wcr-ft-payment-badge",children:c},c))})]}),r.jsx("div",{className:"wcr-ft-divider","aria-hidden":"true"}),r.jsxs("div",{className:"bottom wcr-ft-bottom",children:[r.jsxs("div",{className:"left wcr-ft-left",children:[r.jsx("h4",{children:"STAY UPDATED"}),r.jsxs("ul",{className:"icons wcr-ft-socials",children:[r.jsx("li",{children:r.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:r.jsx(Yx,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://facebook.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",children:r.jsx(_x,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://youtube.com",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:r.jsx(g1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer","aria-label":"WhatsApp Concierge",children:r.jsx(zo,{size:22,strokeWidth:1.7})})})]}),r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"WHATSAPP CONCIERGE"})]}),r.jsxs("div",{className:"right wcr-ft-right wcr-ft-hours",children:[r.jsx("h4",{children:"OPENING HOURS"}),r.jsxs("p",{children:[r.jsx("strong",{children:"Mon – Sun:"})," 08.00 – 21.00"]}),r.jsxs("p",{children:[r.jsx("strong",{children:"Peak Lagan Season:"})," 24/7 Dispatch"]}),r.jsx("p",{style:{marginTop:"10px",opacity:.85},children:"Advance showroom viewings at Kanke Road, Ranchi by appointment."}),r.jsx("div",{className:"links",style:{marginTop:"20px"},children:r.jsx(ae,{to:"/legal/hours",style:{color:"#c2a05b",fontFamily:"'DINCondensed', sans-serif",fontSize:"1.05rem",letterSpacing:"1px",textTransform:"uppercase",textDecoration:"none",borderBottom:"1px solid rgba(194,160,91,0.55)",paddingBottom:"2px"},children:"View Dispatch & Showroom Hours"})})]})]}),r.jsx("div",{className:"wcr-ft-watermark-wrap","aria-hidden":"true",style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:1},children:r.jsx("img",{src:A1,alt:"",className:"wcr-ft-watermark"})}),r.jsxs("div",{className:"wcr-ft-copyright",children:["© ",new Date().getFullYear()," Wedding Car Rental Ranchi · Operating in Ranchi Since 2002"]})]})},Hi=[{src:"/weddingrental/showcase/rolls-royce-ghost.jpg",title:"Rolls-Royce Ghost",subtitle:"Sovereign Flagship · Chauffeur-Driven in Ranchi",slug:"rolls-royce-ghost"},{src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",title:"Mercedes-Maybach S680",subtitle:"First-Class Bridal Lounge · Morabadi & Capitol Hill",slug:"mercedes-maybach-s680"},{src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",title:"1923 Rolls-Royce Silver Ghost",subtitle:"Centenary Open-Canopy Baraat Heritage",slug:"rolls-royce-silver-ghost"},{src:"/weddingrental/showcase/bentley-flying-spur.jpg",title:"Bentley Flying Spur",subtitle:"British Grand Tourer · Kanke Road & Chanakya BNR",slug:"bentley-flying-spur"}];function qg(o){return o>=1200?4:o>=768?2:1}function O1(){const[o,c]=v.useState(!1);return v.useEffect(()=>{var h;if(typeof window>"u"||!window.matchMedia)return;const d=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>c(d.matches);return u(),(h=d.addEventListener)==null||h.call(d,"change",u),()=>{var m;return(m=d.removeEventListener)==null?void 0:m.call(d,"change",u)}},[]),o}const M1=()=>{const o=O1(),[c,d]=v.useState(0),[u,h]=v.useState(!0),m=v.useRef(null),y=v.useRef(null);v.useEffect(()=>{if(o)return;const K=window.setInterval(()=>{d(J=>(J+1)%Hi.length)},6e3);return()=>window.clearInterval(K)},[o]),v.useEffect(()=>{const K=()=>{var Ye;const J=((Ye=m.current)==null?void 0:Ye.offsetHeight)??window.innerHeight;h(window.scrollY<J*.55)};return K(),window.addEventListener("scroll",K,{passive:!0}),()=>window.removeEventListener("scroll",K)},[]);const x=()=>{var K;(K=y.current)==null||K.scrollIntoView({behavior:o?"auto":"smooth",block:"start"})},R=v.useRef(null),D=K=>{const J=R.current;if(!J)return;const Ye=Math.max(240,J.clientWidth*.6);J.scrollBy({left:K*Ye,behavior:o?"auto":"smooth"})},[E,g]=v.useState(!1),[N,k]=v.useState(!1),[B,U]=v.useState(0),[H,I]=v.useState(0),_=v.useMemo(()=>Lg.length>0?Lg:Hi.map(K=>({src:K.src,title:K.title,subtitle:K.subtitle})),[]),L=v.useCallback(()=>{g(!1),k(!1),I(0)},[]),G=v.useCallback(K=>{U(J=>(J+K+_.length)%_.length),I(0)},[_.length]);v.useEffect(()=>{if(!E||N||o)return;const K=5e3,J=50,Ye=window.setInterval(()=>{I(Ue=>{const V=Ue+J/K*100;return V>=100?(U(le=>(le+1)%_.length),0):V})},J);return()=>window.clearInterval(Ye)},[E,N,o,_.length]),v.useEffect(()=>{if(!E)return;const K=J=>{J.key==="Escape"&&L(),J.key==="ArrowRight"&&G(1),J.key==="ArrowLeft"&&G(-1)};return window.addEventListener("keydown",K),()=>window.removeEventListener("keydown",K)},[E,L,G]);const[ce,Y]=v.useState(()=>typeof window>"u"?4:qg(window.innerWidth)),[X,te]=v.useState(0);v.useEffect(()=>{const K=()=>{const J=qg(window.innerWidth);Y(J)};return window.addEventListener("resize",K,{passive:!0}),()=>window.removeEventListener("resize",K)},[]);const ie=v.useMemo(()=>{const K=[];for(let J=0;J<st.length;J+=ce)K.push(st.slice(J,J+ce));return K},[ce]);v.useEffect(()=>{te(K=>Math.min(K,Math.max(0,ie.length-1)))},[ie.length]);const Re=Hi[c],Me=_[B];return r.jsxs("main",{className:"mg-home-page",children:[r.jsx("style",{children:`
        .mg-home-page {
          width: 100%;
          overflow-x: clip;
          background: #ebe7de;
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
            height: 75vh !important;
            min-height: 480px;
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
            rgba(21, 42, 22, 0.72) 0%,
            rgba(21, 42, 22, 0.28) 32%,
            rgba(21, 42, 22, 0.22) 62%,
            rgba(21, 42, 22, 0.78) 100%
          );
        }
        .mg-home-hero-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 56px;
          z-index: 4;
        }
        .mg-home-hero-caption-inner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          padding-right: 110px;
        }
        .mg-home-hero-cta {
          display: flex;
          gap: 12px;
          flex-shrink: 0;
        }
        @media only screen and (max-width: 767px) {
          .mg-home-hero-cta {
            display: none;
          }
        }
        @media only screen and (max-width: 1024px) {
          .mg-home-hero-caption-inner {
            padding-right: 0;
          }
        }
        .mg-home-hero-eyebrow {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 8px;
        }
        .mg-home-hero-title {
          font-family: DINCondensed, sans-serif;
          font-size: clamp(2.1rem, 4.4vw, 3.6rem);
          line-height: 0.95em;
          letter-spacing: 0.18rem;
          text-transform: uppercase;
          color: #ffffff;
          margin: 0 0 8px;
        }
        .mg-home-hero-sub {
          font-family: DINLight, sans-serif;
          font-size: 0.98rem;
          letter-spacing: 0.04em;
          color: rgba(255, 255, 255, 0.88);
          margin: 0;
        }
        .mg-home-hero-dots {
          display: flex;
          gap: 10px;
          margin-top: 18px;
          pointer-events: auto;
        }
        .mg-home-hero-dot {
          width: 28px;
          height: 3px;
          padding: 0;
          border: none;
          background: rgba(255, 255, 255, 0.35);
          cursor: pointer;
          transition: background 0.3s ease, width 0.3s ease;
        }
        .mg-home-hero-dot.is-active {
          width: 44px;
          background: #c2a05b;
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

        /* Marque Carousel */
        .mg-home-marques {
          background: #ebe7de;
          color: #133922;
          padding: 58px 0 42px;
        }
        .mg-home-marque-bar {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .mg-home-marque-track {
          display: flex;
          flex-flow: row nowrap;
          gap: 18px;
          overflow-x: auto;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
          flex: 1;
          padding: 4px 2px;
        }
        .mg-home-marque-track::-webkit-scrollbar {
          display: none;
        }
        .mg-home-partner-tile {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          height: 115px;
          padding: 18px 20px 24px;
          text-decoration: none !important;
          color: #133922;
          text-align: center;
        }
        .mg-home-partner-tile::after {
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
        .mg-home-partner-tile:hover::after {
          background: #c2a05b;
        }
        .mg-home-partner-tile .mg-partner-content {
          transition: transform 0.3s ease;
        }
        .mg-home-partner-tile:hover .mg-partner-content {
          transform: scale(1.08);
        }
        .mg-home-marque-track .mg-home-partner-tile {
          flex: 0 0 185px;
        }
        .mg-home-round-btn {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border-radius: 50%;
          border: 2px solid #c2a05b;
          background: transparent;
          color: #c2a05b;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease, opacity 0.25s ease, transform 0.25s ease;
        }
        .mg-home-round-btn:hover:not(:disabled) {
          background: #c2a05b;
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
          .mg-home-marque-track .mg-home-partner-tile {
            flex: 0 0 156px;
          }
          .mg-home-marque-arrow {
            display: none;
          }
        }

        /* Featured Cars Carousel */
        .mg-home-carousel-viewport {
          overflow: hidden;
          width: 100%;
          padding: 22px 2px 14px;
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
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 24px;
        }
        @media only screen and (max-width: 767px) {
          .mg-home-featured-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .mg-home-featured-controls {
            align-self: flex-end;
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
        .mg-home-split-copy {
          flex: 1;
          padding: 12px 16px;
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
          .mg-home-split-copy {
            padding: 0;
          }
        }

        /* Venues & Partners Grid */
        .mg-home-venues-grid {
          margin-top: 52px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 28px 20px;
        }
        @media only screen and (max-width: 1024px) {
          .mg-home-venues-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media only screen and (max-width: 767px) {
          .mg-home-venues-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px 12px;
          }
          .mg-home-partner-tile::after {
            width: 84px;
            left: calc(50% - 42px);
          }
        }
      `}),r.jsxs("section",{ref:m,className:"hero mg-home-hero","aria-label":"Flagship wedding fleet showcase",children:[Hi.map((K,J)=>r.jsx("div",{className:`mg-home-hero-slide${J===c?" is-active":""}`,"aria-hidden":J!==c,children:r.jsx("img",{src:K.src,alt:`${K.title} — ${K.subtitle}`,className:J===c&&!o?"animate-kb":"",loading:J===0?"eager":"lazy"})},K.slug)),r.jsx("div",{className:"mg-home-hero-overlay"}),r.jsx("div",{className:"mg-home-hero-caption",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-hero-caption-inner",children:[r.jsxs("div",{children:[r.jsxs("p",{className:"mg-home-hero-eyebrow",children:[kt.title," · Chauffeur-Driven"]}),r.jsx("h1",{className:"mg-home-hero-title",children:Re.title}),r.jsx("p",{className:"mg-home-hero-sub",children:Re.subtitle}),r.jsx("div",{className:"mg-home-hero-dots",role:"tablist","aria-label":"Hero showcase slides",children:Hi.map((K,J)=>r.jsx("button",{type:"button",role:"tab","aria-selected":J===c,"aria-label":`Show ${K.title}`,className:`mg-home-hero-dot${J===c?" is-active":""}`,onClick:()=>d(J)},K.slug))})]}),r.jsx("div",{className:"mg-home-hero-cta",children:r.jsx(ae,{to:`/car/${Re.slug}`,className:"button stroke gold w200",style:{color:"#ffffff",borderColor:"#c2a05b"},children:"VIEW VEHICLE"})})]})})}),r.jsxs("button",{id:"scroll-indicator",type:"button",onClick:x,"aria-label":"Scroll to fleet marques",className:`mg-home-scroll-btn${u?"":" is-hidden"}`,children:[r.jsx("span",{children:"SCROLL"}),r.jsx("div",{className:"indicator-wrapper","aria-hidden":"true",children:r.jsx("div",{className:"indicator"})})]})]}),r.jsx("section",{id:"marque-strip",ref:y,className:"partner-grid beige mg-home-marques","aria-label":"Fleet marques",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-marque-bar",children:[r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow",onClick:()=>D(-1),"aria-label":"Scroll marques left",children:r.jsx(Su,{size:20})}),r.jsx("div",{ref:R,className:"mg-home-marque-track",children:C1.map(K=>r.jsx(ae,{to:`/fleet?brand=${encodeURIComponent(K.brandFilter)}`,className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.35rem",letterSpacing:"0.1em",lineHeight:"1.05em",textTransform:"uppercase",color:"#133922"},children:K.name}),r.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.78rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.72)"},children:K.subtitle})]})},K.name))}),r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow",onClick:()=>D(1),"aria-label":"Scroll marques right",children:r.jsx(Bi,{size:20})})]})})}),r.jsx("section",{className:"one-column beige",style:{background:"#ebe7de",paddingTop:"72px",paddingBottom:"26px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"heading",style:{textAlign:"center"},children:r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:0},children:"WATCH THE STORY OF OUR ROYAL FLEET:"})})})}),r.jsx("section",{className:"video-inline bg-sand",style:{background:"#ebe7de",padding:"24px 0 80px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"video mg-home-reel-frame",children:E?r.jsxs("div",{style:{position:"absolute",inset:0,background:"#152a16"},children:[_.map((K,J)=>r.jsx("img",{src:K.src,alt:K.title,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:J===B?1:0,transition:"opacity 0.7s ease",transform:J===B&&!N&&!o?"scale(1.04)":"scale(1)"}},`${K.src}-${J}`)),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.55) 0%, rgba(21,42,22,0.12) 45%, rgba(21,42,22,0.82) 100%)",pointerEvents:"none"}}),r.jsxs("div",{style:{position:"absolute",top:"20px",left:"24px",right:"24px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:4},children:[r.jsxs("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.2em",color:"#c2a05b",textTransform:"uppercase"},children:["FRAME ",String(B+1).padStart(2,"0")," /"," ",String(_.length).padStart(2,"0")]}),r.jsx("button",{type:"button",onClick:L,"aria-label":"Close showcase reel",style:{width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(194,160,91,0.75)",background:"rgba(21,42,22,0.75)",color:"#ffffff",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:r.jsx(va,{size:20})})]}),r.jsxs("div",{style:{position:"absolute",left:"24px",right:"24px",bottom:"22px",zIndex:4},children:[r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:"16px",marginBottom:"14px"},children:[r.jsxs("div",{children:[r.jsx("h3",{style:{fontFamily:"DINCondensed, sans-serif",color:"#ffffff",letterSpacing:"0.18rem",textTransform:"uppercase",margin:"0 0 6px",fontSize:"clamp(1.5rem, 3vw, 2.3rem)"},children:Me.title}),r.jsx("p",{style:{fontFamily:"DINLight, sans-serif",color:"rgba(255,255,255,0.88)",margin:0,fontSize:"0.95rem"},children:Me.subtitle})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>G(-1),"aria-label":"Previous reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)"},children:r.jsx(Su,{size:18})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>k(K=>!K),"aria-label":N?"Resume showcase reel":"Pause showcase reel",style:{color:"#152a16",background:"#c2a05b",borderColor:"#c2a05b"},children:N?r.jsx(_u,{size:18,fill:"#152a16"}):r.jsx(pp,{size:18})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>G(1),"aria-label":"Next reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)"},children:r.jsx(Bi,{size:18})})]})]}),r.jsx("div",{style:{display:"flex",gap:"6px"},children:_.map((K,J)=>r.jsx("button",{type:"button","aria-label":`Jump to frame ${J+1}: ${K.title}`,onClick:()=>{U(J),I(0)},style:{flex:1,height:"3px",border:"none",padding:0,background:"rgba(255,255,255,0.28)",cursor:"pointer",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,background:"#c2a05b",transformOrigin:"left",transform:J<B?"scaleX(1)":J===B?`scaleX(${Math.min(1,H/100)})`:"scaleX(0)",transition:J===B?"transform 0.05s linear":"none"}})},`prog-${K.title}-${J}`))})]})]}):r.jsxs("div",{className:"controls active",style:{position:"absolute",inset:0,display:"flex",justifyContent:"center",alignItems:"center"},children:[r.jsx("div",{className:"poster",style:{position:"absolute",inset:0,backgroundImage:"url(/weddingrental/showcase/rolls-royce-ghost.jpg)",backgroundPosition:"50%",backgroundRepeat:"no-repeat",backgroundSize:"cover"}}),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.18) 0%, rgba(21,42,22,0.48) 100%)"}}),r.jsx("button",{type:"button",className:"mg-home-reel-play",onClick:()=>{U(0),I(0),k(!1),g(!0)},"aria-label":"Play royal fleet showcase reel",children:r.jsx(_u,{size:34,fill:"#ffffff",stroke:"#ffffff",style:{marginLeft:"4px"}})}),r.jsxs("div",{style:{position:"absolute",bottom:"24px",left:"28px",right:"28px",display:"flex",justifyContent:"space-between",alignItems:"center",color:"#ffffff",zIndex:2},children:[r.jsx("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"#c2a05b"},children:kt.weddingsServed}),r.jsxs("span",{style:{fontFamily:"DINLight, sans-serif",fontSize:"0.88rem",letterSpacing:"0.08em",textTransform:"uppercase"},children:[_.length," Curated Frames · Click Play"]})]})]})})})}),r.jsx("section",{className:"featured-cars bg-sand",style:{background:"#ebe7de",paddingTop:"95px",paddingBottom:"105px"},"aria-label":"Featured wedding rental cars",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-home-featured-header",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:0},children:"FEATURED CARS FROM OUR WEDDING FLEET:"}),r.jsxs("div",{className:"controls mg-home-featured-controls",style:{display:"flex",gap:"10px",flexShrink:0},children:[r.jsx("button",{type:"button",className:"button--prev mg-home-round-btn",onClick:()=>te(K=>Math.max(0,K-1)),disabled:X===0,"aria-label":"Previous fleet vehicles",children:r.jsx(Su,{size:20})}),r.jsx("button",{type:"button",className:"button--next mg-home-round-btn",onClick:()=>te(K=>Math.min(ie.length-1,K+1)),disabled:X>=ie.length-1,"aria-label":"Next fleet vehicles",children:r.jsx(Bi,{size:20})})]})]}),r.jsx("div",{className:"mg-home-carousel-viewport",children:r.jsx("div",{className:"mg-home-carousel-track",style:{transform:`translateX(-${X*100}%)`},children:ie.map((K,J)=>r.jsx("div",{className:"mg-home-carousel-page",children:K.map(Ye=>r.jsx(Sp,{car:Ye},Ye.slug))},`page-${J}`))})}),ie.length>1&&r.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"8px",margin:"12px 0 36px"},children:ie.map((K,J)=>r.jsx("button",{type:"button","aria-label":`Show fleet page ${J+1}`,onClick:()=>te(J),style:{width:J===X?"36px":"16px",height:"3px",border:"none",padding:0,cursor:"pointer",background:J===X?"#c2a05b":"rgba(19,57,34,0.28)",transition:"width 0.3s ease, background 0.3s ease"}},`car-dot-${J}`))}),r.jsx("div",{style:{textAlign:"center",marginTop:"12px"},children:r.jsx(ae,{to:"/fleet",className:"button stroke gold w250",children:"VIEW ALL RENTAL CARS"})})]})}),r.jsx("section",{className:"one-column-image bg-sand",style:{background:"#ebe7de",padding:"40px 0 70px"},children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"wrapper column-right mg-home-split-row",children:[r.jsx("div",{className:"image-wrapper mg-home-split-media",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",alt:"Mercedes-Maybach S680 bridal convoy and floral styling in Ranchi",loading:"lazy"})})}),r.jsxs("div",{className:"column mg-home-split-copy",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px"},children:"CONVOY & DECOR"}),r.jsx("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px"},children:"Orchestrate an unmistakable baraat procession with coordinated multi-car escort convoys—pairing your flagship Rolls-Royce, Maybach, or Bentley with 3–4 matching Fortuner, Innova Hycross, or Mercedes family vehicles timed under one route lead."}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px"},children:["Every booking includes paint-safe fresh floral & silk ribbon styling—strictly zero harsh tape or glue—backed by our"," ",r.jsxs("strong",{style:{fontFamily:"DINBoldCondensed, sans-serif",letterSpacing:"0.5px"},children:[kn.arrivalWindow," early arrival"]})," ","and peak-season standby backup vehicle policy."]}),r.jsx(ae,{to:"/convoy",className:"button stroke gold w200",children:"READ MORE"})]})]}),r.jsxs("div",{className:"wrapper column-left mg-home-split-row reverse",children:[r.jsxs("div",{className:"column mg-home-split-copy",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px"},children:"BARAAT & EVENTS"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px"},children:["From royal open-canopy baraats and serene vidaais to sangeet nights and pre-wedding photoshoots, our chauffeur-driven fleet anchors celebrations across"," ",kt.venues.join(", "),"—with white-glove venue coordination at every porte-cochère."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px"},children:["Celebrating beyond the capital? We dispatch outstation wedding fleets across Jharkhand—including ",On.outstation.join(", "),"—with flatbed staging for heritage vintage classics and transparent highway quotes."]}),r.jsx(ae,{to:"/events",className:"button stroke gold w200",children:"SEE PACKAGES"})]}),r.jsx("div",{className:"image-wrapper mg-home-split-media",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",alt:"1923 Rolls-Royce Silver Ghost vintage baraat procession in Ranchi",loading:"lazy"})})})]})]})}),r.jsx("section",{className:"partner-grid beige",style:{background:"#ebe7de",padding:"85px 0 95px"},"aria-label":"Ranchi venues and service partners",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading",style:{textAlign:"center"},children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"18px"},children:"MEET OUR RANCHI VENUES & PARTNERS"}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.15rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"#c2a05b",margin:"0 auto"},children:"OPERATING IN RANCHI SINCE 2002 · CHAUFFEUR, DECOR, CONVOY & HOSPITALITY"})]}),r.jsx("div",{className:"grid mg-home-venues-grid",children:wp.map(K=>r.jsx(ae,{to:"/venues",className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.22rem",letterSpacing:"0.08em",lineHeight:"1.1em",textTransform:"uppercase",color:"#133922"},children:K.name}),r.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.8rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.72)"},children:K.category})]})},K.slug))}),r.jsx("div",{style:{textAlign:"center",marginTop:"52px"},children:r.jsx(ae,{to:"/venues",className:"button stroke gold w250",children:"EXPLORE ALL PARTNERS"})})]})}),r.jsx(aa,{id:"contact"}),r.jsx(la,{})]})},Np=["Rolls-Royce","Mercedes-Maybach","Bentley","Range Rover","BMW","Audi","Cadillac","Ford","Chevrolet","Volkswagen"];function Gg(o){const c=o.toLowerCase(),d=Np.find(h=>c.includes(h.toLowerCase()));return d||o.replace(/^\d{4}\s+/,"").trim().split(" ")[0]||"Heritage"}const k1=(o,c)=>o==="luxury"||o==="vintage"||o==="all"?o:c,Ig=({initialCategory:o="all"})=>{const[c,d]=ix(),[u,h]=v.useState(()=>c.get("q")??""),[m,y]=v.useState(()=>k1(c.get("collection"),o)),[x,R]=v.useState(()=>c.get("brand")??"all"),[D,E]=v.useState("featured");v.useEffect(()=>{const Y=c.get("collection");y(Y==="luxury"||Y==="vintage"||Y==="all"?Y:o)},[o,c]),v.useEffect(()=>{const Y=c.get("brand");if(Y!==null){const te=Y.toLowerCase(),ie=Np.find(Re=>Re.toLowerCase()===te||Re.toLowerCase().includes(te));R(ie??Y)}else R("all");const X=c.get("q");X!==null&&h(X)},[c]);const g=v.useMemo(()=>{const Y=new Set;return st.forEach(X=>Y.add(Gg(X.name))),Array.from(Y).sort((X,te)=>X.localeCompare(te))},[]),N=Y=>{const X=new URLSearchParams(c);Y.q!==void 0&&(Y.q.trim()?X.set("q",Y.q.trim()):X.delete("q")),Y.brand!==void 0&&(Y.brand&&Y.brand!=="all"?X.set("brand",Y.brand):X.delete("brand")),Y.collection!==void 0&&(Y.collection!==o?X.set("collection",Y.collection):X.delete("collection")),d(X,{replace:!0})},k=v.useMemo(()=>{const Y=u.trim().toLowerCase(),te=[...st.filter(ie=>{if(m!=="all"&&ie.category!==m)return!1;if(x!=="all"){const Me=Gg(ie.name).toLowerCase(),K=x.toLowerCase();if(Me!==K&&!Me.includes(K))return!1}return Y?[ie.name,ie.category,ie.year,ie.chauffeurTier,ie.decorStyle,ie.locationHub,ie.coverage,ie.badgeAccent,ie.description,ie.plateCode,...ie.specs.map(Me=>`${Me.label} ${Me.value}`),...ie.highlights.flatMap(Me=>[Me.category,...Me.items])].join(" ").toLowerCase().includes(Y):!0})];return D==="rate-asc"?te.sort((ie,Re)=>ie.baseRateInr-Re.baseRateInr):D==="rate-desc"?te.sort((ie,Re)=>Re.baseRateInr-ie.baseRateInr):D==="year-desc"&&te.sort((ie,Re)=>Number(Re.year)-Number(ie.year)),te},[x,m,u,D]),B=v.useMemo(()=>k.filter(Y=>Y.category==="luxury"),[k]),U=v.useMemo(()=>k.filter(Y=>Y.category==="vintage"),[k]),H=u.trim().length>0||m!==o||x!=="all"||D!=="featured",I=m==="all"&&D==="featured"&&!u.trim()&&x==="all",_=()=>{h(""),y(o),R("all"),E("featured"),d({},{replace:!0})},L=o==="vintage"||m==="vintage"?"HERITAGE VINTAGE FLEET":m==="luxury"?"ROYAL LUXURY FLEET":"OUR WEDDING FLEET",G=o==="vintage"||m==="vintage"?"CENTENARY & CLASSIC COLLECTION · RANCHI":m==="luxury"?"MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI":"12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES",ce=Y=>r.jsx("div",{className:"fleet-cards-grid",children:Y.map(X=>r.jsx(Sp,{car:X},X.slug))});return r.jsxs("main",{className:"fleet-page",children:[r.jsx("style",{children:`
        .fleet-page {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 150px;
          min-height: 100vh;
          overflow-x: clip;
        }

        .fleet-inner {
          width: min(100% - 60px, 1340px);
          margin: 0 auto;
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
          color: #c2a05b;
          margin: 0 0 12px;
        }

        .fleet-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 5.3rem;
          line-height: 0.95em;
          letter-spacing: 0.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0;
        }

        .fleet-lead {
          max-width: 680px;
          margin: 20px auto 0;
          font-family: DINLight, sans-serif;
          font-size: 1rem;
          line-height: 1.65;
          color: #133922;
          opacity: 0.88;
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
          color: #c2a05b;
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
          color: #c2a05b;
          opacity: 1;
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
          color: #c2a05b;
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
          text-transform: uppercase;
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
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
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
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 12px;
          margin-bottom: 26px;
        }

        .fleet-group-head h2 {
          font-family: DINCondensed, sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.18rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0;
        }

        .fleet-group-count {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #c2a05b;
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
          margin: 0 0 12px;
          color: #133922;
        }

        .fleet-empty p {
          margin: 0 0 28px;
          font-family: DINLight, sans-serif;
          color: #133922;
        }

        .fleet-note-strip {
          margin: 20px 0 88px;
          padding: 28px 32px;
          background: #dad6cc;
          border-left: 4px solid #c2a05b;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .fleet-note-strip h3 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.5rem;
          margin: 0 0 6px;
          color: #133922;
          text-transform: uppercase;
        }

        .fleet-note-strip p {
          margin: 0;
          font-family: DINLight, sans-serif;
          font-size: 0.95rem;
          color: #133922;
          max-width: 720px;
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

        @media (max-width: 767px) {
          .fleet-page {
            padding-top: 120px;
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
            align-items: flex-start;
            gap: 4px;
          }

          .fleet-group-head h2 {
            font-size: 2rem;
          }
        }
      `}),r.jsxs("section",{className:"fleet-inner",children:[r.jsxs("header",{className:"fleet-header",children:[r.jsx("p",{className:"fleet-eyebrow",children:G}),r.jsx("h1",{children:L}),r.jsx("p",{className:"fleet-lead",children:"Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery."})]}),r.jsxs("div",{className:"search-filter-wrapper fleet-filter-bar",role:"search","aria-label":"Filter wedding fleet",children:[r.jsxs("div",{className:"search-wrapper fleet-search-box",children:[r.jsx("span",{className:"fleet-search-icon","aria-hidden":"true",children:r.jsx(No,{size:20,strokeWidth:2.2})}),r.jsx("input",{type:"text",className:"fleet-search-input",value:u,onChange:Y=>{h(Y.target.value),N({q:Y.target.value})},placeholder:"Search model, marque, or feature...","aria-label":"Search model, marque, or feature"}),u&&r.jsx("button",{type:"button",className:"fleet-clear-query",onClick:()=>{h(""),N({q:""})},"aria-label":"Clear search query",children:r.jsx(va,{size:18})})]}),r.jsxs("div",{className:"filter fleet-filters-group",children:[r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Collection"}),r.jsxs("select",{className:"fleet-select",value:m,onChange:Y=>{const X=Y.target.value;y(X),N({collection:X})},children:[r.jsx("option",{value:"all",children:"All"}),r.jsx("option",{value:"luxury",children:"Royal Luxury"}),r.jsx("option",{value:"vintage",children:"Heritage Vintage"})]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Brand"}),r.jsxs("select",{className:"fleet-select",value:x,onChange:Y=>{R(Y.target.value),N({brand:Y.target.value})},children:[r.jsx("option",{value:"all",children:"All Marques"}),g.map(Y=>r.jsx("option",{value:Y,children:Y},Y))]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Sort"}),r.jsxs("select",{className:"fleet-select",value:D,onChange:Y=>E(Y.target.value),children:[r.jsx("option",{value:"featured",children:"Featured"}),r.jsx("option",{value:"rate-asc",children:"Rate: Low to High"}),r.jsx("option",{value:"rate-desc",children:"Rate: High to Low"}),r.jsx("option",{value:"year-desc",children:"Year"})]})]}),r.jsxs("button",{type:"button",className:"filter-reset fleet-reset-btn",onClick:_,"aria-label":"Reset all filters",title:"Reset filters",children:[r.jsx(e1,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"Reset"})]})]})]}),r.jsxs("div",{className:"fleet-status-row",children:[r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx(s1,{size:16,color:"#c2a05b","aria-hidden":"true"}),r.jsxs("span",{children:["Showing ",k.length," of ",st.length," vehicles",x!=="all"?` · ${x}`:""]})]}),r.jsx("div",{className:"fleet-category-pills",role:"group","aria-label":"Quick collection switcher",children:[{id:"all",label:"All (12)"},{id:"luxury",label:"Royal Luxury (6)"},{id:"vintage",label:"Heritage Vintage (6)"}].map(Y=>r.jsx("button",{type:"button",className:`fleet-pill ${m===Y.id?"active":""}`,onClick:()=>{y(Y.id),N({collection:Y.id})},children:Y.label},Y.id))})]}),k.length===0?r.jsxs("div",{className:"fleet-empty",children:[r.jsx("h2",{children:"NO MATCHING VEHICLES"}),r.jsx("p",{children:"Try clearing your marque filter or searching for a broader feature like “V12”, “Patratu”, or “Open-top”."}),r.jsx("button",{type:"button",className:"button stroke gold w250",onClick:_,children:"RESET ALL FILTERS"})]}):I?r.jsxs(r.Fragment,{children:[B.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Royal Luxury Collection",children:[r.jsxs("div",{className:"fleet-group-head",children:[r.jsx("h2",{children:"ROYAL LUXURY COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[B.length," Flagships · 8 hrs / 80 km base"]})]}),ce(B)]}),U.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Heritage Vintage Collection",children:[r.jsxs("div",{className:"fleet-group-head",children:[r.jsx("h2",{children:"HERITAGE VINTAGE COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[U.length," Classics · 6 hrs local base"]})]}),ce(U)]})]}):r.jsxs("section",{className:"fleet-group-section","aria-label":"Filtered Fleet Results",children:[H&&r.jsxs("div",{className:"fleet-group-head",children:[r.jsx("h2",{children:x!=="all"?`${x.toUpperCase()} SELECTION`:m==="vintage"?"HERITAGE VINTAGE RESULTS":m==="luxury"?"ROYAL LUXURY RESULTS":"FILTERED RESULTS"}),r.jsxs("span",{className:"fleet-group-count",children:[k.length," Matched"]})]}),ce(k)]}),r.jsxs("div",{className:"fleet-note-strip",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Planning a Multi-Car Baraat Convoy?"}),r.jsx("p",{children:"Pair any flagship Rolls-Royce, Maybach, or Heritage Vintage car with coordinated Mercedes, BMW, Audi, or SUV family escort vehicles dressed in matching paint-safe florals."})]}),r.jsx(ae,{to:"/convoy",className:"button stroke gold w250",children:"VIEW CONVOY PACKAGES"})]})]}),r.jsx(aa,{id:"fleet-inquiry"}),r.jsx(la,{})]})},_1=({isOpen:o,onClose:c,carTitle:d,images:u,initialIndex:h=0})=>{const[m,y]=v.useState(h),[x,R]=v.useState(!0),[D,E]=v.useState(0),g=u.length>0?u:["/weddingrental/showcase/rolls-royce-ghost.jpg"];if(v.useEffect(()=>{o&&(y(h),E(0),R(!0))},[o,h]),v.useEffect(()=>{if(!o)return;const B=U=>{U.key==="Escape"?c():U.key==="ArrowRight"?(y(H=>(H+1)%g.length),E(0)):U.key==="ArrowLeft"?(y(H=>(H-1+g.length)%g.length),E(0)):U.key===" "&&(U.preventDefault(),R(H=>!H))};return window.addEventListener("keydown",B),()=>window.removeEventListener("keydown",B)},[o,c,g.length]),v.useEffect(()=>{if(!o||!x||g.length<=1)return;const B=50,H=B/3600*100,I=window.setInterval(()=>{E(_=>_+H>=100?(y(L=>(L+1)%g.length),0):_+H)},B);return()=>window.clearInterval(I)},[o,x,g.length]),!o)return null;const N=()=>{y(B=>(B-1+g.length)%g.length),E(0)},k=()=>{y(B=>(B+1)%g.length),E(0)};return r.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`${d} Gallery Reel`,style:{position:"fixed",inset:0,zIndex:5e3,backgroundColor:"rgba(34, 4, 11, 0.96)",backdropFilter:"blur(12px)",color:"var(--color-ivory)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"1.75em var(--gutter)"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Gallery Reel"}),r.jsx("h2",{className:"heading-xs",style:{marginTop:"0.2em",color:"var(--color-ivory)"},children:d})]}),r.jsxs("button",{type:"button",onClick:c,className:"hover-text eyebrow paragraph-xs","aria-label":"Close gallery reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-ivory)"},children:[r.jsx("span",{children:"CLOSE"}),r.jsx(va,{size:16,"aria-hidden":"true"})]})]}),r.jsxs("div",{style:{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",margin:"1.5em 0",overflow:"hidden",border:"0.5px solid var(--color-gold-dim)",backgroundColor:"var(--color-wine-deep)"},children:[r.jsx("img",{src:g[m],alt:`${d} editorial view ${m+1}`,style:{width:"100%",height:"100%",maxHeight:"68dvh",objectFit:"cover"}}),g.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",onClick:N,"aria-label":"Previous gallery frame",style:{position:"absolute",left:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(n1,{size:16})}),r.jsx("button",{type:"button",onClick:k,"aria-label":"Next gallery frame",style:{position:"absolute",right:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(r1,{size:16})})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25em",borderTop:"0.5px solid var(--color-gold-dim)",paddingTop:"1em"},children:[r.jsxs("button",{type:"button",onClick:()=>R(B=>!B),"aria-label":x?"Pause reel":"Play reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-gold)",minWidth:"5.5em"},children:[x?r.jsx(pp,{size:16}):r.jsx(_u,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:x?"PAUSE":"PLAY"})]}),r.jsx("div",{style:{flex:1,display:"flex",alignItems:"center",gap:"0.5em"},children:g.map((B,U)=>{const H=U===m,I=H?D:U<m?100:0;return r.jsx("button",{type:"button","aria-label":`Jump to frame ${U+1}`,onClick:()=>{y(U),E(0)},style:{flex:1,height:"4px",backgroundColor:"rgba(212, 175, 55, 0.22)",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,width:`${I}%`,backgroundColor:"var(--color-gold)",transition:H?"none":"width 0.25s ease"}})},`${B}-${U}`)})}),r.jsxs("span",{className:"paragraph-xs eyebrow",style:{color:"var(--color-ivory-muted)",fontVariantNumeric:"tabular-nums"},children:[String(m+1).padStart(2,"0")," / ",String(g.length).padStart(2,"0")]})]})]})},ju=[{id:"kanke-road",label:"Kanke Road",surcharge:0},{id:"morabadi",label:"Morabadi",surcharge:0},{id:"bariatu",label:"Bariatu",surcharge:0},{id:"ormanjhi",label:"Ormanjhi",surcharge:2500},{id:"patratu-valley",label:"Patratu Valley",surcharge:4500}],Cu=[{id:"baraat-4h",label:"Baraat Arrival · 4 Hrs",multiplier:.75},{id:"wedding-8h",label:"Full Wedding Day · 8 Hrs",multiplier:1},{id:"royal-24h",label:"Royal Weekend · 24 Hrs",multiplier:2.1}],Eu=[{id:"marigold-rose",label:"Fresh Marigold & Rose",cost:3500},{id:"white-orchid",label:"White Orchid Minimal",cost:5500},{id:"unadorned",label:"Unadorned (Factory Finish)",cost:0}],ya=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),H1=({isOpen:o,onClose:c,car:d})=>{const[u,h]=v.useState("2026-11-24"),[m,y]=v.useState("kanke-road"),[x,R]=v.useState("wedding-8h"),[D,E]=v.useState("marigold-rose"),[g,N]=v.useState(!1),k=v.useMemo(()=>ju.find(G=>G.id===m)??ju[0],[m]),B=v.useMemo(()=>Cu.find(G=>G.id===x)??Cu[1],[x]),U=v.useMemo(()=>Eu.find(G=>G.id===D)??Eu[0],[D]),H=v.useMemo(()=>{const G=Math.round(d.baseRateInr*B.multiplier),ce=G+k.surcharge+U.cost;return{packageRate:G,zoneSurcharge:k.surcharge,decorCost:U.cost,total:ce}},[d.baseRateInr,B.multiplier,k.surcharge,U.cost]);if(!o)return null;const I=["WEDDING CAR RENTAL RANCHI — RESERVATION BRIEF",`Vehicle: ${d.name} (${d.year}, ${d.category.toUpperCase()})`,`Chauffeur: ${d.chauffeur} · Dispatch Hub: ${d.hub}`,`Wedding Date: ${u||"TBD"}`,`Ranchi Venue Zone: ${k.label}`,`Service Package: ${B.label}`,`Floral Decor: ${U.label}`,"---",`Package Fare: ${ya(H.packageRate)}`,`Zone Dispatch: ${ya(H.zoneSurcharge)}`,`Floral Styling: ${ya(H.decorCost)}`,`Estimated Total: ${ya(H.total)}`].join(`
`),_=`mailto:bookings@weddingcarrentalranchi.in?subject=${encodeURIComponent(`Wedding Car Inquiry: ${d.name} (${u||"Date TBD"})`)}&body=${encodeURIComponent(I)}`,L=async()=>{try{await navigator.clipboard.writeText(I),N(!0),window.setTimeout(()=>N(!1),2e3)}catch{N(!1)}};return r.jsx("div",{role:"dialog","aria-modal":"true","aria-label":`Book ${d.name}`,style:{position:"fixed",inset:0,zIndex:5200,backgroundColor:"rgba(34, 4, 11, 0.88)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.25em",overflowY:"auto"},onClick:G=>{G.target===G.currentTarget&&c()},children:r.jsxs("div",{style:{width:"100%",maxWidth:"44em",backgroundColor:"var(--color-wine)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"2em",position:"relative",maxHeight:"92dvh",overflowY:"auto"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em",marginBottom:"1.5em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Ranchi Wedding Reservation & Instant Fare Estimator"}),r.jsx("h2",{className:"heading-s",style:{marginTop:"0.25em",color:"var(--color-ivory)"},children:d.name})]}),r.jsx("button",{type:"button",onClick:c,"aria-label":"Close booking estimator",style:{color:"var(--color-ivory-muted)",padding:"0.25em"},children:r.jsx(va,{size:20})})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(16em, 1fr))",gap:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Wedding Date"}),r.jsx("input",{type:"date",value:u,onChange:G=>h(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"}})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Ranchi Venue / Zone"}),r.jsx("select",{value:m,onChange:G=>y(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:ju.map(G=>r.jsxs("option",{value:G.id,children:[G.label," ",G.surcharge>0?`(+${ya(G.surcharge)})`:"(Included)"]},G.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Service Package"}),r.jsx("select",{value:x,onChange:G=>R(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Cu.map(G=>r.jsx("option",{value:G.id,children:G.label},G.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Floral Decor Styling"}),r.jsx("select",{value:D,onChange:G=>E(G.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Eu.map(G=>r.jsxs("option",{value:G.id,children:[G.label," ",G.cost>0?`(+${ya(G.cost)})`:""]},G.id))})]})]}),r.jsxs("div",{style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",padding:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsx("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:B.label}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:ya(H.packageRate)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Zone Dispatch (",k.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:ya(H.zoneSurcharge)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.75em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.75em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Floral Styling (",U.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:ya(H.decorCost)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Estimated Total (Chauffeur & Fuel Included)"}),r.jsx("span",{className:"heading-s","data-testid":"booking-total",style:{color:"var(--color-gold-light)",fontVariantNumeric:"tabular-nums"},children:ya(H.total)})]})]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"1em",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("button",{type:"button",onClick:L,style:{display:"inline-flex",alignItems:"center",gap:"0.5em",padding:"0.8em 1.25em",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",backgroundColor:"var(--color-wine-mid)"},children:[g?r.jsx(Ll,{size:16,color:"#D4AF37"}):r.jsx(Mx,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:g?"Copied Brief":"Copy Booking Brief"})]}),r.jsxs("a",{href:_,style:{display:"inline-flex",alignItems:"center",gap:"0.6em",padding:"0.85em 1.5em",backgroundColor:"var(--color-gold)",color:"var(--color-wine-deep)",fontWeight:600},children:[r.jsx(Ao,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:"Dispatch Booking Email"})]})]})]})})},Tu=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),B1=()=>{const{slug:o}=op(),c=v.useMemo(()=>(o?w1(o):void 0)??st[0],[o]),d=v.useMemo(()=>S1(c.slug),[c.slug]),[u,h]=v.useState(c.showcaseImg),[m,y]=v.useState(!1),[x,R]=v.useState(0),[D,E]=v.useState(!1);v.useEffect(()=>{h(c.showcaseImg),y(!1),R(0),E(!1),window.scrollTo(0,0)},[c.slug,c.showcaseImg]);const g=v.useMemo(()=>{const _=[],L=G=>{G&&!_.includes(G)&&_.push(G)};return L(c.showcaseImg),c.galleryImages.forEach(L),c.realEvents.forEach(G=>L(G.src)),_},[c.showcaseImg,c.galleryImages,c.realEvents]),N=_=>{if(!_){R(0),y(!0);return}const L=g.indexOf(_);R(L>=0?L:0),y(!0)},k=()=>{const _=document.getElementById("car-inquiry");_?_.scrollIntoView({behavior:"smooth",block:"start"}):E(!0)},B=c.packageBreakdown,U=Ln(c.name),H=c.category==="luxury"?"LUXURY":"VINTAGE",I=c.category==="luxury"?"/fleet?collection=luxury":"/vintage";return r.jsxs("main",{className:"car-detail-mg",children:[r.jsx("style",{children:`
        .car-detail-mg {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 140px;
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
          color: #c2a05b;
        }

        .detail-breadcrumb .current {
          color: #c2a05b;
        }

        .detail-header {
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 36px;
          margin-bottom: 42px;
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.9fr);
          gap: 36px;
          align-items: end;
        }

        .detail-badge {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.88rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #c2a05b;
          margin-bottom: 10px;
        }

        .detail-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 4.8rem;
          line-height: 0.95em;
          letter-spacing: 0.24rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0;
        }

        .detail-subtitle {
          margin: 14px 0 0;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
          opacity: 0.82;
        }

        .detail-meta-strip {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          text-align: right;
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
          color: #c2a05b;
          margin: 0 12px;
        }

        .detail-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 2.3rem;
          line-height: 1;
          letter-spacing: 0.04em;
          color: #c2a05b;
          text-transform: uppercase;
          margin: 0;
        }

        .detail-cta-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 6px;
        }

        .detail-btn-solid-gold {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 24px;
          border: 2px solid #c2a05b;
          background: #c2a05b;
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
          padding: 16px 22px;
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
        }

        .detail-section.grey {
          background-color: #dad6cc;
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
          margin: 0 0 12px;
        }

        .detail-section-sub {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 36px;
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
          color: #c2a05b;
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
          gap: 8px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          margin-bottom: 8px;
        }

        .package-cell-value {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.45rem;
          line-height: 1.15;
          color: #133922;
          margin: 0;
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
          margin: 6px 0 0;
        }

        .package-cell.full .package-cell-copy {
          color: rgba(255, 255, 255, 0.86);
        }

        .convoy-rate-line {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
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
        }

        .highlight-box h4 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 12px;
        }

        .highlight-box ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .highlight-box li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: DINRegular, sans-serif;
          font-size: 0.94rem;
          color: #133922;
        }

        .reviews-stack {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .review-card {
          background: #f2eee7;
          padding: 26px 28px;
          border-left: 3px solid #c2a05b;
          box-shadow: 0 10px 20px -12px rgba(0, 0, 0, 0.1);
        }

        .review-quote {
          font-family: DINLight, sans-serif;
          font-size: 1.04rem;
          line-height: 1.65;
          color: #133922;
          margin: 12px 0 14px;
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
          padding: 24px 28px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          border-left: 4px solid #c2a05b;
        }

        .trust-inline-banner strong {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.3rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #c2a05b;
          display: block;
          margin-bottom: 4px;
        }

        .trust-inline-banner span {
          font-family: DINLight, sans-serif;
          font-size: 0.94rem;
          color: rgba(255, 255, 255, 0.88);
        }

        .events-grid-mg {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .event-photo-tile {
          display: flex;
          flex-direction: column;
          text-align: left;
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
        }

        .event-venue {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 6px;
        }

        .event-title {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 0 8px;
        }

        .event-caption {
          font-family: DINLight, sans-serif;
          font-size: 0.92rem;
          line-height: 1.5;
          color: #133922;
          margin: 0;
        }

        .event-placeholder-tile {
          background: #f2eee7;
          border: 1.5px dashed #c2a05b;
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 290px;
        }

        .placeholder-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1.5px solid #c2a05b;
          color: #c2a05b;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .placeholder-tag {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          border-bottom: 1px solid #c2a05b;
          padding-bottom: 2px;
          margin-bottom: 10px;
        }

        .next-car-band {
          background: #dad6cc;
          padding: 72px 0;
          border-top: 2px solid #c2a05b;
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

        .next-car-copy h3 {
          font-family: DINCondensed, sans-serif;
          font-size: 3.4rem;
          line-height: 0.96em;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
          color: #133922;
          margin: 8px 0 12px;
        }

        .next-car-meta {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
          margin-bottom: 10px;
        }

        .next-car-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.8rem;
          color: #c2a05b;
          margin: 0 0 26px;
        }

        @media (max-width: 1024px) {
          .detail-header,
          .specs-two-col,
          .description-grid,
          .next-car-card {
            grid-template-columns: 1fr;
          }

          .detail-meta-strip {
            align-items: flex-start;
            text-align: left;
          }

          .detail-cta-row {
            justify-content: flex-start;
          }

          .events-grid-mg {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .car-detail-mg {
            padding-top: 112px;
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
      `}),r.jsxs("section",{className:"detail-inner",children:[r.jsxs("nav",{className:"detail-breadcrumb","aria-label":"Breadcrumb",children:[r.jsx(ae,{to:"/fleet",children:"FLEET"}),r.jsx(Bi,{size:14,"aria-hidden":"true"}),r.jsx(ae,{to:I,children:H}),r.jsx(Bi,{size:14,"aria-hidden":"true"}),r.jsx("span",{className:"current",children:c.name})]}),r.jsxs("header",{className:"detail-header",children:[r.jsxs("div",{children:[r.jsxs("span",{className:"detail-badge",children:[c.badgeAccent," · ",c.locationHub]}),r.jsx("h1",{children:c.name}),r.jsxs("p",{className:"detail-subtitle",children:[c.chauffeurTier," · ",c.seating," · Plate ",c.plateCode]})]}),r.jsxs("div",{className:"detail-meta-strip",children:[r.jsxs("div",{className:"detail-misc-line",children:[r.jsxs("span",{children:["YEAR ",c.year]}),r.jsx("span",{className:"sep",children:"|"}),r.jsx("span",{children:B.baseDurationKm})]}),r.jsx("h3",{className:"detail-rate",children:c.rate}),r.jsxs("div",{className:"detail-cta-row",children:[r.jsxs("a",{href:U,target:"_blank",rel:"noopener noreferrer",className:"detail-btn-solid-gold",children:[r.jsx(zo,{size:18,"aria-hidden":"true"}),r.jsx("span",{children:"WHATSAPP AVAILABILITY"})]}),r.jsx("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:k,children:"REQUEST BOOKING"}),r.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:()=>E(!0),children:[r.jsx(xx,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"ESTIMATOR"})]})]})]})]}),r.jsxs("div",{className:"detail-gallery-stage",children:[r.jsxs("button",{type:"button",className:"detail-main-image-btn",onClick:()=>N(u),"aria-label":`Open ${c.name} full gallery lightbox`,children:[r.jsx("img",{src:u,alt:`${c.name} showcase`}),r.jsxs("span",{className:"detail-zoom-pill",children:[r.jsx(Ix,{size:16,"aria-hidden":"true"}),r.jsxs("span",{children:["VIEW GALLERY (",g.length,")"]})]})]}),g.length>1&&r.jsx("div",{className:"detail-thumbs",role:"list","aria-label":"Vehicle gallery thumbnails",children:g.map((_,L)=>r.jsx("button",{type:"button",className:`detail-thumb-btn ${u===_?"active":""}`,onClick:()=>{h(_),N(_)},"aria-label":`View ${c.name} photo ${L+1}`,children:r.jsx("img",{src:_,alt:`${c.name} gallery thumbnail ${L+1}`})},`${_}-${L}`))})]})]}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"TECHNICAL & PACKAGE DATA"}),r.jsx("p",{className:"detail-section-sub",children:"Transparent Ranchi Chauffeur Tariff · Zero Hidden Surcharges"}),r.jsxs("div",{className:"specs-two-col",children:[r.jsxs("div",{className:"spec-table",role:"table","aria-label":`${c.name} specifications`,children:[r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Collection"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.category==="luxury"?"Royal Luxury Fleet":"Heritage Vintage Fleet"})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Model Year"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.year})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Dispatch Hub"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.locationHub})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Service Coverage"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.coverage})]}),c.specs.map(_=>r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:_.label}),r.jsx("span",{className:"spec-val",role:"cell",children:_.value})]},_.label))]}),r.jsxs("div",{className:"package-card-grid",children:[r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(yp,{size:14,"aria-hidden":"true"}),"Base Duration & Distance"]}),r.jsx("p",{className:"package-cell-value",children:B.baseDurationKm}),r.jsxs("p",{className:"package-cell-copy",children:["Standard rate: ",c.rate]})]}),r.jsxs("div",{className:"package-cell",children:[r.jsx("span",{className:"package-cell-label",children:"Extra Hour / Extra Km Rate"}),r.jsxs("p",{className:"package-cell-value",children:[Tu(B.extraHourRateInr)," / hr"]}),r.jsxs("p",{className:"package-cell-copy",children:["Extra distance: ",Tu(B.extraKmRateInr)," / km beyond base limit"]})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(qx,{size:14,"aria-hidden":"true"}),"Fuel Included"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:B.fuelIncluded})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(vp,{size:14,"aria-hidden":"true"}),"Uniformed Chauffeur"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:B.chauffeurIncluded})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(ku,{size:14,"aria-hidden":"true"}),"Included Floral / Ribbon Decor"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:B.floralDecorOptions.included})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(ku,{size:14,"aria-hidden":"true"}),"Custom Floral Upgrade"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:B.floralDecorOptions.customizable})]}),r.jsxs("div",{className:"package-cell full",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Zu,{size:14,"aria-hidden":"true"}),"Multi-Car Baraat Convoy Package"]}),r.jsx("p",{className:"package-cell-value",children:B.convoyPackage.title}),r.jsx("p",{className:"package-cell-copy",children:B.convoyPackage.composition}),r.jsx("p",{className:"package-cell-copy",children:B.convoyPackage.note}),r.jsxs("div",{className:"convoy-rate-line",children:[r.jsxs("span",{className:"convoy-rate-num",children:["Starting ",Tu(B.convoyPackage.startingRateInr)]}),r.jsx(ae,{to:"/convoy",className:"button stroke gold",style:{color:"#ffffff",padding:"12px 20px"},children:"EXPLORE CONVOY TIERS"})]})]})]})]})]})}),r.jsx("section",{className:"detail-section sand",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"DESCRIPTION"}),r.jsx("p",{className:"detail-section-sub",children:"Crafted for Ranchi Baraats, Vidaais & Grand Receptions"}),r.jsxs("div",{className:"description-grid",children:[r.jsxs("div",{children:[r.jsx("p",{className:"description-copy",children:c.description}),r.jsx("div",{className:"highlights-grid",children:c.highlights.map(_=>r.jsxs("div",{className:"highlight-box",children:[r.jsx("h4",{children:_.category}),r.jsx("ul",{children:_.items.map(L=>r.jsxs("li",{children:[r.jsx(Ll,{size:15,color:"#c2a05b","aria-hidden":"true"}),r.jsx("span",{children:L})]},L))})]},_.category))})]}),r.jsx("div",{className:"reviews-stack",children:c.reviews.map((_,L)=>r.jsxs("blockquote",{className:"review-card",style:{margin:0},children:[r.jsx("div",{style:{display:"inline-flex",gap:4},"aria-label":`${_.rating} out of 5 stars`,children:[1,2,3,4,5].map(G=>r.jsx(d1,{size:14,fill:G<=Math.round(_.rating)?"#c2a05b":"transparent",stroke:"#c2a05b","aria-hidden":"true"},G))}),r.jsxs("p",{className:"review-quote",children:["“",_.quote,"”"]}),r.jsx("footer",{className:"review-author",children:_.author})]},L))})]}),r.jsxs("div",{className:"trust-inline-banner",children:[r.jsxs("div",{children:[r.jsx("strong",{children:kn.title}),r.jsxs("span",{children:[kt.title," · ",kt.weddingsServed," · Arrives"," ",kn.arrivalWindow," early with standby backup support."]})]}),r.jsx(ae,{to:"/faq",className:"button stroke gold",style:{color:"#ffffff"},children:"READ BOOKING FAQ"})]})]})}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"REAL EVENT GALLERY & CLIPS"}),r.jsx("p",{className:"detail-section-sub",children:"Verified Ranchi Weddings & Upcoming Couple Media Slots"}),r.jsx("div",{className:"events-grid-mg",children:c.realEvents.map(_=>_.src?r.jsxs("button",{type:"button",className:"event-photo-tile",onClick:()=>N(_.src),"aria-label":`Open ${_.title} at ${_.venue}`,children:[r.jsxs("div",{className:"event-photo-frame",children:[r.jsx("img",{src:_.src,alt:`${_.title} — ${_.venue}`}),r.jsxs("span",{className:"event-badge-overlay",children:[r.jsx(Mu,{size:13,"aria-hidden":"true"}),r.jsx("span",{children:_.kind==="clip"?"EVENT CLIP":"REAL PHOTO"})]})]}),r.jsxs("div",{className:"event-body",children:[r.jsx("p",{className:"event-venue",children:_.venue}),r.jsx("h3",{className:"event-title",children:_.title}),r.jsx("p",{className:"event-caption",children:_.caption})]})]},_.id):r.jsxs("div",{className:"event-placeholder-tile",children:[r.jsxs("div",{children:[r.jsx("div",{className:"placeholder-icon-badge","aria-hidden":"true",children:_.kind==="clip"?r.jsx(Bx,{size:20}):r.jsx(Mu,{size:20})}),r.jsx("span",{className:"placeholder-tag",children:_.kind==="clip"?"WEDDING CLIP SLOT":"CLIENT PHOTO SLOT"}),r.jsx("p",{className:"event-venue",children:_.venue}),r.jsx("h3",{className:"event-title",children:_.title})]}),r.jsx("p",{className:"event-caption",children:_.caption})]},_.id))})]})}),r.jsx("section",{className:"next-car-band",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("p",{className:"detail-section-sub",style:{marginBottom:18},children:"NEXT VEHICLE"}),r.jsxs("div",{className:"next-car-card",children:[r.jsx(ae,{to:`/car/${d.slug}`,className:"next-car-image",children:r.jsx("img",{src:d.showcaseImg,alt:d.name})}),r.jsxs("div",{className:"next-car-copy",children:[r.jsxs("div",{className:"next-car-meta",children:[d.category==="luxury"?"ROYAL LUXURY":"HERITAGE VINTAGE"," · YEAR"," ",d.year," · ",d.packageBreakdown.baseDurationKm]}),r.jsx("h3",{children:d.name}),r.jsx("p",{className:"next-car-rate",children:d.rate}),r.jsx(ae,{to:`/car/${d.slug}`,className:"button stroke gold w250",children:r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx("span",{children:"EXPLORE VEHICLE"}),r.jsx(yx,{size:16,"aria-hidden":"true"})]})})]})]})]})}),r.jsx(aa,{id:"car-inquiry",preselectedCar:c.name}),r.jsx(la,{}),r.jsx(_1,{isOpen:m,onClose:()=>y(!1),carTitle:c.name,images:g,initialIndex:x}),r.jsx(H1,{isOpen:D,onClose:()=>E(!1),car:{name:c.name,slug:c.slug,category:c.category,baseRateInr:c.baseRateInr,year:Number(c.year)||2024,hub:c.locationHub,chauffeur:c.chauffeurTier}})]})},L1=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),fl=`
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
    margin: 0 0 14px;
  }

  .info-hero h1 {
    font-family: DINCondensed, sans-serif;
    font-size: 5rem;
    line-height: 0.95em;
    letter-spacing: 0.28rem;
    text-transform: uppercase;
    color: #ffffff;
    margin: 0;
  }

  .info-hero-lead {
    max-width: 720px;
    margin: 22px auto 0;
    font-family: DINLight, sans-serif;
    font-size: 1.05rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.88);
  }

  .info-band {
    padding: 84px 0;
  }

  .info-band.sand {
    background-color: #ebe7de;
    color: #133922;
  }

  .info-band.grey {
    background-color: #dad6cc;
    color: #133922;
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
    margin: 0 0 14px;
  }

  .info-band.green .info-band-title {
    color: #ffffff;
  }

  .info-band-sub {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #c2a05b;
    margin: 0 0 36px;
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
    color: #c2a05b;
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
  }

  .info-split {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 48px;
    align-items: center;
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
    margin: 0 0 18px;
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
  }

  .info-card-meta {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.88rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #c2a05b;
    margin: 0;
  }

  .info-card-rate {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.75rem;
    color: #c2a05b;
    margin: 4px 0;
    text-transform: uppercase;
  }

  .info-checklist {
    list-style: none;
    padding: 0;
    margin: 8px 0 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .info-checklist li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-family: DINRegular, sans-serif;
    font-size: 0.95rem;
    line-height: 1.45;
    color: #133922;
  }

  .info-milestone-row {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 24px;
    padding: 22px 0;
    border-bottom: 1px solid rgba(19, 57, 34, 0.2);
    align-items: baseline;
  }

  .info-milestone-row:last-child {
    border-bottom: none;
  }

  .info-milestone-year {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 2rem;
    color: #c2a05b;
    line-height: 1;
  }

  .info-milestone-title {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.35rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 6px;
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
    color: #c2a05b;
    margin: 0 0 8px;
  }

  .venue-tile h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.45rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 10px;
  }

  .venue-tile p {
    font-family: DINLight, sans-serif;
    font-size: 0.92rem;
    line-height: 1.5;
    color: #133922;
    margin: 0;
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
    background: #c2a05b;
    color: #ffffff;
  }

  .story-card {
    background: #f2eee7;
    overflow: hidden;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.09);
    display: flex;
    flex-direction: column;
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
    text-align: left;
    cursor: pointer;
    color: #133922;
  }

  .faq-row-num {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.25rem;
    color: #c2a05b;
    flex-shrink: 0;
  }

  .faq-row-q {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.38rem;
    line-height: 1.15;
    text-transform: uppercase;
    color: #133922;
    flex: 1;
  }

  .faq-row-chevron {
    color: #c2a05b;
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
    padding: 0 26px 24px 66px;
    font-family: DINLight, sans-serif;
    font-size: 1rem;
    line-height: 1.7;
    color: #133922;
    margin: 0;
  }

  /* Outstation Coverage Chips */
  .coverage-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 18px 0 24px;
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
    color: #c2a05b;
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
`,hl=({eyebrow:o,title:c,lead:d})=>r.jsx("section",{className:"info-hero",children:r.jsxs("div",{className:"info-container",children:[r.jsx("p",{className:"info-eyebrow",children:o}),r.jsx("h1",{children:c}),r.jsx("p",{className:"info-hero-lead",children:d})]})}),U1=[{year:"2002",title:"Founded on Kanke Road, Ranchi",detail:"Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures."},{year:"2011",title:"Preferred Partner Across Ranchi Hotels",detail:"Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals."},{year:"2018",title:"Heritage Vintage Restoration Wing",detail:"Introduced flatbed-staged classics including the 1923 Rolls-Royce Silver Ghost, 1956 Cadillac Series 62, and 1966 Eldorado convertible."},{year:"2026",title:"1,400+ Royal Baraats & Vidaais",detail:"Operating Jharkhand’s most trusted fleet of 12 flagship luxury and vintage cars with dedicated standby backup protection on peak lagan dates."}],q1=()=>r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:`EST. ${kt.since} · RANCHI, JHARKHAND`,title:"ABOUT OUR HERITAGE",lead:kt.summary}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-stats-grid",children:[r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"2002"}),r.jsx("p",{className:"info-stat-label",children:"Serving Ranchi Since"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"1,400+"}),r.jsx("p",{className:"info-stat-label",children:"Royal Baraats & Vidaais"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"30–45 MIN"}),r.jsx("p",{className:"info-stat-label",children:"Early Muhurat Arrival"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"12"}),r.jsx("p",{className:"info-stat-label",children:"Luxury & Vintage Icons"})]})]})})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsx("div",{className:"info-image-frame",children:r.jsx("img",{src:"/weddingrental/showcase/rolls-royce-ghost.jpg",alt:"Rolls-Royce Ghost flagship staged in Ranchi"})}),r.jsxs("div",{children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:kt.title}),r.jsx("h2",{className:"info-band-title",children:"RANCHI'S WEDDING TRANSPORT ATELIER"}),r.jsxs("p",{className:"info-copy",children:["Across ",kt.venues.join(", "),", our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs."]}),r.jsxs("p",{className:"info-copy",children:[r.jsxs("strong",{children:[kn.title,":"]})," ",kn.description]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:14,marginTop:26},children:[r.jsx(ae,{to:"/fleet",className:"button stroke gold w250",children:"EXPLORE THE FLEET"}),r.jsx(ae,{to:"/faq",className:"button stroke gold w200",children:"READ POLICIES"})]})]})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CHAUFFEUR & PROTOCOL STANDARDS"}),r.jsx("p",{className:"info-band-sub",children:"Strictly Chauffeur-Driven · White-Glove Ceremonial Dress Code"}),r.jsxs("div",{className:"info-grid-3",children:[r.jsxs("article",{className:"info-card",children:[r.jsx(vp,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Modern Luxury Livery"}),r.jsx("p",{className:"info-copy",style:{margin:0},children:"Chauffeurs assigned to the Rolls-Royce Ghost, Maybach S680, Bentley, Range Rover, BMW 7 Series, and Audi A8 L arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol."})]}),r.jsxs("article",{className:"info-card",children:[r.jsx(mp,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Vintage Concours Attire"}),r.jsx("p",{className:"info-copy",style:{margin:0},children:"Heritage models including the 1923 Rolls-Royce Silver Ghost are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant."})]}),r.jsxs("article",{className:"info-card",children:[r.jsx(Zu,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Standby Backup Guarantee"}),r.jsx("p",{className:"info-copy",style:{margin:0},children:"During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips."})]})]})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"OUR JOURNEY"}),r.jsx("p",{className:"info-band-sub",children:"Two Decades of Royal Arrivals Across Jharkhand"}),r.jsx("div",{children:U1.map(o=>r.jsxs("div",{className:"info-milestone-row",children:[r.jsx("div",{className:"info-milestone-year",children:o.year}),r.jsxs("div",{children:[r.jsx("h3",{className:"info-milestone-title",children:o.title}),r.jsx("p",{className:"info-copy",style:{margin:0},children:o.detail})]})]},o.year))})]})}),r.jsx(aa,{id:"about-inquiry"}),r.jsx(la,{})]}),G1=[{name:"THE ROYAL BARAAT TRIO",tier:"FLAGSHIP + 2 LUXURY ESCORTS",rate:145e3,composition:"Rolls-Royce Ghost lead + 2 Mercedes-Maybach / BMW 7 Series escorts",highlights:["Matching ivory phalaenopsis orchid & silk ribbon styling","Dedicated route pilot & 30–45 min early venue staging","Synchronized portico entrance at Chanakya BNR or Radisson Blu"]},{name:"GROOM + FAMILY CONVOY",tier:"4-TO-5 VEHICLE PROCESSION",rate:108e3,composition:"Mercedes-Maybach S680 bridal lead + 2 Audi A8 L family sedans + optional SUVs",highlights:["Coordinated colour-matched garlands across every vehicle","Chauffeurs connected via live dispatch radio & GPS share","Flexible extra-hour standby buffer for late-night vidaais"]},{name:"MAHARAJA CENTENARY COMBO",tier:"HERITAGE BARAAT + AC VIDAAI",rate:175e3,composition:"1923 Rolls-Royce Silver Ghost + Rolls-Royce Ghost (AC) + 1 escort sedan",highlights:["Open-canopy vintage drama for the evening baraat procession","Whisper-quiet air-conditioned flagship waiting for late-night vidaai","Flatbed staging & dedicated mechanical attendant included locally"]},{name:"CLASSIC MUSCLE & FAMILY",tier:"SANGEET & RECEPTION LINEUP",rate:82e3,composition:"1966 Ford Mustang Fastback + 1968 Chevrolet Camaro SS (or Range Rover escort)",highlights:["Unmistakable dual V8 soundtrack for groom-and-brothers entry","Show-wax ceramic detailing ahead of evening venue spotlights","Optional minimal unadorned finish for cinematic wedding films"]}],I1=()=>r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:"MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS",title:"CONVOY & DECOR",lead:"Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"BARAAT & FAMILY CONVOY TIERS"}),r.jsx("p",{className:"info-band-sub",children:"Synchronized Multi-Car Arrivals Across Ranchi"}),r.jsx("div",{className:"info-grid-2",children:G1.map(o=>r.jsxs("article",{className:"info-card",children:[r.jsx("p",{className:"info-card-meta",children:o.tier}),r.jsx("h3",{children:o.name}),r.jsxs("p",{className:"info-card-rate",children:["Starting ",L1(o.rate)]}),r.jsx("p",{className:"info-copy",style:{margin:0},children:o.composition}),r.jsx("ul",{className:"info-checklist",children:o.highlights.map(c=>r.jsxs("li",{children:[r.jsx(Ll,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:c})]},c))}),r.jsx("div",{style:{marginTop:18},children:r.jsx("a",{href:Ln(o.name),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:"CHECK CONVOY AVAILABILITY"})})]},o.name))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"PAINT-SAFE BRIDAL FLORAL & RIBBON POLICY"}),r.jsx("p",{className:"info-band-sub",children:"Included Styling & Outside Florist Guidelines"}),r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card",children:[r.jsx(ku,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Permitted & Recommended"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(Ll,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"Soft cotton, organza, or satin ribbons tied around mirrors and handles"})]}),r.jsxs("li",{children:[r.jsx(Ll,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"Padded florist foam collars and paint-safe suction cups on modern clearcoats"})]}),r.jsxs("li",{children:[r.jsx(Ll,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands"})]}),r.jsxs("li",{children:[r.jsx(Ll,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"Outside wedding florists welcome at zero extra surcharge with prior coordination"})]})]})]}),r.jsxs("div",{className:"info-card",style:{borderTopColor:"#133922"},children:[r.jsx(Zu,{size:28,color:"#133922","aria-hidden":"true"}),r.jsx("h3",{children:"Strictly Prohibited on Fleet Paint"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(va,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets"})]}),r.jsxs("li",{children:[r.jsx(va,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer"})]}),r.jsxs("li",{children:[r.jsx(va,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"No wet dye-bleeding garlands or synthetic colour powders near open interiors"})]}),r.jsxs("li",{children:[r.jsx(va,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:"No heavy structural props mounted directly on heritage brass lamps or roofs"})]})]})]})]})]})}),r.jsx(aa,{id:"convoy-inquiry"}),r.jsx(la,{})]}),V1=[{title:"BARAAT ARRIVAL",subtitle:"4–6 HRS · OPEN-CANOPY & FLAGSHIPS",description:"Staged 30–45 minutes before the band starts. Ideal for the 1923 Rolls-Royce Silver Ghost, 1966 Cadillac Eldorado, or Rolls-Royce Ghost with route-pilot pacing.",recommended:"Silver Ghost · Eldorado · Ghost"},{title:"VIDAAI & DEPARTURE",subtitle:"6–8 HRS · ACOUSTIC COMFORT",description:"Extended rear legroom and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.",recommended:"Maybach S680 · Bentley · A8 L"},{title:"GRAND RECEPTION",subtitle:"8 HRS / 80 KM · PORTICO PROTOCOL",description:"Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.",recommended:"BMW 7 Series · Maybach · Ghost"},{title:"PRE-WEDDING SHOOTS",subtitle:"HALF-DAY & GOLDEN HOUR",description:'Curated vintage and luxury silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',recommended:"1967 Beetle · Mustang · Range Rover"}],Y1=()=>r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:"RANCHI CITY & OUTSTATION JHARKHAND",title:"BARAAT & EVENTS",lead:"Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CEREMONY PACKAGES"}),r.jsx("p",{className:"info-band-sub",children:"Tailored Duration, Decor & Chauffeur Etiquette"}),r.jsx("div",{className:"info-grid-2",children:V1.map(o=>r.jsxs("article",{className:"info-card",children:[r.jsx("p",{className:"info-card-meta",children:o.subtitle}),r.jsx("h3",{children:o.title}),r.jsx("p",{className:"info-copy",style:{margin:0},children:o.description}),r.jsxs("p",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",letterSpacing:"0.06em",color:"#133922",margin:"8px 0 0",textTransform:"uppercase"},children:["Recommended: ",r.jsx("span",{style:{color:"#c2a05b"},children:o.recommended})]})]},o.title))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsxs("div",{children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:"PRIMARY & OUTSTATION COVERAGE"}),r.jsx("h2",{className:"info-band-title",children:"SERVING ALL JHARKHAND"}),r.jsx("p",{className:"info-copy",children:On.terms}),r.jsxs("div",{className:"coverage-chips",children:[r.jsxs("span",{className:"coverage-chip",children:[On.primary," (Base)"]}),On.outstation.map(o=>r.jsx("span",{className:"coverage-chip",children:o},o))]}),r.jsx(ae,{to:"/fleet",className:"button stroke gold w250",children:"BROWSE ALL VEHICLES"})]}),r.jsx("div",{className:"info-image-frame",children:r.jsx("img",{src:"/weddingrental/showcase/range-rover-autobiography.jpg",alt:"Range Rover Autobiography staged for destination Jharkhand wedding"})})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"KEY BOOKING QUESTIONS"}),r.jsx("p",{className:"info-band-sub",children:"Quick Policy Preview Before You Reserve"}),r.jsx("div",{className:"info-grid-3",children:Li.slice(0,3).map(o=>r.jsxs("article",{className:"info-card",children:[r.jsx("h3",{children:o.question}),r.jsx("p",{className:"info-copy",style:{margin:0,fontSize:"0.94rem"},children:o.answer})]},o.id))}),r.jsx("div",{style:{textAlign:"center",marginTop:40},children:r.jsx(ae,{to:"/faq",className:"button stroke gold w250",children:"VIEW ALL 6 FAQS"})})]})}),r.jsx(aa,{id:"events-inquiry"}),r.jsx(la,{})]}),K1=()=>r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:"12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS",title:"VENUES & PARTNERS",lead:"Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",style:{textAlign:"center"},children:"RANCHI HOSPITALITY & ATELIER NETWORK"}),r.jsxs("p",{className:"info-band-sub",style:{textAlign:"center"},children:[kt.title," · ",kt.weddingsServed]}),r.jsx("div",{className:"venue-partner-grid",children:wp.map(o=>r.jsx("article",{className:"venue-tile",children:r.jsxs("div",{children:[r.jsx("p",{className:"venue-tile-cat",children:o.category}),r.jsx("h3",{children:o.name}),r.jsx("p",{children:o.description})]})},o.slug))}),r.jsx("div",{style:{textAlign:"center",marginTop:52},children:r.jsx(ae,{to:"/fleet",className:"button stroke gold w250",children:"VIEW MATCHING FLEET"})})]})}),r.jsx(aa,{id:"venues-inquiry"}),r.jsx(la,{})]}),Q1=()=>{const[o,c]=v.useState("all"),d=v.useMemo(()=>Array.from(new Set(Ru.map(m=>m.year))).sort((m,y)=>Number(y)-Number(m)),[]),u=v.useMemo(()=>o==="all"?Ru:Ru.filter(h=>h.year===o),[o]);return r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:"REAL RANCHI WEDDING DISPATCHES",title:"STORIES",lead:"Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsxs("div",{className:"story-filter-row",role:"group","aria-label":"Filter stories by year",children:[r.jsx("button",{type:"button",className:`story-filter-btn ${o==="all"?"active":""}`,onClick:()=>c("all"),children:"All Years"}),d.map(h=>r.jsx("button",{type:"button",className:`story-filter-btn ${o===h?"active":""}`,onClick:()=>c(h),children:h},h))]}),r.jsx("div",{className:"info-grid-3",children:u.map(h=>r.jsxs("article",{className:"story-card",children:[r.jsxs("div",{className:"story-card-img",children:[r.jsx("img",{src:h.image,alt:`${h.title} — ${h.venue}`}),r.jsx("span",{className:"story-year-pill",children:h.year})]}),r.jsxs("div",{className:"story-card-body",children:[r.jsxs("p",{className:"info-card-meta",children:[r.jsx(Mu,{size:13,style:{verticalAlign:"middle",marginRight:6}}),h.venue]}),r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.5rem",textTransform:"uppercase",color:"#133922",margin:0},children:h.title}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"0.92rem",letterSpacing:"0.08em",textTransform:"uppercase",color:"#c2a05b",margin:0},children:h.carName}),r.jsx("p",{className:"info-copy",style:{margin:"6px 0 0",fontSize:"0.94rem"},children:h.excerpt})]})]},h.id))})]})}),r.jsx(aa,{id:"stories-inquiry"}),r.jsx(la,{})]})},X1=()=>{var u;const[o,c]=v.useState(((u=Li[0])==null?void 0:u.id)??null),d=h=>{c(m=>m===h?null:h)};return r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:"TRANSPARENT RANCHI POLICIES",title:"FREQUENTLY ASKED QUESTIONS",lead:"Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("div",{className:"faq-accordion",role:"list",children:Li.map((h,m)=>{const y=o===h.id,x=`faq-panel-${h.id}`,R=`faq-trigger-${h.id}`;return r.jsxs("div",{className:"faq-row","data-open":y?"true":"false",role:"listitem",children:[r.jsxs("button",{id:R,type:"button",className:"faq-row-trigger","aria-expanded":y,"aria-controls":x,onClick:()=>d(h.id),children:[r.jsx("span",{className:"faq-row-num",children:String(m+1).padStart(2,"0")}),r.jsx("span",{className:"faq-row-q",children:h.question}),r.jsx(Cx,{size:22,className:"faq-row-chevron","aria-hidden":"true"})]}),r.jsx("div",{id:x,role:"region","aria-labelledby":R,className:"faq-row-panel",children:r.jsx("div",{className:"faq-row-panel-inner",children:r.jsx("p",{className:"faq-row-answer",children:h.answer})})})]},h.id)})}),r.jsxs("div",{style:{maxWidth:960,margin:"48px auto 0",background:"#152a16",color:"#ffffff",padding:"32px",borderLeft:"4px solid #c2a05b",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:20},children:[r.jsxs("div",{children:[r.jsxs("p",{className:"info-card-meta",style:{marginBottom:6},children:[r.jsx(yp,{size:13,style:{verticalAlign:"middle",marginRight:6}}),"STILL HAVE A QUESTION?"]}),r.jsx("p",{className:"info-copy",style:{color:"#ffffff",margin:0},children:"Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability."})]}),r.jsxs("a",{href:Ln("Royal Wedding Fleet"),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff"},children:[r.jsx(zo,{size:16,style:{verticalAlign:"middle",marginRight:8}}),"WHATSAPP CONCIERGE"]})]})]})}),r.jsx(aa,{id:"faq-inquiry"}),r.jsx(la,{})]})},Z1=()=>r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:"KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH",title:"CONTACT US",lead:"Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-contact-cards",children:[r.jsxs("div",{className:"info-card",children:[r.jsx(Xu,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Address"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.company,r.jsx("br",{}),mt.address,r.jsx("br",{}),mt.regNote]})]}),r.jsxs("div",{className:"info-card",children:[r.jsx(So,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Direct Concierge"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[r.jsx("a",{href:mt.phoneHref,style:{color:"#133922",fontWeight:600},children:mt.phone}),r.jsx("br",{}),r.jsx(Ao,{size:14,style:{verticalAlign:"middle",marginRight:6}}),r.jsx("a",{href:`mailto:${mt.email}`,style:{color:"#133922"},children:mt.email})]})]}),r.jsxs("div",{className:"info-card",children:[r.jsx(gp,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Opening Hours"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.hoursWeekday,r.jsx("br",{}),mt.hoursPeak,r.jsx("br",{}),mt.hoursNote]})]})]})})}),r.jsx(aa,{id:"contact-form"}),r.jsx(la,{})]}),Vg=[{slug:"privacy",label:"Privacy Policy"},{slug:"consent",label:"Inquiry Consent"},{slug:"terms",label:"Terms & Policies"},{slug:"sitemap",label:"Sitemap"},{slug:"hours",label:"Opening Hours"}],F1=()=>{const{slug:o="terms"}=op(),c=Vg.some(h=>h.slug===o)?o:"terms",u={privacy:{eyebrow:"DATA PROTECTION & DISCRETION",title:"PRIVACY POLICY",lead:"How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules."},consent:{eyebrow:"COMMUNICATION CONSENT",title:"INQUIRY CONSENT",lead:"Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request."},terms:{eyebrow:"BOOKING & FLEET STANDARDS",title:"TERMS & POLICIES",lead:"Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules."},sitemap:{eyebrow:"SITE DIRECTORY",title:"SITEMAP",lead:"Complete index of pages, luxury flagships, heritage vintage icons, and policy resources."},hours:{eyebrow:"SHOWROOM & DISPATCH SCHEDULE",title:"OPENING HOURS",lead:"Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand."}}[c];return r.jsxs("main",{className:"info-page",children:[r.jsx("style",{children:fl}),r.jsx(hl,{eyebrow:u.eyebrow,title:u.title,lead:u.lead}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("nav",{className:"legal-tabs","aria-label":"Legal and information sections",children:Vg.map(h=>r.jsx(ae,{to:`/legal/${h.slug}`,className:`legal-tab ${c===h.slug?"active":""}`,children:h.label},h.slug))}),c==="privacy"&&r.jsxs("div",{className:"info-card",children:[r.jsx("h3",{children:"Client Privacy & Discretion"}),r.jsx("p",{className:"info-copy",children:"We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number."}),r.jsx("p",{className:"info-copy",children:"Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval."}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:["To request deletion of your inquiry record, email"," ",r.jsx("a",{href:`mailto:${mt.email}`,style:{color:"#c2a05b"},children:mt.email}),"."]})]}),c==="consent"&&r.jsxs("div",{className:"info-card",children:[r.jsx("h3",{children:"Inquiry & WhatsApp Consent"}),r.jsx("p",{className:"info-copy",children:"By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date."}),r.jsx("p",{className:"info-copy",style:{margin:0},children:"We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk."})]}),c==="terms"&&r.jsx("div",{className:"info-grid-2",children:Li.map(h=>r.jsxs("article",{className:"info-card",children:[r.jsx("h3",{children:h.question}),r.jsx("p",{className:"info-copy",style:{margin:0,fontSize:"0.96rem"},children:h.answer})]},h.id))}),c==="hours"&&r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card",children:[r.jsx(gp,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Viewing & Bookings"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.hoursWeekday,r.jsx("br",{}),mt.hoursNote]})]}),r.jsxs("div",{className:"info-card",children:[r.jsx(Nx,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Chauffeur Dispatch Window"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.hoursPeak,r.jsx("br",{}),kn.arrivalWindow," early staging ahead of scheduled muhurat times."]})]})]}),c==="sitemap"&&r.jsxs("div",{className:"sitemap-grid",children:[r.jsxs("div",{className:"info-card",children:[r.jsx("h3",{children:"Core Pages"}),r.jsxs("ul",{className:"sitemap-list",children:[r.jsx("li",{children:r.jsx(ae,{to:"/",children:"Home"})}),r.jsx("li",{children:r.jsx(ae,{to:"/fleet",children:"All Wedding Fleet (12)"})}),r.jsx("li",{children:r.jsx(ae,{to:"/vintage",children:"Heritage Vintage Fleet (6)"})}),r.jsx("li",{children:r.jsx(ae,{to:"/convoy",children:"Convoy & Decor"})}),r.jsx("li",{children:r.jsx(ae,{to:"/events",children:"Baraat & Events"})}),r.jsx("li",{children:r.jsx(ae,{to:"/venues",children:"Venues & Partners"})}),r.jsx("li",{children:r.jsx(ae,{to:"/stories",children:"Wedding Stories"})}),r.jsx("li",{children:r.jsx(ae,{to:"/about",children:"About Our Heritage"})}),r.jsx("li",{children:r.jsx(ae,{to:"/faq",children:"FAQ & Policies"})}),r.jsx("li",{children:r.jsx(ae,{to:"/contact",children:"Contact Us"})})]})]}),r.jsxs("div",{className:"info-card",children:[r.jsx("h3",{children:"Royal Luxury Fleet"}),r.jsx("ul",{className:"sitemap-list",children:st.filter(h=>h.category==="luxury").map(h=>r.jsx("li",{children:r.jsx(ae,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]}),r.jsxs("div",{className:"info-card",children:[r.jsx("h3",{children:"Heritage Vintage Fleet"}),r.jsx("ul",{className:"sitemap-list",children:st.filter(h=>h.category==="vintage").map(h=>r.jsx("li",{children:r.jsx(ae,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]})]})]})}),r.jsx(aa,{id:"legal-inquiry"}),r.jsx(la,{})]})},J1=()=>{const{pathname:o,hash:c}=St();return v.useEffect(()=>{if(c){const d=document.getElementById(c.slice(1));if(d){d.scrollIntoView({behavior:"smooth",block:"start"});return}}window.scrollTo(0,0)},[o,c]),null},$1=()=>{const o=St(),[c,d]=v.useState(!1),u=o.pathname==="/fleet"||o.pathname==="/vintage"||o.pathname.startsWith("/car/");return r.jsxs(r.Fragment,{children:[r.jsx(fx,{}),r.jsx(J1,{}),r.jsx(x1,{invert:u,searchOpen:c,onOpenSearch:()=>d(!0)}),r.jsx(j1,{isOpen:c,onClose:()=>d(!1)}),r.jsxs(Ab,{children:[r.jsx(wt,{path:"/",element:r.jsx(M1,{})}),r.jsx(wt,{path:"/fleet",element:r.jsx(Ig,{initialCategory:"all"})}),r.jsx(wt,{path:"/vintage",element:r.jsx(Ig,{initialCategory:"vintage"})}),r.jsx(wt,{path:"/car/:slug",element:r.jsx(B1,{})}),r.jsx(wt,{path:"/about",element:r.jsx(q1,{})}),r.jsx(wt,{path:"/convoy",element:r.jsx(I1,{})}),r.jsx(wt,{path:"/events",element:r.jsx(Y1,{})}),r.jsx(wt,{path:"/venues",element:r.jsx(K1,{})}),r.jsx(wt,{path:"/stories",element:r.jsx(Q1,{})}),r.jsx(wt,{path:"/faq",element:r.jsx(X1,{})}),r.jsx(wt,{path:"/contact",element:r.jsx(Z1,{})}),r.jsx(wt,{path:"/legal/:slug",element:r.jsx(F1,{})}),r.jsx(wt,{path:"*",element:r.jsx(Eb,{to:"/",replace:!0})})]})]})};function W1(){return r.jsx(ex,{basename:"/weddingrental/",children:r.jsx($1,{})})}Av.createRoot(document.getElementById("root")).render(r.jsx(v.StrictMode,{children:r.jsx(W1,{})}));
