(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))u(m);new MutationObserver(m=>{for(const h of m)if(h.type==="childList")for(const y of h.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&u(y)}).observe(document,{childList:!0,subtree:!0});function d(m){const h={};return m.integrity&&(h.integrity=m.integrity),m.referrerPolicy&&(h.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?h.credentials="include":m.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function u(m){if(m.ep)return;m.ep=!0;const h=d(m);fetch(m.href,h)}})();var pu={exports:{}},Bi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jg;function jv(){if(jg)return Bi;jg=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function d(u,m,h){var y=null;if(h!==void 0&&(y=""+h),m.key!==void 0&&(y=""+m.key),"key"in m){h={};for(var x in m)x!=="key"&&(h[x]=m[x])}else h=m;return m=h.ref,{$$typeof:o,type:u,key:y,ref:m!==void 0?m:null,props:h}}return Bi.Fragment=c,Bi.jsx=d,Bi.jsxs=d,Bi}var Eg;function Ev(){return Eg||(Eg=1,pu.exports=jv()),pu.exports}var r=Ev(),yu={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cg;function Cv(){if(Cg)return ce;Cg=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),y=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),N=Symbol.for("react.view_transition"),k=Symbol.iterator;function q(w){return w===null||typeof w!="object"?null:(w=k&&w[k]||w["@@iterator"],typeof w=="function"?w:null)}var H={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,G={};function Q(w,U,ae){this.props=w,this.context=U,this.refs=G,this.updater=ae||H}Q.prototype.isReactComponent={},Q.prototype.setState=function(w,U){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,U,"setState")},Q.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function B(){}B.prototype=Q.prototype;function I(w,U,ae){this.props=w,this.context=U,this.refs=G,this.updater=ae||H}var ie=I.prototype=new B;ie.constructor=I,_(ie,Q.prototype),ie.isPureReactComponent=!0;var xe=Array.isArray;function L(){}var X={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function F(w,U,ae){var le=ae.ref;return{$$typeof:o,type:w,key:U,ref:le!==void 0?le:null,props:ae}}function we(w,U){return F(w.type,U,w.props)}function he(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function Y(w){var U={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(ae){return U[ae]})}var J=/\/+/g;function be(w,U){return typeof w=="object"&&w!==null&&w.key!=null?Y(""+w.key):U.toString(36)}function V(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(L,L):(w.status="pending",w.then(function(U){w.status==="pending"&&(w.status="fulfilled",w.value=U)},function(U){w.status==="pending"&&(w.status="rejected",w.reason=U)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function te(w,U,ae,le,Ne){var je=typeof w;(je==="undefined"||je==="boolean")&&(w=null);var Ce=!1;if(w===null)Ce=!0;else switch(je){case"bigint":case"string":case"number":Ce=!0;break;case"object":switch(w.$$typeof){case o:case c:Ce=!0;break;case C:return Ce=w._init,te(Ce(w._payload),U,ae,le,Ne)}}if(Ce)return Ne=Ne(w),Ce=le===""?"."+be(w,0):le,xe(Ne)?(ae="",Ce!=null&&(ae=Ce.replace(J,"$&/")+"/"),te(Ne,U,ae,"",function(Sa){return Sa})):Ne!=null&&(he(Ne)&&(Ne=we(Ne,ae+(Ne.key==null||w&&w.key===Ne.key?"":(""+Ne.key).replace(J,"$&/")+"/")+Ce)),U.push(Ne)),1;Ce=0;var P=le===""?".":le+":";if(xe(w))for(var se=0;se<w.length;se++)le=w[se],je=P+be(le,se),Ce+=te(le,U,ae,je,Ne);else if(se=q(w),typeof se=="function")for(w=se.call(w),se=0;!(le=w.next()).done;)le=le.value,je=P+be(le,se++),Ce+=te(le,U,ae,je,Ne);else if(je==="object"){if(typeof w.then=="function")return te(V(w),U,ae,le,Ne);throw U=String(w),Error("Objects are not valid as a React child (found: "+(U==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":U)+"). If you meant to render a collection of children, use an array instead.")}return Ce}function oe(w,U,ae){if(w==null)return w;var le=[],Ne=0;return te(w,le,"","",function(je){return U.call(ae,je,Ne++)}),le}function _e(w){if(w._status===-1){var U=w._result,ae=U();ae.then(function(le){(w._status===0||w._status===-1)&&(w._status=1,w._result=le,ae.status===void 0&&(ae.status="fulfilled",ae.value=le))},function(le){(w._status===0||w._status===-1)&&(w._status=2,w._result=le,ae.status===void 0&&(ae.status="rejected",ae.reason=le))}),w._status===-1&&(w._status=0,w._result=ae)}if(w._status===1)return w._result.default;throw w._result}var Ae=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var U=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(U))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Zt(w){var U=X.T,ae={};ae.types=U!==null?U.types:null,X.T=ae;try{var le=w(),Ne=X.S;Ne!==null&&Ne(ae,le),typeof le=="object"&&le!==null&&typeof le.then=="function"&&le.then(L,Ae)}catch(je){Ae(je)}finally{U!==null&&ae.types!==null&&(U.types=ae.types),X.T=U}}function wa(w){var U=X.T;if(U!==null){var ae=U.types;ae===null?U.types=[w]:ae.indexOf(w)===-1&&ae.push(w)}else Zt(wa.bind(null,w))}var yl={map:oe,forEach:function(w,U,ae){oe(w,function(){U.apply(this,arguments)},ae)},count:function(w){var U=0;return oe(w,function(){U++}),U},toArray:function(w){return oe(w,function(U){return U})||[]},only:function(w){if(!he(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=g,ce.Children=yl,ce.Component=Q,ce.Fragment=d,ce.Profiler=m,ce.PureComponent=I,ce.StrictMode=u,ce.Suspense=R,ce.ViewTransition=N,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return X.H.useMemoCache(w)}},ce.addTransitionType=wa,ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,U,ae){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var le=_({},w.props),Ne=w.key;if(U!=null)for(je in U.key!==void 0&&(Ne=""+U.key),U)!$.call(U,je)||je==="key"||je==="__self"||je==="__source"||je==="ref"&&U.ref===void 0||(le[je]=U[je]);var je=arguments.length-2;if(je===1)le.children=ae;else if(1<je){for(var Ce=Array(je),P=0;P<je;P++)Ce[P]=arguments[P+2];le.children=Ce}return F(w.type,Ne,le)},ce.createContext=function(w){return w={$$typeof:y,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:h,_context:w},w},ce.createElement=function(w,U,ae){var le,Ne={},je=null;if(U!=null)for(le in U.key!==void 0&&(je=""+U.key),U)$.call(U,le)&&le!=="key"&&le!=="__self"&&le!=="__source"&&(Ne[le]=U[le]);var Ce=arguments.length-2;if(Ce===1)Ne.children=ae;else if(1<Ce){for(var P=Array(Ce),se=0;se<Ce;se++)P[se]=arguments[se+2];Ne.children=P}if(w&&w.defaultProps)for(le in Ce=w.defaultProps,Ce)Ne[le]===void 0&&(Ne[le]=Ce[le]);return F(w,je,Ne)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:x,render:w}},ce.isValidElement=he,ce.lazy=function(w){return{$$typeof:C,_payload:{_status:-1,_result:w},_init:_e}},ce.memo=function(w,U){return{$$typeof:z,type:w,compare:U===void 0?null:U}},ce.startTransition=Zt,ce.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ce.use=function(w){return X.H.use(w)},ce.useActionState=function(w,U,ae){return X.H.useActionState(w,U,ae)},ce.useCallback=function(w,U){return X.H.useCallback(w,U)},ce.useContext=function(w){return X.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,U){return X.H.useDeferredValue(w,U)},ce.useEffect=function(w,U){return X.H.useEffect(w,U)},ce.useEffectEvent=function(w){return X.H.useEffectEvent(w)},ce.useId=function(){return X.H.useId()},ce.useImperativeHandle=function(w,U,ae){return X.H.useImperativeHandle(w,U,ae)},ce.useInsertionEffect=function(w,U){return X.H.useInsertionEffect(w,U)},ce.useLayoutEffect=function(w,U){return X.H.useLayoutEffect(w,U)},ce.useMemo=function(w,U){return X.H.useMemo(w,U)},ce.useOptimistic=function(w,U){return X.H.useOptimistic(w,U)},ce.useReducer=function(w,U,ae){return X.H.useReducer(w,U,ae)},ce.useRef=function(w){return X.H.useRef(w)},ce.useState=function(w){return X.H.useState(w)},ce.useSyncExternalStore=function(w,U,ae){return X.H.useSyncExternalStore(w,U,ae)},ce.useTransition=function(){return X.H.useTransition()},ce.version="19.3.1",ce}var Tg;function Gu(){return Tg||(Tg=1,yu.exports=Cv()),yu.exports}var v=Gu(),vu={exports:{}},Li={},xu={exports:{}},bu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ag;function Tv(){return Ag||(Ag=1,(function(o){function c(V,te){var oe=V.length;V.push(te);e:for(;0<oe;){var _e=oe-1>>>1,Ae=V[_e];if(0<m(Ae,te))V[_e]=te,V[oe]=Ae,oe=_e;else break e}}function d(V){return V.length===0?null:V[0]}function u(V){if(V.length===0)return null;var te=V[0],oe=V.pop();if(oe!==te){V[0]=oe;e:for(var _e=0,Ae=V.length,Zt=Ae>>>1;_e<Zt;){var wa=2*(_e+1)-1,yl=V[wa],w=wa+1,U=V[w];if(0>m(yl,oe))w<Ae&&0>m(U,yl)?(V[_e]=U,V[w]=oe,_e=w):(V[_e]=yl,V[wa]=oe,_e=wa);else if(w<Ae&&0>m(U,oe))V[_e]=U,V[w]=oe,_e=w;else break e}}return te}function m(V,te){var oe=V.sortIndex-te.sortIndex;return oe!==0?oe:V.id-te.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;o.unstable_now=function(){return h.now()}}else{var y=Date,x=y.now();o.unstable_now=function(){return y.now()-x}}var R=[],z=[],C=1,g=null,N=3,k=!1,q=!1,H=!1,_=!1,G=typeof setTimeout=="function"?setTimeout:null,Q=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function I(V){for(var te=d(z);te!==null;){if(te.callback===null)u(z);else if(te.startTime<=V)u(z),te.sortIndex=te.expirationTime,c(R,te);else break;te=d(z)}}function ie(V){if(H=!1,I(V),!q)if(d(R)!==null)q=!0,xe||(xe=!0,he());else{var te=d(z);te!==null&&be(ie,te.startTime-V)}}var xe=!1,L=-1,X=5,$=-1;function F(){return _?!0:!(o.unstable_now()-$<X)}function we(){if(_=!1,xe){var V=o.unstable_now();$=V;var te=!0;try{e:{q=!1,H&&(H=!1,Q(L),L=-1),k=!0;var oe=N;try{t:{for(I(V),g=d(R);g!==null&&!(g.expirationTime>V&&F());){var _e=g.callback;if(typeof _e=="function"){g.callback=null,N=g.priorityLevel;var Ae=_e(g.expirationTime<=V);if(V=o.unstable_now(),typeof Ae=="function"){g.callback=Ae,I(V),te=!0;break t}g===d(R)&&u(R),I(V)}else u(R);g=d(R)}if(g!==null)te=!0;else{var Zt=d(z);Zt!==null&&be(ie,Zt.startTime-V),te=!1}}break e}finally{g=null,N=oe,k=!1}te=void 0}}finally{te?he():xe=!1}}}var he;if(typeof B=="function")he=function(){B(we)};else if(typeof MessageChannel<"u"){var Y=new MessageChannel,J=Y.port2;Y.port1.onmessage=we,he=function(){J.postMessage(null)}}else he=function(){G(we,0)};function be(V,te){L=G(function(){V(o.unstable_now())},te)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return N},o.unstable_next=function(V){switch(N){case 1:case 2:case 3:var te=3;break;default:te=N}var oe=N;N=te;try{return V()}finally{N=oe}},o.unstable_requestPaint=function(){_=!0},o.unstable_runWithPriority=function(V,te){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var oe=N;N=V;try{return te()}finally{N=oe}},o.unstable_scheduleCallback=function(V,te,oe){var _e=o.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?_e+oe:_e):oe=_e,V){case 1:var Ae=-1;break;case 2:Ae=250;break;case 5:Ae=1073741823;break;case 4:Ae=1e4;break;default:Ae=5e3}return Ae=oe+Ae,V={id:C++,callback:te,priorityLevel:V,startTime:oe,expirationTime:Ae,sortIndex:-1},oe>_e?(V.sortIndex=oe,c(z,V),d(R)===null&&V===d(z)&&(H?(Q(L),L=-1):H=!0,be(ie,oe-_e))):(V.sortIndex=Ae,c(R,V),q||k||(q=!0,xe||(xe=!0,he()))),V},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(V){var te=N;return function(){var oe=N;N=te;try{return V.apply(this,arguments)}finally{N=oe}}}})(bu)),bu}var zg;function Av(){return zg||(zg=1,xu.exports=Tv()),xu.exports}var wu={exports:{}},st={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dg;function zv(){if(Dg)return st;Dg=1;var o=Gu();function c(C){var g="https://react.dev/errors/"+C;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)g+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+C+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var u={d:{f:d,r:function(){throw Error(c(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},m=Symbol.for("react.portal"),h=Symbol.for("react.recoverable"),y=Symbol.for("react.optimistic_key");function x(C,g,N){var k=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:k==null?null:k===y?y:""+k,children:C,containerInfo:g,implementation:N}}var R=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(C,g){if(C==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,st.browser=function(C){return{$$typeof:h,_reason:C}},st.createPortal=function(C,g){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(c(299));return x(C,g,null,N)},st.flushSync=function(C){var g=R.T,N=u.p;try{if(R.T=null,u.p=2,C)return C()}finally{R.T=g,u.p=N,u.d.f()}},st.preconnect=function(C,g){typeof C=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,u.d.C(C,g))},st.prefetchDNS=function(C){typeof C=="string"&&u.d.D(C)},st.preinit=function(C,g){if(typeof C=="string"&&g&&typeof g.as=="string"){var N=g.as,k=z(N,g.crossOrigin),q=typeof g.integrity=="string"?g.integrity:void 0,H=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;N==="style"?u.d.S(C,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:k,integrity:q,fetchPriority:H}):N==="script"&&u.d.X(C,{crossOrigin:k,integrity:q,fetchPriority:H,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},st.preinitModule=function(C,g){if(typeof C=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var N=z(g.as,g.crossOrigin);u.d.M(C,{crossOrigin:N,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&u.d.M(C)},st.preload=function(C,g){if(typeof C=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var N=g.as,k=z(N,g.crossOrigin);u.d.L(C,N,{crossOrigin:k,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},st.preloadModule=function(C,g){if(typeof C=="string")if(g){var N=z(g.as,g.crossOrigin);u.d.m(C,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:N,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else u.d.m(C)},st.requestFormReset=function(C){u.d.r(C)},st.unstable_batchedUpdates=function(C,g){return C(g)},st.useFormState=function(C,g,N){return R.H.useFormState(C,g,N)},st.useFormStatus=function(){return R.H.useHostTransitionStatus()},st.version="19.3.1",st}var Og;function Dv(){if(Og)return wu.exports;Og=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),wu.exports=zv(),wu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mg;function Ov(){if(Mg)return Li;Mg=1;var o=Av(),c=Gu(),d=Dv();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function R(e){if(h(e)!==e)throw Error(u(188))}function z(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return R(n),e;if(i===l)return R(n),t;i=i.sibling}throw Error(u(188))}if(a.return!==l.return)a=n,l=i;else{for(var s=!1,f=n.child;f;){if(f===a){s=!0,a=n,l=i;break}if(f===l){s=!0,l=n,a=i;break}f=f.sibling}if(!s){for(f=i.child;f;){if(f===a){s=!0,a=i,l=n;break}if(f===l){s=!0,l=i,a=n;break}f=f.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==l)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function C(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=C(e),t!==null)return t;e=e.sibling}return null}function g(e,t,a,l,n,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,l,n,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&g(e.child,t,a,l,n,i))return!0;e=e.sibling}return!1}function N(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function k(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function q(e){var t=[null,null],a=N(e);return a===null||H(t,e,a.child,{foundSelf:!1}),t}function H(e,t,a,l){for(;a!==null;){if(a===t)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&H(e,t,a.child,l))return!0;a=a.sibling}return!1}function _(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var G=null,Q=null;function B(e,t,a){return e===a?!0:e===t?(G=e,!0):!1}function I(e,t,a){return e===a?(Q=e,!1):e===t?(Q!==null&&(G=e),!0):!1}function ie(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function xe(e,t,a){for(var l=0,n=e;n;n=a(n))l++;n=0;for(var i=t;i;i=a(i))n++;for(;0<l-n;)e=a(e),l--;for(;0<n-l;)t=a(t),n--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var L=Object.assign,X=Symbol.for("react.element"),$=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),we=Symbol.for("react.fragment"),he=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),J=Symbol.for("react.consumer"),be=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),_e=Symbol.for("react.memo"),Ae=Symbol.for("react.lazy"),Zt=Symbol.for("react.activity"),wa=Symbol.for("react.legacy_hidden"),yl=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),U=Symbol.for("react.recoverable"),ae=Symbol.iterator;function le(e){return e===null||typeof e!="object"?null:(e=ae&&e[ae]||e["@@iterator"],typeof e=="function"?e:null)}var Ne=Symbol.for("react.client.reference");function je(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ne?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case we:return"Fragment";case Y:return"Profiler";case he:return"StrictMode";case te:return"Suspense";case oe:return"SuspenseList";case Zt:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case F:return"Portal";case be:return e.displayName||"Context";case J:return(e._context.displayName||"Context")+".Consumer";case V:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _e:return t=e.displayName||null,t!==null?t:je(e.type)||"Memo";case Ae:t=e._payload,e=e._init;try{return je(e(t))}catch{}}return null}var Ce=Array.isArray,P=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Sa={pending:!1,data:null,method:null,action:null},_o=[],Yl=-1;function ra(e){return{current:e}}function tt(e){0>Yl||(e.current=_o[Yl],_o[Yl]=null,Yl--)}function Be(e,t){Yl++,_o[Yl]=e.current,e.current=t}var oa=ra(null),Vn=ra(null),Ua=ra(null),Ki=ra(null);function Qi(e,t){switch(Be(Ua,t),Be(Vn,e),Be(oa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?km(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=km(t),e=_m(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}tt(oa),Be(oa,e)}function Kl(){tt(oa),tt(Vn),tt(Ua)}function Ho(e){var t=e.memoizedState;t!==null&&(Mn._currentValue=t.memoizedState,Be(Ki,e)),t=oa.current;var a=_m(t,e.type);t!==a&&(Be(Vn,e),Be(oa,a))}function Xi(e){Vn.current===e&&(tt(oa),tt(Vn)),Ki.current===e&&(tt(Ki),Mn._currentValue=Sa)}var Bo,ed;function qa(e){if(Bo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Bo=t&&t[1]||"",ed=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Bo+e+ed}var Lo=!1;function Uo(e,t){if(!e||Lo)return"";Lo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(K){var S=K}Reflect.construct(e,[],M)}else{try{M.call()}catch(K){S=K}M=!1;try{var A=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(A!==void 0?Object.defineProperty(e.prototype,"props",A):delete e.prototype.props)}}}else{try{throw Error()}catch(K){S=K}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(K){if(K&&S&&typeof K.stack=="string")return[K.stack,S.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),s=i[0],f=i[1];if(s&&f){var p=s.split(`
`),E=f.split(`
`);for(n=l=0;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;for(;n<E.length&&!E[n].includes("DetermineComponentFrameRoot");)n++;if(l===p.length||n===E.length)for(l=p.length-1,n=E.length-1;1<=l&&0<=n&&p[l]!==E[n];)n--;for(;1<=l&&0<=n;l--,n--)if(p[l]!==E[n]){if(l!==1||n!==1)do if(l--,n--,0>n||p[l]!==E[n]){var D=`
`+p[l].replace(" at new "," at ");return e.displayName&&D.includes("<anonymous>")&&(D=D.replace("<anonymous>",e.displayName)),D}while(1<=l&&0<=n);break}}}finally{Lo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?qa(a):""}function Ap(e,t){switch(e.tag){case 26:case 27:case 5:return qa(e.type);case 16:return qa("Lazy");case 13:return e.child!==t&&t!==null?qa("Suspense Fallback"):qa("Suspense");case 19:return qa("SuspenseList");case 0:case 15:return Uo(e.type,!1);case 11:return Uo(e.type.render,!1);case 1:return Uo(e.type,!0);case 31:return qa("Activity");case 30:return qa("ViewTransition");default:return""}}function td(e){try{var t="",a=null;do t+=Ap(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var qo=Object.prototype.hasOwnProperty,Go=o.unstable_scheduleCallback,Io=o.unstable_cancelCallback,zp=o.unstable_shouldYield,Dp=o.unstable_requestPaint,jt=o.unstable_now,Op=o.unstable_getCurrentPriorityLevel,ad=o.unstable_ImmediatePriority,ld=o.unstable_UserBlockingPriority,Zi=o.unstable_NormalPriority,Mp=o.unstable_LowPriority,nd=o.unstable_IdlePriority,kp=o.log,_p=o.unstable_setDisableYieldValue,Yn=null,Et=null;function Ga(e){if(typeof kp=="function"&&_p(e),Et&&typeof Et.setStrictMode=="function")try{Et.setStrictMode(Yn,e)}catch{}}var Ct=Math.clz32?Math.clz32:Lp,Hp=Math.log,Bp=Math.LN2;function Lp(e){return e>>>=0,e===0?32:31-(Hp(e)/Bp|0)|0}var $i=256,Fi=262144,Ji=4194304;function vl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Wi(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~i,l!==0?n=vl(l):(s&=f,s!==0?n=vl(s):a||(a=f&~e,a!==0&&(n=vl(a))))):(f=l&~i,f!==0?n=vl(f):s!==0?n=vl(s):a||(a=l&~e,a!==0&&(n=vl(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Kn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function id(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-Ct(a),n=1<<l;t|=e[l],a&=~n}return t}function Up(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rd(){var e=Ji;return Ji<<=1,(Ji&62914560)===0&&(Ji=4194304),e}function Vo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Qn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function qp(e,t,a,l,n,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,p=e.expirationTimes,E=e.hiddenUpdates;for(a=s&~a;0<a;){var D=31-Ct(a),M=1<<D;f[D]=0,p[D]=-1;var S=E[D];if(S!==null)for(E[D]=null,D=0;D<S.length;D++){var A=S[D];A!==null&&(A.lane&=-536870913)}a&=~M}l!==0&&od(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function od(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Ct(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function sd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-Ct(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function cd(e,t){var a=t&-t;return a=(a&42)!==0?1:Yo(a),(a&(e.suspendedLanes|t))!==0?0:a}function Yo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ko(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ud(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:vg(e.type))}function dd(e,t){var a=se.p;try{return se.p=e,t()}finally{se.p=a}}var Na=Math.random().toString(36).slice(2),at="__reactFiber$"+Na,pt="__reactProps$"+Na,Ql="__reactContainer$"+Na,fd="__reactEvents$"+Na,Gp="__reactListeners$"+Na,Ip="__reactHandles$"+Na,hd="__reactResources$"+Na,Xn="__reactMarker$"+Na,Pi="__reactLoad$"+Na;function er(e){delete e[at],delete e[pt],delete e[Gp],delete e[Ip]}function xl(e){var t;if(t=e[at])return t;for(var a=e.parentNode;a;){if(t=a[Ql]||a[at]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Wm(e);e!==null;){if(a=e[at])return a;e=Wm(e)}return t}e=a,a=e.parentNode}return null}function Xl(e){if(e=e[at]||e[Ql]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Zn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Zl(e){var t=e[hd];return t||(t=e[hd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Je(e){e[Xn]=!0}function md(e){e[Pi]=void 0}var gd=new Set,pd={};function bl(e,t){$l(e,t),$l(e+"Capture",t)}function $l(e,t){for(pd[e]=t,e=0;e<t.length;e++)gd.add(t[e])}var Vp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yd={},vd={};function Yp(e){return qo.call(vd,e)?!0:qo.call(yd,e)?!1:Vp.test(e)?vd[e]=!0:(yd[e]=!0,!1)}var Ee=!1;function xd(){var e=Ee;return Ee=!1,e}function tr(e,t,a){if(Yp(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function ar(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ra(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,l)}}function Tt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function bd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Kp(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Qo(e){if(!e._valueTracker){var t=bd(e)?"checked":"value";e._valueTracker=Kp(e,t,""+e[t])}}function wd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=bd(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}var Qp=/[\n"\\]/g;function Lt(e){return e.replace(Qp,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Xo(e,t,a,l,n,i,s,f){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Tt(t)):e.value!==""+Tt(t)&&(e.value=""+Tt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Zo(e,Tt(e.value)):Zo(e,Tt(t)):a!=null?Zo(e,Tt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Tt(f):e.removeAttribute("name")}function Sd(e,t,a,l,n,i,s,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Qo(e);return}a=a!=null?""+Tt(a):"",t=t!=null?""+Tt(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Qo(e)}function Zo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Fl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+Tt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Nd(e,t,a){if(t!=null&&(t=""+Tt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Tt(a):""}function Rd(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(u(92));if(Ce(l)){if(1<l.length)throw Error(u(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=Tt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),Qo(e)}function Jl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Xp=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function jd(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Xp.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Ed(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Ee=!0);for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&(jd(e,n,l),Ee=!0)}else for(var i in t)t.hasOwnProperty(i)&&jd(e,i,t[i])}function $o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$p=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lr(e){return $p.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function sa(){}var Fo=null;function Jo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Wl=null,Pl=null;function Cd(e){var t=Xl(e);if(t&&(e=t.stateNode)){var a=e[pt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Xo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Lt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[pt]||null;if(!n)throw Error(u(90));Xo(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&wd(l)}break e;case"textarea":Nd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Fl(e,!!a.multiple,t,!1)}}}var Wo=!1;function Td(e,t,a){if(Wo)return e(t,a);Wo=!0;try{var l=e(t);return l}finally{if(Wo=!1,(Wl!==null||Pl!==null)&&(lo(),Wl&&(t=Wl,e=Pl,Pl=Wl=null,Cd(t),e)))for(t=0;t<e.length;t++)Cd(e[t])}}function $n(e,t){var a=e.stateNode;if(a===null)return null;var l=a[pt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Po=!1;if(ja)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Po=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{Po=!1}var Ia=null,es=null,nr=null;function Ad(){if(nr)return nr;var e,t=es,a=t.length,l,n="value"in Ia?Ia.value:Ia.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(l=1;l<=s&&t[a-l]===n[i-l];l++);return nr=n.slice(e,1<l?1-l:void 0)}function ir(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function rr(){return!0}function zd(){return!1}function dt(e){function t(a,l,n,i,s){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?rr:zd,this.isPropagationStopped=zd,this}return L(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=rr)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=rr)},persist:function(){},isPersistent:rr}),t}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},or=dt(Va),Jn=L({},Va,{view:0,detail:0}),Fp=dt(Jn),ts,as,Wn,sr=L({},Jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ns,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Wn&&(Wn&&e.type==="mousemove"?(ts=e.screenX-Wn.screenX,as=e.screenY-Wn.screenY):as=ts=0,Wn=e),ts)},movementY:function(e){return"movementY"in e?e.movementY:as}}),Dd=dt(sr),Jp=L({},sr,{dataTransfer:0}),Wp=dt(Jp),Pp=L({},Jn,{relatedTarget:0}),ls=dt(Pp),e0=L({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),t0=dt(e0),a0=L({},Va,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),l0=dt(a0),n0=L({},Va,{data:0}),Od=dt(n0),i0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},r0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},o0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function s0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=o0[e])?!!t[e]:!1}function ns(){return s0}var c0=L({},Jn,{key:function(e){if(e.key){var t=i0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ir(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?r0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ns,charCode:function(e){return e.type==="keypress"?ir(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ir(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),u0=dt(c0),d0=L({},sr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Md=dt(d0),f0=L({},Va,{submitter:0}),h0=dt(f0),m0=L({},Jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ns}),g0=dt(m0),p0=L({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),y0=dt(p0),v0=L({},sr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),x0=dt(v0),b0=L({},Va,{newState:0,oldState:0,source:0}),w0=dt(b0),S0=[9,13,27,32],is=ja&&"CompositionEvent"in window,Pn=null;ja&&"documentMode"in document&&(Pn=document.documentMode);var N0=ja&&"TextEvent"in window&&!Pn,kd=ja&&(!is||Pn&&8<Pn&&11>=Pn),_d=" ",Hd=!1;function Bd(e,t){switch(e){case"keyup":return S0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ld(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var en=!1;function R0(e,t){switch(e){case"compositionend":return Ld(t);case"keypress":return t.which!==32?null:(Hd=!0,_d);case"textInput":return e=t.data,e===_d&&Hd?null:e;default:return null}}function j0(e,t){if(en)return e==="compositionend"||!is&&Bd(e,t)?(e=Ad(),nr=es=Ia=null,en=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return kd&&t.locale!=="ko"?null:t.data;default:return null}}var E0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ud(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!E0[e.type]:t==="textarea"}function qd(e,t,a,l){Wl?Pl?Pl.push(l):Pl=[l]:Wl=l,t=co(t,"onChange"),0<t.length&&(a=new or("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var ei=null,ti=null;function C0(e){Tm(e,0)}function cr(e){var t=Zn(e);if(wd(t))return e}function Gd(e,t){if(e==="change")return t}var Id=!1;if(ja){var rs;if(ja){var os="oninput"in document;if(!os){var Vd=document.createElement("div");Vd.setAttribute("oninput","return;"),os=typeof Vd.oninput=="function"}rs=os}else rs=!1;Id=rs&&(!document.documentMode||9<document.documentMode)}function Yd(){ei&&(ei.detachEvent("onpropertychange",Kd),ti=ei=null)}function Kd(e){if(e.propertyName==="value"&&cr(ti)){var t=[];qd(t,ti,e,Jo(e)),Td(C0,t)}}function T0(e,t,a){e==="focusin"?(Yd(),ei=t,ti=a,ei.attachEvent("onpropertychange",Kd)):e==="focusout"&&Yd()}function A0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return cr(ti)}function z0(e,t){if(e==="click")return cr(t)}function D0(e,t){if(e==="input"||e==="change")return cr(t)}function O0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var At=typeof Object.is=="function"?Object.is:O0;function ai(e,t){if(At(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!qo.call(t,n)||!At(e[n],t[n]))return!1}return!0}function ss(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Qd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xd(e,t){var a=Qd(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Qd(a)}}function Zd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Zd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $d(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ss(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ss(e.document)}return t}function cs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var M0=ja&&"documentMode"in document&&11>=document.documentMode,tn=null,us=null,li=null,ds=!1;function Fd(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ds||tn==null||tn!==ss(l)||(l=tn,"selectionStart"in l&&cs(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),li&&ai(li,l)||(li=l,l=co(us,"onSelect"),0<l.length&&(t=new or("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=tn)))}function wl(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var an={animationend:wl("Animation","AnimationEnd"),animationiteration:wl("Animation","AnimationIteration"),animationstart:wl("Animation","AnimationStart"),transitionrun:wl("Transition","TransitionRun"),transitionstart:wl("Transition","TransitionStart"),transitioncancel:wl("Transition","TransitionCancel"),transitionend:wl("Transition","TransitionEnd")},fs={},Jd={};ja&&(Jd=document.createElement("div").style,"AnimationEvent"in window||(delete an.animationend.animation,delete an.animationiteration.animation,delete an.animationstart.animation),"TransitionEvent"in window||delete an.transitionend.transition);function Sl(e){if(fs[e])return fs[e];if(!an[e])return e;var t=an[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Jd)return fs[e]=t[a];return e}var Wd=Sl("animationend"),Pd=Sl("animationiteration"),ef=Sl("animationstart"),k0=Sl("transitionrun"),_0=Sl("transitionstart"),H0=Sl("transitioncancel"),tf=Sl("transitionend"),af=new Map,hs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hs.push("scrollEnd");function $t(e,t){af.set(e,t),bl(t,[e])}var B0=0;function Ea(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Pt.identifierPrefix;var a=B0++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function lf(e){if(e==null||typeof e=="string")return e;var t=null,a=Nn;if(a!==null)for(var l=0;l<a.length;l++){var n=e[a[l]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function Ca(e,t){return e=lf(e),t=lf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ur=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ut=[],ln=0,ms=0;function dr(){for(var e=ln,t=ms=ln=0;t<e;){var a=Ut[t];Ut[t++]=null;var l=Ut[t];Ut[t++]=null;var n=Ut[t];Ut[t++]=null;var i=Ut[t];if(Ut[t++]=null,l!==null&&n!==null){var s=l.pending;s===null?n.next=n:(n.next=s.next,s.next=n),l.pending=n}i!==0&&nf(a,n,i)}}function fr(e,t,a,l){Ut[ln++]=e,Ut[ln++]=t,Ut[ln++]=a,Ut[ln++]=l,ms|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function gs(e,t,a,l){return fr(e,t,a,l),hr(e)}function Nl(e,t){return fr(e,null,null,t),hr(e)}function nf(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-Ct(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function hr(e){if(50<ji)throw ji=0,ao=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var nn={};function L0(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,t,a,l){return new L0(e,t,a,l)}function ps(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ta(e,t){var a=e.alternate;return a===null?(a=yt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function rf(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function mr(e,t,a,l,n,i){var s=0;if(l=e,typeof l=="function")ps(l)&&(s=1);else if(typeof l=="string")s=fv(e,a,oa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Zt:return e=yt(31,a,t,n),e.elementType=Zt,e.lanes=i,e;case we:return Rl(a.children,n,i,t);case he:s=8,n|=24;break;case Y:return e=yt(12,a,t,n|2),e.elementType=Y,e.lanes=i,e;case te:return e=yt(13,a,t,n),e.elementType=te,e.lanes=i,e;case oe:return e=yt(19,a,t,n),e.elementType=oe,e.lanes=i,e;case wa:case w:return e=n|32,e=yt(30,a,t,e),e.elementType=w,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case be:s=10;break e;case J:s=9;break e;case V:s=11;break e;case _e:s=14;break e;case Ae:s=16,l=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),l=null}return t=yt(s,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function Rl(e,t,a,l){return e=yt(7,e,l,t),e.lanes=a,e}function ys(e,t,a){return e=yt(6,e,null,t),e.lanes=a,e}function of(e){var t=yt(18,null,null,0);return t.stateNode=e,t}function vs(e,t,a){return t=yt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var sf=new WeakMap;function qt(e,t){if(typeof e=="object"&&e!==null){var a=sf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:td(t)},sf.set(e,t),t)}return{value:e,source:t,stack:td(t)}}var rn=[],on=0,gr=null,ni=0,Gt=[],It=0,Ya=null,ca=1,ua="";function Aa(e,t){rn[on++]=ni,rn[on++]=gr,gr=e,ni=t}function cf(e,t,a){Gt[It++]=ca,Gt[It++]=ua,Gt[It++]=Ya,Ya=e;var l=ca;e=ua;var n=32-Ct(l)-1;l&=~(1<<n),a+=1;var i=32-Ct(t)+n;if(30<i){var s=n-n%5;i=(l&(1<<s)-1).toString(32),l>>=s,n-=s,ca=1<<32-Ct(t)+n|a<<n|l,ua=i+e}else ca=1<<i|a<<n|l,ua=e}function pr(e){e.return!==null&&(Aa(e,1),cf(e,1,0))}function xs(e){for(;e===gr;)gr=rn[--on],rn[on]=null,ni=rn[--on],rn[on]=null;for(;e===Ya;)Ya=Gt[--It],Gt[It]=null,ua=Gt[--It],Gt[It]=null,ca=Gt[--It],Gt[It]=null}function uf(e,t){Gt[It++]=ca,Gt[It++]=ua,Gt[It++]=Ya,ca=t.id,ua=t.overflow,Ya=e}var We=null,Le=null,fe=!1,Ka=null,Vt=!1,bs=Error(u(519));function Qa(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ii(qt(t,e)),bs}function df(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[at]=e,t[pt]=l,a){case"dialog":ge("cancel",t),ge("close",t);break;case"iframe":case"object":case"embed":ge("load",t);break;case"video":case"audio":for(a=0;a<Ci.length;a++)ge(Ci[a],t);break;case"source":ge("error",t);break;case"img":case"image":case"link":ge("error",t),ge("load",t);break;case"details":ge("toggle",t);break;case"input":ge("invalid",t),Sd(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ge("invalid",t);break;case"textarea":ge("invalid",t),Rd(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||Om(t.textContent,a)?(l.popover!=null&&(ge("beforetoggle",t),ge("toggle",t)),l.onScroll!=null&&ge("scroll",t),l.onScrollEnd!=null&&ge("scrollend",t),l.onClick!=null&&(t.onclick=sa),t=!0):t=!1,t||Qa(e,!0)}function yr(e){for(We=e.return;We;)switch(We.tag){case 5:case 31:case 13:Vt=!1;return;case 27:case 3:Vt=!0;return;default:We=We.return}}function sn(e){if(e!==We)return!1;if(!fe)return yr(e),fe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Fc(e.type,e.memoizedProps)),a=!a),a&&Le&&Qa(e),yr(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Le=Jm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Le=Jm(e)}else t===27?(t=Le,sl(e.type)?(e=iu,iu=null,Le=e):Le=t):Le=We?Kt(e.stateNode.nextSibling):null;return!0}function jl(){Le=We=null,fe=!1}function ws(){var e=Ka;return e!==null&&(bt===null?bt=e:bt.push.apply(bt,e),Ka=null),e}function ii(e){Ka===null?Ka=[e]:Ka.push(e)}var Ss=ra(null),El=null,za=null;function Xa(e,t,a){Be(Ss,t._currentValue),t._currentValue=a}function Da(e){e._currentValue=Ss.current,tt(Ss)}function vr(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function Ns(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var s=n.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=n;for(var p=0;p<t.length;p++)if(f.context===t[p]){i.lanes|=a,f=i.alternate,f!==null&&(f.lanes|=a),vr(i.return,a,e),l||(s=null);break e}i=f.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(u(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),vr(s,a,e),s=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,s=n.alternate,s!==null&&(s.lanes|=a),vr(n.return,a,e),s=n.child,s=s!==null?s.sibling:null):s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function Cl(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var f=n.type;At(n.pendingProps.value,s.value)||(e!==null?e.push(f):e=[f])}}else if(n===Ki.current){if(s=n.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Mn):e=[Mn])}n=n.return}return e!==null&&Ns(t,e,a,l),t.flags|=262144,e!==null}function xr(e){for(e=e.firstContext;e!==null;){if(!At(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Tl(e){El=e,za=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function lt(e){return ff(El,e)}function br(e,t){return El===null&&Tl(e),ff(e,t)}function ff(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},za===null){if(e===null)throw Error(u(308));za=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else za=za.next=t;return a}var U0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},q0=o.unstable_scheduleCallback,G0=o.unstable_NormalPriority,Qe={$$typeof:be,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Rs(){return{controller:new U0,data:new Map,refCount:0}}function ri(e){e.refCount--,e.refCount===0&&q0(G0,function(){e.controller.abort()})}function hf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];a.indexOf(l)===-1&&a.push(l)}}}var oi=null;function I0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var si=null,js=0,Al=0,cn=null;function V0(e,t){if(si===null){var a=si=[];js=0,Al=Gc(),cn={status:"pending",value:void 0,then:function(l){a.push(l)}}}return js++,t.then(mf,mf),t}function mf(){if(--js===0&&(oi=null,si!==null)){cn!==null&&(cn.status="fulfilled");var e=si;si=null,Al=0,cn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Y0(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var gf=P.S;P.S=function(e,t){if(om=jt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&V0(e,t),oi!==null)for(var a=Cn;a!==null;)hf(a,oi),a=a.next;if(a=e.types,a!==null){for(var l=Cn;l!==null;)hf(l,a),l=l.next;if(Al!==0){l=oi,l===null&&(l=oi=[]);for(var n=0;n<a.length;n++){var i=a[n];l.indexOf(i)===-1&&l.push(i)}}}gf!==null&&gf(e,t)};var zl=ra(null);function Es(){var e=zl.current;return e!==null?e:He.pooledCache}function wr(e,t){t===null?Be(zl,zl.current):Be(zl,t.pool)}function pf(){var e=Es();return e===null?null:{parent:Qe._currentValue,pool:e}}var un=Error(u(460)),Cs=Error(u(474)),Sr=Error(u(542)),Nr={then:function(){}};function yf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(sa,sa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bf(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(sa,sa);else{if(e=He,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bf(e),e}throw Ol=t,un}}function Dl(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ol=a,un):a}}var Ol=null;function xf(){if(Ol===null)throw Error(u(459));var e=Ol;return Ol=null,e}function bf(e){if(e===un||e===Sr)throw Error(u(483))}var dn=null,ci=0;function Rr(e){var t=ci;return ci+=1,dn===null&&(dn=[]),vf(dn,e,t)}function Za(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function jr(e,t){throw t.$$typeof===X?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function wf(e){function t(j,b){if(e){var T=j.deletions;T===null?(j.deletions=[b],j.flags|=16):T.push(b)}}function a(j,b){if(!e)return null;for(;b!==null;)t(j,b),b=b.sibling;return null}function l(j){for(var b=new Map;j!==null;)j.key===null?b.set(j.index,j):b.set(j.key,j),j=j.sibling;return b}function n(j,b){return j=Ta(j,b),j.index=0,j.sibling=null,j}function i(j,b,T){return j.index=T,e?(T=j.alternate,T!==null?(T=T.index,T<b?(j.flags|=2,b):T):(j.flags|=134217730,b)):(j.flags|=1048576,b)}function s(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function f(j,b,T,O){return b===null||b.tag!==6?(b=ys(T,j.mode,O),b.return=j,b):(b=n(b,T),b.return=j,b)}function p(j,b,T,O){var Z=T.type;return Z===we?(j=D(j,b,T.props.children,O,T.key),Za(j,T),j):b!==null&&(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Ae&&Dl(Z)===b.type)?(b=n(b,T.props),Za(b,T),b.return=j,b):(b=mr(T.type,T.key,T.props,null,j.mode,O),Za(b,T),b.return=j,b)}function E(j,b,T,O){return b===null||b.tag!==4||b.stateNode.containerInfo!==T.containerInfo||b.stateNode.implementation!==T.implementation?(b=vs(T,j.mode,O),b.return=j,b):(b=n(b,T.children||[]),b.return=j,b)}function D(j,b,T,O,Z){return b===null||b.tag!==7?(b=Rl(T,j.mode,O,Z),b.return=j,b):(b=n(b,T),b.return=j,b)}function M(j,b,T){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=ys(""+b,j.mode,T),b.return=j,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case $:return T=mr(b.type,b.key,b.props,null,j.mode,T),Za(T,b),T.return=j,T;case F:return b=vs(b,j.mode,T),b.return=j,b;case Ae:return b=Dl(b),M(j,b,T)}if(Ce(b)||le(b))return b=Rl(b,j.mode,T,null),b.return=j,b;if(typeof b.then=="function")return M(j,Rr(b),T);if(b.$$typeof===be)return M(j,br(j,b),T);jr(j,b)}return null}function S(j,b,T,O){var Z=b!==null?b.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return Z!==null?null:f(j,b,""+T,O);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case $:return T.key===Z?p(j,b,T,O):null;case F:return T.key===Z?E(j,b,T,O):null;case Ae:return T=Dl(T),S(j,b,T,O)}if(Ce(T)||le(T))return Z!==null?null:D(j,b,T,O,null);if(typeof T.then=="function")return S(j,b,Rr(T),O);if(T.$$typeof===be)return S(j,b,br(j,T),O);jr(j,T)}return null}function A(j,b,T,O,Z){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return j=j.get(T)||null,f(b,j,""+O,Z);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case $:return j=j.get(O.key===null?T:O.key)||null,p(b,j,O,Z);case F:return j=j.get(O.key===null?T:O.key)||null,E(b,j,O,Z);case Ae:return O=Dl(O),A(j,b,T,O,Z)}if(Ce(O)||le(O))return j=j.get(T)||null,D(b,j,O,Z,null);if(typeof O.then=="function")return A(j,b,T,Rr(O),Z);if(O.$$typeof===be)return A(j,b,T,br(b,O),Z);jr(b,O)}return null}function K(j,b,T,O){for(var Z=null,ye=null,ee=b,re=b=0,$e=null;ee!==null&&re<T.length;re++){ee.index>re?($e=ee,ee=null):$e=ee.sibling;var Se=S(j,ee,T[re],O);if(Se===null){ee===null&&(ee=$e);break}e&&ee&&Se.alternate===null&&t(j,ee),b=i(Se,b,re),ye===null?Z=Se:ye.sibling=Se,ye=Se,ee=$e}if(re===T.length)return a(j,ee),fe&&Aa(j,re),Z;if(ee===null){for(;re<T.length;re++)ee=M(j,T[re],O),ee!==null&&(b=i(ee,b,re),ye===null?Z=ee:ye.sibling=ee,ye=ee);return fe&&Aa(j,re),Z}for(ee=l(ee);re<T.length;re++)$e=A(ee,j,re,T[re],O),$e!==null&&(e&&(Se=$e.alternate,Se!==null&&ee.delete(Se.key===null?re:Se.key)),b=i($e,b,re),ye===null?Z=$e:ye.sibling=$e,ye=$e);return e&&ee.forEach(function(hl){return t(j,hl)}),fe&&Aa(j,re),Z}function W(j,b,T,O){if(T==null)throw Error(u(151));for(var Z=null,ye=null,ee=b,re=b=0,$e=null,Se=T.next();ee!==null&&!Se.done;re++,Se=T.next()){ee.index>re?($e=ee,ee=null):$e=ee.sibling;var hl=S(j,ee,Se.value,O);if(hl===null){ee===null&&(ee=$e);break}e&&ee&&hl.alternate===null&&t(j,ee),b=i(hl,b,re),ye===null?Z=hl:ye.sibling=hl,ye=hl,ee=$e}if(Se.done)return a(j,ee),fe&&Aa(j,re),Z;if(ee===null){for(;!Se.done;re++,Se=T.next())Se=M(j,Se.value,O),Se!==null&&(b=i(Se,b,re),ye===null?Z=Se:ye.sibling=Se,ye=Se);return fe&&Aa(j,re),Z}for(ee=l(ee);!Se.done;re++,Se=T.next())Se=A(ee,j,re,Se.value,O),Se!==null&&(e&&($e=Se.alternate,$e!==null&&ee.delete($e.key===null?re:$e.key)),b=i(Se,b,re),ye===null?Z=Se:ye.sibling=Se,ye=Se);return e&&ee.forEach(function(Rv){return t(j,Rv)}),fe&&Aa(j,re),Z}function de(j,b,T,O){if(typeof T=="object"&&T!==null&&T.type===we&&T.key===null&&T.props.ref===void 0&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case $:e:{for(var Z=T.key;b!==null;){if(b.key===Z){if(Z=T.type,Z===we){if(b.tag===7){a(j,b.sibling),O=n(b,T.props.children),Za(O,T),O.return=j,j=O;break e}}else if(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Ae&&Dl(Z)===b.type){a(j,b.sibling),O=n(b,T.props),Za(O,T),O.return=j,j=O;break e}a(j,b);break}else t(j,b);b=b.sibling}T.type===we?(O=Rl(T.props.children,j.mode,O,T.key),Za(O,T),O.return=j,j=O):(O=mr(T.type,T.key,T.props,null,j.mode,O),Za(O,T),O.return=j,j=O)}return s(j);case F:e:{for(Z=T.key;b!==null;){if(b.key===Z)if(b.tag===4&&b.stateNode.containerInfo===T.containerInfo&&b.stateNode.implementation===T.implementation){a(j,b.sibling),O=n(b,T.children||[]),O.return=j,j=O;break e}else{a(j,b);break}else t(j,b);b=b.sibling}O=vs(T,j.mode,O),O.return=j,j=O}return s(j);case Ae:return T=Dl(T),de(j,b,T,O)}if(Ce(T))return K(j,b,T,O);if(le(T)){if(Z=le(T),typeof Z!="function")throw Error(u(150));return T=Z.call(T),W(j,b,T,O)}if(typeof T.then=="function")return de(j,b,Rr(T),O);if(T.$$typeof===be)return de(j,b,br(j,T),O);jr(j,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,b!==null&&b.tag===6?(a(j,b.sibling),O=n(b,T),O.return=j,j=O):(a(j,b),O=ys(T,j.mode,O),O.return=j,j=O),s(j)):a(j,b)}return function(j,b,T,O){try{ci=0;var Z=de(j,b,T,O);return dn=null,Z}catch(ee){if(ee===un||ee===Sr)throw ee;var ye=yt(29,ee,null,j.mode);return ye.lanes=O,ye.return=j,ye}finally{}}}var Ml=wf(!0),Sf=wf(!1),$a=!1;function Ts(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function As(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Fa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Te&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=hr(e),nf(e,null,a),t}return fr(e,l,t,a),hr(e)}function ui(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,sd(e,a)}}function zs(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Ds=!1;function di(){if(Ds){var e=cn;if(e!==null)throw e}}function fi(e,t,a,l){Ds=!1;var n=e.updateQueue;$a=!1;var i=n.firstBaseUpdate,s=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var p=f,E=p.next;p.next=null,s===null?i=E:s.next=E,s=p;var D=e.alternate;D!==null&&(D=D.updateQueue,f=D.lastBaseUpdate,f!==s&&(f===null?D.firstBaseUpdate=E:f.next=E,D.lastBaseUpdate=p))}if(i!==null){var M=n.baseState;s=0,D=E=p=null,f=i;do{var S=f.lane&-536870913,A=S!==f.lane;if(A?(pe&S)===S:(l&S)===S){S!==0&&S===Al&&(Ds=!0),D!==null&&(D=D.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var K=e,W=f;S=t;var de=a;switch(W.tag){case 1:if(K=W.payload,typeof K=="function"){M=K.call(de,M,S);break e}M=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=W.payload,S=typeof K=="function"?K.call(de,M,S):K,S==null)break e;M=L({},M,S);break e;case 2:$a=!0}}S=f.callback,S!==null&&(e.flags|=64,A&&(e.flags|=8192),A=n.callbacks,A===null?n.callbacks=[S]:A.push(S))}else A={lane:S,tag:f.tag,payload:f.payload,callback:f.callback,next:null},D===null?(E=D=A,p=M):D=D.next=A,s|=S;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;A=f,f=A.next,A.next=null,n.lastBaseUpdate=A,n.shared.pending=null}}while(!0);D===null&&(p=M),n.baseState=p,n.firstBaseUpdate=E,n.lastBaseUpdate=D,i===null&&(n.shared.lanes=0),nl|=s,e.lanes=s,e.memoizedState=M}}function Nf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Rf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Nf(a[e],t)}var Wa=ra(null),Er=ra(0);function jf(e,t){e=Ha,Be(Er,e),Be(Wa,t),Ha=e|t.baseLanes}function Os(){Be(Er,Ha),Be(Wa,Wa.current)}function Ms(){Ha=Er.current,tt(Wa),tt(Er)}var nt=ra(null),ut=null;function Pa(e){var t=e.alternate;Be(it,it.current&1),Be(nt,e),ut===null&&(t===null||Wa.current!==null||t.memoizedState!==null)&&(ut=e)}function ks(e){Be(it,it.current),Be(nt,e),ut===null&&(ut=e)}function Ef(e){e.tag===22?(Be(it,it.current),Be(nt,e),ut===null&&(ut=e)):el()}function el(){Be(it,it.current),Be(nt,nt.current)}function zt(e){tt(nt),ut===e&&(ut=null),tt(it)}var it=ra(0);function hi(e,t){Be(nt,nt.current),Be(it,t)}function _s(e){tt(it),tt(nt),ut===e&&(ut=null)}function Cr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||lu(a)||nu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Oa=0,ue=null,ke=null,Xe=null,Tr=!1,fn=!1,kl=!1,Ar=0,mi=0,hn=null,K0=0;function Ve(){throw Error(u(321))}function Hs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!At(e[a],t[a]))return!1;return!0}function Bs(e,t,a,l,n,i){return Oa=i,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?ch:uh,kl=!1,i=a(l,n),kl=!1,fn&&(i=Tf(t,a,l,n)),Cf(e),i}function Cf(e){P.H=Hr;var t=ke!==null&&ke.next!==null;if(Oa=0,Xe=ke=ue=null,Tr=!1,mi=0,hn=null,t)throw Error(u(300));e===null||Ze||(e=e.dependencies,e!==null&&xr(e)&&(Ze=!0))}function Tf(e,t,a,l){ue=e;var n=0;do{if(fn&&(hn=null),mi=0,fn=!1,25<=n)throw Error(u(301));if(n+=1,Xe=ke=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}P.H=P0,i=t(a,l)}while(fn);return i}function Q0(){var e=P.H,t=e.useState()[0];return t=typeof t.then=="function"?gi(t):t,e=e.useState()[0],(ke!==null?ke.memoizedState:null)!==e&&(ue.flags|=1024),t}function Ls(){var e=Ar!==0;return Ar=0,e}function Us(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function qs(e){if(Tr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Tr=!1}Oa=0,Xe=ke=ue=null,fn=!1,mi=Ar=0,hn=null}function ft(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xe===null?ue.memoizedState=Xe=e:Xe=Xe.next=e,Xe}function Ke(){if(ke===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=ke.next;var t=Xe===null?ue.memoizedState:Xe.next;if(t!==null)Xe=t,ke=e;else{if(e===null)throw ue.alternate===null?Error(u(467)):Error(u(310));ke=e,e={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},Xe===null?ue.memoizedState=Xe=e:Xe=Xe.next=e}return Xe}function zr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gi(e){var t=mi;return mi+=1,hn===null&&(hn=[]),e=vf(hn,e,t),t=ue,(Xe===null?t.memoizedState:Xe.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?ch:uh),e}function Dr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return gi(e);if(e.$$typeof===U)return;if(e.$$typeof===be)return lt(e)}throw Error(u(438,String(e)))}function Gs(e){var t=null,a=ue.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ue.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=zr(),ue.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=yl;return t.index++,a}function Ma(e,t){return typeof t=="function"?t(e):t}function Or(e){var t=Ke();return Is(t,ke,e)}function Is(e,t,a){var l=e.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var s=n.next;n.next=i.next,i.next=s}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var f=s=null,p=null,E=t,D=!1;do{var M=E.lane&-536870913;if(M!==E.lane?(pe&M)===M:(Oa&M)===M){var S=E.revertLane;if(S===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null}),M===Al&&(D=!0);else if((Oa&S)===S){E=E.next,S===Al&&(D=!0);continue}else M={lane:0,revertLane:E.revertLane,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},p===null?(f=p=M,s=i):p=p.next=M,ue.lanes|=S,nl|=S;M=E.action,kl&&a(i,M),i=E.hasEagerState?E.eagerState:a(i,M)}else S={lane:M,revertLane:E.revertLane,gesture:E.gesture,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},p===null?(f=p=S,s=i):p=p.next=S,ue.lanes|=M,nl|=M;E=E.next}while(E!==null&&E!==t);if(p===null?s=i:p.next=f,!At(i,e.memoizedState)&&(Ze=!0,D&&(a=cn,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=p,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Vs(e){var t=Ke(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do i=e(i,s.action),s=s.next;while(s!==n);At(i,t.memoizedState)||(Ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function Af(e,t,a){var l=ue,n=Ke(),i=fe;if(i){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!At((ke||n).memoizedState,a);if(s&&(n.memoizedState=a,Ze=!0),n=n.queue,Qs(Of.bind(null,l,n,e),[e]),e=n.getSnapshot!==t||s||Xe!==null&&(Xe.memoizedState.tag&1)!==0,mn(e?9:8,{destroy:void 0},Df.bind(null,l,n,a,t),null),e){if(l.flags|=2048,He===null)throw Error(u(349));i||(Oa&127)!==0||zf(l,t,a)}return a}function zf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ue.updateQueue,t===null?(t=zr(),ue.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Df(e,t,a,l){t.value=a,t.getSnapshot=l,Mf(t)&&kf(e)}function Of(e,t,a){return a(function(){Mf(t)&&kf(e)})}function Mf(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!At(e,a)}catch{return!0}}function kf(e){var t=Nl(e,2);t!==null&&wt(t,e,2)}function Ys(e){var t=ft();if(typeof e=="function"){var a=e;if(e=a(),kl){Ga(!0);try{a()}finally{Ga(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:e},t}function _f(e,t,a,l){return e.baseState=a,Is(e,ke,typeof l=="function"?l:Ma)}function X0(e,t,a,l,n){if(_r(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};P.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,Hf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Hf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=P.T,s={};s.types=i!==null?i.types:null,P.T=s;try{var f=a(n,l),p=P.S;p!==null&&p(s,f),Bf(e,t,f)}catch(E){Ks(e,t,E)}finally{i!==null&&s.types!==null&&(i.types=s.types),P.T=i}}else try{i=a(n,l),Bf(e,t,i)}catch(E){Ks(e,t,E)}}function Bf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Lf(e,t,l)},function(l){return Ks(e,t,l)}):Lf(e,t,a)}function Lf(e,t,a){t.status="fulfilled",t.value=a,Uf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Hf(e,a)))}function Ks(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,Uf(t),t=t.next;while(t!==l)}e.action=null}function Uf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function qf(e,t){return t}function Gf(e,t){if(fe){var a=He.formState;if(a!==null){e:{var l=ue;if(fe){if(Le){t:{for(var n=Le,i=Vt;n.nodeType!==8;){if(!i){n=null;break t}if(n=Kt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Le=Kt(n.nextSibling),l=n.data==="F!";break e}}Qa(l)}l=!1}l&&(t=a[0])}}return a=ft(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qf,lastRenderedState:t},a.queue=l,a=rh.bind(null,ue,l),l.dispatch=a,l=Ys(!1),i=Js.bind(null,ue,!1,l.queue),l=ft(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=X0.bind(null,ue,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function If(e){var t=Ke();return Vf(t,ke,e)}function Vf(e,t,a){if(t=Is(e,t,qf)[0],e=Or(Ma)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=gi(t)}catch(s){throw s===un?Sr:s}else l=t;t=Ke();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ue.flags|=2048,mn(9,{destroy:void 0},Z0.bind(null,n,a),null)),[l,i,e]}function Z0(e,t){e.action=t}function Yf(e){var t=Ke(),a=ke;if(a!==null)return Vf(t,a,e);Ke(),t=t.memoizedState,a=Ke();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function mn(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ue.updateQueue,t===null&&(t=zr(),ue.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Kf(){return Ke().memoizedState}function Mr(e,t,a,l){var n=ft();ue.flags|=e,n.memoizedState=mn(1|t,{destroy:void 0},a,l===void 0?null:l)}function kr(e,t,a,l){var n=Ke();l=l===void 0?null:l;var i=n.memoizedState.inst;ke!==null&&l!==null&&Hs(l,ke.memoizedState.deps)?n.memoizedState=mn(t,i,a,l):(ue.flags|=e,n.memoizedState=mn(1|t,i,a,l))}function Qf(e,t){Mr(8390656,8,e,t)}function Qs(e,t){kr(2048,8,e,t)}function $0(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=zr(),ue.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Xf(e){var t=Ke().memoizedState;return $0({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Zf(e,t){return kr(4,2,e,t)}function $f(e,t){return kr(4,4,e,t)}function Ff(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Jf(e,t,a){a=a!=null?a.concat([e]):null,kr(4,4,Ff.bind(null,t,e),a)}function Xs(){}function Wf(e,t){var a=Ke();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Hs(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Pf(e,t){var a=Ke();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Hs(t,l[1]))return l[0];if(l=e(),kl){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[l,t],l}function Zs(e,t,a){return a===void 0||(Oa&1073741824)!==0&&(pe&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=cm(),ue.lanes|=e,nl|=e,a)}function eh(e,t,a,l){return At(a,t)?a:Wa.current!==null?(e=Zs(e,a,l),At(e,t)||(Ze=!0),e):(Oa&106)===0||(Oa&1073741824)!==0&&(pe&261930)===0?(Ze=!0,e.memoizedState=a):(e=cm(),ue.lanes|=e,nl|=e,t)}function th(e,t,a,l,n){var i=se.p;se.p=i!==0&&8>i?i:8;var s=P.T,f={};f.types=s!==null?s.types:null,P.T=f,Js(e,!1,t,a);try{var p=n(),E=P.S;if(E!==null&&E(f,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var D=Y0(p,l);pi(e,t,D,kt(e))}else pi(e,t,l,kt(e))}catch(M){pi(e,t,{then:function(){},status:"rejected",reason:M},kt())}finally{se.p=i,s!==null&&f.types!==null&&(s.types=f.types),P.T=s}}function F0(){}function $s(e,t,a,l){if(e.tag!==5)throw Error(u(476));var n=ah(e).queue;th(e,n,t,Sa,a===null?F0:function(){return lh(e),a(l)})}function ah(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Sa,baseState:Sa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:Sa},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function lh(e){var t=ah(e);t.next===null&&(t=e.alternate.memoizedState),pi(e,t.next.queue,{},kt())}function Fs(){return lt(Mn)}function nh(){return Ke().memoizedState}function ih(){return Ke().memoizedState}function J0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=kt();e=Fa(a);var l=Ja(t,e,a);l!==null&&(wt(l,t,a),ui(l,t,a)),t={cache:Rs()},e.payload=t;return}t=t.return}}function W0(e,t,a){var l=kt();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},_r(e)?oh(t,a):(a=gs(e,t,a,l),a!==null&&(wt(a,e,l),sh(a,t,l)))}function rh(e,t,a){var l=kt();pi(e,t,a,l)}function pi(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(_r(e))oh(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,f=i(s,a);if(n.hasEagerState=!0,n.eagerState=f,At(f,s))return fr(e,t,n,0),He===null&&dr(),!1}catch{}finally{}if(a=gs(e,t,n,l),a!==null)return wt(a,e,l),sh(a,t,l),!0}return!1}function Js(e,t,a,l){if(l={lane:2,revertLane:Gc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},_r(e)){if(t)throw Error(u(479))}else t=gs(e,a,l,2),t!==null&&wt(t,e,2)}function _r(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function oh(e,t){fn=Tr=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function sh(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,sd(e,a)}}var Hr={readContext:lt,use:Dr,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useLayoutEffect:Ve,useInsertionEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useSyncExternalStore:Ve,useId:Ve,useHostTransitionStatus:Ve,useFormState:Ve,useActionState:Ve,useOptimistic:Ve,useMemoCache:Ve,useCacheRefresh:Ve,useEffectEvent:Ve},ch={readContext:lt,use:Dr,useCallback:function(e,t){return ft().memoizedState=[e,t===void 0?null:t],e},useContext:lt,useEffect:Qf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Mr(4194308,4,Ff.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Mr(4194308,4,e,t)},useInsertionEffect:function(e,t){Mr(4,2,e,t)},useMemo:function(e,t){var a=ft();t=t===void 0?null:t;var l=e();if(kl){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=ft();if(a!==void 0){var n=a(t);if(kl){Ga(!0);try{a(t)}finally{Ga(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=W0.bind(null,ue,e),[l.memoizedState,e]},useRef:function(e){var t=ft();return e={current:e},t.memoizedState=e},useState:function(e){e=Ys(e);var t=e.queue,a=rh.bind(null,ue,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Xs,useDeferredValue:function(e,t){var a=ft();return Zs(a,e,t)},useTransition:function(){var e=Ys(!1);return e=th.bind(null,ue,e.queue,!0,!1),ft().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ue,n=ft();if(fe){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),He===null)throw Error(u(349));(pe&127)!==0||zf(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,Qf(Of.bind(null,l,i,e),[e]),l.flags|=2048,mn(9,{destroy:void 0},Df.bind(null,l,i,a,t),null),a},useId:function(){var e=ft(),t=He.identifierPrefix;if(fe){var a=ua,l=ca;a=(l&~(1<<32-Ct(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Ar++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=K0++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Fs,useFormState:Gf,useActionState:Gf,useOptimistic:function(e){var t=ft();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Js.bind(null,ue,!0,a),a.dispatch=t,[e,t]},useMemoCache:Gs,useCacheRefresh:function(){return ft().memoizedState=J0.bind(null,ue)},useEffectEvent:function(e){var t=ft(),a={impl:e};return t.memoizedState=a,function(){if((Te&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},uh={readContext:lt,use:Dr,useCallback:Wf,useContext:lt,useEffect:Qs,useImperativeHandle:Jf,useInsertionEffect:Zf,useLayoutEffect:$f,useMemo:Pf,useReducer:Or,useRef:Kf,useState:function(){return Or(Ma)},useDebugValue:Xs,useDeferredValue:function(e,t){var a=Ke();return eh(a,ke.memoizedState,e,t)},useTransition:function(){var e=Or(Ma)[0],t=Ke().memoizedState;return[typeof e=="boolean"?e:gi(e),t]},useSyncExternalStore:Af,useId:nh,useHostTransitionStatus:Fs,useFormState:If,useActionState:If,useOptimistic:function(e,t){var a=Ke();return _f(a,ke,e,t)},useMemoCache:Gs,useCacheRefresh:ih,useEffectEvent:Xf},P0={readContext:lt,use:Dr,useCallback:Wf,useContext:lt,useEffect:Qs,useImperativeHandle:Jf,useInsertionEffect:Zf,useLayoutEffect:$f,useMemo:Pf,useReducer:Vs,useRef:Kf,useState:function(){return Vs(Ma)},useDebugValue:Xs,useDeferredValue:function(e,t){var a=Ke();return ke===null?Zs(a,e,t):eh(a,ke.memoizedState,e,t)},useTransition:function(){var e=Vs(Ma)[0],t=Ke().memoizedState;return[typeof e=="boolean"?e:gi(e),t]},useSyncExternalStore:Af,useId:nh,useHostTransitionStatus:Fs,useFormState:Yf,useActionState:Yf,useOptimistic:function(e,t){var a=Ke();return ke!==null?_f(a,ke,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Gs,useCacheRefresh:ih,useEffectEvent:Xf};function Ws(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:L({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Ps={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=kt(),n=Fa(l);n.payload=t,a!=null&&(n.callback=a),t=Ja(e,n,l),t!==null&&(wt(t,e,l),ui(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=kt(),n=Fa(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Ja(e,n,l),t!==null&&(wt(t,e,l),ui(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=kt(),l=Fa(a);l.tag=2,t!=null&&(l.callback=t),t=Ja(e,l,a),t!==null&&(wt(t,e,a),ui(t,e,a))}};function dh(e,t,a,l,n,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,s):t.prototype&&t.prototype.isPureReactComponent?!ai(a,l)||!ai(n,i):!0}function fh(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Ps.enqueueReplaceState(t,t.state,null)}function _l(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=L({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function hh(e){ur(e)}function mh(e){console.error(e)}function gh(e){ur(e)}function Br(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function ph(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function ec(e,t,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){Br(e,t)},a}function yh(e){return e=Fa(e),e.tag=3,e}function vh(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){ph(t,a,l)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){ph(t,a,l),typeof n!="function"&&(il===null?il=new Set([this]):il.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function ey(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Cl(t,a,n,!0),a=nt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ut===null?no():a.alternate===null&&Ye===0&&(Ye=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Nr?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Lc(e,l,n)),!1;case 22:return a.flags|=65536,l===Nr?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Lc(e,l,n)),!1}throw Error(u(435,a.tag))}return Lc(e,l,n),no(),!1}if(fe)return t=nt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==bs&&(e=Error(u(422),{cause:l}),ii(qt(e,a)))):(l!==bs&&(t=Error(u(423),{cause:l}),ii(qt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=qt(l,a),n=ec(e.stateNode,l,n),zs(e,n),Ye!==4&&(Ye=2)),!1;var i=Error(u(520),{cause:l});if(i=qt(i,a),Ri===null?Ri=[i]:Ri.push(i),Ye!==4&&(Ye=2),t===null)return!0;l=qt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=ec(a.stateNode,l,e),zs(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(il===null||!il.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=yh(n),vh(n,e,a,l),zs(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var tc=Error(u(461)),Ze=!1;function Fe(e,t,a,l){t.child=e===null?Sf(t,null,a,l):Ml(t,e.child,a,l)}function xh(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var s={};for(var f in l)f!=="ref"&&(s[f]=l[f])}else s=l;return Tl(t),l=Bs(e,t,a,s,i,n),f=Ls(),e!==null&&!Ze?(Us(e,t,n),ka(e,t,n)):(fe&&f&&pr(t),t.flags|=1,Fe(e,t,l,n),t.child)}function bh(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!ps(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,wh(e,t,i,l,n)):(e=mr(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!cc(e,n)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:ai,a(s,l)&&e.ref===t.ref)return ka(e,t,n)}return t.flags|=1,e=Ta(i,l),e.ref=t.ref,e.return=t,t.child=e}function wh(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(ai(i,l)&&e.ref===t.ref)if(Ze=!1,t.pendingProps=l=i,cc(e,n))(e.flags&131072)!==0&&(Ze=!0);else return t.lanes=e.lanes,ka(e,t,n)}return ac(e,t,a,l,n)}function Sh(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return Nh(e,t,i,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&wr(t,i!==null?i.cachePool:null),i!==null?jf(t,i):Os(),Ef(t);else return l=t.lanes=536870912,Nh(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(wr(t,i.cachePool),jf(t,i),el(),t.memoizedState=null):(e!==null&&wr(t,null),Os(),el());return Fe(e,t,n,a),t.child}function yi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Nh(e,t,a,l,n){var i=Es();return i=i===null?null:{parent:Qe._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&wr(t,null),Os(),Ef(t),e!==null&&Cl(e,t,l,!0),t.childLanes=n,null}function Lr(e,t){return t=Ur({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Rh(e,t,a){return Ml(t,e.child,null,a),e=Lr(t,t.pendingProps),e.flags|=2,zt(t),t.memoizedState=null,e}function ty(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(fe){if(l.mode==="hidden")return e=Lr(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},yi(null,e);if(ks(t),(e=Le)?(e=Fm(e,Vt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:ca,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=of(e),a.return=t,t.child=a,We=t,Le=null)):e=null,e===null)throw Qa(t);return t.lanes=536870912,null}return Lr(t,l)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(ks(t),n)if(t.flags&256)t.flags&=-257,t=Rh(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Ze||Cl(e,t,a,!1),n=(a&e.childLanes)!==0,Ze||n){if(Wa.current===null){if(l=He,l!==null&&(s=cd(l,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,Nl(e,s),wt(l,e,s),tc;no()}t=Rh(e,t,a)}else e=i.treeContext,Le=Kt(s.nextSibling),We=t,fe=!0,Ka=null,Vt=!1,e!==null&&uf(t,e),t=Lr(t,l),t.flags|=134221824;return t}return e=Ta(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function gn(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function ac(e,t,a,l,n){return Tl(t),a=Bs(e,t,a,l,void 0,n),l=Ls(),e!==null&&!Ze?(Us(e,t,n),ka(e,t,n)):(fe&&l&&pr(t),t.flags|=1,Fe(e,t,a,n),t.child)}function jh(e,t,a,l,n,i){return Tl(t),t.updateQueue=null,a=Tf(t,l,a,n),Cf(e),l=Ls(),e!==null&&!Ze?(Us(e,t,i),ka(e,t,i)):(fe&&l&&pr(t),t.flags|=1,Fe(e,t,a,i),t.child)}function Eh(e,t,a,l,n){if(Tl(t),t.stateNode===null){var i=nn,s=a.contextType;typeof s=="object"&&s!==null&&(i=lt(s)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ps,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Ts(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?lt(s):nn,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Ws(t,a,s,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Ps.enqueueReplaceState(i,i.state,null),fi(t,l,i,n),di(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var f=t.memoizedProps,p=_l(a,f);i.props=p;var E=i.context,D=a.contextType;s=nn,typeof D=="object"&&D!==null&&(s=lt(D));var M=a.getDerivedStateFromProps;D=typeof M=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,D||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||E!==s)&&fh(t,i,l,s),$a=!1;var S=t.memoizedState;i.state=S,fi(t,l,i,n),di(),E=t.memoizedState,f||S!==E||$a?(typeof M=="function"&&(Ws(t,a,M,l),E=t.memoizedState),(p=$a||dh(t,a,p,l,S,E,s))?(D||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=E),i.props=l,i.state=E,i.context=s,l=p):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,As(e,t),s=t.memoizedProps,D=_l(a,s),i.props=D,M=t.pendingProps,S=i.context,E=a.contextType,p=nn,typeof E=="object"&&E!==null&&(p=lt(E)),f=a.getDerivedStateFromProps,(E=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==M||S!==p)&&fh(t,i,l,p),$a=!1,S=t.memoizedState,i.state=S,fi(t,l,i,n),di();var A=t.memoizedState;s!==M||S!==A||$a||e!==null&&e.dependencies!==null&&xr(e.dependencies)?(typeof f=="function"&&(Ws(t,a,f,l),A=t.memoizedState),(D=$a||dh(t,a,D,l,S,A,p)||e!==null&&e.dependencies!==null&&xr(e.dependencies))?(E||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,A,p),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,A,p)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=A),i.props=l,i.state=A,i.context=p,l=D):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,gn(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=Ml(t,e.child,null,n),t.child=Ml(t,null,a,n)):Fe(e,t,a,n),t.memoizedState=i.state,e=t.child):e=ka(e,t,n),e}function Ch(e,t,a,l){return jl(),t.flags|=256,Fe(e,t,a,l),t.child}var lc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nc(e){return{baseLanes:e,cachePool:pf()}}function ic(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Mt),e}function Th(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(it.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(n?Pa(t):el(),(e=Le)?(e=Fm(e,Vt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:ca,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=of(e),a.return=t,t.child=a,We=t,Le=null)):e=null,e===null)throw Qa(t);return nu(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,n?(el(),n=t.mode,i=Ur({mode:"hidden",children:i},n),l=Rl(l,n,a,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=nc(a),l.childLanes=ic(e,s,a),t.memoizedState=lc,yi(null,l)):(Pa(t),rc(t,i))}var f=e.memoizedState;if(f!==null){var p=f.dehydrated;if(p!==null)return ay(e,t,i,s,l,p,f,a)}return n?(el(),n=l.fallback,i=t.mode,f=e.child,p=f.sibling,l=Ta(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,p!==null?n=Ta(p,n):(n=Rl(n,i,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,yi(null,l),l=t.child,n=e.child.memoizedState,n===null?n=nc(a):(i=n.cachePool,i!==null?(f=Qe._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=pf(),n={baseLanes:n.baseLanes|a,cachePool:i}),l.memoizedState=n,l.childLanes=ic(e,s,a),t.memoizedState=lc,yi(e.child,l)):(Pa(t),a=e.child,e=a.sibling,a=Ta(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function rc(e,t){return t=Ur({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ur(e,t){return e=yt(22,e,null,t),e.lanes=0,e}function qr(e,t,a){return Ml(t,e.child,null,a),e=rc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ay(e,t,a,l,n,i,s,f){if(a)return t.flags&256?(Pa(t),t.flags&=-257,qr(e,t,f)):t.memoizedState!==null?(el(),t.child=e.child,t.flags|=128,null):(el(),i=n.fallback,s=t.mode,n=Ur({mode:"visible",children:n.children},s),i=Rl(i,s,f,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,Ml(t,e.child,null,f),n=t.child,n.memoizedState=nc(f),n.childLanes=ic(e,l,f),t.memoizedState=lc,yi(null,n));if(Pa(t),nu(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var p=l.dgst;return l=p,l!==""&&(n=Error(u(419)),n.stack="",n.digest=l,ii({value:n,source:null,stack:null})),qr(e,t,f)}if(Ze||Cl(e,t,f,!1),l=(f&e.childLanes)!==0,Ze||l){if(Wa.current!==null)return qr(e,t,f);if(l=He,l!==null&&(n=cd(l,f),n!==0&&n!==s.retryLane))throw s.retryLane=n,Nl(e,n),wt(l,e,n),tc;return lu(i)||no(),qr(e,t,f)}return lu(i)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Le=Kt(i.nextSibling),We=t,fe=!0,Ka=null,Vt=!1,e!==null&&uf(t,e),t=rc(t,n.children),t.flags|=134221824,t)}function Ah(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),vr(e.return,t,a)}function zh(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Cr(a)===null&&(t=e),e=e.sibling}return t}function Gr(e,t,a,l,n,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=l,s.tail=a,s.tailMode=n,s.treeForkCount=i)}function oc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function sc(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var s=it.current;if(t.flags&128)return hi(t,s),null;var f=(s&2)!==0;if(f?(s=s&1|2,t.flags|=128):s&=1,hi(t,s),n==="backwards"&&e!==null?(oc(e),Fe(e,t,l,a),oc(e)):Fe(e,t,l,a),l=fe?ni:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ah(e,a,t);else if(e.tag===19)Ah(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=zh(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,oc(t)),Gr(t,!0,n,null,i,l);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Cr(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Gr(t,!0,a,null,i,l);break;case"together":Gr(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:a=zh(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Gr(t,!1,n,a,i,l)}return t.child}function Dh(e,t,a){var l=t.pendingProps;return Xa(t,t.type,l.value),Fe(e,t,l.children,a),t.child}function ka(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),nl|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Cl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Ta(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ta(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function cc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&xr(e)))}function ly(e,t,a){switch(t.tag){case 3:Qi(t,t.stateNode.containerInfo),Xa(t,Qe,e.memoizedState.cache),jl();break;case 27:case 5:Ho(t);break;case 4:Qi(t,t.stateNode.containerInfo);break;case 10:Xa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ks(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Pa(t),t.flags|=128,null;l=Cl(e,t,a,!1);var n=t.child.childLanes;return l||(a&n)!==0?Th(e,t,a):(Pa(t),e=ka(e,t,a),e!==null?e.sibling:null)}Pa(t);break;case 19:if(t.flags&128)return sc(e,t,a);if(n=(e.flags&128)!==0,l=(a&t.childLanes)!==0,l||(Cl(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return sc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),hi(t,it.current),l)break;return null;case 22:return t.lanes=0,Sh(e,t,a,t.pendingProps);case 24:Xa(t,Qe,e.memoizedState.cache)}return ka(e,t,a)}function Oh(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ze=!0;else{if(!cc(e,a)&&(t.flags&128)===0)return Ze=!1,ly(e,t,a);Ze=(e.flags&131072)!==0}else Ze=!1,fe&&(t.flags&1048576)!==0&&cf(t,ni,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Dl(t.elementType),t.type=e,typeof e=="function")ps(e)?(l=_l(e,l),t.tag=1,t=Eh(null,t,e,l,a)):(t.tag=0,t=ac(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===V){t.tag=11,t=xh(null,t,e,l,a);break e}else if(n===_e){t.tag=14,t=bh(null,t,e,l,a);break e}else if(n===be){t.tag=10,t.type=e,t=Dh(null,t,a);break e}}throw t=je(e)||e,Error(u(306,t,""))}}return t;case 0:return ac(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=_l(l,t.pendingProps),Eh(e,t,l,n,a);case 3:e:{if(Qi(t,t.stateNode.containerInfo),e===null)throw Error(u(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,As(e,t),fi(t,l,null,a);var s=t.memoizedState;if(l=s.cache,Xa(t,Qe,l),l!==i.cache&&Ns(t,[Qe],a,!0),di(),l=s.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Ch(e,t,l,a);break e}else if(l!==n){n=qt(Error(u(424)),t),ii(n),t=Ch(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Le=Kt(e.firstChild),We=t,fe=!0,Ka=null,Vt=!0,a=Sf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(jl(),l===n){t=ka(e,t,a);break e}Fe(e,t,l,a)}t=t.child}return t;case 26:return gn(e,t),e===null?(a=lg(t.type,null,t.pendingProps,null))?t.memoizedState=a:fe||(t.stateNode=Hm(t.type,t.pendingProps,Ua.current,t)):t.memoizedState=lg(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ho(t),e===null&&fe&&(l=t.stateNode=Pm(t.type,t.pendingProps,Ua.current),We=t,Vt=!0,n=Le,sl(t.type)?(iu=n,Le=Kt(l.firstChild)):Le=n),Fe(e,t,t.pendingProps.children,a),gn(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((n=l=Le)&&(l=Jy(l,t.type,t.pendingProps,Vt),l!==null?(t.stateNode=l,We=t,Le=Kt(l.firstChild),Vt=!1,n=!0):n=!1),n||Qa(t)),Ho(t),n=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,l=i.children,Fc(n,i)?l=null:s!==null&&Fc(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Bs(e,t,Q0,null,null,a),Mn._currentValue=n),gn(e,t),Fe(e,t,l,a),t.child;case 6:return e===null&&fe&&((e=a=Le)&&(a=Wy(a,t.pendingProps,Vt),a!==null?(t.stateNode=a,We=t,Le=null,e=!0):e=!1),e||Qa(t)),null;case 13:return Th(e,t,a);case 4:return Qi(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Ml(t,null,l,a):Fe(e,t,l,a),t.child;case 11:return xh(e,t,t.type,t.pendingProps,a);case 7:return l=t.pendingProps,gn(e,t),Fe(e,t,l,a),t.child;case 8:return Fe(e,t,t.pendingProps.children,a),t.child;case 12:return Fe(e,t,t.pendingProps.children,a),t.child;case 10:return Dh(e,t,a);case 9:return n=t.type._context,l=t.pendingProps.children,Tl(t),n=lt(n),l=l(n),t.flags|=1,Fe(e,t,l,a),t.child;case 14:return bh(e,t,t.type,t.pendingProps,a);case 15:return wh(e,t,t.type,t.pendingProps,a);case 19:return sc(e,t,a);case 31:return ty(e,t,a);case 22:return Sh(e,t,a,t.pendingProps);case 24:return Tl(t),l=lt(Qe),e===null?(n=Es(),n===null&&(n=He,i=Rs(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},Ts(t),Xa(t,Qe,n)):((e.lanes&a)!==0&&(As(e,t),fi(t,null,null,a),di()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Xa(t,Qe,l)):(l=i.cache,Xa(t,Qe,l),l!==n.cache&&Ns(t,[Qe],a,!0))),Fe(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:fe&&pr(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:gn(e,t),Fe(e,t,l.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function _a(e){e.flags|=4}function uc(e,t,a,l,n){var i;if((i=(e.mode&32)!==0)&&(i=a===null?og(t,l):og(t,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(hm())e.flags|=8192;else throw Ol=Nr,Cs}else e.flags&=-16777217}function Mh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!sg(t))if(hm())e.flags|=8192;else throw Ol=Nr,Cs}function Ir(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?rd():536870912,e.lanes|=t,bn|=t)}function vi(e,t){if(!fe)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function ny(e,t,a){var l=t.pendingProps;switch(xs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Da(Qe),Kl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(sn(t)?_a(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ws())),Ue(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(_a(t),i!==null?(Ue(t),Mh(t,i)):(Ue(t),uc(t,n,null,l,a))):i?i!==e.memoizedState?(_a(t),Ue(t),Mh(t,i)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&_a(t),Ue(t),uc(t,n,e,l,a)),null;case 27:if(Xi(t),a=Ua.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&_a(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return Ue(t),t.subtreeFlags&=-33554433,null}e=oa.current,sn(t)?df(t):(e=Pm(n,l,a),t.stateNode=e,_a(t))}return Ue(t),t.subtreeFlags&=-33554433,null;case 5:if(Xi(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&_a(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return Ue(t),t.subtreeFlags&=-33554433,null}if(i=oa.current,sn(t))df(t);else{var s=Ai(Ua.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?s.createElement("select",{is:l.is}):s.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?s.createElement(n,{is:l.is}):s.createElement(n)}}i[at]=t,i[pt]=l;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(ot(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&_a(t)}}return Ue(t),t.subtreeFlags&=-33554433,uc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&_a(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(u(166));if(e=Ua.current,sn(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=We,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[at]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Om(e.nodeValue,a)),e||Qa(t,!0)}else e=Ai(e).createTextNode(l),e[at]=t,t.stateNode=e}return Ue(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=sn(t),a!==null){if(e===null){if(!l)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[at]=t}else jl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else a=ws(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(zt(t),t):(zt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Ue(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=sn(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[at]=t}else jl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),n=!1}else n=ws(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(zt(t),t):(zt(t),null)}return zt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Ir(t,t.updateQueue),Ue(t),null);case 4:return Kl(),e===null&&Kc(t.stateNode.containerInfo),t.flags|=67108864,Ue(t),null;case 10:return Da(t.type),Ue(t),null;case 19:if(_s(t),l=t.memoizedState,l===null)return Ue(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)vi(l,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Cr(e),i!==null){for(t.flags|=128,vi(l,!1),e=i.updateQueue,t.updateQueue=e,Ir(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)rf(a,e),a=a.sibling;return hi(t,it.current&1|2),fe&&Aa(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&jt()>eo&&(t.flags|=128,n=!0,vi(l,!1),t.lanes=4194304)}else{if(!n)if(e=Cr(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Ir(t,e),vi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!fe)return Ue(t),null}else 2*jt()-l.renderingStartTime>eo&&a!==536870912&&(t.flags|=128,n=!0,vi(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=jt(),e.sibling=null,i=it.current,i=n?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||fe?hi(t,i):(a=i,Be(nt,t),Be(it,a),ut===null&&(ut=t)),fe&&Aa(t,l.treeForkCount),e}return Ue(t),null;case 22:case 23:return zt(t),Ms(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),a=t.updateQueue,a!==null&&Ir(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&tt(zl),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Da(Qe),Ue(t),null;case 25:return null;case 30:return t.flags|=33554432,Ue(t),null}throw Error(u(156,t.tag))}function iy(e,t){switch(xs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Da(Qe),Kl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xi(t),null;case 31:if(t.memoizedState!==null){if(zt(t),t.alternate===null)throw Error(u(340));jl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));jl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _s(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Kl(),null;case 10:return Da(t.type),null;case 22:case 23:return zt(t),Ms(),e!==null&&tt(zl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Da(Qe),null;case 25:return null;default:return null}}function kh(e,t){switch(xs(t),t.tag){case 3:Da(Qe),Kl();break;case 26:case 27:case 5:Xi(t);break;case 4:Kl();break;case 31:t.memoizedState!==null&&zt(t);break;case 13:zt(t);break;case 19:_s(t);break;case 10:Da(t.type);break;case 22:case 23:zt(t),Ms(),e!==null&&tt(zl);break;case 24:Da(Qe)}}function xi(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,s=a.inst;l=i(),s.destroy=l}a=a.next}while(a!==n)}}catch(f){Oe(t,t.return,f)}}function tl(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var s=l.inst,f=s.destroy;if(f!==void 0){s.destroy=void 0,n=t;var p=a,E=f;try{E()}catch(D){Oe(n,p,D)}}}l=l.next}while(l!==i)}}catch(D){Oe(t,t.return,D)}}function _h(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Rf(t,a)}catch(l){Oe(e,e.return,l)}}}function Hh(e,t,a){a.props=_l(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){Oe(e,t,l)}}function da(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,i=Ea(e.memoizedProps,n);(n.ref===null||n.ref.name!==i)&&(n.ref=Vm(i)),l=n.ref;break;case 7:if(e.stateNode===null){var s=new _t(e);g(e.child,!1,$y,s,void 0,void 0),e.stateNode=s}l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(f){Oe(e,t,f)}}function rt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Oe(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Oe(e,t,n)}else a.current=null}function Vr(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)$m(e.stateNode,t[a])}function Bh(e){for(var t=e.return;t!==null&&(fc(t)&&$m(e.stateNode,t.stateNode),!dc(t));)t=t.return}function bi(e){for(var t=e.return;t!==null&&(fc(t)&&Fy(e.stateNode,t.stateNode),!dc(t));)t=t.return}function dc(e){return e.tag===5||e.tag===3||e.tag===27}function fc(e){return e&&e.tag===7&&e.stateNode!==null}function hc(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Oe(e,e.return,n)}}function mc(e,t,a){try{var l=e.stateNode;Dy(l,e.type,a,t),l[pt]=t}catch(n){Oe(e,e.return,n)}}function Lh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&sl(e.type)||e.tag===4}function gc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&sl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pc(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=sa)),Vr(e,l),Ee=!0;else if(n!==4&&(n===27&&(Vr(e,l),l=null,sl(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(pc(e,t,a,l),e=e.sibling;e!==null;)pc(e,t,a,l),e=e.sibling}function Yr(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),Vr(e,l),Ee=!0;else if(n!==4&&(n===27&&(Vr(e,l),l=null,sl(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Yr(e,t,a,l),e=e.sibling;e!==null;)Yr(e,t,a,l),e=e.sibling}function Uh(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ot(t,l,a),t[at]=e,t[pt]=a}catch(i){Oe(e,e.return,i)}}var Kr=!1,Dt=null;function qh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Kr=!0)}var fa=null;function Gh(){var e=fa;return fa=null,e}var vt=0;function pn(e,t,a,l,n){return vt=0,Ih(e.child,t,a,l,n)}function Ih(e,t,a,l,n){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(l!==null){var f=Pc(s);l.push(f),f.view&&(i=!0)}else i||Pc(s).view&&(i=!0);Kr=!0,Gm(s,vt===0?t:t+"_"+vt,a),vt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ih(e.child,t,a,l,n)&&(i=!0));e=e.sibling}return i}function ha(e,t){for(;e!==null;)e.tag===5?Im(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ha(e.child,t)),e=e.sibling}function Qr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Qr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=Ca(t.default,t.share),t!=="none"&&(pn(e,a,t,null,!1)||ha(e.child,!1))}e=e.sibling}}function yc(e,t){if(e.tag===30){var a=e.stateNode,l=e.memoizedProps,n=Ea(l,a),i=Ca(l.default,a.paired?l.share:l.enter);i!=="none"?pn(e,n,i,null,!1)?(Qr(e),a.paired||t||Rn(e,l.onEnter)):ha(e.child,!1):Qr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yc(e,t),e=e.sibling;else Qr(e)}function vc(e){if(Dt!==null&&Dt.size!==0){var t=Dt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=t.get(l);if(n!==void 0){var i=Ca(a.default,a.share);if(i!=="none"&&(pn(e,l,i,null,!1)?(i=e.stateNode,n.paired=i,i.paired=n,Rn(e,a.onShare)):ha(e.child,!1)),t.delete(l),t.size===0)break}}}vc(e)}e=e.sibling}}}function xc(e){if(e.tag===30){var t=e.memoizedProps,a=Ea(t,e.stateNode),l=Dt!==null?Dt.get(a):void 0,n=Ca(t.default,l!==void 0?t.share:t.exit);n!=="none"&&(pn(e,a,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,Dt.delete(a),Rn(e,t.onShare)):Rn(e,t.onExit):ha(e.child,!1)),Dt!==null&&vc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xc(e),e=e.sibling;else Dt!==null&&vc(e)}function Vh(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Ea(t,e.stateNode);t=Ca(t.default,t.update),e.flags&=-5,t!=="none"&&pn(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Vh(e);e=e.sibling}}function bc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,ha(e.child,!1))}bc(e)}e=e.sibling}}function Xr(e){if(e.tag===30)e.stateNode.paired=null,ha(e.child,!1),bc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Xr(e),e=e.sibling;else bc(e)}function Yh(e){for(e=e.child;e!==null;)e.tag===30?ha(e.child,!1):(e.subtreeFlags&33554432)!==0&&Yh(e),e=e.sibling}function wc(e,t,a,l,n,i,s){for(var f=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(i!==null&&vt<i.length){var E=i[vt],D=Pc(p);(E.view||D.view)&&(f=!0);var M;if(M=(e.flags&4)===0)if(D.clip)M=!0;else{M=E.rect;var S=D.rect;M=M.y!==S.y||M.x!==S.x||M.height!==S.height||M.width!==S.width}M&&(e.flags|=4),D.abs?D=!E.abs:(E=E.rect,D=D.rect,D=E.height!==D.height||E.width!==D.width),D&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Gm(p,vt===0?a:a+"_"+vt,n),f&&(e.flags&4)!==0||(fa===null&&(fa=[]),fa.push(p,vt===0?l:l+"_"+vt,t.memoizedProps)),vt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:wc(e,t.child,a,l,n,i,s)&&(f=!0));t=t.sibling}return f}function Kh(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,l=e.stateNode,n=Ea(a,l),i=Ca(a.default,a.update),s;s=e.memoizedState,e.memoizedState=null,l=e;var f=e.child;vt=0,n=wc(l,f,n,n,i,s,!1),(e.flags&4)!==0&&n&&Rn(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Kh(e);e=e.sibling}}var Pe=!1,ze=!1,ma=!1,Sc=!1,Qh=typeof WeakSet=="function"?WeakSet:Set,et=null,ga=!1,wi=!1,Zr=!1,Nc=!1;function ry(e,t,a){if(e=e.containerInfo,Zc=kn,e=$d(e),cs(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{l.nodeType,s.nodeType}catch{l=null;break e}var f=0,p=-1,E=-1,D=0,M=0,S=e,A=null;t:for(;;){for(var K;S!==l||i!==0&&S.nodeType!==3||(p=f+i),S!==s||n!==0&&S.nodeType!==3||(E=f+n),S.nodeType===3&&(f+=S.nodeValue.length),(K=S.firstChild)!==null;)A=S,S=K;for(;;){if(S===e)break t;if(A===l&&++D===i&&(p=f),A===s&&++M===n&&(E=f),(K=S.nextSibling)!==null)break;S=A,A=S.parentNode}S=K}l=p===-1||E===-1?null:{start:p,end:E}}else l=null}l=l||{start:0,end:0}}else l=null;for($c={focusedElem:e,selectionRange:l},kn=!1,a=(a&335544064)===a,et=t,t=a?9270:1024;et!==null;){if(e=et,a&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)a&&xc(l[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&qh(e),$r(a);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&xc(l),$r(a);continue}else if(l!==null&&l.memoizedState!==null){a&&qh(e),$r(a);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,et=l):(a&&Vh(e),$r(a))}}Dt=null}function $r(e){for(;et!==null;){var t=et,a=e,l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var s=_l(t.type,n);a=i.getSnapshotBeforeUpdate(s,l),i.__reactInternalSnapshotBeforeUpdate=a}catch(f){Oe(t,t.return,f)}}break;case 3:if((n&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)au(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":au(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=Ea(l.memoizedProps,l.stateNode),n=t.memoizedProps,n=Ca(n.default,n.update),n!=="none"&&pn(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(u(163))}if(l=t.sibling,l!==null){l.return=t.return,et=l;break}et=t.return}}function Xh(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:pa(e,a),l&4&&xi(5,a);break;case 1:if(pa(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Oe(a,a.return,s)}else{var n=_l(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Oe(a,a.return,s)}}l&64&&_h(a),l&512&&da(a,a.return);break;case 3:if(pa(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Rf(e,t)}catch(s){Oe(a,a.return,s)}}break;case 27:t===null&&l&4&&Uh(a);case 26:case 5:pa(e,a),t===null&&l&4&&hc(a),l&512&&da(a,a.return);break;case 12:pa(e,a);break;case 31:pa(e,a),l&4&&Jh(e,a);break;case 13:pa(e,a),l&4&&Wh(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=vy.bind(null,a),Py(e,a))));break;case 22:if(l=a.memoizedState!==null||Pe,!l){var i=t!==null&&t.memoizedState!==null||ze;t=Pe,n=ze,Pe=l,(ze=i)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),Wt(e,a,l)):pa(e,a),Pe=t,ze=n}break;case 30:pa(e,a),l&512&&da(a,a.return);break;case 7:l&512&&da(a,a.return);default:pa(e,a)}}function Rc(e,t){for(e=e.child;e!==null;)Zh(e,t),e=e.sibling}function Zh(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;n.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(p){Oe(e,e.return,p)}jc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ee=!0}catch(p){Oe(e,e.return,p)}break;case 18:try{var f=e.stateNode;t?qm(f,!0):qm(e.stateNode,!1)}catch(p){Oe(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&Rc(e,t);break;default:Rc(e,t)}}function jc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,l=t;switch(a.tag){case 4:Zh(a,l);break e;case 22:a.memoizedState===null&&jc(a,l);break e;default:jc(a,l)}}e=e.sibling}}function $h(e){var t=e.alternate;t!==null&&(e.alternate=null,$h(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&er(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,xt=!1;function Ft(e,t,a){for(a=a.child;a!==null;)Fh(e,t,a),a=a.sibling}function Fh(e,t,a){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(Yn,a)}catch{}switch(a.tag){case 26:ze||rt(a,t),Ft(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||rt(a,t),bi(a);var l=qe,n=xt;sl(a.type)&&(qe=a.stateNode,xt=!1),Ft(e,t,a),eg(a.stateNode,a.type,a.memoizedProps),qe=l,xt=n;break;case 5:ze||rt(a,t),bi(a);case 6:if(a.tag===6&&bi(a),l=qe,n=xt,qe=null,Ft(e,t,a),qe=l,xt=n,qe!==null)if(xt)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(a.stateNode),Ee=!0}catch(i){Oe(a,t,i)}else try{qe.removeChild(a.stateNode),Ee=!0}catch(i){Oe(a,t,i)}break;case 18:qe!==null&&(xt?(e=qe,Um(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),_n(e)):Um(qe,a.stateNode));break;case 4:l=qe,n=xt,qe=a.stateNode.containerInfo,xt=!0,Ft(e,t,a),qe=l,xt=n;break;case 0:case 11:case 14:case 15:tl(2,a,t),ze||tl(4,a,t),Ft(e,t,a);break;case 1:ze||(rt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Hh(a,t,l)),Ft(e,t,a);break;case 21:Ft(e,t,a);break;case 22:ze=(l=ze)||a.memoizedState!==null,Ft(e,t,a),ze=l;break;case 30:rt(a,t),Ft(e,t,a);break;case 7:ze||rt(a,t),Ft(e,t,a);break;default:Ft(e,t,a)}}function Jh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{_n(e)}catch(a){Oe(t,t.return,a)}}}function Wh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{_n(e)}catch(a){Oe(t,t.return,a)}}function oy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Qh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Qh),t;default:throw Error(u(435,e.tag))}}function Fr(e,t){var a=oy(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=xy.bind(null,e,l);l.then(n,n)}})}function ht(e,t,a){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var i=l[n],s=e,f=t,p=f;e:for(;p!==null;){switch(p.tag){case 27:if(sl(p.type)){qe=p.stateNode,xt=!1;break e}break;case 5:qe=p.stateNode,xt=!1;break e;case 3:case 4:qe=p.stateNode.containerInfo,xt=!0;break e}p=p.return}if(qe===null)throw Error(u(160));Fh(s,f,i),qe=null,xt=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ph(t,e,a),t=t.sibling}var Jt=null;function Ph(e,t,a){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var s=l[i];s.ref.impl=s.nextImpl}ht(t,e,a),mt(e),n&4&&(tl(3,e,e.return),xi(3,e),tl(5,e,e.return));break;case 1:ht(t,e,a),mt(e),n&512&&(ze||l===null||rt(l,l.return)),n&64&&Pe&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=Jt,ht(t,e,a),mt(e),n&512&&(ze||l===null||rt(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null)if(Pe)e.stateNode=Hm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=i.ownerDocument||i;t:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[Xn]||l[at]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),ot(l,t,a),l[at]=e,Je(l),t=l;break e;case"link":if(i=rg("link","href",n).get(t+(a.href||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(s,1);break t}}l=n.createElement(t),ot(l,t,a),n.head.appendChild(l);break;case"meta":if(i=rg("meta","content",n).get(t+(a.content||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(s,1);break t}}l=n.createElement(t),ot(l,t,a),n.head.appendChild(l);break;default:throw Error(u(468,t))}l[at]=e,Je(l),t=l}e.stateNode=t}else Pe||cu(i,e.type,e.stateNode);else e.stateNode=ig(i,a,e.memoizedProps);else n!==a?(n===null?(t=l.stateNode,t===null||ze||t.parentNode.removeChild(t)):n.count--,a===null?Pe||cu(i,e.type,e.stateNode):ig(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&mc(e,e.memoizedProps,l.memoizedProps);break;case 27:ht(t,e,a),mt(e),n&512&&(ze||l===null||rt(l,l.return)),l!==null&&n&4&&mc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=ma,ma=!1,ht(t,e,a),ma=i,mt(e),n&512&&(ze||l===null||rt(l,l.return)),e.flags&32){t=e.stateNode;try{Jl(t,""),Ee=!0}catch(D){Oe(e,e.return,D)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,mc(e,t,l!==null?l.memoizedProps:t)),n&1024&&(Sc=!0);break;case 6:if(ht(t,e,a),mt(e),n&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,Ee=!0}catch(D){Oe(e,e.return,D)}}break;case 3:if(Ee=!1,fo=null,i=Jt,Jt=zi(t.containerInfo),ht(t,e,a),Jt=i,mt(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{_n(t.containerInfo)}catch(D){Oe(e,e.return,D)}Sc&&(Sc=!1,em(e)),Ee=!1;break;case 4:n=ma,ma=Pe,l=xd(),i=Jt,Jt=zi(e.stateNode.containerInfo),ht(t,e,a),mt(e),Jt=i,Ee&&wi&&(Zr=!0),Ee=l,ma=n;break;case 12:ht(t,e,a),mt(e);break;case 31:ht(t,e,a),mt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fr(e,t)));break;case 13:ht(t,e,a),mt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Pr=jt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fr(e,t)));break;case 22:i=e.memoizedState!==null,s=l!==null&&l.memoizedState!==null;var f=Pe,p=ze,E=ma;Pe=f||i,ma=E||i,ze=p||s,ht(t,e,a),ze=p,ma=E,Pe=f,mt(e),n&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||s||Pe||ze||(t=s||ze,a=Pe,l=ze,Pe=i||Pe,ze=t,al(e,2),Pe=a,ze=l),!i&&ma||Rc(e,i)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Fr(e,a))));break;case 19:ht(t,e,a),mt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fr(e,t)));break;case 30:n&512&&(ze||l===null||rt(l,l.return)),n=xd(),i=wi,s=(a&335544064)===a,f=e.memoizedProps,wi=s&&Ca(f.default,f.update)!=="none",ht(t,e,a),mt(e),s&&l!==null&&Ee&&(e.flags|=4),wi=i,Ee=n;break;case 21:break;case 7:n&512&&(ze||l===null||rt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ht(t,e,a),mt(e)}}function mt(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(Lh(l)){a=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(fc(n)){var i=n.stateNode;l===null?l=[i]:l.push(i)}if(dc(n))break;n=n.return}var s=l;if(a==null)throw Error(u(160));switch(a.tag){case 27:var f=a.stateNode,p=gc(e);Yr(e,p,f,s);break;case 5:var E=a.stateNode;a.flags&32&&(Jl(E,""),a.flags&=-33);var D=gc(e);Yr(e,D,E,s);break;case 3:case 4:var M=a.stateNode.containerInfo,S=gc(e);pc(e,S,M,s);break;default:throw Error(u(161))}}catch(A){Oe(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function em(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;em(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,kn=!0,t.reset(),kn=!1),e=e.sibling}}function yn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)tm(t,e),t=t.sibling;else Kh(t)}function tm(e,t){var a=e.alternate;if(a===null)yc(e,!1);else switch(e.tag){case 3:if(Nc=ga=!1,Gh(),yn(t,e),!ga&&!Zr){if(e=fa,e!==null)for(var l=0;l<e.length;l+=3){a=e[l];var n=e[l+1];Im(a,e[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Nc=!0}fa=null;break;case 5:yn(t,e);break;case 4:l=ga,ga=!1,yn(t,e),ga&&(Zr=!0),ga=l;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?yc(e,!1):yn(t,e));break;case 30:l=ga,n=Gh(),ga=!1,yn(t,e),ga&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;t=Ea(i,s),s=Ea(a.memoizedProps,s);var f=Ca(i.default,i.update);f==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,vt=0,t=wc(e,a,t,s,f,i,!0),vt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Rn(e,e.memoizedProps.onUpdate),fa=n):n!==null&&(n.push.apply(n,fa),fa=n),ga=(e.flags&32)!==0?!0:l;break;default:yn(t,e)}}function pa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Xh(e,t.alternate,t),t=t.sibling}function al(e,t){for(e=e.child;e!==null;){var a=e,l=t;switch(a.tag){case 0:case 11:case 14:case 15:tl(4,a,a.return),al(a,l);break;case 1:rt(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Hh(a,a.return,n),al(a,l);break;case 27:(l&2)!==0&&eg(a.stateNode,a.type,a.memoizedProps);case 5:rt(a,a.return),a.tag!==5&&a.tag!==27||bi(a),al(a,l);break;case 6:bi(a);break;case 26:rt(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||ze||n.parentNode.removeChild(n),al(a,l);break;case 22:a.memoizedState===null&&al(a,l);break;case 30:rt(a,a.return),al(a,l);break;case 7:rt(a,a.return);default:al(a,l)}e=e.sibling}}function Wt(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,s=i.flags,f=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:Wt(n,i,a),xi(4,i);break;case 1:if(Wt(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(D){Oe(l,l.return,D)}if(l=i,n=l.updateQueue,n!==null){var p=l.stateNode;try{var E=n.shared.hiddenCallbacks;if(E!==null)for(n.shared.hiddenCallbacks=null,n=0;n<E.length;n++)Nf(E[n],p)}catch(D){Oe(l,l.return,D)}}f&&s&64&&_h(i),da(i,i.return);break;case 27:(a&2)!==0&&Uh(i);case 5:i.tag!==5&&i.tag!==27||Bh(i),Wt(n,i,a),f&&l===null&&s&4&&hc(i),da(i,i.return);break;case 6:Bh(i);break;case 26:p=i.stateNode,i.memoizedState!==null||p===null||Pe||cu(zi(p.ownerDocument),i.type,p),Wt(n,i,a),f&&l===null&&s&4&&hc(i),da(i,i.return);break;case 12:Wt(n,i,a);break;case 31:Wt(n,i,a),f&&s&4&&Jh(n,i);break;case 13:Wt(n,i,a),f&&s&4&&Wh(n,i);break;case 22:i.memoizedState===null&&Wt(n,i,a),da(i,i.return);break;case 30:Wt(n,i,a),da(i,i.return);break;case 7:da(i,i.return);default:Wt(n,i,a)}t=t.sibling}}function Ec(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ri(a))}function Cc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ri(e))}function Yt(e,t,a,l){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)am(e,t,a,l),t=t.sibling;else n&&Yh(t)}function am(e,t,a,l){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Xr(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Yt(e,t,a,l),i&2048&&xi(9,t);break;case 1:Yt(e,t,a,l);break;case 3:Yt(e,t,a,l),n&&Nc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&ri(i)));break;case 12:if(i&2048){Yt(e,t,a,l),i=t.stateNode;try{var s=t.memoizedProps,f=s.id,p=s.onPostCommit;typeof p=="function"&&p(f,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(E){Oe(t,t.return,E)}}else Yt(e,t,a,l);break;case 31:Yt(e,t,a,l);break;case 13:Yt(e,t,a,l);break;case 23:break;case 22:s=t.stateNode,f=t.alternate,t.memoizedState!==null?(n&&f!==null&&f.memoizedState===null&&Xr(f),s._visibility&2?Yt(e,t,a,l):Si(e,t)):(n&&f!==null&&f.memoizedState!==null&&Xr(t),s._visibility&2?Yt(e,t,a,l):(s._visibility|=2,vn(e,t,a,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Ec(f,t);break;case 24:Yt(e,t,a,l),i&2048&&Cc(t.alternate,t);break;case 30:n&&(i=t.alternate,i!==null&&(ha(i.child,!0),ha(t.child,!0))),Yt(e,t,a,l);break;default:Yt(e,t,a,l)}}function vn(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,f=a,p=l,E=s.flags;switch(s.tag){case 0:case 11:case 15:vn(i,s,f,p,n),xi(8,s);break;case 23:break;case 22:var D=s.stateNode;s.memoizedState!==null?D._visibility&2?vn(i,s,f,p,n):Si(i,s):(D._visibility|=2,vn(i,s,f,p,n)),n&&E&2048&&Ec(s.alternate,s);break;case 24:vn(i,s,f,p,n),n&&E&2048&&Cc(s.alternate,s);break;default:vn(i,s,f,p,n)}t=t.sibling}}function Si(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Si(a,l),n&2048&&Ec(l.alternate,l);break;case 24:Si(a,l),n&2048&&Cc(l.alternate,l);break;default:Si(a,l)}t=t.sibling}}var Hl=8192;function Bl(e,t,a){if(e.subtreeFlags&Hl)for(e=e.child;e!==null;)lm(e,t,a),e=e.sibling}function lm(e,t,a){switch(e.tag){case 26:Bl(e,t,a),e.flags&Hl&&(e.memoizedState!==null?hv(a,Jt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&ug(a,e)));break;case 5:Bl(e,t,a),e.flags&Hl&&(e=e.stateNode,(t&335544128)===t&&ug(a,e));break;case 3:case 4:var l=Jt;Jt=zi(e.stateNode.containerInfo),Bl(e,t,a),Jt=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Hl,Hl=16777216,Bl(e,t,a),Hl=l):Bl(e,t,a));break;case 30:if((e.flags&Hl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,Dt===null&&(Dt=new Map),Dt.set(l,n)}Bl(e,t,a);break;default:Bl(e,t,a)}}function nm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ni(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];et=l,rm(l,e)}nm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)im(e),e=e.sibling}function im(e){switch(e.tag){case 0:case 11:case 15:Ni(e),e.flags&2048&&tl(9,e,e.return);break;case 3:Ni(e);break;case 12:Ni(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Jr(e)):Ni(e);break;default:Ni(e)}}function Jr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];et=l,rm(l,e)}nm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:tl(8,t,t.return),Jr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Jr(t));break;default:Jr(t)}e=e.sibling}}function rm(e,t){for(;et!==null;){var a=et;switch(a.tag){case 0:case 11:case 15:tl(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:ri(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,et=l;else e:for(a=e;et!==null;){l=et;var n=l.sibling,i=l.return;if($h(l),l===a){et=null;break e}if(n!==null){n.return=i,et=n;break e}et=i}}}var sy={getCacheForType:function(e){var t=lt(Qe),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return lt(Qe).controller.signal}},cy=typeof WeakMap=="function"?WeakMap:Map,Te=0,He=null,me=null,pe=0,De=0,Ot=null,ll=!1,xn=!1,Tc=!1,Ha=0,Ye=0,nl=0,Ll=0,Wr=0,Mt=0,bn=0,Ri=null,bt=null,Ac=!1,Pr=0,om=0,eo=1/0,to=null,il=null,Ie=0,Pt=null,Ul=null,ya=0,zc=0,Dc=null,sm=null,wn=null,Sn=null,Nn=null,ji=0,ao=null;function kt(){return(Te&2)!==0&&pe!==0?pe&-pe:P.T!==null?Gc():ud()}function cm(){if(Mt===0)if((pe&536870912)===0||fe){var e=Fi;Fi<<=1,(Fi&3932160)===0&&(Fi=262144),Mt=e}else Mt=536870912;return e=nt.current,e!==null&&(e.flags|=32),Mt}function Rn(e,t){if(t!=null){var a=e.stateNode,l=a.ref;l===null&&(l=a.ref=Vm(Ea(e.memoizedProps,a))),Sn===null&&(Sn=[]),Sn.push(t.bind(null,l))}}function wt(e,t,a){(e===He&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(jn(e,0),rl(e,pe,Mt,!1)),Qn(e,a),((Te&2)===0||e!==He)&&(e===He&&((Te&2)===0&&(Ll|=a),Ye===4&&rl(e,pe,Mt,!1)),va(e))}function um(e,t,a){if((Te&6)!==0)throw Error(u(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Kn(e,t),n=l?fy(e,t):Mc(e,t,!0),i=l;do{if(n===0){xn&&!l&&rl(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!uy(a)){n=Mc(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var f=e;n=Ri;var p=f.current.memoizedState.isDehydrated;if(p&&(jn(f,s).flags|=256),s=Mc(f,s,!1),s!==2&&s!==6){if(Tc&&!p){f.errorRecoveryDisabledLanes|=i,Ll|=i,n=4;break e}i=bt,bt=n,i!==null&&(bt===null?bt=i:bt.push.apply(bt,i))}n=s}if(i=!1,n!==2)continue}}if(n===1){jn(e,0),rl(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:rl(l,t,Mt,!ll);break e;case 2:bt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=Pr+300-jt(),10<n)){if(rl(l,t,Mt,!ll),Wi(l,0,!0)!==0)break e;ya=t,l.timeoutHandle=Wc(dm.bind(null,l,a,bt,to,Ac,t,Mt,Ll,bn,ll,i,"Throttled",-0,0),n);break e}dm(l,a,bt,to,Ac,t,Mt,Ll,bn,ll,i,null,-0,0)}}break}while(!0);va(e)}function dm(e,t,a,l,n,i,s,f,p,E,D,M,S,A){e.timeoutHandle=-1;var K=t.subtreeFlags,W=(i&335544064)===i;if(M=null,(W||K&8192||(K&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:sa},Dt=null,lm(t,i,M),W&&(K=M,W=e.containerInfo,W=(W.nodeType===9?W:W.ownerDocument).__reactViewTransition,W!=null&&(K.count++,K.waitingForViewTransition=!0,K=Mi.bind(K),W.finished.then(K,K))),K=(i&62914560)===i?Pr-jt():(i&4194048)===i?om-jt():0,K=mv(M,K),K!==null)){ya=i,e.cancelPendingCommit=K(xm.bind(null,e,t,i,a,l,n,s,f,p,E,D,M,null,S,A)),rl(e,i,s,!E);return}xm(e,t,i,a,l,n,s,f,p,E,D,M)}function uy(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!At(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rl(e,t,a,l){t=id(e,t),t&=~Wr,t&=~Ll,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-Ct(n),s=1<<i;l[i]=-1,n&=~s}a!==0&&od(e,a,t)}function lo(){return(Te&6)===0?(Ei(0),!1):!0}function Oc(){if(me!==null){if(De===0)var e=me.return;else e=me,za=El=null,qs(e),dn=null,ci=0,e=me;for(;e!==null;)kh(e.alternate,e),e=e.return;me=null}}function jn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,ky(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ya=0,Oc(),He=e,me=a=Ta(e.current,null),pe=t,De=0,Ot=null,ll=!1,xn=Kn(e,t),Tc=!1,bn=Mt=Wr=Ll=nl=Ye=0,bt=Ri=null,Ac=!1,Ha=id(e,t),dr(),a}function fm(e,t){ue=null,P.H=Hr,t===un||t===Sr?(t=xf(),De=3):t===Cs?(t=xf(),De=4):De=t===tc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ot=t,me===null&&(Ye=1,Br(e,qt(t,e.current)))}function hm(){var e=nt.current;return e===null?!0:(pe&4194048)===pe?ut===null:(pe&62914560)===pe||(pe&536870912)!==0?e===ut:!1}function mm(){var e=P.H;return P.H=Hr,e===null?Hr:e}function gm(){var e=P.A;return P.A=sy,e}function no(){Ye=4,ll||(pe&4194048)!==pe&&nt.current!==null||(xn=!0),(nl&134217727)===0&&(Ll&134217727)===0||He===null||rl(He,pe,Mt,!1)}function Mc(e,t,a){var l=Te;Te|=2;var n=mm(),i=gm();(He!==e||pe!==t)&&(to=null,jn(e,t)),t=!1;var s=Ye;e:do try{if(De!==0&&me!==null){var f=me,p=Ot;switch(De){case 8:Oc(),s=6;break e;case 3:case 2:case 9:case 6:nt.current===null&&(t=!0);var E=De;if(De=0,Ot=null,En(e,f,p,E),a&&xn){s=0;break e}break;default:E=De,De=0,Ot=null,En(e,f,p,E)}}dy(),s=Ye;break}catch(D){fm(e,D)}while(!0);return t&&e.shellSuspendCounter++,za=El=null,Te=l,P.H=n,P.A=i,me===null&&(He=null,pe=0,dr()),s}function dy(){for(;me!==null;)pm(me)}function fy(e,t){var a=Te;Te|=2;var l=mm(),n=gm();He!==e||pe!==t?(to=null,eo=jt()+500,jn(e,t)):xn=Kn(e,t);e:do try{if(De!==0&&me!==null){t=me;var i=Ot;t:switch(De){case 1:De=0,Ot=null,En(e,t,i,1);break;case 2:case 9:if(yf(i)){De=0,Ot=null,ym(t);break}t=function(){De!==2&&De!==9||He!==e||(De=7),va(e)},i.then(t,t);break e;case 3:De=7;break e;case 4:De=5;break e;case 7:yf(i)?(De=0,Ot=null,ym(t)):(De=0,Ot=null,En(e,t,i,7));break;case 5:var s=null;switch(me.tag){case 26:s=me.memoizedState;case 5:case 27:var f=me;if(s?sg(s):f.stateNode.complete){De=0,Ot=null;var p=f.sibling;if(p!==null)me=p;else{var E=f.return;E!==null?(me=E,io(E)):me=null}break t}}De=0,Ot=null,En(e,t,i,5);break;case 6:De=0,Ot=null,En(e,t,i,6);break;case 8:Oc(),Ye=6;break e;default:throw Error(u(462))}}hy();break}catch(D){fm(e,D)}while(!0);return za=El=null,P.H=l,P.A=n,Te=a,me!==null?0:(He=null,pe=0,dr(),Ye)}function hy(){for(;me!==null&&!zp();)pm(me)}function pm(e){var t=Oh(e.alternate,e,Ha);e.memoizedProps=e.pendingProps,t===null?io(e):me=t}function ym(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=jh(a,t,t.pendingProps,t.type,void 0,pe);break;case 11:t=jh(a,t,t.pendingProps,t.type.render,t.ref,pe);break;case 5:qs(t);var l=t;l===We&&(fe?(yr(l),l.tag===5&&l.stateNode!=null&&(Le=l.stateNode)):(yr(l),fe=!0));default:kh(a,t),t=me=rf(t,Ha),t=Oh(a,t,Ha)}e.memoizedProps=e.pendingProps,t===null?io(e):me=t}function En(e,t,a,l){za=El=null,qs(t),dn=null,ci=0;var n=t.return;try{if(ey(e,n,t,a,pe)){Ye=1,Br(e,qt(a,e.current)),me=null;return}}catch(i){if(n!==null)throw me=n,i;Ye=1,Br(e,qt(a,e.current)),me=null;return}t.flags&32768?(fe||l===1?e=!0:xn||(pe&536870912)!==0?e=!1:(ll=e=!0,(l===2||l===9||l===3||l===6)&&(l=nt.current,l!==null&&l.tag===13&&(l.flags|=16384))),vm(t,e)):io(t)}function io(e){var t=e;do{if((t.flags&32768)!==0){vm(t,ll);return}e=t.return;var a=ny(t.alternate,t,Ha);if(a!==null){me=a;return}if(t=t.sibling,t!==null){me=t;return}me=t=e}while(t!==null);Ye===0&&(Ye=5)}function vm(e,t){do{var a=iy(e.alternate,e);if(a!==null){a.flags&=32767,me=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){me=e;return}me=e=a}while(e!==null);Ye=6,me=null}function xm(e,t,a,l,n,i,s,f,p,E,D,M){e.cancelPendingCommit=null;do ro();while(Ie!==0);if((Te&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===He&&(me=He=null,pe=0),Ul=t,Pt=e,ya=a,Dc=n,sm=l,my(e,t,a,s,f,p,M)}}function my(e,t,a,l,n,i,s){var f=t.lanes|t.childLanes;if(zc=f,f|=ms,qp(e,a,f,l,n,i),Sn=null,(a&335544064)===a?(Nn=I0(e),l=10262):(Nn=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,by(Zi,function(){return Bc(),null})):(e.callbackNode=null,e.callbackPriority=0),Kr=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=P.T,P.T=null,n=se.p,se.p=2,i=Te,Te|=4;try{ry(e,t,a)}finally{Te=i,se.p=n,P.T=l}}Ie=1,Kr?wn=qy(s,e.containerInfo,Nn,kc,_c,py,Hc,Bc,gy):(kc(),_c(),Hc())}function gy(e){if(Ie!==0){var t=Pt.onRecoverableError;t(e,{componentStack:null})}}function py(){Ie===3&&(Ie=0,tm(Ul,Pt),Ie=4)}function kc(){if(Ie===1){Ie=0;var e=Pt,t=Ul,a=ya,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=P.T,P.T=null;var n=se.p;se.p=2;var i=Te;Te|=4;try{wi=Zr=!1,Ph(t,e,a),a=$c;var s=$d(e.containerInfo),f=a.focusedElem,p=a.selectionRange;if(s!==f&&f&&f.ownerDocument&&Zd(f.ownerDocument.documentElement,f)){if(p!==null&&cs(f)){var E=p.start,D=p.end;if(D===void 0&&(D=E),"selectionStart"in f)f.selectionStart=E,f.selectionEnd=Math.min(D,f.value.length);else{var M=f.ownerDocument||document,S=M&&M.defaultView||window;if(S.getSelection){var A=S.getSelection(),K=f.textContent.length,W=Math.min(p.start,K),de=p.end===void 0?W:Math.min(p.end,K);!A.extend&&W>de&&(s=de,de=W,W=s);var j=Xd(f,W),b=Xd(f,de);if(j&&b&&(A.rangeCount!==1||A.anchorNode!==j.node||A.anchorOffset!==j.offset||A.focusNode!==b.node||A.focusOffset!==b.offset)){var T=M.createRange();T.setStart(j.node,j.offset),A.removeAllRanges(),W>de?(A.addRange(T),A.extend(b.node,b.offset)):(T.setEnd(b.node,b.offset),A.addRange(T))}}}}for(M=[],A=f;A=A.parentNode;)A.nodeType===1&&M.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<M.length;f++){var O=M[f];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}kn=!!Zc,$c=Zc=null}finally{Te=i,se.p=n,P.T=l}}e.current=t,Ie=2}}function _c(){if(Ie===2){Ie=0;var e=Pt,t=Ul,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var l=se.p;se.p=2;var n=Te;Te|=4;try{Xh(e,t.alternate,t)}finally{Te=n,se.p=l,P.T=a}}Ie=3}}function Hc(){if(Ie===4||Ie===3){Ie=0;var e=wn;wn=null,Dp();var t=Pt,a=Ul,l=ya,n=sm,i=(l&335544064)===l?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Ie=5:(Ie=0,Ul=Pt=null,bm(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(il=null),Ko(l),a=a.stateNode,Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(Yn,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=P.T,i=se.p,se.p=2,P.T=null;try{for(var s=t.onRecoverableError,f=0;f<n.length;f++){var p=n[f];s(p.value,{componentStack:p.stack})}}finally{P.T=a,se.p=i}}if(n=Sn,s=Nn,Nn=null,n!==null&&(Sn=null,s===null&&(s=[]),e!==null))for(p=0;p<n.length;p++)a=(0,n[p])(s),a!==void 0&&e.finished.finally(a);(ya&3)!==0&&ro(),va(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===ao?ji++:(ji=0,ao=t):(ji=0,ao=null),Ei(0)}}function bm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ri(t)))}function ro(){return wn!==null&&(wn.skipTransition(),wn=null),kc(),_c(),Hc(),Bc()}function Bc(){if(Ie!==5)return!1;var e=Pt,t=zc;zc=0;var a=Ko(ya),l=P.T,n=se.p;try{se.p=32>a?32:a,P.T=null,a=Dc,Dc=null;var i=Pt,s=ya;if(Ie=0,Ul=Pt=null,ya=0,(Te&6)!==0)throw Error(u(331));var f=Te;if(Te|=4,im(i.current),am(i,i.current,s,a),Te=f,Ei(0,!1),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(Yn,i)}catch{}return!0}finally{se.p=n,P.T=l,bm(e,t)}}function wm(e,t,a){t=qt(a,t),t=ec(e.stateNode,t,2),e=Ja(e,t,2),e!==null&&(Qn(e,2),va(e))}function Oe(e,t,a){if(e.tag===3)wm(e,e,a);else for(;t!==null;){if(t.tag===3){wm(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(il===null||!il.has(l))){e=qt(a,e),a=yh(2),l=Ja(t,a,2),l!==null&&(vh(a,l,t,e),Qn(l,2),va(l));break}}t=t.return}}function Lc(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new cy;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(Tc=!0,n.add(a),e=yy.bind(null,e,t,a),t.then(e,e))}function yy(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,He===e&&(pe&a)===a&&((Ye===4||Ye===3&&(pe&62914560)===pe&&300>jt()-Pr)&&(Te&2)===0?jn(e,0):Wr|=a,bn===pe&&(bn=0)),va(e)}function Sm(e,t){t===0&&(t=rd()),e=Nl(e,t),e!==null&&(Qn(e,t),va(e))}function vy(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Sm(e,a)}function xy(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(u(314))}l!==null&&l.delete(t),Sm(e,a)}function by(e,t){return Go(e,t)}var Cn=null,Tn=null,Uc=!1,oo=!1,qc=!1,ol=0;function va(e){e!==Tn&&e.next===null&&(Tn===null?Cn=Tn=e:Tn=Tn.next=e),oo=!0,Uc||(Uc=!0,Sy())}function Ei(e,t){if(!qc&&oo){qc=!0;do for(var a=!1,l=Cn;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var s=l.suspendedLanes,f=l.pingedLanes;i=(1<<31-Ct(42|e)+1)-1,i&=n&~(s&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Em(l,i))}else i=pe,i=Wi(l,l===He?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Kn(l,i)||(a=!0,Em(l,i));l=l.next}while(a);qc=!1}}function wy(){Nm()}function Nm(){oo=Uc=!1;var e=0;ol!==0&&My()&&(e=ol);for(var t=jt(),a=null,l=Cn;l!==null;){var n=l.next,i=Rm(l,t);i===0?(l.next=null,a===null?Cn=n:a.next=n,n===null&&(Tn=a)):(a=l,(e!==0||(i&3)!==0)&&(oo=!0)),l=n}Ie!==0&&Ie!==5||Ei(e),ol!==0&&(ol=0)}function Rm(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-Ct(i),f=1<<s,p=n[s];p===-1?((f&a)===0||(f&l)!==0)&&(n[s]=Up(f,t)):p<=t&&(e.expiredLanes|=f),i&=~f}if(t=He,a=pe,a=Wi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(De===2||De===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Io(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Kn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Io(l),Ko(a)){case 2:case 8:a=ld;break;case 32:a=Zi;break;case 268435456:a=nd;break;default:a=Zi}return l=jm.bind(null,e),a=Go(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Io(l),e.callbackPriority=2,e.callbackNode=null,2}function jm(e,t){if(Ie!==0&&Ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ro()&&e.callbackNode!==a)return null;var l=pe;return l=Wi(e,e===He?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(um(e,l,t),Rm(e,jt()),e.callbackNode!=null&&e.callbackNode===a?jm.bind(null,e):null)}function Em(e,t){if(ro())return null;um(e,t,!0)}function Sy(){_y(function(){(Te&6)!==0?Go(ad,wy):Nm()})}function Gc(){if(ol===0){var e=Al;e===0&&(e=$i,$i<<=1,($i&261888)===0&&($i=256)),ol=e}return ol}function Cm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:lr(e)}function Ny(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=Cm((n[pt]||null).action),s=l.submitter;s&&(t=(t=s[pt]||null)?Cm(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var f=new or("action","action",null,l,n);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ol!==0){var p=new FormData(n,s);$s(a,{pending:!0,data:p,method:n.method,action:i},null,p)}}else typeof i=="function"&&(f.preventDefault(),p=new FormData(n,s),$s(a,{pending:!0,data:p,method:n.method,action:i},i,p))},currentTarget:n}]})}}for(var Ic=0;Ic<hs.length;Ic++){var Vc=hs[Ic],Ry=Vc.toLowerCase(),jy=Vc[0].toUpperCase()+Vc.slice(1);$t(Ry,"on"+jy)}$t(Wd,"onAnimationEnd"),$t(Pd,"onAnimationIteration"),$t(ef,"onAnimationStart"),$t("dblclick","onDoubleClick"),$t("focusin","onFocus"),$t("focusout","onBlur"),$t(k0,"onTransitionRun"),$t(_0,"onTransitionStart"),$t(H0,"onTransitionCancel"),$t(tf,"onTransitionEnd"),$l("onMouseEnter",["mouseout","mouseover"]),$l("onMouseLeave",["mouseout","mouseover"]),$l("onPointerEnter",["pointerout","pointerover"]),$l("onPointerLeave",["pointerout","pointerover"]),bl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),bl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),bl("onBeforeInput",["compositionend","keypress","textInput","paste"]),bl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),bl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),bl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ci="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ey=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ci));function Tm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var s=l.length-1;0<=s;s--){var f=l[s],p=f.instance,E=f.currentTarget;if(f=f.listener,p!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=E;try{i(n)}catch(D){ur(D)}n.currentTarget=null,i=p}else for(s=0;s<l.length;s++){if(f=l[s],p=f.instance,E=f.currentTarget,f=f.listener,p!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=E;try{i(n)}catch(D){ur(D)}n.currentTarget=null,i=p}}}}function ge(e,t){var a=t[fd];a===void 0&&(a=t[fd]=new Set);var l=e+"__bubble";a.has(l)||(Am(t,e,2,!1),a.add(l))}function Yc(e,t,a){var l=0;t&&(l|=4),Am(a,e,l,t)}var so="_reactListening"+Math.random().toString(36).slice(2);function Kc(e){if(!e[so]){e[so]=!0,gd.forEach(function(a){a!=="selectionchange"&&(Ey.has(a)||Yc(a,!1,e),Yc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[so]||(t[so]=!0,Yc("selectionchange",!1,t))}}function Am(e,t,a,l){switch(vg(t)){case 2:var n=vv;break;case 8:n=xv;break;default:n=du}a=n.bind(null,t,a,e),n=void 0,!Po||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Qc(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var f=l.stateNode.containerInfo;if(f===n)break;if(s===4)for(s=l.return;s!==null;){var p=s.tag;if((p===3||p===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;f!==null;){if(s=xl(f),s===null)return;if(p=s.tag,p===5||p===6||p===26||p===27){l=i=s;continue e}f=f.parentNode}}l=l.return}Td(function(){var E=i,D=Jo(a),M=[];e:{var S=af.get(e);if(S!==void 0){var A=or,K=e;switch(e){case"keypress":if(ir(a)===0)break e;case"keydown":case"keyup":A=u0;break;case"focusin":K="focus",A=ls;break;case"focusout":K="blur",A=ls;break;case"beforeblur":case"afterblur":A=ls;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=Dd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=Wp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=g0;break;case Wd:case Pd:case ef:A=t0;break;case tf:A=y0;break;case"scroll":case"scrollend":A=Fp;break;case"wheel":A=x0;break;case"copy":case"cut":case"paste":A=l0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=Md;break;case"submit":A=h0;break;case"toggle":case"beforetoggle":A=w0}var W=(t&4)!==0,de=!W&&(e==="scroll"||e==="scrollend"),j=W?S!==null?S+"Capture":null:S;W=[];for(var b=E,T;b!==null;){var O=b;if(T=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||T===null||j===null||(O=$n(b,j),O!=null&&W.push(Ti(b,O,T))),de)break;b=b.return}0<W.length&&(S=new A(S,K,null,a,D),M.push({event:S,listeners:W}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",A&&a!==Fo&&(K=a.relatedTarget||a.fromElement)&&(xl(K)||K[Ql]))break e;(S||A)&&(K=D.window===D?D:(A=D.ownerDocument)?A.defaultView||A.parentWindow:window,S?(A=a.relatedTarget||a.toElement,S=E,A=A?xl(A):null,A!==null&&(de=h(A),W=A.tag,A!==de||W!==5&&W!==27&&W!==6)&&(A=null)):(S=null,A=E),S!==A&&(W=Dd,O="onMouseLeave",j="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(W=Md,O="onPointerLeave",j="onPointerEnter",b="pointer"),de=S==null?K:Zn(S),T=A==null?K:Zn(A),K=new W(O,b+"leave",S,a,D),K.target=de,K.relatedTarget=T,O=null,xl(D)===E&&(W=new W(j,b+"enter",A,a,D),W.target=T,W.relatedTarget=de,O=W),de=O,W=S&&A?xe(S,A,Cy):null,S!==null&&zm(M,K,S,W,!1),A!==null&&de!==null&&zm(M,de,A,W,!0)))}e:{if(S=E?Zn(E):window,A=S.nodeName&&S.nodeName.toLowerCase(),A==="select"||A==="input"&&S.type==="file")var Z=Gd;else if(Ud(S))if(Id)Z=D0;else{Z=A0;var ye=T0}else A=S.nodeName,!A||A.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?E&&$o(E.elementType)&&(Z=Gd):Z=z0;if(Z&&(Z=Z(e,E))){qd(M,Z,a,D);break e}ye&&ye(e,S,E)}switch(ye=E?Zn(E):window,e){case"focusin":(Ud(ye)||ye.contentEditable==="true")&&(tn=ye,us=E,li=null);break;case"focusout":li=us=tn=null;break;case"mousedown":ds=!0;break;case"contextmenu":case"mouseup":case"dragend":ds=!1,Fd(M,a,D);break;case"selectionchange":if(M0)break;case"keydown":case"keyup":Fd(M,a,D)}var ee;if(is)e:{switch(e){case"compositionstart":var re="onCompositionStart";break e;case"compositionend":re="onCompositionEnd";break e;case"compositionupdate":re="onCompositionUpdate";break e}re=void 0}else en?Bd(e,a)&&(re="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(kd&&a.locale!=="ko"&&(en||re!=="onCompositionStart"?re==="onCompositionEnd"&&en&&(ee=Ad()):(Ia=D,es="value"in Ia?Ia.value:Ia.textContent,en=!0)),ye=co(E,re),0<ye.length&&(re=new Od(re,e,null,a,D),M.push({event:re,listeners:ye}),ee?re.data=ee:(ee=Ld(a),ee!==null&&(re.data=ee)))),(ee=N0?R0(e,a):j0(e,a))&&(re=co(E,"onBeforeInput"),0<re.length&&(ye=new Od("onBeforeInput","beforeinput",null,a,D),M.push({event:ye,listeners:re}),ye.data=ee)),Ny(M,e,E,a,D)}Tm(M,t)})}function Ti(e,t,a){return{instance:e,listener:t,currentTarget:a}}function co(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=$n(e,a),n!=null&&l.unshift(Ti(e,n,i)),n=$n(e,t),n!=null&&l.push(Ti(e,n,i))),e.tag===3)return l;e=e.return}return[]}function Cy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function zm(e,t,a,l,n){for(var i=t._reactName,s=[];a!==null&&a!==l;){var f=a,p=f.alternate,E=f.stateNode;if(f=f.tag,p!==null&&p===l)break;f!==5&&f!==26&&f!==27||E===null||(p=E,n?(E=$n(a,i),E!=null&&s.unshift(Ti(a,E,p))):n||(E=$n(a,i),E!=null&&s.push(Ti(a,E,p)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Ty=/\r\n?/g,Ay=/\u0000|\uFFFD/g;function Dm(e){return(typeof e=="string"?e:""+e).replace(Ty,`
`).replace(Ay,"")}function Om(e,t){return t=Dm(t),Dm(e)===t}function Me(e,t,a,l,n,i){switch(a){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Jl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Jl(e,""+l);else return;break;case"className":ar(e,"class",l);break;case"tabIndex":ar(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":ar(e,a,l);break;case"style":Ed(e,l,i);return;case"data":if(t!=="object"){ar(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=lr(l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&Me(e,t,"name",n.name,n,null),Me(e,t,"formEncType",n.formEncType,n,null),Me(e,t,"formMethod",n.formMethod,n,null),Me(e,t,"formTarget",n.formTarget,n,null)):(Me(e,t,"encType",n.encType,n,null),Me(e,t,"method",n.method,n,null),Me(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=lr(l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=sa);return;case"onScroll":l!=null&&ge("scroll",e);return;case"onScrollEnd":l!=null&&ge("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=lr(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":ge("beforetoggle",e),ge("toggle",e),tr(e,"popover",l);break;case"xlinkActuate":Ra(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ra(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ra(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ra(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ra(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ra(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":tr(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Zp.get(a)||a,tr(e,a,l);else return}Ee=!0}function Xc(e,t,a,l,n,i){switch(a){case"style":Ed(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof l=="string")Jl(e,l);else if(typeof l=="number"||typeof l=="bigint")Jl(e,""+l);else return;break;case"onScroll":l!=null&&ge("scroll",e);return;case"onScrollEnd":l!=null&&ge("scrollend",e);return;case"onClick":l!=null&&(e.onclick=sa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!pd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),i=a.slice(2,n?a.length-7:void 0),t=e[pt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,n),typeof l=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,l,n);break e}Ee=!0,a in e?e[a]=l:l===!0?e.setAttribute(a,""):tr(e,a,l)}return}Ee=!0}function ot(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Me(e,t,i,s,a,null)}}n&&Me(e,t,"srcSet",a.srcSet,a,null),l&&Me(e,t,"src",a.src,a,null);return;case"input":ge("invalid",e);var f=i=s=n=null,p=null,E=null;for(l in a)if(a.hasOwnProperty(l)){var D=a[l];if(D!=null)switch(l){case"name":n=D;break;case"type":s=D;break;case"checked":p=D;break;case"defaultChecked":E=D;break;case"value":i=D;break;case"defaultValue":f=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(u(137,t));break;default:Me(e,t,l,D,a,null)}}Sd(e,i,f,p,E,s,n,!1);return;case"select":ge("invalid",e),l=s=i=null;for(n in a)if(a.hasOwnProperty(n)&&(f=a[n],f!=null))switch(n){case"value":i=f;break;case"defaultValue":s=f;break;case"multiple":l=f;default:Me(e,t,n,f,a,null)}t=i,a=s,e.multiple=!!l,t!=null?Fl(e,!!l,t,!1):a!=null&&Fl(e,!!l,a,!0);return;case"textarea":ge("invalid",e),i=n=l=null;for(s in a)if(a.hasOwnProperty(s)&&(f=a[s],f!=null))switch(s){case"value":l=f;break;case"defaultValue":n=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:Me(e,t,s,f,a,null)}Rd(e,l,n,i);return;case"option":for(p in a)if(a.hasOwnProperty(p)&&(l=a[p],l!=null))switch(p){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Me(e,t,p,l,a,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(l=0;l<Ci.length;l++)ge(Ci[l],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(E in a)if(a.hasOwnProperty(E)&&(l=a[E],l!=null))switch(E){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Me(e,t,E,l,a,null)}return;default:if($o(t)){for(D in a)a.hasOwnProperty(D)&&(l=a[D],l!==void 0&&Xc(e,t,D,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&Me(e,t,f,l,a,null))}var zy={};function Dy(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,s=null,f=null,p=null,E=null,D=null;for(A in a){var M=a[A];if(a.hasOwnProperty(A)&&M!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":p=M;default:l.hasOwnProperty(A)||Me(e,t,A,null,l,M)}}for(var S in l){var A=l[S];if(M=a[S],l.hasOwnProperty(S)&&(A!=null||M!=null))switch(S){case"type":A!==M&&(Ee=!0),i=A;break;case"name":A!==M&&(Ee=!0),n=A;break;case"checked":A!==M&&(Ee=!0),E=A;break;case"defaultChecked":A!==M&&(Ee=!0),D=A;break;case"value":A!==M&&(Ee=!0),s=A;break;case"defaultValue":A!==M&&(Ee=!0),f=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(u(137,t));break;default:A!==M&&Me(e,t,S,A,l,M)}}Xo(e,s,f,p,E,D,i,n);return;case"select":A=s=f=S=null;for(i in a)if(p=a[i],a.hasOwnProperty(i)&&p!=null)switch(i){case"value":break;case"multiple":A=p;default:l.hasOwnProperty(i)||Me(e,t,i,null,l,p)}for(n in l)if(i=l[n],p=a[n],l.hasOwnProperty(n)&&(i!=null||p!=null))switch(n){case"value":i!==p&&(Ee=!0),S=i;break;case"defaultValue":i!==p&&(Ee=!0),f=i;break;case"multiple":i!==p&&(Ee=!0),s=i;default:i!==p&&Me(e,t,n,i,l,p)}t=f,a=s,l=A,S!=null?Fl(e,!!a,S,!1):!!l!=!!a&&(t!=null?Fl(e,!!a,t,!0):Fl(e,!!a,a?[]:"",!1));return;case"textarea":A=S=null;for(f in a)if(n=a[f],a.hasOwnProperty(f)&&n!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Me(e,t,f,null,l,n)}for(s in l)if(n=l[s],i=a[s],l.hasOwnProperty(s)&&(n!=null||i!=null))switch(s){case"value":n!==i&&(Ee=!0),S=n;break;case"defaultValue":n!==i&&(Ee=!0),A=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==i&&Me(e,t,s,n,l,i)}Nd(e,S,A);return;case"option":for(var K in a)if(S=a[K],a.hasOwnProperty(K)&&S!=null&&!l.hasOwnProperty(K))switch(K){case"selected":e.selected=!1;break;default:Me(e,t,K,null,l,S)}for(p in l)if(S=l[p],A=a[p],l.hasOwnProperty(p)&&S!==A&&(S!=null||A!=null))switch(p){case"selected":S!==A&&(Ee=!0),e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:Me(e,t,p,S,l,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var W in a)S=a[W],a.hasOwnProperty(W)&&S!=null&&!l.hasOwnProperty(W)&&Me(e,t,W,null,l,S);for(E in l)if(S=l[E],A=a[E],l.hasOwnProperty(E)&&S!==A&&(S!=null||A!=null))switch(E){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(u(137,t));break;default:Me(e,t,E,S,l,A)}return;default:if($o(t)){for(var de in a)S=a[de],a.hasOwnProperty(de)&&S!==void 0&&!l.hasOwnProperty(de)&&Xc(e,t,de,void 0,l,S);for(D in l)S=l[D],A=a[D],!l.hasOwnProperty(D)||S===A||S===void 0&&A===void 0||Xc(e,t,D,S,l,A);return}}for(var j in a)S=a[j],a.hasOwnProperty(j)&&S!=null&&!l.hasOwnProperty(j)&&Me(e,t,j,null,l,S);for(M in l)S=l[M],A=a[M],!l.hasOwnProperty(M)||S===A||S==null&&A==null||Me(e,t,M,S,l,A)}function Mm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Oy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,s=n.initiatorType,f=n.duration;if(i&&f&&Mm(s)){for(s=0,f=n.responseEnd,l+=1;l<a.length;l++){var p=a[l],E=p.startTime;if(E>f)break;var D=p.transferSize,M=p.initiatorType;D&&Mm(M)&&(p=p.responseEnd,s+=D*(p<f?1:(f-E)/(p-E)))}if(--l,t+=8*(i+s)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zc=null,$c=null;function Ai(e){return e.nodeType===9?e:e.ownerDocument}function km(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _m(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Hm(e,t,a,l){return a=Ai(a).createElement(e),a[at]=l,a[pt]=t,ot(a,e,t),Je(a),a}function Fc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Jc=null;function My(){var e=window.event;return e&&e.type==="popstate"?e===Jc?!1:(Jc=e,!0):(Jc=null,!1)}var Wc=typeof setTimeout=="function"?setTimeout:void 0,ky=typeof clearTimeout=="function"?clearTimeout:void 0,Bm=typeof Promise=="function"?Promise:void 0,Lm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Wc,_y=typeof queueMicrotask=="function"?queueMicrotask:typeof Bm<"u"?function(e){return Bm.resolve(null).then(e).catch(Hy)}:Wc;function Hy(e){setTimeout(function(){throw e})}function sl(e){return e==="head"}function Um(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),_n(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")ru(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ru(a);for(var i=a.firstChild;i;){var s=i.nextSibling,f=i.nodeName;i[Xn]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&ru(e.ownerDocument.body);a=n}while(a);_n(t)}function qm(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Gm(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var n=l=0;n<t.length;n++){var i=t[n];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Im(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function By(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Pc(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return By(t,a,e)}function Ly(e){return e.documentElement.clientHeight}function Uy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function qy(e,t,a,l,n,i,s,f,p){var E=t.nodeType===9?t:t.ownerDocument;try{var D=E.startViewTransition({update:function(){var S=E.defaultView,A=S.navigation&&S.navigation.transition,K=E.fonts.status;l();var W=[];if(K==="loaded"&&(Ly(E),E.fonts.status==="loading"&&W.push(E.fonts.ready)),K=W.length,e!==null)for(var de=e.suspenseyImages,j=0,b=0;b<de.length;b++){var T=de[b];if(!T.complete){var O=T.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<S.innerHeight&&O.left<S.innerWidth){if(j+=cg(T),j>ho){W.length=K;break}T=new Promise(Uy.bind(T)),W.push(T)}}}if(0<W.length)return S=Promise.race([Promise.all(W),new Promise(function(Z){return setTimeout(Z,500)})]).then(n,n),(A?Promise.allSettled([A.finished,S]):S).then(i,i);if(n(),A)return A.finished.then(i,i);i()},types:a});E.__reactViewTransition=D;var M=[];return D.ready.then(function(){for(var S=E.documentElement.getAnimations({subtree:!0}),A=0;A<S.length;A++){var K=S[A],W=K.effect,de=W.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){M.push(K),K=W.getKeyframes();for(var j=de=void 0,b=!0,T=0;T<K.length;T++){var O=K[T],Z=O.width;if(de===void 0)de=Z;else if(de!==Z){b=!1;break}if(Z=O.height,j===void 0)j=Z;else if(j!==Z){b=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}b&&de!==void 0&&j!==void 0&&(W.setKeyframes(K),b=getComputedStyle(W.target,W.pseudoElement),b.width!==de||b.height!==j)&&(b=K[0],b.width=de,b.height=j,b=K[K.length-1],b.width=de,b.height=j,W.setKeyframes(K))}}s()},function(S){E.__reactViewTransition===D&&(E.__reactViewTransition=null);try{if(typeof S=="object"&&S!==null)switch(S.name){case"InvalidStateError":(S.message==="View transition was skipped because document visibility state is hidden."||S.message==="Skipping view transition because document visibility state has become hidden."||S.message==="Skipping view transition because viewport size changed."||S.message==="Transition was aborted because of invalid state")&&(S=null)}S!==null&&p(S)}finally{l(),n(),s()}}),D.finished.finally(function(){for(var S=0;S<M.length;S++)M[S].cancel();E.__reactViewTransition===D&&(E.__reactViewTransition=null),f()}),D}catch{return l(),n(),s(),null}}function ql(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}ql.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:L({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ql.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var i=a[n].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(a[n])}return l},ql.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Vm(e){return{name:e,group:new ql("group",e),imagePair:new ql("image-pair",e),old:new ql("old",e),new:new ql("new",e)}}function _t(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}_t.prototype.addEventListener=function(e,t,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Km(i,e,t,a)===-1){var s=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(p){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,p):t.handleEvent(p)}),l!==null&&(n=s.removeEventListener.bind(s,e,t,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=An(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:n}),g(this._fragmentFiber.child,!1,Gy,e,f,l)}this._eventListeners=i}};function Gy(e,t,a,l){return _(e).addEventListener(t,a,l),!1}_t.prototype.removeEventListener=function(e,t,a){var l=this._eventListeners;if(l!==null&&(t=Km(l,e,t,a),t!==-1)){var n=l[t];a=n.attachedListener;var i=n.cleanup;n=An(n.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Iy,e,a,n),l.splice(t,1),i!==null&&i()}};function Iy(e,t,a,l){return _(e).removeEventListener(t,a,l),!1}function An(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ym(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Km(e,t,a,l){if(e.length===0)return-1;l=Ym(l);for(var n=0;n<e.length;n++){var i=e[n];if(i.type===t&&i.listener===a&&Ym(i.optionsOrUseCapture)===l)return n}return-1}_t.prototype.dispatchEvent=function(e){var t=N(this._fragmentFiber);if(t===null)return!0;t=_(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var i=a[n];l.addEventListener(i.type,i.attachedListener,An(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),a)for(n=0;n<a.length;n++)i=a[n],l.removeEventListener(i.type,i.attachedListener,An(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},_t.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Qm,e,void 0,void 0)};function Qm(e,t){return e.tag===6?!1:(e=_(e),ev(e,t))}_t.prototype.focusLast=function(e){var t=[];g(this._fragmentFiber.child,!0,eu,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Qm(t[a],e);a--);};function eu(e,t){return t.push(e),!1}_t.prototype.blur=function(){var e=N(this._fragmentFiber);e!==null&&(e=_(e),e=Ai(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Vy,e,void 0,void 0))};function Vy(e,t){return e.tag===6?!1:(e=_(e),e===t||e.contains(t)?(t.blur(),!0):!1)}_t.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Yy,e,void 0,void 0)};function Yy(e,t){return e.tag===6||(e=_(e),t.observe(e)),!1}_t.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),g(this._fragmentFiber.child,!1,Ky,e,void 0,void 0);for(var a=t=0;a<ea.length;a++){var l=ea[a];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):ea[t++]=l}ea.length=t}};function Ky(e,t){return e.tag===6||(e=_(e),t.unobserve(e)),!1}var ea=[],tu=!1;function Qy(e,t,a){ea.push({fragmentInstance:e,observer:t,instance:a}),tu||(tu=!0,tv(function(){tu=!1;var l=ea;ea=[];for(var n=0;n<l.length;n++){var i=l[n];i.observer.unobserve(i.instance)}}))}_t.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Xy,e,void 0,void 0),e};function Xy(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=_(e),t.push.apply(t,e.getClientRects());return!1}_t.prototype.getRootNode=function(e){var t=N(this._fragmentFiber);return t===null?this:_(t).getRootNode(e)},_t.prototype.compareDocumentPosition=function(e){var t=N(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,eu,a,void 0,void 0);var l=_(t);if(a.length===0){if(a=l,k(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=l=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=q(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=_(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=_(a[0]),n=_(a[a.length-1]);var i=k(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),f=n.compareDocumentPosition(e),p=s&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&n===e||p||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zy(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zy(e,t,a,l,n){var i=xl(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;e:{for(i=t,t=N(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=xe(a,i,ie),t===null?t=!1:(g(t,!0,B,i,a),i=G,G=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=xe(l,i,ie),t===null?t=!1:(g(t,!0,I,i,l),i=G,Q=G=null,t=i!==null)),t):!1}function Xm(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}_t.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];g(this._fragmentFiber.child,!1,eu,t,void 0,void 0);var a=e!==!1;if(t.length===0){var l=q(this._fragmentFiber);if(l=a?l[1]||l[0]||N(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=_(l),Xm(e,a);return}if(l=_(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=a?t.length-1:0;l!==(a?-1:t.length);){var n=t[l];n.tag===6?(n=_(n),Xm(n,a)):_(n).scrollIntoView(e),l+=a?-1:1}};function $y(e,t){return e=_(e),Zm(e,t),!1}function Zm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $m(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.addEventListener(n.type,n.attachedListener,An(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var s=0,f=0;f<ea.length;f++){var p=ea[f];(p.fragmentInstance!==t||p.observer!==i||p.instance!==e)&&(ea[s++]=p)}ea.length=s,i.observe(e)}),Zm(e,t))}function Fy(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.removeEventListener(n.type,n.attachedListener,An(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?Qy(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function au(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":au(a),er(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Jy(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Xn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function Wy(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Kt(e.nextSibling),e===null))return null;return e}function Fm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Kt(e.nextSibling),e===null))return null;return e}function lu(e){return e.data==="$?"||e.data==="$~"}function nu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Py(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var iu=null;function Jm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Kt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Wm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function ev(e,t){function a(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return l}function tv(e){Lm(function(){Lm(function(t){return e(t)})})}function Pm(e,t,a){switch(t=Ai(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function eg(e,t,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&Me(e,t,l,null,zy,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===sa&&(e.onclick=null),er(e)}function ru(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);er(e)}var Qt=new Map,tg=new Set;function zi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ba=se.d;se.d={f:av,r:lv,D:nv,C:iv,L:rv,m:ov,X:cv,S:sv,M:uv};function av(){var e=Ba.f(),t=lo();return e||t}function lv(e){var t=Xl(e);t!==null&&t.tag===5&&t.type==="form"?lh(t):Ba.r(e)}var zn=typeof document>"u"?null:document;function ag(e,t,a){var l=zn;if(l&&typeof t=="string"&&t){var n=Lt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),tg.has(n)||(tg.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),ot(t,"link",e),Je(t),l.head.appendChild(t)))}}function nv(e){Ba.D(e),ag("dns-prefetch",e,null)}function iv(e,t){Ba.C(e,t),ag("preconnect",e,t)}function rv(e,t,a){Ba.L(e,t,a);var l=zn;if(l&&e&&t){var n='link[rel="preload"][as="'+Lt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Lt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Lt(a.imageSizes)+'"]')):n+='[href="'+Lt(e)+'"]';var i=n;switch(t){case"style":i=Dn(e);break;case"script":i=On(e)}if(!(Qt.has(i)||(e=L({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Qt.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Di(i))||t==="script"&&l.querySelector(Oi(i))))){var s=l.createElement("link");ot(s,"link",e),t==="style"&&(s[Pi]=!0,s.onload=s.onerror=function(){md(s)}),Je(s),l.head.appendChild(s)}}}function ov(e,t){Ba.m(e,t);var a=zn;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Lt(l)+'"][href="'+Lt(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=On(e)}if(!Qt.has(i)&&(e=L({rel:"modulepreload",href:e},t),Qt.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Oi(i)))return}l=a.createElement("link"),ot(l,"link",e),Je(l),a.head.appendChild(l)}}}function sv(e,t,a){Ba.S(e,t,a);var l=zn;if(l&&e){var n=Zl(l).hoistableStyles,i=Dn(e);t=t||"default";var s=n.get(i);if(!s){var f={loading:0,preload:null};if(s=l.querySelector(Di(i)))f.loading=5;else{e=L({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Qt.get(i))&&ou(e,a);var p=s=l.createElement("link");Je(p),ot(p,"link",e),p._p=new Promise(function(E,D){p.onload=E,p.onerror=D}),p.addEventListener("load",function(){f.loading|=1}),p.addEventListener("error",function(){f.loading|=2}),f.loading|=4,uo(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:f},n.set(i,s)}}}function cv(e,t){Ba.X(e,t);var a=zn;if(a&&e){var l=Zl(a).hoistableScripts,n=On(e),i=l.get(n);i||(i=a.querySelector(Oi(n)),i||(e=L({src:e,async:!0},t),(t=Qt.get(n))&&su(e,t),i=a.createElement("script"),Je(i),ot(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function uv(e,t){Ba.M(e,t);var a=zn;if(a&&e){var l=Zl(a).hoistableScripts,n=On(e),i=l.get(n);i||(i=a.querySelector(Oi(n)),i||(e=L({src:e,async:!0,type:"module"},t),(t=Qt.get(n))&&su(e,t),i=a.createElement("script"),Je(i),ot(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function lg(e,t,a,l){var n=(n=Ua.current)?zi(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Dn(a.href),t=Zl(n).hoistableStyles,l=t.get(a),l||(l={type:"style",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Dn(a.href);var i=Zl(n).hoistableStyles,s=i.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=n.querySelector(Di(e)))?i._p||(s.instance=i,s.state.loading=5):(i=Qt.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Qt.set(e,i)),dv(n,e,i,s.state))),t&&l===null)throw Error(u(528,""));return s}if(t&&l!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=On(a),t=Zl(n).hoistableScripts,l=t.get(a),l||(l={type:"script",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Dn(e){return'href="'+Lt(e)+'"'}function Di(e){return'link[rel="stylesheet"]['+e+"]"}function ng(e){return L({},e,{"data-precedence":e.precedence,precedence:null})}function dv(e,t,a,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Pi]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Pi]=!0,t.onload=t.onerror=md.bind(null,t),ot(t,"link",a),Je(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function On(e){return'[src="'+Lt(e)+'"]'}function Oi(e){return"script[async]"+e}function ig(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Lt(a.href)+'"]');if(l)return t.instance=l,Je(l),l;var n=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Je(l),ot(l,"style",n),uo(l,a.precedence,e),t.instance=l;case"stylesheet":n=Dn(a.href);var i=e.querySelector(Di(n));if(i)return t.state.loading|=4,t.instance=i,Je(i),i;l=ng(a),(n=Qt.get(n))&&ou(l,n),i=(e.ownerDocument||e).createElement("link"),Je(i);var s=i;return s._p=new Promise(function(f,p){s.onload=f,s.onerror=p}),ot(i,"link",l),t.state.loading|=4,uo(i,a.precedence,e),t.instance=i;case"script":return i=On(a.src),(n=e.querySelector(Oi(i)))?(t.instance=n,Je(n),n):(l=a,(n=Qt.get(i))&&(l=L({},a),su(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Je(n),ot(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,uo(l,a.precedence,e));return t.instance}function uo(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,s=0;s<l.length;s++){var f=l[s];if(f.dataset.precedence===t)i=f;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function ou(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function su(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var fo=null;function rg(e,t,a){if(fo===null){var l=new Map,n=fo=new Map;n.set(a,l)}else n=fo,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[Xn]||i[at]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var f=l.get(s);f?f.push(i):l.set(s,[i])}}return l}function cu(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function fv(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function og(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function sg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function cg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ug(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=cg(t),e.suspenseyImages.push(t)),e=gv.bind(e),t.decode().then(e,e))}function hv(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=Dn(l.href),i=t.querySelector(Di(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Mi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,Je(i);return}i=t.ownerDocument||t,l=ng(l),(n=Qt.get(n))&&ou(l,n),i=i.createElement("link"),Je(i);var s=i;s._p=new Promise(function(f,p){s.onload=f,s.onerror=p}),ot(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Mi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var ho=0;function mv(e,t){return e.stylesheets&&e.count===0&&go(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&go(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&ho===0&&(ho=62500*Oy());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&go(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>ho?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function dg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)go(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Mi(){this.count--,dg(this)}function gv(){this.imgCount--,dg(this)}var mo=null;function go(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,mo=new Map,t.forEach(pv,e),mo=null,Mi.call(e))}function pv(e,t){if(!(t.state.loading&4)){var a=mo.get(e);if(a)var l=a.get(null);else{a=new Map,mo.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var s=n[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),l=s)}l&&a.set(null,l)}n=t.instance,s=n.getAttribute("data-precedence"),i=a.get(s)||l,i===l&&a.set(null,n),a.set(s,n),this.count++,l=Mi.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Mn={$$typeof:be,Provider:null,Consumer:null,_currentValue:Sa,_currentValue2:Sa,_threadCount:0};function yv(e,t,a,l,n,i,s,f,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Vo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vo(0),this.hiddenUpdates=Vo(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function fg(e,t,a,l,n,i,s,f,p,E,D,M){return e=new yv(e,t,a,s,p,E,D,M,f),t=1,i===!0&&(t|=24),i=yt(3,null,null,t),e.current=i,i.stateNode=e,t=Rs(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},Ts(i),e}function hg(e){return e?(e=nn,e):nn}function mg(e,t,a,l,n,i){n=hg(n),l.context===null?l.context=n:l.pendingContext=n,l=Fa(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Ja(e,l,t),a!==null&&(wt(a,e,t),ui(a,e,t))}function gg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function uu(e,t){gg(e,t),(e=e.alternate)&&gg(e,t)}function pg(e){if(e.tag===13||e.tag===31){var t=Nl(e,67108864);t!==null&&wt(t,e,67108864),uu(e,67108864)}}function yg(e){if(e.tag===13||e.tag===31){var t=kt();t=Yo(t);var a=Nl(e,t);a!==null&&wt(a,e,t),uu(e,t)}}var kn=!0;function vv(e,t,a,l){var n=P.T;P.T=null;var i=se.p;try{se.p=2,du(e,t,a,l)}finally{se.p=i,P.T=n}}function xv(e,t,a,l){var n=P.T;P.T=null;var i=se.p;try{se.p=8,du(e,t,a,l)}finally{se.p=i,P.T=n}}function du(e,t,a,l){if(kn){var n=fu(l);if(n===null)Qc(e,t,l,po,a),xg(e,l);else if(wv(n,e,t,a,l))l.stopPropagation();else if(xg(e,l),t&4&&-1<bv.indexOf(e)){for(;n!==null;){var i=Xl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=vl(i.pendingLanes);if(s!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;s;){var p=1<<31-Ct(s);f.entanglements[1]|=p,s&=~p}va(i),(Te&6)===0&&(eo=jt()+500,Ei(0))}}break;case 31:case 13:f=Nl(i,2),f!==null&&wt(f,i,2),lo(),uu(i,2)}if(i=fu(l),i===null&&Qc(e,t,l,po,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Qc(e,t,l,null,a)}}function fu(e){return e=Jo(e),hu(e)}var po=null;function hu(e){if(po=null,e=xl(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=y(t),e!==null)return e;e=null}else if(a===31){if(e=x(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return po=e,null}function vg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Op()){case ad:return 2;case ld:return 8;case Zi:case Mp:return 32;case nd:return 268435456;default:return 32}default:return 32}}var mu=!1,cl=null,ul=null,dl=null,ki=new Map,_i=new Map,fl=[],bv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function xg(e,t){switch(e){case"focusin":case"focusout":cl=null;break;case"dragenter":case"dragleave":ul=null;break;case"mouseover":case"mouseout":dl=null;break;case"pointerover":case"pointerout":ki.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":_i.delete(t.pointerId)}}function Hi(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=Xl(t),t!==null&&pg(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function wv(e,t,a,l,n){switch(t){case"focusin":return cl=Hi(cl,e,t,a,l,n),!0;case"dragenter":return ul=Hi(ul,e,t,a,l,n),!0;case"mouseover":return dl=Hi(dl,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return ki.set(i,Hi(ki.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,_i.set(i,Hi(_i.get(i)||null,e,t,a,l,n)),!0}return!1}function bg(e){var t=xl(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=y(a),t!==null){e.blockedOn=t,dd(e.priority,function(){yg(a)});return}}else if(t===31){if(t=x(a),t!==null){e.blockedOn=t,dd(e.priority,function(){yg(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function yo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=fu(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Fo=l,a.target.dispatchEvent(l),Fo=null}else return t=Xl(a),t!==null&&pg(t),e.blockedOn=a,!1;t.shift()}return!0}function wg(e,t,a){yo(e)&&a.delete(t)}function Sv(){mu=!1,cl!==null&&yo(cl)&&(cl=null),ul!==null&&yo(ul)&&(ul=null),dl!==null&&yo(dl)&&(dl=null),ki.forEach(wg),_i.forEach(wg)}function vo(e,t){e.blockedOn===t&&(e.blockedOn=null,mu||(mu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Sv)))}var xo=null;function Sg(e){xo!==e&&(xo=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){xo===e&&(xo=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(hu(l||a)===null)continue;break}var i=Xl(a);i!==null&&(e.splice(t,3),t-=3,$s(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function _n(e){function t(p){return vo(p,e)}cl!==null&&vo(cl,e),ul!==null&&vo(ul,e),dl!==null&&vo(dl,e),ki.forEach(t),_i.forEach(t);for(var a=0;a<fl.length;a++){var l=fl[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<fl.length&&(a=fl[0],a.blockedOn===null);)bg(a),a.blockedOn===null&&fl.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],s=n[pt]||null;if(typeof i=="function")s||Sg(a);else if(s){var f=null;if(i&&i.hasAttribute("formAction")){if(n=i,s=i[pt]||null)f=s.formAction;else if(hu(n)!==null)continue}else f=s.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),Sg(a)}}}function Ng(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return n=s})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function gu(e){this._internalRoot=e}bo.prototype.render=gu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,l=kt();mg(a,l,e,t,null,null)},bo.prototype.unmount=gu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;mg(e.current,2,null,e,null,null),lo(),t[Ql]=null}};function bo(e){this._internalRoot=e}bo.prototype.unstable_scheduleHydration=function(e){if(e){var t=ud();e={blockedOn:null,target:e,priority:t};for(var a=0;a<fl.length&&t!==0&&t<fl[a].priority;a++);fl.splice(a,0,e),a===0&&bg(e)}};var Rg=c.version;if(Rg!=="19.3.1")throw Error(u(527,Rg,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=z(t),e=e!==null?C(e):null,e=e===null?null:e.stateNode,e};var Nv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wo.isDisabled&&wo.supportsFiber)try{Yn=wo.inject(Nv),Et=wo}catch{}}return Li.createRoot=function(e,t){if(!m(e))throw Error(u(299));var a=!1,l="",n=hh,i=mh,s=gh;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=fg(e,1,!1,null,null,a,l,null,n,i,s,Ng),e[Ql]=t.current,Kc(e),new gu(t)},Li.hydrateRoot=function(e,t,a){if(!m(e))throw Error(u(299));var l=!1,n="",i=hh,s=mh,f=gh,p=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(p=a.formState)),t=fg(e,1,!0,t,a??null,l,n,p,i,s,f,Ng),t.context=hg(null),a=t.current,l=kt(),l=Yo(l),n=Fa(l),n.callback=null,Ja(a,n,l),a=l,t.current.lanes=a,Qn(t,a),va(t),e[Ql]=t.current,Kc(e),new bo(t)},Li.version="19.3.1",Li}var kg;function Mv(){if(kg)return vu.exports;kg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),vu.exports=Ov(),vu.exports}var kv=Mv();/**
 * react-router v7.18.7
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var To=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,$g=/^[\\/]{2}/;function _v(o,c){return c+o.replace(/\\/g,"/")}var _g="popstate";function Hg(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Hv(o={}){function c(u,m){var z;let h=(z=m.state)==null?void 0:z.masked,{pathname:y,search:x,hash:R}=h||u.location;return ku("",{pathname:y,search:x,hash:R},m.state&&m.state.usr||null,m.state&&m.state.key||"default",h?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function d(u,m){return typeof m=="string"?m:Vl(m)}return Lv(c,d,null,o)}function Ge(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function Xt(o,c){if(!o){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Bv(){return Math.random().toString(36).substring(2,10)}function Bg(o,c){return{usr:o.state,key:o.key,idx:c,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function ku(o,c,d=null,u,m){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof c=="string"?Un(c):c,state:d,key:c&&c.key||u||Bv(),mask:m}}function Vl({pathname:o="/",search:c="",hash:d=""}){return c&&c!=="?"&&(o+=c.charAt(0)==="?"?c:"?"+c),d&&d!=="#"&&(o+=d.charAt(0)==="#"?d:"#"+d),o}function Un(o){let c={};if(o){let d=o.indexOf("#");d>=0&&(c.hash=o.substring(d),o=o.substring(0,d));let u=o.indexOf("?");u>=0&&(c.search=o.substring(u),o=o.substring(0,u)),o&&(c.pathname=o)}return c}function Lv(o,c,d,u={}){let{window:m=document.defaultView,v5Compat:h=!1}=u,y=m.history,x="POP",R=null,z=C();z==null&&(z=0,y.replaceState({...y.state,idx:z},""));function C(){return(y.state||{idx:null}).idx}function g(){x="POP";let _=C(),G=_==null?null:_-z;z=_,R&&R({action:x,location:H.location,delta:G})}function N(_,G){x="PUSH";let Q=Hg(_)?_:ku(H.location,_,G);z=C()+1;let B=Bg(Q,z),I=H.createHref(Q.mask||Q);try{y.pushState(B,"",I)}catch(ie){if(ie instanceof DOMException&&ie.name==="DataCloneError")throw ie;m.location.assign(I)}h&&R&&R({action:x,location:H.location,delta:1})}function k(_,G){x="REPLACE";let Q=Hg(_)?_:ku(H.location,_,G);z=C();let B=Bg(Q,z),I=H.createHref(Q.mask||Q);y.replaceState(B,"",I),h&&R&&R({action:x,location:H.location,delta:0})}function q(_){return Uv(m,_)}let H={get action(){return x},get location(){return o(m,y)},listen(_){if(R)throw new Error("A history only accepts one active listener");return m.addEventListener(_g,g),R=_,()=>{m.removeEventListener(_g,g),R=null}},createHref(_){return c(m,_)},createURL:q,encodeLocation(_){let G=q(_);return{pathname:G.pathname,search:G.search,hash:G.hash}},push:N,replace:k,go(_){return y.go(_)}};return H}function Uv(o,c,d=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),Ge(u,"No window.location.(origin|href) available to create URL");let m=typeof c=="string"?c:Vl(c);return m=m.replace(/ $/,"%20"),!d&&$g.test(m)&&(m=u+m),new URL(m,u)}var _u=new URL("http://localhost");function Iu(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),_u)}catch{return _u}}function Su(o,c){return o.origin===c.origin&&(o.origin!=="null"||o.protocol===c.protocol&&o.host===c.host)}function Fg(o,c){if(o.startsWith("//"))return!0;let d=c.protocol.toLowerCase();return o.toLowerCase().startsWith(d)?c.host===""||o.slice(d.length).startsWith("//"):!1}function Jg(o){let c=o.replace(/[\t\n\r]/g,""),d=0;for(;c.charCodeAt(d)<=32;)d++;if(c=c.slice(d),!To.test(c))return;let u;try{u=new URL(o,_u)}catch{return}if(!Fg(o,u))throw new Error("External navigation is not allowed")}function Vu(o,c,d,u){let m=null;try{m=o==null?null:new URL(o,d)}catch{}let h=new URL(c,d),y=m!=null&&!Su(m,d),x=!Su(h,d);if(u==="reject"){if(y||x)throw new Error("External navigation is not allowed")}else if(x&&(m==null||!Fg(o,m)||!Su(m,h)))throw new Error("External navigation is not allowed")}function Wg(o,c,d="/"){return qv(o,c,d,!1)}function qv(o,c,d,u,m){let h=typeof c=="string"?Un(c):c,y=La(h.pathname||"/",d);if(y==null)return null;let x=Gv(o),R=null,z=Wv(y);for(let C=0;R==null&&C<x.length;++C)R=Jv(x[C],z,u);return R}function Gv(o){let c=Pg(o);return Iv(c),c}function Pg(o,c=[],d=[],u="",m=!1){let h=(y,x,R=m,z)=>{let C={relativePath:z===void 0?y.path||"":z,caseSensitive:y.caseSensitive===!0,childrenIndex:x,route:y};if(C.relativePath.startsWith("/")){if(!C.relativePath.startsWith(u)&&R)return;Ge(C.relativePath.startsWith(u),`Absolute route path "${C.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),C.relativePath=C.relativePath.slice(u.length)}let g=aa([u,C.relativePath]),N=d.concat(C);y.children&&y.children.length>0&&(Ge(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),Pg(y.children,c,N,g,R)),!(y.path==null&&!y.index)&&c.push({path:g,score:$v(g,y.index),routesMeta:N.map((k,q)=>{let[H,_]=ap(k.relativePath,k.caseSensitive,q===N.length-1);return{...k,matcher:H,compiledParams:_}})})};return o.forEach((y,x)=>{var R;if(y.path===""||!((R=y.path)!=null&&R.includes("?")))h(y,x);else for(let z of ep(y.path))h(y,x,!0,z)}),c}function ep(o){let c=o.split("/");if(c.length===0)return[];let[d,...u]=c,m=d.endsWith("?"),h=d.replace(/\?$/,"");if(u.length===0)return m?[h,""]:[h];let y=ep(u.join("/")),x=[];return x.push(...y.map(R=>R===""?h:[h,R].join("/"))),m&&x.push(...y),x.map(R=>o.startsWith("/")&&R===""?"/":R)}function Iv(o){o.sort((c,d)=>c.score!==d.score?d.score-c.score:Fv(c.routesMeta.map(u=>u.childrenIndex),d.routesMeta.map(u=>u.childrenIndex)))}var Vv=/^:[\w-]+$/,Yv=3,Kv=2,Qv=1,Xv=10,Zv=-2,Lg=o=>o==="*";function $v(o,c){let d=o.split("/"),u=d.length;return d.some(Lg)&&(u+=Zv),c&&(u+=Kv),d.filter(m=>!Lg(m)).reduce((m,h)=>m+(Vv.test(h)?Yv:h===""?Qv:Xv),u)}function Fv(o,c){return o.length===c.length&&o.slice(0,-1).every((u,m)=>u===c[m])?o[o.length-1]-c[c.length-1]:0}function Jv(o,c,d=!1){let{routesMeta:u}=o,m={},h="/",y=[];for(let x=0;x<u.length;++x){let R=u[x],z=x===u.length-1,C=h==="/"?c:c.slice(h.length)||"/",g={path:R.relativePath,caseSensitive:R.caseSensitive,end:z},N=R.matcher&&R.compiledParams?tp(g,C,R.matcher,R.compiledParams):jo(g,C),k=R.route;if(!N&&z&&d&&!u[u.length-1].route.index&&(N=jo({path:R.relativePath,caseSensitive:R.caseSensitive,end:!1},C)),!N)return null;Object.assign(m,N.params),y.push({params:m,pathname:aa([h,N.pathname]),pathnameBase:tx(aa([h,N.pathnameBase])),route:k}),N.pathnameBase!=="/"&&(h=aa([h,N.pathnameBase]))}return y}var Ug=12;function jo(o,c){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:d}=o,u=0;for(let y=d.indexOf("?");y!==-1;y=d.indexOf("?",y+1))if(++u>Ug)throw new Error(`Path pattern ${JSON.stringify(d)} exceeds the limit of ${Ug} optional segments.`);let[m,h]=ap(d,o.caseSensitive,o.end);return tp(o,c,m,h)}function tp(o,c,d,u){let m=c.match(d);if(!m)return null;let h=m[0],y=Bn(h,1),x=m.slice(1);return{params:u.reduce((z,{paramName:C,isOptional:g},N)=>{if(C==="*"){let q=x[N]||"";y=Bn(h.slice(0,h.length-q.length),1)}const k=x[N];return g&&!k?z[C]=void 0:z[C]=(k||"").replace(/%2F/g,"/"),z},{}),pathname:h,pathnameBase:y,pattern:o}}function ap(o,c=!1,d=!0){Xt(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],m="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,x,R,z,C)=>{if(u.push({paramName:x,isOptional:R!=null}),R){let g=C.charAt(z+y.length);return g&&g!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),m+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):d?m+="\\/*$":o!==""&&o!=="/"&&(m+="(?:(?=\\/|$))"),[new RegExp(m,c?void 0:"i"),u]}function Wv(o){try{return o.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return Xt(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),o}}function La(o,c){if(c==="/")return o;if(!o.toLowerCase().startsWith(c.toLowerCase()))return null;let d=c.endsWith("/")?c.length-1:c.length,u=o.charAt(d);return u&&u!=="/"?null:o.slice(d)||"/"}function Pv(o,c="/"){let{pathname:d,search:u="",hash:m=""}=typeof o=="string"?Un(o):o,h;return d?(d=lp(d),d.startsWith("/")||d.startsWith("\\")?h=qg(d.substring(1),"/"):h=qg(d,c)):h=c,{pathname:h,search:ax(u),hash:lx(m)}}function qg(o,c){let d=Bn(c).split("/");return o.split("/").forEach(m=>{m===".."?d.length>1&&d.pop():m!=="."&&d.push(m)}),d.length>1?d.join("/"):"/"}function Nu(o,c,d,u){return`Cannot include a '${o}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ex(o){return o.filter((c,d)=>d===0||c.route.path&&c.route.path.length>0)}function Yu(o){let c=ex(o);return c.map((d,u)=>u===c.length-1?d.pathname:d.pathnameBase)}function Ao(o,c,d,u=!1){let m;typeof o=="string"?m=Un(o):(m={...o},Ge(!m.pathname||!m.pathname.includes("?"),Nu("?","pathname","search",m)),Ge(!m.pathname||!m.pathname.includes("#"),Nu("#","pathname","hash",m)),Ge(!m.search||!m.search.includes("#"),Nu("#","search","hash",m)));let h=o===""||m.pathname==="",y=h?"/":m.pathname,x;if(y==null)x=d;else{let g=c.length-1;if(!u&&y.startsWith("..")){let N=y.split("/");for(;N[0]==="..";)N.shift(),g-=1;m.pathname=N.join("/")}x=g>=0?c[g]:"/"}let R=Pv(m,x),z=y&&y!=="/"&&y.endsWith("/"),C=(h||y===".")&&d.endsWith("/");return!R.pathname.endsWith("/")&&(z||C)&&(R.pathname+="/"),R}var lp=o=>o.replace(/[\\/]{2,}/g,"/"),aa=o=>lp(o.join("/"));function Bn(o,c=0){let d=o.length;for(;d>c&&o.charCodeAt(d-1)===47;)d--;return d===o.length?o:o.slice(0,d)}var tx=o=>Bn(o).replace(/^\/*/,"/"),ax=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,lx=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,nx=class{constructor(o,c,d,u=!1){this.status=o,this.statusText=c||"",this.internal=u,d instanceof Error?(this.data=d.toString(),this.error=d):this.data=d}};function ix(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function rx(o){let c=o.map(d=>d.route.path).filter(Boolean);return aa(c)||"/"}var np=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function ip(o,c){let d=o;if(typeof d!="string"||!To.test(d))return{absoluteURL:void 0,isExternal:!1,to:d};let u=d,m=!1;if(np)try{let h=new URL(window.location.href),y=$g.test(d)?new URL(_v(d,h.protocol)):new URL(d),x=La(y.pathname,c);y.origin===h.origin&&x!=null?d=x+y.search+y.hash:m=!0}catch{Xt(!1,`<Link to="${d}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:m,to:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var rp=["POST","PUT","PATCH","DELETE"];new Set(rp);var ox=["GET",...rp];new Set(ox);var sx=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function cx(o){try{return sx.includes(new URL(o).protocol)}catch{return!1}}var qn=v.createContext(null);qn.displayName="DataRouter";var zo=v.createContext(null);zo.displayName="DataRouterState";var op=v.createContext(!1);function ux(){return v.useContext(op)}var sp=v.createContext({isTransitioning:!1});sp.displayName="ViewTransition";var dx=v.createContext(new Map);dx.displayName="Fetchers";var fx=v.createContext(null);fx.displayName="Await";var Bt=v.createContext(null);Bt.displayName="Navigation";var Vi=v.createContext(null);Vi.displayName="Location";var la=v.createContext({outlet:null,matches:[],isDataRoute:!1});la.displayName="Route";var Ku=v.createContext(null);Ku.displayName="RouteError";var cp="REACT_ROUTER_ERROR",hx="REDIRECT",mx="ROUTE_ERROR_RESPONSE";function gx(o){if(o.startsWith(`${cp}:${hx}:{`))try{let c=JSON.parse(o.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch{}}function px(o){if(o.startsWith(`${cp}:${mx}:{`))try{let c=JSON.parse(o.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new nx(c.status,c.statusText,c.data)}catch{}}function yx(o,{relative:c}={}){Ge(Gn(),"useHref() may be used only in the context of a <Router> component.");let{basename:d,navigator:u}=v.useContext(Bt),{hash:m,pathname:h,search:y}=Yi(o,{relative:c}),x=h;return d!=="/"&&(x=h==="/"?d:aa([d,h])),u.createHref({pathname:x,search:y,hash:m})}function Gn(){return v.useContext(Vi)!=null}function Rt(){return Ge(Gn(),"useLocation() may be used only in the context of a <Router> component."),v.useContext(Vi).location}var up="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function dp(o){v.useContext(Bt).static||v.useLayoutEffect(o)}function Qu(){let{isDataRoute:o}=v.useContext(la);return o?zx():vx()}function vx(){Ge(Gn(),"useNavigate() may be used only in the context of a <Router> component.");let o=v.useContext(qn),{basename:c,navigator:d}=v.useContext(Bt),{matches:u}=v.useContext(la),{pathname:m}=Rt(),h=JSON.stringify(Yu(u)),y=v.useRef(!1);return dp(()=>{y.current=!0}),v.useCallback((R,z={})=>{if(Xt(y.current,up),!y.current)return;if(typeof R=="number"){d.go(R);return}let C=Ao(R,JSON.parse(h),m,z.relative==="path");o==null&&c!=="/"&&(C.pathname=C.pathname==="/"?c:aa([c,C.pathname])),Vu(typeof R=="string"?R:Vl(R),d.createHref(C),Iu(d),"reject"),(z.replace?d.replace:d.push)(C,z.state,z)},[c,d,h,m,o])}v.createContext(null);function fp(){let{matches:o}=v.useContext(la),c=o[o.length-1];return(c==null?void 0:c.params)??{}}function Yi(o,{relative:c}={}){let{matches:d}=v.useContext(la),{pathname:u}=Rt(),m=JSON.stringify(Yu(d));return v.useMemo(()=>Ao(o,JSON.parse(m),u,c==="path"),[o,m,u,c])}function xx(o,c){return hp(o,c)}function hp(o,c,d){var _;Ge(Gn(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=v.useContext(Bt),{matches:m}=v.useContext(la),h=m[m.length-1],y=h?h.params:{},x=h?h.pathname:"/",R=h?h.pathnameBase:"/",z=h&&h.route;{let G=z&&z.path||"";gp(x,!z||G.endsWith("*")||G.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${x}" (under <Route path="${G}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${G}"> to <Route path="${G==="/"?"*":`${G}/*`}">.`)}let C=Rt(),g;if(c){let G=typeof c=="string"?Un(c):c;Ge(R==="/"||((_=G.pathname)==null?void 0:_.startsWith(R)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${R}" but pathname "${G.pathname}" was given in the \`location\` prop.`),g=G}else g=C;let N=g.pathname||"/",k=N;if(R!=="/"){let G=R.replace(/^\//,"").split("/");k="/"+N.replace(/^\//,"").split("/").slice(G.length).join("/")}let q=d&&d.state.matches.length?d.state.matches.map(G=>Object.assign(G,{route:d.manifest[G.route.id]||G.route})):Wg(o,{pathname:k});Xt(z||q!=null,`No routes matched location "${g.pathname}${g.search}${g.hash}" `),Xt(q==null||q[q.length-1].route.element!==void 0||q[q.length-1].route.Component!==void 0||q[q.length-1].route.lazy!==void 0,`Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let H=Rx(q&&q.map(G=>Object.assign({},G,{params:Object.assign({},y,G.params),pathname:aa([R,u.encodeLocation?u.encodeLocation(G.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:G.pathname]),pathnameBase:G.pathnameBase==="/"?R:aa([R,u.encodeLocation?u.encodeLocation(G.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:G.pathnameBase])})),m,d);return c&&H?v.createElement(Vi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...g},navigationType:"POP"}},H):H}function bx(){let o=Ax(),c=ix(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),d=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",m={padding:"0.5rem",backgroundColor:u},h={padding:"2px 4px",backgroundColor:u},y=null;return console.error("Error handled by React Router default ErrorBoundary:",o),y=v.createElement(v.Fragment,null,v.createElement("p",null,"💿 Hey developer 👋"),v.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",v.createElement("code",{style:h},"ErrorBoundary")," or"," ",v.createElement("code",{style:h},"errorElement")," prop on your route.")),v.createElement(v.Fragment,null,v.createElement("h2",null,"Unexpected Application Error!"),v.createElement("h3",{style:{fontStyle:"italic"}},c),d?v.createElement("pre",{style:m},d):null,y)}var wx=v.createElement(bx,null),mp=class extends v.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,c){return c.location!==o.location||c.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:c.error,location:c.location,revalidation:o.revalidation||c.revalidation}}componentDidCatch(o,c){this.props.onError?this.props.onError(o,c):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const d=px(o.digest);d&&(o=d)}let c=o!==void 0?v.createElement(la.Provider,{value:this.props.routeContext},v.createElement(Ku.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?v.createElement(Sx,{error:o},c):c}};mp.contextType=op;var Ru=new WeakMap;function Sx({children:o,error:c}){let{basename:d,navigator:u}=v.useContext(Bt);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let m=gx(c.digest);if(m){let h=Ru.get(c);if(h)throw h;let y=ip(m.location,d),x=y.absoluteURL||y.to;if(Vu(m.location,x,Iu(u),"allow-explicit"),cx(x))throw new Error("Invalid redirect location");if(np&&!Ru.get(c))if(y.isExternal||m.reloadDocument)window.location.href=x;else{const R=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(y.to,{replace:m.replace}));throw Ru.set(c,R),R}return v.createElement("meta",{httpEquiv:"refresh",content:`0;url=${x}`})}}return o}function Nx({routeContext:o,match:c,children:d}){let u=v.useContext(qn);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),v.createElement(la.Provider,{value:o},d)}function Rx(o,c=[],d){let u=d==null?void 0:d.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(c.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let m=o,h=u==null?void 0:u.errors;if(h!=null){let C=m.findIndex(g=>g.route.id&&(h==null?void 0:h[g.route.id])!==void 0);Ge(C>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`),m=m.slice(0,Math.min(m.length,C+1))}let y=!1,x=-1;if(d&&u){y=u.renderFallback;for(let C=0;C<m.length;C++){let g=m[C];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(x=C),g.route.id){let{loaderData:N,errors:k}=u,q=g.route.loader&&!N.hasOwnProperty(g.route.id)&&(!k||k[g.route.id]===void 0);if(g.route.lazy||q){d.isStatic&&(y=!0),x>=0?m=m.slice(0,x+1):m=[m[0]];break}}}}let R=d==null?void 0:d.onError,z=u&&R?(C,g)=>{var N,k;R(C,{location:u.location,params:((k=(N=u.matches)==null?void 0:N[0])==null?void 0:k.params)??{},pattern:rx(u.matches),errorInfo:g})}:void 0;return m.reduceRight((C,g,N)=>{let k,q=!1,H=null,_=null;u&&(k=h&&g.route.id?h[g.route.id]:void 0,H=g.route.errorElement||wx,y&&(x<0&&N===0?(gp("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),q=!0,_=null):x===N&&(q=!0,_=g.route.hydrateFallbackElement||null)));let G=c.concat(m.slice(0,N+1)),Q=()=>{let B;return k?B=H:q?B=_:g.route.Component?B=v.createElement(g.route.Component,null):g.route.element?B=g.route.element:B=C,v.createElement(Nx,{match:g,routeContext:{outlet:C,matches:G,isDataRoute:u!=null},children:B})};return u&&(g.route.ErrorBoundary||g.route.errorElement||N===0)?v.createElement(mp,{location:u.location,revalidation:u.revalidation,component:H,error:k,children:Q(),routeContext:{outlet:null,matches:G,isDataRoute:!0},onError:z}):Q()},null)}function Xu(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function jx(o){let c=v.useContext(qn);return Ge(c,Xu(o)),c}function Ex(o){let c=v.useContext(zo);return Ge(c,Xu(o)),c}function Cx(o){let c=v.useContext(la);return Ge(c,Xu(o)),c}function Zu(o){let c=Cx(o),d=c.matches[c.matches.length-1];return Ge(d.route.id,`${o} can only be used on routes that contain a unique "id"`),d.route.id}function Tx(){return Zu("useRouteId")}function Ax(){var u;let o=v.useContext(Ku),c=Ex("useRouteError"),d=Zu("useRouteError");return o!==void 0?o:(u=c.errors)==null?void 0:u[d]}function zx(){let{router:o}=jx("useNavigate"),c=Zu("useNavigate"),d=v.useRef(!1);return dp(()=>{d.current=!0}),v.useCallback(async(m,h={})=>{Xt(d.current,up),d.current&&(typeof m=="number"?await o.navigate(m):await o.navigate(m,{fromRouteId:c,...h}))},[o,c])}var Gg={};function gp(o,c,d){!c&&!Gg[o]&&(Gg[o]=!0,Xt(!1,d))}v.memo(Dx);function Dx({routes:o,manifest:c,future:d,state:u,isStatic:m,onError:h}){return hp(o,void 0,{manifest:c,state:u,isStatic:m,onError:h})}function Ox({to:o,replace:c,state:d,relative:u}){Ge(Gn(),"<Navigate> may be used only in the context of a <Router> component.");let{static:m,navigator:h}=v.useContext(Bt);Xt(!m,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:y}=v.useContext(la),{pathname:x}=Rt(),R=Qu(),z=Ao(o,Yu(y),x,u==="path");Vu(typeof o=="string"?o:Vl(o),h.createHref(z),Iu(h),"reject");let C=JSON.stringify(z);return v.useEffect(()=>{R(JSON.parse(C),{replace:c,state:d,relative:u})},[R,C,u,c,d]),null}function Nt(o){Ge(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Mx({basename:o="/",children:c=null,location:d,navigationType:u="POP",navigator:m,static:h=!1,useTransitions:y}){Ge(!Gn(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let x=o.replace(/^\/*/,"/"),R=v.useMemo(()=>({basename:x,navigator:m,static:h,useTransitions:y,future:{}}),[x,m,h,y]);typeof d=="string"&&(d=Un(d));let{pathname:z="/",search:C="",hash:g="",state:N=null,key:k="default",mask:q}=d,H=v.useMemo(()=>{let _=La(z,x);return _==null?null:{location:{pathname:_,search:C,hash:g,state:N,key:k,mask:q},navigationType:u}},[x,z,C,g,N,k,u,q]);return Xt(H!=null,`<Router basename="${x}"> is not able to match the URL "${z}${C}${g}" because it does not start with the basename, so the <Router> won't render anything.`),H==null?null:v.createElement(Bt.Provider,{value:R},v.createElement(Vi.Provider,{children:c,value:H}))}function kx({children:o,location:c}){return xx(Hu(o),c)}function Hu(o,c=[]){let d=[];return v.Children.forEach(o,(u,m)=>{if(!v.isValidElement(u))return;let h=[...c,m];if(u.type===v.Fragment){d.push.apply(d,Hu(u.props.children,h));return}Ge(u.type===Nt,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ge(!u.props.index||!u.props.children,"An index route cannot have child routes.");let y={id:u.props.id||h.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(y.children=Hu(u.props.children,h)),d.push(y)}),d}var No="get",Ro="application/x-www-form-urlencoded";function Do(o){return typeof HTMLElement<"u"&&o instanceof HTMLElement}function _x(o){return Do(o)&&o.tagName.toLowerCase()==="button"}function Hx(o){return Do(o)&&o.tagName.toLowerCase()==="form"}function Bx(o){return Do(o)&&o.tagName.toLowerCase()==="input"}function Lx(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Ux(o,c){return o.button===0&&(!c||c==="_self")&&!Lx(o)}function Bu(o=""){return new URLSearchParams(typeof o=="string"||Array.isArray(o)||o instanceof URLSearchParams?o:Object.keys(o).reduce((c,d)=>{let u=o[d];return c.concat(Array.isArray(u)?u.map(m=>[d,m]):[[d,u]])},[]))}function qx(o,c){let d=Bu(o);return c&&c.forEach((u,m)=>{d.has(m)||c.getAll(m).forEach(h=>{d.append(m,h)})}),d}var So=null;function Gx(){if(So===null)try{new FormData(document.createElement("form"),0),So=!1}catch{So=!0}return So}var Ix=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function ju(o){return o!=null&&!Ix.has(o)?(Xt(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ro}"`),null):o}function Vx(o,c){let d,u,m,h,y;if(Hx(o)){let x=o.getAttribute("action");u=x?La(x,c):null,d=o.getAttribute("method")||No,m=ju(o.getAttribute("enctype"))||Ro,h=new FormData(o)}else if(_x(o)||Bx(o)&&(o.type==="submit"||o.type==="image")){let x=o.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let R=o.getAttribute("formaction")||x.getAttribute("action");if(u=R?La(R,c):null,d=o.getAttribute("formmethod")||x.getAttribute("method")||No,m=ju(o.getAttribute("formenctype"))||ju(x.getAttribute("enctype"))||Ro,h=new FormData(x,o),!Gx()){let{name:z,type:C,value:g}=o;if(C==="image"){let N=z?`${z}.`:"";h.append(`${N}x`,"0"),h.append(`${N}y`,"0")}else z&&h.append(z,g)}}else{if(Do(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');d=No,u=null,m=Ro,y=o}return h&&m==="text/plain"&&(y=h,h=void 0),{action:u,method:d.toLowerCase(),encType:m,formData:h,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function $u(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function pp(o,c,d,u){let m=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return d?m.pathname.endsWith("/")?m.pathname=`${m.pathname}_.${u}`:m.pathname=`${m.pathname}.${u}`:m.pathname==="/"?m.pathname=`_root.${u}`:c&&La(m.pathname,c)==="/"?m.pathname=`${Bn(c)}/_root.${u}`:m.pathname=`${Bn(m.pathname)}.${u}`,m}async function Yx(o,c){if(o.id in c)return c[o.id];try{let d=await import(o.module);return c[o.id]=d,d}catch(d){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(d),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Kx(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function Qx(o,c,d){let u=await Promise.all(o.map(async m=>{let h=c.routes[m.route.id];if(h){let y=await Yx(h,d);return y.links?y.links():[]}return[]}));return Fx(u.flat(1).filter(Kx).filter(m=>m.rel==="stylesheet"||m.rel==="preload").map(m=>m.rel==="stylesheet"?{...m,rel:"prefetch",as:"style"}:{...m,rel:"prefetch"}))}function Ig(o,c,d,u,m,h){let y=(R,z)=>d[z]?R.route.id!==d[z].route.id:!0,x=(R,z)=>{var C;return d[z].pathname!==R.pathname||((C=d[z].route.path)==null?void 0:C.endsWith("*"))&&d[z].params["*"]!==R.params["*"]};return h==="assets"?c.filter((R,z)=>y(R,z)||x(R,z)):h==="data"?c.filter((R,z)=>{var g;let C=u.routes[R.route.id];if(!C||!C.hasLoader)return!1;if(y(R,z)||x(R,z))return!0;if(R.route.shouldRevalidate){let N=R.route.shouldRevalidate({currentUrl:new URL(m.pathname+m.search+m.hash,window.origin),currentParams:((g=d[0])==null?void 0:g.params)||{},nextUrl:new URL(o,window.origin),nextParams:R.params,defaultShouldRevalidate:!0});if(typeof N=="boolean")return N}return!0}):[]}function Xx(o,c,{includeHydrateFallback:d}={}){return Zx(o.map(u=>{let m=c.routes[u.route.id];if(!m)return[];let h=[m.module];return m.clientActionModule&&(h=h.concat(m.clientActionModule)),m.clientLoaderModule&&(h=h.concat(m.clientLoaderModule)),d&&m.hydrateFallbackModule&&(h=h.concat(m.hydrateFallbackModule)),m.imports&&(h=h.concat(m.imports)),h}).flat(1))}function Zx(o){return[...new Set(o)]}function $x(o){let c={},d=Object.keys(o).sort();for(let u of d)c[u]=o[u];return c}function Fx(o,c){let d=new Set;return new Set(c),o.reduce((u,m)=>{let h=JSON.stringify($x(m));return d.has(h)||(d.add(h),u.push({key:h,link:m})),u},[])}function Fu(){let o=v.useContext(qn);return $u(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function Jx(){let o=v.useContext(zo);return $u(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var Ju=v.createContext(void 0);Ju.displayName="FrameworkContext";function Oo(){let o=v.useContext(Ju);return $u(o,"You must render this element inside a <HydratedRouter> element"),o}function Wx(o,c){let d=v.useContext(Ju),[u,m]=v.useState(!1),[h,y]=v.useState(!1),{onFocus:x,onBlur:R,onMouseEnter:z,onMouseLeave:C,onTouchStart:g}=c,N=v.useRef(null);v.useEffect(()=>{if(o==="render"&&y(!0),o==="viewport"){let H=G=>{G.forEach(Q=>{y(Q.isIntersecting)})},_=new IntersectionObserver(H,{threshold:.5});return N.current&&_.observe(N.current),()=>{_.disconnect()}}},[o]),v.useEffect(()=>{if(u){let H=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(H)}}},[u]);let k=()=>{m(!0)},q=()=>{m(!1),y(!1)};return d?o!=="intent"?[h,N,{}]:[h,N,{onFocus:Ui(x,k),onBlur:Ui(R,q),onMouseEnter:Ui(z,k),onMouseLeave:Ui(C,q),onTouchStart:Ui(g,k)}]:[!1,N,{}]}function Ui(o,c){return d=>{o&&o(d),d.defaultPrevented||c(d)}}function Px({page:o,...c}){let d=ux(),{nonce:u}=Oo(),{router:m}=Fu(),h=v.useMemo(()=>Wg(m.routes,o,m.basename),[m.routes,o,m.basename]);return h?(c.nonce==null&&u&&(c={...c,nonce:u}),d?v.createElement(tb,{page:o,matches:h,...c}):v.createElement(ab,{page:o,matches:h,...c})):null}function eb(o){let{manifest:c,routeModules:d}=Oo(),[u,m]=v.useState([]);return v.useEffect(()=>{let h=!1;return Qx(o,c,d).then(y=>{h||m(y)}),()=>{h=!0}},[o,c,d]),u}function tb({page:o,matches:c,...d}){let u=Rt(),{future:m}=Oo(),{basename:h}=Fu(),y=v.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let x=pp(o,h,m.v8_trailingSlashAwareDataRequests,"rsc"),R=!1,z=[];for(let C of c)typeof C.route.shouldRevalidate=="function"?R=!0:z.push(C.route.id);return R&&z.length>0&&x.searchParams.set("_routes",z.join(",")),[x.pathname+x.search]},[h,m.v8_trailingSlashAwareDataRequests,o,u,c]);return v.createElement(v.Fragment,null,y.map(x=>v.createElement("link",{key:x,rel:"prefetch",as:"fetch",href:x,...d})))}function ab({page:o,matches:c,...d}){let u=Rt(),{future:m,manifest:h,routeModules:y}=Oo(),{basename:x}=Fu(),{loaderData:R,matches:z}=Jx(),C=v.useMemo(()=>Ig(o,c,z,h,u,"data"),[o,c,z,h,u]),g=v.useMemo(()=>Ig(o,c,z,h,u,"assets"),[o,c,z,h,u]),N=v.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let H=new Set,_=!1;if(c.forEach(Q=>{var I;let B=h.routes[Q.route.id];!B||!B.hasLoader||(!C.some(ie=>ie.route.id===Q.route.id)&&Q.route.id in R&&((I=y[Q.route.id])!=null&&I.shouldRevalidate)||B.hasClientLoader?_=!0:H.add(Q.route.id))}),H.size===0)return[];let G=pp(o,x,m.v8_trailingSlashAwareDataRequests,"data");return _&&H.size>0&&G.searchParams.set("_routes",c.filter(Q=>H.has(Q.route.id)).map(Q=>Q.route.id).join(",")),[G.pathname+G.search]},[x,m.v8_trailingSlashAwareDataRequests,R,u,h,C,c,o,y]),k=v.useMemo(()=>Xx(g,h),[g,h]),q=eb(g);return v.createElement(v.Fragment,null,N.map(H=>v.createElement("link",{key:H,rel:"prefetch",as:"fetch",href:H,...d})),k.map(H=>v.createElement("link",{key:H,rel:"modulepreload",href:H,...d})),q.map(({key:H,link:_})=>v.createElement("link",{key:H,nonce:d.nonce,..._,crossOrigin:_.crossOrigin??d.crossOrigin})))}function lb(...o){return c=>{o.forEach(d=>{typeof d=="function"?d(c):d!=null&&(d.current=c)})}}var nb=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{nb&&(window.__reactRouterVersion="7.18.7")}catch{}function ib({basename:o,children:c,useTransitions:d,window:u}){let m=v.useRef();m.current==null&&(m.current=Hv({window:u,v5Compat:!0}));let h=m.current,[y,x]=v.useState({action:h.action,location:h.location}),R=v.useCallback(z=>{d===!1?x(z):v.startTransition(()=>x(z))},[d]);return v.useLayoutEffect(()=>h.listen(R),[h,R]),v.createElement(Mx,{basename:o,children:c,location:y.location,navigationType:y.action,navigator:h,useTransitions:d})}var ne=v.forwardRef(function({onClick:c,discover:d="render",prefetch:u="none",relative:m,reloadDocument:h,replace:y,mask:x,state:R,target:z,to:C,preventScrollReset:g,viewTransition:N,defaultShouldRevalidate:k,...q},H){let{basename:_,navigator:G,useTransitions:Q}=v.useContext(Bt),B=typeof C=="string"&&To.test(C),I=ip(C,_);C=I.to;let ie=yx(C,{relative:m}),xe=Rt(),L=null;if(x){let V=Ao(x,[],xe.mask?xe.mask.pathname:"/",!0);_!=="/"&&(V.pathname=V.pathname==="/"?_:aa([_,V.pathname])),L=G.createHref(V)}let[X,$,F]=Wx(u,q),we=cb(C,{replace:y,mask:x,state:R,target:z,preventScrollReset:g,relative:m,viewTransition:N,defaultShouldRevalidate:k,useTransitions:Q});function he(V){c&&c(V),V.defaultPrevented||we(V)}let Y=!(I.isExternal||h),J=(Y?L:void 0)||I.absoluteURL||ie;Jg(J);let be=v.createElement("a",{...q,...F,href:J,onClick:Y?he:c,ref:lb(H,$),target:z,"data-discover":!B&&d==="render"?"true":void 0});return X&&!B?v.createElement(v.Fragment,null,be,v.createElement(Px,{page:ie})):be});ne.displayName="Link";var rb=v.forwardRef(function({"aria-current":c="page",caseSensitive:d=!1,className:u="",end:m=!1,style:h,to:y,viewTransition:x,children:R,...z},C){let g=Yi(y,{relative:z.relative}),N=Rt(),k=v.useContext(zo),{navigator:q,basename:H}=v.useContext(Bt),_=k!=null&&gb(g)&&x===!0,G=q.encodeLocation?q.encodeLocation(g).pathname:g.pathname,Q=N.pathname,B=k&&k.navigation&&k.navigation.location?k.navigation.location.pathname:null;d||(Q=Q.toLowerCase(),B=B?B.toLowerCase():null,G=G.toLowerCase()),B&&H&&(B=La(B,H)||B);const I=G!=="/"&&G.endsWith("/")?G.length-1:G.length;let ie=Q===G||!m&&Q.startsWith(G)&&Q.charAt(I)==="/",xe=B!=null&&(B===G||!m&&B.startsWith(G)&&B.charAt(G.length)==="/"),L={isActive:ie,isPending:xe,isTransitioning:_},X=ie?c:void 0,$;typeof u=="function"?$=u(L):$=[u,ie?"active":null,xe?"pending":null,_?"transitioning":null].filter(Boolean).join(" ");let F=typeof h=="function"?h(L):h;return v.createElement(ne,{...z,"aria-current":X,className:$,ref:C,style:F,to:y,viewTransition:x},typeof R=="function"?R(L):R)});rb.displayName="NavLink";var ob=v.forwardRef(({discover:o="render",fetcherKey:c,navigate:d,reloadDocument:u,replace:m,state:h,method:y=No,action:x,onSubmit:R,relative:z,preventScrollReset:C,viewTransition:g,defaultShouldRevalidate:N,...k},q)=>{let{useTransitions:H}=v.useContext(Bt),_=hb(),G=mb(x,{relative:z}),Q=y.toLowerCase()==="get"?"get":"post",B=typeof x=="string"&&To.test(x),I=ie=>{if(R&&R(ie),ie.defaultPrevented)return;ie.preventDefault();let xe=ie.nativeEvent.submitter,L=(xe==null?void 0:xe.getAttribute("formmethod"))||y,X=()=>_(xe||ie.currentTarget,{fetcherKey:c,method:L,navigate:d,replace:m,state:h,relative:z,preventScrollReset:C,viewTransition:g,defaultShouldRevalidate:N});H&&d!==!1?v.startTransition(()=>X()):X()};return v.createElement("form",{ref:q,method:Q,action:G,onSubmit:u?R:I,...k,"data-discover":!B&&o==="render"?"true":void 0})});ob.displayName="Form";function sb(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function yp(o){let c=v.useContext(qn);return Ge(c,sb(o)),c}function cb(o,{target:c,replace:d,mask:u,state:m,preventScrollReset:h,relative:y,viewTransition:x,defaultShouldRevalidate:R,useTransitions:z}={}){let C=Qu(),g=Rt(),N=Yi(o,{relative:y});return v.useCallback(k=>{if(Ux(k,c)){k.preventDefault();let q=d!==void 0?d:Vl(g)===Vl(N),H=()=>C(o,{replace:q,mask:u,state:m,preventScrollReset:h,relative:y,viewTransition:x,defaultShouldRevalidate:R});z?v.startTransition(()=>H()):H()}},[g,C,N,d,u,m,c,o,h,y,x,R,z])}function ub(o){Xt(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=v.useRef(Bu(o)),d=v.useRef(!1),u=Rt(),m=v.useMemo(()=>qx(u.search,d.current?null:c.current),[u.search]),h=Qu(),y=v.useCallback((x,R)=>{const z=Bu(typeof x=="function"?x(new URLSearchParams(m)):x);d.current=!0,h("?"+z,R)},[h,m]);return[m,y]}var db=0,fb=()=>`__${String(++db)}__`;function hb(){let{router:o}=yp("useSubmit"),{basename:c}=v.useContext(Bt),d=Tx(),u=o.fetch,m=o.navigate;return v.useCallback(async(h,y={})=>{let{action:x,method:R,encType:z,formData:C,body:g}=Vx(h,c);if(y.navigate===!1){let N=y.fetcherKey||fb();await u(N,d,y.action||x,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:C,body:g,formMethod:y.method||R,formEncType:y.encType||z,flushSync:y.flushSync})}else await m(y.action||x,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:C,body:g,formMethod:y.method||R,formEncType:y.encType||z,replace:y.replace,state:y.state,fromRouteId:d,flushSync:y.flushSync,viewTransition:y.viewTransition})},[u,m,c,d])}function mb(o,{relative:c}={}){let{basename:d}=v.useContext(Bt),u=v.useContext(la);Ge(u,"useFormAction must be used inside a RouteContext");let[m]=u.matches.slice(-1),h={...Yi(o||".",{relative:c})},y=Rt();if(o==null){h.search=y.search;let R=new URLSearchParams(h.search),z=R.getAll("index");if(z.some(g=>g==="")){R.delete("index"),z.filter(N=>N).forEach(N=>R.append("index",N));let g=R.toString();h.search=g?`?${g}`:""}}(!o||o===".")&&m.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),d!=="/"&&(h.pathname=h.pathname==="/"?d:aa([d,h.pathname]));let x=Vl(h);return Jg(x),x}function gb(o,{relative:c}={}){let d=v.useContext(sp);Ge(d!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=yp("useViewTransitionState"),m=Yi(o,{relative:c});if(!d.isTransitioning)return!1;let h=La(d.currentLocation.pathname,u)||d.currentLocation.pathname,y=La(d.nextLocation.pathname,u)||d.nextLocation.pathname;return jo(m.pathname,y)!=null||jo(m.pathname,h)!=null}const pb="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",yb=({onComplete:o})=>{const[c,d]=v.useState("visible");if(v.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){const x=window.setTimeout(()=>{d("done"),o==null||o()},150);return()=>window.clearTimeout(x)}const h=window.setTimeout(()=>{d("leaving")},550),y=window.setTimeout(()=>{d("done"),o==null||o()},1200);return()=>{window.clearTimeout(h),window.clearTimeout(y)}},[o]),c==="done")return null;const u=c==="leaving";return r.jsx("div",{role:"status","aria-label":"Loading Wedding Car Rental Ranchi","aria-live":"polite",onClick:()=>{d("leaving"),window.setTimeout(()=>{d("done"),o==null||o()},250)},style:{position:"fixed",inset:0,zIndex:9999,backgroundColor:"#152a16",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",userSelect:"none",transform:u?"translateY(-100%)":"translateY(0)",opacity:u?.92:1,transition:"transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease",pointerEvents:u?"none":"auto"},children:r.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"20px",padding:"24px",transform:u?"translateY(-24px) scale(0.96)":"translateY(0) scale(1)",opacity:u?0:1,transition:"transform 0.45s ease, opacity 0.35s ease"},children:[r.jsx("img",{src:pb,alt:"Wedding Car Rental Ranchi",style:{width:"min(360px, 78vw)",height:"auto",display:"block"}}),r.jsx("span",{style:{width:"72px",height:"2px",backgroundColor:"#c2a05b",display:"block",transformOrigin:"center",transform:u?"scaleX(0)":"scaleX(1)",transition:"transform 0.45s ease"}})]})})};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),vp=(...o)=>o.filter((c,d,u)=>!!c&&c.trim()!==""&&u.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=v.forwardRef(({color:o="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:u,className:m="",children:h,iconNode:y,...x},R)=>v.createElement("svg",{ref:R,...xb,width:c,height:c,stroke:o,strokeWidth:u?Number(d)*24/Number(c):d,className:vp("lucide",m),...x},[...y.map(([z,C])=>v.createElement(z,C)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=(o,c)=>{const d=v.forwardRef(({className:u,...m},h)=>v.createElement(bb,{ref:h,iconNode:c,className:vp(`lucide-${vb(o)}`,u),...m}));return d.displayName=`${o}`,d};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Sb=ve("ArrowRight",wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],xp=ve("Award",Nb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],jb=ve("Calculator",Rb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Lu=ve("Camera",Eb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],Tb=ve("Car",Cb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Il=ve("Check",Ab);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Db=ve("ChevronDown",zb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Eu=ve("ChevronLeft",Ob);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Gi=ve("ChevronRight",Mb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],_b=ve("CircleCheck",kb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],bp=ve("Clock",Hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Lb=ve("Copy",Bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],qb=ve("Facebook",Ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],Ib=ve("Film",Gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],Uu=ve("Flower2",Vb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["line",{x1:"3",x2:"15",y1:"22",y2:"22",key:"xegly4"}],["line",{x1:"4",x2:"14",y1:"9",y2:"9",key:"xcnuvu"}],["path",{d:"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18",key:"16j0yd"}],["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",key:"7cu91f"}]],Kb=ve("Fuel",Yb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]],Xb=ve("Images",Qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],$b=ve("Instagram",Zb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],Mo=ve("Mail",Fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Wu=ve("MapPin",Jb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],ko=ve("MessageCircle",Wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],e1=ve("Navigation",Pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],wp=ve("Pause",t1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],Eo=ve("Phone",a1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],qu=ve("Play",l1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],i1=ve("RotateCcw",n1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],Co=ve("Search",r1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Pu=ve("ShieldCheck",o1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],c1=ve("SkipBack",s1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],d1=ve("SkipForward",u1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],h1=ve("SlidersHorizontal",f1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Sp=ve("Sparkles",m1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],p1=ve("Star",g1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],Np=ve("UserCheck",y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ba=ve("X",v1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],b1=ve("Youtube",x1),w1="919835000000";function In(o,c){const d=c&&c.trim().length>0?c.trim():"[Date]",u=`Hi, I'd like to check availability for the ${o} for my wedding in Ranchi on ${d}`;return`https://wa.me/${w1}?text=${encodeURIComponent(u)}`}const Ht={since:"2002",title:"Operating in Ranchi Since 2002",weddingsServed:"1,400+ Royal Baraats & Vidaais",venues:["Kanke Road","Morabadi","Radisson Blu","Chanakya BNR"],summary:"Two decades of white-glove wedding transport curated specifically for Ranchi families, hotel porte-cochères, and heritage baraat routes across Jharkhand."},Ln={arrivalWindow:"30–45 minutes",title:"On-Time Muhurat & Standby Backup Guarantee",description:"Every reserved vehicle arrives 30–45 minutes before your scheduled muhurat or pickup time, freshly detailed and fuelled. During peak lagan dates, we maintain a standby luxury backup vehicle in Ranchi so an unexpected delay, traffic snag, or mechanical check never disrupts your ceremony."},Hn={primary:"Ranchi City",outstation:["Jamshedpur","Dhanbad","Hazaribagh","Bokaro","Deoghar"],terms:"Base packages include local Ranchi city limits (Kanke Road, Morabadi, Bariatu, Doranda, Lalpur, and Hinoo). Outstation weddings to Jamshedpur, Dhanbad, Hazaribagh, Bokaro, and Deoghar incur transparent highway per-km charges, NHAI tolls, state/parking permits, and driver overnight allowance quoted in advance. Heritage vintage cars travel to outstation venues strictly via flatbed carrier."},Ii=[{id:"booking-deposit",question:"How far in advance should I book, and what is the deposit policy?",answer:"For peak Jharkhand lagan seasons (November–February and April–May), we recommend reserving flagship models like the Rolls-Royce Ghost or 1923 Silver Ghost 60–90 days in advance. A 30% booking deposit locks your vehicle and muhurat slot; the remaining 70% is payable 48 hours before dispatch (or on-site prior to departure for approved bookings). We accept UPI, NEFT/RTGS bank transfer, and cash."},{id:"overtime-delays",question:"How are baraat, pheras, or vidaai delays billed?",answer:"We understand Indian wedding schedules shift organically. A 20-minute grace period is always extended beyond your base 8-hour (luxury) or 6-hour (vintage) window. Additional time is billed transparently per extra hour at the vehicle’s listed overtime rate (typically ₹4,000–₹14,000/hr depending on the model) plus extra kilometres only if you exceed the included distance allowance."},{id:"decoration-rules",question:"What floral decoration is included, and can we bring our own florist?",answer:"Every booking includes curated fresh floral bonnet styling and satin ribbons matched to your chosen vehicle. You are welcome to hire your wedding florist at zero extra surcharge provided they follow our paint-safe mounting rules: only soft cotton/satin ties, florist foam collars, or padded suction mounts are permitted. Harsh adhesive tape, cellophane glue, metal wire, or wet dye-bleeding garlands are strictly prohibited on luxury and vintage lacquer."},{id:"cancellation-rescheduling",question:"What is your cancellation and wedding-date rescheduling policy?",answer:"Cancellations made 30 or more days before the event receive a 100% deposit refund (or full credit note). Cancellations 15–29 days prior receive a 50% refund; within 14 days the deposit is non-refundable as the lagan date is held exclusively. One complimentary wedding-date reschedule is permitted up to 15 days prior to dispatch, subject to vehicle availability on the revised date."},{id:"chauffeur-policy",question:"Can we self-drive, or are all cars chauffeur-driven?",answer:"Every vehicle in our Ranchi fleet—both modern luxury and heritage vintage—is strictly chauffeur-driven to ensure safety, insurance compliance, and seamless venue valet coordination. Modern luxury chauffeurs arrive in formal tailored dark suits with white gloves; vintage concours chauffeurs wear classic ceremonial attire or traditional turbaned livery on request."},{id:"vintage-practicalities",question:"Are vintage cars practical for full-day travel and highways?",answer:"Heritage classics like the 1923 Rolls-Royce Silver Ghost, 1956 Cadillac Series 62, and 1966 Eldorado are curated for ceremonial baraat entries, short venue transfers (up to 30–40 km locally), and pre-wedding photoshoots. Century-old open-canopy models travel at ceremonial speeds (20–35 km/h), do not have modern air-conditioning, and are staged to your venue gate via flatbed carrier. For longer routes or late-night vidaais, we recommend pairing a vintage arrival car with a modern AC flagship such as the Maybach S680 or Rolls-Royce Ghost."}],Cu="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",S1=[{label:"ABOUT US",to:"/about"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"FLEET",to:"/fleet"}],N1=[{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES & PARTNERS",to:"/venues"},{label:"STORIES",to:"/stories"},{label:"CONTACT",to:"/contact"}],R1=[{label:"ABOUT US",to:"/about"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"FLEET",to:"/fleet"},{label:"VINTAGE FLEET",to:"/vintage"},{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES & PARTNERS",to:"/venues"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"CONTACT",to:"/contact"}],j1=({invert:o=!1,searchOpen:c=!1,onOpenSearch:d})=>{const[u,m]=v.useState(!1),h=Rt(),y=In("Royal Wedding Fleet");v.useEffect(()=>{m(!1)},[h.pathname,h.search]),v.useEffect(()=>{if(!u)return;const N=document.body.style.overflow;document.body.style.overflow="hidden";const k=q=>{q.key==="Escape"&&m(!1)};return window.addEventListener("keydown",k),()=>{document.body.style.overflow=N,window.removeEventListener("keydown",k)}},[u]);const x=N=>N==="/"?h.pathname==="/":N==="/fleet"?h.pathname==="/fleet"||h.pathname.startsWith("/car/"):h.pathname===N||h.pathname.startsWith(`${N}/`),R=c?"#ffffff":o?"#9a7a38":"#c2a05b",z=c?"#ffffff":o?"#133922":"#ffffff",C=c?"#133922":"#c2a05b",g=o&&!c;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          height: 108px;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          padding: 0 24px;
        }
        .wcr-ds-header nav.wcr-ds-nav ul {
          height: 100%;
          width: calc(50vw - 135px);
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
          height: 112px;
          min-width: 230px;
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
          padding: 8px 18px;
          height: 112px;
          box-shadow: 0 10px 24px -6px rgba(21, 42, 22, 0.28);
        }
        .wcr-ds-header .wcr-ds-logo-link img {
          height: 112px;
          width: auto;
          max-width: 230px;
          object-fit: contain;
          display: block;
        }
        .wcr-ds-header .wcr-ds-logo-link.is-badged img {
          height: 100%;
          max-width: 100%;
        }

        /* Compact desktop spacing so labels never wrap or collide around 1025-1260px */
        @media only screen and (min-width: 1025px) and (max-width: 1260px) {
          .wcr-ds-header nav.wcr-ds-nav {
            height: 92px;
            padding: 0 16px;
          }
          .wcr-ds-header .wcr-ds-logo-link {
            height: 92px;
            min-width: 190px;
          }
          .wcr-ds-header .wcr-ds-logo-link.is-badged {
            height: 92px;
            padding: 6px 14px;
          }
          .wcr-ds-header .wcr-ds-logo-link img {
            height: 92px;
            max-width: 190px;
          }
          .wcr-ds-header .wcr-ds-logo-link.is-badged img {
            height: 100%;
            max-width: 100%;
          }
          .wcr-ds-header nav.wcr-ds-nav ul {
            font-size: 0.94rem;
            letter-spacing: 0.65px;
            width: calc(50vw - 110px);
          }
          .wcr-ds-header nav.wcr-ds-nav ul li {
            margin: 0 7px -4px;
          }
          .wcr-ds-header nav.wcr-ds-nav ul.left {
            padding-right: 10px;
          }
          .wcr-ds-header nav.wcr-ds-nav ul.right {
            padding-left: 10px;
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
            padding: 8px 16px;
            box-shadow: 0 10px 24px -8px rgba(21, 42, 22, 0.35);
          }
          .wcr-mb-topbar .wcr-mb-logo-link img,
          .wcr-mb-topbar img {
            height: 92px;
            width: auto;
            max-width: 200px;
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
          .curtain__header .wcr-mb-drawer-logo img,
          .wcr-mb-drawer-logo img {
            height: 96px;
            width: auto;
            max-width: 220px;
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
      `}),r.jsxs("header",{className:`ds wcr-ds-header${o?" invert":""}${c?" search":""}`,children:[r.jsxs("div",{className:"top wcr-ds-top",style:{color:R},children:[r.jsxs("div",{className:"phone wcr-ds-phone",children:[r.jsxs("a",{href:"tel:+919835000000",className:"number wcr-ds-phone-link",style:{color:R},children:[r.jsx("span",{className:"icon",style:{marginLeft:0,paddingTop:0,display:"inline-flex"},children:r.jsx(Eo,{size:18,strokeWidth:1.8})}),r.jsx("span",{children:"+91 98350 00000"})]}),r.jsxs(ne,{to:"/vintage",className:"wcr-ds-badge",style:{color:R,borderColor:R},children:[r.jsx("span",{children:"EST. 2002"}),r.jsx("span",{style:{opacity:.65},children:"·"}),r.jsx("span",{children:"VINTAGE"})]})]}),r.jsxs("div",{className:"search-lang-wrapper wcr-ds-utils",children:[r.jsx(ne,{to:"/faq",className:"magasin__link wcr-ds-util-link",style:{color:x("/faq")?"#ffffff":R,textDecoration:x("/faq")?"underline":"none"},children:"FAQ"}),r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"shop__link wcr-ds-util-link",style:{color:R},children:"WHATSAPP"}),r.jsx("button",{type:"button",className:"search wcr-ds-search-btn",onClick:d,"aria-label":"Search fleet, venues, and FAQ",style:{color:R},children:r.jsx(Co,{size:20,strokeWidth:2})})]})]}),r.jsxs("nav",{className:"wcr-ds-nav","aria-label":"Primary navigation",children:[r.jsx("ul",{className:"left",children:S1.map(N=>{const k=x(N.to);return r.jsx("li",{children:r.jsx(ne,{to:N.to,style:{color:k?c?"#133922":"#c2a05b":z,"--wcr-nav-hover":C,borderBottom:k?"2px solid #c2a05b":"2px solid transparent"},children:N.label})},N.to)})}),r.jsx("div",{className:"logo-wrapper",children:r.jsx(ne,{to:"/",className:`wcr-ds-logo-link${g?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Cu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("ul",{className:"right",children:N1.map(N=>{const k=x(N.to);return r.jsx("li",{children:r.jsx(ne,{to:N.to,style:{color:k?c?"#133922":"#c2a05b":z,"--wcr-nav-hover":C,borderBottom:k?"2px solid #c2a05b":"2px solid transparent"},children:N.label})},N.to)})})]})]}),r.jsx("div",{className:"wcr-mb-topbar",children:r.jsx(ne,{to:"/",className:`wcr-mb-logo-link${g&&!u?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Cu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("div",{className:`curtain__header wcr-mb-curtain${u?" open":""}`,"aria-hidden":!u,children:r.jsxs("div",{className:"mb wcr-mb-curtain-inner",children:[r.jsxs("div",{children:[r.jsx("div",{className:"wcr-mb-drawer-logo",children:r.jsx(ne,{to:"/",onClick:()=>m(!1),children:r.jsx("img",{src:Cu,alt:"Wedding Car Rental Ranchi"})})}),r.jsxs("ul",{className:"wcr-mb-contact-list",children:[r.jsxs("li",{children:[r.jsx(Wu,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{children:[r.jsx(Eo,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"tel:+919835000000",children:"+91 98350 00000"})]}),r.jsxs("li",{children:[r.jsx(Mo,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]})]})]}),r.jsx("nav",{"aria-label":"Mobile navigation",children:r.jsx("ul",{className:"wcr-mb-links",children:R1.map(N=>{const k=x(N.to);return r.jsx("li",{children:r.jsx(ne,{to:N.to,onClick:()=>m(!1),style:{color:k?"#c2a05b":"#ffffff"},children:N.label})},N.to)})})})]})}),u?r.jsx("button",{type:"button",className:"cart-button wcr-mb-quick-btn","aria-label":"Open global search",onClick:()=>{m(!1),d()},children:r.jsx(Co,{size:22,color:"#c2a05b",strokeWidth:2})}):r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"cart-button wcr-mb-quick-btn","aria-label":"Chat on WhatsApp",children:r.jsx(ko,{size:22,color:"#c2a05b",strokeWidth:1.8})}),r.jsxs("button",{type:"button",className:`nav-button wcr-mb-nav-btn${u?" close":""}`,"aria-label":u?"Close navigation menu":"Open navigation menu","aria-expanded":u,onClick:()=>m(N=>!N),children:[r.jsx("span",{className:"line line__1"}),r.jsx("span",{className:"line line__2"}),r.jsx("span",{className:"line line__3"})]})]})},Rp=[{slug:"rolls-royce-ghost",name:"Rolls-Royce Ghost",category:"luxury",year:"2024",chauffeurTier:"Sovereign White-Glove Chauffeur",decorStyle:"Ivory Phalaenopsis Orchid & Gold Silk",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹85,000 / 8 hrs",baseRateInr:85e3,coverage:"Ranchi, Patratu Valley, Ormanjhi",plateCode:"JH 01 WR 0001",badgeAccent:"SOVEREIGN FLAGSHIP",reviews:[{quote:"The Starlight headliner and whisper-quiet arrival at Chanakya BNR left every guest breathless.",author:"Aarav & Meera Singhania · Kanke Road",rating:5},{quote:"Impeccable white-glove timing for our daughter’s Vidaai from Radisson Blu Ranchi.",author:"Rajeshwar Prasad · Morabadi",rating:5}],trailerQuoteWords:["ARRIVE","IN","ROYAL","SILENCE"],description:"Hand-finished in English White for Ranchi’s grandest baraat processions and Chanakya BNR receptions. Its Planar Suspension glides effortlessly over Kanke Road and Patratu Valley approaches in absolute acoustic calm.",specs:[{label:"Powertrain",value:"6.75L Twin-Turbo V12"},{label:"Chauffeur",value:"Bespoke Tuxedoed Protocol Lead"},{label:"Garland Decor",value:"Fresh Thai Orchid & Gold Ribbon"},{label:"Red Carpet",value:"6-Metre Velvet Aisle & Brass Stanchions"},{label:"Cabin Amenity",value:"Starlight Headliner & Chilled Rosewater"}],highlights:[{category:"Ranchi Royal Weddings",items:["Chanakya BNR Grand Portico","Radisson Blu Main Lawn"]},{category:"Protocol & Punctuality",items:["30-Min Early Venue Staging","Dedicated Route Pilot"]},{category:"Signature Finish",items:["Coach Doors & Lambswool Mats","Zero-Logo Discreet Plates"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:12e3,extraKmRateInr:350,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Sovereign white-glove tuxedoed chauffeur (fuel & protocol included)",floralDecorOptions:{included:"Fresh ivory phalaenopsis orchid bonnet spray & silk door ribbons",customizable:"Custom floral canopy, monogrammed crest, or matching rose petals via approved florist (at actuals)"},convoyPackage:{title:"The Royal Baraat Trio",composition:"Rolls-Royce Ghost lead + 2 Mercedes-Maybach / BMW 7 Series escorts",startingRateInr:145e3,note:"Coordinated arrival timing, matching ivory floral theme & dedicated route pilot across Ranchi."}},realEvents:[{id:"rrg-ev-1",title:"Evening Baraat Arrival",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/rolls-royce-ghost.jpg",caption:"English White Ghost staged 40 minutes early beneath the Chanakya BNR portico."},{id:"rrg-ev-2",title:"Starlight Vidaai Portrait",venue:"Radisson Blu, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified Ranchi wedding photography."},{id:"rrg-ev-3",title:"Baraat Entry Reel",venue:"Kanke Road, Ranchi",kind:"clip",caption:"Short wedding clip slot — whisper-quiet coach-door arrival reel."}],carPng:"/weddingrental/cars/rolls-royce-ghost.png",showcaseImg:"/weddingrental/showcase/rolls-royce-ghost.jpg",galleryImages:["/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/bentley-flying-spur.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg"]},{slug:"mercedes-maybach-s680",name:"Mercedes-Maybach S680",category:"luxury",year:"2024",chauffeurTier:"Executive Ceremonial Chauffeur",decorStyle:"Crimson Rose & Marigold Garland",locationHub:"Morabadi, Ranchi",seating:"4 Guests",rate:"₹55,000 / 8 hrs",baseRateInr:55e3,coverage:"Ranchi, Hatia, Namkum, Patratu",plateCode:"JH 01 WR 0007",badgeAccent:"FIRST-CLASS LOUNGE",reviews:[{quote:"Reclining executive seats kept the groom’s sherwani pristine all the way to Capitol Hill.",author:"Vikramaditya & Tanya · Bariatu",rating:5},{quote:"Smooth power doors and chilled flutes made our Morabadi baraat feel effortless.",author:"Shubham Kejriwal · Lalpur",rating:5}],trailerQuoteWords:["POISE","CRAFTED","FOR","CEREMONY"],description:"Extended-wheelbase Maybach serenity tailored for long bridal lehengas and ceremonial arrivals across Morabadi and Capitol Hill. Electric comfort doors open with a whisper beneath the porte-cochère.",specs:[{label:"Powertrain",value:"6.0L Biturbo V12 4MATIC"},{label:"Chauffeur",value:"Uniformed Ceremonial Specialist"},{label:"Garland Decor",value:"Crimson Rose & Gold Tissue Bonnet"},{label:"Red Carpet",value:"Burgundy Runner & Umbrella Escort"},{label:"Cabin Amenity",value:"43.5° Recliner & Burmester 4D"}],highlights:[{category:"Preferred Venues",items:["Hotel Capitol Hill","Gymkhana Club Ranchi"]},{category:"Bridal Comfort",items:["Extended Rear Legroom","4-Zone Fragrance Air Balance"]},{category:"Baraat Ready",items:["Acoustic Glass Isolation","Ambient Gold Cabin Lighting"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:8e3,extraKmRateInr:240,fuelIncluded:"Included within 80 km Ranchi city & Patratu approach limit",chauffeurIncluded:"Uniformed executive ceremonial chauffeur with umbrella escort",floralDecorOptions:{included:"Crimson rose & marigold garland bonnet accent with gold tissue ribbons",customizable:"Orchid-and-pearl bridal styling or custom colour palette matching lehenga/sherwani"},convoyPackage:{title:"The Sovereign Family Convoy",composition:"Maybach S680 bridal car + 2 Audi A8 L family sedans",startingRateInr:108e3,note:"Ideal for synchronized baraat & VIP family arrivals at Capitol Hill or Morabadi lawns."}},realEvents:[{id:"maybach-ev-1",title:"Ceremonial Portico Arrival",venue:"Hotel Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",caption:"First-class rear lounge dressed in crimson rose garlands for a Morabadi baraat."},{id:"maybach-ev-2",title:"Bridal Suite Pickup",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for real bridal departure frames."},{id:"maybach-ev-3",title:"Night Reception Exit Clip",venue:"Gymkhana Club, Ranchi",kind:"clip",caption:"Short wedding clip slot — ambient cabin & power-door departure reel."}],carPng:"/weddingrental/cars/mercedes-maybach-s680.png",showcaseImg:"/weddingrental/showcase/mercedes-maybach-s680.jpg",galleryImages:["/weddingrental/showcase/mercedes-maybach-s680.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/audi-a8-l.jpg"]},{slug:"range-rover-autobiography",name:"Range Rover Autobiography",category:"luxury",year:"2024",chauffeurTier:"Royal Escort Chauffeur",decorStyle:"White Jasmine & Gold Zari Ribbon",locationHub:"Bariatu, Ranchi",seating:"4 Guests",rate:"₹48,000 / 8 hrs",baseRateInr:48e3,coverage:"Ranchi, Patratu Valley, Netarhat",plateCode:"JH 01 WR 0011",badgeAccent:"SOVEREIGN SUV",reviews:[{quote:"Commanding presence for our Patratu Valley destination pheras and sunset portraits.",author:"Rohan & Kritika · Bariatu",rating:5},{quote:"Tall, regal stance that stood out even amidst a 300-guest baraat.",author:"Ananya Verma · Doranda",rating:4.5}],trailerQuoteWords:["COMMAND","EVERY","RANCHI","HORIZON"],description:"Pearl-white Autobiography authority built for grand hill-resort weddings in Patratu Valley and sprawling lawns along Ring Road. Air suspension kneels gracefully for effortless bridal entry.",specs:[{label:"Powertrain",value:"4.4L Twin-Turbo V8 Mild Hybrid"},{label:"Chauffeur",value:"Highway & Hill-Route Specialist"},{label:"Garland Decor",value:"Fresh Jasmine & Gold Satin Trim"},{label:"Red Carpet",value:"All-Terrain Ceremonial Mat"},{label:"Cabin Amenity",value:"Executive Class Rear Seating"}],highlights:[{category:"Destination Routes",items:["Patratu Lake Resort","Ormanjhi Farmhouse Estates"]},{category:"Arrival Stance",items:["Auto-Kneeling Entry","Panoramic Glass Roof"]},{category:"Convoy Presence",items:["Signature LED DRLs","Meridian Signature Audio"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:7e3,extraKmRateInr:220,fuelIncluded:"Included within 80 km Ranchi, Bariatu & Ring Road limit",chauffeurIncluded:"Royal escort chauffeur trained for hill-resort & highway convoys",floralDecorOptions:{included:"Fresh white jasmine strands & gold zari satin ribbon trim",customizable:"Patratu destination botanical bonnet drape or pastel floral handle ties"},convoyPackage:{title:"The Patratu Valley Estate Convoy",composition:"Range Rover Autobiography lead + 2 BMW 7 Series escorts",startingRateInr:11e4,note:"Curated for Patratu Lake Resort & Ormanjhi farmhouse weddings with hill-route timing."}},realEvents:[{id:"rr-ev-1",title:"Destination Hill Approach",venue:"Patratu Lake Resort",kind:"photo",src:"/weddingrental/showcase/range-rover-autobiography.jpg",caption:"Pearl-white Autobiography staged for sunset pheras along the Patratu ridge."},{id:"rr-ev-2",title:"Baraat Escort Lineup",venue:"Ormanjhi Farmhouse Estates",kind:"photo",caption:"Client event photo slot — ready for verified convoy arrival shots."},{id:"rr-ev-3",title:"Ring Road Procession Clip",venue:"Bariatu, Ranchi",kind:"clip",caption:"Short wedding clip slot — rolling sunset convoy video reel."}],carPng:"/weddingrental/cars/range-rover-autobiography.png",showcaseImg:"/weddingrental/showcase/range-rover-autobiography.jpg",galleryImages:["/weddingrental/showcase/range-rover-autobiography.jpg","/weddingrental/showcase/bmw-7-series.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg"]},{slug:"bmw-7-series",name:"BMW 7 Series",category:"luxury",year:"2024",chauffeurTier:"Executive Chauffeur",decorStyle:"Marigold & Champagne Rose Spray",locationHub:"Doranda, Ranchi",seating:"4 Guests",rate:"₹36,000 / 8 hrs",baseRateInr:36e3,coverage:"Ranchi, Hatia, Tupudana, Kanke",plateCode:"JH 01 WR 0021",badgeAccent:"MODERN EXECUTIVE",reviews:[{quote:"Bronze-gold finish photographed like liquid fire under the Radisson Blu chandeliers.",author:"Siddharth & Pooja · Doranda",rating:5},{quote:"Punctual, spotless, and the chauffeur knew every backroad to avoid baraat traffic.",author:"Manish Tiwari · Hinoo",rating:4.5}],trailerQuoteWords:["SCULPTED","IN","LIQUID","BRONZE"],description:"Finished in warm metallic bronze that echoes Ranchi’s twilight gold, the 7 Series brings contemporary executive poise to Doranda and Hinoo celebrations. Whisper-quiet cabin insulation keeps pre-ceremony nerves calm.",specs:[{label:"Powertrain",value:"3.0L TwinPower Turbo Inline-6"},{label:"Chauffeur",value:"Senior City Protocol Driver"},{label:"Garland Decor",value:"Champagne Rose & Gold Ribbon"},{label:"Red Carpet",value:"Curated Entry Runner"},{label:"Cabin Amenity",value:"Lounge Seating & Sky Lounge Roof"}],highlights:[{category:"City Coverage",items:["Radisson Blu Ranchi","Le Lac Sarovar Portico"]},{category:"Design Detail",items:["Crystal Headlight Facets","Cashmere Wool Upholstery"]},{category:"Service Standard",items:["Live GPS Share for Planners","Bottled Artesian Water"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:5e3,extraKmRateInr:160,fuelIncluded:"Included within 80 km Ranchi city limits",chauffeurIncluded:"Senior uniformed city protocol chauffeur with live GPS sharing",floralDecorOptions:{included:"Champagne rose & marigold bonnet spray with satin ribbon ties",customizable:"Minimal white orchid trim or themed floral crest for reception exits"},convoyPackage:{title:"The Executive Baraat Lineup",composition:"BMW 7 Series lead + 2 Audi A8 L escort sedans",startingRateInr:92e3,note:"Popular for Radisson Blu & Le Lac Sarovar Portico multi-car family arrivals."}},realEvents:[{id:"bmw7-ev-1",title:"Chandelier Reception Drop",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/bmw-7-series.jpg",caption:"Metallic bronze finish photographed beneath warm evening porte-cochère lights."},{id:"bmw7-ev-2",title:"Groom Departure Frame",venue:"Doranda, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified client wedding photos."},{id:"bmw7-ev-3",title:"Sky Lounge Vidaai Clip",venue:"Le Lac Sarovar Portico",kind:"clip",caption:"Short wedding clip slot — illuminated grille & reception exit reel."}],carPng:"/weddingrental/cars/bmw-7-series.png",showcaseImg:"/weddingrental/showcase/bmw-7-series.jpg",galleryImages:["/weddingrental/showcase/bmw-7-series.jpg","/weddingrental/showcase/audi-a8-l.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg"]},{slug:"bentley-flying-spur",name:"Bentley Flying Spur",category:"luxury",year:"2023",chauffeurTier:"Sovereign White-Glove Chauffeur",decorStyle:"White Tuberose & Antique Gold Ribbon",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹72,000 / 8 hrs",baseRateInr:72e3,coverage:"Ranchi, Patratu, Kanke, Ormanjhi",plateCode:"JH 01 WR 0003",badgeAccent:"BRITISH GRAND TOURER",reviews:[{quote:"That illuminated Flying B mascot leading the baraat into Chanakya BNR was pure cinema.",author:"Devansh & Rhea · Kanke Road",rating:5},{quote:"Hand-stitched leather aroma and effortless W12 grace for our reception exit.",author:"Neha Agarwal · Main Road",rating:5}],trailerQuoteWords:["HANDCRAFTED","HERITAGE","IN","MOTION"],description:"Silver-mist British coachbuilding with diamond-knurled switchgear and an illuminated Flying B mascot. Reserved for Ranchi couples seeking timeless aristocratic warmth from Kanke Road to Patratu.",specs:[{label:"Powertrain",value:"6.0L Twin-Turbo W12"},{label:"Chauffeur",value:"White-Glove Heritage Specialist"},{label:"Garland Decor",value:"Tuberose & Antique Gold Silk"},{label:"Red Carpet",value:"Velvet Runner & Floral Petals"},{label:"Cabin Amenity",value:"Diamond-Quilted Hide & Veneer"}],highlights:[{category:"Signature Moments",items:["Illuminated Flying B Hood","Rotating Veneer Fascia"]},{category:"Ranchi Venues",items:["Chanakya BNR Lawn","Jade Square Kanke"]},{category:"White-Glove Care",items:["Pre-Arrival Detail Polish","Dedicated Floral Stylist"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:10500,extraKmRateInr:300,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"White-glove heritage specialist chauffeur in formal dark suit",floralDecorOptions:{included:"White tuberose garland & antique gold silk ribbon accents",customizable:"Bespoke orchid-and-hydrangea styling coordinated with your venue floral theme"},convoyPackage:{title:"The Grand British Procession",composition:"Bentley Flying Spur lead + 1 Range Rover Autobiography + 1 BMW 7 Series",startingRateInr:142e3,note:"Staged 30–45 minutes early with matching antique-gold ribbon dressing."}},realEvents:[{id:"bentley-ev-1",title:"Illuminated Flying B Entry",venue:"Chanakya BNR Lawn",kind:"photo",src:"/weddingrental/showcase/bentley-flying-spur.jpg",caption:"Silver-mist Flying Spur leading an intimate royal baraat on Kanke Road."},{id:"bentley-ev-2",title:"Veneer Cabin Portrait",venue:"Jade Square, Kanke",kind:"photo",caption:"Client event photo slot — ready for couple cabin portrait submissions."},{id:"bentley-ev-3",title:"Grand Driveway Clip",venue:"Kanke Road, Ranchi",kind:"clip",caption:"Short wedding clip slot — slow-motion W12 arrival reel."}],carPng:"/weddingrental/cars/bentley-flying-spur.png",showcaseImg:"/weddingrental/showcase/bentley-flying-spur.jpg",galleryImages:["/weddingrental/showcase/bentley-flying-spur.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/bmw-7-series.jpg"]},{slug:"audi-a8-l",name:"Audi A8 L",category:"luxury",year:"2024",chauffeurTier:"Executive Chauffeur",decorStyle:"Ivory Rose & Gold Organza",locationHub:"Lalpur, Ranchi",seating:"4 Guests",rate:"₹32,000 / 8 hrs",baseRateInr:32e3,coverage:"Ranchi, Lalpur, Bariatu, Namkum",plateCode:"JH 01 WR 0033",badgeAccent:"UNDERSTATED GRACE",reviews:[{quote:"Sleek silver lines paired beautifully with our pastel-and-gold reception theme.",author:"Kabir & Ishita · Lalpur",rating:5},{quote:"Best value flagship sedan in Ranchi—spotless interior and courteous driver.",author:"Prashant Sinha · Morabadi",rating:4.5}],trailerQuoteWords:["PURE","ARCHITECTURAL","GERMAN","CALM"],description:"Long-wheelbase precision in Florett Silver, ideal for modern reception entrances across Lalpur, Bariatu, and Capitol Hill. Matrix LED choreography announces your arrival with subtle distinction.",specs:[{label:"Powertrain",value:"3.0L V6 TFSI Quattro"},{label:"Chauffeur",value:"Uniformed Executive Driver"},{label:"Garland Decor",value:"Ivory Rose & Gold Organza"},{label:"Red Carpet",value:"Ceremonial Entry Mat"},{label:"Cabin Amenity",value:"Rear Relaxation Footrest"}],highlights:[{category:"Ideal For",items:["Sangeet & Cocktail Arrivals","VIP Family Transfers"]},{category:"Ranchi Hubs",items:["Capitol Hill","Bariatu Banquet Lawns"]},{category:"Comfort",items:["Predictive Active Suspension","Valcona Leather Cabin"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:4500,extraKmRateInr:140,fuelIncluded:"Included within 80 km Ranchi, Lalpur & Bariatu limit",chauffeurIncluded:"Uniformed executive chauffeur trained in reception etiquette",floralDecorOptions:{included:"Ivory rose bouquet bonnet accent & gold organza ribbons",customizable:"Soft pastel floral runners or marigold-only traditional styling"},convoyPackage:{title:"The Reception VIP Fleet",composition:"3× Audi A8 L coordinated sedans (or paired with Maybach S680)",startingRateInr:86e3,note:"Designed for seamless sangeet, cocktail, and VIP family guest transfers."}},realEvents:[{id:"audi-ev-1",title:"Cocktail Night Arrival",venue:"Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a8-l.jpg",caption:"Florett Silver A8 L styled with ivory roses for a pastel reception theme."},{id:"audi-ev-2",title:"Family VIP Transfer",venue:"Bariatu Banquet Lawns",kind:"photo",caption:"Client event photo slot — ready for real event photography."},{id:"audi-ev-3",title:"Matrix LED Arrival Clip",venue:"Lalpur, Ranchi",kind:"clip",caption:"Short wedding clip slot — evening lighting choreography reel."}],carPng:"/weddingrental/cars/audi-a8-l.png",showcaseImg:"/weddingrental/showcase/audi-a8-l.jpg",galleryImages:["/weddingrental/showcase/audi-a8-l.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg","/weddingrental/showcase/bmw-7-series.jpg"]}],jp=[{slug:"rolls-royce-silver-ghost",name:"1923 Rolls-Royce Silver Ghost",category:"vintage",year:"1923",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Royal Marigold & Brass-Lamp Garland",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹95,000 / 6 hrs",baseRateInr:95e3,coverage:"Ranchi City & Kanke Heritage Estates",plateCode:"JH 01 WR 1923",badgeAccent:"CENTENARY BARAAT",reviews:[{quote:"Arriving in a 1923 open-canopy Rolls-Royce made our Ranchi baraat feel like a maharaja’s procession.",author:"Yuvraj & Nandini · Kanke Road",rating:5},{quote:"Every photographer at Chanakya BNR stopped to capture the brass lamps and spoked wheels.",author:"Saurabh Roy · Morabadi",rating:5}],trailerQuoteWords:["A","CENTURY","OF","MAJESTY"],description:"Museum-grade open-canopy tourer with wire-spoked wheels, coachwork running boards, and brass headlamps. Restored for royal Ranchi baraat processions where heritage commands the entire avenue.",specs:[{label:"Powertrain",value:"7.4L Inline-6 Heritage Tourer"},{label:"Chauffeur",value:"Turbaned Heritage Concours Driver"},{label:"Garland Decor",value:"Marigold & Jasmine Brass-Lamp Drape"},{label:"Red Carpet",value:"Royal Maharaja Procession Runner"},{label:"Transport",value:"Flatbed Staged to Venue Gate"}],highlights:[{category:"Heritage Provenance",items:["1920s Coachbuilt Tourer","Hand-Polished Brass Trim"]},{category:"Baraat Theatre",items:["Open Canopy Sightlines","Standing Running Boards"]},{category:"Concierge Care",items:["Dedicated Mechanical Attendant","Zero-Heat Idle Cooling"]}],packageBreakdown:{baseDurationKm:"6 hrs / 30 km (Local Baraat & Venue)",extraHourRateInr:14e3,extraKmRateInr:450,fuelIncluded:"Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)",chauffeurIncluded:"Turbaned heritage concours chauffeur + dedicated mechanical attendant",floralDecorOptions:{included:"Royal marigold & jasmine brass-lamp drape with paint-safe cotton ties",customizable:"Heritage rose petal arch or soft ivory silk canopy ties (no adhesive tape on vintage lacquer)"},convoyPackage:{title:"The Maharaja Centenary Convoy",composition:"1923 Rolls-Royce Silver Ghost + Rolls-Royce Ghost (AC vidaai) + 1 escort sedan",startingRateInr:175e3,note:"Pairs open-canopy baraat theatre with an air-conditioned modern flagship for the late-night vidaai."}},realEvents:[{id:"rrsg-ev-1",title:"Centenary Baraat Procession",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",caption:"Hand-polished brass lamps and open canopy staged via flatbed at the venue gate."},{id:"rrsg-ev-2",title:"Portico Heritage Portrait",venue:"Chanakya BNR, Ranchi",kind:"photo",caption:"Client event photo slot — ready for real royal baraat photography."},{id:"rrsg-ev-3",title:"Open-Canopy Baraat Clip",venue:"Morabadi, Ranchi",kind:"clip",caption:"Short wedding clip slot — brass-band procession & confetti reel."}],carPng:"/weddingrental/cars/rolls-royce-silver-ghost.png",showcaseImg:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",galleryImages:["/weddingrental/showcase/rolls-royce-silver-ghost.jpg","/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg"]},{slug:"volkswagen-beetle",name:"1967 Volkswagen Beetle",category:"vintage",year:"1967",chauffeurTier:"Vintage Heritage Chauffeur",decorStyle:"Baby’s Breath & Pastel Ribbon",locationHub:"Morabadi, Ranchi",seating:"3 Guests",rate:"₹28,000 / 6 hrs",baseRateInr:28e3,coverage:"Ranchi, Morabadi, Lalpur, Kanke",plateCode:"JH 01 WR 1967",badgeAccent:"IVORY SWEETHEART",reviews:[{quote:"The ivory Beetle was the star of our haldi and pre-wedding shoot by Kanke Dam.",author:"Riya & Siddhant · Morabadi",rating:5},{quote:"Charming, photogenic, and effortless to weave through festive Ranchi lanes.",author:"Ankit & Shreya · Lalpur",rating:4.5}],trailerQuoteWords:["TIMELESS","CHARM","IN","IVORY"],description:"Pearl-ivory classic silhouette beloved for haldi mornings, mehendi entrances, and golden-hour portraits at Kanke Dam. Compact curves and chrome hubcaps radiate effortless vintage romance.",specs:[{label:"Powertrain",value:"1.5L Air-Cooled Flat-Four"},{label:"Chauffeur",value:"Classic Attire Chauffeur"},{label:"Garland Decor",value:"Baby’s Breath & Satin Bow"},{label:"Red Carpet",value:"Vintage Floral Step Mat"},{label:"Photo Prop",value:'Custom "Just Married" Brass Plate'}],highlights:[{category:"Best Occasions",items:["Haldi & Mehendi Entries","Kanke Dam Pre-Wedding Shoots"]},{category:"Classic Details",items:["Chrome Bumpers & Hubcaps","Ivory Leatherette Cabin"]},{category:"Ranchi Favourite",items:["Most-Requested Vidaai Car","Compact Venue Access"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:4e3,extraKmRateInr:120,fuelIncluded:"Included within 40 km Ranchi, Morabadi & Kanke limit",chauffeurIncluded:"Classic attire heritage chauffeur familiar with tight venue lanes",floralDecorOptions:{included:"Baby's breath garland, pastel satin bow & 'Just Married' brass plate",customizable:"Fresh yellow marigold haldi theme or pink carnation photo-shoot styling"},convoyPackage:{title:"The Haldi & Vidaai Pair",composition:"1967 VW Beetle + Audi A8 L family escort",startingRateInr:56e3,note:"Built for haldi/mehendi mornings and charming Kanke Dam pre-wedding shoots."}},realEvents:[{id:"beetle-ev-1",title:"Golden-Hour Pre-Wedding",venue:"Kanke Dam, Ranchi",kind:"photo",src:"/weddingrental/showcase/volkswagen-beetle.jpg",caption:"Ivory 1967 Beetle paired with baby’s breath ribbons by the lake."},{id:"beetle-ev-2",title:"Haldi Morning Entry",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for candid haldi & mehendi photos."},{id:"beetle-ev-3",title:"Just Married Vidaai Clip",venue:"Lalpur, Ranchi",kind:"clip",caption:"Short wedding clip slot — confetti-lined vintage send-off reel."}],carPng:"/weddingrental/cars/volkswagen-beetle.png",showcaseImg:"/weddingrental/showcase/volkswagen-beetle.jpg",galleryImages:["/weddingrental/showcase/volkswagen-beetle.jpg","/weddingrental/showcase/cadillac-series-62.jpg","/weddingrental/showcase/ford-mustang-1966.jpg"]},{slug:"cadillac-eldorado",name:"1966 Cadillac Eldorado",category:"vintage",year:"1966",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Crimson Rose & Gold Tassel",locationHub:"Bariatu, Ranchi",seating:"4 Guests",rate:"₹62,000 / 6 hrs",baseRateInr:62e3,coverage:"Ranchi City & Capitol Hill",plateCode:"JH 01 WR 1966",badgeAccent:"OPEN-TOP BARAAT",reviews:[{quote:"With the top down and red paint gleaming, our groom’s baraat entry felt like old Hollywood.",author:"Karanveer & Simran · Bariatu",rating:5},{quote:"Whitewall tires and chrome fins made every drone shot unforgettable.",author:"Prateek & Aarti · Kanke",rating:5}],trailerQuoteWords:["OPEN","SKY","CRIMSON","GLORY"],description:"Ruby-crimson open-top American boulevard cruiser with wide whitewall tires and sweeping chrome trim. Designed for dramatic standing-ovation baraat entries under Ranchi’s evening fireworks.",specs:[{label:"Powertrain",value:"7.0L V8 Smooth Cruiser"},{label:"Chauffeur",value:"Formal Vintage Chauffeur"},{label:"Garland Decor",value:"Crimson Rose & Gold Tassel"},{label:"Red Carpet",value:"Grand Convertible Entry Runner"},{label:"Roof",value:"Power-Folding Open-Air Soft Top"}],highlights:[{category:"Baraat Impact",items:["360° Open-Air Groom View","Mirror-Finish Chrome Grille"]},{category:"Signature Look",items:["Wide Whitewall Tires","Ivory Bench Upholstery"]},{category:"Ranchi Venues",items:["Radisson Blu Portico","Capitol Hill Drive"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:9e3,extraKmRateInr:260,fuelIncluded:"Included within 40 km Ranchi city & Capitol Hill limit",chauffeurIncluded:"Formal vintage chauffeur experienced with open-top baraat pacing",floralDecorOptions:{included:"Crimson rose & gold tassel bonnet ribbon (paint-safe magnetic/tie mounts)",customizable:"White orchid contrast drape or custom monogrammed rear deck ribbon"},convoyPackage:{title:"The Old-Hollywood Baraat Trio",composition:"1966 Cadillac Eldorado open-top + 2 BMW 7 Series escorts",startingRateInr:124e3,note:"Ideal for dramatic evening baraat entries with modern AC family support right behind."}},realEvents:[{id:"eldorado-ev-1",title:"Open-Top Fireworks Entry",venue:"Radisson Blu Portico",kind:"photo",src:"/weddingrental/showcase/cadillac-eldorado.jpg",caption:"Ruby-crimson convertible with whitewall tires gleaming beneath evening chandeliers."},{id:"eldorado-ev-2",title:"Drone Baraat Frame",venue:"Capitol Hill Drive",kind:"photo",caption:"Client event photo slot — ready for aerial open-top baraat shots."},{id:"eldorado-ev-3",title:"Chrome Convertible Clip",venue:"Bariatu, Ranchi",kind:"clip",caption:"Short wedding clip slot — cold-spark baraat drive-in reel."}],carPng:"/weddingrental/cars/cadillac-eldorado.png",showcaseImg:"/weddingrental/showcase/cadillac-eldorado.jpg",galleryImages:["/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/rolls-royce-silver-ghost.jpg","/weddingrental/showcase/chevrolet-camaro-1968.jpg"]},{slug:"cadillac-series-62",name:"1956 Cadillac Series 62",category:"vintage",year:"1956",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Jasmine Strand & Vintage Ivory",locationHub:"Doranda, Ranchi",seating:"4 Guests",rate:"₹58,000 / 6 hrs",baseRateInr:58e3,coverage:"Ranchi, Doranda, Hinoo, Morabadi",plateCode:"JH 01 WR 1956",badgeAccent:"JET-AGE TAILFINS",reviews:[{quote:"The turquoise paint and towering chrome fins were an instant conversation starter at Doranda Club.",author:"Nikhil & Shweta · Doranda",rating:5},{quote:"Spacious rear bench easily accommodated a heavy bridal lehenga.",author:"Pallavi Mishra · Bariatu",rating:4.5}],trailerQuoteWords:["CHROME","FINS","GOLDEN","ERA"],description:"Celeste-turquoise 1950s sculpture featuring iconic Dagmar bumpers, wraparound windshield, and jet-age tailfins. Brings unmistakable mid-century glamour to Doranda and Morabadi receptions.",specs:[{label:"Powertrain",value:"6.0L V8 Hydra-Matic"},{label:"Chauffeur",value:"Vintage Protocol Specialist"},{label:"Garland Decor",value:"White Jasmine & Ivory Satin"},{label:"Red Carpet",value:"Classic Velvet Step Runner"},{label:"Cabin",value:"Two-Tone Retro Bench Seating"}],highlights:[{category:"Collector Specs",items:["1956 Jet-Age Tailfins","Wraparound Panoramic Glass"]},{category:"Editorial Appeal",items:["Pastel Turquoise Coachwork","Whitewall Bias-Ply Tires"]},{category:"Service",items:["Climate-Checked Staging","Backup Support Vehicle"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:8500,extraKmRateInr:240,fuelIncluded:"Included within 40 km Ranchi, Doranda & Morabadi limit",chauffeurIncluded:"Vintage protocol specialist chauffeur with formal uniform",floralDecorOptions:{included:"White jasmine strand & vintage ivory satin ribbon dressing",customizable:"Pastel rose & eucalyptus accents tailored to turquoise coachwork"},convoyPackage:{title:"The Golden-Era Reception Pair",composition:"1956 Cadillac Series 62 + 1966 Cadillac Eldorado (or modern Maybach S680)",startingRateInr:108e3,note:"Includes backup climate-controlled staging vehicle on standby."}},realEvents:[{id:"cad62-ev-1",title:"Mid-Century Club Arrival",venue:"Doranda Club, Ranchi",kind:"photo",src:"/weddingrental/showcase/cadillac-series-62.jpg",caption:"Celeste-turquoise tailfins framed by ivory jasmine garlands."},{id:"cad62-ev-2",title:"Bridal Lehenga Cabin Shot",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified reception photography."},{id:"cad62-ev-3",title:"Tailfin Sunset Roll Clip",venue:"Hinoo, Ranchi",kind:"clip",caption:"Short wedding clip slot — classic jet-age silhouette video reel."}],carPng:"/weddingrental/cars/cadillac-series-62.png",showcaseImg:"/weddingrental/showcase/cadillac-series-62.jpg",galleryImages:["/weddingrental/showcase/cadillac-series-62.jpg","/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/volkswagen-beetle.jpg"]},{slug:"ford-mustang-1966",name:"1966 Ford Mustang Fastback",category:"vintage",year:"1966",chauffeurTier:"Classic Touring Chauffeur",decorStyle:"Gold Silk Ribbon & Deep Red Rose",locationHub:"Kanke Road, Ranchi",seating:"3 Guests",rate:"₹42,000 / 6 hrs",baseRateInr:42e3,coverage:"Ranchi, Patratu Valley, Kanke",plateCode:"JH 01 WR 1966M",badgeAccent:"PONY CAR ICON",reviews:[{quote:"That deep V8 rumble echoing through Patratu Valley gave our wedding film goosebumps.",author:"Arjun & Tara · Kanke Road",rating:5},{quote:"Sleek black fastback silhouette looked razor-sharp against our gold-themed stage.",author:"Harshvardhan · Main Road",rating:5}],trailerQuoteWords:["PURE","AMERICAN","IRON","SOUL"],description:"Raven-black 1966 Fastback with chrome louvers and an unmistakable V8 soundtrack. A bold choice for Ranchi grooms making a cinematic solo entry or Patratu sunset getaway.",specs:[{label:"Powertrain",value:"4.7L 289ci Windsor V8"},{label:"Chauffeur",value:"Vintage Performance Specialist"},{label:"Garland Decor",value:"Gold Silk & Deep Red Rose"},{label:"Red Carpet",value:"Black & Gold Entry Mat"},{label:"Exhaust",value:"Authentic Dual Chrome Pipes"}],highlights:[{category:"Cinematography",items:["Fastback Louver Profile","Iconic Tri-Bar Pony Grille"]},{category:"Routes",items:["Patratu Valley Hairpins","Kanke Dam Sunset Drive"]},{category:"Care",items:["Ceramic Show-Wax Finish","Dedicated Escort Van"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi & Kanke)",extraHourRateInr:6500,extraKmRateInr:190,fuelIncluded:"Included within 40 km Ranchi & Kanke Dam route limit",chauffeurIncluded:"Vintage performance specialist chauffeur (strictly chauffeur-driven)",floralDecorOptions:{included:"Gold silk ribbon & deep red rose grille accent",customizable:"Minimalist unadorned show-wax look for cinematic pre-wedding reels"},convoyPackage:{title:"The Classic Muscle Duo",composition:"1966 Ford Mustang Fastback + 1968 Chevrolet Camaro SS",startingRateInr:82e3,note:"Synchronized V8 groom-and-brothers entrance for sangeet & baraat nights."}},realEvents:[{id:"mustang-ev-1",title:"Fastback Sunset Shoot",venue:"Patratu Valley Hairpins",kind:"photo",src:"/weddingrental/showcase/ford-mustang-1966.jpg",caption:"Raven-black 1966 Fastback waxed to mirror depth for golden-hour portraits."},{id:"mustang-ev-2",title:"Groom Solo Entry Frame",venue:"Kanke Road, Ranchi",kind:"photo",caption:"Client event photo slot — ready for sangeet & groom entry photos."},{id:"mustang-ev-3",title:"V8 Exhaust Soundtrack Clip",venue:"Kanke Dam, Ranchi",kind:"clip",caption:"Short wedding clip slot — authentic 289ci V8 cinematic audio reel."}],carPng:"/weddingrental/cars/ford-mustang-1966.png",showcaseImg:"/weddingrental/showcase/ford-mustang-1966.jpg",galleryImages:["/weddingrental/showcase/ford-mustang-1966.jpg","/weddingrental/showcase/chevrolet-camaro-1968.jpg","/weddingrental/showcase/volkswagen-beetle.jpg"]},{slug:"chevrolet-camaro-1968",name:"1968 Chevrolet Camaro SS",category:"vintage",year:"1968",chauffeurTier:"Classic Touring Chauffeur",decorStyle:"Ivory Orchid & Gold Crest Ribbon",locationHub:"Morabadi, Ranchi",seating:"3 Guests",rate:"₹44,000 / 6 hrs",baseRateInr:44e3,coverage:"Ranchi, Morabadi, Ormanjhi",plateCode:"JH 01 WR 1968",badgeAccent:"CRIMSON MUSCLE",reviews:[{quote:"Flame-red 1968 Camaro SS brought serious charisma to our sangeet night at Gymkhana Club.",author:"Rishabh & Devika · Morabadi",rating:5},{quote:"Immaculate restoration—looks and sounds like it rolled out of 1968 yesterday.",author:"Gaurav Sharma · Harmu",rating:4.5}],trailerQuoteWords:["BOLD","CRIMSON","HERITAGE","ROAR"],description:"Garnet-red 1968 Camaro SS with classic chrome bumpers and rally wheels. Turns sangeet entrances and Ranchi club receptions into unforgettable high-octane theatre.",specs:[{label:"Powertrain",value:"5.7L 350ci Small-Block V8"},{label:"Chauffeur",value:"Classic Touring Specialist"},{label:"Garland Decor",value:"Ivory Orchid & Gold Crest Ribbon"},{label:"Red Carpet",value:"Ceremonial Entry Runner"},{label:"Trim",value:"Super Sport Chrome & Rally Wheels"}],highlights:[{category:"Sangeet & Baraat",items:["Gymkhana Club Entrance","Chanakya BNR Driveway"]},{category:"Heritage Trim",items:["SS Badged Mesh Grille","Chrome Mirror & Bumpers"]},{category:"Assurance",items:["Pre-Event Mechanical Check","On-Site Concierge"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:6500,extraKmRateInr:190,fuelIncluded:"Included within 40 km Ranchi, Morabadi & Ormanjhi approach limit",chauffeurIncluded:"Classic touring specialist chauffeur in formal attire",floralDecorOptions:{included:"Ivory orchid & gold crest ribbon across the hood line",customizable:"Sleek crimson-only show finish or subtle white floral door ties"},convoyPackage:{title:"The Sangeet Heritage Pair",composition:"1968 Chevrolet Camaro SS + Range Rover Autobiography escort",startingRateInr:88e3,note:"Pairs classic American muscle presence with spacious family comfort."}},realEvents:[{id:"camaro-ev-1",title:"Sangeet Night Theatre",venue:"Gymkhana Club, Ranchi",kind:"photo",src:"/weddingrental/showcase/chevrolet-camaro-1968.jpg",caption:"Garnet-red 1968 Camaro SS framed beneath warm club courtyard lights."},{id:"camaro-ev-2",title:"Couple Stage Approach",venue:"Chanakya BNR Driveway",kind:"photo",caption:"Client event photo slot — ready for verified wedding photography."},{id:"camaro-ev-3",title:"Crimson Muscle Roll-In Clip",venue:"Morabadi, Ranchi",kind:"clip",caption:"Short wedding clip slot — evening SS entrance highlight reel."}],carPng:"/weddingrental/cars/chevrolet-camaro-1968.png",showcaseImg:"/weddingrental/showcase/chevrolet-camaro-1968.jpg",galleryImages:["/weddingrental/showcase/chevrolet-camaro-1968.jpg","/weddingrental/showcase/ford-mustang-1966.jpg","/weddingrental/showcase/cadillac-eldorado.jpg"]}],ct=[...Rp,...jp];function E1(o){return ct.find(c=>c.slug===o)}function C1(o){const c=ct.findIndex(d=>d.slug===o);return c===-1?ct[0]:ct[(c+1)%ct.length]}const T1=[{label:"All Wedding Cars (12)",to:"/fleet",keywords:"fleet all cars luxury vintage collection"},{label:"Royal Luxury Fleet",to:"/fleet",keywords:"luxury modern chauffeur sedan suv limousine"},{label:"Heritage Vintage Fleet",to:"/vintage",keywords:"vintage classic heritage retro baraat"},{label:"Rolls-Royce",to:"/fleet?brand=Rolls-Royce",keywords:"rolls royce ghost silver"},{label:"Mercedes-Maybach",to:"/fleet?brand=Mercedes-Maybach",keywords:"mercedes maybach s680"},{label:"Bentley",to:"/fleet?brand=Bentley",keywords:"bentley flying spur"},{label:"Range Rover",to:"/fleet?brand=Range Rover",keywords:"range rover autobiography suv"},{label:"Cadillac",to:"/fleet?brand=Cadillac",keywords:"cadillac eldorado series 62"},{label:"Convoy & Decor",to:"/convoy",keywords:"convoy decor flowers ribbon baraat escort"}],A1=["Rolls-Royce","Vintage","Maybach","Radisson Blu","Deposit","Chanakya BNR"],z1=({isOpen:o,onClose:c})=>{const[d,u]=v.useState(""),m=v.useRef(null);v.useEffect(()=>{if(!o)return;const x=document.body.style.overflow;document.body.style.overflow="hidden";const R=window.setTimeout(()=>{var C;(C=m.current)==null||C.focus()},180),z=C=>{C.key==="Escape"&&c()};return window.addEventListener("keydown",z),()=>{document.body.style.overflow=x,window.clearTimeout(R),window.removeEventListener("keydown",z)}},[o,c]);const h=d.trim().toLowerCase(),y=v.useMemo(()=>{if(!h)return{cars:[],collections:[],venues:[],faqs:[],total:0};const x=ct.filter(N=>[N.name,N.slug,N.category,N.year,N.locationHub,N.decorStyle,N.badgeAccent,N.description,N.rate,N.coverage].join(" ").toLowerCase().includes(h)),R=T1.filter(N=>N.label.toLowerCase().includes(h)||N.keywords.toLowerCase().includes(h)),C=[...Ht.venues.map(N=>({label:N,meta:"Ranchi Flagship Venue",to:"/venues"})),{label:"Hotel Capitol Hill",meta:"Ranchi Venue",to:"/venues"},{label:"Gymkhana Club Ranchi",meta:"Ranchi Venue",to:"/venues"},{label:"Patratu Lake Resort",meta:"Destination Venue",to:"/venues"},...Hn.outstation.map(N=>({label:N,meta:"Outstation Coverage",to:"/events"}))].filter(N=>N.label.toLowerCase().includes(h)||N.meta.toLowerCase().includes(h)),g=Ii.filter(N=>N.question.toLowerCase().includes(h)||N.answer.toLowerCase().includes(h));return{cars:x,collections:R,venues:C,faqs:g,total:x.length+R.length+C.length+g.length}},[h]);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:`global-search wcr-global-search${o?" active":""}`,role:"dialog","aria-modal":"true","aria-label":"Global Fleet and Venue Search","aria-hidden":!o,children:[r.jsx("button",{type:"button",className:"close wcr-gs-close","aria-label":"Close search overlay",onClick:c,children:r.jsx(ba,{size:36,strokeWidth:1.6})}),r.jsxs("div",{className:`wrapper wcr-gs-inner${h?" match has-query":""}`,children:[r.jsxs("div",{className:"input-wrapper wcr-gs-input-row",children:[r.jsx(Co,{size:26,strokeWidth:2,color:"#ffffff","aria-hidden":"true"}),r.jsx("input",{ref:m,type:"text",className:"wcr-gs-input",value:d,onChange:x=>u(x.target.value),placeholder:"Search fleet, marques, Ranchi venues, FAQ...","aria-label":"Search fleet, marques, Ranchi venues, and FAQ"}),d&&r.jsx("button",{type:"button",className:"clear wcr-gs-clear","aria-label":"Clear search query",onClick:()=>{var x;u(""),(x=m.current)==null||x.focus()},children:r.jsx(ba,{size:14,strokeWidth:2.4})})]}),!h&&r.jsx("div",{className:"wcr-gs-chips","aria-label":"Popular searches",children:A1.map(x=>r.jsx("button",{type:"button",className:"wcr-gs-chip",onClick:()=>{var R;u(x),(R=m.current)==null||R.focus()},children:x},x))}),h&&r.jsx("div",{className:"results wcr-gs-results",children:y.total===0?r.jsxs("div",{style:{textAlign:"center",padding:"24px 0"},children:[r.jsxs("h4",{style:{color:"#133922",fontFamily:"'DINBoldCondensed', sans-serif",fontSize:"1.6rem",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"12px"},children:["No direct matches for “",d.trim(),"”"]}),r.jsx("p",{style:{color:"#ffffff",marginBottom:"24px"},children:"Explore our complete chauffeur-driven fleet or contact our Ranchi concierge directly."}),r.jsxs(ne,{to:"/fleet",className:"wcr-gs-link",onClick:c,style:{display:"inline-flex"},children:[r.jsx("strong",{children:"Browse Full Wedding Fleet"}),r.jsx("span",{children:"12 Luxury & Vintage Cars"})]})]}):r.jsxs(r.Fragment,{children:[y.cars.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsxs("h4",{children:["Wedding Fleet (",y.cars.length,")"]}),r.jsx("ul",{className:"wcr-gs-list",children:y.cars.map(x=>r.jsx("li",{children:r.jsxs(ne,{to:`/car/${x.slug}`,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.name}),r.jsxs("span",{children:[x.year," · ",x.rate]})]})},x.slug))})]}),y.collections.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Collections & Marques"}),r.jsx("ul",{className:"wcr-gs-list",children:y.collections.map(x=>r.jsx("li",{children:r.jsxs(ne,{to:x.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.label}),r.jsx("span",{children:"Explore Collection"})]})},x.label))})]}),y.venues.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Ranchi Venues & Coverage"}),r.jsx("ul",{className:"wcr-gs-list",children:y.venues.map(x=>r.jsx("li",{children:r.jsxs(ne,{to:x.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.label}),r.jsx("span",{children:x.meta})]})},`${x.label}-${x.meta}`))})]}),y.faqs.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"FAQ & Policies"}),r.jsx("ul",{className:"wcr-gs-list",children:y.faqs.map(x=>r.jsx("li",{children:r.jsxs(ne,{to:"/faq",className:"wcr-gs-link",onClick:c,style:{maxWidth:"340px"},children:[r.jsx("strong",{children:x.question}),r.jsx("span",{children:"Read full policy answer"})]})},x.id))})]})]})})]})]})]})},ta="/weddingrental/",gt={company:"WEDDING CAR RENTAL RANCHI",address:"Kanke Road, Ranchi 834008, Jharkhand",phone:"+91 98350 00000",phoneHref:"tel:+919835000000",email:"concierge@weddingcarranchi.in",regNote:"EST. 2002 · 1,400+ WEDDINGS",hoursWeekday:"Mon – Sun: 08.00 – 21.00",hoursPeak:"Peak Lagan Season: 24/7 Chauffeur Dispatch",hoursNote:"Advance showroom viewings at Kanke Road by appointment."},D1=[{name:"Rolls-Royce",brandFilter:"Rolls-Royce",subtitle:"Ghost & 1923 Silver Ghost"},{name:"Mercedes-Maybach",brandFilter:"Maybach",subtitle:"S680 First-Class Lounge"},{name:"Bentley",brandFilter:"Bentley",subtitle:"Flying Spur W12"},{name:"Range Rover",brandFilter:"Range Rover",subtitle:"Autobiography LWB"},{name:"BMW",brandFilter:"BMW",subtitle:"7 Series Executive"},{name:"Audi",brandFilter:"Audi",subtitle:"A8 L Quattro"},{name:"Cadillac",brandFilter:"Cadillac",subtitle:"1966 Eldorado & 1956 Series 62"},{name:"Ford",brandFilter:"Ford",subtitle:"1966 Mustang Fastback"},{name:"Chevrolet",brandFilter:"Chevrolet",subtitle:"1968 Camaro SS"},{name:"Volkswagen",brandFilter:"Volkswagen",subtitle:"1967 Ivory Beetle"}],Vg=[{src:`${ta}showcase/rolls-royce-ghost.jpg`,title:"Royal Baraat Arrivals",subtitle:"Chanakya BNR & Kanke Road Processions"},{src:`${ta}showcase/rolls-royce-silver-ghost.jpg`,title:"1923 Centenary Heritage",subtitle:"Open-Canopy Tourer · Flatbed Staged"},{src:`${ta}showcase/mercedes-maybach-s680.jpg`,title:"First-Class Vidaai Calm",subtitle:"Extended Rear Lounge · White-Glove Escort"},{src:`${ta}showcase/cadillac-eldorado.jpg`,title:"Open-Sky Evening Theatre",subtitle:"Ruby-Crimson Convertible · Capitol Hill Drive"},{src:`${ta}showcase/bentley-flying-spur.jpg`,title:"Handcrafted British Poise",subtitle:"Illuminated Flying B · Night Receptions"}],Ep=[{name:"Radisson Blu Ranchi",category:"Preferred Venue",description:"Synchronized porte-cochère staging and valet coordination for 400+ guest receptions.",slug:"radisson-blu-ranchi"},{name:"Chanakya BNR Hotel",category:"Preferred Venue",description:"Heritage driveway choreography for Rolls-Royce, Bentley, and vintage open-canopy baraats.",slug:"chanakya-bnr-hotel"},{name:"Capitol Hill",category:"Preferred Venue",description:"Timed evening arrivals beneath the main portico with discreet waiting bays for standby units.",slug:"capitol-hill"},{name:"Kanke Road Estates",category:"Private Estates",description:"Direct dispatch from our flagship Kanke Road garage to Jade Square and private farmhouse lawns.",slug:"kanke-road-estates"},{name:"Morabadi Ground",category:"Grand Lawns",description:"Full multi-car convoy pacing and route-pilot escort across Ranchi’s largest wedding venues.",slug:"morabadi-ground"},{name:"Chauffeur Atelier",category:"Service Division",description:"In-house grooming and ceremonial etiquette academy for tuxedoed and turbaned protocol drivers.",slug:"chauffeur-atelier"},{name:"Floral & Ribbon Studio",category:"Service Division",description:"Paint-safe orchid, jasmine, and marigold bonnet styling using cotton ties and padded mounts.",slug:"floral-ribbon-studio"},{name:"Standby Backup Unit",category:"Service Division",description:"Dedicated peak-lagan reserve vehicle stationed in Ranchi so no muhurat window is ever missed.",slug:"standby-backup-unit"},{name:"Outstation Concierge",category:"Service Division",description:"Transparent highway dispatch and flatbed vintage transport to Jamshedpur, Dhanbad, and Bokaro.",slug:"outstation-concierge"},{name:"Heritage Restoration",category:"Service Division",description:"Concours-level mechanical care, brass polishing, and pre-event cooling checks for classics.",slug:"heritage-restoration"},{name:"Baraat Escort Fleet",category:"Service Division",description:"Matched Audi, BMW, and Maybach support sedans coordinated with band and fireworks timing.",slug:"baraat-escort-fleet"},{name:"VIP Airport Transfers",category:"Service Division",description:"Birsa Munda Airport tarmac-to-hotel pickups for bridal families, dignitaries, and outstation guests.",slug:"vip-airport-transfers"}],Tu=[{id:"story-chanakya-ghost",year:"2025",title:"Whisper-Quiet Arrival Beneath the Portico",venue:"Chanakya BNR Hotel, Ranchi",carName:"Rolls-Royce Ghost",excerpt:"Dressed in fresh ivory phalaenopsis orchids, the English White Ghost arrived 40 minutes early for Aarav and Meera’s twilight baraat.",image:`${ta}showcase/rolls-royce-ghost.jpg`},{id:"story-patratu-autobiography",year:"2025",title:"Sunset Pheras Over the Patratu Ridge",venue:"Patratu Lake Resort",carName:"Range Rover Autobiography",excerpt:"Three Range Rover and BMW escorts ascended Patratu Valley in formation, delivering the bridal party ahead of golden hour.",image:`${ta}showcase/range-rover-autobiography.jpg`},{id:"story-kanke-silver-ghost",year:"2024",title:"A Century of Majesty on Kanke Road",venue:"Kanke Road Estates, Ranchi",carName:"1923 Rolls-Royce Silver Ghost",excerpt:"Flatbed-staged to the estate gate with hand-polished brass lamps, our open-canopy tourer led a 350-guest royal procession.",image:`${ta}showcase/rolls-royce-silver-ghost.jpg`},{id:"story-radisson-eldorado",year:"2024",title:"Open-Top Fireworks at Radisson Blu",venue:"Radisson Blu, Ranchi",carName:"1966 Cadillac Eldorado",excerpt:"Wide whitewall tires and ruby-crimson lacquer gleamed beneath cold sparks as Karanveer made his standing-ovation groom entry.",image:`${ta}showcase/cadillac-eldorado.jpg`},{id:"story-dam-beetle",year:"2024",title:"Ivory Morning by Kanke Dam",venue:"Kanke Dam & Morabadi",carName:"1967 Volkswagen Beetle",excerpt:"Paired with baby’s breath ribbons and a brass Just Married plate, our pearl-ivory Beetle anchored an intimate haldi and portrait session.",image:`${ta}showcase/volkswagen-beetle.jpg`},{id:"story-capitol-maybach",year:"2023",title:"First-Class Serenity for a Midnight Vidaai",venue:"Hotel Capitol Hill, Ranchi",carName:"Mercedes-Maybach S680",excerpt:"Reclining rear comfort seats and acoustic glass turned the post-ceremony drive from Capitol Hill to Bariatu into pure calm.",image:`${ta}showcase/mercedes-maybach-s680.jpg`}],Cp=({car:o,className:c=""})=>{const d=o.badgeAccent||(o.category==="luxury"?"Royal Luxury":"Heritage Vintage");return r.jsx("article",{className:`car-card ${c}`.trim(),children:r.jsxs(ne,{to:`/car/${o.slug}`,className:"wrapper",style:{display:"block",textDecoration:"none",background:"#f2eee7",color:"#133922",boxShadow:"0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"},children:[r.jsx("div",{className:"image",style:{position:"relative",paddingBottom:"66%",overflow:"hidden",backgroundColor:"#dad6cc"},children:r.jsx("img",{src:o.showcaseImg,alt:`${o.name} — chauffeur-driven wedding car in Ranchi`,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}})}),r.jsxs("div",{className:"info",style:{padding:"20px 15px 30px",textAlign:"center",textTransform:"uppercase"},children:[r.jsx("h4",{className:"make-model",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.25rem",lineHeight:"1.05em",letterSpacing:"1px",color:"#133922",margin:"0 0 6px"},children:o.name}),r.jsx("h4",{className:"variant",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",lineHeight:"1.1em",letterSpacing:"1px",color:"#133922",minHeight:"15px",margin:0,opacity:.85},children:d}),r.jsxs("div",{className:"misc",style:{padding:"18px 0 20px",fontFamily:"DINLight, sans-serif",fontSize:"0.95rem",lineHeight:"1.3em",color:"#133922"},children:[r.jsxs("span",{children:["YEAR: ",o.year]}),r.jsx("span",{className:"line",style:{marginLeft:"10px",marginRight:"10px",opacity:.55},children:"|"}),r.jsx("span",{children:o.packageBreakdown.baseDurationKm})]}),r.jsx("div",{className:"price",children:r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.56rem",lineHeight:"0.95em",letterSpacing:"1px",color:"#c2a05b",margin:0},children:o.rate})})]})]})})},O1=["Kanke Road, Ranchi","Morabadi, Ranchi","Radisson Blu Ranchi","Chanakya BNR Hotel","Hotel Capitol Hill","Gymkhana Club Ranchi","Patratu Lake Resort","Bariatu, Ranchi","Doranda, Ranchi","Lalpur, Ranchi","Hinoo, Ranchi",...Hn.outstation];function Yg(o){if(!o)return ct[0].name;const c=o.trim().toLowerCase(),d=ct.find(u=>u.name.toLowerCase()===c||u.slug.toLowerCase()===c);return d?d.name:ct[0].name}const na=({preselectedCar:o,id:c})=>{const d=v.useMemo(()=>{const $=new Date,F=$.getFullYear(),we=String($.getMonth()+1).padStart(2,"0"),he=String($.getDate()).padStart(2,"0");return`${F}-${we}-${he}`},[]),[u,m]=v.useState(""),[h,y]=v.useState(""),[x,R]=v.useState(()=>Yg(o)),[z,C]=v.useState(""),[g,N]=v.useState(!0),[k,q]=v.useState({}),[H,_]=v.useState(null),G=v.useRef(null),Q=v.useRef(null),[B,I]=v.useState(!1),[ie,xe]=v.useState(!1);v.useEffect(()=>{o&&R(Yg(o))},[o]),v.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){I(!0),xe(!0);return}const F=new IntersectionObserver(we=>{we.forEach(he=>{he.isIntersecting&&(he.target===G.current?(I(!0),F.unobserve(he.target)):he.target===Q.current&&(xe(!0),F.unobserve(he.target)))})},{threshold:.14});return G.current&&F.observe(G.current),Q.current&&F.observe(Q.current),()=>F.disconnect()},[]);const L=()=>{const $={};return u||($.weddingDate="Please choose your wedding date."),h.trim().length<2&&($.pickupArea="Please enter pickup area or Ranchi venue."),z.replace(/\D/g,"").length<10&&($.phone="Enter a valid 10-digit phone or WhatsApp number."),g||($.consent="Please confirm consent so our concierge can contact you."),$},X=$=>{$.preventDefault();const F=L();if(q(F),Object.keys(F).length>0){_(null);return}const we=In(x,u),he=encodeURIComponent(` | Pickup: ${h.trim()} | Phone: ${z.trim()}`),Y=`${we}${he}`;_(Y)};return r.jsxs("section",{id:c,className:"page-bottom wcr-contact-band",style:{padding:"95px 0 60px",backgroundColor:"#152a16",color:"#ffffff",overflowX:"clip"},children:[r.jsx("style",{children:`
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
          text-wrap: balance;
        }
        .wcr-contact-band .wcr-cb-info {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .wcr-contact-band .wcr-cb-intro {
          color: rgba(255, 255, 255, 0.88);
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
          line-height: 1.65;
          max-width: 440px;
          margin: 0 auto 36px;
          text-wrap: pretty;
        }
        .wcr-contact-band .wcr-cb-info h4 {
          color: #ffffff;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.35rem;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin: 0 0 22px;
          text-wrap: balance;
        }
        .wcr-contact-band ul.wcr-cb-icons {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }
        .wcr-contact-band ul.wcr-cb-icons li {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: #ffffff;
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
          text-align: center;
          text-wrap: pretty;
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
          .wcr-contact-band .form-wrapper h2 {
            text-align: center;
          }
          .wcr-contact-band .wcr-cb-actions {
            justify-content: center;
          }
        }
      `}),r.jsxs("div",{className:"wcr-cb-container",children:[r.jsxs("div",{ref:G,className:`contact-info wcr-cb-info mg-slide-left${B?" is-visible":""}`,children:[r.jsx("h2",{children:"CONTACT US"}),r.jsxs("p",{className:"wcr-cb-intro",children:["Reserve a chauffeur-driven luxury flagship or heritage vintage classic for your baraat, reception, or pre-wedding shoot across Ranchi and Jharkhand. Peak lagan dates fill"," ","early."]}),r.jsxs("div",{className:"contact",children:[r.jsx("h4",{children:"WEDDING CAR RENTAL RANCHI"}),r.jsxs("ul",{className:"icons wcr-cb-icons",children:[r.jsxs("li",{className:"address",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Wu,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{className:"phone",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Eo,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"tel:+919835000000",children:"+91 98350 00000"})]}),r.jsxs("li",{className:"email",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Mo,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(xp,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:Ht.title})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(e1,{size:20,strokeWidth:1.8})}),r.jsxs("span",{children:["Service: Ranchi & All"," ","Jharkhand"]})]})]})]})]}),r.jsxs("div",{ref:Q,className:`form-wrapper mg-slide-right${ie?" is-visible":""}`,children:[r.jsx("h2",{style:{marginBottom:"22px"},children:"CHECK AVAILABILITY"}),r.jsxs("form",{onSubmit:X,noValidate:!0,children:[r.jsxs("div",{className:`field wcr-cb-field${k.weddingDate?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-date",className:"wcr-cb-label",children:"Wedding Date"}),r.jsx("input",{id:"wcr-inquiry-date",type:"date",className:"wcr-cb-input",min:d,value:u,onChange:$=>{m($.target.value),k.weddingDate&&q(F=>({...F,weddingDate:""}))},"aria-invalid":!!k.weddingDate,required:!0}),k.weddingDate&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.weddingDate})]}),r.jsxs("div",{className:`field wcr-cb-field${k.pickupArea?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-venue",className:"wcr-cb-label",children:"Pickup Area / Venue"}),r.jsx("input",{id:"wcr-inquiry-venue",type:"text",list:"wcr-ranchi-venues",className:"wcr-cb-input",placeholder:"e.g. Radisson Blu, Chanakya BNR, Kanke Road",value:h,onChange:$=>{y($.target.value),k.pickupArea&&q(F=>({...F,pickupArea:""}))},"aria-invalid":!!k.pickupArea,required:!0}),r.jsx("datalist",{id:"wcr-ranchi-venues",children:O1.map($=>r.jsx("option",{value:$},$))}),k.pickupArea&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.pickupArea})]}),r.jsxs("div",{className:"field wcr-cb-field",children:[r.jsx("label",{htmlFor:"wcr-inquiry-car",className:"wcr-cb-label",children:"Selected Car"}),r.jsxs("select",{id:"wcr-inquiry-car",className:"wcr-cb-select",value:x,onChange:$=>R($.target.value),children:[r.jsx("optgroup",{label:"Royal Luxury Fleet",children:Rp.map($=>r.jsxs("option",{value:$.name,children:[$.name," — ",$.rate]},$.slug))}),r.jsx("optgroup",{label:"Heritage Vintage Fleet",children:jp.map($=>r.jsxs("option",{value:$.name,children:[$.name," — ",$.rate]},$.slug))})]})]}),r.jsxs("div",{className:`field wcr-cb-field${k.phone?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-phone",className:"wcr-cb-label",children:"Phone / WhatsApp Number"}),r.jsx("input",{id:"wcr-inquiry-phone",type:"tel",className:"wcr-cb-input",placeholder:"+91 98350 XXXXX",value:z,onChange:$=>{C($.target.value),k.phone&&q(F=>({...F,phone:""}))},"aria-invalid":!!k.phone,required:!0}),k.phone&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.phone})]}),r.jsxs("fieldset",{name:"interestgroup_field",className:"wcr-cb-consent",children:[r.jsxs("label",{htmlFor:"wcr-inquiry-consent",children:[r.jsx("input",{id:"wcr-inquiry-consent",type:"checkbox",checked:g,onChange:$=>{N($.target.checked),k.consent&&q(F=>({...F,consent:""}))}}),r.jsx("span",{children:"Yes, please contact me regarding availability."})]}),k.consent&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:k.consent})]}),r.jsx("div",{className:"submit wcr-cb-actions",children:r.jsx("button",{type:"submit",className:"button stroke gold wcr-cb-submit",children:"CHECK AVAILABILITY"})})]}),H&&r.jsxs("div",{className:"wcr-cb-success",role:"status","aria-live":"polite",children:[r.jsxs("div",{className:"wcr-cb-success-head",children:[r.jsx(_b,{size:20}),r.jsx("span",{children:"Availability Request Ready"})]}),r.jsxs("p",{style:{margin:0,fontSize:"0.92rem",color:"rgba(255,255,255,0.9)",textWrap:"pretty"},children:[x," for ",r.jsx("strong",{children:u})," at"," ",r.jsx("strong",{children:h.trim()}),". Tap below to send directly to our Ranchi WhatsApp concierge for instant"," ","confirmation."]}),r.jsx("div",{children:r.jsx("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"SEND ON WHATSAPP"})})]})]})]})]})},M1="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",k1="/weddingrental/logo/wcr-ranchi-heritage-atelier-mark-burgundy.svg",_1=[{label:"PRIVACY POLICY",to:"/legal/privacy"},{label:"CONSENT",to:"/legal/consent"},{label:"FAQ",to:"/faq"},{label:"HERITAGE",to:"/about"},{label:"TERMS & POLICIES",to:"/legal/terms"},{label:"SITEMAP",to:"/legal/sitemap"}],H1=["UPI","BANK TRANSFER","CASH","VISA / MASTERCARD"],ia=()=>{const o=In("Royal Wedding Fleet");return r.jsxs("footer",{className:"wcr-footer",style:{backgroundColor:"#152a16",position:"relative",overflow:"hidden",color:"#ffffff"},children:[r.jsx("style",{children:`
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
          height: 124px;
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
          text-wrap: balance;
        }
        .wcr-footer .wcr-ft-left {
          width: 50%;
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .wcr-footer .wcr-ft-socials {
          list-style: none;
          margin: 0 0 26px;
          padding: 0;
          display: flex;
          justify-content: center;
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
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .wcr-footer .wcr-ft-hours p {
          margin: 0 0 8px;
          color: rgba(255, 255, 255, 0.9);
          font-family: 'DINLight', sans-serif;
          font-size: 0.95rem;
          line-height: 1.6;
          text-wrap: pretty;
        }
        .wcr-footer .wcr-ft-hours .wcr-ft-hours-note {
          max-width: 340px;
          margin: 10px auto 0;
          opacity: 0.85;
          text-wrap: pretty;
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
          text-wrap: pretty;
        }
        @media only screen and (max-width: 767px) {
          footer.wcr-footer .wcr-ft-top .wcr-ft-logo img {
            height: 96px;
          }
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
      `}),r.jsxs("div",{className:"top wcr-ft-top",children:[r.jsx("div",{className:"logo-wrapper wcr-ft-logo",children:r.jsx(ne,{to:"/","aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:M1,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("nav",{className:"wcr-ft-nav","aria-label":"Footer navigation",children:r.jsx("ul",{children:_1.map(c=>r.jsx("li",{children:r.jsx(ne,{to:c.to,children:c.label})},c.to))})}),r.jsx("div",{className:"wcr-ft-payments","aria-label":"Accepted payment methods",children:H1.map(c=>r.jsx("span",{className:"wcr-ft-payment-badge",children:c},c))})]}),r.jsx("div",{className:"wcr-ft-divider","aria-hidden":"true"}),r.jsxs("div",{className:"bottom wcr-ft-bottom",children:[r.jsxs("div",{className:"left wcr-ft-left",children:[r.jsx("h4",{children:"STAY UPDATED"}),r.jsxs("ul",{className:"icons wcr-ft-socials",children:[r.jsx("li",{children:r.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:r.jsx($b,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://facebook.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",children:r.jsx(qb,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://youtube.com",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:r.jsx(b1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer","aria-label":"WhatsApp Concierge",children:r.jsx(ko,{size:22,strokeWidth:1.7})})})]}),r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"WHATSAPP CONCIERGE"})]}),r.jsxs("div",{className:"right wcr-ft-right wcr-ft-hours",children:[r.jsx("h4",{children:"OPENING HOURS"}),r.jsxs("p",{children:[r.jsx("strong",{children:"Mon – Sun:"})," 08.00 – 21.00"]}),r.jsxs("p",{children:[r.jsx("strong",{children:"Peak Lagan Season:"})," 24/7"," ","Dispatch"]}),r.jsxs("p",{className:"wcr-ft-hours-note",children:["Advance showroom viewings at Kanke Road, Ranchi by"," ","appointment."]}),r.jsx("div",{className:"links",style:{marginTop:"20px"},children:r.jsxs(ne,{to:"/legal/hours",style:{color:"#c2a05b",fontFamily:"'DINCondensed', sans-serif",fontSize:"1.05rem",letterSpacing:"1px",textTransform:"uppercase",textDecoration:"none",borderBottom:"1px solid rgba(194,160,91,0.55)",paddingBottom:"2px"},children:["View Dispatch & Showroom"," ","Hours"]})})]})]}),r.jsx("div",{className:"wcr-ft-watermark-wrap","aria-hidden":"true",style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:1},children:r.jsx("img",{src:k1,alt:"",className:"wcr-ft-watermark"})}),r.jsxs("div",{className:"wcr-ft-copyright",children:["© ",new Date().getFullYear()," Wedding Car Rental Ranchi · Operating in Ranchi Since"," ","2002"]})]})},qi=[{src:"/weddingrental/showcase/rolls-royce-ghost.jpg",title:"Rolls-Royce Ghost",subtitle:"Sovereign Flagship · Chauffeur-Driven in Ranchi",slug:"rolls-royce-ghost"},{src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",title:"Mercedes-Maybach S680",subtitle:"First-Class Bridal Lounge · Morabadi & Capitol Hill",slug:"mercedes-maybach-s680"},{src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",title:"1923 Rolls-Royce Silver Ghost",subtitle:"Centenary Open-Canopy Baraat Heritage",slug:"rolls-royce-silver-ghost"},{src:"/weddingrental/showcase/bentley-flying-spur.jpg",title:"Bentley Flying Spur",subtitle:"British Grand Tourer · Kanke Road & Chanakya BNR",slug:"bentley-flying-spur"}];function Kg(o){return o>=1200?4:o>=768?2:1}function Gl(o){return o.trim().replace(/\s+(\S+)$/," $1")}function B1(){const[o,c]=v.useState(!1);return v.useEffect(()=>{var m;if(typeof window>"u"||!window.matchMedia)return;const d=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>c(d.matches);return u(),(m=d.addEventListener)==null||m.call(d,"change",u),()=>{var h;return(h=d.removeEventListener)==null?void 0:h.call(d,"change",u)}},[]),o}const L1=()=>{const o=B1(),c=v.useRef(null);v.useEffect(()=>{const Y=c.current;if(!Y)return;const J=Array.from(Y.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(J.length===0)return;if(o||typeof IntersectionObserver>"u"){J.forEach(V=>V.classList.add("is-visible"));return}const be=new IntersectionObserver(V=>{V.forEach(te=>{te.isIntersecting&&(te.target.classList.add("is-visible"),be.unobserve(te.target))})},{threshold:.14});return J.forEach(V=>be.observe(V)),()=>be.disconnect()},[o]);const[d,u]=v.useState(0),[m,h]=v.useState(!0),y=v.useRef(null),x=v.useRef(null);v.useEffect(()=>{if(o)return;const Y=window.setInterval(()=>{u(J=>(J+1)%qi.length)},6e3);return()=>window.clearInterval(Y)},[o]),v.useEffect(()=>{const Y=()=>{var be;const J=((be=y.current)==null?void 0:be.offsetHeight)??window.innerHeight;h(window.scrollY<J*.55)};return Y(),window.addEventListener("scroll",Y,{passive:!0}),()=>window.removeEventListener("scroll",Y)},[]);const R=()=>{var Y;(Y=x.current)==null||Y.scrollIntoView({behavior:o?"auto":"smooth",block:"start"})},z=v.useRef(null),C=Y=>{const J=z.current;if(!J)return;const be=Math.max(240,J.clientWidth*.6);J.scrollBy({left:Y*be,behavior:o?"auto":"smooth"})},[g,N]=v.useState(!1),[k,q]=v.useState(!1),[H,_]=v.useState(0),[G,Q]=v.useState(0),B=v.useMemo(()=>Vg.length>0?Vg:qi.map(Y=>({src:Y.src,title:Y.title,subtitle:Y.subtitle})),[]),I=v.useCallback(()=>{N(!1),q(!1),Q(0)},[]),ie=v.useCallback(Y=>{_(J=>(J+Y+B.length)%B.length),Q(0)},[B.length]);v.useEffect(()=>{if(!g||k||o)return;const Y=5e3,J=50,be=window.setInterval(()=>{Q(V=>{const te=V+J/Y*100;return te>=100?(_(oe=>(oe+1)%B.length),0):te})},J);return()=>window.clearInterval(be)},[g,k,o,B.length]),v.useEffect(()=>{if(!g)return;const Y=J=>{J.key==="Escape"&&I(),J.key==="ArrowRight"&&ie(1),J.key==="ArrowLeft"&&ie(-1)};return window.addEventListener("keydown",Y),()=>window.removeEventListener("keydown",Y)},[g,I,ie]);const[xe,L]=v.useState(()=>typeof window>"u"?4:Kg(window.innerWidth)),[X,$]=v.useState(0);v.useEffect(()=>{const Y=()=>{const J=Kg(window.innerWidth);L(J)};return window.addEventListener("resize",Y,{passive:!0}),()=>window.removeEventListener("resize",Y)},[]);const F=v.useMemo(()=>{const Y=[];for(let J=0;J<ct.length;J+=xe)Y.push(ct.slice(J,J+xe));return Y},[xe]);v.useEffect(()=>{$(Y=>Math.min(Y,Math.max(0,F.length-1)))},[F.length]);const we=qi[d],he=B[H];return r.jsxs("main",{ref:c,className:"mg-home-page",children:[r.jsx("style",{children:`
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
          .mg-home-hero-cta {
            display: none;
          }
        }
        .mg-home-hero-eyebrow {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.22em;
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
          color: rgba(255, 255, 255, 0.88);
          margin: 0 auto;
          max-width: 640px;
          text-wrap: pretty;
        }
        .mg-home-hero-dots {
          display: flex;
          justify-content: center;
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
        .mg-home-split-copy {
          flex: 1;
          padding: 12px 16px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .mg-home-split-copy h2 {
          text-align: center;
          text-wrap: balance;
        }
        .mg-home-split-copy p {
          text-align: center;
          text-wrap: pretty;
          max-width: 540px;
          margin-left: auto;
          margin-right: auto;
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
      `}),r.jsxs("section",{ref:y,className:"hero mg-home-hero","aria-label":"Flagship wedding fleet showcase",children:[qi.map((Y,J)=>r.jsx("div",{className:`mg-home-hero-slide${J===d?" is-active":""}`,"aria-hidden":J!==d,children:r.jsx("img",{src:Y.src,alt:`${Y.title} — ${Y.subtitle}`,className:J===d&&!o?"animate-kb":"",loading:J===0?"eager":"lazy"})},Y.slug)),r.jsx("div",{className:"mg-home-hero-overlay"}),r.jsx("div",{className:"mg-home-hero-caption",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-hero-caption-inner",children:[r.jsxs("div",{children:[r.jsx("p",{className:"mg-home-hero-eyebrow",children:Gl(`${Ht.title} · Chauffeur-Driven`)}),r.jsx("h1",{className:"mg-home-hero-title",children:Gl(we.title)}),r.jsx("p",{className:"mg-home-hero-sub",children:Gl(we.subtitle)}),r.jsx("div",{className:"mg-home-hero-dots",role:"tablist","aria-label":"Hero showcase slides",children:qi.map((Y,J)=>r.jsx("button",{type:"button",role:"tab","aria-selected":J===d,"aria-label":`Show ${Y.title}`,className:`mg-home-hero-dot${J===d?" is-active":""}`,onClick:()=>u(J)},Y.slug))})]}),r.jsx("div",{className:"mg-home-hero-cta",children:r.jsx(ne,{to:`/car/${we.slug}`,className:"button stroke gold w200",style:{color:"#ffffff",borderColor:"#c2a05b"},children:"VIEW VEHICLE"})})]})})}),r.jsxs("button",{id:"scroll-indicator",type:"button",onClick:R,"aria-label":"Scroll to fleet marques",className:`mg-home-scroll-btn${m?"":" is-hidden"}`,children:[r.jsx("span",{children:"SCROLL"}),r.jsx("div",{className:"indicator-wrapper","aria-hidden":"true",children:r.jsx("div",{className:"indicator"})})]})]}),r.jsx("section",{id:"marque-strip",ref:x,className:"partner-grid beige mg-home-marques","aria-label":"Fleet marques",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-marque-bar",children:[r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow",onClick:()=>C(-1),"aria-label":"Scroll marques left",children:r.jsx(Eu,{size:20})}),r.jsx("div",{ref:z,className:"mg-home-marque-track",children:D1.map(Y=>r.jsx(ne,{to:`/fleet?brand=${encodeURIComponent(Y.brandFilter)}`,className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.35rem",letterSpacing:"0.1em",lineHeight:"1.05em",textTransform:"uppercase",color:"#133922"},children:Y.name}),r.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.78rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.72)"},children:Y.subtitle})]})},Y.name))}),r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow",onClick:()=>C(1),"aria-label":"Scroll marques right",children:r.jsx(Gi,{size:20})})]})})}),r.jsx("section",{className:"one-column beige",style:{background:"#ebe7de",paddingTop:"72px",paddingBottom:"26px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textWrap:"balance"},children:"WATCH THE STORY OF OUR ROYAL FLEET:"})})})}),r.jsx("section",{className:"video-inline bg-sand",style:{background:"#ebe7de",padding:"24px 0 80px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"video mg-home-reel-frame mg-slide-right",children:g?r.jsxs("div",{style:{position:"absolute",inset:0,background:"#152a16"},children:[B.map((Y,J)=>r.jsx("img",{src:Y.src,alt:Y.title,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:J===H?1:0,transition:"opacity 0.7s ease",transform:J===H&&!k&&!o?"scale(1.04)":"scale(1)"}},`${Y.src}-${J}`)),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.55) 0%, rgba(21,42,22,0.12) 45%, rgba(21,42,22,0.82) 100%)",pointerEvents:"none"}}),r.jsxs("div",{style:{position:"absolute",top:"20px",left:"24px",right:"24px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:4},children:[r.jsxs("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.2em",color:"#c2a05b",textTransform:"uppercase"},children:["FRAME ",String(H+1).padStart(2,"0")," /"," ",String(B.length).padStart(2,"0")]}),r.jsx("button",{type:"button",onClick:I,"aria-label":"Close showcase reel",style:{width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(194,160,91,0.75)",background:"rgba(21,42,22,0.75)",color:"#ffffff",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:r.jsx(ba,{size:20})})]}),r.jsxs("div",{style:{position:"absolute",left:"24px",right:"24px",bottom:"22px",zIndex:4},children:[r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:"16px",marginBottom:"14px"},children:[r.jsxs("div",{children:[r.jsx("h3",{style:{fontFamily:"DINCondensed, sans-serif",color:"#ffffff",letterSpacing:"0.18rem",textTransform:"uppercase",margin:"0 0 6px",fontSize:"clamp(1.5rem, 3vw, 2.3rem)",textWrap:"balance"},children:Gl(he.title)}),r.jsx("p",{style:{fontFamily:"DINLight, sans-serif",color:"rgba(255,255,255,0.88)",margin:0,fontSize:"0.95rem",textWrap:"pretty"},children:Gl(he.subtitle)})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>ie(-1),"aria-label":"Previous reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)"},children:r.jsx(Eu,{size:18})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>q(Y=>!Y),"aria-label":k?"Resume showcase reel":"Pause showcase reel",style:{color:"#152a16",background:"#c2a05b",borderColor:"#c2a05b"},children:k?r.jsx(qu,{size:18,fill:"#152a16"}):r.jsx(wp,{size:18})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>ie(1),"aria-label":"Next reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)"},children:r.jsx(Gi,{size:18})})]})]}),r.jsx("div",{style:{display:"flex",gap:"6px"},children:B.map((Y,J)=>r.jsx("button",{type:"button","aria-label":`Jump to frame ${J+1}: ${Y.title}`,onClick:()=>{_(J),Q(0)},style:{flex:1,height:"3px",border:"none",padding:0,background:"rgba(255,255,255,0.28)",cursor:"pointer",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,background:"#c2a05b",transformOrigin:"left",transform:J<H?"scaleX(1)":J===H?`scaleX(${Math.min(1,G/100)})`:"scaleX(0)",transition:J===H?"transform 0.05s linear":"none"}})},`prog-${Y.title}-${J}`))})]})]}):r.jsxs("div",{className:"controls active",style:{position:"absolute",inset:0,display:"flex",justifyContent:"center",alignItems:"center"},children:[r.jsx("div",{className:"poster",style:{position:"absolute",inset:0,backgroundImage:"url(/weddingrental/showcase/rolls-royce-ghost.jpg)",backgroundPosition:"50%",backgroundRepeat:"no-repeat",backgroundSize:"cover"}}),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.18) 0%, rgba(21,42,22,0.48) 100%)"}}),r.jsx("button",{type:"button",className:"mg-home-reel-play",onClick:()=>{_(0),Q(0),q(!1),N(!0)},"aria-label":"Play royal fleet showcase reel",children:r.jsx(qu,{size:34,fill:"#ffffff",stroke:"#ffffff",style:{marginLeft:"4px"}})}),r.jsxs("div",{style:{position:"absolute",bottom:"24px",left:"28px",right:"28px",display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:"10px 28px",textAlign:"center",color:"#ffffff",zIndex:2},children:[r.jsx("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"#c2a05b",textWrap:"pretty"},children:Gl(Ht.weddingsServed)}),r.jsx("span",{style:{fontFamily:"DINLight, sans-serif",fontSize:"0.88rem",letterSpacing:"0.08em",textTransform:"uppercase",textWrap:"pretty"},children:Gl(`${B.length} Curated Frames · Click Play`)})]})]})})})}),r.jsx("section",{className:"featured-cars bg-sand",style:{background:"#ebe7de",paddingTop:"95px",paddingBottom:"105px"},"aria-label":"Featured wedding rental cars",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-home-featured-header mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textAlign:"center",textWrap:"balance"},children:"FEATURED CARS FROM OUR WEDDING FLEET:"}),r.jsxs("div",{className:"controls mg-home-featured-controls",children:[r.jsx("button",{type:"button",className:"button--prev mg-home-round-btn",onClick:()=>$(Y=>Math.max(0,Y-1)),disabled:X===0,"aria-label":"Previous fleet vehicles",children:r.jsx(Eu,{size:20})}),r.jsx("button",{type:"button",className:"button--next mg-home-round-btn",onClick:()=>$(Y=>Math.min(F.length-1,Y+1)),disabled:X>=F.length-1,"aria-label":"Next fleet vehicles",children:r.jsx(Gi,{size:20})})]})]}),r.jsx("div",{className:"mg-home-carousel-viewport mg-slide-right",children:r.jsx("div",{className:"mg-home-carousel-track",style:{transform:`translateX(-${X*100}%)`},children:F.map((Y,J)=>r.jsx("div",{className:"mg-home-carousel-page",children:Y.map(be=>r.jsx(Cp,{car:be},be.slug))},`page-${J}`))})}),F.length>1&&r.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"8px",margin:"12px 0 36px"},children:F.map((Y,J)=>r.jsx("button",{type:"button","aria-label":`Show fleet page ${J+1}`,onClick:()=>$(J),style:{width:J===X?"36px":"16px",height:"3px",border:"none",padding:0,cursor:"pointer",background:J===X?"#c2a05b":"rgba(19,57,34,0.28)",transition:"width 0.3s ease, background 0.3s ease"}},`car-dot-${J}`))}),r.jsx("div",{style:{textAlign:"center",marginTop:"12px"},children:r.jsx(ne,{to:"/fleet",className:"button stroke gold w250",children:"VIEW ALL RENTAL CARS"})})]})}),r.jsx("section",{className:"one-column-image bg-sand",style:{background:"#ebe7de",padding:"40px 0 70px"},children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"wrapper column-right mg-home-split-row",children:[r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-left",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",alt:"Mercedes-Maybach S680 bridal convoy and floral styling in Ranchi",loading:"lazy"})})}),r.jsxs("article",{className:"column mg-home-split-copy mg-slide-right",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"CONVOY & DECOR"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["Orchestrate an unmistakable baraat procession with coordinated multi-car escort convoys—pairing your flagship Rolls-Royce, Maybach, or Bentley with 3–4 matching Fortuner, Innova Hycross, or Mercedes family vehicles timed under one"," ","route lead."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Every booking includes paint-safe fresh floral & silk ribbon styling—strictly zero harsh tape or glue—backed by our"," ",r.jsxs("strong",{style:{fontFamily:"DINBoldCondensed, sans-serif",letterSpacing:"0.5px"},children:[Ln.arrivalWindow," early arrival"]})," ","and peak-season standby backup vehicle policy."]}),r.jsx(ne,{to:"/convoy",className:"button stroke gold w200",children:"READ MORE"})]})]}),r.jsxs("div",{className:"wrapper column-left mg-home-split-row reverse",children:[r.jsxs("article",{className:"column mg-home-split-copy mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"BARAAT & EVENTS"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["From royal open-canopy baraats and serene vidaais to sangeet nights and pre-wedding photoshoots, our chauffeur-driven fleet anchors celebrations across"," ",Ht.venues.join(", "),"—with white-glove venue coordination at"," ","every porte-cochère."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Celebrating beyond the capital? We dispatch outstation wedding fleets across Jharkhand—including ",Hn.outstation.join(", "),"—with flatbed staging for heritage vintage classics and transparent ","highway quotes."]}),r.jsx(ne,{to:"/events",className:"button stroke gold w200",children:"SEE PACKAGES"})]}),r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-right",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",alt:"1923 Rolls-Royce Silver Ghost vintage baraat procession in Ranchi",loading:"lazy"})})})]})]})}),r.jsx("section",{className:"partner-grid beige",style:{background:"#ebe7de",padding:"85px 0 95px"},"aria-label":"Ranchi venues and service partners",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"18px",textWrap:"balance"},children:"MEET OUR RANCHI VENUES & PARTNERS"}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.15rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"#c2a05b",margin:"0 auto",maxWidth:"780px",textWrap:"pretty"},children:"OPERATING IN RANCHI SINCE 2002 · CHAUFFEUR, DECOR, CONVOY & HOSPITALITY"})]}),r.jsx("div",{className:"grid mg-home-venues-grid mg-slide-right",children:Ep.map(Y=>r.jsx(ne,{to:"/venues",className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.22rem",letterSpacing:"0.08em",lineHeight:"1.1em",textTransform:"uppercase",color:"#133922"},children:Y.name}),r.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.8rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.72)"},children:Y.category})]})},Y.slug))}),r.jsx("div",{style:{textAlign:"center",marginTop:"52px"},children:r.jsx(ne,{to:"/venues",className:"button stroke gold w250",children:"EXPLORE ALL PARTNERS"})})]})}),r.jsx(na,{id:"contact"}),r.jsx(ia,{})]})},Tp=["Rolls-Royce","Mercedes-Maybach","Bentley","Range Rover","BMW","Audi","Cadillac","Ford","Chevrolet","Volkswagen"];function Qg(o){const c=o.toLowerCase(),d=Tp.find(m=>c.includes(m.toLowerCase()));return d||o.replace(/^\d{4}\s+/,"").trim().split(" ")[0]||"Heritage"}const U1=(o,c)=>o==="luxury"||o==="vintage"||o==="all"?o:c,Au=o=>o.trim().replace(/\s+(\S+)$/," $1");function q1(o){const c=v.useRef(null);return v.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const h=new IntersectionObserver(y=>{y.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),h.unobserve(x.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||h.observe(y)}),()=>h.disconnect()},[o]),c}const Xg=({initialCategory:o="all"})=>{const[c,d]=ub(),[u,m]=v.useState(()=>c.get("q")??""),[h,y]=v.useState(()=>U1(c.get("collection"),o)),[x,R]=v.useState(()=>c.get("brand")??"all"),[z,C]=v.useState("featured");v.useEffect(()=>{const L=c.get("collection");y(L==="luxury"||L==="vintage"||L==="all"?L:o)},[o,c]),v.useEffect(()=>{const L=c.get("brand");if(L!==null){const $=L.toLowerCase(),F=Tp.find(we=>we.toLowerCase()===$||we.toLowerCase().includes($));R(F??L)}else R("all");const X=c.get("q");X!==null&&m(X)},[c]);const g=v.useMemo(()=>{const L=new Set;return ct.forEach(X=>L.add(Qg(X.name))),Array.from(L).sort((X,$)=>X.localeCompare($))},[]),N=L=>{const X=new URLSearchParams(c);L.q!==void 0&&(L.q.trim()?X.set("q",L.q.trim()):X.delete("q")),L.brand!==void 0&&(L.brand&&L.brand!=="all"?X.set("brand",L.brand):X.delete("brand")),L.collection!==void 0&&(L.collection!==o?X.set("collection",L.collection):X.delete("collection")),d(X,{replace:!0})},k=v.useMemo(()=>{const L=u.trim().toLowerCase(),$=[...ct.filter(F=>{if(h!=="all"&&F.category!==h)return!1;if(x!=="all"){const he=Qg(F.name).toLowerCase(),Y=x.toLowerCase();if(he!==Y&&!he.includes(Y))return!1}return L?[F.name,F.category,F.year,F.chauffeurTier,F.decorStyle,F.locationHub,F.coverage,F.badgeAccent,F.description,F.plateCode,...F.specs.map(he=>`${he.label} ${he.value}`),...F.highlights.flatMap(he=>[he.category,...he.items])].join(" ").toLowerCase().includes(L):!0})];return z==="rate-asc"?$.sort((F,we)=>F.baseRateInr-we.baseRateInr):z==="rate-desc"?$.sort((F,we)=>we.baseRateInr-F.baseRateInr):z==="year-desc"&&$.sort((F,we)=>Number(we.year)-Number(F.year)),$},[x,h,u,z]),q=v.useMemo(()=>k.filter(L=>L.category==="luxury"),[k]),H=v.useMemo(()=>k.filter(L=>L.category==="vintage"),[k]),_=u.trim().length>0||h!==o||x!=="all"||z!=="featured",G=h==="all"&&z==="featured"&&!u.trim()&&x==="all",Q=()=>{m(""),y(o),R("all"),C("featured"),d({},{replace:!0})},B=o==="vintage"||h==="vintage"?"HERITAGE VINTAGE FLEET":h==="luxury"?"ROYAL LUXURY FLEET":"OUR WEDDING FLEET",I=o==="vintage"||h==="vintage"?"CENTENARY & CLASSIC COLLECTION · RANCHI":h==="luxury"?"MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI":"12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES",ie=q1(`${h}-${x}-${z}-${u}-${k.length}`),xe=L=>r.jsx("div",{className:"fleet-cards-grid",children:L.map(X=>r.jsx(Cp,{car:X},X.slug))});return r.jsxs("main",{ref:ie,className:"fleet-page",children:[r.jsx("style",{children:`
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
          color: #c2a05b;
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
            align-items: center;
            text-align: center;
            gap: 4px;
          }

          .fleet-group-head h2 {
            font-size: 2rem;
          }
        }
      `}),r.jsxs("section",{className:"fleet-inner",children:[r.jsxs("header",{className:"fleet-header",children:[r.jsx("p",{className:"fleet-eyebrow",children:I}),r.jsx("h1",{children:B}),r.jsx("p",{className:"fleet-lead",children:Au("Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery.")})]}),r.jsxs("div",{className:"search-filter-wrapper fleet-filter-bar",role:"search","aria-label":"Filter wedding fleet",children:[r.jsxs("div",{className:"search-wrapper fleet-search-box",children:[r.jsx("span",{className:"fleet-search-icon","aria-hidden":"true",children:r.jsx(Co,{size:20,strokeWidth:2.2})}),r.jsx("input",{type:"text",className:"fleet-search-input",value:u,onChange:L=>{m(L.target.value),N({q:L.target.value})},placeholder:"Search model, marque, or feature...","aria-label":"Search model, marque, or feature"}),u&&r.jsx("button",{type:"button",className:"fleet-clear-query",onClick:()=>{m(""),N({q:""})},"aria-label":"Clear search query",children:r.jsx(ba,{size:18})})]}),r.jsxs("div",{className:"filter fleet-filters-group",children:[r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Collection"}),r.jsxs("select",{className:"fleet-select",value:h,onChange:L=>{const X=L.target.value;y(X),N({collection:X})},children:[r.jsx("option",{value:"all",children:"All"}),r.jsx("option",{value:"luxury",children:"Royal Luxury"}),r.jsx("option",{value:"vintage",children:"Heritage Vintage"})]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Brand"}),r.jsxs("select",{className:"fleet-select",value:x,onChange:L=>{R(L.target.value),N({brand:L.target.value})},children:[r.jsx("option",{value:"all",children:"All Marques"}),g.map(L=>r.jsx("option",{value:L,children:L},L))]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Sort"}),r.jsxs("select",{className:"fleet-select",value:z,onChange:L=>C(L.target.value),children:[r.jsx("option",{value:"featured",children:"Featured"}),r.jsx("option",{value:"rate-asc",children:"Rate: Low to High"}),r.jsx("option",{value:"rate-desc",children:"Rate: High to Low"}),r.jsx("option",{value:"year-desc",children:"Year"})]})]}),r.jsxs("button",{type:"button",className:"filter-reset fleet-reset-btn",onClick:Q,"aria-label":"Reset all filters",title:"Reset filters",children:[r.jsx(i1,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"Reset"})]})]})]}),r.jsxs("div",{className:"fleet-status-row",children:[r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx(h1,{size:16,color:"#c2a05b","aria-hidden":"true"}),r.jsxs("span",{children:["Showing ",k.length," of ",ct.length," vehicles",x!=="all"?` · ${x}`:""]})]}),r.jsx("div",{className:"fleet-category-pills",role:"group","aria-label":"Quick collection switcher",children:[{id:"all",label:"All (12)"},{id:"luxury",label:"Royal Luxury (6)"},{id:"vintage",label:"Heritage Vintage (6)"}].map(L=>r.jsx("button",{type:"button",className:`fleet-pill ${h===L.id?"active":""}`,onClick:()=>{y(L.id),N({collection:L.id})},children:L.label},L.id))})]}),k.length===0?r.jsxs("div",{className:"fleet-empty",children:[r.jsx("h2",{children:"NO MATCHING VEHICLES"}),r.jsx("p",{children:Au("Try clearing your marque filter or searching for a broader feature like “V12”, “Patratu”, or “Open-top”.")}),r.jsx("button",{type:"button",className:"button stroke gold w250",onClick:Q,children:"RESET ALL FILTERS"})]}):G?r.jsxs(r.Fragment,{children:[q.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Royal Luxury Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:"ROYAL LUXURY COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[q.length," Flagships · 8 hrs / 80 km base"]})]}),xe(q)]}),H.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Heritage Vintage Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-right",children:[r.jsx("h2",{children:"HERITAGE VINTAGE COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[H.length," Classics · 6 hrs local base"]})]}),xe(H)]})]}):r.jsxs("section",{className:"fleet-group-section","aria-label":"Filtered Fleet Results",children:[_&&r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:x!=="all"?`${x.toUpperCase()} SELECTION`:h==="vintage"?"HERITAGE VINTAGE RESULTS":h==="luxury"?"ROYAL LUXURY RESULTS":"FILTERED RESULTS"}),r.jsxs("span",{className:"fleet-group-count",children:[k.length," Matched"]})]}),xe(k)]}),r.jsxs("div",{className:"fleet-note-strip mg-slide-right",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Planning a Multi-Car Baraat Convoy?"}),r.jsx("p",{children:Au("Pair any flagship Rolls-Royce, Maybach, or Heritage Vintage car with coordinated Mercedes, BMW, Audi, or SUV family escort vehicles dressed in matching paint-safe florals.")})]}),r.jsx(ne,{to:"/convoy",className:"button stroke gold w250",children:"VIEW CONVOY PACKAGES"})]})]}),r.jsx(na,{id:"fleet-inquiry"}),r.jsx(ia,{})]})},G1=({isOpen:o,onClose:c,carTitle:d,images:u,initialIndex:m=0})=>{const[h,y]=v.useState(m),[x,R]=v.useState(!0),[z,C]=v.useState(0),g=u.length>0?u:["/weddingrental/showcase/rolls-royce-ghost.jpg"];if(v.useEffect(()=>{o&&(y(m),C(0),R(!0))},[o,m]),v.useEffect(()=>{if(!o)return;const q=H=>{H.key==="Escape"?c():H.key==="ArrowRight"?(y(_=>(_+1)%g.length),C(0)):H.key==="ArrowLeft"?(y(_=>(_-1+g.length)%g.length),C(0)):H.key===" "&&(H.preventDefault(),R(_=>!_))};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[o,c,g.length]),v.useEffect(()=>{if(!o||!x||g.length<=1)return;const q=50,_=q/3600*100,G=window.setInterval(()=>{C(Q=>Q+_>=100?(y(B=>(B+1)%g.length),0):Q+_)},q);return()=>window.clearInterval(G)},[o,x,g.length]),!o)return null;const N=()=>{y(q=>(q-1+g.length)%g.length),C(0)},k=()=>{y(q=>(q+1)%g.length),C(0)};return r.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`${d} Gallery Reel`,style:{position:"fixed",inset:0,zIndex:5e3,backgroundColor:"rgba(34, 4, 11, 0.96)",backdropFilter:"blur(12px)",color:"var(--color-ivory)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"1.75em var(--gutter)"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Gallery Reel"}),r.jsx("h2",{className:"heading-xs",style:{marginTop:"0.2em",color:"var(--color-ivory)"},children:d})]}),r.jsxs("button",{type:"button",onClick:c,className:"hover-text eyebrow paragraph-xs","aria-label":"Close gallery reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-ivory)"},children:[r.jsx("span",{children:"CLOSE"}),r.jsx(ba,{size:16,"aria-hidden":"true"})]})]}),r.jsxs("div",{style:{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",margin:"1.5em 0",overflow:"hidden",border:"0.5px solid var(--color-gold-dim)",backgroundColor:"var(--color-wine-deep)"},children:[r.jsx("img",{src:g[h],alt:`${d} editorial view ${h+1}`,style:{width:"100%",height:"100%",maxHeight:"68dvh",objectFit:"cover"}}),g.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",onClick:N,"aria-label":"Previous gallery frame",style:{position:"absolute",left:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(c1,{size:16})}),r.jsx("button",{type:"button",onClick:k,"aria-label":"Next gallery frame",style:{position:"absolute",right:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(d1,{size:16})})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25em",borderTop:"0.5px solid var(--color-gold-dim)",paddingTop:"1em"},children:[r.jsxs("button",{type:"button",onClick:()=>R(q=>!q),"aria-label":x?"Pause reel":"Play reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-gold)",minWidth:"5.5em"},children:[x?r.jsx(wp,{size:16}):r.jsx(qu,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:x?"PAUSE":"PLAY"})]}),r.jsx("div",{style:{flex:1,display:"flex",alignItems:"center",gap:"0.5em"},children:g.map((q,H)=>{const _=H===h,G=_?z:H<h?100:0;return r.jsx("button",{type:"button","aria-label":`Jump to frame ${H+1}`,onClick:()=>{y(H),C(0)},style:{flex:1,height:"4px",backgroundColor:"rgba(212, 175, 55, 0.22)",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,width:`${G}%`,backgroundColor:"var(--color-gold)",transition:_?"none":"width 0.25s ease"}})},`${q}-${H}`)})}),r.jsxs("span",{className:"paragraph-xs eyebrow",style:{color:"var(--color-ivory-muted)",fontVariantNumeric:"tabular-nums"},children:[String(h+1).padStart(2,"0")," / ",String(g.length).padStart(2,"0")]})]})]})},zu=[{id:"kanke-road",label:"Kanke Road",surcharge:0},{id:"morabadi",label:"Morabadi",surcharge:0},{id:"bariatu",label:"Bariatu",surcharge:0},{id:"ormanjhi",label:"Ormanjhi",surcharge:2500},{id:"patratu-valley",label:"Patratu Valley",surcharge:4500}],Du=[{id:"baraat-4h",label:"Baraat Arrival · 4 Hrs",multiplier:.75},{id:"wedding-8h",label:"Full Wedding Day · 8 Hrs",multiplier:1},{id:"royal-24h",label:"Royal Weekend · 24 Hrs",multiplier:2.1}],Ou=[{id:"marigold-rose",label:"Fresh Marigold & Rose",cost:3500},{id:"white-orchid",label:"White Orchid Minimal",cost:5500},{id:"unadorned",label:"Unadorned (Factory Finish)",cost:0}],xa=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),I1=({isOpen:o,onClose:c,car:d})=>{const[u,m]=v.useState("2026-11-24"),[h,y]=v.useState("kanke-road"),[x,R]=v.useState("wedding-8h"),[z,C]=v.useState("marigold-rose"),[g,N]=v.useState(!1),k=v.useMemo(()=>zu.find(I=>I.id===h)??zu[0],[h]),q=v.useMemo(()=>Du.find(I=>I.id===x)??Du[1],[x]),H=v.useMemo(()=>Ou.find(I=>I.id===z)??Ou[0],[z]),_=v.useMemo(()=>{const I=Math.round(d.baseRateInr*q.multiplier),ie=I+k.surcharge+H.cost;return{packageRate:I,zoneSurcharge:k.surcharge,decorCost:H.cost,total:ie}},[d.baseRateInr,q.multiplier,k.surcharge,H.cost]);if(!o)return null;const G=["WEDDING CAR RENTAL RANCHI — RESERVATION BRIEF",`Vehicle: ${d.name} (${d.year}, ${d.category.toUpperCase()})`,`Chauffeur: ${d.chauffeur} · Dispatch Hub: ${d.hub}`,`Wedding Date: ${u||"TBD"}`,`Ranchi Venue Zone: ${k.label}`,`Service Package: ${q.label}`,`Floral Decor: ${H.label}`,"---",`Package Fare: ${xa(_.packageRate)}`,`Zone Dispatch: ${xa(_.zoneSurcharge)}`,`Floral Styling: ${xa(_.decorCost)}`,`Estimated Total: ${xa(_.total)}`].join(`
`),Q=`mailto:bookings@weddingcarrentalranchi.in?subject=${encodeURIComponent(`Wedding Car Inquiry: ${d.name} (${u||"Date TBD"})`)}&body=${encodeURIComponent(G)}`,B=async()=>{try{await navigator.clipboard.writeText(G),N(!0),window.setTimeout(()=>N(!1),2e3)}catch{N(!1)}};return r.jsx("div",{role:"dialog","aria-modal":"true","aria-label":`Book ${d.name}`,style:{position:"fixed",inset:0,zIndex:5200,backgroundColor:"rgba(34, 4, 11, 0.88)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.25em",overflowY:"auto"},onClick:I=>{I.target===I.currentTarget&&c()},children:r.jsxs("div",{style:{width:"100%",maxWidth:"44em",backgroundColor:"var(--color-wine)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"2em",position:"relative",maxHeight:"92dvh",overflowY:"auto"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em",marginBottom:"1.5em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Ranchi Wedding Reservation & Instant Fare Estimator"}),r.jsx("h2",{className:"heading-s",style:{marginTop:"0.25em",color:"var(--color-ivory)"},children:d.name})]}),r.jsx("button",{type:"button",onClick:c,"aria-label":"Close booking estimator",style:{color:"var(--color-ivory-muted)",padding:"0.25em"},children:r.jsx(ba,{size:20})})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(16em, 1fr))",gap:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Wedding Date"}),r.jsx("input",{type:"date",value:u,onChange:I=>m(I.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"}})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Ranchi Venue / Zone"}),r.jsx("select",{value:h,onChange:I=>y(I.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:zu.map(I=>r.jsxs("option",{value:I.id,children:[I.label," ",I.surcharge>0?`(+${xa(I.surcharge)})`:"(Included)"]},I.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Service Package"}),r.jsx("select",{value:x,onChange:I=>R(I.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Du.map(I=>r.jsx("option",{value:I.id,children:I.label},I.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Floral Decor Styling"}),r.jsx("select",{value:z,onChange:I=>C(I.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Ou.map(I=>r.jsxs("option",{value:I.id,children:[I.label," ",I.cost>0?`(+${xa(I.cost)})`:""]},I.id))})]})]}),r.jsxs("div",{style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",padding:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsx("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:q.label}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:xa(_.packageRate)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Zone Dispatch (",k.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:xa(_.zoneSurcharge)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.75em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.75em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Floral Styling (",H.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:xa(_.decorCost)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Estimated Total (Chauffeur & Fuel Included)"}),r.jsx("span",{className:"heading-s","data-testid":"booking-total",style:{color:"var(--color-gold-light)",fontVariantNumeric:"tabular-nums"},children:xa(_.total)})]})]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"1em",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("button",{type:"button",onClick:B,style:{display:"inline-flex",alignItems:"center",gap:"0.5em",padding:"0.8em 1.25em",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",backgroundColor:"var(--color-wine-mid)"},children:[g?r.jsx(Il,{size:16,color:"#D4AF37"}):r.jsx(Lb,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:g?"Copied Brief":"Copy Booking Brief"})]}),r.jsxs("a",{href:Q,style:{display:"inline-flex",alignItems:"center",gap:"0.6em",padding:"0.85em 1.5em",backgroundColor:"var(--color-gold)",color:"var(--color-wine-deep)",fontWeight:600},children:[r.jsx(Mo,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:"Dispatch Booking Email"})]})]})]})})},Mu=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),St=o=>o.trim().replace(/\s+(\S+)$/," $1");function V1(o){const c=v.useRef(null);return v.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const h=new IntersectionObserver(y=>{y.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),h.unobserve(x.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||h.observe(y)}),()=>h.disconnect()},[o]),c}const Y1=()=>{const{slug:o}=fp(),c=v.useMemo(()=>(o?E1(o):void 0)??ct[0],[o]),d=v.useMemo(()=>C1(c.slug),[c.slug]),u=V1(c.slug),[m,h]=v.useState(c.showcaseImg),[y,x]=v.useState(!1),[R,z]=v.useState(0),[C,g]=v.useState(!1);v.useEffect(()=>{h(c.showcaseImg),x(!1),z(0),g(!1),window.scrollTo(0,0)},[c.slug,c.showcaseImg]);const N=v.useMemo(()=>{const B=[],I=ie=>{ie&&!B.includes(ie)&&B.push(ie)};return I(c.showcaseImg),c.galleryImages.forEach(I),c.realEvents.forEach(ie=>I(ie.src)),B},[c.showcaseImg,c.galleryImages,c.realEvents]),k=B=>{if(!B){z(0),x(!0);return}const I=N.indexOf(B);z(I>=0?I:0),x(!0)},q=()=>{const B=document.getElementById("car-inquiry");B?B.scrollIntoView({behavior:"smooth",block:"start"}):g(!0)},H=c.packageBreakdown,_=In(c.name),G=c.category==="luxury"?"LUXURY":"VINTAGE",Q=c.category==="luxury"?"/fleet?collection=luxury":"/vintage";return r.jsxs("main",{ref:u,className:"car-detail-mg",children:[r.jsx("style",{children:`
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
          color: #c2a05b;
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
          overflow-x: clip;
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
          margin: 0 auto 12px;
          text-align: center;
          text-wrap: balance;
        }

        .detail-section-sub {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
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
          color: #c2a05b;
          margin-bottom: 8px;
          text-wrap: balance;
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
          margin: 0 auto 28px;
          max-width: 720px;
          text-align: center;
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
          color: #c2a05b;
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
          color: #c2a05b;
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
          color: #c2a05b;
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
          color: #c2a05b;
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
      `}),r.jsxs("section",{className:"detail-inner",children:[r.jsxs("nav",{className:"detail-breadcrumb","aria-label":"Breadcrumb",children:[r.jsx(ne,{to:"/fleet",children:"FLEET"}),r.jsx(Gi,{size:14,"aria-hidden":"true"}),r.jsx(ne,{to:Q,children:G}),r.jsx(Gi,{size:14,"aria-hidden":"true"}),r.jsx("span",{className:"current",children:c.name})]}),r.jsxs("header",{className:"detail-header",children:[r.jsxs("div",{children:[r.jsxs("span",{className:"detail-badge",children:[c.badgeAccent," · ",c.locationHub]}),r.jsx("h1",{children:c.name}),r.jsxs("p",{className:"detail-subtitle",children:[c.chauffeurTier," · ",c.seating," · Plate ",c.plateCode]})]}),r.jsxs("div",{className:"detail-meta-strip",children:[r.jsxs("div",{className:"detail-misc-line",children:[r.jsxs("span",{children:["YEAR ",c.year]}),r.jsx("span",{className:"sep",children:"|"}),r.jsx("span",{children:H.baseDurationKm})]}),r.jsx("h3",{className:"detail-rate",children:c.rate}),r.jsxs("div",{className:"detail-cta-row",children:[r.jsxs("a",{href:_,target:"_blank",rel:"noopener noreferrer",className:"detail-btn-solid-gold",children:[r.jsx(ko,{size:18,"aria-hidden":"true"}),r.jsx("span",{children:"WHATSAPP AVAILABILITY"})]}),r.jsx("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:q,children:"REQUEST BOOKING"}),r.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:()=>g(!0),children:[r.jsx(jb,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"ESTIMATOR"})]})]})]})]}),r.jsxs("div",{className:"detail-gallery-stage",children:[r.jsxs("button",{type:"button",className:"detail-main-image-btn",onClick:()=>k(m),"aria-label":`Open ${c.name} full gallery lightbox`,children:[r.jsx("img",{src:m,alt:`${c.name} showcase`}),r.jsxs("span",{className:"detail-zoom-pill",children:[r.jsx(Xb,{size:16,"aria-hidden":"true"}),r.jsxs("span",{children:["VIEW GALLERY (",N.length,")"]})]})]}),N.length>1&&r.jsx("div",{className:"detail-thumbs",role:"list","aria-label":"Vehicle gallery thumbnails",children:N.map((B,I)=>r.jsx("button",{type:"button",className:`detail-thumb-btn ${m===B?"active":""}`,onClick:()=>{h(B),k(B)},"aria-label":`View ${c.name} photo ${I+1}`,children:r.jsx("img",{src:B,alt:`${c.name} gallery thumbnail ${I+1}`})},`${B}-${I}`))})]})]}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"TECHNICAL & PACKAGE DATA"}),r.jsx("p",{className:"detail-section-sub",children:"Transparent Ranchi Chauffeur Tariff · Zero Hidden Surcharges"}),r.jsxs("div",{className:"specs-two-col",children:[r.jsxs("div",{className:"spec-table mg-slide-left",role:"table","aria-label":`${c.name} specifications`,children:[r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Collection"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.category==="luxury"?"Royal Luxury Fleet":"Heritage Vintage Fleet"})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Model Year"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.year})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Dispatch Hub"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.locationHub})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Service Coverage"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.coverage})]}),c.specs.map(B=>r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:B.label}),r.jsx("span",{className:"spec-val",role:"cell",children:B.value})]},B.label))]}),r.jsxs("div",{className:"package-card-grid mg-slide-right",children:[r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Sp,{size:14,"aria-hidden":"true"}),"Base Duration & Distance"]}),r.jsx("p",{className:"package-cell-value",children:H.baseDurationKm}),r.jsx("p",{className:"package-cell-copy",children:St(`Standard rate: ${c.rate}`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsx("span",{className:"package-cell-label",children:"Extra Hour / Extra Km Rate"}),r.jsxs("p",{className:"package-cell-value",children:[Mu(H.extraHourRateInr)," / hr"]}),r.jsx("p",{className:"package-cell-copy",children:St(`Extra distance: ${Mu(H.extraKmRateInr)} / km beyond base limit`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Kb,{size:14,"aria-hidden":"true"}),"Fuel Included"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:St(H.fuelIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Np,{size:14,"aria-hidden":"true"}),"Uniformed Chauffeur"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:St(H.chauffeurIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Uu,{size:14,"aria-hidden":"true"}),"Included Floral / Ribbon Decor"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:St(H.floralDecorOptions.included)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Uu,{size:14,"aria-hidden":"true"}),"Custom Floral Upgrade"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:St(H.floralDecorOptions.customizable)})]}),r.jsxs("div",{className:"package-cell full",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Pu,{size:14,"aria-hidden":"true"}),"Multi-Car Baraat Convoy Package"]}),r.jsx("p",{className:"package-cell-value",children:H.convoyPackage.title}),r.jsx("p",{className:"package-cell-copy",children:St(H.convoyPackage.composition)}),r.jsx("p",{className:"package-cell-copy",children:St(H.convoyPackage.note)}),r.jsxs("div",{className:"convoy-rate-line",children:[r.jsxs("span",{className:"convoy-rate-num",children:["Starting ",Mu(H.convoyPackage.startingRateInr)]}),r.jsx(ne,{to:"/convoy",className:"button stroke gold",style:{color:"#ffffff",padding:"12px 20px"},children:"EXPLORE CONVOY TIERS"})]})]})]})]})]})}),r.jsx("section",{className:"detail-section sand",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"DESCRIPTION"}),r.jsx("p",{className:"detail-section-sub",children:"Crafted for Ranchi Baraats, Vidaais & Grand Receptions"}),r.jsxs("div",{className:"description-grid",children:[r.jsxs("div",{className:"mg-slide-left",children:[r.jsx("p",{className:"description-copy",children:St(c.description)}),r.jsx("div",{className:"highlights-grid",children:c.highlights.map(B=>r.jsxs("div",{className:"highlight-box",children:[r.jsx("h4",{children:B.category}),r.jsx("ul",{children:B.items.map(I=>r.jsxs("li",{children:[r.jsx(Il,{size:15,color:"#c2a05b",style:{flexShrink:0},"aria-hidden":"true"}),r.jsx("span",{children:St(I)})]},I))})]},B.category))})]}),r.jsx("div",{className:"reviews-stack mg-slide-right",children:c.reviews.map((B,I)=>r.jsxs("blockquote",{className:"review-card",style:{margin:0},children:[r.jsx("div",{style:{display:"inline-flex",gap:4},"aria-label":`${B.rating} out of 5 stars`,children:[1,2,3,4,5].map(ie=>r.jsx(p1,{size:14,fill:ie<=Math.round(B.rating)?"#c2a05b":"transparent",stroke:"#c2a05b","aria-hidden":"true"},ie))}),r.jsxs("p",{className:"review-quote",children:["“",St(B.quote),"”"]}),r.jsx("footer",{className:"review-author",children:B.author})]},I))})]}),r.jsxs("div",{className:"trust-inline-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsx("strong",{children:Ln.title}),r.jsx("span",{children:St(`${Ht.title} · ${Ht.weddingsServed} · Arrives ${Ln.arrivalWindow} early with standby backup support.`)})]}),r.jsx(ne,{to:"/faq",className:"button stroke gold",style:{color:"#ffffff"},children:"READ BOOKING FAQ"})]})]})}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"REAL EVENT GALLERY & CLIPS"}),r.jsx("p",{className:"detail-section-sub",children:"Verified Ranchi Weddings & Upcoming Couple Media Slots"}),r.jsx("div",{className:"events-grid-mg",children:c.realEvents.map((B,I)=>B.src?r.jsxs("button",{type:"button",className:`event-photo-tile ${I%2===0?"mg-slide-left":"mg-slide-right"}`,onClick:()=>k(B.src),"aria-label":`Open ${B.title} at ${B.venue}`,children:[r.jsxs("div",{className:"event-photo-frame",children:[r.jsx("img",{src:B.src,alt:`${B.title} — ${B.venue}`}),r.jsxs("span",{className:"event-badge-overlay",children:[r.jsx(Lu,{size:13,"aria-hidden":"true"}),r.jsx("span",{children:B.kind==="clip"?"EVENT CLIP":"REAL PHOTO"})]})]}),r.jsxs("div",{className:"event-body",children:[r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title}),r.jsx("p",{className:"event-caption",children:St(B.caption)})]})]},B.id):r.jsxs("div",{className:`event-placeholder-tile ${I%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{children:[r.jsx("div",{className:"placeholder-icon-badge","aria-hidden":"true",children:B.kind==="clip"?r.jsx(Ib,{size:20}):r.jsx(Lu,{size:20})}),r.jsx("span",{className:"placeholder-tag",children:B.kind==="clip"?"WEDDING CLIP SLOT":"CLIENT PHOTO SLOT"}),r.jsx("p",{className:"event-venue",children:B.venue}),r.jsx("h3",{className:"event-title",children:B.title})]}),r.jsx("p",{className:"event-caption",children:St(B.caption)})]},B.id))})]})}),r.jsx("section",{className:"next-car-band",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("p",{className:"detail-section-sub",style:{marginBottom:18},children:"NEXT VEHICLE"}),r.jsxs("div",{className:"next-car-card",children:[r.jsx(ne,{to:`/car/${d.slug}`,className:"next-car-image mg-slide-left",children:r.jsx("img",{src:d.showcaseImg,alt:d.name})}),r.jsxs("div",{className:"next-car-copy mg-slide-right",children:[r.jsxs("div",{className:"next-car-meta",children:[d.category==="luxury"?"ROYAL LUXURY":"HERITAGE VINTAGE"," · YEAR"," ",d.year," · ",d.packageBreakdown.baseDurationKm]}),r.jsx("h3",{children:d.name}),r.jsx("p",{className:"next-car-rate",children:d.rate}),r.jsx(ne,{to:`/car/${d.slug}`,className:"button stroke gold w250",children:r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx("span",{children:"EXPLORE VEHICLE"}),r.jsx(Sb,{size:16,"aria-hidden":"true"})]})})]})]})]})}),r.jsx(na,{id:"car-inquiry",preselectedCar:c.name}),r.jsx(ia,{}),r.jsx(G1,{isOpen:y,onClose:()=>x(!1),carTitle:c.name,images:N,initialIndex:R}),r.jsx(I1,{isOpen:C,onClose:()=>g(!1),car:{name:c.name,slug:c.slug,category:c.category,baseRateInr:c.baseRateInr,year:Number(c.year)||2024,hub:c.locationHub,chauffeur:c.chauffeurTier}})]})},K1=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),Re=o=>o.trim().replace(/\s+(\S+)$/," $1");function ml(o){const c=v.useRef(null);return v.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const h=new IntersectionObserver(y=>{y.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),h.unobserve(x.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||h.observe(y)}),()=>h.disconnect()},[o]),c}const gl=`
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
    color: #c2a05b;
    margin: 0 auto 36px;
    text-align: center;
    text-wrap: balance;
    max-width: 760px;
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
    color: #c2a05b;
    margin: 0;
    text-align: center;
    text-wrap: balance;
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
    color: #c2a05b;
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
    color: #c2a05b;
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
    background: #c2a05b;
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
    text-align: center;
    text-wrap: balance;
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
    padding: 0 32px 24px;
    max-width: 780px;
    margin: 0 auto;
    font-family: DINLight, sans-serif;
    font-size: 1rem;
    line-height: 1.7;
    color: #133922;
    text-align: center;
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
`,pl=({eyebrow:o,title:c,lead:d})=>r.jsx("section",{className:"info-hero",children:r.jsxs("div",{className:"info-container",children:[r.jsx("p",{className:"info-eyebrow",children:o}),r.jsx("h1",{children:c}),r.jsx("p",{className:"info-hero-lead",children:Re(d)})]})}),Q1=[{year:"2002",title:"Founded on Kanke Road, Ranchi",detail:"Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures."},{year:"2011",title:"Preferred Partner Across Ranchi Hotels",detail:"Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals."},{year:"2018",title:"Heritage Vintage Restoration Wing",detail:"Introduced flatbed-staged classics including the 1923 Rolls-Royce Silver Ghost, 1956 Cadillac Series 62, and 1966 Eldorado convertible."},{year:"2026",title:"1,400+ Royal Baraats & Vidaais",detail:"Operating Jharkhand’s most trusted fleet of 12 flagship luxury and vintage cars with dedicated standby backup protection on peak lagan dates."}],X1=()=>{const o=ml();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:`EST. ${Ht.since} · RANCHI, JHARKHAND`,title:"ABOUT OUR HERITAGE",lead:Ht.summary}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-stats-grid",children:[r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"2002"}),r.jsx("p",{className:"info-stat-label",children:"Serving Ranchi Since"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"1,400+"}),r.jsx("p",{className:"info-stat-label",children:"Royal Baraats & Vidaais"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"30–45 MIN"}),r.jsx("p",{className:"info-stat-label",children:"Early Muhurat Arrival"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"12"}),r.jsx("p",{className:"info-stat-label",children:"Luxury & Vintage Icons"})]})]})})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsx("div",{className:"info-image-frame mg-slide-left",children:r.jsx("img",{src:"/weddingrental/showcase/rolls-royce-ghost.jpg",alt:"Rolls-Royce Ghost flagship staged in Ranchi"})}),r.jsxs("div",{className:"info-split-copy mg-slide-right",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:Ht.title}),r.jsx("h2",{className:"info-band-title",children:"RANCHI'S WEDDING TRANSPORT ATELIER"}),r.jsx("p",{className:"info-copy",children:Re(`Across ${Ht.venues.join(", ")}, our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs.`)}),r.jsxs("p",{className:"info-copy",children:[r.jsxs("strong",{children:[Ln.title,":"]})," ",Re(Ln.description)]}),r.jsxs("div",{className:"info-cta-row",children:[r.jsx(ne,{to:"/fleet",className:"button stroke gold w250",children:"EXPLORE THE FLEET"}),r.jsx(ne,{to:"/faq",className:"button stroke gold w200",children:"READ POLICIES"})]})]})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CHAUFFEUR & PROTOCOL STANDARDS"}),r.jsx("p",{className:"info-band-sub",children:"Strictly Chauffeur-Driven · White-Glove Ceremonial Dress Code"}),r.jsxs("div",{className:"info-grid-3",children:[r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(Np,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Modern Luxury Livery"}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Re("Chauffeurs assigned to the Rolls-Royce Ghost, Maybach S680, Bentley, Range Rover, BMW 7 Series, and Audi A8 L arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol.")})]}),r.jsxs("article",{className:"info-card mg-slide-right",children:[r.jsx(xp,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Vintage Concours Attire"}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Re("Heritage models including the 1923 Rolls-Royce Silver Ghost are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant.")})]}),r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(Pu,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Standby Backup Guarantee"}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Re("During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips.")})]})]})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"OUR JOURNEY"}),r.jsx("p",{className:"info-band-sub",children:"Two Decades of Royal Arrivals Across Jharkhand"}),r.jsx("div",{children:Q1.map((c,d)=>r.jsxs("div",{className:`info-milestone-row ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("div",{className:"info-milestone-year",children:c.year}),r.jsxs("div",{children:[r.jsx("h3",{className:"info-milestone-title",children:c.title}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Re(c.detail)})]})]},c.year))})]})}),r.jsx(na,{id:"about-inquiry"}),r.jsx(ia,{})]})},Z1=[{name:"THE ROYAL BARAAT TRIO",tier:"FLAGSHIP + 2 LUXURY ESCORTS",rate:145e3,composition:"Rolls-Royce Ghost lead + 2 Mercedes-Maybach / BMW 7 Series escorts",highlights:["Matching ivory phalaenopsis orchid & silk ribbon styling","Dedicated route pilot & 30–45 min early venue staging","Synchronized portico entrance at Chanakya BNR or Radisson Blu"]},{name:"GROOM + FAMILY CONVOY",tier:"4-TO-5 VEHICLE PROCESSION",rate:108e3,composition:"Mercedes-Maybach S680 bridal lead + 2 Audi A8 L family sedans + optional SUVs",highlights:["Coordinated colour-matched garlands across every vehicle","Chauffeurs connected via live dispatch radio & GPS share","Flexible extra-hour standby buffer for late-night vidaais"]},{name:"MAHARAJA CENTENARY COMBO",tier:"HERITAGE BARAAT + AC VIDAAI",rate:175e3,composition:"1923 Rolls-Royce Silver Ghost + Rolls-Royce Ghost (AC) + 1 escort sedan",highlights:["Open-canopy vintage drama for the evening baraat procession","Whisper-quiet air-conditioned flagship waiting for late-night vidaai","Flatbed staging & dedicated mechanical attendant included locally"]},{name:"CLASSIC MUSCLE & FAMILY",tier:"SANGEET & RECEPTION LINEUP",rate:82e3,composition:"1966 Ford Mustang Fastback + 1968 Chevrolet Camaro SS (or Range Rover escort)",highlights:["Unmistakable dual V8 soundtrack for groom-and-brothers entry","Show-wax ceramic detailing ahead of evening venue spotlights","Optional minimal unadorned finish for cinematic wedding films"]}],$1=()=>{const o=ml();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:"MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS",title:"CONVOY & DECOR",lead:"Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"BARAAT & FAMILY CONVOY TIERS"}),r.jsx("p",{className:"info-band-sub",children:"Synchronized Multi-Car Arrivals Across Ranchi"}),r.jsx("div",{className:"info-grid-2",children:Z1.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.tier}),r.jsx("h3",{children:c.name}),r.jsxs("p",{className:"info-card-rate",children:["Starting ",K1(c.rate)]}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Re(c.composition)}),r.jsx("ul",{className:"info-checklist",children:c.highlights.map(u=>r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re(u)})]},u))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:18},children:r.jsx("a",{href:In(c.name),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:"CHECK CONVOY AVAILABILITY"})})]},c.name))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"PAINT-SAFE BRIDAL FLORAL & RIBBON POLICY"}),r.jsx("p",{className:"info-band-sub",children:"Included Styling & Outside Florist Guidelines"}),r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Uu,{size:28,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Permitted & Recommended"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("Soft cotton, organza, or satin ribbons tied around mirrors and handles")})]}),r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("Padded florist foam collars and paint-safe suction cups on modern clearcoats")})]}),r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands")})]}),r.jsxs("li",{children:[r.jsx(Il,{size:16,color:"#c2a05b",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("Outside wedding florists welcome at zero extra surcharge with prior coordination")})]})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",style:{borderTopColor:"#133922"},children:[r.jsx(Pu,{size:28,color:"#133922","aria-hidden":"true"}),r.jsx("h3",{children:"Strictly Prohibited on Fleet Paint"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets")})]}),r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer")})]}),r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("No wet dye-bleeding garlands or synthetic colour powders near open interiors")})]}),r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:Re("No heavy structural props mounted directly on heritage brass lamps or roofs")})]})]})]})]})]})}),r.jsx(na,{id:"convoy-inquiry"}),r.jsx(ia,{})]})},F1=[{title:"BARAAT ARRIVAL",subtitle:"4–6 HRS · OPEN-CANOPY & FLAGSHIPS",description:"Staged 30–45 minutes before the band starts. Ideal for the 1923 Rolls-Royce Silver Ghost, 1966 Cadillac Eldorado, or Rolls-Royce Ghost with route-pilot pacing.",recommended:"Silver Ghost · Eldorado · Ghost"},{title:"VIDAAI & DEPARTURE",subtitle:"6–8 HRS · ACOUSTIC COMFORT",description:"Extended rear legroom and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.",recommended:"Maybach S680 · Bentley · A8 L"},{title:"GRAND RECEPTION",subtitle:"8 HRS / 80 KM · PORTICO PROTOCOL",description:"Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.",recommended:"BMW 7 Series · Maybach · Ghost"},{title:"PRE-WEDDING SHOOTS",subtitle:"HALF-DAY & GOLDEN HOUR",description:'Curated vintage and luxury silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',recommended:"1967 Beetle · Mustang · Range Rover"}],J1=()=>{const o=ml();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:"RANCHI CITY & OUTSTATION JHARKHAND",title:"BARAAT & EVENTS",lead:"Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CEREMONY PACKAGES"}),r.jsx("p",{className:"info-band-sub",children:"Tailored Duration, Decor & Chauffeur Etiquette"}),r.jsx("div",{className:"info-grid-2",children:F1.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.subtitle}),r.jsx("h3",{children:c.title}),r.jsx("p",{className:"info-copy",style:{margin:0},children:Re(c.description)}),r.jsxs("p",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",letterSpacing:"0.06em",color:"#133922",margin:"8px 0 0",textTransform:"uppercase"},children:["Recommended: ",r.jsx("span",{style:{color:"#c2a05b"},children:c.recommended})]})]},c.title))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsxs("div",{className:"info-split-copy mg-slide-left",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:"PRIMARY & OUTSTATION COVERAGE"}),r.jsx("h2",{className:"info-band-title",children:"SERVING ALL JHARKHAND"}),r.jsx("p",{className:"info-copy",children:Re(Hn.terms)}),r.jsxs("div",{className:"coverage-chips",children:[r.jsxs("span",{className:"coverage-chip",children:[Hn.primary," (Base)"]}),Hn.outstation.map(c=>r.jsx("span",{className:"coverage-chip",children:c},c))]}),r.jsx(ne,{to:"/fleet",className:"button stroke gold w250",children:"BROWSE ALL VEHICLES"})]}),r.jsx("div",{className:"info-image-frame mg-slide-right",children:r.jsx("img",{src:"/weddingrental/showcase/range-rover-autobiography.jpg",alt:"Range Rover Autobiography staged for destination Jharkhand wedding"})})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"KEY BOOKING QUESTIONS"}),r.jsx("p",{className:"info-band-sub",children:"Quick Policy Preview Before You Reserve"}),r.jsx("div",{className:"info-grid-3",children:Ii.slice(0,3).map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:c.question}),r.jsx("p",{className:"info-copy",style:{margin:0,fontSize:"0.94rem"},children:Re(c.answer)})]},c.id))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:40},children:r.jsx(ne,{to:"/faq",className:"button stroke gold w250",children:"VIEW ALL 6 FAQS"})})]})}),r.jsx(na,{id:"events-inquiry"}),r.jsx(ia,{})]})},W1=()=>{const o=ml();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:"12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS",title:"VENUES & PARTNERS",lead:"Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"RANCHI HOSPITALITY & ATELIER NETWORK"}),r.jsxs("p",{className:"info-band-sub",children:[Ht.title," · ",Ht.weddingsServed]}),r.jsx("div",{className:"venue-partner-grid",children:Ep.map((c,d)=>r.jsx("article",{className:`venue-tile ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:r.jsxs("div",{children:[r.jsx("p",{className:"venue-tile-cat",children:c.category}),r.jsx("h3",{children:c.name}),r.jsx("p",{children:Re(c.description)})]})},c.slug))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:52},children:r.jsx(ne,{to:"/fleet",className:"button stroke gold w250",children:"VIEW MATCHING FLEET"})})]})}),r.jsx(na,{id:"venues-inquiry"}),r.jsx(ia,{})]})},P1=()=>{const[o,c]=v.useState("all"),d=ml(o),u=v.useMemo(()=>Array.from(new Set(Tu.map(y=>y.year))).sort((y,x)=>Number(x)-Number(y)),[]),m=v.useMemo(()=>o==="all"?Tu:Tu.filter(h=>h.year===o),[o]);return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:"REAL RANCHI WEDDING DISPATCHES",title:"STORIES",lead:"Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsxs("div",{className:"story-filter-row",role:"group","aria-label":"Filter stories by year",children:[r.jsx("button",{type:"button",className:`story-filter-btn ${o==="all"?"active":""}`,onClick:()=>c("all"),children:"All Years"}),u.map(h=>r.jsx("button",{type:"button",className:`story-filter-btn ${o===h?"active":""}`,onClick:()=>c(h),children:h},h))]}),r.jsx("div",{className:"info-grid-3",children:m.map((h,y)=>r.jsxs("article",{className:`story-card ${y%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{className:"story-card-img",children:[r.jsx("img",{src:h.image,alt:`${h.title} — ${h.venue}`}),r.jsx("span",{className:"story-year-pill",children:h.year})]}),r.jsxs("div",{className:"story-card-body",children:[r.jsxs("p",{className:"info-card-meta",children:[r.jsx(Lu,{size:13,style:{verticalAlign:"middle",marginRight:6}}),h.venue]}),r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.5rem",textTransform:"uppercase",color:"#133922",margin:0,textWrap:"balance"},children:h.title}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"0.92rem",letterSpacing:"0.08em",textTransform:"uppercase",color:"#c2a05b",margin:0},children:h.carName}),r.jsx("p",{className:"info-copy",style:{margin:"6px 0 0",fontSize:"0.94rem"},children:Re(h.excerpt)})]})]},h.id))})]})}),r.jsx(na,{id:"stories-inquiry"}),r.jsx(ia,{})]})},e2=()=>{var m;const[o,c]=v.useState(((m=Ii[0])==null?void 0:m.id)??null),d=ml(),u=h=>{c(y=>y===h?null:h)};return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:"TRANSPARENT RANCHI POLICIES",title:"FREQUENTLY ASKED QUESTIONS",lead:"Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("div",{className:"faq-accordion",role:"list",children:Ii.map((h,y)=>{const x=o===h.id,R=`faq-panel-${h.id}`,z=`faq-trigger-${h.id}`;return r.jsxs("div",{className:`faq-row ${y%2===0?"mg-slide-left":"mg-slide-right"}`,"data-open":x?"true":"false",role:"listitem",children:[r.jsxs("button",{id:z,type:"button",className:"faq-row-trigger","aria-expanded":x,"aria-controls":R,onClick:()=>u(h.id),children:[r.jsx("span",{className:"faq-row-num",children:String(y+1).padStart(2,"0")}),r.jsx("span",{className:"faq-row-q",children:h.question}),r.jsx(Db,{size:22,className:"faq-row-chevron","aria-hidden":"true"})]}),r.jsx("div",{id:R,role:"region","aria-labelledby":z,className:"faq-row-panel",children:r.jsx("div",{className:"faq-row-panel-inner",children:r.jsx("p",{className:"faq-row-answer",children:Re(h.answer)})})})]},h.id)})}),r.jsxs("div",{className:"faq-concierge-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsxs("p",{className:"info-card-meta",style:{marginBottom:6},children:[r.jsx(Sp,{size:13,style:{verticalAlign:"middle",marginRight:6}}),"STILL HAVE A QUESTION?"]}),r.jsx("p",{className:"info-copy",style:{color:"#ffffff",margin:"0 auto"},children:Re("Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability.")})]}),r.jsxs("a",{href:In("Royal Wedding Fleet"),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff"},children:[r.jsx(ko,{size:16,style:{verticalAlign:"middle",marginRight:8}}),"WHATSAPP CONCIERGE"]})]})]})}),r.jsx(na,{id:"faq-inquiry"}),r.jsx(ia,{})]})},t2=()=>{const o=ml();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:"KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH",title:"CONTACT US",lead:"Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-contact-cards",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Wu,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Address"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[gt.company,r.jsx("br",{}),gt.address,r.jsx("br",{}),Re(gt.regNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(Eo,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Direct Concierge"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[r.jsx("a",{href:gt.phoneHref,style:{color:"#133922",fontWeight:600},children:gt.phone}),r.jsx("br",{}),r.jsx(Mo,{size:14,style:{verticalAlign:"middle",marginRight:6}}),r.jsx("a",{href:`mailto:${gt.email}`,style:{color:"#133922"},children:gt.email})]})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(bp,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Opening Hours"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[gt.hoursWeekday,r.jsx("br",{}),gt.hoursPeak,r.jsx("br",{}),Re(gt.hoursNote)]})]})]})})}),r.jsx(na,{id:"contact-form"}),r.jsx(ia,{})]})},Zg=[{slug:"privacy",label:"Privacy Policy"},{slug:"consent",label:"Inquiry Consent"},{slug:"terms",label:"Terms & Policies"},{slug:"sitemap",label:"Sitemap"},{slug:"hours",label:"Opening Hours"}],a2=()=>{const{slug:o="terms"}=fp(),c=Zg.some(h=>h.slug===o)?o:"terms",d=ml(c),m={privacy:{eyebrow:"DATA PROTECTION & DISCRETION",title:"PRIVACY POLICY",lead:"How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules."},consent:{eyebrow:"COMMUNICATION CONSENT",title:"INQUIRY CONSENT",lead:"Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request."},terms:{eyebrow:"BOOKING & FLEET STANDARDS",title:"TERMS & POLICIES",lead:"Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules."},sitemap:{eyebrow:"SITE DIRECTORY",title:"SITEMAP",lead:"Complete index of pages, luxury flagships, heritage vintage icons, and policy resources."},hours:{eyebrow:"SHOWROOM & DISPATCH SCHEDULE",title:"OPENING HOURS",lead:"Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand."}}[c];return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:gl}),r.jsx(pl,{eyebrow:m.eyebrow,title:m.title,lead:m.lead}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("nav",{className:"legal-tabs","aria-label":"Legal and information sections",children:Zg.map(h=>r.jsx(ne,{to:`/legal/${h.slug}`,className:`legal-tab ${c===h.slug?"active":""}`,children:h.label},h.slug))}),c==="privacy"&&r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Client Privacy & Discretion"}),r.jsx("p",{className:"info-copy",children:Re("We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number.")}),r.jsx("p",{className:"info-copy",children:Re("Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval.")}),r.jsxs("p",{className:"info-copy",style:{margin:"0 auto"},children:["To request deletion of your inquiry record, email"," ",r.jsx("a",{href:`mailto:${gt.email}`,style:{color:"#c2a05b"},children:gt.email}),"."]})]}),c==="consent"&&r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Inquiry & WhatsApp Consent"}),r.jsx("p",{className:"info-copy",children:Re("By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date.")}),r.jsx("p",{className:"info-copy",style:{margin:"0 auto"},children:Re("We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk.")})]}),c==="terms"&&r.jsx("div",{className:"info-grid-2",children:Ii.map((h,y)=>r.jsxs("article",{className:`info-card ${y%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:h.question}),r.jsx("p",{className:"info-copy",style:{margin:0,fontSize:"0.96rem"},children:Re(h.answer)})]},h.id))}),c==="hours"&&r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(bp,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Viewing & Bookings"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[gt.hoursWeekday,r.jsx("br",{}),Re(gt.hoursNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(Tb,{size:26,color:"#c2a05b","aria-hidden":"true"}),r.jsx("h3",{children:"Chauffeur Dispatch Window"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[gt.hoursPeak,r.jsx("br",{}),Re(`${Ln.arrivalWindow} early staging ahead of scheduled muhurat times.`)]})]})]}),c==="sitemap"&&r.jsxs("div",{className:"sitemap-grid",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Core Pages"}),r.jsxs("ul",{className:"sitemap-list",children:[r.jsx("li",{children:r.jsx(ne,{to:"/",children:"Home"})}),r.jsx("li",{children:r.jsx(ne,{to:"/fleet",children:"All Wedding Fleet (12)"})}),r.jsx("li",{children:r.jsx(ne,{to:"/vintage",children:"Heritage Vintage Fleet (6)"})}),r.jsx("li",{children:r.jsx(ne,{to:"/convoy",children:"Convoy & Decor"})}),r.jsx("li",{children:r.jsx(ne,{to:"/events",children:"Baraat & Events"})}),r.jsx("li",{children:r.jsx(ne,{to:"/venues",children:"Venues & Partners"})}),r.jsx("li",{children:r.jsx(ne,{to:"/stories",children:"Wedding Stories"})}),r.jsx("li",{children:r.jsx(ne,{to:"/about",children:"About Our Heritage"})}),r.jsx("li",{children:r.jsx(ne,{to:"/faq",children:"FAQ & Policies"})}),r.jsx("li",{children:r.jsx(ne,{to:"/contact",children:"Contact Us"})})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Royal Luxury Fleet"}),r.jsx("ul",{className:"sitemap-list",children:ct.filter(h=>h.category==="luxury").map(h=>r.jsx("li",{children:r.jsx(ne,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Heritage Vintage Fleet"}),r.jsx("ul",{className:"sitemap-list",children:ct.filter(h=>h.category==="vintage").map(h=>r.jsx("li",{children:r.jsx(ne,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]})]})]})}),r.jsx(na,{id:"legal-inquiry"}),r.jsx(ia,{})]})},l2=()=>{const{pathname:o,hash:c}=Rt();return v.useEffect(()=>{if(c){const d=document.getElementById(c.slice(1));if(d){d.scrollIntoView({behavior:"smooth",block:"start"});return}}window.scrollTo(0,0)},[o,c]),null},n2=()=>{const o=Rt(),[c,d]=v.useState(!1),u=o.pathname==="/fleet"||o.pathname==="/vintage"||o.pathname.startsWith("/car/");return r.jsxs(r.Fragment,{children:[r.jsx(yb,{}),r.jsx(l2,{}),r.jsx(j1,{invert:u,searchOpen:c,onOpenSearch:()=>d(!0)}),r.jsx(z1,{isOpen:c,onClose:()=>d(!1)}),r.jsxs(kx,{children:[r.jsx(Nt,{path:"/",element:r.jsx(L1,{})}),r.jsx(Nt,{path:"/fleet",element:r.jsx(Xg,{initialCategory:"all"})}),r.jsx(Nt,{path:"/vintage",element:r.jsx(Xg,{initialCategory:"vintage"})}),r.jsx(Nt,{path:"/car/:slug",element:r.jsx(Y1,{})}),r.jsx(Nt,{path:"/about",element:r.jsx(X1,{})}),r.jsx(Nt,{path:"/convoy",element:r.jsx($1,{})}),r.jsx(Nt,{path:"/events",element:r.jsx(J1,{})}),r.jsx(Nt,{path:"/venues",element:r.jsx(W1,{})}),r.jsx(Nt,{path:"/stories",element:r.jsx(P1,{})}),r.jsx(Nt,{path:"/faq",element:r.jsx(e2,{})}),r.jsx(Nt,{path:"/contact",element:r.jsx(t2,{})}),r.jsx(Nt,{path:"/legal/:slug",element:r.jsx(a2,{})}),r.jsx(Nt,{path:"*",element:r.jsx(Ox,{to:"/",replace:!0})})]})]})};function i2(){return r.jsx(ib,{basename:"/weddingrental/",children:r.jsx(n2,{})})}kv.createRoot(document.getElementById("root")).render(r.jsx(v.StrictMode,{children:r.jsx(i2,{})}));
