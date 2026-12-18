(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))u(m);new MutationObserver(m=>{for(const h of m)if(h.type==="childList")for(const y of h.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&u(y)}).observe(document,{childList:!0,subtree:!0});function d(m){const h={};return m.integrity&&(h.integrity=m.integrity),m.referrerPolicy&&(h.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?h.credentials="include":m.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function u(m){if(m.ep)return;m.ep=!0;const h=d(m);fetch(m.href,h)}})();var yu={exports:{}},Li={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cg;function zv(){if(Cg)return Li;Cg=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function d(u,m,h){var y=null;if(h!==void 0&&(y=""+h),m.key!==void 0&&(y=""+m.key),"key"in m){h={};for(var x in m)x!=="key"&&(h[x]=m[x])}else h=m;return m=h.ref,{$$typeof:o,type:u,key:y,ref:m!==void 0?m:null,props:h}}return Li.Fragment=c,Li.jsx=d,Li.jsxs=d,Li}var Eg;function Dv(){return Eg||(Eg=1,yu.exports=zv()),yu.exports}var r=Dv(),vu={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tg;function Ov(){if(Tg)return oe;Tg=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),y=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),T=Symbol.for("react.view_transition"),L=Symbol.iterator;function B(w){return w===null||typeof w!="object"?null:(w=L&&w[L]||w["@@iterator"],typeof w=="function"?w:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,V={};function Q(w,I,te){this.props=w,this.context=I,this.refs=V,this.updater=te||_}Q.prototype.isReactComponent={},Q.prototype.setState=function(w,I){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,I,"setState")},Q.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function G(){}G.prototype=Q.prototype;function Y(w,I,te){this.props=w,this.context=I,this.refs=V,this.updater=te||_}var ne=Y.prototype=new G;ne.constructor=Y,H(ne,Q.prototype),ne.isPureReactComponent=!0;var se=Array.isArray;function q(){}var X={H:null,A:null,T:null,S:null},F=Object.prototype.hasOwnProperty;function W(w,I,te){var ae=te.ref;return{$$typeof:o,type:w,key:I,ref:ae!==void 0?ae:null,props:te}}function xe(w,I){return W(w.type,I,w.props)}function fe(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function Be(w){var I={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(te){return I[te]})}var gt=/\/+/g;function Le(w,I){return typeof w=="object"&&w!==null&&w.key!=null?Be(""+w.key):I.toString(36)}function O(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(q,q):(w.status="pending",w.then(function(I){w.status==="pending"&&(w.status="fulfilled",w.value=I)},function(I){w.status==="pending"&&(w.status="rejected",w.reason=I)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function U(w,I,te,ae,Se){var Ne=typeof w;(Ne==="undefined"||Ne==="boolean")&&(w=null);var Ce=!1;if(w===null)Ce=!0;else switch(Ne){case"bigint":case"string":case"number":Ce=!0;break;case"object":switch(w.$$typeof){case o:case c:Ce=!0;break;case C:return Ce=w._init,U(Ce(w._payload),I,te,ae,Se)}}if(Ce)return Se=Se(w),Ce=ae===""?"."+Le(w,0):ae,se(Se)?(te="",Ce!=null&&(te=Ce.replace(gt,"$&/")+"/"),U(Se,I,te,"",function(Sa){return Sa})):Se!=null&&(fe(Se)&&(Se=xe(Se,te+(Se.key==null||w&&w.key===Se.key?"":(""+Se.key).replace(gt,"$&/")+"/")+Ce)),I.push(Se)),1;Ce=0;var P=ae===""?".":ae+":";if(se(w))for(var re=0;re<w.length;re++)ae=w[re],Ne=P+Le(ae,re),Ce+=U(ae,I,te,Ne,Se);else if(re=B(w),typeof re=="function")for(w=re.call(w),re=0;!(ae=w.next()).done;)ae=ae.value,Ne=P+Le(ae,re++),Ce+=U(ae,I,te,Ne,Se);else if(Ne==="object"){if(typeof w.then=="function")return U(O(w),I,te,ae,Se);throw I=String(w),Error("Objects are not valid as a React child (found: "+(I==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":I)+"). If you meant to render a collection of children, use an array instead.")}return Ce}function $(w,I,te){if(w==null)return w;var ae=[],Se=0;return U(w,ae,"","",function(Ne){return I.call(te,Ne,Se++)}),ae}function be(w){if(w._status===-1){var I=w._result,te=I();te.then(function(ae){(w._status===0||w._status===-1)&&(w._status=1,w._result=ae,te.status===void 0&&(te.status="fulfilled",te.value=ae))},function(ae){(w._status===0||w._status===-1)&&(w._status=2,w._result=ae,te.status===void 0&&(te.status="rejected",te.reason=ae))}),w._status===-1&&(w._status=0,w._result=te)}if(w._status===1)return w._result.default;throw w._result}var he=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var I=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(I))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Rt(w){var I=X.T,te={};te.types=I!==null?I.types:null,X.T=te;try{var ae=w(),Se=X.S;Se!==null&&Se(te,ae),typeof ae=="object"&&ae!==null&&typeof ae.then=="function"&&ae.then(q,he)}catch(Ne){he(Ne)}finally{I!==null&&te.types!==null&&(I.types=te.types),X.T=I}}function wa(w){var I=X.T;if(I!==null){var te=I.types;te===null?I.types=[w]:te.indexOf(w)===-1&&te.push(w)}else Rt(wa.bind(null,w))}var vl={map:$,forEach:function(w,I,te){$(w,function(){I.apply(this,arguments)},te)},count:function(w){var I=0;return $(w,function(){I++}),I},toArray:function(w){return $(w,function(I){return I})||[]},only:function(w){if(!fe(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return oe.Activity=g,oe.Children=vl,oe.Component=Q,oe.Fragment=d,oe.Profiler=m,oe.PureComponent=Y,oe.StrictMode=u,oe.Suspense=N,oe.ViewTransition=T,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,oe.__COMPILER_RUNTIME={__proto__:null,c:function(w){return X.H.useMemoCache(w)}},oe.addTransitionType=wa,oe.cache=function(w){return function(){return w.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(w,I,te){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ae=H({},w.props),Se=w.key;if(I!=null)for(Ne in I.key!==void 0&&(Se=""+I.key),I)!F.call(I,Ne)||Ne==="key"||Ne==="__self"||Ne==="__source"||Ne==="ref"&&I.ref===void 0||(ae[Ne]=I[Ne]);var Ne=arguments.length-2;if(Ne===1)ae.children=te;else if(1<Ne){for(var Ce=Array(Ne),P=0;P<Ne;P++)Ce[P]=arguments[P+2];ae.children=Ce}return W(w.type,Se,ae)},oe.createContext=function(w){return w={$$typeof:y,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:h,_context:w},w},oe.createElement=function(w,I,te){var ae,Se={},Ne=null;if(I!=null)for(ae in I.key!==void 0&&(Ne=""+I.key),I)F.call(I,ae)&&ae!=="key"&&ae!=="__self"&&ae!=="__source"&&(Se[ae]=I[ae]);var Ce=arguments.length-2;if(Ce===1)Se.children=te;else if(1<Ce){for(var P=Array(Ce),re=0;re<Ce;re++)P[re]=arguments[re+2];Se.children=P}if(w&&w.defaultProps)for(ae in Ce=w.defaultProps,Ce)Se[ae]===void 0&&(Se[ae]=Ce[ae]);return W(w,Ne,Se)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(w){return{$$typeof:x,render:w}},oe.isValidElement=fe,oe.lazy=function(w){return{$$typeof:C,_payload:{_status:-1,_result:w},_init:be}},oe.memo=function(w,I){return{$$typeof:z,type:w,compare:I===void 0?null:I}},oe.startTransition=Rt,oe.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},oe.use=function(w){return X.H.use(w)},oe.useActionState=function(w,I,te){return X.H.useActionState(w,I,te)},oe.useCallback=function(w,I){return X.H.useCallback(w,I)},oe.useContext=function(w){return X.H.useContext(w)},oe.useDebugValue=function(){},oe.useDeferredValue=function(w,I){return X.H.useDeferredValue(w,I)},oe.useEffect=function(w,I){return X.H.useEffect(w,I)},oe.useEffectEvent=function(w){return X.H.useEffectEvent(w)},oe.useId=function(){return X.H.useId()},oe.useImperativeHandle=function(w,I,te){return X.H.useImperativeHandle(w,I,te)},oe.useInsertionEffect=function(w,I){return X.H.useInsertionEffect(w,I)},oe.useLayoutEffect=function(w,I){return X.H.useLayoutEffect(w,I)},oe.useMemo=function(w,I){return X.H.useMemo(w,I)},oe.useOptimistic=function(w,I){return X.H.useOptimistic(w,I)},oe.useReducer=function(w,I,te){return X.H.useReducer(w,I,te)},oe.useRef=function(w){return X.H.useRef(w)},oe.useState=function(w){return X.H.useState(w)},oe.useSyncExternalStore=function(w,I,te){return X.H.useSyncExternalStore(w,I,te)},oe.useTransition=function(){return X.H.useTransition()},oe.version="19.3.1",oe}var Ag;function Iu(){return Ag||(Ag=1,vu.exports=Ov()),vu.exports}var v=Iu(),xu={exports:{}},Ui={},bu={exports:{}},wu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zg;function Mv(){return zg||(zg=1,(function(o){function c(O,U){var $=O.length;O.push(U);e:for(;0<$;){var be=$-1>>>1,he=O[be];if(0<m(he,U))O[be]=U,O[$]=he,$=be;else break e}}function d(O){return O.length===0?null:O[0]}function u(O){if(O.length===0)return null;var U=O[0],$=O.pop();if($!==U){O[0]=$;e:for(var be=0,he=O.length,Rt=he>>>1;be<Rt;){var wa=2*(be+1)-1,vl=O[wa],w=wa+1,I=O[w];if(0>m(vl,$))w<he&&0>m(I,vl)?(O[be]=I,O[w]=$,be=w):(O[be]=vl,O[wa]=$,be=wa);else if(w<he&&0>m(I,$))O[be]=I,O[w]=$,be=w;else break e}}return U}function m(O,U){var $=O.sortIndex-U.sortIndex;return $!==0?$:O.id-U.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;o.unstable_now=function(){return h.now()}}else{var y=Date,x=y.now();o.unstable_now=function(){return y.now()-x}}var N=[],z=[],C=1,g=null,T=3,L=!1,B=!1,_=!1,H=!1,V=typeof setTimeout=="function"?setTimeout:null,Q=typeof clearTimeout=="function"?clearTimeout:null,G=typeof setImmediate<"u"?setImmediate:null;function Y(O){for(var U=d(z);U!==null;){if(U.callback===null)u(z);else if(U.startTime<=O)u(z),U.sortIndex=U.expirationTime,c(N,U);else break;U=d(z)}}function ne(O){if(_=!1,Y(O),!B)if(d(N)!==null)B=!0,se||(se=!0,fe());else{var U=d(z);U!==null&&Le(ne,U.startTime-O)}}var se=!1,q=-1,X=5,F=-1;function W(){return H?!0:!(o.unstable_now()-F<X)}function xe(){if(H=!1,se){var O=o.unstable_now();F=O;var U=!0;try{e:{B=!1,_&&(_=!1,Q(q),q=-1),L=!0;var $=T;try{t:{for(Y(O),g=d(N);g!==null&&!(g.expirationTime>O&&W());){var be=g.callback;if(typeof be=="function"){g.callback=null,T=g.priorityLevel;var he=be(g.expirationTime<=O);if(O=o.unstable_now(),typeof he=="function"){g.callback=he,Y(O),U=!0;break t}g===d(N)&&u(N),Y(O)}else u(N);g=d(N)}if(g!==null)U=!0;else{var Rt=d(z);Rt!==null&&Le(ne,Rt.startTime-O),U=!1}}break e}finally{g=null,T=$,L=!1}U=void 0}}finally{U?fe():se=!1}}}var fe;if(typeof G=="function")fe=function(){G(xe)};else if(typeof MessageChannel<"u"){var Be=new MessageChannel,gt=Be.port2;Be.port1.onmessage=xe,fe=function(){gt.postMessage(null)}}else fe=function(){V(xe,0)};function Le(O,U){q=V(function(){O(o.unstable_now())},U)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(O){O.callback=null},o.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<O?Math.floor(1e3/O):5},o.unstable_getCurrentPriorityLevel=function(){return T},o.unstable_next=function(O){switch(T){case 1:case 2:case 3:var U=3;break;default:U=T}var $=T;T=U;try{return O()}finally{T=$}},o.unstable_requestPaint=function(){H=!0},o.unstable_runWithPriority=function(O,U){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var $=T;T=O;try{return U()}finally{T=$}},o.unstable_scheduleCallback=function(O,U,$){var be=o.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?be+$:be):$=be,O){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=$+he,O={id:C++,callback:U,priorityLevel:O,startTime:$,expirationTime:he,sortIndex:-1},$>be?(O.sortIndex=$,c(z,O),d(N)===null&&O===d(z)&&(_?(Q(q),q=-1):_=!0,Le(ne,$-be))):(O.sortIndex=he,c(N,O),B||L||(B=!0,se||(se=!0,fe()))),O},o.unstable_shouldYield=W,o.unstable_wrapCallback=function(O){var U=T;return function(){var $=T;T=U;try{return O.apply(this,arguments)}finally{T=$}}}})(wu)),wu}var Dg;function kv(){return Dg||(Dg=1,bu.exports=Mv()),bu.exports}var Su={exports:{}},ot={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Og;function _v(){if(Og)return ot;Og=1;var o=Iu();function c(C){var g="https://react.dev/errors/"+C;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var T=2;T<arguments.length;T++)g+="&args[]="+encodeURIComponent(arguments[T])}return"Minified React error #"+C+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var u={d:{f:d,r:function(){throw Error(c(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},m=Symbol.for("react.portal"),h=Symbol.for("react.recoverable"),y=Symbol.for("react.optimistic_key");function x(C,g,T){var L=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:L==null?null:L===y?y:""+L,children:C,containerInfo:g,implementation:T}}var N=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(C,g){if(C==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,ot.browser=function(C){return{$$typeof:h,_reason:C}},ot.createPortal=function(C,g){var T=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(c(299));return x(C,g,null,T)},ot.flushSync=function(C){var g=N.T,T=u.p;try{if(N.T=null,u.p=2,C)return C()}finally{N.T=g,u.p=T,u.d.f()}},ot.preconnect=function(C,g){typeof C=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,u.d.C(C,g))},ot.prefetchDNS=function(C){typeof C=="string"&&u.d.D(C)},ot.preinit=function(C,g){if(typeof C=="string"&&g&&typeof g.as=="string"){var T=g.as,L=z(T,g.crossOrigin),B=typeof g.integrity=="string"?g.integrity:void 0,_=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;T==="style"?u.d.S(C,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:L,integrity:B,fetchPriority:_}):T==="script"&&u.d.X(C,{crossOrigin:L,integrity:B,fetchPriority:_,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},ot.preinitModule=function(C,g){if(typeof C=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var T=z(g.as,g.crossOrigin);u.d.M(C,{crossOrigin:T,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&u.d.M(C)},ot.preload=function(C,g){if(typeof C=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var T=g.as,L=z(T,g.crossOrigin);u.d.L(C,T,{crossOrigin:L,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},ot.preloadModule=function(C,g){if(typeof C=="string")if(g){var T=z(g.as,g.crossOrigin);u.d.m(C,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:T,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else u.d.m(C)},ot.requestFormReset=function(C){u.d.r(C)},ot.unstable_batchedUpdates=function(C,g){return C(g)},ot.useFormState=function(C,g,T){return N.H.useFormState(C,g,T)},ot.useFormStatus=function(){return N.H.useHostTransitionStatus()},ot.version="19.3.1",ot}var Mg;function Hv(){if(Mg)return Su.exports;Mg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),Su.exports=_v(),Su.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kg;function Bv(){if(kg)return Ui;kg=1;var o=kv(),c=Iu(),d=Hv();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function N(e){if(h(e)!==e)throw Error(u(188))}function z(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return N(n),e;if(i===l)return N(n),t;i=i.sibling}throw Error(u(188))}if(a.return!==l.return)a=n,l=i;else{for(var s=!1,f=n.child;f;){if(f===a){s=!0,a=n,l=i;break}if(f===l){s=!0,l=n,a=i;break}f=f.sibling}if(!s){for(f=i.child;f;){if(f===a){s=!0,a=i,l=n;break}if(f===l){s=!0,l=i,a=n;break}f=f.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==l)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function C(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=C(e),t!==null)return t;e=e.sibling}return null}function g(e,t,a,l,n,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,l,n,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&g(e.child,t,a,l,n,i))return!0;e=e.sibling}return!1}function T(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function L(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function B(e){var t=[null,null],a=T(e);return a===null||_(t,e,a.child,{foundSelf:!1}),t}function _(e,t,a,l){for(;a!==null;){if(a===t)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&_(e,t,a.child,l))return!0;a=a.sibling}return!1}function H(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var V=null,Q=null;function G(e,t,a){return e===a?!0:e===t?(V=e,!0):!1}function Y(e,t,a){return e===a?(Q=e,!1):e===t?(Q!==null&&(V=e),!0):!1}function ne(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function se(e,t,a){for(var l=0,n=e;n;n=a(n))l++;n=0;for(var i=t;i;i=a(i))n++;for(;0<l-n;)e=a(e),l--;for(;0<n-l;)t=a(t),n--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var q=Object.assign,X=Symbol.for("react.element"),F=Symbol.for("react.transitional.element"),W=Symbol.for("react.portal"),xe=Symbol.for("react.fragment"),fe=Symbol.for("react.strict_mode"),Be=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),Le=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),U=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),be=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),Rt=Symbol.for("react.activity"),wa=Symbol.for("react.legacy_hidden"),vl=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),I=Symbol.for("react.recoverable"),te=Symbol.iterator;function ae(e){return e===null||typeof e!="object"?null:(e=te&&e[te]||e["@@iterator"],typeof e=="function"?e:null)}var Se=Symbol.for("react.client.reference");function Ne(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case xe:return"Fragment";case Be:return"Profiler";case fe:return"StrictMode";case U:return"Suspense";case $:return"SuspenseList";case Rt:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case W:return"Portal";case Le:return e.displayName||"Context";case gt:return(e._context.displayName||"Context")+".Consumer";case O:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case be:return t=e.displayName||null,t!==null?t:Ne(e.type)||"Memo";case he:t=e._payload,e=e._init;try{return Ne(e(t))}catch{}}return null}var Ce=Array.isArray,P=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Sa={pending:!1,data:null,method:null,action:null},Ho=[],Kl=-1;function ra(e){return{current:e}}function et(e){0>Kl||(e.current=Ho[Kl],Ho[Kl]=null,Kl--)}function ke(e,t){Kl++,Ho[Kl]=e.current,e.current=t}var oa=ra(null),Yn=ra(null),Ua=ra(null),Qi=ra(null);function Xi(e,t){switch(ke(Ua,t),ke(Yn,e),ke(oa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?_m(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=_m(t),e=Hm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}et(oa),ke(oa,e)}function Ql(){et(oa),et(Yn),et(Ua)}function Bo(e){var t=e.memoizedState;t!==null&&(kn._currentValue=t.memoizedState,ke(Qi,e)),t=oa.current;var a=Hm(t,e.type);t!==a&&(ke(Yn,e),ke(oa,a))}function Fi(e){Yn.current===e&&(et(oa),et(Yn)),Qi.current===e&&(et(Qi),kn._currentValue=Sa)}var Lo,td;function qa(e){if(Lo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Lo=t&&t[1]||"",td=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lo+e+td}var Uo=!1;function qo(e,t){if(!e||Uo)return"";Uo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var k=function(){throw Error()};if(Object.defineProperty(k.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(k,[])}catch(K){var S=K}Reflect.construct(e,[],k)}else{try{k.call()}catch(K){S=K}k=!1;try{var A=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),k=!0,new e}finally{k&&(A!==void 0?Object.defineProperty(e.prototype,"props",A):delete e.prototype.props)}}}else{try{throw Error()}catch(K){S=K}(k=e())&&typeof k.catch=="function"&&k.catch(function(){})}}catch(K){if(K&&S&&typeof K.stack=="string")return[K.stack,S.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),s=i[0],f=i[1];if(s&&f){var p=s.split(`
`),j=f.split(`
`);for(n=l=0;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;for(;n<j.length&&!j[n].includes("DetermineComponentFrameRoot");)n++;if(l===p.length||n===j.length)for(l=p.length-1,n=j.length-1;1<=l&&0<=n&&p[l]!==j[n];)n--;for(;1<=l&&0<=n;l--,n--)if(p[l]!==j[n]){if(l!==1||n!==1)do if(l--,n--,0>n||p[l]!==j[n]){var D=`
`+p[l].replace(" at new "," at ");return e.displayName&&D.includes("<anonymous>")&&(D=D.replace("<anonymous>",e.displayName)),D}while(1<=l&&0<=n);break}}}finally{Uo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?qa(a):""}function kp(e,t){switch(e.tag){case 26:case 27:case 5:return qa(e.type);case 16:return qa("Lazy");case 13:return e.child!==t&&t!==null?qa("Suspense Fallback"):qa("Suspense");case 19:return qa("SuspenseList");case 0:case 15:return qo(e.type,!1);case 11:return qo(e.type.render,!1);case 1:return qo(e.type,!0);case 31:return qa("Activity");case 30:return qa("ViewTransition");default:return""}}function ad(e){try{var t="",a=null;do t+=kp(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Go=Object.prototype.hasOwnProperty,Io=o.unstable_scheduleCallback,Vo=o.unstable_cancelCallback,_p=o.unstable_shouldYield,Hp=o.unstable_requestPaint,jt=o.unstable_now,Bp=o.unstable_getCurrentPriorityLevel,ld=o.unstable_ImmediatePriority,nd=o.unstable_UserBlockingPriority,Zi=o.unstable_NormalPriority,Lp=o.unstable_LowPriority,id=o.unstable_IdlePriority,Up=o.log,qp=o.unstable_setDisableYieldValue,Kn=null,Ct=null;function Ga(e){if(typeof Up=="function"&&qp(e),Ct&&typeof Ct.setStrictMode=="function")try{Ct.setStrictMode(Kn,e)}catch{}}var Et=Math.clz32?Math.clz32:Vp,Gp=Math.log,Ip=Math.LN2;function Vp(e){return e>>>=0,e===0?32:31-(Gp(e)/Ip|0)|0}var $i=256,Ji=262144,Wi=4194304;function xl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pi(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~i,l!==0?n=xl(l):(s&=f,s!==0?n=xl(s):a||(a=f&~e,a!==0&&(n=xl(a))))):(f=l&~i,f!==0?n=xl(f):s!==0?n=xl(s):a||(a=l&~e,a!==0&&(n=xl(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Qn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rd(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-Et(a),n=1<<l;t|=e[l],a&=~n}return t}function Yp(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function od(){var e=Wi;return Wi<<=1,(Wi&62914560)===0&&(Wi=4194304),e}function Yo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Xn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Kp(e,t,a,l,n,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,p=e.expirationTimes,j=e.hiddenUpdates;for(a=s&~a;0<a;){var D=31-Et(a),k=1<<D;f[D]=0,p[D]=-1;var S=j[D];if(S!==null)for(j[D]=null,D=0;D<S.length;D++){var A=S[D];A!==null&&(A.lane&=-536870913)}a&=~k}l!==0&&sd(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function sd(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Et(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function cd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-Et(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function ud(e,t){var a=t&-t;return a=(a&42)!==0?1:Ko(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ko(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Qo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dd(){var e=re.p;return e!==0?e:(e=window.event,e===void 0?32:xg(e.type))}function fd(e,t){var a=re.p;try{return re.p=e,t()}finally{re.p=a}}var Na=Math.random().toString(36).slice(2),tt="__reactFiber$"+Na,pt="__reactProps$"+Na,Xl="__reactContainer$"+Na,hd="__reactEvents$"+Na,Qp="__reactListeners$"+Na,Xp="__reactHandles$"+Na,md="__reactResources$"+Na,Fn="__reactMarker$"+Na,er="__reactLoad$"+Na;function tr(e){delete e[tt],delete e[pt],delete e[Qp],delete e[Xp]}function bl(e){var t;if(t=e[tt])return t;for(var a=e.parentNode;a;){if(t=a[Xl]||a[tt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Pm(e);e!==null;){if(a=e[tt])return a;e=Pm(e)}return t}e=a,a=e.parentNode}return null}function Fl(e){if(e=e[tt]||e[Xl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Zn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Zl(e){var t=e[md];return t||(t=e[md]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function $e(e){e[Fn]=!0}function gd(e){e[er]=void 0}var pd=new Set,yd={};function wl(e,t){$l(e,t),$l(e+"Capture",t)}function $l(e,t){for(yd[e]=t,e=0;e<t.length;e++)pd.add(t[e])}var Fp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vd={},xd={};function Zp(e){return Go.call(xd,e)?!0:Go.call(vd,e)?!1:Fp.test(e)?xd[e]=!0:(vd[e]=!0,!1)}var Re=!1;function bd(){var e=Re;return Re=!1,e}function ar(e,t,a){if(Zp(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function lr(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ra(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,l)}}function Tt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function wd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function $p(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xo(e){if(!e._valueTracker){var t=wd(e)?"checked":"value";e._valueTracker=$p(e,t,""+e[t])}}function Sd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=wd(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}var Jp=/[\n"\\]/g;function Lt(e){return e.replace(Jp,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Fo(e,t,a,l,n,i,s,f){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Tt(t)):e.value!==""+Tt(t)&&(e.value=""+Tt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Zo(e,Tt(e.value)):Zo(e,Tt(t)):a!=null?Zo(e,Tt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Tt(f):e.removeAttribute("name")}function Nd(e,t,a,l,n,i,s,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Xo(e);return}a=a!=null?""+Tt(a):"",t=t!=null?""+Tt(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Xo(e)}function Zo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Jl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+Tt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Rd(e,t,a){if(t!=null&&(t=""+Tt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Tt(a):""}function jd(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(u(92));if(Ce(l)){if(1<l.length)throw Error(u(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=Tt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),Xo(e)}function Wl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Wp=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cd(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Wp.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Ed(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Re=!0);for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&(Cd(e,n,l),Re=!0)}else for(var i in t)t.hasOwnProperty(i)&&Cd(e,i,t[i])}function $o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),e0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nr(e){return e0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function sa(){}var Jo=null;function Wo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Pl=null,en=null;function Td(e){var t=Fl(e);if(t&&(e=t.stateNode)){var a=e[pt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Fo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Lt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[pt]||null;if(!n)throw Error(u(90));Fo(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&Sd(l)}break e;case"textarea":Rd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Jl(e,!!a.multiple,t,!1)}}}var Po=!1;function Ad(e,t,a){if(Po)return e(t,a);Po=!0;try{var l=e(t);return l}finally{if(Po=!1,(Pl!==null||en!==null)&&(no(),Pl&&(t=Pl,e=en,en=Pl=null,Td(t),e)))for(t=0;t<e.length;t++)Td(e[t])}}function $n(e,t){var a=e.stateNode;if(a===null)return null;var l=a[pt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),es=!1;if(ja)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){es=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{es=!1}var Ia=null,ts=null,ir=null;function zd(){if(ir)return ir;var e,t=ts,a=t.length,l,n="value"in Ia?Ia.value:Ia.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(l=1;l<=s&&t[a-l]===n[i-l];l++);return ir=n.slice(e,1<l?1-l:void 0)}function rr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function or(){return!0}function Dd(){return!1}function ut(e){function t(a,l,n,i,s){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?or:Dd,this.isPropagationStopped=Dd,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=or)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=or)},persist:function(){},isPersistent:or}),t}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sr=ut(Va),Wn=q({},Va,{view:0,detail:0}),t0=ut(Wn),as,ls,Pn,cr=q({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:is,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pn&&(Pn&&e.type==="mousemove"?(as=e.screenX-Pn.screenX,ls=e.screenY-Pn.screenY):ls=as=0,Pn=e),as)},movementY:function(e){return"movementY"in e?e.movementY:ls}}),Od=ut(cr),a0=q({},cr,{dataTransfer:0}),l0=ut(a0),n0=q({},Wn,{relatedTarget:0}),ns=ut(n0),i0=q({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),r0=ut(i0),o0=q({},Va,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),s0=ut(o0),c0=q({},Va,{data:0}),Md=ut(c0),u0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},d0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},f0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function h0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=f0[e])?!!t[e]:!1}function is(){return h0}var m0=q({},Wn,{key:function(e){if(e.key){var t=u0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=rr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?d0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:is,charCode:function(e){return e.type==="keypress"?rr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?rr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),g0=ut(m0),p0=q({},cr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kd=ut(p0),y0=q({},Va,{submitter:0}),v0=ut(y0),x0=q({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:is}),b0=ut(x0),w0=q({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),S0=ut(w0),N0=q({},cr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),R0=ut(N0),j0=q({},Va,{newState:0,oldState:0,source:0}),C0=ut(j0),E0=[9,13,27,32],rs=ja&&"CompositionEvent"in window,ei=null;ja&&"documentMode"in document&&(ei=document.documentMode);var T0=ja&&"TextEvent"in window&&!ei,_d=ja&&(!rs||ei&&8<ei&&11>=ei),Hd=" ",Bd=!1;function Ld(e,t){switch(e){case"keyup":return E0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ud(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var tn=!1;function A0(e,t){switch(e){case"compositionend":return Ud(t);case"keypress":return t.which!==32?null:(Bd=!0,Hd);case"textInput":return e=t.data,e===Hd&&Bd?null:e;default:return null}}function z0(e,t){if(tn)return e==="compositionend"||!rs&&Ld(e,t)?(e=zd(),ir=ts=Ia=null,tn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _d&&t.locale!=="ko"?null:t.data;default:return null}}var D0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!D0[e.type]:t==="textarea"}function Gd(e,t,a,l){Pl?en?en.push(l):en=[l]:Pl=l,t=uo(t,"onChange"),0<t.length&&(a=new sr("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var ti=null,ai=null;function O0(e){Am(e,0)}function ur(e){var t=Zn(e);if(Sd(t))return e}function Id(e,t){if(e==="change")return t}var Vd=!1;if(ja){var os;if(ja){var ss="oninput"in document;if(!ss){var Yd=document.createElement("div");Yd.setAttribute("oninput","return;"),ss=typeof Yd.oninput=="function"}os=ss}else os=!1;Vd=os&&(!document.documentMode||9<document.documentMode)}function Kd(){ti&&(ti.detachEvent("onpropertychange",Qd),ai=ti=null)}function Qd(e){if(e.propertyName==="value"&&ur(ai)){var t=[];Gd(t,ai,e,Wo(e)),Ad(O0,t)}}function M0(e,t,a){e==="focusin"?(Kd(),ti=t,ai=a,ti.attachEvent("onpropertychange",Qd)):e==="focusout"&&Kd()}function k0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ur(ai)}function _0(e,t){if(e==="click")return ur(t)}function H0(e,t){if(e==="input"||e==="change")return ur(t)}function B0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var At=typeof Object.is=="function"?Object.is:B0;function li(e,t){if(At(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Go.call(t,n)||!At(e[n],t[n]))return!1}return!0}function cs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fd(e,t){var a=Xd(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Xd(a)}}function Zd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Zd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $d(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=cs(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=cs(e.document)}return t}function us(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var L0=ja&&"documentMode"in document&&11>=document.documentMode,an=null,ds=null,ni=null,fs=!1;function Jd(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fs||an==null||an!==cs(l)||(l=an,"selectionStart"in l&&us(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ni&&li(ni,l)||(ni=l,l=uo(ds,"onSelect"),0<l.length&&(t=new sr("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=an)))}function Sl(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var ln={animationend:Sl("Animation","AnimationEnd"),animationiteration:Sl("Animation","AnimationIteration"),animationstart:Sl("Animation","AnimationStart"),transitionrun:Sl("Transition","TransitionRun"),transitionstart:Sl("Transition","TransitionStart"),transitioncancel:Sl("Transition","TransitionCancel"),transitionend:Sl("Transition","TransitionEnd")},hs={},Wd={};ja&&(Wd=document.createElement("div").style,"AnimationEvent"in window||(delete ln.animationend.animation,delete ln.animationiteration.animation,delete ln.animationstart.animation),"TransitionEvent"in window||delete ln.transitionend.transition);function Nl(e){if(hs[e])return hs[e];if(!ln[e])return e;var t=ln[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Wd)return hs[e]=t[a];return e}var Pd=Nl("animationend"),ef=Nl("animationiteration"),tf=Nl("animationstart"),U0=Nl("transitionrun"),q0=Nl("transitionstart"),G0=Nl("transitioncancel"),af=Nl("transitionend"),lf=new Map,ms="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ms.push("scrollEnd");function Ft(e,t){lf.set(e,t),wl(t,[e])}var I0=0;function Ca(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Wt.identifierPrefix;var a=I0++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function nf(e){if(e==null||typeof e=="string")return e;var t=null,a=Rn;if(a!==null)for(var l=0;l<a.length;l++){var n=e[a[l]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function Ea(e,t){return e=nf(e),t=nf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var dr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ut=[],nn=0,gs=0;function fr(){for(var e=nn,t=gs=nn=0;t<e;){var a=Ut[t];Ut[t++]=null;var l=Ut[t];Ut[t++]=null;var n=Ut[t];Ut[t++]=null;var i=Ut[t];if(Ut[t++]=null,l!==null&&n!==null){var s=l.pending;s===null?n.next=n:(n.next=s.next,s.next=n),l.pending=n}i!==0&&rf(a,n,i)}}function hr(e,t,a,l){Ut[nn++]=e,Ut[nn++]=t,Ut[nn++]=a,Ut[nn++]=l,gs|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ps(e,t,a,l){return hr(e,t,a,l),mr(e)}function Rl(e,t){return hr(e,null,null,t),mr(e)}function rf(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-Et(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function mr(e){if(50<Ci)throw Ci=0,lo=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rn={};function V0(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,t,a,l){return new V0(e,t,a,l)}function ys(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ta(e,t){var a=e.alternate;return a===null?(a=yt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function of(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function gr(e,t,a,l,n,i){var s=0;if(l=e,typeof l=="function")ys(l)&&(s=1);else if(typeof l=="string")s=yv(e,a,oa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Rt:return e=yt(31,a,t,n),e.elementType=Rt,e.lanes=i,e;case xe:return jl(a.children,n,i,t);case fe:s=8,n|=24;break;case Be:return e=yt(12,a,t,n|2),e.elementType=Be,e.lanes=i,e;case U:return e=yt(13,a,t,n),e.elementType=U,e.lanes=i,e;case $:return e=yt(19,a,t,n),e.elementType=$,e.lanes=i,e;case wa:case w:return e=n|32,e=yt(30,a,t,e),e.elementType=w,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Le:s=10;break e;case gt:s=9;break e;case O:s=11;break e;case be:s=14;break e;case he:s=16,l=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),l=null}return t=yt(s,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function jl(e,t,a,l){return e=yt(7,e,l,t),e.lanes=a,e}function vs(e,t,a){return e=yt(6,e,null,t),e.lanes=a,e}function sf(e){var t=yt(18,null,null,0);return t.stateNode=e,t}function xs(e,t,a){return t=yt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var cf=new WeakMap;function qt(e,t){if(typeof e=="object"&&e!==null){var a=cf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:ad(t)},cf.set(e,t),t)}return{value:e,source:t,stack:ad(t)}}var on=[],sn=0,pr=null,ii=0,Gt=[],It=0,Ya=null,ca=1,ua="";function Aa(e,t){on[sn++]=ii,on[sn++]=pr,pr=e,ii=t}function uf(e,t,a){Gt[It++]=ca,Gt[It++]=ua,Gt[It++]=Ya,Ya=e;var l=ca;e=ua;var n=32-Et(l)-1;l&=~(1<<n),a+=1;var i=32-Et(t)+n;if(30<i){var s=n-n%5;i=(l&(1<<s)-1).toString(32),l>>=s,n-=s,ca=1<<32-Et(t)+n|a<<n|l,ua=i+e}else ca=1<<i|a<<n|l,ua=e}function yr(e){e.return!==null&&(Aa(e,1),uf(e,1,0))}function bs(e){for(;e===pr;)pr=on[--sn],on[sn]=null,ii=on[--sn],on[sn]=null;for(;e===Ya;)Ya=Gt[--It],Gt[It]=null,ua=Gt[--It],Gt[It]=null,ca=Gt[--It],Gt[It]=null}function df(e,t){Gt[It++]=ca,Gt[It++]=ua,Gt[It++]=Ya,ca=t.id,ua=t.overflow,Ya=e}var Je=null,_e=null,de=!1,Ka=null,Vt=!1,ws=Error(u(519));function Qa(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ri(qt(t,e)),ws}function ff(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[tt]=e,t[pt]=l,a){case"dialog":ge("cancel",t),ge("close",t);break;case"iframe":case"object":case"embed":ge("load",t);break;case"video":case"audio":for(a=0;a<Ti.length;a++)ge(Ti[a],t);break;case"source":ge("error",t);break;case"img":case"image":case"link":ge("error",t),ge("load",t);break;case"details":ge("toggle",t);break;case"input":ge("invalid",t),Nd(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ge("invalid",t);break;case"textarea":ge("invalid",t),jd(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||Mm(t.textContent,a)?(l.popover!=null&&(ge("beforetoggle",t),ge("toggle",t)),l.onScroll!=null&&ge("scroll",t),l.onScrollEnd!=null&&ge("scrollend",t),l.onClick!=null&&(t.onclick=sa),t=!0):t=!1,t||Qa(e,!0)}function vr(e){for(Je=e.return;Je;)switch(Je.tag){case 5:case 31:case 13:Vt=!1;return;case 27:case 3:Vt=!0;return;default:Je=Je.return}}function cn(e){if(e!==Je)return!1;if(!de)return vr(e),de=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Jc(e.type,e.memoizedProps)),a=!a),a&&_e&&Qa(e),vr(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));_e=Wm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));_e=Wm(e)}else t===27?(t=_e,sl(e.type)?(e=ru,ru=null,_e=e):_e=t):_e=Je?Kt(e.stateNode.nextSibling):null;return!0}function Cl(){_e=Je=null,de=!1}function Ss(){var e=Ka;return e!==null&&(bt===null?bt=e:bt.push.apply(bt,e),Ka=null),e}function ri(e){Ka===null?Ka=[e]:Ka.push(e)}var Ns=ra(null),El=null,za=null;function Xa(e,t,a){ke(Ns,t._currentValue),t._currentValue=a}function Da(e){e._currentValue=Ns.current,et(Ns)}function xr(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function Rs(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var s=n.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=n;for(var p=0;p<t.length;p++)if(f.context===t[p]){i.lanes|=a,f=i.alternate,f!==null&&(f.lanes|=a),xr(i.return,a,e),l||(s=null);break e}i=f.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(u(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),xr(s,a,e),s=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,s=n.alternate,s!==null&&(s.lanes|=a),xr(n.return,a,e),s=n.child,s=s!==null?s.sibling:null):s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function Tl(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var f=n.type;At(n.pendingProps.value,s.value)||(e!==null?e.push(f):e=[f])}}else if(n===Qi.current){if(s=n.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(kn):e=[kn])}n=n.return}return e!==null&&Rs(t,e,a,l),t.flags|=262144,e!==null}function br(e){for(e=e.firstContext;e!==null;){if(!At(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Al(e){El=e,za=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function at(e){return hf(El,e)}function wr(e,t){return El===null&&Al(e),hf(e,t)}function hf(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},za===null){if(e===null)throw Error(u(308));za=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else za=za.next=t;return a}var Y0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},K0=o.unstable_scheduleCallback,Q0=o.unstable_NormalPriority,Ke={$$typeof:Le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function js(){return{controller:new Y0,data:new Map,refCount:0}}function oi(e){e.refCount--,e.refCount===0&&K0(Q0,function(){e.controller.abort()})}function mf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];a.indexOf(l)===-1&&a.push(l)}}}var si=null;function X0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ci=null,Cs=0,zl=0,un=null;function F0(e,t){if(ci===null){var a=ci=[];Cs=0,zl=Ic(),un={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Cs++,t.then(gf,gf),t}function gf(){if(--Cs===0&&(si=null,ci!==null)){un!==null&&(un.status="fulfilled");var e=ci;ci=null,zl=0,un=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Z0(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var pf=P.S;P.S=function(e,t){if(sm=jt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&F0(e,t),si!==null)for(var a=Tn;a!==null;)mf(a,si),a=a.next;if(a=e.types,a!==null){for(var l=Tn;l!==null;)mf(l,a),l=l.next;if(zl!==0){l=si,l===null&&(l=si=[]);for(var n=0;n<a.length;n++){var i=a[n];l.indexOf(i)===-1&&l.push(i)}}}pf!==null&&pf(e,t)};var Dl=ra(null);function Es(){var e=Dl.current;return e!==null?e:Me.pooledCache}function Sr(e,t){t===null?ke(Dl,Dl.current):ke(Dl,t.pool)}function yf(){var e=Es();return e===null?null:{parent:Ke._currentValue,pool:e}}var dn=Error(u(460)),Ts=Error(u(474)),Nr=Error(u(542)),Rr={then:function(){}};function vf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function xf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(sa,sa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wf(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(sa,sa);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wf(e),e}throw Ml=t,dn}}function Ol(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ml=a,dn):a}}var Ml=null;function bf(){if(Ml===null)throw Error(u(459));var e=Ml;return Ml=null,e}function wf(e){if(e===dn||e===Nr)throw Error(u(483))}var fn=null,ui=0;function jr(e){var t=ui;return ui+=1,fn===null&&(fn=[]),xf(fn,e,t)}function Fa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Cr(e,t){throw t.$$typeof===X?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Sf(e){function t(R,b){if(e){var E=R.deletions;E===null?(R.deletions=[b],R.flags|=16):E.push(b)}}function a(R,b){if(!e)return null;for(;b!==null;)t(R,b),b=b.sibling;return null}function l(R){for(var b=new Map;R!==null;)R.key===null?b.set(R.index,R):b.set(R.key,R),R=R.sibling;return b}function n(R,b){return R=Ta(R,b),R.index=0,R.sibling=null,R}function i(R,b,E){return R.index=E,e?(E=R.alternate,E!==null?(E=E.index,E<b?(R.flags|=2,b):E):(R.flags|=134217730,b)):(R.flags|=1048576,b)}function s(R){return e&&R.alternate===null&&(R.flags|=134217730),R}function f(R,b,E,M){return b===null||b.tag!==6?(b=vs(E,R.mode,M),b.return=R,b):(b=n(b,E),b.return=R,b)}function p(R,b,E,M){var Z=E.type;return Z===xe?(R=D(R,b,E.props.children,M,E.key),Fa(R,E),R):b!==null&&(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===he&&Ol(Z)===b.type)?(b=n(b,E.props),Fa(b,E),b.return=R,b):(b=gr(E.type,E.key,E.props,null,R.mode,M),Fa(b,E),b.return=R,b)}function j(R,b,E,M){return b===null||b.tag!==4||b.stateNode.containerInfo!==E.containerInfo||b.stateNode.implementation!==E.implementation?(b=xs(E,R.mode,M),b.return=R,b):(b=n(b,E.children||[]),b.return=R,b)}function D(R,b,E,M,Z){return b===null||b.tag!==7?(b=jl(E,R.mode,M,Z),b.return=R,b):(b=n(b,E),b.return=R,b)}function k(R,b,E){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=vs(""+b,R.mode,E),b.return=R,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case F:return E=gr(b.type,b.key,b.props,null,R.mode,E),Fa(E,b),E.return=R,E;case W:return b=xs(b,R.mode,E),b.return=R,b;case he:return b=Ol(b),k(R,b,E)}if(Ce(b)||ae(b))return b=jl(b,R.mode,E,null),b.return=R,b;if(typeof b.then=="function")return k(R,jr(b),E);if(b.$$typeof===Le)return k(R,wr(R,b),E);Cr(R,b)}return null}function S(R,b,E,M){var Z=b!==null?b.key:null;if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return Z!==null?null:f(R,b,""+E,M);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case F:return E.key===Z?p(R,b,E,M):null;case W:return E.key===Z?j(R,b,E,M):null;case he:return E=Ol(E),S(R,b,E,M)}if(Ce(E)||ae(E))return Z!==null?null:D(R,b,E,M,null);if(typeof E.then=="function")return S(R,b,jr(E),M);if(E.$$typeof===Le)return S(R,b,wr(R,E),M);Cr(R,E)}return null}function A(R,b,E,M,Z){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return R=R.get(E)||null,f(b,R,""+M,Z);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case F:return R=R.get(M.key===null?E:M.key)||null,p(b,R,M,Z);case W:return R=R.get(M.key===null?E:M.key)||null,j(b,R,M,Z);case he:return M=Ol(M),A(R,b,E,M,Z)}if(Ce(M)||ae(M))return R=R.get(E)||null,D(b,R,M,Z,null);if(typeof M.then=="function")return A(R,b,E,jr(M),Z);if(M.$$typeof===Le)return A(R,b,E,wr(b,M),Z);Cr(b,M)}return null}function K(R,b,E,M){for(var Z=null,ye=null,ee=b,ie=b=0,Fe=null;ee!==null&&ie<E.length;ie++){ee.index>ie?(Fe=ee,ee=null):Fe=ee.sibling;var we=S(R,ee,E[ie],M);if(we===null){ee===null&&(ee=Fe);break}e&&ee&&we.alternate===null&&t(R,ee),b=i(we,b,ie),ye===null?Z=we:ye.sibling=we,ye=we,ee=Fe}if(ie===E.length)return a(R,ee),de&&Aa(R,ie),Z;if(ee===null){for(;ie<E.length;ie++)ee=k(R,E[ie],M),ee!==null&&(b=i(ee,b,ie),ye===null?Z=ee:ye.sibling=ee,ye=ee);return de&&Aa(R,ie),Z}for(ee=l(ee);ie<E.length;ie++)Fe=A(ee,R,ie,E[ie],M),Fe!==null&&(e&&(we=Fe.alternate,we!==null&&ee.delete(we.key===null?ie:we.key)),b=i(Fe,b,ie),ye===null?Z=Fe:ye.sibling=Fe,ye=Fe);return e&&ee.forEach(function(hl){return t(R,hl)}),de&&Aa(R,ie),Z}function J(R,b,E,M){if(E==null)throw Error(u(151));for(var Z=null,ye=null,ee=b,ie=b=0,Fe=null,we=E.next();ee!==null&&!we.done;ie++,we=E.next()){ee.index>ie?(Fe=ee,ee=null):Fe=ee.sibling;var hl=S(R,ee,we.value,M);if(hl===null){ee===null&&(ee=Fe);break}e&&ee&&hl.alternate===null&&t(R,ee),b=i(hl,b,ie),ye===null?Z=hl:ye.sibling=hl,ye=hl,ee=Fe}if(we.done)return a(R,ee),de&&Aa(R,ie),Z;if(ee===null){for(;!we.done;ie++,we=E.next())we=k(R,we.value,M),we!==null&&(b=i(we,b,ie),ye===null?Z=we:ye.sibling=we,ye=we);return de&&Aa(R,ie),Z}for(ee=l(ee);!we.done;ie++,we=E.next())we=A(ee,R,ie,we.value,M),we!==null&&(e&&(Fe=we.alternate,Fe!==null&&ee.delete(Fe.key===null?ie:Fe.key)),b=i(we,b,ie),ye===null?Z=we:ye.sibling=we,ye=we);return e&&ee.forEach(function(Av){return t(R,Av)}),de&&Aa(R,ie),Z}function ue(R,b,E,M){if(typeof E=="object"&&E!==null&&E.type===xe&&E.key===null&&E.props.ref===void 0&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case F:e:{for(var Z=E.key;b!==null;){if(b.key===Z){if(Z=E.type,Z===xe){if(b.tag===7){a(R,b.sibling),M=n(b,E.props.children),Fa(M,E),M.return=R,R=M;break e}}else if(b.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===he&&Ol(Z)===b.type){a(R,b.sibling),M=n(b,E.props),Fa(M,E),M.return=R,R=M;break e}a(R,b);break}else t(R,b);b=b.sibling}E.type===xe?(M=jl(E.props.children,R.mode,M,E.key),Fa(M,E),M.return=R,R=M):(M=gr(E.type,E.key,E.props,null,R.mode,M),Fa(M,E),M.return=R,R=M)}return s(R);case W:e:{for(Z=E.key;b!==null;){if(b.key===Z)if(b.tag===4&&b.stateNode.containerInfo===E.containerInfo&&b.stateNode.implementation===E.implementation){a(R,b.sibling),M=n(b,E.children||[]),M.return=R,R=M;break e}else{a(R,b);break}else t(R,b);b=b.sibling}M=xs(E,R.mode,M),M.return=R,R=M}return s(R);case he:return E=Ol(E),ue(R,b,E,M)}if(Ce(E))return K(R,b,E,M);if(ae(E)){if(Z=ae(E),typeof Z!="function")throw Error(u(150));return E=Z.call(E),J(R,b,E,M)}if(typeof E.then=="function")return ue(R,b,jr(E),M);if(E.$$typeof===Le)return ue(R,b,wr(R,E),M);Cr(R,E)}return typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint"?(E=""+E,b!==null&&b.tag===6?(a(R,b.sibling),M=n(b,E),M.return=R,R=M):(a(R,b),M=vs(E,R.mode,M),M.return=R,R=M),s(R)):a(R,b)}return function(R,b,E,M){try{ui=0;var Z=ue(R,b,E,M);return fn=null,Z}catch(ee){if(ee===dn||ee===Nr)throw ee;var ye=yt(29,ee,null,R.mode);return ye.lanes=M,ye.return=R,ye}finally{}}}var kl=Sf(!0),Nf=Sf(!1),Za=!1;function As(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $a(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ee&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=mr(e),rf(e,null,a),t}return hr(e,l,t,a),mr(e)}function di(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,cd(e,a)}}function Ds(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Os=!1;function fi(){if(Os){var e=un;if(e!==null)throw e}}function hi(e,t,a,l){Os=!1;var n=e.updateQueue;Za=!1;var i=n.firstBaseUpdate,s=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var p=f,j=p.next;p.next=null,s===null?i=j:s.next=j,s=p;var D=e.alternate;D!==null&&(D=D.updateQueue,f=D.lastBaseUpdate,f!==s&&(f===null?D.firstBaseUpdate=j:f.next=j,D.lastBaseUpdate=p))}if(i!==null){var k=n.baseState;s=0,D=j=p=null,f=i;do{var S=f.lane&-536870913,A=S!==f.lane;if(A?(pe&S)===S:(l&S)===S){S!==0&&S===zl&&(Os=!0),D!==null&&(D=D.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var K=e,J=f;S=t;var ue=a;switch(J.tag){case 1:if(K=J.payload,typeof K=="function"){k=K.call(ue,k,S);break e}k=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=J.payload,S=typeof K=="function"?K.call(ue,k,S):K,S==null)break e;k=q({},k,S);break e;case 2:Za=!0}}S=f.callback,S!==null&&(e.flags|=64,A&&(e.flags|=8192),A=n.callbacks,A===null?n.callbacks=[S]:A.push(S))}else A={lane:S,tag:f.tag,payload:f.payload,callback:f.callback,next:null},D===null?(j=D=A,p=k):D=D.next=A,s|=S;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;A=f,f=A.next,A.next=null,n.lastBaseUpdate=A,n.shared.pending=null}}while(!0);D===null&&(p=k),n.baseState=p,n.firstBaseUpdate=j,n.lastBaseUpdate=D,i===null&&(n.shared.lanes=0),nl|=s,e.lanes=s,e.memoizedState=k}}function Rf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function jf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Rf(a[e],t)}var Wa=ra(null),Er=ra(0);function Cf(e,t){e=Ha,ke(Er,e),ke(Wa,t),Ha=e|t.baseLanes}function Ms(){ke(Er,Ha),ke(Wa,Wa.current)}function ks(){Ha=Er.current,et(Wa),et(Er)}var lt=ra(null),ct=null;function Pa(e){var t=e.alternate;ke(nt,nt.current&1),ke(lt,e),ct===null&&(t===null||Wa.current!==null||t.memoizedState!==null)&&(ct=e)}function _s(e){ke(nt,nt.current),ke(lt,e),ct===null&&(ct=e)}function Ef(e){e.tag===22?(ke(nt,nt.current),ke(lt,e),ct===null&&(ct=e)):el()}function el(){ke(nt,nt.current),ke(lt,lt.current)}function zt(e){et(lt),ct===e&&(ct=null),et(nt)}var nt=ra(0);function mi(e,t){ke(lt,lt.current),ke(nt,t)}function Hs(e){et(nt),et(lt),ct===e&&(ct=null)}function Tr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nu(a)||iu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Oa=0,ce=null,Oe=null,Qe=null,Ar=!1,hn=!1,_l=!1,zr=0,gi=0,mn=null,$0=0;function Ie(){throw Error(u(321))}function Bs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!At(e[a],t[a]))return!1;return!0}function Ls(e,t,a,l,n,i){return Oa=i,ce=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?uh:dh,_l=!1,i=a(l,n),_l=!1,hn&&(i=Af(t,a,l,n)),Tf(e),i}function Tf(e){P.H=Br;var t=Oe!==null&&Oe.next!==null;if(Oa=0,Qe=Oe=ce=null,Ar=!1,gi=0,mn=null,t)throw Error(u(300));e===null||Xe||(e=e.dependencies,e!==null&&br(e)&&(Xe=!0))}function Af(e,t,a,l){ce=e;var n=0;do{if(hn&&(mn=null),gi=0,hn=!1,25<=n)throw Error(u(301));if(n+=1,Qe=Oe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}P.H=ny,i=t(a,l)}while(hn);return i}function J0(){var e=P.H,t=e.useState()[0];return t=typeof t.then=="function"?pi(t):t,e=e.useState()[0],(Oe!==null?Oe.memoizedState:null)!==e&&(ce.flags|=1024),t}function Us(){var e=zr!==0;return zr=0,e}function qs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Gs(e){if(Ar){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ar=!1}Oa=0,Qe=Oe=ce=null,hn=!1,gi=zr=0,mn=null}function dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?ce.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ye(){if(Oe===null){var e=ce.alternate;e=e!==null?e.memoizedState:null}else e=Oe.next;var t=Qe===null?ce.memoizedState:Qe.next;if(t!==null)Qe=t,Oe=e;else{if(e===null)throw ce.alternate===null?Error(u(467)):Error(u(310));Oe=e,e={memoizedState:Oe.memoizedState,baseState:Oe.baseState,baseQueue:Oe.baseQueue,queue:Oe.queue,next:null},Qe===null?ce.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function Dr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pi(e){var t=gi;return gi+=1,mn===null&&(mn=[]),e=xf(mn,e,t),t=ce,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?uh:dh),e}function Or(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return pi(e);if(e.$$typeof===I)return;if(e.$$typeof===Le)return at(e)}throw Error(u(438,String(e)))}function Is(e){var t=null,a=ce.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ce.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Dr(),ce.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=vl;return t.index++,a}function Ma(e,t){return typeof t=="function"?t(e):t}function Mr(e){var t=Ye();return Vs(t,Oe,e)}function Vs(e,t,a){var l=e.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var s=n.next;n.next=i.next,i.next=s}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var f=s=null,p=null,j=t,D=!1;do{var k=j.lane&-536870913;if(k!==j.lane?(pe&k)===k:(Oa&k)===k){var S=j.revertLane;if(S===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),k===zl&&(D=!0);else if((Oa&S)===S){j=j.next,S===zl&&(D=!0);continue}else k={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},p===null?(f=p=k,s=i):p=p.next=k,ce.lanes|=S,nl|=S;k=j.action,_l&&a(i,k),i=j.hasEagerState?j.eagerState:a(i,k)}else S={lane:k,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},p===null?(f=p=S,s=i):p=p.next=S,ce.lanes|=k,nl|=k;j=j.next}while(j!==null&&j!==t);if(p===null?s=i:p.next=f,!At(i,e.memoizedState)&&(Xe=!0,D&&(a=un,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=p,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Ys(e){var t=Ye(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do i=e(i,s.action),s=s.next;while(s!==n);At(i,t.memoizedState)||(Xe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function zf(e,t,a){var l=ce,n=Ye(),i=de;if(i){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!At((Oe||n).memoizedState,a);if(s&&(n.memoizedState=a,Xe=!0),n=n.queue,Xs(Mf.bind(null,l,n,e),[e]),e=n.getSnapshot!==t||s||Qe!==null&&(Qe.memoizedState.tag&1)!==0,gn(e?9:8,{destroy:void 0},Of.bind(null,l,n,a,t),null),e){if(l.flags|=2048,Me===null)throw Error(u(349));i||(Oa&127)!==0||Df(l,t,a)}return a}function Df(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ce.updateQueue,t===null?(t=Dr(),ce.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Of(e,t,a,l){t.value=a,t.getSnapshot=l,kf(t)&&_f(e)}function Mf(e,t,a){return a(function(){kf(t)&&_f(e)})}function kf(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!At(e,a)}catch{return!0}}function _f(e){var t=Rl(e,2);t!==null&&wt(t,e,2)}function Ks(e){var t=dt();if(typeof e=="function"){var a=e;if(e=a(),_l){Ga(!0);try{a()}finally{Ga(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:e},t}function Hf(e,t,a,l){return e.baseState=a,Vs(e,Oe,typeof l=="function"?l:Ma)}function W0(e,t,a,l,n){if(Hr(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};P.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,Bf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Bf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=P.T,s={};s.types=i!==null?i.types:null,P.T=s;try{var f=a(n,l),p=P.S;p!==null&&p(s,f),Lf(e,t,f)}catch(j){Qs(e,t,j)}finally{i!==null&&s.types!==null&&(i.types=s.types),P.T=i}}else try{i=a(n,l),Lf(e,t,i)}catch(j){Qs(e,t,j)}}function Lf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Uf(e,t,l)},function(l){return Qs(e,t,l)}):Uf(e,t,a)}function Uf(e,t,a){t.status="fulfilled",t.value=a,qf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Bf(e,a)))}function Qs(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,qf(t),t=t.next;while(t!==l)}e.action=null}function qf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Gf(e,t){return t}function If(e,t){if(de){var a=Me.formState;if(a!==null){e:{var l=ce;if(de){if(_e){t:{for(var n=_e,i=Vt;n.nodeType!==8;){if(!i){n=null;break t}if(n=Kt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){_e=Kt(n.nextSibling),l=n.data==="F!";break e}}Qa(l)}l=!1}l&&(t=a[0])}}return a=dt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gf,lastRenderedState:t},a.queue=l,a=oh.bind(null,ce,l),l.dispatch=a,l=Ks(!1),i=Ws.bind(null,ce,!1,l.queue),l=dt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=W0.bind(null,ce,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Vf(e){var t=Ye();return Yf(t,Oe,e)}function Yf(e,t,a){if(t=Vs(e,t,Gf)[0],e=Mr(Ma)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=pi(t)}catch(s){throw s===dn?Nr:s}else l=t;t=Ye();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ce.flags|=2048,gn(9,{destroy:void 0},P0.bind(null,n,a),null)),[l,i,e]}function P0(e,t){e.action=t}function Kf(e){var t=Ye(),a=Oe;if(a!==null)return Yf(t,a,e);Ye(),t=t.memoizedState,a=Ye();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function gn(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ce.updateQueue,t===null&&(t=Dr(),ce.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Qf(){return Ye().memoizedState}function kr(e,t,a,l){var n=dt();ce.flags|=e,n.memoizedState=gn(1|t,{destroy:void 0},a,l===void 0?null:l)}function _r(e,t,a,l){var n=Ye();l=l===void 0?null:l;var i=n.memoizedState.inst;Oe!==null&&l!==null&&Bs(l,Oe.memoizedState.deps)?n.memoizedState=gn(t,i,a,l):(ce.flags|=e,n.memoizedState=gn(1|t,i,a,l))}function Xf(e,t){kr(8390656,8,e,t)}function Xs(e,t){_r(2048,8,e,t)}function ey(e){ce.flags|=4;var t=ce.updateQueue;if(t===null)t=Dr(),ce.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Ff(e){var t=Ye().memoizedState;return ey({ref:t,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Zf(e,t){return _r(4,2,e,t)}function $f(e,t){return _r(4,4,e,t)}function Jf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Wf(e,t,a){a=a!=null?a.concat([e]):null,_r(4,4,Jf.bind(null,t,e),a)}function Fs(){}function Pf(e,t){var a=Ye();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Bs(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function eh(e,t){var a=Ye();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Bs(t,l[1]))return l[0];if(l=e(),_l){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[l,t],l}function Zs(e,t,a){return a===void 0||(Oa&1073741824)!==0&&(pe&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=um(),ce.lanes|=e,nl|=e,a)}function th(e,t,a,l){return At(a,t)?a:Wa.current!==null?(e=Zs(e,a,l),At(e,t)||(Xe=!0),e):(Oa&106)===0||(Oa&1073741824)!==0&&(pe&261930)===0?(Xe=!0,e.memoizedState=a):(e=um(),ce.lanes|=e,nl|=e,t)}function ah(e,t,a,l,n){var i=re.p;re.p=i!==0&&8>i?i:8;var s=P.T,f={};f.types=s!==null?s.types:null,P.T=f,Ws(e,!1,t,a);try{var p=n(),j=P.S;if(j!==null&&j(f,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var D=Z0(p,l);yi(e,t,D,kt(e))}else yi(e,t,l,kt(e))}catch(k){yi(e,t,{then:function(){},status:"rejected",reason:k},kt())}finally{re.p=i,s!==null&&f.types!==null&&(s.types=f.types),P.T=s}}function ty(){}function $s(e,t,a,l){if(e.tag!==5)throw Error(u(476));var n=lh(e).queue;ah(e,n,t,Sa,a===null?ty:function(){return nh(e),a(l)})}function lh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Sa,baseState:Sa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:Sa},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function nh(e){var t=lh(e);t.next===null&&(t=e.alternate.memoizedState),yi(e,t.next.queue,{},kt())}function Js(){return at(kn)}function ih(){return Ye().memoizedState}function rh(){return Ye().memoizedState}function ay(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=kt();e=$a(a);var l=Ja(t,e,a);l!==null&&(wt(l,t,a),di(l,t,a)),t={cache:js()},e.payload=t;return}t=t.return}}function ly(e,t,a){var l=kt();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Hr(e)?sh(t,a):(a=ps(e,t,a,l),a!==null&&(wt(a,e,l),ch(a,t,l)))}function oh(e,t,a){var l=kt();yi(e,t,a,l)}function yi(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Hr(e))sh(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,f=i(s,a);if(n.hasEagerState=!0,n.eagerState=f,At(f,s))return hr(e,t,n,0),Me===null&&fr(),!1}catch{}finally{}if(a=ps(e,t,n,l),a!==null)return wt(a,e,l),ch(a,t,l),!0}return!1}function Ws(e,t,a,l){if(l={lane:2,revertLane:Ic(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Hr(e)){if(t)throw Error(u(479))}else t=ps(e,a,l,2),t!==null&&wt(t,e,2)}function Hr(e){var t=e.alternate;return e===ce||t!==null&&t===ce}function sh(e,t){hn=Ar=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function ch(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,cd(e,a)}}var Br={readContext:at,use:Or,useCallback:Ie,useContext:Ie,useEffect:Ie,useImperativeHandle:Ie,useLayoutEffect:Ie,useInsertionEffect:Ie,useMemo:Ie,useReducer:Ie,useRef:Ie,useState:Ie,useDebugValue:Ie,useDeferredValue:Ie,useTransition:Ie,useSyncExternalStore:Ie,useId:Ie,useHostTransitionStatus:Ie,useFormState:Ie,useActionState:Ie,useOptimistic:Ie,useMemoCache:Ie,useCacheRefresh:Ie,useEffectEvent:Ie},uh={readContext:at,use:Or,useCallback:function(e,t){return dt().memoizedState=[e,t===void 0?null:t],e},useContext:at,useEffect:Xf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,kr(4194308,4,Jf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return kr(4194308,4,e,t)},useInsertionEffect:function(e,t){kr(4,2,e,t)},useMemo:function(e,t){var a=dt();t=t===void 0?null:t;var l=e();if(_l){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=dt();if(a!==void 0){var n=a(t);if(_l){Ga(!0);try{a(t)}finally{Ga(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=ly.bind(null,ce,e),[l.memoizedState,e]},useRef:function(e){var t=dt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ks(e);var t=e.queue,a=oh.bind(null,ce,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Fs,useDeferredValue:function(e,t){var a=dt();return Zs(a,e,t)},useTransition:function(){var e=Ks(!1);return e=ah.bind(null,ce,e.queue,!0,!1),dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ce,n=dt();if(de){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),Me===null)throw Error(u(349));(pe&127)!==0||Df(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,Xf(Mf.bind(null,l,i,e),[e]),l.flags|=2048,gn(9,{destroy:void 0},Of.bind(null,l,i,a,t),null),a},useId:function(){var e=dt(),t=Me.identifierPrefix;if(de){var a=ua,l=ca;a=(l&~(1<<32-Et(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=zr++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=$0++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Js,useFormState:If,useActionState:If,useOptimistic:function(e){var t=dt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ws.bind(null,ce,!0,a),a.dispatch=t,[e,t]},useMemoCache:Is,useCacheRefresh:function(){return dt().memoizedState=ay.bind(null,ce)},useEffectEvent:function(e){var t=dt(),a={impl:e};return t.memoizedState=a,function(){if((Ee&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},dh={readContext:at,use:Or,useCallback:Pf,useContext:at,useEffect:Xs,useImperativeHandle:Wf,useInsertionEffect:Zf,useLayoutEffect:$f,useMemo:eh,useReducer:Mr,useRef:Qf,useState:function(){return Mr(Ma)},useDebugValue:Fs,useDeferredValue:function(e,t){var a=Ye();return th(a,Oe.memoizedState,e,t)},useTransition:function(){var e=Mr(Ma)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:pi(e),t]},useSyncExternalStore:zf,useId:ih,useHostTransitionStatus:Js,useFormState:Vf,useActionState:Vf,useOptimistic:function(e,t){var a=Ye();return Hf(a,Oe,e,t)},useMemoCache:Is,useCacheRefresh:rh,useEffectEvent:Ff},ny={readContext:at,use:Or,useCallback:Pf,useContext:at,useEffect:Xs,useImperativeHandle:Wf,useInsertionEffect:Zf,useLayoutEffect:$f,useMemo:eh,useReducer:Ys,useRef:Qf,useState:function(){return Ys(Ma)},useDebugValue:Fs,useDeferredValue:function(e,t){var a=Ye();return Oe===null?Zs(a,e,t):th(a,Oe.memoizedState,e,t)},useTransition:function(){var e=Ys(Ma)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:pi(e),t]},useSyncExternalStore:zf,useId:ih,useHostTransitionStatus:Js,useFormState:Kf,useActionState:Kf,useOptimistic:function(e,t){var a=Ye();return Oe!==null?Hf(a,Oe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Is,useCacheRefresh:rh,useEffectEvent:Ff};function Ps(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:q({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ec={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=kt(),n=$a(l);n.payload=t,a!=null&&(n.callback=a),t=Ja(e,n,l),t!==null&&(wt(t,e,l),di(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=kt(),n=$a(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Ja(e,n,l),t!==null&&(wt(t,e,l),di(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=kt(),l=$a(a);l.tag=2,t!=null&&(l.callback=t),t=Ja(e,l,a),t!==null&&(wt(t,e,a),di(t,e,a))}};function fh(e,t,a,l,n,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,s):t.prototype&&t.prototype.isPureReactComponent?!li(a,l)||!li(n,i):!0}function hh(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&ec.enqueueReplaceState(t,t.state,null)}function Hl(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=q({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function mh(e){dr(e)}function gh(e){console.error(e)}function ph(e){dr(e)}function Lr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function yh(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function tc(e,t,a){return a=$a(a),a.tag=3,a.payload={element:null},a.callback=function(){Lr(e,t)},a}function vh(e){return e=$a(e),e.tag=3,e}function xh(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){yh(t,a,l)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){yh(t,a,l),typeof n!="function"&&(il===null?il=new Set([this]):il.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function iy(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Tl(t,a,n,!0),a=lt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ct===null?io():a.alternate===null&&Ve===0&&(Ve=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Rr?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Uc(e,l,n)),!1;case 22:return a.flags|=65536,l===Rr?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Uc(e,l,n)),!1}throw Error(u(435,a.tag))}return Uc(e,l,n),io(),!1}if(de)return t=lt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==ws&&(e=Error(u(422),{cause:l}),ri(qt(e,a)))):(l!==ws&&(t=Error(u(423),{cause:l}),ri(qt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=qt(l,a),n=tc(e.stateNode,l,n),Ds(e,n),Ve!==4&&(Ve=2)),!1;var i=Error(u(520),{cause:l});if(i=qt(i,a),ji===null?ji=[i]:ji.push(i),Ve!==4&&(Ve=2),t===null)return!0;l=qt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=tc(a.stateNode,l,e),Ds(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(il===null||!il.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=vh(n),xh(n,e,a,l),Ds(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ac=Error(u(461)),Xe=!1;function Ze(e,t,a,l){t.child=e===null?Nf(t,null,a,l):kl(t,e.child,a,l)}function bh(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var s={};for(var f in l)f!=="ref"&&(s[f]=l[f])}else s=l;return Al(t),l=Ls(e,t,a,s,i,n),f=Us(),e!==null&&!Xe?(qs(e,t,n),ka(e,t,n)):(de&&f&&yr(t),t.flags|=1,Ze(e,t,l,n),t.child)}function wh(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!ys(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,Sh(e,t,i,l,n)):(e=gr(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!uc(e,n)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:li,a(s,l)&&e.ref===t.ref)return ka(e,t,n)}return t.flags|=1,e=Ta(i,l),e.ref=t.ref,e.return=t,t.child=e}function Sh(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(li(i,l)&&e.ref===t.ref)if(Xe=!1,t.pendingProps=l=i,uc(e,n))(e.flags&131072)!==0&&(Xe=!0);else return t.lanes=e.lanes,ka(e,t,n)}return lc(e,t,a,l,n)}function Nh(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return Rh(e,t,i,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sr(t,i!==null?i.cachePool:null),i!==null?Cf(t,i):Ms(),Ef(t);else return l=t.lanes=536870912,Rh(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(Sr(t,i.cachePool),Cf(t,i),el(),t.memoizedState=null):(e!==null&&Sr(t,null),Ms(),el());return Ze(e,t,n,a),t.child}function vi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Rh(e,t,a,l,n){var i=Es();return i=i===null?null:{parent:Ke._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Sr(t,null),Ms(),Ef(t),e!==null&&Tl(e,t,l,!0),t.childLanes=n,null}function Ur(e,t){return t=qr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function jh(e,t,a){return kl(t,e.child,null,a),e=Ur(t,t.pendingProps),e.flags|=2,zt(t),t.memoizedState=null,e}function ry(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(de){if(l.mode==="hidden")return e=Ur(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},vi(null,e);if(_s(t),(e=_e)?(e=Jm(e,Vt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:ca,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,Je=t,_e=null)):e=null,e===null)throw Qa(t);return t.lanes=536870912,null}return Ur(t,l)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(_s(t),n)if(t.flags&256)t.flags&=-257,t=jh(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Xe||Tl(e,t,a,!1),n=(a&e.childLanes)!==0,Xe||n){if(Wa.current===null){if(l=Me,l!==null&&(s=ud(l,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,Rl(e,s),wt(l,e,s),ac;io()}t=jh(e,t,a)}else e=i.treeContext,_e=Kt(s.nextSibling),Je=t,de=!0,Ka=null,Vt=!1,e!==null&&df(t,e),t=Ur(t,l),t.flags|=134221824;return t}return e=Ta(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pn(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function lc(e,t,a,l,n){return Al(t),a=Ls(e,t,a,l,void 0,n),l=Us(),e!==null&&!Xe?(qs(e,t,n),ka(e,t,n)):(de&&l&&yr(t),t.flags|=1,Ze(e,t,a,n),t.child)}function Ch(e,t,a,l,n,i){return Al(t),t.updateQueue=null,a=Af(t,l,a,n),Tf(e),l=Us(),e!==null&&!Xe?(qs(e,t,i),ka(e,t,i)):(de&&l&&yr(t),t.flags|=1,Ze(e,t,a,i),t.child)}function Eh(e,t,a,l,n){if(Al(t),t.stateNode===null){var i=rn,s=a.contextType;typeof s=="object"&&s!==null&&(i=at(s)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ec,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},As(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?at(s):rn,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Ps(t,a,s,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&ec.enqueueReplaceState(i,i.state,null),hi(t,l,i,n),fi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var f=t.memoizedProps,p=Hl(a,f);i.props=p;var j=i.context,D=a.contextType;s=rn,typeof D=="object"&&D!==null&&(s=at(D));var k=a.getDerivedStateFromProps;D=typeof k=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,D||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||j!==s)&&hh(t,i,l,s),Za=!1;var S=t.memoizedState;i.state=S,hi(t,l,i,n),fi(),j=t.memoizedState,f||S!==j||Za?(typeof k=="function"&&(Ps(t,a,k,l),j=t.memoizedState),(p=Za||fh(t,a,p,l,S,j,s))?(D||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=j),i.props=l,i.state=j,i.context=s,l=p):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,zs(e,t),s=t.memoizedProps,D=Hl(a,s),i.props=D,k=t.pendingProps,S=i.context,j=a.contextType,p=rn,typeof j=="object"&&j!==null&&(p=at(j)),f=a.getDerivedStateFromProps,(j=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==k||S!==p)&&hh(t,i,l,p),Za=!1,S=t.memoizedState,i.state=S,hi(t,l,i,n),fi();var A=t.memoizedState;s!==k||S!==A||Za||e!==null&&e.dependencies!==null&&br(e.dependencies)?(typeof f=="function"&&(Ps(t,a,f,l),A=t.memoizedState),(D=Za||fh(t,a,D,l,S,A,p)||e!==null&&e.dependencies!==null&&br(e.dependencies))?(j||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,A,p),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,A,p)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=A),i.props=l,i.state=A,i.context=p,l=D):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,pn(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=kl(t,e.child,null,n),t.child=kl(t,null,a,n)):Ze(e,t,a,n),t.memoizedState=i.state,e=t.child):e=ka(e,t,n),e}function Th(e,t,a,l){return Cl(),t.flags|=256,Ze(e,t,a,l),t.child}var nc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ic(e){return{baseLanes:e,cachePool:yf()}}function rc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Mt),e}function Ah(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(nt.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(de){if(n?Pa(t):el(),(e=_e)?(e=Jm(e,Vt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:ca,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,Je=t,_e=null)):e=null,e===null)throw Qa(t);return iu(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,n?(el(),n=t.mode,i=qr({mode:"hidden",children:i},n),l=jl(l,n,a,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=ic(a),l.childLanes=rc(e,s,a),t.memoizedState=nc,vi(null,l)):(Pa(t),oc(t,i))}var f=e.memoizedState;if(f!==null){var p=f.dehydrated;if(p!==null)return oy(e,t,i,s,l,p,f,a)}return n?(el(),n=l.fallback,i=t.mode,f=e.child,p=f.sibling,l=Ta(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,p!==null?n=Ta(p,n):(n=jl(n,i,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,vi(null,l),l=t.child,n=e.child.memoizedState,n===null?n=ic(a):(i=n.cachePool,i!==null?(f=Ke._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=yf(),n={baseLanes:n.baseLanes|a,cachePool:i}),l.memoizedState=n,l.childLanes=rc(e,s,a),t.memoizedState=nc,vi(e.child,l)):(Pa(t),a=e.child,e=a.sibling,a=Ta(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function oc(e,t){return t=qr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function qr(e,t){return e=yt(22,e,null,t),e.lanes=0,e}function Gr(e,t,a){return kl(t,e.child,null,a),e=oc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function oy(e,t,a,l,n,i,s,f){if(a)return t.flags&256?(Pa(t),t.flags&=-257,Gr(e,t,f)):t.memoizedState!==null?(el(),t.child=e.child,t.flags|=128,null):(el(),i=n.fallback,s=t.mode,n=qr({mode:"visible",children:n.children},s),i=jl(i,s,f,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,kl(t,e.child,null,f),n=t.child,n.memoizedState=ic(f),n.childLanes=rc(e,l,f),t.memoizedState=nc,vi(null,n));if(Pa(t),iu(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var p=l.dgst;return l=p,l!==""&&(n=Error(u(419)),n.stack="",n.digest=l,ri({value:n,source:null,stack:null})),Gr(e,t,f)}if(Xe||Tl(e,t,f,!1),l=(f&e.childLanes)!==0,Xe||l){if(Wa.current!==null)return Gr(e,t,f);if(l=Me,l!==null&&(n=ud(l,f),n!==0&&n!==s.retryLane))throw s.retryLane=n,Rl(e,n),wt(l,e,n),ac;return nu(i)||io(),Gr(e,t,f)}return nu(i)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,_e=Kt(i.nextSibling),Je=t,de=!0,Ka=null,Vt=!1,e!==null&&df(t,e),t=oc(t,n.children),t.flags|=134221824,t)}function zh(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),xr(e.return,t,a)}function Dh(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Tr(a)===null&&(t=e),e=e.sibling}return t}function Ir(e,t,a,l,n,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=l,s.tail=a,s.tailMode=n,s.treeForkCount=i)}function sc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function cc(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var s=nt.current;if(t.flags&128)return mi(t,s),null;var f=(s&2)!==0;if(f?(s=s&1|2,t.flags|=128):s&=1,mi(t,s),n==="backwards"&&e!==null?(sc(e),Ze(e,t,l,a),sc(e)):Ze(e,t,l,a),l=de?ii:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zh(e,a,t);else if(e.tag===19)zh(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=Dh(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,sc(t)),Ir(t,!0,n,null,i,l);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Tr(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Ir(t,!0,a,null,i,l);break;case"together":Ir(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:a=Dh(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Ir(t,!1,n,a,i,l)}return t.child}function Oh(e,t,a){var l=t.pendingProps;return Xa(t,t.type,l.value),Ze(e,t,l.children,a),t.child}function ka(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),nl|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Tl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Ta(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ta(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function uc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&br(e)))}function sy(e,t,a){switch(t.tag){case 3:Xi(t,t.stateNode.containerInfo),Xa(t,Ke,e.memoizedState.cache),Cl();break;case 27:case 5:Bo(t);break;case 4:Xi(t,t.stateNode.containerInfo);break;case 10:Xa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,_s(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Pa(t),t.flags|=128,null;l=Tl(e,t,a,!1);var n=t.child.childLanes;return l||(a&n)!==0?Ah(e,t,a):(Pa(t),e=ka(e,t,a),e!==null?e.sibling:null)}Pa(t);break;case 19:if(t.flags&128)return cc(e,t,a);if(n=(e.flags&128)!==0,l=(a&t.childLanes)!==0,l||(Tl(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return cc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),mi(t,nt.current),l)break;return null;case 22:return t.lanes=0,Nh(e,t,a,t.pendingProps);case 24:Xa(t,Ke,e.memoizedState.cache)}return ka(e,t,a)}function Mh(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Xe=!0;else{if(!uc(e,a)&&(t.flags&128)===0)return Xe=!1,sy(e,t,a);Xe=(e.flags&131072)!==0}else Xe=!1,de&&(t.flags&1048576)!==0&&uf(t,ii,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Ol(t.elementType),t.type=e,typeof e=="function")ys(e)?(l=Hl(e,l),t.tag=1,t=Eh(null,t,e,l,a)):(t.tag=0,t=lc(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===O){t.tag=11,t=bh(null,t,e,l,a);break e}else if(n===be){t.tag=14,t=wh(null,t,e,l,a);break e}else if(n===Le){t.tag=10,t.type=e,t=Oh(null,t,a);break e}}throw t=Ne(e)||e,Error(u(306,t,""))}}return t;case 0:return lc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=Hl(l,t.pendingProps),Eh(e,t,l,n,a);case 3:e:{if(Xi(t,t.stateNode.containerInfo),e===null)throw Error(u(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,zs(e,t),hi(t,l,null,a);var s=t.memoizedState;if(l=s.cache,Xa(t,Ke,l),l!==i.cache&&Rs(t,[Ke],a,!0),fi(),l=s.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Th(e,t,l,a);break e}else if(l!==n){n=qt(Error(u(424)),t),ri(n),t=Th(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(_e=Kt(e.firstChild),Je=t,de=!0,Ka=null,Vt=!0,a=Nf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Cl(),l===n){t=ka(e,t,a);break e}Ze(e,t,l,a)}t=t.child}return t;case 26:return pn(e,t),e===null?(a=ng(t.type,null,t.pendingProps,null))?t.memoizedState=a:de||(t.stateNode=Bm(t.type,t.pendingProps,Ua.current,t)):t.memoizedState=ng(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Bo(t),e===null&&de&&(l=t.stateNode=eg(t.type,t.pendingProps,Ua.current),Je=t,Vt=!0,n=_e,sl(t.type)?(ru=n,_e=Kt(l.firstChild)):_e=n),Ze(e,t,t.pendingProps.children,a),pn(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&de&&((n=l=_e)&&(l=av(l,t.type,t.pendingProps,Vt),l!==null?(t.stateNode=l,Je=t,_e=Kt(l.firstChild),Vt=!1,n=!0):n=!1),n||Qa(t)),Bo(t),n=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,l=i.children,Jc(n,i)?l=null:s!==null&&Jc(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Ls(e,t,J0,null,null,a),kn._currentValue=n),pn(e,t),Ze(e,t,l,a),t.child;case 6:return e===null&&de&&((e=a=_e)&&(a=lv(a,t.pendingProps,Vt),a!==null?(t.stateNode=a,Je=t,_e=null,e=!0):e=!1),e||Qa(t)),null;case 13:return Ah(e,t,a);case 4:return Xi(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=kl(t,null,l,a):Ze(e,t,l,a),t.child;case 11:return bh(e,t,t.type,t.pendingProps,a);case 7:return l=t.pendingProps,pn(e,t),Ze(e,t,l,a),t.child;case 8:return Ze(e,t,t.pendingProps.children,a),t.child;case 12:return Ze(e,t,t.pendingProps.children,a),t.child;case 10:return Oh(e,t,a);case 9:return n=t.type._context,l=t.pendingProps.children,Al(t),n=at(n),l=l(n),t.flags|=1,Ze(e,t,l,a),t.child;case 14:return wh(e,t,t.type,t.pendingProps,a);case 15:return Sh(e,t,t.type,t.pendingProps,a);case 19:return cc(e,t,a);case 31:return ry(e,t,a);case 22:return Nh(e,t,a,t.pendingProps);case 24:return Al(t),l=at(Ke),e===null?(n=Es(),n===null&&(n=Me,i=js(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},As(t),Xa(t,Ke,n)):((e.lanes&a)!==0&&(zs(e,t),hi(t,null,null,a),fi()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Xa(t,Ke,l)):(l=i.cache,Xa(t,Ke,l),l!==n.cache&&Rs(t,[Ke],a,!0))),Ze(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:de&&yr(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:pn(e,t),Ze(e,t,l.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function _a(e){e.flags|=4}function dc(e,t,a,l,n){var i;if((i=(e.mode&32)!==0)&&(i=a===null?sg(t,l):sg(t,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(mm())e.flags|=8192;else throw Ml=Rr,Ts}else e.flags&=-16777217}function kh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!cg(t))if(mm())e.flags|=8192;else throw Ml=Rr,Ts}function Vr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?od():536870912,e.lanes|=t,wn|=t)}function xi(e,t){if(!de)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function He(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function cy(e,t,a){var l=t.pendingProps;switch(bs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(t),null;case 1:return He(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Da(Ke),Ql(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(cn(t)?_a(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ss())),He(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(_a(t),i!==null?(He(t),kh(t,i)):(He(t),dc(t,n,null,l,a))):i?i!==e.memoizedState?(_a(t),He(t),kh(t,i)):(He(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&_a(t),He(t),dc(t,n,e,l,a)),null;case 27:if(Fi(t),a=Ua.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&_a(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return He(t),t.subtreeFlags&=-33554433,null}e=oa.current,cn(t)?ff(t):(e=eg(n,l,a),t.stateNode=e,_a(t))}return He(t),t.subtreeFlags&=-33554433,null;case 5:if(Fi(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&_a(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return He(t),t.subtreeFlags&=-33554433,null}if(i=oa.current,cn(t))ff(t);else{var s=zi(Ua.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?s.createElement("select",{is:l.is}):s.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?s.createElement(n,{is:l.is}):s.createElement(n)}}i[tt]=t,i[pt]=l;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(rt(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&_a(t)}}return He(t),t.subtreeFlags&=-33554433,dc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&_a(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(u(166));if(e=Ua.current,cn(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=Je,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[tt]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Mm(e.nodeValue,a)),e||Qa(t,!0)}else e=zi(e).createTextNode(l),e[tt]=t,t.stateNode=e}return He(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=cn(t),a!==null){if(e===null){if(!l)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[tt]=t}else Cl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),e=!1}else a=Ss(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(zt(t),t):(zt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return He(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=cn(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[tt]=t}else Cl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),n=!1}else n=Ss(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(zt(t),t):(zt(t),null)}return zt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Vr(t,t.updateQueue),He(t),null);case 4:return Ql(),e===null&&Qc(t.stateNode.containerInfo),t.flags|=67108864,He(t),null;case 10:return Da(t.type),He(t),null;case 19:if(Hs(t),l=t.memoizedState,l===null)return He(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)xi(l,!1);else{if(Ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Tr(e),i!==null){for(t.flags|=128,xi(l,!1),e=i.updateQueue,t.updateQueue=e,Vr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)of(a,e),a=a.sibling;return mi(t,nt.current&1|2),de&&Aa(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&jt()>to&&(t.flags|=128,n=!0,xi(l,!1),t.lanes=4194304)}else{if(!n)if(e=Tr(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Vr(t,e),xi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!de)return He(t),null}else 2*jt()-l.renderingStartTime>to&&a!==536870912&&(t.flags|=128,n=!0,xi(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=jt(),e.sibling=null,i=nt.current,i=n?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||de?mi(t,i):(a=i,ke(lt,t),ke(nt,a),ct===null&&(ct=t)),de&&Aa(t,l.treeForkCount),e}return He(t),null;case 22:case 23:return zt(t),ks(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(He(t),t.subtreeFlags&6&&(t.flags|=8192)):He(t),a=t.updateQueue,a!==null&&Vr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&et(Dl),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Da(Ke),He(t),null;case 25:return null;case 30:return t.flags|=33554432,He(t),null}throw Error(u(156,t.tag))}function uy(e,t){switch(bs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Da(Ke),Ql(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fi(t),null;case 31:if(t.memoizedState!==null){if(zt(t),t.alternate===null)throw Error(u(340));Cl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Cl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Hs(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ql(),null;case 10:return Da(t.type),null;case 22:case 23:return zt(t),ks(),e!==null&&et(Dl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Da(Ke),null;case 25:return null;default:return null}}function _h(e,t){switch(bs(t),t.tag){case 3:Da(Ke),Ql();break;case 26:case 27:case 5:Fi(t);break;case 4:Ql();break;case 31:t.memoizedState!==null&&zt(t);break;case 13:zt(t);break;case 19:Hs(t);break;case 10:Da(t.type);break;case 22:case 23:zt(t),ks(),e!==null&&et(Dl);break;case 24:Da(Ke)}}function bi(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,s=a.inst;l=i(),s.destroy=l}a=a.next}while(a!==n)}}catch(f){ze(t,t.return,f)}}function tl(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var s=l.inst,f=s.destroy;if(f!==void 0){s.destroy=void 0,n=t;var p=a,j=f;try{j()}catch(D){ze(n,p,D)}}}l=l.next}while(l!==i)}}catch(D){ze(t,t.return,D)}}function Hh(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{jf(t,a)}catch(l){ze(e,e.return,l)}}}function Bh(e,t,a){a.props=Hl(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){ze(e,t,l)}}function da(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,i=Ca(e.memoizedProps,n);(n.ref===null||n.ref.name!==i)&&(n.ref=Ym(i)),l=n.ref;break;case 7:if(e.stateNode===null){var s=new _t(e);g(e.child,!1,ev,s,void 0,void 0),e.stateNode=s}l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(f){ze(e,t,f)}}function it(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){ze(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){ze(e,t,n)}else a.current=null}function Yr(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)$m(e.stateNode,t[a])}function Lh(e){for(var t=e.return;t!==null&&(hc(t)&&$m(e.stateNode,t.stateNode),!fc(t));)t=t.return}function wi(e){for(var t=e.return;t!==null&&(hc(t)&&tv(e.stateNode,t.stateNode),!fc(t));)t=t.return}function fc(e){return e.tag===5||e.tag===3||e.tag===27}function hc(e){return e&&e.tag===7&&e.stateNode!==null}function mc(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){ze(e,e.return,n)}}function gc(e,t,a){try{var l=e.stateNode;Hy(l,e.type,a,t),l[pt]=t}catch(n){ze(e,e.return,n)}}function Uh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&sl(e.type)||e.tag===4}function pc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Uh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&sl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yc(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=sa)),Yr(e,l),Re=!0;else if(n!==4&&(n===27&&(Yr(e,l),l=null,sl(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(yc(e,t,a,l),e=e.sibling;e!==null;)yc(e,t,a,l),e=e.sibling}function Kr(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),Yr(e,l),Re=!0;else if(n!==4&&(n===27&&(Yr(e,l),l=null,sl(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Kr(e,t,a,l),e=e.sibling;e!==null;)Kr(e,t,a,l),e=e.sibling}function qh(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);rt(t,l,a),t[tt]=e,t[pt]=a}catch(i){ze(e,e.return,i)}}var Qr=!1,Dt=null;function Gh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Qr=!0)}var fa=null;function Ih(){var e=fa;return fa=null,e}var vt=0;function yn(e,t,a,l,n){return vt=0,Vh(e.child,t,a,l,n)}function Vh(e,t,a,l,n){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(l!==null){var f=eu(s);l.push(f),f.view&&(i=!0)}else i||eu(s).view&&(i=!0);Qr=!0,Im(s,vt===0?t:t+"_"+vt,a),vt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Vh(e.child,t,a,l,n)&&(i=!0));e=e.sibling}return i}function ha(e,t){for(;e!==null;)e.tag===5?Vm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ha(e.child,t)),e=e.sibling}function Xr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=Ea(t.default,t.share),t!=="none"&&(yn(e,a,t,null,!1)||ha(e.child,!1))}e=e.sibling}}function vc(e,t){if(e.tag===30){var a=e.stateNode,l=e.memoizedProps,n=Ca(l,a),i=Ea(l.default,a.paired?l.share:l.enter);i!=="none"?yn(e,n,i,null,!1)?(Xr(e),a.paired||t||jn(e,l.onEnter)):ha(e.child,!1):Xr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vc(e,t),e=e.sibling;else Xr(e)}function xc(e){if(Dt!==null&&Dt.size!==0){var t=Dt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=t.get(l);if(n!==void 0){var i=Ea(a.default,a.share);if(i!=="none"&&(yn(e,l,i,null,!1)?(i=e.stateNode,n.paired=i,i.paired=n,jn(e,a.onShare)):ha(e.child,!1)),t.delete(l),t.size===0)break}}}xc(e)}e=e.sibling}}}function bc(e){if(e.tag===30){var t=e.memoizedProps,a=Ca(t,e.stateNode),l=Dt!==null?Dt.get(a):void 0,n=Ea(t.default,l!==void 0?t.share:t.exit);n!=="none"&&(yn(e,a,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,Dt.delete(a),jn(e,t.onShare)):jn(e,t.onExit):ha(e.child,!1)),Dt!==null&&xc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bc(e),e=e.sibling;else Dt!==null&&xc(e)}function Yh(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Ca(t,e.stateNode);t=Ea(t.default,t.update),e.flags&=-5,t!=="none"&&yn(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Yh(e);e=e.sibling}}function wc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,ha(e.child,!1))}wc(e)}e=e.sibling}}function Fr(e){if(e.tag===30)e.stateNode.paired=null,ha(e.child,!1),wc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fr(e),e=e.sibling;else wc(e)}function Kh(e){for(e=e.child;e!==null;)e.tag===30?ha(e.child,!1):(e.subtreeFlags&33554432)!==0&&Kh(e),e=e.sibling}function Sc(e,t,a,l,n,i,s){for(var f=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(i!==null&&vt<i.length){var j=i[vt],D=eu(p);(j.view||D.view)&&(f=!0);var k;if(k=(e.flags&4)===0)if(D.clip)k=!0;else{k=j.rect;var S=D.rect;k=k.y!==S.y||k.x!==S.x||k.height!==S.height||k.width!==S.width}k&&(e.flags|=4),D.abs?D=!j.abs:(j=j.rect,D=D.rect,D=j.height!==D.height||j.width!==D.width),D&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Im(p,vt===0?a:a+"_"+vt,n),f&&(e.flags&4)!==0||(fa===null&&(fa=[]),fa.push(p,vt===0?l:l+"_"+vt,t.memoizedProps)),vt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:Sc(e,t.child,a,l,n,i,s)&&(f=!0));t=t.sibling}return f}function Qh(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,l=e.stateNode,n=Ca(a,l),i=Ea(a.default,a.update),s;s=e.memoizedState,e.memoizedState=null,l=e;var f=e.child;vt=0,n=Sc(l,f,n,n,i,s,!1),(e.flags&4)!==0&&n&&jn(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Qh(e);e=e.sibling}}var We=!1,Te=!1,ma=!1,Nc=!1,Xh=typeof WeakSet=="function"?WeakSet:Set,Pe=null,ga=!1,Si=!1,Zr=!1,Rc=!1;function dy(e,t,a){if(e=e.containerInfo,Zc=_n,e=$d(e),us(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{l.nodeType,s.nodeType}catch{l=null;break e}var f=0,p=-1,j=-1,D=0,k=0,S=e,A=null;t:for(;;){for(var K;S!==l||i!==0&&S.nodeType!==3||(p=f+i),S!==s||n!==0&&S.nodeType!==3||(j=f+n),S.nodeType===3&&(f+=S.nodeValue.length),(K=S.firstChild)!==null;)A=S,S=K;for(;;){if(S===e)break t;if(A===l&&++D===i&&(p=f),A===s&&++k===n&&(j=f),(K=S.nextSibling)!==null)break;S=A,A=S.parentNode}S=K}l=p===-1||j===-1?null:{start:p,end:j}}else l=null}l=l||{start:0,end:0}}else l=null;for($c={focusedElem:e,selectionRange:l},_n=!1,a=(a&335544064)===a,Pe=t,t=a?9270:1024;Pe!==null;){if(e=Pe,a&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)a&&bc(l[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&Gh(e),$r(a);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&bc(l),$r(a);continue}else if(l!==null&&l.memoizedState!==null){a&&Gh(e),$r(a);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,Pe=l):(a&&Yh(e),$r(a))}}Dt=null}function $r(e){for(;Pe!==null;){var t=Pe,a=e,l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var s=Hl(t.type,n);a=i.getSnapshotBeforeUpdate(s,l),i.__reactInternalSnapshotBeforeUpdate=a}catch(f){ze(t,t.return,f)}}break;case 3:if((n&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)lu(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":lu(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=Ca(l.memoizedProps,l.stateNode),n=t.memoizedProps,n=Ea(n.default,n.update),n!=="none"&&yn(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(u(163))}if(l=t.sibling,l!==null){l.return=t.return,Pe=l;break}Pe=t.return}}function Fh(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:pa(e,a),l&4&&bi(5,a);break;case 1:if(pa(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){ze(a,a.return,s)}else{var n=Hl(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){ze(a,a.return,s)}}l&64&&Hh(a),l&512&&da(a,a.return);break;case 3:if(pa(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{jf(e,t)}catch(s){ze(a,a.return,s)}}break;case 27:t===null&&l&4&&qh(a);case 26:case 5:pa(e,a),t===null&&l&4&&mc(a),l&512&&da(a,a.return);break;case 12:pa(e,a);break;case 31:pa(e,a),l&4&&Wh(e,a);break;case 13:pa(e,a),l&4&&Ph(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ny.bind(null,a),nv(e,a))));break;case 22:if(l=a.memoizedState!==null||We,!l){var i=t!==null&&t.memoizedState!==null||Te;t=We,n=Te,We=l,(Te=i)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),Jt(e,a,l)):pa(e,a),We=t,Te=n}break;case 30:pa(e,a),l&512&&da(a,a.return);break;case 7:l&512&&da(a,a.return);default:pa(e,a)}}function jc(e,t){for(e=e.child;e!==null;)Zh(e,t),e=e.sibling}function Zh(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;n.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(p){ze(e,e.return,p)}Cc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Re=!0}catch(p){ze(e,e.return,p)}break;case 18:try{var f=e.stateNode;t?Gm(f,!0):Gm(e.stateNode,!1)}catch(p){ze(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&jc(e,t);break;default:jc(e,t)}}function Cc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,l=t;switch(a.tag){case 4:Zh(a,l);break e;case 22:a.memoizedState===null&&Cc(a,l);break e;default:Cc(a,l)}}e=e.sibling}}function $h(e){var t=e.alternate;t!==null&&(e.alternate=null,$h(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&tr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ue=null,xt=!1;function Zt(e,t,a){for(a=a.child;a!==null;)Jh(e,t,a),a=a.sibling}function Jh(e,t,a){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(Kn,a)}catch{}switch(a.tag){case 26:Te||it(a,t),Zt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Te&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Te||it(a,t),wi(a);var l=Ue,n=xt;sl(a.type)&&(Ue=a.stateNode,xt=!1),Zt(e,t,a),tg(a.stateNode,a.type,a.memoizedProps),Ue=l,xt=n;break;case 5:Te||it(a,t),wi(a);case 6:if(a.tag===6&&wi(a),l=Ue,n=xt,Ue=null,Zt(e,t,a),Ue=l,xt=n,Ue!==null)if(xt)try{(Ue.nodeType===9?Ue.body:Ue.nodeName==="HTML"?Ue.ownerDocument.body:Ue).removeChild(a.stateNode),Re=!0}catch(i){ze(a,t,i)}else try{Ue.removeChild(a.stateNode),Re=!0}catch(i){ze(a,t,i)}break;case 18:Ue!==null&&(xt?(e=Ue,qm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Hn(e)):qm(Ue,a.stateNode));break;case 4:l=Ue,n=xt,Ue=a.stateNode.containerInfo,xt=!0,Zt(e,t,a),Ue=l,xt=n;break;case 0:case 11:case 14:case 15:tl(2,a,t),Te||tl(4,a,t),Zt(e,t,a);break;case 1:Te||(it(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Bh(a,t,l)),Zt(e,t,a);break;case 21:Zt(e,t,a);break;case 22:Te=(l=Te)||a.memoizedState!==null,Zt(e,t,a),Te=l;break;case 30:it(a,t),Zt(e,t,a);break;case 7:Te||it(a,t),Zt(e,t,a);break;default:Zt(e,t,a)}}function Wh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hn(e)}catch(a){ze(t,t.return,a)}}}function Ph(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hn(e)}catch(a){ze(t,t.return,a)}}function fy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Xh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Xh),t;default:throw Error(u(435,e.tag))}}function Jr(e,t){var a=fy(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=Ry.bind(null,e,l);l.then(n,n)}})}function ft(e,t,a){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var i=l[n],s=e,f=t,p=f;e:for(;p!==null;){switch(p.tag){case 27:if(sl(p.type)){Ue=p.stateNode,xt=!1;break e}break;case 5:Ue=p.stateNode,xt=!1;break e;case 3:case 4:Ue=p.stateNode.containerInfo,xt=!0;break e}p=p.return}if(Ue===null)throw Error(u(160));Jh(s,f,i),Ue=null,xt=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)em(t,e,a),t=t.sibling}var $t=null;function em(e,t,a){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var s=l[i];s.ref.impl=s.nextImpl}ft(t,e,a),ht(e),n&4&&(tl(3,e,e.return),bi(3,e),tl(5,e,e.return));break;case 1:ft(t,e,a),ht(e),n&512&&(Te||l===null||it(l,l.return)),n&64&&We&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=$t,ft(t,e,a),ht(e),n&512&&(Te||l===null||it(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null)if(We)e.stateNode=Bm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=i.ownerDocument||i;t:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[Fn]||l[tt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),rt(l,t,a),l[tt]=e,$e(l),t=l;break e;case"link":if(i=og("link","href",n).get(t+(a.href||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(s,1);break t}}l=n.createElement(t),rt(l,t,a),n.head.appendChild(l);break;case"meta":if(i=og("meta","content",n).get(t+(a.content||""))){for(s=0;s<i.length;s++)if(l=i[s],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(s,1);break t}}l=n.createElement(t),rt(l,t,a),n.head.appendChild(l);break;default:throw Error(u(468,t))}l[tt]=e,$e(l),t=l}e.stateNode=t}else We||uu(i,e.type,e.stateNode);else e.stateNode=rg(i,a,e.memoizedProps);else n!==a?(n===null?(t=l.stateNode,t===null||Te||t.parentNode.removeChild(t)):n.count--,a===null?We||uu(i,e.type,e.stateNode):rg(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&gc(e,e.memoizedProps,l.memoizedProps);break;case 27:ft(t,e,a),ht(e),n&512&&(Te||l===null||it(l,l.return)),l!==null&&n&4&&gc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=ma,ma=!1,ft(t,e,a),ma=i,ht(e),n&512&&(Te||l===null||it(l,l.return)),e.flags&32){t=e.stateNode;try{Wl(t,""),Re=!0}catch(D){ze(e,e.return,D)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,gc(e,t,l!==null?l.memoizedProps:t)),n&1024&&(Nc=!0);break;case 6:if(ft(t,e,a),ht(e),n&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,Re=!0}catch(D){ze(e,e.return,D)}}break;case 3:if(Re=!1,ho=null,i=$t,$t=Di(t.containerInfo),ft(t,e,a),$t=i,ht(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{Hn(t.containerInfo)}catch(D){ze(e,e.return,D)}Nc&&(Nc=!1,tm(e)),Re=!1;break;case 4:n=ma,ma=We,l=bd(),i=$t,$t=Di(e.stateNode.containerInfo),ft(t,e,a),ht(e),$t=i,Re&&Si&&(Zr=!0),Re=l,ma=n;break;case 12:ft(t,e,a),ht(e);break;case 31:ft(t,e,a),ht(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Jr(e,t)));break;case 13:ft(t,e,a),ht(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(eo=jt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Jr(e,t)));break;case 22:i=e.memoizedState!==null,s=l!==null&&l.memoizedState!==null;var f=We,p=Te,j=ma;We=f||i,ma=j||i,Te=p||s,ft(t,e,a),Te=p,ma=j,We=f,ht(e),n&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||s||We||Te||(t=s||Te,a=We,l=Te,We=i||We,Te=t,al(e,2),We=a,Te=l),!i&&ma||jc(e,i)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Jr(e,a))));break;case 19:ft(t,e,a),ht(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Jr(e,t)));break;case 30:n&512&&(Te||l===null||it(l,l.return)),n=bd(),i=Si,s=(a&335544064)===a,f=e.memoizedProps,Si=s&&Ea(f.default,f.update)!=="none",ft(t,e,a),ht(e),s&&l!==null&&Re&&(e.flags|=4),Si=i,Re=n;break;case 21:break;case 7:n&512&&(Te||l===null||it(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ft(t,e,a),ht(e)}}function ht(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(Uh(l)){a=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(hc(n)){var i=n.stateNode;l===null?l=[i]:l.push(i)}if(fc(n))break;n=n.return}var s=l;if(a==null)throw Error(u(160));switch(a.tag){case 27:var f=a.stateNode,p=pc(e);Kr(e,p,f,s);break;case 5:var j=a.stateNode;a.flags&32&&(Wl(j,""),a.flags&=-33);var D=pc(e);Kr(e,D,j,s);break;case 3:case 4:var k=a.stateNode.containerInfo,S=pc(e);yc(e,S,k,s);break;default:throw Error(u(161))}}catch(A){ze(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function tm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;tm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,_n=!0,t.reset(),_n=!1),e=e.sibling}}function vn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)am(t,e),t=t.sibling;else Qh(t)}function am(e,t){var a=e.alternate;if(a===null)vc(e,!1);else switch(e.tag){case 3:if(Rc=ga=!1,Ih(),vn(t,e),!ga&&!Zr){if(e=fa,e!==null)for(var l=0;l<e.length;l+=3){a=e[l];var n=e[l+1];Vm(a,e[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rc=!0}fa=null;break;case 5:vn(t,e);break;case 4:l=ga,ga=!1,vn(t,e),ga&&(Zr=!0),ga=l;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?vc(e,!1):vn(t,e));break;case 30:l=ga,n=Ih(),ga=!1,vn(t,e),ga&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;t=Ca(i,s),s=Ca(a.memoizedProps,s);var f=Ea(i.default,i.update);f==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,vt=0,t=Sc(e,a,t,s,f,i,!0),vt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(jn(e,e.memoizedProps.onUpdate),fa=n):n!==null&&(n.push.apply(n,fa),fa=n),ga=(e.flags&32)!==0?!0:l;break;default:vn(t,e)}}function pa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Fh(e,t.alternate,t),t=t.sibling}function al(e,t){for(e=e.child;e!==null;){var a=e,l=t;switch(a.tag){case 0:case 11:case 14:case 15:tl(4,a,a.return),al(a,l);break;case 1:it(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Bh(a,a.return,n),al(a,l);break;case 27:(l&2)!==0&&tg(a.stateNode,a.type,a.memoizedProps);case 5:it(a,a.return),a.tag!==5&&a.tag!==27||wi(a),al(a,l);break;case 6:wi(a);break;case 26:it(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||Te||n.parentNode.removeChild(n),al(a,l);break;case 22:a.memoizedState===null&&al(a,l);break;case 30:it(a,a.return),al(a,l);break;case 7:it(a,a.return);default:al(a,l)}e=e.sibling}}function Jt(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,s=i.flags,f=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:Jt(n,i,a),bi(4,i);break;case 1:if(Jt(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(D){ze(l,l.return,D)}if(l=i,n=l.updateQueue,n!==null){var p=l.stateNode;try{var j=n.shared.hiddenCallbacks;if(j!==null)for(n.shared.hiddenCallbacks=null,n=0;n<j.length;n++)Rf(j[n],p)}catch(D){ze(l,l.return,D)}}f&&s&64&&Hh(i),da(i,i.return);break;case 27:(a&2)!==0&&qh(i);case 5:i.tag!==5&&i.tag!==27||Lh(i),Jt(n,i,a),f&&l===null&&s&4&&mc(i),da(i,i.return);break;case 6:Lh(i);break;case 26:p=i.stateNode,i.memoizedState!==null||p===null||We||uu(Di(p.ownerDocument),i.type,p),Jt(n,i,a),f&&l===null&&s&4&&mc(i),da(i,i.return);break;case 12:Jt(n,i,a);break;case 31:Jt(n,i,a),f&&s&4&&Wh(n,i);break;case 13:Jt(n,i,a),f&&s&4&&Ph(n,i);break;case 22:i.memoizedState===null&&Jt(n,i,a),da(i,i.return);break;case 30:Jt(n,i,a),da(i,i.return);break;case 7:da(i,i.return);default:Jt(n,i,a)}t=t.sibling}}function Ec(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&oi(a))}function Tc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oi(e))}function Yt(e,t,a,l){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)lm(e,t,a,l),t=t.sibling;else n&&Kh(t)}function lm(e,t,a,l){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Fr(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Yt(e,t,a,l),i&2048&&bi(9,t);break;case 1:Yt(e,t,a,l);break;case 3:Yt(e,t,a,l),n&&Rc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&oi(i)));break;case 12:if(i&2048){Yt(e,t,a,l),i=t.stateNode;try{var s=t.memoizedProps,f=s.id,p=s.onPostCommit;typeof p=="function"&&p(f,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(j){ze(t,t.return,j)}}else Yt(e,t,a,l);break;case 31:Yt(e,t,a,l);break;case 13:Yt(e,t,a,l);break;case 23:break;case 22:s=t.stateNode,f=t.alternate,t.memoizedState!==null?(n&&f!==null&&f.memoizedState===null&&Fr(f),s._visibility&2?Yt(e,t,a,l):Ni(e,t)):(n&&f!==null&&f.memoizedState!==null&&Fr(t),s._visibility&2?Yt(e,t,a,l):(s._visibility|=2,xn(e,t,a,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Ec(f,t);break;case 24:Yt(e,t,a,l),i&2048&&Tc(t.alternate,t);break;case 30:n&&(i=t.alternate,i!==null&&(ha(i.child,!0),ha(t.child,!0))),Yt(e,t,a,l);break;default:Yt(e,t,a,l)}}function xn(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,f=a,p=l,j=s.flags;switch(s.tag){case 0:case 11:case 15:xn(i,s,f,p,n),bi(8,s);break;case 23:break;case 22:var D=s.stateNode;s.memoizedState!==null?D._visibility&2?xn(i,s,f,p,n):Ni(i,s):(D._visibility|=2,xn(i,s,f,p,n)),n&&j&2048&&Ec(s.alternate,s);break;case 24:xn(i,s,f,p,n),n&&j&2048&&Tc(s.alternate,s);break;default:xn(i,s,f,p,n)}t=t.sibling}}function Ni(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Ni(a,l),n&2048&&Ec(l.alternate,l);break;case 24:Ni(a,l),n&2048&&Tc(l.alternate,l);break;default:Ni(a,l)}t=t.sibling}}var Bl=8192;function Ll(e,t,a){if(e.subtreeFlags&Bl)for(e=e.child;e!==null;)nm(e,t,a),e=e.sibling}function nm(e,t,a){switch(e.tag){case 26:Ll(e,t,a),e.flags&Bl&&(e.memoizedState!==null?vv(a,$t,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&dg(a,e)));break;case 5:Ll(e,t,a),e.flags&Bl&&(e=e.stateNode,(t&335544128)===t&&dg(a,e));break;case 3:case 4:var l=$t;$t=Di(e.stateNode.containerInfo),Ll(e,t,a),$t=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Bl,Bl=16777216,Ll(e,t,a),Bl=l):Ll(e,t,a));break;case 30:if((e.flags&Bl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,Dt===null&&(Dt=new Map),Dt.set(l,n)}Ll(e,t,a);break;default:Ll(e,t,a)}}function im(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ri(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Pe=l,om(l,e)}im(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)rm(e),e=e.sibling}function rm(e){switch(e.tag){case 0:case 11:case 15:Ri(e),e.flags&2048&&tl(9,e,e.return);break;case 3:Ri(e);break;case 12:Ri(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Wr(e)):Ri(e);break;default:Ri(e)}}function Wr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Pe=l,om(l,e)}im(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:tl(8,t,t.return),Wr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Wr(t));break;default:Wr(t)}e=e.sibling}}function om(e,t){for(;Pe!==null;){var a=Pe;switch(a.tag){case 0:case 11:case 15:tl(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:oi(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Pe=l;else e:for(a=e;Pe!==null;){l=Pe;var n=l.sibling,i=l.return;if($h(l),l===a){Pe=null;break e}if(n!==null){n.return=i,Pe=n;break e}Pe=i}}}var hy={getCacheForType:function(e){var t=at(Ke),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return at(Ke).controller.signal}},my=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Me=null,me=null,pe=0,Ae=0,Ot=null,ll=!1,bn=!1,Ac=!1,Ha=0,Ve=0,nl=0,Ul=0,Pr=0,Mt=0,wn=0,ji=null,bt=null,zc=!1,eo=0,sm=0,to=1/0,ao=null,il=null,Ge=0,Wt=null,ql=null,ya=0,Dc=0,Oc=null,cm=null,Sn=null,Nn=null,Rn=null,Ci=0,lo=null;function kt(){return(Ee&2)!==0&&pe!==0?pe&-pe:P.T!==null?Ic():dd()}function um(){if(Mt===0)if((pe&536870912)===0||de){var e=Ji;Ji<<=1,(Ji&3932160)===0&&(Ji=262144),Mt=e}else Mt=536870912;return e=lt.current,e!==null&&(e.flags|=32),Mt}function jn(e,t){if(t!=null){var a=e.stateNode,l=a.ref;l===null&&(l=a.ref=Ym(Ca(e.memoizedProps,a))),Nn===null&&(Nn=[]),Nn.push(t.bind(null,l))}}function wt(e,t,a){(e===Me&&(Ae===2||Ae===9)||e.cancelPendingCommit!==null)&&(Cn(e,0),rl(e,pe,Mt,!1)),Xn(e,a),((Ee&2)===0||e!==Me)&&(e===Me&&((Ee&2)===0&&(Ul|=a),Ve===4&&rl(e,pe,Mt,!1)),va(e))}function dm(e,t,a){if((Ee&6)!==0)throw Error(u(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Qn(e,t),n=l?yy(e,t):kc(e,t,!0),i=l;do{if(n===0){bn&&!l&&rl(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!gy(a)){n=kc(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var f=e;n=ji;var p=f.current.memoizedState.isDehydrated;if(p&&(Cn(f,s).flags|=256),s=kc(f,s,!1),s!==2&&s!==6){if(Ac&&!p){f.errorRecoveryDisabledLanes|=i,Ul|=i,n=4;break e}i=bt,bt=n,i!==null&&(bt===null?bt=i:bt.push.apply(bt,i))}n=s}if(i=!1,n!==2)continue}}if(n===1){Cn(e,0),rl(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:rl(l,t,Mt,!ll);break e;case 2:bt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=eo+300-jt(),10<n)){if(rl(l,t,Mt,!ll),Pi(l,0,!0)!==0)break e;ya=t,l.timeoutHandle=Pc(fm.bind(null,l,a,bt,ao,zc,t,Mt,Ul,wn,ll,i,"Throttled",-0,0),n);break e}fm(l,a,bt,ao,zc,t,Mt,Ul,wn,ll,i,null,-0,0)}}break}while(!0);va(e)}function fm(e,t,a,l,n,i,s,f,p,j,D,k,S,A){e.timeoutHandle=-1;var K=t.subtreeFlags,J=(i&335544064)===i;if(k=null,(J||K&8192||(K&16785408)===16785408)&&(k={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:sa},Dt=null,nm(t,i,k),J&&(K=k,J=e.containerInfo,J=(J.nodeType===9?J:J.ownerDocument).__reactViewTransition,J!=null&&(K.count++,K.waitingForViewTransition=!0,K=ki.bind(K),J.finished.then(K,K))),K=(i&62914560)===i?eo-jt():(i&4194048)===i?sm-jt():0,K=xv(k,K),K!==null)){ya=i,e.cancelPendingCommit=K(bm.bind(null,e,t,i,a,l,n,s,f,p,j,D,k,null,S,A)),rl(e,i,s,!j);return}bm(e,t,i,a,l,n,s,f,p,j,D,k)}function gy(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!At(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rl(e,t,a,l){t=rd(e,t),t&=~Pr,t&=~Ul,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-Et(n),s=1<<i;l[i]=-1,n&=~s}a!==0&&sd(e,a,t)}function no(){return(Ee&6)===0?(Ei(0),!1):!0}function Mc(){if(me!==null){if(Ae===0)var e=me.return;else e=me,za=El=null,Gs(e),fn=null,ui=0,e=me;for(;e!==null;)_h(e.alternate,e),e=e.return;me=null}}function Cn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Uy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ya=0,Mc(),Me=e,me=a=Ta(e.current,null),pe=t,Ae=0,Ot=null,ll=!1,bn=Qn(e,t),Ac=!1,wn=Mt=Pr=Ul=nl=Ve=0,bt=ji=null,zc=!1,Ha=rd(e,t),fr(),a}function hm(e,t){ce=null,P.H=Br,t===dn||t===Nr?(t=bf(),Ae=3):t===Ts?(t=bf(),Ae=4):Ae=t===ac?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ot=t,me===null&&(Ve=1,Lr(e,qt(t,e.current)))}function mm(){var e=lt.current;return e===null?!0:(pe&4194048)===pe?ct===null:(pe&62914560)===pe||(pe&536870912)!==0?e===ct:!1}function gm(){var e=P.H;return P.H=Br,e===null?Br:e}function pm(){var e=P.A;return P.A=hy,e}function io(){Ve=4,ll||(pe&4194048)!==pe&&lt.current!==null||(bn=!0),(nl&134217727)===0&&(Ul&134217727)===0||Me===null||rl(Me,pe,Mt,!1)}function kc(e,t,a){var l=Ee;Ee|=2;var n=gm(),i=pm();(Me!==e||pe!==t)&&(ao=null,Cn(e,t)),t=!1;var s=Ve;e:do try{if(Ae!==0&&me!==null){var f=me,p=Ot;switch(Ae){case 8:Mc(),s=6;break e;case 3:case 2:case 9:case 6:lt.current===null&&(t=!0);var j=Ae;if(Ae=0,Ot=null,En(e,f,p,j),a&&bn){s=0;break e}break;default:j=Ae,Ae=0,Ot=null,En(e,f,p,j)}}py(),s=Ve;break}catch(D){hm(e,D)}while(!0);return t&&e.shellSuspendCounter++,za=El=null,Ee=l,P.H=n,P.A=i,me===null&&(Me=null,pe=0,fr()),s}function py(){for(;me!==null;)ym(me)}function yy(e,t){var a=Ee;Ee|=2;var l=gm(),n=pm();Me!==e||pe!==t?(ao=null,to=jt()+500,Cn(e,t)):bn=Qn(e,t);e:do try{if(Ae!==0&&me!==null){t=me;var i=Ot;t:switch(Ae){case 1:Ae=0,Ot=null,En(e,t,i,1);break;case 2:case 9:if(vf(i)){Ae=0,Ot=null,vm(t);break}t=function(){Ae!==2&&Ae!==9||Me!==e||(Ae=7),va(e)},i.then(t,t);break e;case 3:Ae=7;break e;case 4:Ae=5;break e;case 7:vf(i)?(Ae=0,Ot=null,vm(t)):(Ae=0,Ot=null,En(e,t,i,7));break;case 5:var s=null;switch(me.tag){case 26:s=me.memoizedState;case 5:case 27:var f=me;if(s?cg(s):f.stateNode.complete){Ae=0,Ot=null;var p=f.sibling;if(p!==null)me=p;else{var j=f.return;j!==null?(me=j,ro(j)):me=null}break t}}Ae=0,Ot=null,En(e,t,i,5);break;case 6:Ae=0,Ot=null,En(e,t,i,6);break;case 8:Mc(),Ve=6;break e;default:throw Error(u(462))}}vy();break}catch(D){hm(e,D)}while(!0);return za=El=null,P.H=l,P.A=n,Ee=a,me!==null?0:(Me=null,pe=0,fr(),Ve)}function vy(){for(;me!==null&&!_p();)ym(me)}function ym(e){var t=Mh(e.alternate,e,Ha);e.memoizedProps=e.pendingProps,t===null?ro(e):me=t}function vm(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Ch(a,t,t.pendingProps,t.type,void 0,pe);break;case 11:t=Ch(a,t,t.pendingProps,t.type.render,t.ref,pe);break;case 5:Gs(t);var l=t;l===Je&&(de?(vr(l),l.tag===5&&l.stateNode!=null&&(_e=l.stateNode)):(vr(l),de=!0));default:_h(a,t),t=me=of(t,Ha),t=Mh(a,t,Ha)}e.memoizedProps=e.pendingProps,t===null?ro(e):me=t}function En(e,t,a,l){za=El=null,Gs(t),fn=null,ui=0;var n=t.return;try{if(iy(e,n,t,a,pe)){Ve=1,Lr(e,qt(a,e.current)),me=null;return}}catch(i){if(n!==null)throw me=n,i;Ve=1,Lr(e,qt(a,e.current)),me=null;return}t.flags&32768?(de||l===1?e=!0:bn||(pe&536870912)!==0?e=!1:(ll=e=!0,(l===2||l===9||l===3||l===6)&&(l=lt.current,l!==null&&l.tag===13&&(l.flags|=16384))),xm(t,e)):ro(t)}function ro(e){var t=e;do{if((t.flags&32768)!==0){xm(t,ll);return}e=t.return;var a=cy(t.alternate,t,Ha);if(a!==null){me=a;return}if(t=t.sibling,t!==null){me=t;return}me=t=e}while(t!==null);Ve===0&&(Ve=5)}function xm(e,t){do{var a=uy(e.alternate,e);if(a!==null){a.flags&=32767,me=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){me=e;return}me=e=a}while(e!==null);Ve=6,me=null}function bm(e,t,a,l,n,i,s,f,p,j,D,k){e.cancelPendingCommit=null;do oo();while(Ge!==0);if((Ee&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===Me&&(me=Me=null,pe=0),ql=t,Wt=e,ya=a,Oc=n,cm=l,xy(e,t,a,s,f,p,k)}}function xy(e,t,a,l,n,i,s){var f=t.lanes|t.childLanes;if(Dc=f,f|=gs,Kp(e,a,f,l,n,i),Nn=null,(a&335544064)===a?(Rn=X0(e),l=10262):(Rn=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,jy(Zi,function(){return Lc(),null})):(e.callbackNode=null,e.callbackPriority=0),Qr=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=P.T,P.T=null,n=re.p,re.p=2,i=Ee,Ee|=4;try{dy(e,t,a)}finally{Ee=i,re.p=n,P.T=l}}Ge=1,Qr?Sn=Ky(s,e.containerInfo,Rn,_c,Hc,wy,Bc,Lc,by):(_c(),Hc(),Bc())}function by(e){if(Ge!==0){var t=Wt.onRecoverableError;t(e,{componentStack:null})}}function wy(){Ge===3&&(Ge=0,am(ql,Wt),Ge=4)}function _c(){if(Ge===1){Ge=0;var e=Wt,t=ql,a=ya,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=P.T,P.T=null;var n=re.p;re.p=2;var i=Ee;Ee|=4;try{Si=Zr=!1,em(t,e,a),a=$c;var s=$d(e.containerInfo),f=a.focusedElem,p=a.selectionRange;if(s!==f&&f&&f.ownerDocument&&Zd(f.ownerDocument.documentElement,f)){if(p!==null&&us(f)){var j=p.start,D=p.end;if(D===void 0&&(D=j),"selectionStart"in f)f.selectionStart=j,f.selectionEnd=Math.min(D,f.value.length);else{var k=f.ownerDocument||document,S=k&&k.defaultView||window;if(S.getSelection){var A=S.getSelection(),K=f.textContent.length,J=Math.min(p.start,K),ue=p.end===void 0?J:Math.min(p.end,K);!A.extend&&J>ue&&(s=ue,ue=J,J=s);var R=Fd(f,J),b=Fd(f,ue);if(R&&b&&(A.rangeCount!==1||A.anchorNode!==R.node||A.anchorOffset!==R.offset||A.focusNode!==b.node||A.focusOffset!==b.offset)){var E=k.createRange();E.setStart(R.node,R.offset),A.removeAllRanges(),J>ue?(A.addRange(E),A.extend(b.node,b.offset)):(E.setEnd(b.node,b.offset),A.addRange(E))}}}}for(k=[],A=f;A=A.parentNode;)A.nodeType===1&&k.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<k.length;f++){var M=k[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}_n=!!Zc,$c=Zc=null}finally{Ee=i,re.p=n,P.T=l}}e.current=t,Ge=2}}function Hc(){if(Ge===2){Ge=0;var e=Wt,t=ql,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var l=re.p;re.p=2;var n=Ee;Ee|=4;try{Fh(e,t.alternate,t)}finally{Ee=n,re.p=l,P.T=a}}Ge=3}}function Bc(){if(Ge===4||Ge===3){Ge=0;var e=Sn;Sn=null,Hp();var t=Wt,a=ql,l=ya,n=cm,i=(l&335544064)===l?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Ge=5:(Ge=0,ql=Wt=null,wm(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(il=null),Qo(l),a=a.stateNode,Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(Kn,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=P.T,i=re.p,re.p=2,P.T=null;try{for(var s=t.onRecoverableError,f=0;f<n.length;f++){var p=n[f];s(p.value,{componentStack:p.stack})}}finally{P.T=a,re.p=i}}if(n=Nn,s=Rn,Rn=null,n!==null&&(Nn=null,s===null&&(s=[]),e!==null))for(p=0;p<n.length;p++)a=(0,n[p])(s),a!==void 0&&e.finished.finally(a);(ya&3)!==0&&oo(),va(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===lo?Ci++:(Ci=0,lo=t):(Ci=0,lo=null),Ei(0)}}function wm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,oi(t)))}function oo(){return Sn!==null&&(Sn.skipTransition(),Sn=null),_c(),Hc(),Bc(),Lc()}function Lc(){if(Ge!==5)return!1;var e=Wt,t=Dc;Dc=0;var a=Qo(ya),l=P.T,n=re.p;try{re.p=32>a?32:a,P.T=null,a=Oc,Oc=null;var i=Wt,s=ya;if(Ge=0,ql=Wt=null,ya=0,(Ee&6)!==0)throw Error(u(331));var f=Ee;if(Ee|=4,rm(i.current),lm(i,i.current,s,a),Ee=f,Ei(0,!1),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(Kn,i)}catch{}return!0}finally{re.p=n,P.T=l,wm(e,t)}}function Sm(e,t,a){t=qt(a,t),t=tc(e.stateNode,t,2),e=Ja(e,t,2),e!==null&&(Xn(e,2),va(e))}function ze(e,t,a){if(e.tag===3)Sm(e,e,a);else for(;t!==null;){if(t.tag===3){Sm(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(il===null||!il.has(l))){e=qt(a,e),a=vh(2),l=Ja(t,a,2),l!==null&&(xh(a,l,t,e),Xn(l,2),va(l));break}}t=t.return}}function Uc(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new my;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(Ac=!0,n.add(a),e=Sy.bind(null,e,t,a),t.then(e,e))}function Sy(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Me===e&&(pe&a)===a&&((Ve===4||Ve===3&&(pe&62914560)===pe&&300>jt()-eo)&&(Ee&2)===0?Cn(e,0):Pr|=a,wn===pe&&(wn=0)),va(e)}function Nm(e,t){t===0&&(t=od()),e=Rl(e,t),e!==null&&(Xn(e,t),va(e))}function Ny(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Nm(e,a)}function Ry(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(u(314))}l!==null&&l.delete(t),Nm(e,a)}function jy(e,t){return Io(e,t)}var Tn=null,An=null,qc=!1,so=!1,Gc=!1,ol=0;function va(e){e!==An&&e.next===null&&(An===null?Tn=An=e:An=An.next=e),so=!0,qc||(qc=!0,Ey())}function Ei(e,t){if(!Gc&&so){Gc=!0;do for(var a=!1,l=Tn;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var s=l.suspendedLanes,f=l.pingedLanes;i=(1<<31-Et(42|e)+1)-1,i&=n&~(s&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Em(l,i))}else i=pe,i=Pi(l,l===Me?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Qn(l,i)||(a=!0,Em(l,i));l=l.next}while(a);Gc=!1}}function Cy(){Rm()}function Rm(){so=qc=!1;var e=0;ol!==0&&Ly()&&(e=ol);for(var t=jt(),a=null,l=Tn;l!==null;){var n=l.next,i=jm(l,t);i===0?(l.next=null,a===null?Tn=n:a.next=n,n===null&&(An=a)):(a=l,(e!==0||(i&3)!==0)&&(so=!0)),l=n}Ge!==0&&Ge!==5||Ei(e),ol!==0&&(ol=0)}function jm(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-Et(i),f=1<<s,p=n[s];p===-1?((f&a)===0||(f&l)!==0)&&(n[s]=Yp(f,t)):p<=t&&(e.expiredLanes|=f),i&=~f}if(t=Me,a=pe,a=Pi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(Ae===2||Ae===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Vo(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Qn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Vo(l),Qo(a)){case 2:case 8:a=nd;break;case 32:a=Zi;break;case 268435456:a=id;break;default:a=Zi}return l=Cm.bind(null,e),a=Io(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Vo(l),e.callbackPriority=2,e.callbackNode=null,2}function Cm(e,t){if(Ge!==0&&Ge!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(oo()&&e.callbackNode!==a)return null;var l=pe;return l=Pi(e,e===Me?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(dm(e,l,t),jm(e,jt()),e.callbackNode!=null&&e.callbackNode===a?Cm.bind(null,e):null)}function Em(e,t){if(oo())return null;dm(e,t,!0)}function Ey(){qy(function(){(Ee&6)!==0?Io(ld,Cy):Rm()})}function Ic(){if(ol===0){var e=zl;e===0&&(e=$i,$i<<=1,($i&261888)===0&&($i=256)),ol=e}return ol}function Tm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:nr(e)}function Ty(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=Tm((n[pt]||null).action),s=l.submitter;s&&(t=(t=s[pt]||null)?Tm(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var f=new sr("action","action",null,l,n);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ol!==0){var p=new FormData(n,s);$s(a,{pending:!0,data:p,method:n.method,action:i},null,p)}}else typeof i=="function"&&(f.preventDefault(),p=new FormData(n,s),$s(a,{pending:!0,data:p,method:n.method,action:i},i,p))},currentTarget:n}]})}}for(var Vc=0;Vc<ms.length;Vc++){var Yc=ms[Vc],Ay=Yc.toLowerCase(),zy=Yc[0].toUpperCase()+Yc.slice(1);Ft(Ay,"on"+zy)}Ft(Pd,"onAnimationEnd"),Ft(ef,"onAnimationIteration"),Ft(tf,"onAnimationStart"),Ft("dblclick","onDoubleClick"),Ft("focusin","onFocus"),Ft("focusout","onBlur"),Ft(U0,"onTransitionRun"),Ft(q0,"onTransitionStart"),Ft(G0,"onTransitionCancel"),Ft(af,"onTransitionEnd"),$l("onMouseEnter",["mouseout","mouseover"]),$l("onMouseLeave",["mouseout","mouseover"]),$l("onPointerEnter",["pointerout","pointerover"]),$l("onPointerLeave",["pointerout","pointerover"]),wl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wl("onBeforeInput",["compositionend","keypress","textInput","paste"]),wl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ti="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Dy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ti));function Am(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var s=l.length-1;0<=s;s--){var f=l[s],p=f.instance,j=f.currentTarget;if(f=f.listener,p!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=j;try{i(n)}catch(D){dr(D)}n.currentTarget=null,i=p}else for(s=0;s<l.length;s++){if(f=l[s],p=f.instance,j=f.currentTarget,f=f.listener,p!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=j;try{i(n)}catch(D){dr(D)}n.currentTarget=null,i=p}}}}function ge(e,t){var a=t[hd];a===void 0&&(a=t[hd]=new Set);var l=e+"__bubble";a.has(l)||(zm(t,e,2,!1),a.add(l))}function Kc(e,t,a){var l=0;t&&(l|=4),zm(a,e,l,t)}var co="_reactListening"+Math.random().toString(36).slice(2);function Qc(e){if(!e[co]){e[co]=!0,pd.forEach(function(a){a!=="selectionchange"&&(Dy.has(a)||Kc(a,!1,e),Kc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[co]||(t[co]=!0,Kc("selectionchange",!1,t))}}function zm(e,t,a,l){switch(xg(t)){case 2:var n=Nv;break;case 8:n=Rv;break;default:n=fu}a=n.bind(null,t,a,e),n=void 0,!es||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Xc(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var f=l.stateNode.containerInfo;if(f===n)break;if(s===4)for(s=l.return;s!==null;){var p=s.tag;if((p===3||p===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;f!==null;){if(s=bl(f),s===null)return;if(p=s.tag,p===5||p===6||p===26||p===27){l=i=s;continue e}f=f.parentNode}}l=l.return}Ad(function(){var j=i,D=Wo(a),k=[];e:{var S=lf.get(e);if(S!==void 0){var A=sr,K=e;switch(e){case"keypress":if(rr(a)===0)break e;case"keydown":case"keyup":A=g0;break;case"focusin":K="focus",A=ns;break;case"focusout":K="blur",A=ns;break;case"beforeblur":case"afterblur":A=ns;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=Od;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=l0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=b0;break;case Pd:case ef:case tf:A=r0;break;case af:A=S0;break;case"scroll":case"scrollend":A=t0;break;case"wheel":A=R0;break;case"copy":case"cut":case"paste":A=s0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=kd;break;case"submit":A=v0;break;case"toggle":case"beforetoggle":A=C0}var J=(t&4)!==0,ue=!J&&(e==="scroll"||e==="scrollend"),R=J?S!==null?S+"Capture":null:S;J=[];for(var b=j,E;b!==null;){var M=b;if(E=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||E===null||R===null||(M=$n(b,R),M!=null&&J.push(Ai(b,M,E))),ue)break;b=b.return}0<J.length&&(S=new A(S,K,null,a,D),k.push({event:S,listeners:J}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",A&&a!==Jo&&(K=a.relatedTarget||a.fromElement)&&(bl(K)||K[Xl]))break e;(S||A)&&(K=D.window===D?D:(A=D.ownerDocument)?A.defaultView||A.parentWindow:window,S?(A=a.relatedTarget||a.toElement,S=j,A=A?bl(A):null,A!==null&&(ue=h(A),J=A.tag,A!==ue||J!==5&&J!==27&&J!==6)&&(A=null)):(S=null,A=j),S!==A&&(J=Od,M="onMouseLeave",R="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(J=kd,M="onPointerLeave",R="onPointerEnter",b="pointer"),ue=S==null?K:Zn(S),E=A==null?K:Zn(A),K=new J(M,b+"leave",S,a,D),K.target=ue,K.relatedTarget=E,M=null,bl(D)===j&&(J=new J(R,b+"enter",A,a,D),J.target=E,J.relatedTarget=ue,M=J),ue=M,J=S&&A?se(S,A,Oy):null,S!==null&&Dm(k,K,S,J,!1),A!==null&&ue!==null&&Dm(k,ue,A,J,!0)))}e:{if(S=j?Zn(j):window,A=S.nodeName&&S.nodeName.toLowerCase(),A==="select"||A==="input"&&S.type==="file")var Z=Id;else if(qd(S))if(Vd)Z=H0;else{Z=k0;var ye=M0}else A=S.nodeName,!A||A.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?j&&$o(j.elementType)&&(Z=Id):Z=_0;if(Z&&(Z=Z(e,j))){Gd(k,Z,a,D);break e}ye&&ye(e,S,j)}switch(ye=j?Zn(j):window,e){case"focusin":(qd(ye)||ye.contentEditable==="true")&&(an=ye,ds=j,ni=null);break;case"focusout":ni=ds=an=null;break;case"mousedown":fs=!0;break;case"contextmenu":case"mouseup":case"dragend":fs=!1,Jd(k,a,D);break;case"selectionchange":if(L0)break;case"keydown":case"keyup":Jd(k,a,D)}var ee;if(rs)e:{switch(e){case"compositionstart":var ie="onCompositionStart";break e;case"compositionend":ie="onCompositionEnd";break e;case"compositionupdate":ie="onCompositionUpdate";break e}ie=void 0}else tn?Ld(e,a)&&(ie="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(_d&&a.locale!=="ko"&&(tn||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&tn&&(ee=zd()):(Ia=D,ts="value"in Ia?Ia.value:Ia.textContent,tn=!0)),ye=uo(j,ie),0<ye.length&&(ie=new Md(ie,e,null,a,D),k.push({event:ie,listeners:ye}),ee?ie.data=ee:(ee=Ud(a),ee!==null&&(ie.data=ee)))),(ee=T0?A0(e,a):z0(e,a))&&(ie=uo(j,"onBeforeInput"),0<ie.length&&(ye=new Md("onBeforeInput","beforeinput",null,a,D),k.push({event:ye,listeners:ie}),ye.data=ee)),Ty(k,e,j,a,D)}Am(k,t)})}function Ai(e,t,a){return{instance:e,listener:t,currentTarget:a}}function uo(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=$n(e,a),n!=null&&l.unshift(Ai(e,n,i)),n=$n(e,t),n!=null&&l.push(Ai(e,n,i))),e.tag===3)return l;e=e.return}return[]}function Oy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Dm(e,t,a,l,n){for(var i=t._reactName,s=[];a!==null&&a!==l;){var f=a,p=f.alternate,j=f.stateNode;if(f=f.tag,p!==null&&p===l)break;f!==5&&f!==26&&f!==27||j===null||(p=j,n?(j=$n(a,i),j!=null&&s.unshift(Ai(a,j,p))):n||(j=$n(a,i),j!=null&&s.push(Ai(a,j,p)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var My=/\r\n?/g,ky=/\u0000|\uFFFD/g;function Om(e){return(typeof e=="string"?e:""+e).replace(My,`
`).replace(ky,"")}function Mm(e,t){return t=Om(t),Om(e)===t}function De(e,t,a,l,n,i){switch(a){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Wl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Wl(e,""+l);else return;break;case"className":lr(e,"class",l);break;case"tabIndex":lr(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":lr(e,a,l);break;case"style":Ed(e,l,i);return;case"data":if(t!=="object"){lr(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=nr(l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&De(e,t,"name",n.name,n,null),De(e,t,"formEncType",n.formEncType,n,null),De(e,t,"formMethod",n.formMethod,n,null),De(e,t,"formTarget",n.formTarget,n,null)):(De(e,t,"encType",n.encType,n,null),De(e,t,"method",n.method,n,null),De(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=nr(l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=sa);return;case"onScroll":l!=null&&ge("scroll",e);return;case"onScrollEnd":l!=null&&ge("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=nr(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":ge("beforetoggle",e),ge("toggle",e),ar(e,"popover",l);break;case"xlinkActuate":Ra(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ra(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ra(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ra(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ra(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ra(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ar(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Pp.get(a)||a,ar(e,a,l);else return}Re=!0}function Fc(e,t,a,l,n,i){switch(a){case"style":Ed(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof l=="string")Wl(e,l);else if(typeof l=="number"||typeof l=="bigint")Wl(e,""+l);else return;break;case"onScroll":l!=null&&ge("scroll",e);return;case"onScrollEnd":l!=null&&ge("scrollend",e);return;case"onClick":l!=null&&(e.onclick=sa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!yd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),i=a.slice(2,n?a.length-7:void 0),t=e[pt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,n),typeof l=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,l,n);break e}Re=!0,a in e?e[a]=l:l===!0?e.setAttribute(a,""):ar(e,a,l)}return}Re=!0}function rt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:De(e,t,i,s,a,null)}}n&&De(e,t,"srcSet",a.srcSet,a,null),l&&De(e,t,"src",a.src,a,null);return;case"input":ge("invalid",e);var f=i=s=n=null,p=null,j=null;for(l in a)if(a.hasOwnProperty(l)){var D=a[l];if(D!=null)switch(l){case"name":n=D;break;case"type":s=D;break;case"checked":p=D;break;case"defaultChecked":j=D;break;case"value":i=D;break;case"defaultValue":f=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(u(137,t));break;default:De(e,t,l,D,a,null)}}Nd(e,i,f,p,j,s,n,!1);return;case"select":ge("invalid",e),l=s=i=null;for(n in a)if(a.hasOwnProperty(n)&&(f=a[n],f!=null))switch(n){case"value":i=f;break;case"defaultValue":s=f;break;case"multiple":l=f;default:De(e,t,n,f,a,null)}t=i,a=s,e.multiple=!!l,t!=null?Jl(e,!!l,t,!1):a!=null&&Jl(e,!!l,a,!0);return;case"textarea":ge("invalid",e),i=n=l=null;for(s in a)if(a.hasOwnProperty(s)&&(f=a[s],f!=null))switch(s){case"value":l=f;break;case"defaultValue":n=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:De(e,t,s,f,a,null)}jd(e,l,n,i);return;case"option":for(p in a)if(a.hasOwnProperty(p)&&(l=a[p],l!=null))switch(p){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:De(e,t,p,l,a,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(l=0;l<Ti.length;l++)ge(Ti[l],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(l=a[j],l!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:De(e,t,j,l,a,null)}return;default:if($o(t)){for(D in a)a.hasOwnProperty(D)&&(l=a[D],l!==void 0&&Fc(e,t,D,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&De(e,t,f,l,a,null))}var _y={};function Hy(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,s=null,f=null,p=null,j=null,D=null;for(A in a){var k=a[A];if(a.hasOwnProperty(A)&&k!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":p=k;default:l.hasOwnProperty(A)||De(e,t,A,null,l,k)}}for(var S in l){var A=l[S];if(k=a[S],l.hasOwnProperty(S)&&(A!=null||k!=null))switch(S){case"type":A!==k&&(Re=!0),i=A;break;case"name":A!==k&&(Re=!0),n=A;break;case"checked":A!==k&&(Re=!0),j=A;break;case"defaultChecked":A!==k&&(Re=!0),D=A;break;case"value":A!==k&&(Re=!0),s=A;break;case"defaultValue":A!==k&&(Re=!0),f=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(u(137,t));break;default:A!==k&&De(e,t,S,A,l,k)}}Fo(e,s,f,p,j,D,i,n);return;case"select":A=s=f=S=null;for(i in a)if(p=a[i],a.hasOwnProperty(i)&&p!=null)switch(i){case"value":break;case"multiple":A=p;default:l.hasOwnProperty(i)||De(e,t,i,null,l,p)}for(n in l)if(i=l[n],p=a[n],l.hasOwnProperty(n)&&(i!=null||p!=null))switch(n){case"value":i!==p&&(Re=!0),S=i;break;case"defaultValue":i!==p&&(Re=!0),f=i;break;case"multiple":i!==p&&(Re=!0),s=i;default:i!==p&&De(e,t,n,i,l,p)}t=f,a=s,l=A,S!=null?Jl(e,!!a,S,!1):!!l!=!!a&&(t!=null?Jl(e,!!a,t,!0):Jl(e,!!a,a?[]:"",!1));return;case"textarea":A=S=null;for(f in a)if(n=a[f],a.hasOwnProperty(f)&&n!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:De(e,t,f,null,l,n)}for(s in l)if(n=l[s],i=a[s],l.hasOwnProperty(s)&&(n!=null||i!=null))switch(s){case"value":n!==i&&(Re=!0),S=n;break;case"defaultValue":n!==i&&(Re=!0),A=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==i&&De(e,t,s,n,l,i)}Rd(e,S,A);return;case"option":for(var K in a)if(S=a[K],a.hasOwnProperty(K)&&S!=null&&!l.hasOwnProperty(K))switch(K){case"selected":e.selected=!1;break;default:De(e,t,K,null,l,S)}for(p in l)if(S=l[p],A=a[p],l.hasOwnProperty(p)&&S!==A&&(S!=null||A!=null))switch(p){case"selected":S!==A&&(Re=!0),e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:De(e,t,p,S,l,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in a)S=a[J],a.hasOwnProperty(J)&&S!=null&&!l.hasOwnProperty(J)&&De(e,t,J,null,l,S);for(j in l)if(S=l[j],A=a[j],l.hasOwnProperty(j)&&S!==A&&(S!=null||A!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(u(137,t));break;default:De(e,t,j,S,l,A)}return;default:if($o(t)){for(var ue in a)S=a[ue],a.hasOwnProperty(ue)&&S!==void 0&&!l.hasOwnProperty(ue)&&Fc(e,t,ue,void 0,l,S);for(D in l)S=l[D],A=a[D],!l.hasOwnProperty(D)||S===A||S===void 0&&A===void 0||Fc(e,t,D,S,l,A);return}}for(var R in a)S=a[R],a.hasOwnProperty(R)&&S!=null&&!l.hasOwnProperty(R)&&De(e,t,R,null,l,S);for(k in l)S=l[k],A=a[k],!l.hasOwnProperty(k)||S===A||S==null&&A==null||De(e,t,k,S,l,A)}function km(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function By(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,s=n.initiatorType,f=n.duration;if(i&&f&&km(s)){for(s=0,f=n.responseEnd,l+=1;l<a.length;l++){var p=a[l],j=p.startTime;if(j>f)break;var D=p.transferSize,k=p.initiatorType;D&&km(k)&&(p=p.responseEnd,s+=D*(p<f?1:(f-j)/(p-j)))}if(--l,t+=8*(i+s)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zc=null,$c=null;function zi(e){return e.nodeType===9?e:e.ownerDocument}function _m(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bm(e,t,a,l){return a=zi(a).createElement(e),a[tt]=l,a[pt]=t,rt(a,e,t),$e(a),a}function Jc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wc=null;function Ly(){var e=window.event;return e&&e.type==="popstate"?e===Wc?!1:(Wc=e,!0):(Wc=null,!1)}var Pc=typeof setTimeout=="function"?setTimeout:void 0,Uy=typeof clearTimeout=="function"?clearTimeout:void 0,Lm=typeof Promise=="function"?Promise:void 0,Um=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pc,qy=typeof queueMicrotask=="function"?queueMicrotask:typeof Lm<"u"?function(e){return Lm.resolve(null).then(e).catch(Gy)}:Pc;function Gy(e){setTimeout(function(){throw e})}function sl(e){return e==="head"}function qm(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),Hn(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")ou(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ou(a);for(var i=a.firstChild;i;){var s=i.nextSibling,f=i.nodeName;i[Fn]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&ou(e.ownerDocument.body);a=n}while(a);Hn(t)}function Gm(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Im(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var n=l=0;n<t.length;n++){var i=t[n];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Vm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Iy(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function eu(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Iy(t,a,e)}function Vy(e){return e.documentElement.clientHeight}function Yy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ky(e,t,a,l,n,i,s,f,p){var j=t.nodeType===9?t:t.ownerDocument;try{var D=j.startViewTransition({update:function(){var S=j.defaultView,A=S.navigation&&S.navigation.transition,K=j.fonts.status;l();var J=[];if(K==="loaded"&&(Vy(j),j.fonts.status==="loading"&&J.push(j.fonts.ready)),K=J.length,e!==null)for(var ue=e.suspenseyImages,R=0,b=0;b<ue.length;b++){var E=ue[b];if(!E.complete){var M=E.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<S.innerHeight&&M.left<S.innerWidth){if(R+=ug(E),R>mo){J.length=K;break}E=new Promise(Yy.bind(E)),J.push(E)}}}if(0<J.length)return S=Promise.race([Promise.all(J),new Promise(function(Z){return setTimeout(Z,500)})]).then(n,n),(A?Promise.allSettled([A.finished,S]):S).then(i,i);if(n(),A)return A.finished.then(i,i);i()},types:a});j.__reactViewTransition=D;var k=[];return D.ready.then(function(){for(var S=j.documentElement.getAnimations({subtree:!0}),A=0;A<S.length;A++){var K=S[A],J=K.effect,ue=J.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){k.push(K),K=J.getKeyframes();for(var R=ue=void 0,b=!0,E=0;E<K.length;E++){var M=K[E],Z=M.width;if(ue===void 0)ue=Z;else if(ue!==Z){b=!1;break}if(Z=M.height,R===void 0)R=Z;else if(R!==Z){b=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}b&&ue!==void 0&&R!==void 0&&(J.setKeyframes(K),b=getComputedStyle(J.target,J.pseudoElement),b.width!==ue||b.height!==R)&&(b=K[0],b.width=ue,b.height=R,b=K[K.length-1],b.width=ue,b.height=R,J.setKeyframes(K))}}s()},function(S){j.__reactViewTransition===D&&(j.__reactViewTransition=null);try{if(typeof S=="object"&&S!==null)switch(S.name){case"InvalidStateError":(S.message==="View transition was skipped because document visibility state is hidden."||S.message==="Skipping view transition because document visibility state has become hidden."||S.message==="Skipping view transition because viewport size changed."||S.message==="Transition was aborted because of invalid state")&&(S=null)}S!==null&&p(S)}finally{l(),n(),s()}}),D.finished.finally(function(){for(var S=0;S<k.length;S++)k[S].cancel();j.__reactViewTransition===D&&(j.__reactViewTransition=null),f()}),D}catch{return l(),n(),s(),null}}function Gl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Gl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:q({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Gl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var i=a[n].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(a[n])}return l},Gl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ym(e){return{name:e,group:new Gl("group",e),imagePair:new Gl("image-pair",e),old:new Gl("old",e),new:new Gl("new",e)}}function _t(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}_t.prototype.addEventListener=function(e,t,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Qm(i,e,t,a)===-1){var s=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(p){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,p):t.handleEvent(p)}),l!==null&&(n=s.removeEventListener.bind(s,e,t,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=zn(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:n}),g(this._fragmentFiber.child,!1,Qy,e,f,l)}this._eventListeners=i}};function Qy(e,t,a,l){return H(e).addEventListener(t,a,l),!1}_t.prototype.removeEventListener=function(e,t,a){var l=this._eventListeners;if(l!==null&&(t=Qm(l,e,t,a),t!==-1)){var n=l[t];a=n.attachedListener;var i=n.cleanup;n=zn(n.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Xy,e,a,n),l.splice(t,1),i!==null&&i()}};function Xy(e,t,a,l){return H(e).removeEventListener(t,a,l),!1}function zn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Km(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Qm(e,t,a,l){if(e.length===0)return-1;l=Km(l);for(var n=0;n<e.length;n++){var i=e[n];if(i.type===t&&i.listener===a&&Km(i.optionsOrUseCapture)===l)return n}return-1}_t.prototype.dispatchEvent=function(e){var t=T(this._fragmentFiber);if(t===null)return!0;t=H(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var i=a[n];l.addEventListener(i.type,i.attachedListener,zn(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),a)for(n=0;n<a.length;n++)i=a[n],l.removeEventListener(i.type,i.attachedListener,zn(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},_t.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Xm,e,void 0,void 0)};function Xm(e,t){return e.tag===6?!1:(e=H(e),iv(e,t))}_t.prototype.focusLast=function(e){var t=[];g(this._fragmentFiber.child,!0,tu,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Xm(t[a],e);a--);};function tu(e,t){return t.push(e),!1}_t.prototype.blur=function(){var e=T(this._fragmentFiber);e!==null&&(e=H(e),e=zi(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Fy,e,void 0,void 0))};function Fy(e,t){return e.tag===6?!1:(e=H(e),e===t||e.contains(t)?(t.blur(),!0):!1)}_t.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Zy,e,void 0,void 0)};function Zy(e,t){return e.tag===6||(e=H(e),t.observe(e)),!1}_t.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),g(this._fragmentFiber.child,!1,$y,e,void 0,void 0);for(var a=t=0;a<Pt.length;a++){var l=Pt[a];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Pt[t++]=l}Pt.length=t}};function $y(e,t){return e.tag===6||(e=H(e),t.unobserve(e)),!1}var Pt=[],au=!1;function Jy(e,t,a){Pt.push({fragmentInstance:e,observer:t,instance:a}),au||(au=!0,rv(function(){au=!1;var l=Pt;Pt=[];for(var n=0;n<l.length;n++){var i=l[n];i.observer.unobserve(i.instance)}}))}_t.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Wy,e,void 0,void 0),e};function Wy(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=H(e),t.push.apply(t,e.getClientRects());return!1}_t.prototype.getRootNode=function(e){var t=T(this._fragmentFiber);return t===null?this:H(t).getRootNode(e)},_t.prototype.compareDocumentPosition=function(e){var t=T(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,tu,a,void 0,void 0);var l=H(t);if(a.length===0){if(a=l,L(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=l=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=B(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=H(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=H(a[0]),n=H(a[a.length-1]);var i=L(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),f=n.compareDocumentPosition(e),p=s&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&n===e||p||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Py(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Py(e,t,a,l,n){var i=bl(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;e:{for(i=t,t=T(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=se(a,i,ne),t===null?t=!1:(g(t,!0,G,i,a),i=V,V=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=se(l,i,ne),t===null?t=!1:(g(t,!0,Y,i,l),i=V,Q=V=null,t=i!==null)),t):!1}function Fm(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}_t.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];g(this._fragmentFiber.child,!1,tu,t,void 0,void 0);var a=e!==!1;if(t.length===0){var l=B(this._fragmentFiber);if(l=a?l[1]||l[0]||T(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=H(l),Fm(e,a);return}if(l=H(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=a?t.length-1:0;l!==(a?-1:t.length);){var n=t[l];n.tag===6?(n=H(n),Fm(n,a)):H(n).scrollIntoView(e),l+=a?-1:1}};function ev(e,t){return e=H(e),Zm(e,t),!1}function Zm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $m(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.addEventListener(n.type,n.attachedListener,zn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var s=0,f=0;f<Pt.length;f++){var p=Pt[f];(p.fragmentInstance!==t||p.observer!==i||p.instance!==e)&&(Pt[s++]=p)}Pt.length=s,i.observe(e)}),Zm(e,t))}function tv(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.removeEventListener(n.type,n.attachedListener,zn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?Jy(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function lu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":lu(a),tr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function av(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Fn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function lv(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Kt(e.nextSibling),e===null))return null;return e}function Jm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Kt(e.nextSibling),e===null))return null;return e}function nu(e){return e.data==="$?"||e.data==="$~"}function iu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function nv(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var ru=null;function Wm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Kt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function iv(e,t){function a(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return l}function rv(e){Um(function(){Um(function(t){return e(t)})})}function eg(e,t,a){switch(t=zi(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function tg(e,t,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&De(e,t,l,null,_y,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===sa&&(e.onclick=null),tr(e)}function ou(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);tr(e)}var Qt=new Map,ag=new Set;function Di(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ba=re.d;re.d={f:ov,r:sv,D:cv,C:uv,L:dv,m:fv,X:mv,S:hv,M:gv};function ov(){var e=Ba.f(),t=no();return e||t}function sv(e){var t=Fl(e);t!==null&&t.tag===5&&t.type==="form"?nh(t):Ba.r(e)}var Dn=typeof document>"u"?null:document;function lg(e,t,a){var l=Dn;if(l&&typeof t=="string"&&t){var n=Lt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),ag.has(n)||(ag.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),rt(t,"link",e),$e(t),l.head.appendChild(t)))}}function cv(e){Ba.D(e),lg("dns-prefetch",e,null)}function uv(e,t){Ba.C(e,t),lg("preconnect",e,t)}function dv(e,t,a){Ba.L(e,t,a);var l=Dn;if(l&&e&&t){var n='link[rel="preload"][as="'+Lt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Lt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Lt(a.imageSizes)+'"]')):n+='[href="'+Lt(e)+'"]';var i=n;switch(t){case"style":i=On(e);break;case"script":i=Mn(e)}if(!(Qt.has(i)||(e=q({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Qt.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Oi(i))||t==="script"&&l.querySelector(Mi(i))))){var s=l.createElement("link");rt(s,"link",e),t==="style"&&(s[er]=!0,s.onload=s.onerror=function(){gd(s)}),$e(s),l.head.appendChild(s)}}}function fv(e,t){Ba.m(e,t);var a=Dn;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Lt(l)+'"][href="'+Lt(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Mn(e)}if(!Qt.has(i)&&(e=q({rel:"modulepreload",href:e},t),Qt.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Mi(i)))return}l=a.createElement("link"),rt(l,"link",e),$e(l),a.head.appendChild(l)}}}function hv(e,t,a){Ba.S(e,t,a);var l=Dn;if(l&&e){var n=Zl(l).hoistableStyles,i=On(e);t=t||"default";var s=n.get(i);if(!s){var f={loading:0,preload:null};if(s=l.querySelector(Oi(i)))f.loading=5;else{e=q({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Qt.get(i))&&su(e,a);var p=s=l.createElement("link");$e(p),rt(p,"link",e),p._p=new Promise(function(j,D){p.onload=j,p.onerror=D}),p.addEventListener("load",function(){f.loading|=1}),p.addEventListener("error",function(){f.loading|=2}),f.loading|=4,fo(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:f},n.set(i,s)}}}function mv(e,t){Ba.X(e,t);var a=Dn;if(a&&e){var l=Zl(a).hoistableScripts,n=Mn(e),i=l.get(n);i||(i=a.querySelector(Mi(n)),i||(e=q({src:e,async:!0},t),(t=Qt.get(n))&&cu(e,t),i=a.createElement("script"),$e(i),rt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function gv(e,t){Ba.M(e,t);var a=Dn;if(a&&e){var l=Zl(a).hoistableScripts,n=Mn(e),i=l.get(n);i||(i=a.querySelector(Mi(n)),i||(e=q({src:e,async:!0,type:"module"},t),(t=Qt.get(n))&&cu(e,t),i=a.createElement("script"),$e(i),rt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function ng(e,t,a,l){var n=(n=Ua.current)?Di(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=On(a.href),t=Zl(n).hoistableStyles,l=t.get(a),l||(l={type:"style",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=On(a.href);var i=Zl(n).hoistableStyles,s=i.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=n.querySelector(Oi(e)))?i._p||(s.instance=i,s.state.loading=5):(i=Qt.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Qt.set(e,i)),pv(n,e,i,s.state))),t&&l===null)throw Error(u(528,""));return s}if(t&&l!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Mn(a),t=Zl(n).hoistableScripts,l=t.get(a),l||(l={type:"script",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function On(e){return'href="'+Lt(e)+'"'}function Oi(e){return'link[rel="stylesheet"]['+e+"]"}function ig(e){return q({},e,{"data-precedence":e.precedence,precedence:null})}function pv(e,t,a,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[er]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[er]=!0,t.onload=t.onerror=gd.bind(null,t),rt(t,"link",a),$e(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Mn(e){return'[src="'+Lt(e)+'"]'}function Mi(e){return"script[async]"+e}function rg(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Lt(a.href)+'"]');if(l)return t.instance=l,$e(l),l;var n=q({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),$e(l),rt(l,"style",n),fo(l,a.precedence,e),t.instance=l;case"stylesheet":n=On(a.href);var i=e.querySelector(Oi(n));if(i)return t.state.loading|=4,t.instance=i,$e(i),i;l=ig(a),(n=Qt.get(n))&&su(l,n),i=(e.ownerDocument||e).createElement("link"),$e(i);var s=i;return s._p=new Promise(function(f,p){s.onload=f,s.onerror=p}),rt(i,"link",l),t.state.loading|=4,fo(i,a.precedence,e),t.instance=i;case"script":return i=Mn(a.src),(n=e.querySelector(Mi(i)))?(t.instance=n,$e(n),n):(l=a,(n=Qt.get(i))&&(l=q({},a),cu(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),$e(n),rt(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,fo(l,a.precedence,e));return t.instance}function fo(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,s=0;s<l.length;s++){var f=l[s];if(f.dataset.precedence===t)i=f;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function su(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function cu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ho=null;function og(e,t,a){if(ho===null){var l=new Map,n=ho=new Map;n.set(a,l)}else n=ho,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[Fn]||i[tt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var f=l.get(s);f?f.push(i):l.set(s,[i])}}return l}function uu(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function yv(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function sg(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function cg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ug(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function dg(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=ug(t),e.suspenseyImages.push(t)),e=bv.bind(e),t.decode().then(e,e))}function vv(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=On(l.href),i=t.querySelector(Oi(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ki.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,$e(i);return}i=t.ownerDocument||t,l=ig(l),(n=Qt.get(n))&&su(l,n),i=i.createElement("link"),$e(i);var s=i;s._p=new Promise(function(f,p){s.onload=f,s.onerror=p}),rt(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ki.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var mo=0;function xv(e,t){return e.stylesheets&&e.count===0&&po(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&po(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&mo===0&&(mo=62500*By());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&po(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>mo?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function fg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)po(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ki(){this.count--,fg(this)}function bv(){this.imgCount--,fg(this)}var go=null;function po(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,go=new Map,t.forEach(wv,e),go=null,ki.call(e))}function wv(e,t){if(!(t.state.loading&4)){var a=go.get(e);if(a)var l=a.get(null);else{a=new Map,go.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var s=n[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),l=s)}l&&a.set(null,l)}n=t.instance,s=n.getAttribute("data-precedence"),i=a.get(s)||l,i===l&&a.set(null,n),a.set(s,n),this.count++,l=ki.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var kn={$$typeof:Le,Provider:null,Consumer:null,_currentValue:Sa,_currentValue2:Sa,_threadCount:0};function Sv(e,t,a,l,n,i,s,f,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Yo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yo(0),this.hiddenUpdates=Yo(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function hg(e,t,a,l,n,i,s,f,p,j,D,k){return e=new Sv(e,t,a,s,p,j,D,k,f),t=1,i===!0&&(t|=24),i=yt(3,null,null,t),e.current=i,i.stateNode=e,t=js(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},As(i),e}function mg(e){return e?(e=rn,e):rn}function gg(e,t,a,l,n,i){n=mg(n),l.context===null?l.context=n:l.pendingContext=n,l=$a(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Ja(e,l,t),a!==null&&(wt(a,e,t),di(a,e,t))}function pg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function du(e,t){pg(e,t),(e=e.alternate)&&pg(e,t)}function yg(e){if(e.tag===13||e.tag===31){var t=Rl(e,67108864);t!==null&&wt(t,e,67108864),du(e,67108864)}}function vg(e){if(e.tag===13||e.tag===31){var t=kt();t=Ko(t);var a=Rl(e,t);a!==null&&wt(a,e,t),du(e,t)}}var _n=!0;function Nv(e,t,a,l){var n=P.T;P.T=null;var i=re.p;try{re.p=2,fu(e,t,a,l)}finally{re.p=i,P.T=n}}function Rv(e,t,a,l){var n=P.T;P.T=null;var i=re.p;try{re.p=8,fu(e,t,a,l)}finally{re.p=i,P.T=n}}function fu(e,t,a,l){if(_n){var n=hu(l);if(n===null)Xc(e,t,l,yo,a),bg(e,l);else if(Cv(n,e,t,a,l))l.stopPropagation();else if(bg(e,l),t&4&&-1<jv.indexOf(e)){for(;n!==null;){var i=Fl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=xl(i.pendingLanes);if(s!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;s;){var p=1<<31-Et(s);f.entanglements[1]|=p,s&=~p}va(i),(Ee&6)===0&&(to=jt()+500,Ei(0))}}break;case 31:case 13:f=Rl(i,2),f!==null&&wt(f,i,2),no(),du(i,2)}if(i=hu(l),i===null&&Xc(e,t,l,yo,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Xc(e,t,l,null,a)}}function hu(e){return e=Wo(e),mu(e)}var yo=null;function mu(e){if(yo=null,e=bl(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=y(t),e!==null)return e;e=null}else if(a===31){if(e=x(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return yo=e,null}function xg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bp()){case ld:return 2;case nd:return 8;case Zi:case Lp:return 32;case id:return 268435456;default:return 32}default:return 32}}var gu=!1,cl=null,ul=null,dl=null,_i=new Map,Hi=new Map,fl=[],jv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bg(e,t){switch(e){case"focusin":case"focusout":cl=null;break;case"dragenter":case"dragleave":ul=null;break;case"mouseover":case"mouseout":dl=null;break;case"pointerover":case"pointerout":_i.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hi.delete(t.pointerId)}}function Bi(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=Fl(t),t!==null&&yg(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function Cv(e,t,a,l,n){switch(t){case"focusin":return cl=Bi(cl,e,t,a,l,n),!0;case"dragenter":return ul=Bi(ul,e,t,a,l,n),!0;case"mouseover":return dl=Bi(dl,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return _i.set(i,Bi(_i.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Hi.set(i,Bi(Hi.get(i)||null,e,t,a,l,n)),!0}return!1}function wg(e){var t=bl(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=y(a),t!==null){e.blockedOn=t,fd(e.priority,function(){vg(a)});return}}else if(t===31){if(t=x(a),t!==null){e.blockedOn=t,fd(e.priority,function(){vg(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function vo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=hu(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Jo=l,a.target.dispatchEvent(l),Jo=null}else return t=Fl(a),t!==null&&yg(t),e.blockedOn=a,!1;t.shift()}return!0}function Sg(e,t,a){vo(e)&&a.delete(t)}function Ev(){gu=!1,cl!==null&&vo(cl)&&(cl=null),ul!==null&&vo(ul)&&(ul=null),dl!==null&&vo(dl)&&(dl=null),_i.forEach(Sg),Hi.forEach(Sg)}function xo(e,t){e.blockedOn===t&&(e.blockedOn=null,gu||(gu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ev)))}var bo=null;function Ng(e){bo!==e&&(bo=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){bo===e&&(bo=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(mu(l||a)===null)continue;break}var i=Fl(a);i!==null&&(e.splice(t,3),t-=3,$s(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Hn(e){function t(p){return xo(p,e)}cl!==null&&xo(cl,e),ul!==null&&xo(ul,e),dl!==null&&xo(dl,e),_i.forEach(t),Hi.forEach(t);for(var a=0;a<fl.length;a++){var l=fl[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<fl.length&&(a=fl[0],a.blockedOn===null);)wg(a),a.blockedOn===null&&fl.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],s=n[pt]||null;if(typeof i=="function")s||Ng(a);else if(s){var f=null;if(i&&i.hasAttribute("formAction")){if(n=i,s=i[pt]||null)f=s.formAction;else if(mu(n)!==null)continue}else f=s.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),Ng(a)}}}function Rg(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return n=s})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function pu(e){this._internalRoot=e}wo.prototype.render=pu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,l=kt();gg(a,l,e,t,null,null)},wo.prototype.unmount=pu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;gg(e.current,2,null,e,null,null),no(),t[Xl]=null}};function wo(e){this._internalRoot=e}wo.prototype.unstable_scheduleHydration=function(e){if(e){var t=dd();e={blockedOn:null,target:e,priority:t};for(var a=0;a<fl.length&&t!==0&&t<fl[a].priority;a++);fl.splice(a,0,e),a===0&&wg(e)}};var jg=c.version;if(jg!=="19.3.1")throw Error(u(527,jg,"19.3.1"));re.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=z(t),e=e!==null?C(e):null,e=e===null?null:e.stateNode,e};var Tv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var So=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!So.isDisabled&&So.supportsFiber)try{Kn=So.inject(Tv),Ct=So}catch{}}return Ui.createRoot=function(e,t){if(!m(e))throw Error(u(299));var a=!1,l="",n=mh,i=gh,s=ph;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=hg(e,1,!1,null,null,a,l,null,n,i,s,Rg),e[Xl]=t.current,Qc(e),new pu(t)},Ui.hydrateRoot=function(e,t,a){if(!m(e))throw Error(u(299));var l=!1,n="",i=mh,s=gh,f=ph,p=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(p=a.formState)),t=hg(e,1,!0,t,a??null,l,n,p,i,s,f,Rg),t.context=mg(null),a=t.current,l=kt(),l=Ko(l),n=$a(l),n.callback=null,Ja(a,n,l),a=l,t.current.lanes=a,Xn(t,a),va(t),e[Xl]=t.current,Qc(e),new wo(t)},Ui.version="19.3.1",Ui}var _g;function Lv(){if(_g)return xu.exports;_g=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),xu.exports=Bv(),xu.exports}var Uv=Lv();/**
 * react-router v7.18.7
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Ao=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,Pg=/^[\\/]{2}/;function qv(o,c){return c+o.replace(/\\/g,"/")}var Hg="popstate";function Bg(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Gv(o={}){function c(u,m){var z;let h=(z=m.state)==null?void 0:z.masked,{pathname:y,search:x,hash:N}=h||u.location;return _u("",{pathname:y,search:x,hash:N},m.state&&m.state.usr||null,m.state&&m.state.key||"default",h?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function d(u,m){return typeof m=="string"?m:Yl(m)}return Vv(c,d,null,o)}function qe(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function Xt(o,c){if(!o){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Iv(){return Math.random().toString(36).substring(2,10)}function Lg(o,c){return{usr:o.state,key:o.key,idx:c,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function _u(o,c,d=null,u,m){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof c=="string"?qn(c):c,state:d,key:c&&c.key||u||Iv(),mask:m}}function Yl({pathname:o="/",search:c="",hash:d=""}){return c&&c!=="?"&&(o+=c.charAt(0)==="?"?c:"?"+c),d&&d!=="#"&&(o+=d.charAt(0)==="#"?d:"#"+d),o}function qn(o){let c={};if(o){let d=o.indexOf("#");d>=0&&(c.hash=o.substring(d),o=o.substring(0,d));let u=o.indexOf("?");u>=0&&(c.search=o.substring(u),o=o.substring(0,u)),o&&(c.pathname=o)}return c}function Vv(o,c,d,u={}){let{window:m=document.defaultView,v5Compat:h=!1}=u,y=m.history,x="POP",N=null,z=C();z==null&&(z=0,y.replaceState({...y.state,idx:z},""));function C(){return(y.state||{idx:null}).idx}function g(){x="POP";let H=C(),V=H==null?null:H-z;z=H,N&&N({action:x,location:_.location,delta:V})}function T(H,V){x="PUSH";let Q=Bg(H)?H:_u(_.location,H,V);z=C()+1;let G=Lg(Q,z),Y=_.createHref(Q.mask||Q);try{y.pushState(G,"",Y)}catch(ne){if(ne instanceof DOMException&&ne.name==="DataCloneError")throw ne;m.location.assign(Y)}h&&N&&N({action:x,location:_.location,delta:1})}function L(H,V){x="REPLACE";let Q=Bg(H)?H:_u(_.location,H,V);z=C();let G=Lg(Q,z),Y=_.createHref(Q.mask||Q);y.replaceState(G,"",Y),h&&N&&N({action:x,location:_.location,delta:0})}function B(H){return Yv(m,H)}let _={get action(){return x},get location(){return o(m,y)},listen(H){if(N)throw new Error("A history only accepts one active listener");return m.addEventListener(Hg,g),N=H,()=>{m.removeEventListener(Hg,g),N=null}},createHref(H){return c(m,H)},createURL:B,encodeLocation(H){let V=B(H);return{pathname:V.pathname,search:V.search,hash:V.hash}},push:T,replace:L,go(H){return y.go(H)}};return _}function Yv(o,c,d=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),qe(u,"No window.location.(origin|href) available to create URL");let m=typeof c=="string"?c:Yl(c);return m=m.replace(/ $/,"%20"),!d&&Pg.test(m)&&(m=u+m),new URL(m,u)}var Hu=new URL("http://localhost");function Vu(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),Hu)}catch{return Hu}}function Nu(o,c){return o.origin===c.origin&&(o.origin!=="null"||o.protocol===c.protocol&&o.host===c.host)}function ep(o,c){if(o.startsWith("//"))return!0;let d=c.protocol.toLowerCase();return o.toLowerCase().startsWith(d)?c.host===""||o.slice(d.length).startsWith("//"):!1}function tp(o){let c=o.replace(/[\t\n\r]/g,""),d=0;for(;c.charCodeAt(d)<=32;)d++;if(c=c.slice(d),!Ao.test(c))return;let u;try{u=new URL(o,Hu)}catch{return}if(!ep(o,u))throw new Error("External navigation is not allowed")}function Yu(o,c,d,u){let m=null;try{m=o==null?null:new URL(o,d)}catch{}let h=new URL(c,d),y=m!=null&&!Nu(m,d),x=!Nu(h,d);if(u==="reject"){if(y||x)throw new Error("External navigation is not allowed")}else if(x&&(m==null||!ep(o,m)||!Nu(m,h)))throw new Error("External navigation is not allowed")}function ap(o,c,d="/"){return Kv(o,c,d,!1)}function Kv(o,c,d,u,m){let h=typeof c=="string"?qn(c):c,y=La(h.pathname||"/",d);if(y==null)return null;let x=Qv(o),N=null,z=lx(y);for(let C=0;N==null&&C<x.length;++C)N=ax(x[C],z,u);return N}function Qv(o){let c=lp(o);return Xv(c),c}function lp(o,c=[],d=[],u="",m=!1){let h=(y,x,N=m,z)=>{let C={relativePath:z===void 0?y.path||"":z,caseSensitive:y.caseSensitive===!0,childrenIndex:x,route:y};if(C.relativePath.startsWith("/")){if(!C.relativePath.startsWith(u)&&N)return;qe(C.relativePath.startsWith(u),`Absolute route path "${C.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),C.relativePath=C.relativePath.slice(u.length)}let g=aa([u,C.relativePath]),T=d.concat(C);y.children&&y.children.length>0&&(qe(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),lp(y.children,c,T,g,N)),!(y.path==null&&!y.index)&&c.push({path:g,score:ex(g,y.index),routesMeta:T.map((L,B)=>{let[_,H]=rp(L.relativePath,L.caseSensitive,B===T.length-1);return{...L,matcher:_,compiledParams:H}})})};return o.forEach((y,x)=>{var N;if(y.path===""||!((N=y.path)!=null&&N.includes("?")))h(y,x);else for(let z of np(y.path))h(y,x,!0,z)}),c}function np(o){let c=o.split("/");if(c.length===0)return[];let[d,...u]=c,m=d.endsWith("?"),h=d.replace(/\?$/,"");if(u.length===0)return m?[h,""]:[h];let y=np(u.join("/")),x=[];return x.push(...y.map(N=>N===""?h:[h,N].join("/"))),m&&x.push(...y),x.map(N=>o.startsWith("/")&&N===""?"/":N)}function Xv(o){o.sort((c,d)=>c.score!==d.score?d.score-c.score:tx(c.routesMeta.map(u=>u.childrenIndex),d.routesMeta.map(u=>u.childrenIndex)))}var Fv=/^:[\w-]+$/,Zv=3,$v=2,Jv=1,Wv=10,Pv=-2,Ug=o=>o==="*";function ex(o,c){let d=o.split("/"),u=d.length;return d.some(Ug)&&(u+=Pv),c&&(u+=$v),d.filter(m=>!Ug(m)).reduce((m,h)=>m+(Fv.test(h)?Zv:h===""?Jv:Wv),u)}function tx(o,c){return o.length===c.length&&o.slice(0,-1).every((u,m)=>u===c[m])?o[o.length-1]-c[c.length-1]:0}function ax(o,c,d=!1){let{routesMeta:u}=o,m={},h="/",y=[];for(let x=0;x<u.length;++x){let N=u[x],z=x===u.length-1,C=h==="/"?c:c.slice(h.length)||"/",g={path:N.relativePath,caseSensitive:N.caseSensitive,end:z},T=N.matcher&&N.compiledParams?ip(g,C,N.matcher,N.compiledParams):Co(g,C),L=N.route;if(!T&&z&&d&&!u[u.length-1].route.index&&(T=Co({path:N.relativePath,caseSensitive:N.caseSensitive,end:!1},C)),!T)return null;Object.assign(m,T.params),y.push({params:m,pathname:aa([h,T.pathname]),pathnameBase:rx(aa([h,T.pathnameBase])),route:L}),T.pathnameBase!=="/"&&(h=aa([h,T.pathnameBase]))}return y}var qg=12;function Co(o,c){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:d}=o,u=0;for(let y=d.indexOf("?");y!==-1;y=d.indexOf("?",y+1))if(++u>qg)throw new Error(`Path pattern ${JSON.stringify(d)} exceeds the limit of ${qg} optional segments.`);let[m,h]=rp(d,o.caseSensitive,o.end);return ip(o,c,m,h)}function ip(o,c,d,u){let m=c.match(d);if(!m)return null;let h=m[0],y=Ln(h,1),x=m.slice(1);return{params:u.reduce((z,{paramName:C,isOptional:g},T)=>{if(C==="*"){let B=x[T]||"";y=Ln(h.slice(0,h.length-B.length),1)}const L=x[T];return g&&!L?z[C]=void 0:z[C]=(L||"").replace(/%2F/g,"/"),z},{}),pathname:h,pathnameBase:y,pattern:o}}function rp(o,c=!1,d=!0){Xt(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],m="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,x,N,z,C)=>{if(u.push({paramName:x,isOptional:N!=null}),N){let g=C.charAt(z+y.length);return g&&g!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),m+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):d?m+="\\/*$":o!==""&&o!=="/"&&(m+="(?:(?=\\/|$))"),[new RegExp(m,c?void 0:"i"),u]}function lx(o){try{return o.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return Xt(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),o}}function La(o,c){if(c==="/")return o;if(!o.toLowerCase().startsWith(c.toLowerCase()))return null;let d=c.endsWith("/")?c.length-1:c.length,u=o.charAt(d);return u&&u!=="/"?null:o.slice(d)||"/"}function nx(o,c="/"){let{pathname:d,search:u="",hash:m=""}=typeof o=="string"?qn(o):o,h;return d?(d=op(d),d.startsWith("/")||d.startsWith("\\")?h=Gg(d.substring(1),"/"):h=Gg(d,c)):h=c,{pathname:h,search:ox(u),hash:sx(m)}}function Gg(o,c){let d=Ln(c).split("/");return o.split("/").forEach(m=>{m===".."?d.length>1&&d.pop():m!=="."&&d.push(m)}),d.length>1?d.join("/"):"/"}function Ru(o,c,d,u){return`Cannot include a '${o}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ix(o){return o.filter((c,d)=>d===0||c.route.path&&c.route.path.length>0)}function Ku(o){let c=ix(o);return c.map((d,u)=>u===c.length-1?d.pathname:d.pathnameBase)}function zo(o,c,d,u=!1){let m;typeof o=="string"?m=qn(o):(m={...o},qe(!m.pathname||!m.pathname.includes("?"),Ru("?","pathname","search",m)),qe(!m.pathname||!m.pathname.includes("#"),Ru("#","pathname","hash",m)),qe(!m.search||!m.search.includes("#"),Ru("#","search","hash",m)));let h=o===""||m.pathname==="",y=h?"/":m.pathname,x;if(y==null)x=d;else{let g=c.length-1;if(!u&&y.startsWith("..")){let T=y.split("/");for(;T[0]==="..";)T.shift(),g-=1;m.pathname=T.join("/")}x=g>=0?c[g]:"/"}let N=nx(m,x),z=y&&y!=="/"&&y.endsWith("/"),C=(h||y===".")&&d.endsWith("/");return!N.pathname.endsWith("/")&&(z||C)&&(N.pathname+="/"),N}var op=o=>o.replace(/[\\/]{2,}/g,"/"),aa=o=>op(o.join("/"));function Ln(o,c=0){let d=o.length;for(;d>c&&o.charCodeAt(d-1)===47;)d--;return d===o.length?o:o.slice(0,d)}var rx=o=>Ln(o).replace(/^\/*/,"/"),ox=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,sx=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,cx=class{constructor(o,c,d,u=!1){this.status=o,this.statusText=c||"",this.internal=u,d instanceof Error?(this.data=d.toString(),this.error=d):this.data=d}};function ux(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function dx(o){let c=o.map(d=>d.route.path).filter(Boolean);return aa(c)||"/"}var sp=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function cp(o,c){let d=o;if(typeof d!="string"||!Ao.test(d))return{absoluteURL:void 0,isExternal:!1,to:d};let u=d,m=!1;if(sp)try{let h=new URL(window.location.href),y=Pg.test(d)?new URL(qv(d,h.protocol)):new URL(d),x=La(y.pathname,c);y.origin===h.origin&&x!=null?d=x+y.search+y.hash:m=!0}catch{Xt(!1,`<Link to="${d}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:m,to:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var up=["POST","PUT","PATCH","DELETE"];new Set(up);var fx=["GET",...up];new Set(fx);var hx=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function mx(o){try{return hx.includes(new URL(o).protocol)}catch{return!1}}var Gn=v.createContext(null);Gn.displayName="DataRouter";var Do=v.createContext(null);Do.displayName="DataRouterState";var dp=v.createContext(!1);function gx(){return v.useContext(dp)}var fp=v.createContext({isTransitioning:!1});fp.displayName="ViewTransition";var px=v.createContext(new Map);px.displayName="Fetchers";var yx=v.createContext(null);yx.displayName="Await";var Bt=v.createContext(null);Bt.displayName="Navigation";var Yi=v.createContext(null);Yi.displayName="Location";var la=v.createContext({outlet:null,matches:[],isDataRoute:!1});la.displayName="Route";var Qu=v.createContext(null);Qu.displayName="RouteError";var hp="REACT_ROUTER_ERROR",vx="REDIRECT",xx="ROUTE_ERROR_RESPONSE";function bx(o){if(o.startsWith(`${hp}:${vx}:{`))try{let c=JSON.parse(o.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch{}}function wx(o){if(o.startsWith(`${hp}:${xx}:{`))try{let c=JSON.parse(o.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new cx(c.status,c.statusText,c.data)}catch{}}function Sx(o,{relative:c}={}){qe(In(),"useHref() may be used only in the context of a <Router> component.");let{basename:d,navigator:u}=v.useContext(Bt),{hash:m,pathname:h,search:y}=Ki(o,{relative:c}),x=h;return d!=="/"&&(x=h==="/"?d:aa([d,h])),u.createHref({pathname:x,search:y,hash:m})}function In(){return v.useContext(Yi)!=null}function Nt(){return qe(In(),"useLocation() may be used only in the context of a <Router> component."),v.useContext(Yi).location}var mp="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function gp(o){v.useContext(Bt).static||v.useLayoutEffect(o)}function Xu(){let{isDataRoute:o}=v.useContext(la);return o?_x():Nx()}function Nx(){qe(In(),"useNavigate() may be used only in the context of a <Router> component.");let o=v.useContext(Gn),{basename:c,navigator:d}=v.useContext(Bt),{matches:u}=v.useContext(la),{pathname:m}=Nt(),h=JSON.stringify(Ku(u)),y=v.useRef(!1);return gp(()=>{y.current=!0}),v.useCallback((N,z={})=>{if(Xt(y.current,mp),!y.current)return;if(typeof N=="number"){d.go(N);return}let C=zo(N,JSON.parse(h),m,z.relative==="path");o==null&&c!=="/"&&(C.pathname=C.pathname==="/"?c:aa([c,C.pathname])),Yu(typeof N=="string"?N:Yl(N),d.createHref(C),Vu(d),"reject"),(z.replace?d.replace:d.push)(C,z.state,z)},[c,d,h,m,o])}v.createContext(null);function pp(){let{matches:o}=v.useContext(la),c=o[o.length-1];return(c==null?void 0:c.params)??{}}function Ki(o,{relative:c}={}){let{matches:d}=v.useContext(la),{pathname:u}=Nt(),m=JSON.stringify(Ku(d));return v.useMemo(()=>zo(o,JSON.parse(m),u,c==="path"),[o,m,u,c])}function Rx(o,c){return yp(o,c)}function yp(o,c,d){var H;qe(In(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=v.useContext(Bt),{matches:m}=v.useContext(la),h=m[m.length-1],y=h?h.params:{},x=h?h.pathname:"/",N=h?h.pathnameBase:"/",z=h&&h.route;{let V=z&&z.path||"";xp(x,!z||V.endsWith("*")||V.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${x}" (under <Route path="${V}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${V}"> to <Route path="${V==="/"?"*":`${V}/*`}">.`)}let C=Nt(),g;if(c){let V=typeof c=="string"?qn(c):c;qe(N==="/"||((H=V.pathname)==null?void 0:H.startsWith(N)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${N}" but pathname "${V.pathname}" was given in the \`location\` prop.`),g=V}else g=C;let T=g.pathname||"/",L=T;if(N!=="/"){let V=N.replace(/^\//,"").split("/");L="/"+T.replace(/^\//,"").split("/").slice(V.length).join("/")}let B=d&&d.state.matches.length?d.state.matches.map(V=>Object.assign(V,{route:d.manifest[V.route.id]||V.route})):ap(o,{pathname:L});Xt(z||B!=null,`No routes matched location "${g.pathname}${g.search}${g.hash}" `),Xt(B==null||B[B.length-1].route.element!==void 0||B[B.length-1].route.Component!==void 0||B[B.length-1].route.lazy!==void 0,`Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=Ax(B&&B.map(V=>Object.assign({},V,{params:Object.assign({},y,V.params),pathname:aa([N,u.encodeLocation?u.encodeLocation(V.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:V.pathname]),pathnameBase:V.pathnameBase==="/"?N:aa([N,u.encodeLocation?u.encodeLocation(V.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:V.pathnameBase])})),m,d);return c&&_?v.createElement(Yi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...g},navigationType:"POP"}},_):_}function jx(){let o=kx(),c=ux(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),d=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",m={padding:"0.5rem",backgroundColor:u},h={padding:"2px 4px",backgroundColor:u},y=null;return console.error("Error handled by React Router default ErrorBoundary:",o),y=v.createElement(v.Fragment,null,v.createElement("p",null,"💿 Hey developer 👋"),v.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",v.createElement("code",{style:h},"ErrorBoundary")," or"," ",v.createElement("code",{style:h},"errorElement")," prop on your route.")),v.createElement(v.Fragment,null,v.createElement("h2",null,"Unexpected Application Error!"),v.createElement("h3",{style:{fontStyle:"italic"}},c),d?v.createElement("pre",{style:m},d):null,y)}var Cx=v.createElement(jx,null),vp=class extends v.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,c){return c.location!==o.location||c.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:c.error,location:c.location,revalidation:o.revalidation||c.revalidation}}componentDidCatch(o,c){this.props.onError?this.props.onError(o,c):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const d=wx(o.digest);d&&(o=d)}let c=o!==void 0?v.createElement(la.Provider,{value:this.props.routeContext},v.createElement(Qu.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?v.createElement(Ex,{error:o},c):c}};vp.contextType=dp;var ju=new WeakMap;function Ex({children:o,error:c}){let{basename:d,navigator:u}=v.useContext(Bt);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let m=bx(c.digest);if(m){let h=ju.get(c);if(h)throw h;let y=cp(m.location,d),x=y.absoluteURL||y.to;if(Yu(m.location,x,Vu(u),"allow-explicit"),mx(x))throw new Error("Invalid redirect location");if(sp&&!ju.get(c))if(y.isExternal||m.reloadDocument)window.location.href=x;else{const N=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(y.to,{replace:m.replace}));throw ju.set(c,N),N}return v.createElement("meta",{httpEquiv:"refresh",content:`0;url=${x}`})}}return o}function Tx({routeContext:o,match:c,children:d}){let u=v.useContext(Gn);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),v.createElement(la.Provider,{value:o},d)}function Ax(o,c=[],d){let u=d==null?void 0:d.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(c.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let m=o,h=u==null?void 0:u.errors;if(h!=null){let C=m.findIndex(g=>g.route.id&&(h==null?void 0:h[g.route.id])!==void 0);qe(C>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`),m=m.slice(0,Math.min(m.length,C+1))}let y=!1,x=-1;if(d&&u){y=u.renderFallback;for(let C=0;C<m.length;C++){let g=m[C];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(x=C),g.route.id){let{loaderData:T,errors:L}=u,B=g.route.loader&&!T.hasOwnProperty(g.route.id)&&(!L||L[g.route.id]===void 0);if(g.route.lazy||B){d.isStatic&&(y=!0),x>=0?m=m.slice(0,x+1):m=[m[0]];break}}}}let N=d==null?void 0:d.onError,z=u&&N?(C,g)=>{var T,L;N(C,{location:u.location,params:((L=(T=u.matches)==null?void 0:T[0])==null?void 0:L.params)??{},pattern:dx(u.matches),errorInfo:g})}:void 0;return m.reduceRight((C,g,T)=>{let L,B=!1,_=null,H=null;u&&(L=h&&g.route.id?h[g.route.id]:void 0,_=g.route.errorElement||Cx,y&&(x<0&&T===0?(xp("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),B=!0,H=null):x===T&&(B=!0,H=g.route.hydrateFallbackElement||null)));let V=c.concat(m.slice(0,T+1)),Q=()=>{let G;return L?G=_:B?G=H:g.route.Component?G=v.createElement(g.route.Component,null):g.route.element?G=g.route.element:G=C,v.createElement(Tx,{match:g,routeContext:{outlet:C,matches:V,isDataRoute:u!=null},children:G})};return u&&(g.route.ErrorBoundary||g.route.errorElement||T===0)?v.createElement(vp,{location:u.location,revalidation:u.revalidation,component:_,error:L,children:Q(),routeContext:{outlet:null,matches:V,isDataRoute:!0},onError:z}):Q()},null)}function Fu(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function zx(o){let c=v.useContext(Gn);return qe(c,Fu(o)),c}function Dx(o){let c=v.useContext(Do);return qe(c,Fu(o)),c}function Ox(o){let c=v.useContext(la);return qe(c,Fu(o)),c}function Zu(o){let c=Ox(o),d=c.matches[c.matches.length-1];return qe(d.route.id,`${o} can only be used on routes that contain a unique "id"`),d.route.id}function Mx(){return Zu("useRouteId")}function kx(){var u;let o=v.useContext(Qu),c=Dx("useRouteError"),d=Zu("useRouteError");return o!==void 0?o:(u=c.errors)==null?void 0:u[d]}function _x(){let{router:o}=zx("useNavigate"),c=Zu("useNavigate"),d=v.useRef(!1);return gp(()=>{d.current=!0}),v.useCallback(async(m,h={})=>{Xt(d.current,mp),d.current&&(typeof m=="number"?await o.navigate(m):await o.navigate(m,{fromRouteId:c,...h}))},[o,c])}var Ig={};function xp(o,c,d){!c&&!Ig[o]&&(Ig[o]=!0,Xt(!1,d))}v.memo(Hx);function Hx({routes:o,manifest:c,future:d,state:u,isStatic:m,onError:h}){return yp(o,void 0,{manifest:c,state:u,isStatic:m,onError:h})}function Bx({to:o,replace:c,state:d,relative:u}){qe(In(),"<Navigate> may be used only in the context of a <Router> component.");let{static:m,navigator:h}=v.useContext(Bt);Xt(!m,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:y}=v.useContext(la),{pathname:x}=Nt(),N=Xu(),z=zo(o,Ku(y),x,u==="path");Yu(typeof o=="string"?o:Yl(o),h.createHref(z),Vu(h),"reject");let C=JSON.stringify(z);return v.useEffect(()=>{N(JSON.parse(C),{replace:c,state:d,relative:u})},[N,C,u,c,d]),null}function St(o){qe(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Lx({basename:o="/",children:c=null,location:d,navigationType:u="POP",navigator:m,static:h=!1,useTransitions:y}){qe(!In(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let x=o.replace(/^\/*/,"/"),N=v.useMemo(()=>({basename:x,navigator:m,static:h,useTransitions:y,future:{}}),[x,m,h,y]);typeof d=="string"&&(d=qn(d));let{pathname:z="/",search:C="",hash:g="",state:T=null,key:L="default",mask:B}=d,_=v.useMemo(()=>{let H=La(z,x);return H==null?null:{location:{pathname:H,search:C,hash:g,state:T,key:L,mask:B},navigationType:u}},[x,z,C,g,T,L,u,B]);return Xt(_!=null,`<Router basename="${x}"> is not able to match the URL "${z}${C}${g}" because it does not start with the basename, so the <Router> won't render anything.`),_==null?null:v.createElement(Bt.Provider,{value:N},v.createElement(Yi.Provider,{children:c,value:_}))}function Ux({children:o,location:c}){return Rx(Bu(o),c)}function Bu(o,c=[]){let d=[];return v.Children.forEach(o,(u,m)=>{if(!v.isValidElement(u))return;let h=[...c,m];if(u.type===v.Fragment){d.push.apply(d,Bu(u.props.children,h));return}qe(u.type===St,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),qe(!u.props.index||!u.props.children,"An index route cannot have child routes.");let y={id:u.props.id||h.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(y.children=Bu(u.props.children,h)),d.push(y)}),d}var Ro="get",jo="application/x-www-form-urlencoded";function Oo(o){return typeof HTMLElement<"u"&&o instanceof HTMLElement}function qx(o){return Oo(o)&&o.tagName.toLowerCase()==="button"}function Gx(o){return Oo(o)&&o.tagName.toLowerCase()==="form"}function Ix(o){return Oo(o)&&o.tagName.toLowerCase()==="input"}function Vx(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Yx(o,c){return o.button===0&&(!c||c==="_self")&&!Vx(o)}function Lu(o=""){return new URLSearchParams(typeof o=="string"||Array.isArray(o)||o instanceof URLSearchParams?o:Object.keys(o).reduce((c,d)=>{let u=o[d];return c.concat(Array.isArray(u)?u.map(m=>[d,m]):[[d,u]])},[]))}function Kx(o,c){let d=Lu(o);return c&&c.forEach((u,m)=>{d.has(m)||c.getAll(m).forEach(h=>{d.append(m,h)})}),d}var No=null;function Qx(){if(No===null)try{new FormData(document.createElement("form"),0),No=!1}catch{No=!0}return No}var Xx=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Cu(o){return o!=null&&!Xx.has(o)?(Xt(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${jo}"`),null):o}function Fx(o,c){let d,u,m,h,y;if(Gx(o)){let x=o.getAttribute("action");u=x?La(x,c):null,d=o.getAttribute("method")||Ro,m=Cu(o.getAttribute("enctype"))||jo,h=new FormData(o)}else if(qx(o)||Ix(o)&&(o.type==="submit"||o.type==="image")){let x=o.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let N=o.getAttribute("formaction")||x.getAttribute("action");if(u=N?La(N,c):null,d=o.getAttribute("formmethod")||x.getAttribute("method")||Ro,m=Cu(o.getAttribute("formenctype"))||Cu(x.getAttribute("enctype"))||jo,h=new FormData(x,o),!Qx()){let{name:z,type:C,value:g}=o;if(C==="image"){let T=z?`${z}.`:"";h.append(`${T}x`,"0"),h.append(`${T}y`,"0")}else z&&h.append(z,g)}}else{if(Oo(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');d=Ro,u=null,m=jo,y=o}return h&&m==="text/plain"&&(y=h,h=void 0),{action:u,method:d.toLowerCase(),encType:m,formData:h,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function $u(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function bp(o,c,d,u){let m=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return d?m.pathname.endsWith("/")?m.pathname=`${m.pathname}_.${u}`:m.pathname=`${m.pathname}.${u}`:m.pathname==="/"?m.pathname=`_root.${u}`:c&&La(m.pathname,c)==="/"?m.pathname=`${Ln(c)}/_root.${u}`:m.pathname=`${Ln(m.pathname)}.${u}`,m}async function Zx(o,c){if(o.id in c)return c[o.id];try{let d=await import(o.module);return c[o.id]=d,d}catch(d){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(d),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function $x(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function Jx(o,c,d){let u=await Promise.all(o.map(async m=>{let h=c.routes[m.route.id];if(h){let y=await Zx(h,d);return y.links?y.links():[]}return[]}));return tb(u.flat(1).filter($x).filter(m=>m.rel==="stylesheet"||m.rel==="preload").map(m=>m.rel==="stylesheet"?{...m,rel:"prefetch",as:"style"}:{...m,rel:"prefetch"}))}function Vg(o,c,d,u,m,h){let y=(N,z)=>d[z]?N.route.id!==d[z].route.id:!0,x=(N,z)=>{var C;return d[z].pathname!==N.pathname||((C=d[z].route.path)==null?void 0:C.endsWith("*"))&&d[z].params["*"]!==N.params["*"]};return h==="assets"?c.filter((N,z)=>y(N,z)||x(N,z)):h==="data"?c.filter((N,z)=>{var g;let C=u.routes[N.route.id];if(!C||!C.hasLoader)return!1;if(y(N,z)||x(N,z))return!0;if(N.route.shouldRevalidate){let T=N.route.shouldRevalidate({currentUrl:new URL(m.pathname+m.search+m.hash,window.origin),currentParams:((g=d[0])==null?void 0:g.params)||{},nextUrl:new URL(o,window.origin),nextParams:N.params,defaultShouldRevalidate:!0});if(typeof T=="boolean")return T}return!0}):[]}function Wx(o,c,{includeHydrateFallback:d}={}){return Px(o.map(u=>{let m=c.routes[u.route.id];if(!m)return[];let h=[m.module];return m.clientActionModule&&(h=h.concat(m.clientActionModule)),m.clientLoaderModule&&(h=h.concat(m.clientLoaderModule)),d&&m.hydrateFallbackModule&&(h=h.concat(m.hydrateFallbackModule)),m.imports&&(h=h.concat(m.imports)),h}).flat(1))}function Px(o){return[...new Set(o)]}function eb(o){let c={},d=Object.keys(o).sort();for(let u of d)c[u]=o[u];return c}function tb(o,c){let d=new Set;return new Set(c),o.reduce((u,m)=>{let h=JSON.stringify(eb(m));return d.has(h)||(d.add(h),u.push({key:h,link:m})),u},[])}function Ju(){let o=v.useContext(Gn);return $u(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function ab(){let o=v.useContext(Do);return $u(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var Wu=v.createContext(void 0);Wu.displayName="FrameworkContext";function Mo(){let o=v.useContext(Wu);return $u(o,"You must render this element inside a <HydratedRouter> element"),o}function lb(o,c){let d=v.useContext(Wu),[u,m]=v.useState(!1),[h,y]=v.useState(!1),{onFocus:x,onBlur:N,onMouseEnter:z,onMouseLeave:C,onTouchStart:g}=c,T=v.useRef(null);v.useEffect(()=>{if(o==="render"&&y(!0),o==="viewport"){let _=V=>{V.forEach(Q=>{y(Q.isIntersecting)})},H=new IntersectionObserver(_,{threshold:.5});return T.current&&H.observe(T.current),()=>{H.disconnect()}}},[o]),v.useEffect(()=>{if(u){let _=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(_)}}},[u]);let L=()=>{m(!0)},B=()=>{m(!1),y(!1)};return d?o!=="intent"?[h,T,{}]:[h,T,{onFocus:qi(x,L),onBlur:qi(N,B),onMouseEnter:qi(z,L),onMouseLeave:qi(C,B),onTouchStart:qi(g,L)}]:[!1,T,{}]}function qi(o,c){return d=>{o&&o(d),d.defaultPrevented||c(d)}}function nb({page:o,...c}){let d=gx(),{nonce:u}=Mo(),{router:m}=Ju(),h=v.useMemo(()=>ap(m.routes,o,m.basename),[m.routes,o,m.basename]);return h?(c.nonce==null&&u&&(c={...c,nonce:u}),d?v.createElement(rb,{page:o,matches:h,...c}):v.createElement(ob,{page:o,matches:h,...c})):null}function ib(o){let{manifest:c,routeModules:d}=Mo(),[u,m]=v.useState([]);return v.useEffect(()=>{let h=!1;return Jx(o,c,d).then(y=>{h||m(y)}),()=>{h=!0}},[o,c,d]),u}function rb({page:o,matches:c,...d}){let u=Nt(),{future:m}=Mo(),{basename:h}=Ju(),y=v.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let x=bp(o,h,m.v8_trailingSlashAwareDataRequests,"rsc"),N=!1,z=[];for(let C of c)typeof C.route.shouldRevalidate=="function"?N=!0:z.push(C.route.id);return N&&z.length>0&&x.searchParams.set("_routes",z.join(",")),[x.pathname+x.search]},[h,m.v8_trailingSlashAwareDataRequests,o,u,c]);return v.createElement(v.Fragment,null,y.map(x=>v.createElement("link",{key:x,rel:"prefetch",as:"fetch",href:x,...d})))}function ob({page:o,matches:c,...d}){let u=Nt(),{future:m,manifest:h,routeModules:y}=Mo(),{basename:x}=Ju(),{loaderData:N,matches:z}=ab(),C=v.useMemo(()=>Vg(o,c,z,h,u,"data"),[o,c,z,h,u]),g=v.useMemo(()=>Vg(o,c,z,h,u,"assets"),[o,c,z,h,u]),T=v.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let _=new Set,H=!1;if(c.forEach(Q=>{var Y;let G=h.routes[Q.route.id];!G||!G.hasLoader||(!C.some(ne=>ne.route.id===Q.route.id)&&Q.route.id in N&&((Y=y[Q.route.id])!=null&&Y.shouldRevalidate)||G.hasClientLoader?H=!0:_.add(Q.route.id))}),_.size===0)return[];let V=bp(o,x,m.v8_trailingSlashAwareDataRequests,"data");return H&&_.size>0&&V.searchParams.set("_routes",c.filter(Q=>_.has(Q.route.id)).map(Q=>Q.route.id).join(",")),[V.pathname+V.search]},[x,m.v8_trailingSlashAwareDataRequests,N,u,h,C,c,o,y]),L=v.useMemo(()=>Wx(g,h),[g,h]),B=ib(g);return v.createElement(v.Fragment,null,T.map(_=>v.createElement("link",{key:_,rel:"prefetch",as:"fetch",href:_,...d})),L.map(_=>v.createElement("link",{key:_,rel:"modulepreload",href:_,...d})),B.map(({key:_,link:H})=>v.createElement("link",{key:_,nonce:d.nonce,...H,crossOrigin:H.crossOrigin??d.crossOrigin})))}function sb(...o){return c=>{o.forEach(d=>{typeof d=="function"?d(c):d!=null&&(d.current=c)})}}var cb=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{cb&&(window.__reactRouterVersion="7.18.7")}catch{}function ub({basename:o,children:c,useTransitions:d,window:u}){let m=v.useRef();m.current==null&&(m.current=Gv({window:u,v5Compat:!0}));let h=m.current,[y,x]=v.useState({action:h.action,location:h.location}),N=v.useCallback(z=>{d===!1?x(z):v.startTransition(()=>x(z))},[d]);return v.useLayoutEffect(()=>h.listen(N),[h,N]),v.createElement(Lx,{basename:o,children:c,location:y.location,navigationType:y.action,navigator:h,useTransitions:d})}var le=v.forwardRef(function({onClick:c,discover:d="render",prefetch:u="none",relative:m,reloadDocument:h,replace:y,mask:x,state:N,target:z,to:C,preventScrollReset:g,viewTransition:T,defaultShouldRevalidate:L,...B},_){let{basename:H,navigator:V,useTransitions:Q}=v.useContext(Bt),G=typeof C=="string"&&Ao.test(C),Y=cp(C,H);C=Y.to;let ne=Sx(C,{relative:m}),se=Nt(),q=null;if(x){let O=zo(x,[],se.mask?se.mask.pathname:"/",!0);H!=="/"&&(O.pathname=O.pathname==="/"?H:aa([H,O.pathname])),q=V.createHref(O)}let[X,F,W]=lb(u,B),xe=mb(C,{replace:y,mask:x,state:N,target:z,preventScrollReset:g,relative:m,viewTransition:T,defaultShouldRevalidate:L,useTransitions:Q});function fe(O){c&&c(O),O.defaultPrevented||xe(O)}let Be=!(Y.isExternal||h),gt=(Be?q:void 0)||Y.absoluteURL||ne;tp(gt);let Le=v.createElement("a",{...B,...W,href:gt,onClick:Be?fe:c,ref:sb(_,F),target:z,"data-discover":!G&&d==="render"?"true":void 0});return X&&!G?v.createElement(v.Fragment,null,Le,v.createElement(nb,{page:ne})):Le});le.displayName="Link";var db=v.forwardRef(function({"aria-current":c="page",caseSensitive:d=!1,className:u="",end:m=!1,style:h,to:y,viewTransition:x,children:N,...z},C){let g=Ki(y,{relative:z.relative}),T=Nt(),L=v.useContext(Do),{navigator:B,basename:_}=v.useContext(Bt),H=L!=null&&bb(g)&&x===!0,V=B.encodeLocation?B.encodeLocation(g).pathname:g.pathname,Q=T.pathname,G=L&&L.navigation&&L.navigation.location?L.navigation.location.pathname:null;d||(Q=Q.toLowerCase(),G=G?G.toLowerCase():null,V=V.toLowerCase()),G&&_&&(G=La(G,_)||G);const Y=V!=="/"&&V.endsWith("/")?V.length-1:V.length;let ne=Q===V||!m&&Q.startsWith(V)&&Q.charAt(Y)==="/",se=G!=null&&(G===V||!m&&G.startsWith(V)&&G.charAt(V.length)==="/"),q={isActive:ne,isPending:se,isTransitioning:H},X=ne?c:void 0,F;typeof u=="function"?F=u(q):F=[u,ne?"active":null,se?"pending":null,H?"transitioning":null].filter(Boolean).join(" ");let W=typeof h=="function"?h(q):h;return v.createElement(le,{...z,"aria-current":X,className:F,ref:C,style:W,to:y,viewTransition:x},typeof N=="function"?N(q):N)});db.displayName="NavLink";var fb=v.forwardRef(({discover:o="render",fetcherKey:c,navigate:d,reloadDocument:u,replace:m,state:h,method:y=Ro,action:x,onSubmit:N,relative:z,preventScrollReset:C,viewTransition:g,defaultShouldRevalidate:T,...L},B)=>{let{useTransitions:_}=v.useContext(Bt),H=vb(),V=xb(x,{relative:z}),Q=y.toLowerCase()==="get"?"get":"post",G=typeof x=="string"&&Ao.test(x),Y=ne=>{if(N&&N(ne),ne.defaultPrevented)return;ne.preventDefault();let se=ne.nativeEvent.submitter,q=(se==null?void 0:se.getAttribute("formmethod"))||y,X=()=>H(se||ne.currentTarget,{fetcherKey:c,method:q,navigate:d,replace:m,state:h,relative:z,preventScrollReset:C,viewTransition:g,defaultShouldRevalidate:T});_&&d!==!1?v.startTransition(()=>X()):X()};return v.createElement("form",{ref:B,method:Q,action:V,onSubmit:u?N:Y,...L,"data-discover":!G&&o==="render"?"true":void 0})});fb.displayName="Form";function hb(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function wp(o){let c=v.useContext(Gn);return qe(c,hb(o)),c}function mb(o,{target:c,replace:d,mask:u,state:m,preventScrollReset:h,relative:y,viewTransition:x,defaultShouldRevalidate:N,useTransitions:z}={}){let C=Xu(),g=Nt(),T=Ki(o,{relative:y});return v.useCallback(L=>{if(Yx(L,c)){L.preventDefault();let B=d!==void 0?d:Yl(g)===Yl(T),_=()=>C(o,{replace:B,mask:u,state:m,preventScrollReset:h,relative:y,viewTransition:x,defaultShouldRevalidate:N});z?v.startTransition(()=>_()):_()}},[g,C,T,d,u,m,c,o,h,y,x,N,z])}function gb(o){Xt(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=v.useRef(Lu(o)),d=v.useRef(!1),u=Nt(),m=v.useMemo(()=>Kx(u.search,d.current?null:c.current),[u.search]),h=Xu(),y=v.useCallback((x,N)=>{const z=Lu(typeof x=="function"?x(new URLSearchParams(m)):x);d.current=!0,h("?"+z,N)},[h,m]);return[m,y]}var pb=0,yb=()=>`__${String(++pb)}__`;function vb(){let{router:o}=wp("useSubmit"),{basename:c}=v.useContext(Bt),d=Mx(),u=o.fetch,m=o.navigate;return v.useCallback(async(h,y={})=>{let{action:x,method:N,encType:z,formData:C,body:g}=Fx(h,c);if(y.navigate===!1){let T=y.fetcherKey||yb();await u(T,d,y.action||x,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:C,body:g,formMethod:y.method||N,formEncType:y.encType||z,flushSync:y.flushSync})}else await m(y.action||x,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:C,body:g,formMethod:y.method||N,formEncType:y.encType||z,replace:y.replace,state:y.state,fromRouteId:d,flushSync:y.flushSync,viewTransition:y.viewTransition})},[u,m,c,d])}function xb(o,{relative:c}={}){let{basename:d}=v.useContext(Bt),u=v.useContext(la);qe(u,"useFormAction must be used inside a RouteContext");let[m]=u.matches.slice(-1),h={...Ki(o||".",{relative:c})},y=Nt();if(o==null){h.search=y.search;let N=new URLSearchParams(h.search),z=N.getAll("index");if(z.some(g=>g==="")){N.delete("index"),z.filter(T=>T).forEach(T=>N.append("index",T));let g=N.toString();h.search=g?`?${g}`:""}}(!o||o===".")&&m.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),d!=="/"&&(h.pathname=h.pathname==="/"?d:aa([d,h.pathname]));let x=Yl(h);return tp(x),x}function bb(o,{relative:c}={}){let d=v.useContext(fp);qe(d!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=wp("useViewTransitionState"),m=Ki(o,{relative:c});if(!d.isTransitioning)return!1;let h=La(d.currentLocation.pathname,u)||d.currentLocation.pathname,y=La(d.nextLocation.pathname,u)||d.nextLocation.pathname;return Co(m.pathname,y)!=null||Co(m.pathname,h)!=null}const wb="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",Sb=({onComplete:o})=>{const[c,d]=v.useState("visible");if(v.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){const x=window.setTimeout(()=>{d("done"),o==null||o()},150);return()=>window.clearTimeout(x)}const h=window.setTimeout(()=>{d("leaving")},550),y=window.setTimeout(()=>{d("done"),o==null||o()},1200);return()=>{window.clearTimeout(h),window.clearTimeout(y)}},[o]),c==="done")return null;const u=c==="leaving";return r.jsx("div",{role:"status","aria-label":"Loading Wedding Car Rental Ranchi","aria-live":"polite",onClick:()=>{d("leaving"),window.setTimeout(()=>{d("done"),o==null||o()},250)},style:{position:"fixed",inset:0,zIndex:9999,backgroundColor:"#152a16",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",userSelect:"none",transform:u?"translateY(-100%)":"translateY(0)",opacity:u?.92:1,transition:"transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease",pointerEvents:u?"none":"auto"},children:r.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"20px",padding:"24px",transform:u?"translateY(-24px) scale(0.96)":"translateY(0) scale(1)",opacity:u?0:1,transition:"transform 0.45s ease, opacity 0.35s ease"},children:[r.jsx("img",{src:wb,alt:"Wedding Car Rental Ranchi",style:{width:"min(360px, 78vw)",height:"auto",display:"block"}}),r.jsx("span",{style:{width:"72px",height:"2px",backgroundColor:"#c2a05b",display:"block",transformOrigin:"center",transform:u?"scaleX(0)":"scaleX(1)",transition:"transform 0.45s ease"}})]})})};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Sp=(...o)=>o.filter((c,d,u)=>!!c&&c.trim()!==""&&u.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=v.forwardRef(({color:o="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:u,className:m="",children:h,iconNode:y,...x},N)=>v.createElement("svg",{ref:N,...Rb,width:c,height:c,stroke:o,strokeWidth:u?Number(d)*24/Number(c):d,className:Sp("lucide",m),...x},[...y.map(([z,C])=>v.createElement(z,C)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=(o,c)=>{const d=v.forwardRef(({className:u,...m},h)=>v.createElement(jb,{ref:h,iconNode:c,className:Sp(`lucide-${Nb(o)}`,u),...m}));return d.displayName=`${o}`,d};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Eb=ve("ArrowRight",Cb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],Np=ve("Award",Tb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],zb=ve("Calculator",Ab);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Uu=ve("Camera",Db);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],Mb=ve("Car",Ob);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Vl=ve("Check",kb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Hb=ve("ChevronDown",_b);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Eu=ve("ChevronLeft",Bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Ii=ve("ChevronRight",Lb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],qb=ve("CircleCheck",Ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Rp=ve("Clock",Gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Vb=ve("Copy",Ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],Kb=ve("Facebook",Yb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],Xb=ve("Film",Qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],qu=ve("Flower2",Fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["line",{x1:"3",x2:"15",y1:"22",y2:"22",key:"xegly4"}],["line",{x1:"4",x2:"14",y1:"9",y2:"9",key:"xcnuvu"}],["path",{d:"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18",key:"16j0yd"}],["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",key:"7cu91f"}]],$b=ve("Fuel",Zb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]],Wb=ve("Images",Jb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],e1=ve("Instagram",Pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],ko=ve("Mail",t1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Pu=ve("MapPin",a1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],_o=ve("MessageCircle",l1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],i1=ve("Navigation",n1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],jp=ve("Pause",r1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],Eo=ve("Phone",o1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Gu=ve("Play",s1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],u1=ve("RotateCcw",c1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],To=ve("Search",d1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ed=ve("ShieldCheck",f1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],m1=ve("SkipBack",h1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],p1=ve("SkipForward",g1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],v1=ve("SlidersHorizontal",y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Cp=ve("Sparkles",x1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],w1=ve("Star",b1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],Ep=ve("UserCheck",S1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ba=ve("X",N1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],j1=ve("Youtube",R1),C1="919835000000";function Vn(o,c){const d=c&&c.trim().length>0?c.trim():"[Date]",u=`Hi, I'd like to check availability for the ${o} for my wedding in Ranchi on ${d}`;return`https://wa.me/${C1}?text=${encodeURIComponent(u)}`}const Ht={since:"2002",title:"Operating in Ranchi Since 2002",weddingsServed:"1,400+ Royal Baraats & Vidaais",venues:["Kanke Road","Morabadi","Radisson Blu","Chanakya BNR"],summary:"Two decades of white-glove wedding transport curated specifically for Ranchi families, hotel porte-cochères, and heritage baraat routes across Jharkhand."},Un={arrivalWindow:"30–45 minutes",title:"On-Time Muhurat & Standby Backup Guarantee",description:"Every reserved vehicle arrives 30–45 minutes before your scheduled muhurat or pickup time, freshly detailed and fuelled. During peak lagan dates, we maintain a standby luxury backup vehicle in Ranchi so an unexpected delay, traffic snag, or mechanical check never disrupts your ceremony."},Bn={primary:"Ranchi City",outstation:["Jamshedpur","Dhanbad","Hazaribagh","Bokaro","Deoghar"],terms:"Base packages include local Ranchi city limits (Kanke Road, Morabadi, Bariatu, Doranda, Lalpur, and Hinoo). Outstation weddings to Jamshedpur, Dhanbad, Hazaribagh, Bokaro, and Deoghar incur transparent highway per-km charges, NHAI tolls, state/parking permits, and driver overnight allowance quoted in advance. Heritage vintage cars travel to outstation venues strictly via flatbed carrier."},Vi=[{id:"booking-deposit",question:"How far in advance should I book, and what is the deposit policy?",answer:"For peak Jharkhand lagan seasons (November–February and April–May), we recommend reserving flagship models like the Rolls-Royce Ghost or 1923 Silver Ghost 60–90 days in advance. A 30% booking deposit locks your vehicle and muhurat slot; the remaining 70% is payable 48 hours before dispatch (or on-site prior to departure for approved bookings). We accept UPI, NEFT/RTGS bank transfer, and cash."},{id:"overtime-delays",question:"How are baraat, pheras, or vidaai delays billed?",answer:"We understand Indian wedding schedules shift organically. A 20-minute grace period is always extended beyond your base 8-hour (luxury) or 6-hour (vintage) window. Additional time is billed transparently per extra hour at the vehicle’s listed overtime rate (typically ₹4,000–₹14,000/hr depending on the model) plus extra kilometres only if you exceed the included distance allowance."},{id:"decoration-rules",question:"What floral decoration is included, and can we bring our own florist?",answer:"Every booking includes curated fresh floral bonnet styling and satin ribbons matched to your chosen vehicle. You are welcome to hire your wedding florist at zero extra surcharge provided they follow our paint-safe mounting rules: only soft cotton/satin ties, florist foam collars, or padded suction mounts are permitted. Harsh adhesive tape, cellophane glue, metal wire, or wet dye-bleeding garlands are strictly prohibited on luxury and vintage lacquer."},{id:"cancellation-rescheduling",question:"What is your cancellation and wedding-date rescheduling policy?",answer:"Cancellations made 30 or more days before the event receive a 100% deposit refund (or full credit note). Cancellations 15–29 days prior receive a 50% refund; within 14 days the deposit is non-refundable as the lagan date is held exclusively. One complimentary wedding-date reschedule is permitted up to 15 days prior to dispatch, subject to vehicle availability on the revised date."},{id:"chauffeur-policy",question:"Can we self-drive, or are all cars chauffeur-driven?",answer:"Every vehicle in our Ranchi fleet — both modern luxury and heritage vintage — is strictly chauffeur-driven to ensure safety, insurance compliance, and seamless venue valet coordination. Modern luxury chauffeurs arrive in formal tailored dark suits with white gloves; vintage concours chauffeurs wear classic ceremonial attire or traditional turbaned livery on request."},{id:"vintage-practicalities",question:"Are vintage cars practical for full-day travel and highways?",answer:"Heritage classics like the 1923 Rolls-Royce Silver Ghost, 1956 Cadillac Series 62, and 1966 Eldorado are curated for ceremonial baraat entries, short venue transfers (up to 30–40 km locally), and pre-wedding photoshoots. Century-old open-canopy models travel at ceremonial speeds (20–35 km/h), do not have modern air-conditioning, and are staged to your venue gate via flatbed carrier. For longer routes or late-night vidaais, we recommend pairing a vintage arrival car with a modern AC flagship such as the Maybach S680 or Rolls-Royce Ghost."}],Tu="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",E1=[{label:"ABOUT US",to:"/about"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"FLEET",to:"/fleet"}],T1=[{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES & PARTNERS",to:"/venues"},{label:"STORIES",to:"/stories"},{label:"CONTACT",to:"/contact"}],A1=[{label:"ABOUT US",to:"/about"},{label:"CONVOY & DECOR",to:"/convoy"},{label:"FLEET",to:"/fleet"},{label:"VINTAGE FLEET",to:"/vintage"},{label:"BARAAT & EVENTS",to:"/events"},{label:"VENUES & PARTNERS",to:"/venues"},{label:"STORIES",to:"/stories"},{label:"FAQ",to:"/faq"},{label:"CONTACT",to:"/contact"}],z1=({invert:o=!1,searchOpen:c=!1,onOpenSearch:d})=>{const[u,m]=v.useState(!1),h=Nt(),y=Vn("Royal Wedding Fleet");v.useEffect(()=>{m(!1)},[h.pathname,h.search]),v.useEffect(()=>{if(!u)return;const B=document.body.style.overflow;document.body.style.overflow="hidden";const _=H=>{H.key==="Escape"&&m(!1)};return window.addEventListener("keydown",_),()=>{document.body.style.overflow=B,window.removeEventListener("keydown",_)}},[u]);const x=B=>B==="/"?h.pathname==="/":B==="/fleet"?h.pathname==="/fleet"||h.pathname.startsWith("/car/"):h.pathname===B||h.pathname.startsWith(`${B}/`),N=c?"#ffffff":o?"#7C5F25":"#c2a05b",z=c?"#ffffff":o?"#133922":"#ffffff",C=c?"#133922":o?"#7C5F25":"#c2a05b",g=c?"#133922":o?"#7C5F25":"#c2a05b",T=o&&!c,L=!o&&!c;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
        header.ds.wcr-ds-header .wcr-ds-badge:hover {
          background-color: #c2a05b;
          border-color: #c2a05b;
          color: #152a16 !important;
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
          height: 108px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          column-gap: 28px;
          align-items: end;
          padding: 0 40px;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav .logo-wrapper {
          width: auto;
          height: 100%;
          display: flex;
          align-items: flex-end;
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
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          letter-spacing: 1px;
          font-weight: 400;
          font-size: 1.15rem;
          text-transform: uppercase;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul.left {
          padding-right: 12px;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul.right {
          padding-left: 12px;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li {
          display: inline-block;
          margin: 0 0 -4px;
          line-height: 1;
          white-space: nowrap;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li a {
          text-decoration: none;
          display: block;
          transition: color 0.3s ease;
          padding-bottom: 6px;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li a:hover {
          color: var(--wcr-nav-hover) !important;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link {
          position: relative;
          top: 10px;
          height: 112px;
          min-width: 230px;
          display: inline-flex;
          align-items: flex-end;
          justify-content: center;
          flex-shrink: 0;
          text-decoration: none;
          transition: transform 0.3s ease;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link:hover {
          transform: scale(1.025);
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged {
          top: 0;
          background-color: #152a16;
          border: 1px solid rgba(194, 160, 91, 0.55);
          padding: 10px 18px 4px;
          height: 108px;
          align-items: center;
          box-shadow: 0 10px 24px -6px rgba(21, 42, 22, 0.28);
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link img {
          height: 112px;
          width: auto;
          max-width: 230px;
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
            height: 92px;
            column-gap: 20px;
            padding: 0 28px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link {
            top: 8px;
            height: 92px;
            min-width: 190px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged {
            top: 0;
            height: 92px;
            padding: 8px 14px 4px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link img {
            height: 92px;
            max-width: 190px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged img {
            height: 100%;
            max-width: 100%;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav ul {
            font-size: 0.94rem;
            letter-spacing: 0.65px;
            gap: 10px;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav ul li {
            margin: 0 0 -4px;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav ul.left {
            padding-right: 8px;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav ul.right {
            padding-left: 8px;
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
      `}),r.jsxs("header",{className:`ds wcr-ds-header${o?" invert":""}${c?" search":""}${L?" has-scrim":""}`,children:[r.jsxs("div",{className:"top wcr-ds-top",style:{color:N},children:[r.jsxs("div",{className:"phone wcr-ds-phone",children:[r.jsxs("a",{href:"tel:+919835000000",className:"number wcr-ds-phone-link",style:{color:N},children:[r.jsx("span",{className:"icon",style:{marginLeft:0,paddingTop:0,display:"inline-flex"},children:r.jsx(Eo,{size:18,strokeWidth:1.8,color:N})}),r.jsx("span",{children:"+91 98350 00000"})]}),r.jsxs(le,{to:"/vintage",className:"wcr-ds-badge",style:{color:N,borderColor:N},children:[r.jsx("span",{children:"EST. 2002"}),r.jsx("span",{style:{opacity:.65},children:"·"}),r.jsx("span",{children:"VINTAGE"})]})]}),r.jsxs("div",{className:"search-lang-wrapper wcr-ds-utils",children:[r.jsx(le,{to:"/faq",className:"magasin__link wcr-ds-util-link",style:{color:x("/faq")?o&&!c?"#133922":"#ffffff":N,textDecoration:x("/faq")?"underline":"none"},children:"FAQ"}),r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"shop__link wcr-ds-util-link",style:{color:N},children:"WHATSAPP"}),r.jsx("button",{type:"button",className:"search wcr-ds-search-btn",onClick:d,"aria-label":"Search fleet, venues, and FAQ",style:{color:N},children:r.jsx(To,{size:20,strokeWidth:2,color:N})})]})]}),r.jsxs("nav",{className:"wcr-ds-nav","aria-label":"Primary navigation",children:[r.jsx("ul",{className:"left",children:E1.map(B=>{const _=x(B.to);return r.jsx("li",{children:r.jsx(le,{to:B.to,style:{color:_?g:z,"--wcr-nav-hover":C,borderBottom:_?`2px solid ${g}`:"2px solid transparent"},children:B.label})},B.to)})}),r.jsx("div",{className:"logo-wrapper",children:r.jsx(le,{to:"/",className:`wcr-ds-logo-link${T?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Tu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("ul",{className:"right",children:T1.map(B=>{const _=x(B.to);return r.jsx("li",{children:r.jsx(le,{to:B.to,style:{color:_?g:z,"--wcr-nav-hover":C,borderBottom:_?`2px solid ${g}`:"2px solid transparent"},children:B.label})},B.to)})})]})]}),r.jsx("div",{className:"wcr-mb-topbar",children:r.jsx(le,{to:"/",className:`wcr-mb-logo-link${T&&!u?" is-badged":""}`,"aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:Tu,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("div",{className:`curtain__header wcr-mb-curtain${u?" open":""}`,"aria-hidden":!u,children:r.jsxs("div",{className:"mb wcr-mb-curtain-inner",children:[r.jsxs("div",{children:[r.jsx("div",{className:"wcr-mb-drawer-logo",children:r.jsx(le,{to:"/",onClick:()=>m(!1),children:r.jsx("img",{src:Tu,alt:"Wedding Car Rental Ranchi"})})}),r.jsxs("ul",{className:"wcr-mb-contact-list",children:[r.jsxs("li",{children:[r.jsx(Pu,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{children:[r.jsx(Eo,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"tel:+919835000000",children:"+91 98350 00000"})]}),r.jsxs("li",{children:[r.jsx(ko,{size:17,color:"#c2a05b",strokeWidth:1.8}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]})]})]}),r.jsx("nav",{"aria-label":"Mobile navigation",children:r.jsx("ul",{className:"wcr-mb-links",children:A1.map(B=>{const _=x(B.to);return r.jsx("li",{children:r.jsx(le,{to:B.to,onClick:()=>m(!1),style:{color:_?"#c2a05b":"#ffffff"},children:B.label})},B.to)})})})]})}),u?r.jsx("button",{type:"button",className:"cart-button wcr-mb-quick-btn","aria-label":"Open global search",onClick:()=>{m(!1),d()},children:r.jsx(To,{size:22,color:"#c2a05b",strokeWidth:2})}):r.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",className:"cart-button wcr-mb-quick-btn","aria-label":"Chat on WhatsApp",children:r.jsx(_o,{size:22,color:"#c2a05b",strokeWidth:1.8})}),r.jsxs("button",{type:"button",className:`nav-button wcr-mb-nav-btn${u?" close":""}`,"aria-label":u?"Close navigation menu":"Open navigation menu","aria-expanded":u,onClick:()=>m(B=>!B),children:[r.jsx("span",{className:"line line__1"}),r.jsx("span",{className:"line line__2"}),r.jsx("span",{className:"line line__3"})]})]})},Tp=[{slug:"rolls-royce-ghost",name:"Rolls-Royce Ghost",category:"luxury",year:"2024",chauffeurTier:"Sovereign White-Glove Chauffeur",decorStyle:"Ivory Phalaenopsis Orchid & Gold Silk",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹85,000 / 8 hrs",baseRateInr:85e3,coverage:"Ranchi, Patratu Valley, Ormanjhi",plateCode:"JH 01 WR 0001",badgeAccent:"SOVEREIGN FLAGSHIP",reviews:[{quote:"The Starlight headliner and whisper-quiet arrival at Chanakya BNR left every guest breathless.",author:"Aarav & Meera Singhania · Kanke Road",rating:5},{quote:"Impeccable white-glove timing for our daughter’s Vidaai from Radisson Blu Ranchi.",author:"Rajeshwar Prasad · Morabadi",rating:5}],trailerQuoteWords:["ARRIVE","IN","ROYAL","SILENCE"],description:"Hand-finished in English White for Ranchi’s grandest baraat processions and Chanakya BNR receptions. Its Planar Suspension glides effortlessly over Kanke Road and Patratu Valley approaches in absolute acoustic calm.",specs:[{label:"Powertrain",value:"6.75L Twin-Turbo V12"},{label:"Chauffeur",value:"Bespoke Tuxedoed Protocol Lead"},{label:"Garland Decor",value:"Fresh Thai Orchid & Gold Ribbon"},{label:"Red Carpet",value:"6-Metre Velvet Aisle & Brass Stanchions"},{label:"Cabin Amenity",value:"Starlight Headliner & Chilled Rosewater"}],highlights:[{category:"Ranchi Royal Weddings",items:["Chanakya BNR Grand Portico","Radisson Blu Main Lawn"]},{category:"Protocol & Punctuality",items:["30-Min Early Venue Staging","Dedicated Route Pilot"]},{category:"Signature Finish",items:["Coach Doors & Lambswool Mats","Zero-Logo Discreet Plates"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:12e3,extraKmRateInr:350,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"Sovereign white-glove tuxedoed chauffeur (fuel & protocol included)",floralDecorOptions:{included:"Fresh ivory phalaenopsis orchid bonnet spray & silk door ribbons",customizable:"Custom floral canopy, monogrammed crest, or matching rose petals via approved florist (at actuals)"},convoyPackage:{title:"The Royal Baraat Trio",composition:"Rolls-Royce Ghost lead + 2 Mercedes-Maybach / BMW 7 Series escorts",startingRateInr:145e3,note:"Coordinated arrival timing, matching ivory floral theme & dedicated route pilot across Ranchi."}},realEvents:[{id:"rrg-ev-1",title:"Evening Baraat Arrival",venue:"Chanakya BNR, Ranchi",kind:"photo",src:"/weddingrental/showcase/rolls-royce-ghost.jpg",caption:"English White Ghost staged 40 minutes early beneath the Chanakya BNR portico."},{id:"rrg-ev-2",title:"Starlight Vidaai Portrait",venue:"Radisson Blu, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified Ranchi wedding photography."},{id:"rrg-ev-3",title:"Baraat Entry Reel",venue:"Kanke Road, Ranchi",kind:"clip",caption:"Short wedding clip slot — whisper-quiet coach-door arrival reel."}],carPng:"/weddingrental/cars/rolls-royce-ghost.png",showcaseImg:"/weddingrental/showcase/rolls-royce-ghost.jpg",galleryImages:["/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/bentley-flying-spur.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg"]},{slug:"mercedes-maybach-s680",name:"Mercedes-Maybach S680",category:"luxury",year:"2024",chauffeurTier:"Executive Ceremonial Chauffeur",decorStyle:"Crimson Rose & Marigold Garland",locationHub:"Morabadi, Ranchi",seating:"4 Guests",rate:"₹55,000 / 8 hrs",baseRateInr:55e3,coverage:"Ranchi, Hatia, Namkum, Patratu",plateCode:"JH 01 WR 0007",badgeAccent:"FIRST-CLASS LOUNGE",reviews:[{quote:"Reclining executive seats kept the groom’s sherwani pristine all the way to Capitol Hill.",author:"Vikramaditya & Tanya · Bariatu",rating:5},{quote:"Smooth power doors and chilled flutes made our Morabadi baraat feel effortless.",author:"Shubham Kejriwal · Lalpur",rating:5}],trailerQuoteWords:["POISE","CRAFTED","FOR","CEREMONY"],description:"Extended-wheelbase Maybach serenity tailored for long bridal lehengas and ceremonial arrivals across Morabadi and Capitol Hill. Electric comfort doors open with a whisper beneath the porte-cochère.",specs:[{label:"Powertrain",value:"6.0L Biturbo V12 4MATIC"},{label:"Chauffeur",value:"Uniformed Ceremonial Specialist"},{label:"Garland Decor",value:"Crimson Rose & Gold Tissue Bonnet"},{label:"Red Carpet",value:"Burgundy Runner & Umbrella Escort"},{label:"Cabin Amenity",value:"43.5° Recliner & Burmester 4D"}],highlights:[{category:"Preferred Venues",items:["Hotel Capitol Hill","Gymkhana Club Ranchi"]},{category:"Bridal Comfort",items:["Extended Rear Legroom","4-Zone Fragrance Air Balance"]},{category:"Baraat Ready",items:["Acoustic Glass Isolation","Ambient Gold Cabin Lighting"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:8e3,extraKmRateInr:240,fuelIncluded:"Included within 80 km Ranchi city & Patratu approach limit",chauffeurIncluded:"Uniformed executive ceremonial chauffeur with umbrella escort",floralDecorOptions:{included:"Crimson rose & marigold garland bonnet accent with gold tissue ribbons",customizable:"Orchid-and-pearl bridal styling or custom colour palette matching lehenga/sherwani"},convoyPackage:{title:"The Sovereign Family Convoy",composition:"Maybach S680 bridal car + 2 Audi A8 L family sedans",startingRateInr:108e3,note:"Ideal for synchronized baraat & VIP family arrivals at Capitol Hill or Morabadi lawns."}},realEvents:[{id:"maybach-ev-1",title:"Ceremonial Portico Arrival",venue:"Hotel Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",caption:"First-class rear lounge dressed in crimson rose garlands for a Morabadi baraat."},{id:"maybach-ev-2",title:"Bridal Suite Pickup",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for real bridal departure frames."},{id:"maybach-ev-3",title:"Night Reception Exit Clip",venue:"Gymkhana Club, Ranchi",kind:"clip",caption:"Short wedding clip slot — ambient cabin & power-door departure reel."}],carPng:"/weddingrental/cars/mercedes-maybach-s680.png",showcaseImg:"/weddingrental/showcase/mercedes-maybach-s680.jpg",galleryImages:["/weddingrental/showcase/mercedes-maybach-s680.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/audi-a8-l.jpg"]},{slug:"range-rover-autobiography",name:"Range Rover Autobiography",category:"luxury",year:"2024",chauffeurTier:"Royal Escort Chauffeur",decorStyle:"White Jasmine & Gold Zari Ribbon",locationHub:"Bariatu, Ranchi",seating:"4 Guests",rate:"₹48,000 / 8 hrs",baseRateInr:48e3,coverage:"Ranchi, Patratu Valley, Netarhat",plateCode:"JH 01 WR 0011",badgeAccent:"SOVEREIGN SUV",reviews:[{quote:"Commanding presence for our Patratu Valley destination pheras and sunset portraits.",author:"Rohan & Kritika · Bariatu",rating:5},{quote:"Tall, regal stance that stood out even amidst a 300-guest baraat.",author:"Ananya Verma · Doranda",rating:4.5}],trailerQuoteWords:["COMMAND","EVERY","RANCHI","HORIZON"],description:"Pearl-white Autobiography authority built for grand hill-resort weddings in Patratu Valley and sprawling lawns along Ring Road. Air suspension kneels gracefully for effortless bridal entry.",specs:[{label:"Powertrain",value:"4.4L Twin-Turbo V8 Mild Hybrid"},{label:"Chauffeur",value:"Highway & Hill-Route Specialist"},{label:"Garland Decor",value:"Fresh Jasmine & Gold Satin Trim"},{label:"Red Carpet",value:"All-Terrain Ceremonial Mat"},{label:"Cabin Amenity",value:"Executive Class Rear Seating"}],highlights:[{category:"Destination Routes",items:["Patratu Lake Resort","Ormanjhi Farmhouse Estates"]},{category:"Arrival Stance",items:["Auto-Kneeling Entry","Panoramic Glass Roof"]},{category:"Convoy Presence",items:["Signature LED DRLs","Meridian Signature Audio"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:7e3,extraKmRateInr:220,fuelIncluded:"Included within 80 km Ranchi, Bariatu & Ring Road limit",chauffeurIncluded:"Royal escort chauffeur trained for hill-resort & highway convoys",floralDecorOptions:{included:"Fresh white jasmine strands & gold zari satin ribbon trim",customizable:"Patratu destination botanical bonnet drape or pastel floral handle ties"},convoyPackage:{title:"The Patratu Valley Estate Convoy",composition:"Range Rover Autobiography lead + 2 BMW 7 Series escorts",startingRateInr:11e4,note:"Curated for Patratu Lake Resort & Ormanjhi farmhouse weddings with hill-route timing."}},realEvents:[{id:"rr-ev-1",title:"Destination Hill Approach",venue:"Patratu Lake Resort",kind:"photo",src:"/weddingrental/showcase/range-rover-autobiography.jpg",caption:"Pearl-white Autobiography staged for sunset pheras along the Patratu ridge."},{id:"rr-ev-2",title:"Baraat Escort Lineup",venue:"Ormanjhi Farmhouse Estates",kind:"photo",caption:"Client event photo slot — ready for verified convoy arrival shots."},{id:"rr-ev-3",title:"Ring Road Procession Clip",venue:"Bariatu, Ranchi",kind:"clip",caption:"Short wedding clip slot — rolling sunset convoy video reel."}],carPng:"/weddingrental/cars/range-rover-autobiography.png",showcaseImg:"/weddingrental/showcase/range-rover-autobiography.jpg",galleryImages:["/weddingrental/showcase/range-rover-autobiography.jpg","/weddingrental/showcase/bmw-7-series.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg"]},{slug:"bmw-7-series",name:"BMW 7 Series",category:"luxury",year:"2024",chauffeurTier:"Executive Chauffeur",decorStyle:"Marigold & Champagne Rose Spray",locationHub:"Doranda, Ranchi",seating:"4 Guests",rate:"₹36,000 / 8 hrs",baseRateInr:36e3,coverage:"Ranchi, Hatia, Tupudana, Kanke",plateCode:"JH 01 WR 0021",badgeAccent:"MODERN EXECUTIVE",reviews:[{quote:"Bronze-gold finish photographed like liquid fire under the Radisson Blu chandeliers.",author:"Siddharth & Pooja · Doranda",rating:5},{quote:"Punctual, spotless, and the chauffeur knew every backroad to avoid baraat traffic.",author:"Manish Tiwari · Hinoo",rating:4.5}],trailerQuoteWords:["SCULPTED","IN","LIQUID","BRONZE"],description:"Finished in warm metallic bronze that echoes Ranchi’s twilight gold, the 7 Series brings contemporary executive poise to Doranda and Hinoo celebrations. Whisper-quiet cabin insulation keeps pre-ceremony nerves calm.",specs:[{label:"Powertrain",value:"3.0L TwinPower Turbo Inline-6"},{label:"Chauffeur",value:"Senior City Protocol Driver"},{label:"Garland Decor",value:"Champagne Rose & Gold Ribbon"},{label:"Red Carpet",value:"Curated Entry Runner"},{label:"Cabin Amenity",value:"Lounge Seating & Sky Lounge Roof"}],highlights:[{category:"City Coverage",items:["Radisson Blu Ranchi","Le Lac Sarovar Portico"]},{category:"Design Detail",items:["Crystal Headlight Facets","Cashmere Wool Upholstery"]},{category:"Service Standard",items:["Live GPS Share for Planners","Bottled Artesian Water"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:5e3,extraKmRateInr:160,fuelIncluded:"Included within 80 km Ranchi city limits",chauffeurIncluded:"Senior uniformed city protocol chauffeur with live GPS sharing",floralDecorOptions:{included:"Champagne rose & marigold bonnet spray with satin ribbon ties",customizable:"Minimal white orchid trim or themed floral crest for reception exits"},convoyPackage:{title:"The Executive Baraat Lineup",composition:"BMW 7 Series lead + 2 Audi A8 L escort sedans",startingRateInr:92e3,note:"Popular for Radisson Blu & Le Lac Sarovar Portico multi-car family arrivals."}},realEvents:[{id:"bmw7-ev-1",title:"Chandelier Reception Drop",venue:"Radisson Blu, Ranchi",kind:"photo",src:"/weddingrental/showcase/bmw-7-series.jpg",caption:"Metallic bronze finish photographed beneath warm evening porte-cochère lights."},{id:"bmw7-ev-2",title:"Groom Departure Frame",venue:"Doranda, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified client wedding photos."},{id:"bmw7-ev-3",title:"Sky Lounge Vidaai Clip",venue:"Le Lac Sarovar Portico",kind:"clip",caption:"Short wedding clip slot — illuminated grille & reception exit reel."}],carPng:"/weddingrental/cars/bmw-7-series.png",showcaseImg:"/weddingrental/showcase/bmw-7-series.jpg",galleryImages:["/weddingrental/showcase/bmw-7-series.jpg","/weddingrental/showcase/audi-a8-l.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg"]},{slug:"bentley-flying-spur",name:"Bentley Flying Spur",category:"luxury",year:"2023",chauffeurTier:"Sovereign White-Glove Chauffeur",decorStyle:"White Tuberose & Antique Gold Ribbon",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹72,000 / 8 hrs",baseRateInr:72e3,coverage:"Ranchi, Patratu, Kanke, Ormanjhi",plateCode:"JH 01 WR 0003",badgeAccent:"BRITISH GRAND TOURER",reviews:[{quote:"That illuminated Flying B mascot leading the baraat into Chanakya BNR was pure cinema.",author:"Devansh & Rhea · Kanke Road",rating:5},{quote:"Hand-stitched leather aroma and effortless W12 grace for our reception exit.",author:"Neha Agarwal · Main Road",rating:5}],trailerQuoteWords:["HANDCRAFTED","HERITAGE","IN","MOTION"],description:"Silver-mist British coachbuilding with diamond-knurled switchgear and an illuminated Flying B mascot. Reserved for Ranchi couples seeking timeless aristocratic warmth from Kanke Road to Patratu.",specs:[{label:"Powertrain",value:"6.0L Twin-Turbo W12"},{label:"Chauffeur",value:"White-Glove Heritage Specialist"},{label:"Garland Decor",value:"Tuberose & Antique Gold Silk"},{label:"Red Carpet",value:"Velvet Runner & Floral Petals"},{label:"Cabin Amenity",value:"Diamond-Quilted Hide & Veneer"}],highlights:[{category:"Signature Moments",items:["Illuminated Flying B Hood","Rotating Veneer Fascia"]},{category:"Ranchi Venues",items:["Chanakya BNR Lawn","Jade Square Kanke"]},{category:"White-Glove Care",items:["Pre-Arrival Detail Polish","Dedicated Floral Stylist"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:10500,extraKmRateInr:300,fuelIncluded:"Included within 80 km Ranchi city & Kanke hub limit",chauffeurIncluded:"White-glove heritage specialist chauffeur in formal dark suit",floralDecorOptions:{included:"White tuberose garland & antique gold silk ribbon accents",customizable:"Bespoke orchid-and-hydrangea styling coordinated with your venue floral theme"},convoyPackage:{title:"The Grand British Procession",composition:"Bentley Flying Spur lead + 1 Range Rover Autobiography + 1 BMW 7 Series",startingRateInr:142e3,note:"Staged 30–45 minutes early with matching antique-gold ribbon dressing."}},realEvents:[{id:"bentley-ev-1",title:"Illuminated Flying B Entry",venue:"Chanakya BNR Lawn",kind:"photo",src:"/weddingrental/showcase/bentley-flying-spur.jpg",caption:"Silver-mist Flying Spur leading an intimate royal baraat on Kanke Road."},{id:"bentley-ev-2",title:"Veneer Cabin Portrait",venue:"Jade Square, Kanke",kind:"photo",caption:"Client event photo slot — ready for couple cabin portrait submissions."},{id:"bentley-ev-3",title:"Grand Driveway Clip",venue:"Kanke Road, Ranchi",kind:"clip",caption:"Short wedding clip slot — slow-motion W12 arrival reel."}],carPng:"/weddingrental/cars/bentley-flying-spur.png",showcaseImg:"/weddingrental/showcase/bentley-flying-spur.jpg",galleryImages:["/weddingrental/showcase/bentley-flying-spur.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg","/weddingrental/showcase/bmw-7-series.jpg"]},{slug:"audi-a8-l",name:"Audi A8 L",category:"luxury",year:"2024",chauffeurTier:"Executive Chauffeur",decorStyle:"Ivory Rose & Gold Organza",locationHub:"Lalpur, Ranchi",seating:"4 Guests",rate:"₹32,000 / 8 hrs",baseRateInr:32e3,coverage:"Ranchi, Lalpur, Bariatu, Namkum",plateCode:"JH 01 WR 0033",badgeAccent:"UNDERSTATED GRACE",reviews:[{quote:"Sleek silver lines paired beautifully with our pastel-and-gold reception theme.",author:"Kabir & Ishita · Lalpur",rating:5},{quote:"Best value flagship sedan in Ranchi — spotless interior and courteous driver.",author:"Prashant Sinha · Morabadi",rating:4.5}],trailerQuoteWords:["PURE","ARCHITECTURAL","GERMAN","CALM"],description:"Long-wheelbase precision in Florett Silver, ideal for modern reception entrances across Lalpur, Bariatu, and Capitol Hill. Matrix LED choreography announces your arrival with subtle distinction.",specs:[{label:"Powertrain",value:"3.0L V6 TFSI Quattro"},{label:"Chauffeur",value:"Uniformed Executive Driver"},{label:"Garland Decor",value:"Ivory Rose & Gold Organza"},{label:"Red Carpet",value:"Ceremonial Entry Mat"},{label:"Cabin Amenity",value:"Rear Relaxation Footrest"}],highlights:[{category:"Ideal For",items:["Sangeet & Cocktail Arrivals","VIP Family Transfers"]},{category:"Ranchi Hubs",items:["Capitol Hill","Bariatu Banquet Lawns"]},{category:"Comfort",items:["Predictive Active Suspension","Valcona Leather Cabin"]}],packageBreakdown:{baseDurationKm:"8 hrs / 80 km",extraHourRateInr:4500,extraKmRateInr:140,fuelIncluded:"Included within 80 km Ranchi, Lalpur & Bariatu limit",chauffeurIncluded:"Uniformed executive chauffeur trained in reception etiquette",floralDecorOptions:{included:"Ivory rose bouquet bonnet accent & gold organza ribbons",customizable:"Soft pastel floral runners or marigold-only traditional styling"},convoyPackage:{title:"The Reception VIP Fleet",composition:"3× Audi A8 L coordinated sedans (or paired with Maybach S680)",startingRateInr:86e3,note:"Designed for seamless sangeet, cocktail, and VIP family guest transfers."}},realEvents:[{id:"audi-ev-1",title:"Cocktail Night Arrival",venue:"Capitol Hill, Ranchi",kind:"photo",src:"/weddingrental/showcase/audi-a8-l.jpg",caption:"Florett Silver A8 L styled with ivory roses for a pastel reception theme."},{id:"audi-ev-2",title:"Family VIP Transfer",venue:"Bariatu Banquet Lawns",kind:"photo",caption:"Client event photo slot — ready for real event photography."},{id:"audi-ev-3",title:"Matrix LED Arrival Clip",venue:"Lalpur, Ranchi",kind:"clip",caption:"Short wedding clip slot — evening lighting choreography reel."}],carPng:"/weddingrental/cars/audi-a8-l.png",showcaseImg:"/weddingrental/showcase/audi-a8-l.jpg",galleryImages:["/weddingrental/showcase/audi-a8-l.jpg","/weddingrental/showcase/mercedes-maybach-s680.jpg","/weddingrental/showcase/bmw-7-series.jpg"]}],Ap=[{slug:"rolls-royce-silver-ghost",name:"1923 Rolls-Royce Silver Ghost",category:"vintage",year:"1923",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Royal Marigold & Brass-Lamp Garland",locationHub:"Kanke Road, Ranchi",seating:"4 Guests",rate:"₹95,000 / 6 hrs",baseRateInr:95e3,coverage:"Ranchi City & Kanke Heritage Estates",plateCode:"JH 01 WR 1923",badgeAccent:"CENTENARY BARAAT",reviews:[{quote:"Arriving in a 1923 open-canopy Rolls-Royce made our Ranchi baraat feel like a maharaja’s procession.",author:"Yuvraj & Nandini · Kanke Road",rating:5},{quote:"Every photographer at Chanakya BNR stopped to capture the brass lamps and spoked wheels.",author:"Saurabh Roy · Morabadi",rating:5}],trailerQuoteWords:["A","CENTURY","OF","MAJESTY"],description:"Museum-grade open-canopy tourer with wire-spoked wheels, coachwork running boards, and brass headlamps. Restored for royal Ranchi baraat processions where heritage commands the entire avenue.",specs:[{label:"Powertrain",value:"7.4L Inline-6 Heritage Tourer"},{label:"Chauffeur",value:"Turbaned Heritage Concours Driver"},{label:"Garland Decor",value:"Marigold & Jasmine Brass-Lamp Drape"},{label:"Red Carpet",value:"Royal Maharaja Procession Runner"},{label:"Transport",value:"Flatbed Staged to Venue Gate"}],highlights:[{category:"Heritage Provenance",items:["1920s Coachbuilt Tourer","Hand-Polished Brass Trim"]},{category:"Baraat Theatre",items:["Open Canopy Sightlines","Standing Running Boards"]},{category:"Concierge Care",items:["Dedicated Mechanical Attendant","Zero-Heat Idle Cooling"]}],packageBreakdown:{baseDurationKm:"6 hrs / 30 km (Local Baraat & Venue)",extraHourRateInr:14e3,extraKmRateInr:450,fuelIncluded:"Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)",chauffeurIncluded:"Turbaned heritage concours chauffeur + dedicated mechanical attendant",floralDecorOptions:{included:"Royal marigold & jasmine brass-lamp drape with paint-safe cotton ties",customizable:"Heritage rose petal arch or soft ivory silk canopy ties (no adhesive tape on vintage lacquer)"},convoyPackage:{title:"The Maharaja Centenary Convoy",composition:"1923 Rolls-Royce Silver Ghost + Rolls-Royce Ghost (AC vidaai) + 1 escort sedan",startingRateInr:175e3,note:"Pairs open-canopy baraat theatre with an air-conditioned modern flagship for the late-night vidaai."}},realEvents:[{id:"rrsg-ev-1",title:"Centenary Baraat Procession",venue:"Kanke Road, Ranchi",kind:"photo",src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",caption:"Hand-polished brass lamps and open canopy staged via flatbed at the venue gate."},{id:"rrsg-ev-2",title:"Portico Heritage Portrait",venue:"Chanakya BNR, Ranchi",kind:"photo",caption:"Client event photo slot — ready for real royal baraat photography."},{id:"rrsg-ev-3",title:"Open-Canopy Baraat Clip",venue:"Morabadi, Ranchi",kind:"clip",caption:"Short wedding clip slot — brass-band procession & confetti reel."}],carPng:"/weddingrental/cars/rolls-royce-silver-ghost.png",showcaseImg:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",galleryImages:["/weddingrental/showcase/rolls-royce-silver-ghost.jpg","/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/rolls-royce-ghost.jpg"]},{slug:"volkswagen-beetle",name:"1967 Volkswagen Beetle",category:"vintage",year:"1967",chauffeurTier:"Vintage Heritage Chauffeur",decorStyle:"Baby’s Breath & Pastel Ribbon",locationHub:"Morabadi, Ranchi",seating:"3 Guests",rate:"₹28,000 / 6 hrs",baseRateInr:28e3,coverage:"Ranchi, Morabadi, Lalpur, Kanke",plateCode:"JH 01 WR 1967",badgeAccent:"IVORY SWEETHEART",reviews:[{quote:"The ivory Beetle was the star of our haldi and pre-wedding shoot by Kanke Dam.",author:"Riya & Siddhant · Morabadi",rating:5},{quote:"Charming, photogenic, and effortless to weave through festive Ranchi lanes.",author:"Ankit & Shreya · Lalpur",rating:4.5}],trailerQuoteWords:["TIMELESS","CHARM","IN","IVORY"],description:"Pearl-ivory classic silhouette beloved for haldi mornings, mehendi entrances, and golden-hour portraits at Kanke Dam. Compact curves and chrome hubcaps radiate effortless vintage romance.",specs:[{label:"Powertrain",value:"1.5L Air-Cooled Flat-Four"},{label:"Chauffeur",value:"Classic Attire Chauffeur"},{label:"Garland Decor",value:"Baby’s Breath & Satin Bow"},{label:"Red Carpet",value:"Vintage Floral Step Mat"},{label:"Photo Prop",value:'Custom "Just Married" Brass Plate'}],highlights:[{category:"Best Occasions",items:["Haldi & Mehendi Entries","Kanke Dam Pre-Wedding Shoots"]},{category:"Classic Details",items:["Chrome Bumpers & Hubcaps","Ivory Leatherette Cabin"]},{category:"Ranchi Favourite",items:["Most-Requested Vidaai Car","Compact Venue Access"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:4e3,extraKmRateInr:120,fuelIncluded:"Included within 40 km Ranchi, Morabadi & Kanke limit",chauffeurIncluded:"Classic attire heritage chauffeur familiar with tight venue lanes",floralDecorOptions:{included:"Baby's breath garland, pastel satin bow & 'Just Married' brass plate",customizable:"Fresh yellow marigold haldi theme or pink carnation photo-shoot styling"},convoyPackage:{title:"The Haldi & Vidaai Pair",composition:"1967 VW Beetle + Audi A8 L family escort",startingRateInr:56e3,note:"Built for haldi/mehendi mornings and charming Kanke Dam pre-wedding shoots."}},realEvents:[{id:"beetle-ev-1",title:"Golden-Hour Pre-Wedding",venue:"Kanke Dam, Ranchi",kind:"photo",src:"/weddingrental/showcase/volkswagen-beetle.jpg",caption:"Ivory 1967 Beetle paired with baby’s breath ribbons by the lake."},{id:"beetle-ev-2",title:"Haldi Morning Entry",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for candid haldi & mehendi photos."},{id:"beetle-ev-3",title:"Just Married Vidaai Clip",venue:"Lalpur, Ranchi",kind:"clip",caption:"Short wedding clip slot — confetti-lined vintage send-off reel."}],carPng:"/weddingrental/cars/volkswagen-beetle.png",showcaseImg:"/weddingrental/showcase/volkswagen-beetle.jpg",galleryImages:["/weddingrental/showcase/volkswagen-beetle.jpg","/weddingrental/showcase/cadillac-series-62.jpg","/weddingrental/showcase/ford-mustang-1966.jpg"]},{slug:"cadillac-eldorado",name:"1966 Cadillac Eldorado",category:"vintage",year:"1966",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Crimson Rose & Gold Tassel",locationHub:"Bariatu, Ranchi",seating:"4 Guests",rate:"₹62,000 / 6 hrs",baseRateInr:62e3,coverage:"Ranchi City & Capitol Hill",plateCode:"JH 01 WR 1966",badgeAccent:"OPEN-TOP BARAAT",reviews:[{quote:"With the top down and red paint gleaming, our groom’s baraat entry felt like old Hollywood.",author:"Karanveer & Simran · Bariatu",rating:5},{quote:"Whitewall tires and chrome fins made every drone shot unforgettable.",author:"Prateek & Aarti · Kanke",rating:5}],trailerQuoteWords:["OPEN","SKY","CRIMSON","GLORY"],description:"Ruby-crimson open-top American boulevard cruiser with wide whitewall tires and sweeping chrome trim. Designed for dramatic standing-ovation baraat entries under Ranchi’s evening fireworks.",specs:[{label:"Powertrain",value:"7.0L V8 Smooth Cruiser"},{label:"Chauffeur",value:"Formal Vintage Chauffeur"},{label:"Garland Decor",value:"Crimson Rose & Gold Tassel"},{label:"Red Carpet",value:"Grand Convertible Entry Runner"},{label:"Roof",value:"Power-Folding Open-Air Soft Top"}],highlights:[{category:"Baraat Impact",items:["360° Open-Air Groom View","Mirror-Finish Chrome Grille"]},{category:"Signature Look",items:["Wide Whitewall Tires","Ivory Bench Upholstery"]},{category:"Ranchi Venues",items:["Radisson Blu Portico","Capitol Hill Drive"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:9e3,extraKmRateInr:260,fuelIncluded:"Included within 40 km Ranchi city & Capitol Hill limit",chauffeurIncluded:"Formal vintage chauffeur experienced with open-top baraat pacing",floralDecorOptions:{included:"Crimson rose & gold tassel bonnet ribbon (paint-safe magnetic/tie mounts)",customizable:"White orchid contrast drape or custom monogrammed rear deck ribbon"},convoyPackage:{title:"The Old-Hollywood Baraat Trio",composition:"1966 Cadillac Eldorado open-top + 2 BMW 7 Series escorts",startingRateInr:124e3,note:"Ideal for dramatic evening baraat entries with modern AC family support right behind."}},realEvents:[{id:"eldorado-ev-1",title:"Open-Top Fireworks Entry",venue:"Radisson Blu Portico",kind:"photo",src:"/weddingrental/showcase/cadillac-eldorado.jpg",caption:"Ruby-crimson convertible with whitewall tires gleaming beneath evening chandeliers."},{id:"eldorado-ev-2",title:"Drone Baraat Frame",venue:"Capitol Hill Drive",kind:"photo",caption:"Client event photo slot — ready for aerial open-top baraat shots."},{id:"eldorado-ev-3",title:"Chrome Convertible Clip",venue:"Bariatu, Ranchi",kind:"clip",caption:"Short wedding clip slot — cold-spark baraat drive-in reel."}],carPng:"/weddingrental/cars/cadillac-eldorado.png",showcaseImg:"/weddingrental/showcase/cadillac-eldorado.jpg",galleryImages:["/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/rolls-royce-silver-ghost.jpg","/weddingrental/showcase/chevrolet-camaro-1968.jpg"]},{slug:"cadillac-series-62",name:"1956 Cadillac Series 62",category:"vintage",year:"1956",chauffeurTier:"Heritage Concours Chauffeur",decorStyle:"Jasmine Strand & Vintage Ivory",locationHub:"Doranda, Ranchi",seating:"4 Guests",rate:"₹58,000 / 6 hrs",baseRateInr:58e3,coverage:"Ranchi, Doranda, Hinoo, Morabadi",plateCode:"JH 01 WR 1956",badgeAccent:"JET-AGE TAILFINS",reviews:[{quote:"The turquoise paint and towering chrome fins were an instant conversation starter at Doranda Club.",author:"Nikhil & Shweta · Doranda",rating:5},{quote:"Spacious rear bench easily accommodated a heavy bridal lehenga.",author:"Pallavi Mishra · Bariatu",rating:4.5}],trailerQuoteWords:["CHROME","FINS","GOLDEN","ERA"],description:"Celeste-turquoise 1950s sculpture featuring iconic Dagmar bumpers, wraparound windshield, and jet-age tailfins. Brings unmistakable mid-century glamour to Doranda and Morabadi receptions.",specs:[{label:"Powertrain",value:"6.0L V8 Hydra-Matic"},{label:"Chauffeur",value:"Vintage Protocol Specialist"},{label:"Garland Decor",value:"White Jasmine & Ivory Satin"},{label:"Red Carpet",value:"Classic Velvet Step Runner"},{label:"Cabin",value:"Two-Tone Retro Bench Seating"}],highlights:[{category:"Collector Specs",items:["1956 Jet-Age Tailfins","Wraparound Panoramic Glass"]},{category:"Editorial Appeal",items:["Pastel Turquoise Coachwork","Whitewall Bias-Ply Tires"]},{category:"Service",items:["Climate-Checked Staging","Backup Support Vehicle"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:8500,extraKmRateInr:240,fuelIncluded:"Included within 40 km Ranchi, Doranda & Morabadi limit",chauffeurIncluded:"Vintage protocol specialist chauffeur with formal uniform",floralDecorOptions:{included:"White jasmine strand & vintage ivory satin ribbon dressing",customizable:"Pastel rose & eucalyptus accents tailored to turquoise coachwork"},convoyPackage:{title:"The Golden-Era Reception Pair",composition:"1956 Cadillac Series 62 + 1966 Cadillac Eldorado (or modern Maybach S680)",startingRateInr:108e3,note:"Includes backup climate-controlled staging vehicle on standby."}},realEvents:[{id:"cad62-ev-1",title:"Mid-Century Club Arrival",venue:"Doranda Club, Ranchi",kind:"photo",src:"/weddingrental/showcase/cadillac-series-62.jpg",caption:"Celeste-turquoise tailfins framed by ivory jasmine garlands."},{id:"cad62-ev-2",title:"Bridal Lehenga Cabin Shot",venue:"Morabadi, Ranchi",kind:"photo",caption:"Client event photo slot — ready for verified reception photography."},{id:"cad62-ev-3",title:"Tailfin Sunset Roll Clip",venue:"Hinoo, Ranchi",kind:"clip",caption:"Short wedding clip slot — classic jet-age silhouette video reel."}],carPng:"/weddingrental/cars/cadillac-series-62.png",showcaseImg:"/weddingrental/showcase/cadillac-series-62.jpg",galleryImages:["/weddingrental/showcase/cadillac-series-62.jpg","/weddingrental/showcase/cadillac-eldorado.jpg","/weddingrental/showcase/volkswagen-beetle.jpg"]},{slug:"ford-mustang-1966",name:"1966 Ford Mustang Fastback",category:"vintage",year:"1966",chauffeurTier:"Classic Touring Chauffeur",decorStyle:"Gold Silk Ribbon & Deep Red Rose",locationHub:"Kanke Road, Ranchi",seating:"3 Guests",rate:"₹42,000 / 6 hrs",baseRateInr:42e3,coverage:"Ranchi, Patratu Valley, Kanke",plateCode:"JH 01 WR 1966M",badgeAccent:"PONY CAR ICON",reviews:[{quote:"That deep V8 rumble echoing through Patratu Valley gave our wedding film goosebumps.",author:"Arjun & Tara · Kanke Road",rating:5},{quote:"Sleek black fastback silhouette looked razor-sharp against our gold-themed stage.",author:"Harshvardhan · Main Road",rating:5}],trailerQuoteWords:["PURE","AMERICAN","IRON","SOUL"],description:"Raven-black 1966 Fastback with chrome louvers and an unmistakable V8 soundtrack. A bold choice for Ranchi grooms making a cinematic solo entry or Patratu sunset getaway.",specs:[{label:"Powertrain",value:"4.7L 289ci Windsor V8"},{label:"Chauffeur",value:"Vintage Performance Specialist"},{label:"Garland Decor",value:"Gold Silk & Deep Red Rose"},{label:"Red Carpet",value:"Black & Gold Entry Mat"},{label:"Exhaust",value:"Authentic Dual Chrome Pipes"}],highlights:[{category:"Cinematography",items:["Fastback Louver Profile","Iconic Tri-Bar Pony Grille"]},{category:"Routes",items:["Patratu Valley Hairpins","Kanke Dam Sunset Drive"]},{category:"Care",items:["Ceramic Show-Wax Finish","Dedicated Escort Van"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi & Kanke)",extraHourRateInr:6500,extraKmRateInr:190,fuelIncluded:"Included within 40 km Ranchi & Kanke Dam route limit",chauffeurIncluded:"Vintage performance specialist chauffeur (strictly chauffeur-driven)",floralDecorOptions:{included:"Gold silk ribbon & deep red rose grille accent",customizable:"Minimalist unadorned show-wax look for cinematic pre-wedding reels"},convoyPackage:{title:"The Classic Muscle Duo",composition:"1966 Ford Mustang Fastback + 1968 Chevrolet Camaro SS",startingRateInr:82e3,note:"Synchronized V8 groom-and-brothers entrance for sangeet & baraat nights."}},realEvents:[{id:"mustang-ev-1",title:"Fastback Sunset Shoot",venue:"Patratu Valley Hairpins",kind:"photo",src:"/weddingrental/showcase/ford-mustang-1966.jpg",caption:"Raven-black 1966 Fastback waxed to mirror depth for golden-hour portraits."},{id:"mustang-ev-2",title:"Groom Solo Entry Frame",venue:"Kanke Road, Ranchi",kind:"photo",caption:"Client event photo slot — ready for sangeet & groom entry photos."},{id:"mustang-ev-3",title:"V8 Exhaust Soundtrack Clip",venue:"Kanke Dam, Ranchi",kind:"clip",caption:"Short wedding clip slot — authentic 289ci V8 cinematic audio reel."}],carPng:"/weddingrental/cars/ford-mustang-1966.png",showcaseImg:"/weddingrental/showcase/ford-mustang-1966.jpg",galleryImages:["/weddingrental/showcase/ford-mustang-1966.jpg","/weddingrental/showcase/chevrolet-camaro-1968.jpg","/weddingrental/showcase/volkswagen-beetle.jpg"]},{slug:"chevrolet-camaro-1968",name:"1968 Chevrolet Camaro SS",category:"vintage",year:"1968",chauffeurTier:"Classic Touring Chauffeur",decorStyle:"Ivory Orchid & Gold Crest Ribbon",locationHub:"Morabadi, Ranchi",seating:"3 Guests",rate:"₹44,000 / 6 hrs",baseRateInr:44e3,coverage:"Ranchi, Morabadi, Ormanjhi",plateCode:"JH 01 WR 1968",badgeAccent:"CRIMSON MUSCLE",reviews:[{quote:"Flame-red 1968 Camaro SS brought serious charisma to our sangeet night at Gymkhana Club.",author:"Rishabh & Devika · Morabadi",rating:5},{quote:"Immaculate restoration — looks and sounds like it rolled out of 1968 yesterday.",author:"Gaurav Sharma · Harmu",rating:4.5}],trailerQuoteWords:["BOLD","CRIMSON","HERITAGE","ROAR"],description:"Garnet-red 1968 Camaro SS with classic chrome bumpers and rally wheels. Turns sangeet entrances and Ranchi club receptions into unforgettable high-octane theatre.",specs:[{label:"Powertrain",value:"5.7L 350ci Small-Block V8"},{label:"Chauffeur",value:"Classic Touring Specialist"},{label:"Garland Decor",value:"Ivory Orchid & Gold Crest Ribbon"},{label:"Red Carpet",value:"Ceremonial Entry Runner"},{label:"Trim",value:"Super Sport Chrome & Rally Wheels"}],highlights:[{category:"Sangeet & Baraat",items:["Gymkhana Club Entrance","Chanakya BNR Driveway"]},{category:"Heritage Trim",items:["SS Badged Mesh Grille","Chrome Mirror & Bumpers"]},{category:"Assurance",items:["Pre-Event Mechanical Check","On-Site Concierge"]}],packageBreakdown:{baseDurationKm:"6 hrs / 40 km (Local Ranchi)",extraHourRateInr:6500,extraKmRateInr:190,fuelIncluded:"Included within 40 km Ranchi, Morabadi & Ormanjhi approach limit",chauffeurIncluded:"Classic touring specialist chauffeur in formal attire",floralDecorOptions:{included:"Ivory orchid & gold crest ribbon across the hood line",customizable:"Sleek crimson-only show finish or subtle white floral door ties"},convoyPackage:{title:"The Sangeet Heritage Pair",composition:"1968 Chevrolet Camaro SS + Range Rover Autobiography escort",startingRateInr:88e3,note:"Pairs classic American muscle presence with spacious family comfort."}},realEvents:[{id:"camaro-ev-1",title:"Sangeet Night Theatre",venue:"Gymkhana Club, Ranchi",kind:"photo",src:"/weddingrental/showcase/chevrolet-camaro-1968.jpg",caption:"Garnet-red 1968 Camaro SS framed beneath warm club courtyard lights."},{id:"camaro-ev-2",title:"Couple Stage Approach",venue:"Chanakya BNR Driveway",kind:"photo",caption:"Client event photo slot — ready for verified wedding photography."},{id:"camaro-ev-3",title:"Crimson Muscle Roll-In Clip",venue:"Morabadi, Ranchi",kind:"clip",caption:"Short wedding clip slot — evening SS entrance highlight reel."}],carPng:"/weddingrental/cars/chevrolet-camaro-1968.png",showcaseImg:"/weddingrental/showcase/chevrolet-camaro-1968.jpg",galleryImages:["/weddingrental/showcase/chevrolet-camaro-1968.jpg","/weddingrental/showcase/ford-mustang-1966.jpg","/weddingrental/showcase/cadillac-eldorado.jpg"]}],st=[...Tp,...Ap];function D1(o){return st.find(c=>c.slug===o)}function O1(o){const c=st.findIndex(d=>d.slug===o);return c===-1?st[0]:st[(c+1)%st.length]}const M1=[{label:"All Wedding Cars (12)",to:"/fleet",keywords:"fleet all cars luxury vintage collection"},{label:"Royal Luxury Fleet",to:"/fleet",keywords:"luxury modern chauffeur sedan suv limousine"},{label:"Heritage Vintage Fleet",to:"/vintage",keywords:"vintage classic heritage retro baraat"},{label:"Rolls-Royce",to:"/fleet?brand=Rolls-Royce",keywords:"rolls royce ghost silver"},{label:"Mercedes-Maybach",to:"/fleet?brand=Mercedes-Maybach",keywords:"mercedes maybach s680"},{label:"Bentley",to:"/fleet?brand=Bentley",keywords:"bentley flying spur"},{label:"Range Rover",to:"/fleet?brand=Range Rover",keywords:"range rover autobiography suv"},{label:"Cadillac",to:"/fleet?brand=Cadillac",keywords:"cadillac eldorado series 62"},{label:"Convoy & Decor",to:"/convoy",keywords:"convoy decor flowers ribbon baraat escort"}],k1=["Rolls-Royce","Vintage","Maybach","Radisson Blu","Deposit","Chanakya BNR"],_1=({isOpen:o,onClose:c})=>{const[d,u]=v.useState(""),m=v.useRef(null);v.useEffect(()=>{if(!o)return;const x=document.body.style.overflow;document.body.style.overflow="hidden";const N=window.setTimeout(()=>{var C;(C=m.current)==null||C.focus()},180),z=C=>{C.key==="Escape"&&c()};return window.addEventListener("keydown",z),()=>{document.body.style.overflow=x,window.clearTimeout(N),window.removeEventListener("keydown",z)}},[o,c]);const h=d.trim().toLowerCase(),y=v.useMemo(()=>{if(!h)return{cars:[],collections:[],venues:[],faqs:[],total:0};const x=st.filter(T=>[T.name,T.slug,T.category,T.year,T.locationHub,T.decorStyle,T.badgeAccent,T.description,T.rate,T.coverage].join(" ").toLowerCase().includes(h)),N=M1.filter(T=>T.label.toLowerCase().includes(h)||T.keywords.toLowerCase().includes(h)),C=[...Ht.venues.map(T=>({label:T,meta:"Ranchi Flagship Venue",to:"/venues"})),{label:"Hotel Capitol Hill",meta:"Ranchi Venue",to:"/venues"},{label:"Gymkhana Club Ranchi",meta:"Ranchi Venue",to:"/venues"},{label:"Patratu Lake Resort",meta:"Destination Venue",to:"/venues"},...Bn.outstation.map(T=>({label:T,meta:"Outstation Coverage",to:"/events"}))].filter(T=>T.label.toLowerCase().includes(h)||T.meta.toLowerCase().includes(h)),g=Vi.filter(T=>T.question.toLowerCase().includes(h)||T.answer.toLowerCase().includes(h));return{cars:x,collections:N,venues:C,faqs:g,total:x.length+N.length+C.length+g.length}},[h]);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:`global-search wcr-global-search${o?" active":""}`,role:"dialog","aria-modal":"true","aria-label":"Global Fleet and Venue Search","aria-hidden":!o,children:[r.jsx("button",{type:"button",className:"close wcr-gs-close","aria-label":"Close search overlay",onClick:c,children:r.jsx(ba,{size:36,strokeWidth:1.6})}),r.jsxs("div",{className:`wrapper wcr-gs-inner${h?" match has-query":""}`,children:[r.jsxs("div",{className:"input-wrapper wcr-gs-input-row",children:[r.jsx(To,{size:26,strokeWidth:2,color:"#ffffff","aria-hidden":"true"}),r.jsx("input",{ref:m,type:"text",className:"wcr-gs-input",value:d,onChange:x=>u(x.target.value),placeholder:"Search fleet, marques, Ranchi venues, FAQ...","aria-label":"Search fleet, marques, Ranchi venues, and FAQ"}),d&&r.jsx("button",{type:"button",className:"clear wcr-gs-clear","aria-label":"Clear search query",onClick:()=>{var x;u(""),(x=m.current)==null||x.focus()},children:r.jsx(ba,{size:14,strokeWidth:2.4})})]}),!h&&r.jsx("div",{className:"wcr-gs-chips","aria-label":"Popular searches",children:k1.map(x=>r.jsx("button",{type:"button",className:"wcr-gs-chip",onClick:()=>{var N;u(x),(N=m.current)==null||N.focus()},children:x},x))}),h&&r.jsx("div",{className:"results wcr-gs-results",children:y.total===0?r.jsxs("div",{style:{textAlign:"center",padding:"24px 0"},children:[r.jsxs("h4",{style:{color:"#133922",fontFamily:"'DINBoldCondensed', sans-serif",fontSize:"1.6rem",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"12px"},children:["No direct matches for “",d.trim(),"”"]}),r.jsx("p",{style:{color:"#ffffff",marginBottom:"24px"},children:"Explore our complete chauffeur-driven fleet or contact our Ranchi concierge directly."}),r.jsxs(le,{to:"/fleet",className:"wcr-gs-link",onClick:c,style:{display:"inline-flex"},children:[r.jsx("strong",{children:"Browse Full Wedding Fleet"}),r.jsx("span",{children:"12 Luxury & Vintage Cars"})]})]}):r.jsxs(r.Fragment,{children:[y.cars.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsxs("h4",{children:["Wedding Fleet (",y.cars.length,")"]}),r.jsx("ul",{className:"wcr-gs-list",children:y.cars.map(x=>r.jsx("li",{children:r.jsxs(le,{to:`/car/${x.slug}`,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.name}),r.jsxs("span",{children:[x.year," · ",x.rate]})]})},x.slug))})]}),y.collections.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Collections & Marques"}),r.jsx("ul",{className:"wcr-gs-list",children:y.collections.map(x=>r.jsx("li",{children:r.jsxs(le,{to:x.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.label}),r.jsx("span",{children:"Explore Collection"})]})},x.label))})]}),y.venues.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"Ranchi Venues & Coverage"}),r.jsx("ul",{className:"wcr-gs-list",children:y.venues.map(x=>r.jsx("li",{children:r.jsxs(le,{to:x.to,className:"wcr-gs-link",onClick:c,children:[r.jsx("strong",{children:x.label}),r.jsx("span",{children:x.meta})]})},`${x.label}-${x.meta}`))})]}),y.faqs.length>0&&r.jsxs("div",{className:"wcr-gs-group",children:[r.jsx("h4",{children:"FAQ & Policies"}),r.jsx("ul",{className:"wcr-gs-list",children:y.faqs.map(x=>r.jsx("li",{children:r.jsxs(le,{to:"/faq",className:"wcr-gs-link",onClick:c,style:{maxWidth:"340px"},children:[r.jsx("strong",{children:x.question}),r.jsx("span",{children:"Read full policy answer"})]})},x.id))})]})]})})]})]})]})},ta="/weddingrental/",mt={company:"WEDDING CAR RENTAL RANCHI",address:"Kanke Road, Ranchi 834008, Jharkhand",phone:"+91 98350 00000",phoneHref:"tel:+919835000000",email:"concierge@weddingcarranchi.in",regNote:"EST. 2002 · 1,400+ WEDDINGS",hoursWeekday:"Mon – Sun: 08:00 – 21:00",hoursPeak:"Peak Lagan Season: 24/7 Dispatch",hoursNote:"Advance showroom viewings at Kanke Road by appointment."},Yg=[{name:"Rolls-Royce",brandFilter:"Rolls-Royce",subtitle:"Ghost & 1923 Silver Ghost"},{name:"Mercedes-Maybach",brandFilter:"Maybach",subtitle:"S680 First-Class Lounge"},{name:"Bentley",brandFilter:"Bentley",subtitle:"Flying Spur W12"},{name:"Range Rover",brandFilter:"Range Rover",subtitle:"Autobiography LWB"},{name:"BMW",brandFilter:"BMW",subtitle:"7 Series Executive"},{name:"Audi",brandFilter:"Audi",subtitle:"A8 L Quattro"},{name:"Cadillac",brandFilter:"Cadillac",subtitle:"1966 Eldorado & 1956 Series 62"},{name:"Ford",brandFilter:"Ford",subtitle:"1966 Mustang Fastback"},{name:"Chevrolet",brandFilter:"Chevrolet",subtitle:"1968 Camaro SS"},{name:"Volkswagen",brandFilter:"Volkswagen",subtitle:"1967 Ivory Beetle"}],Kg=[{src:`${ta}showcase/rolls-royce-ghost.jpg`,title:"Royal Baraat Arrivals",subtitle:"Chanakya BNR & Kanke Road Processions"},{src:`${ta}showcase/rolls-royce-silver-ghost.jpg`,title:"1923 Centenary Heritage",subtitle:"Open-Canopy Tourer · Flatbed Staged"},{src:`${ta}showcase/mercedes-maybach-s680.jpg`,title:"First-Class Vidaai Calm",subtitle:"Extended Rear Lounge · White-Glove Escort"},{src:`${ta}showcase/cadillac-eldorado.jpg`,title:"Open-Sky Evening Theatre",subtitle:"Ruby-Crimson Convertible · Capitol Hill Drive"},{src:`${ta}showcase/bentley-flying-spur.jpg`,title:"Handcrafted British Poise",subtitle:"Illuminated Flying B · Night Receptions"}],zp=[{name:"Radisson Blu Ranchi",category:"Preferred Venue",description:"Synchronized porte-cochère staging and valet coordination for 400+ guest receptions.",slug:"radisson-blu-ranchi"},{name:"Chanakya BNR Hotel",category:"Preferred Venue",description:"Heritage driveway choreography for Rolls-Royce, Bentley, and vintage open-canopy baraats.",slug:"chanakya-bnr-hotel"},{name:"Capitol Hill",category:"Preferred Venue",description:"Timed evening arrivals beneath the main portico with discreet waiting bays for standby units.",slug:"capitol-hill"},{name:"Kanke Road Estates",category:"Private Estates",description:"Direct dispatch from our flagship Kanke Road garage to Jade Square and private farmhouse lawns.",slug:"kanke-road-estates"},{name:"Morabadi Ground",category:"Grand Lawns",description:"Full multi-car convoy pacing and route-pilot escort across Ranchi’s largest wedding venues.",slug:"morabadi-ground"},{name:"Chauffeur Atelier",category:"Service Division",description:"In-house grooming and ceremonial etiquette academy for tuxedoed and turbaned protocol drivers.",slug:"chauffeur-atelier"},{name:"Floral & Ribbon Studio",category:"Service Division",description:"Paint-safe orchid, jasmine, and marigold bonnet styling using cotton ties and padded mounts.",slug:"floral-ribbon-studio"},{name:"Standby Backup Unit",category:"Service Division",description:"Dedicated peak-lagan reserve vehicle stationed in Ranchi so no muhurat window is ever missed.",slug:"standby-backup-unit"},{name:"Outstation Concierge",category:"Service Division",description:"Transparent highway dispatch and flatbed vintage transport to Jamshedpur, Dhanbad, and Bokaro.",slug:"outstation-concierge"},{name:"Heritage Restoration",category:"Service Division",description:"Concours-level mechanical care, brass polishing, and pre-event cooling checks for classics.",slug:"heritage-restoration"},{name:"Baraat Escort Fleet",category:"Service Division",description:"Matched Audi, BMW, and Maybach support sedans coordinated with band and fireworks timing.",slug:"baraat-escort-fleet"},{name:"VIP Airport Transfers",category:"Service Division",description:"Birsa Munda Airport tarmac-to-hotel pickups for bridal families, dignitaries, and outstation guests.",slug:"vip-airport-transfers"}],Au=[{id:"story-chanakya-ghost",year:"2025",title:"Whisper-Quiet Arrival Beneath the Portico",venue:"Chanakya BNR Hotel, Ranchi",carName:"Rolls-Royce Ghost",excerpt:"Dressed in fresh ivory phalaenopsis orchids, the English White Ghost arrived 40 minutes early for Aarav and Meera’s twilight baraat.",image:`${ta}showcase/rolls-royce-ghost.jpg`},{id:"story-patratu-autobiography",year:"2025",title:"Sunset Pheras Over the Patratu Ridge",venue:"Patratu Lake Resort",carName:"Range Rover Autobiography",excerpt:"Three Range Rover and BMW escorts ascended Patratu Valley in formation, delivering the bridal party ahead of golden hour.",image:`${ta}showcase/range-rover-autobiography.jpg`},{id:"story-kanke-silver-ghost",year:"2024",title:"A Century of Majesty on Kanke Road",venue:"Kanke Road Estates, Ranchi",carName:"1923 Rolls-Royce Silver Ghost",excerpt:"Flatbed-staged to the estate gate with hand-polished brass lamps, our open-canopy tourer led a 350-guest royal procession.",image:`${ta}showcase/rolls-royce-silver-ghost.jpg`},{id:"story-radisson-eldorado",year:"2024",title:"Open-Top Fireworks at Radisson Blu",venue:"Radisson Blu, Ranchi",carName:"1966 Cadillac Eldorado",excerpt:"Wide whitewall tires and ruby-crimson lacquer gleamed beneath cold sparks as Karanveer made his standing-ovation groom entry.",image:`${ta}showcase/cadillac-eldorado.jpg`},{id:"story-dam-beetle",year:"2024",title:"Ivory Morning by Kanke Dam",venue:"Kanke Dam & Morabadi",carName:"1967 Volkswagen Beetle",excerpt:"Paired with baby’s breath ribbons and a brass Just Married plate, our pearl-ivory Beetle anchored an intimate haldi and portrait session.",image:`${ta}showcase/volkswagen-beetle.jpg`},{id:"story-capitol-maybach",year:"2023",title:"First-Class Serenity for a Midnight Vidaai",venue:"Hotel Capitol Hill, Ranchi",carName:"Mercedes-Maybach S680",excerpt:"Reclining rear comfort seats and acoustic glass turned the post-ceremony drive from Capitol Hill to Bariatu into pure calm.",image:`${ta}showcase/mercedes-maybach-s680.jpg`}],Dp=({car:o,className:c=""})=>{const d=o.badgeAccent||(o.category==="luxury"?"Royal Luxury":"Heritage Vintage");return r.jsx("article",{className:`car-card ${c}`.trim(),children:r.jsxs(le,{to:`/car/${o.slug}`,className:"wrapper",style:{display:"block",textDecoration:"none",background:"#f2eee7",color:"#133922",boxShadow:"0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"},children:[r.jsx("div",{className:"image",style:{position:"relative",paddingBottom:"66%",overflow:"hidden",backgroundColor:"#dad6cc"},children:r.jsx("img",{src:o.showcaseImg,alt:`${o.name} — chauffeur-driven wedding car in Ranchi`,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}})}),r.jsxs("div",{className:"info",style:{padding:"22px 20px 28px",textAlign:"center",textTransform:"uppercase"},children:[r.jsx("h4",{className:"make-model",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"clamp(1.02rem, 1.25vw, 1.22rem)",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",margin:"0 0 6px",textWrap:"balance"},children:o.name}),r.jsx("h4",{className:"variant",style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"0.96rem",lineHeight:"1.1em",letterSpacing:"0.8px",color:"#133922",minHeight:"15px",margin:0,opacity:.85},children:d}),r.jsxs("div",{className:"misc",style:{padding:"16px 0 18px",fontFamily:"DINLight, sans-serif",fontSize:"0.92rem",lineHeight:"1.3em",letterSpacing:"0.04em",color:"#133922"},children:[o.year," · ",o.packageBreakdown.baseDurationKm]}),r.jsx("div",{className:"price",children:r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.56rem",lineHeight:"0.95em",letterSpacing:"1px",color:"#7C5F25",margin:0},children:o.rate})})]})]})})},H1=["Kanke Road, Ranchi","Morabadi, Ranchi","Radisson Blu Ranchi","Chanakya BNR Hotel","Hotel Capitol Hill","Gymkhana Club Ranchi","Patratu Lake Resort","Bariatu, Ranchi","Doranda, Ranchi","Lalpur, Ranchi","Hinoo, Ranchi",...Bn.outstation];function Qg(o){if(!o)return st[0].name;const c=o.trim().toLowerCase(),d=st.find(u=>u.name.toLowerCase()===c||u.slug.toLowerCase()===c);return d?d.name:st[0].name}function B1(o){const c=o.replace(/\D/g,"").slice(0,8);return c.length<=2?c:c.length<=4?`${c.slice(0,2)}/${c.slice(2)}`:`${c.slice(0,2)}/${c.slice(2,4)}/${c.slice(4)}`}function L1(o){const c=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(o.trim());if(!c)return null;const d=Number(c[1]),u=Number(c[2]),m=Number(c[3]);if(u<1||u>12||d<1||d>31)return null;const h=new Date(m,u-1,d);return h.getFullYear()!==m||h.getMonth()!==u-1||h.getDate()!==d?null:h}const na=({preselectedCar:o,id:c})=>{const d=v.useMemo(()=>{const F=new Date;return new Date(F.getFullYear(),F.getMonth(),F.getDate())},[]),[u,m]=v.useState(""),[h,y]=v.useState(""),[x,N]=v.useState(()=>Qg(o)),[z,C]=v.useState(""),[g,T]=v.useState(!0),[L,B]=v.useState({}),[_,H]=v.useState(null),V=v.useRef(null),Q=v.useRef(null),[G,Y]=v.useState(!1),[ne,se]=v.useState(!1);v.useEffect(()=>{o&&N(Qg(o))},[o]),v.useEffect(()=>{if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){Y(!0),se(!0);return}const W=new IntersectionObserver(xe=>{xe.forEach(fe=>{fe.isIntersecting&&(fe.target===V.current?(Y(!0),W.unobserve(fe.target)):fe.target===Q.current&&(se(!0),W.unobserve(fe.target)))})},{threshold:.14});return V.current&&W.observe(V.current),Q.current&&W.observe(Q.current),()=>W.disconnect()},[]);const q=()=>{const F={},W=L1(u);return u.trim()?W?W<d&&(F.weddingDate="Please choose today or a future wedding date."):F.weddingDate="Enter a valid calendar date in DD/MM/YYYY format.":F.weddingDate="Please enter your wedding date (DD/MM/YYYY).",h.trim().length<2&&(F.pickupArea="Please enter pickup area or Ranchi venue."),z.replace(/\D/g,"").length<10&&(F.phone="Enter a valid 10-digit phone or WhatsApp number."),g||(F.consent="Please confirm consent so our concierge can contact you."),F},X=F=>{F.preventDefault();const W=q();if(B(W),Object.keys(W).length>0){H(null);return}const xe=Vn(x,u),fe=encodeURIComponent(` | Pickup: ${h.trim()} | Phone: ${z.trim()}`),Be=`${xe}${fe}`;H(Be)};return r.jsxs("section",{id:c,className:"page-bottom wcr-contact-band",style:{padding:"95px 0 60px",backgroundColor:"#152a16",color:"#ffffff",overflowX:"clip"},children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"wcr-cb-container",children:[r.jsxs("div",{ref:V,className:`contact-info wcr-cb-info mg-slide-left${G?" is-visible":""}`,children:[r.jsx("h2",{children:"CONTACT US"}),r.jsxs("p",{className:"wcr-cb-intro",children:["Reserve a chauffeur-driven luxury flagship or heritage vintage classic for your baraat, reception, or pre-wedding shoot across Ranchi and Jharkhand. Peak lagan dates fill"," ","early."]}),r.jsxs("div",{className:"contact",children:[r.jsx("h4",{children:"WEDDING CAR RENTAL RANCHI"}),r.jsxs("ul",{className:"icons wcr-cb-icons",children:[r.jsxs("li",{className:"address",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Pu,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:"Kanke Road, Ranchi 834008, Jharkhand"})]}),r.jsxs("li",{className:"phone",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Eo,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"tel:+919835000000",children:"+91 98350 00000"})]}),r.jsxs("li",{className:"email",children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(ko,{size:20,strokeWidth:1.8})}),r.jsx("a",{href:"mailto:concierge@weddingcarranchi.in",children:"concierge@weddingcarranchi.in"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(Np,{size:20,strokeWidth:1.8})}),r.jsx("span",{children:Ht.title})]}),r.jsxs("li",{children:[r.jsx("span",{className:"icon","aria-hidden":"true",children:r.jsx(i1,{size:20,strokeWidth:1.8})}),r.jsxs("span",{children:["Service: Ranchi & All"," ","Jharkhand"]})]})]})]})]}),r.jsxs("div",{ref:Q,className:`form-wrapper mg-slide-right${ne?" is-visible":""}`,children:[r.jsx("h2",{style:{marginBottom:"22px"},children:"CHECK AVAILABILITY"}),r.jsxs("form",{onSubmit:X,noValidate:!0,children:[r.jsxs("div",{className:`field wcr-cb-field${L.weddingDate?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-date",className:"wcr-cb-label",children:"Wedding Date"}),r.jsx("input",{id:"wcr-inquiry-date",type:"text",inputMode:"numeric",autoComplete:"off",maxLength:10,placeholder:"DD/MM/YYYY",className:"wcr-cb-input",value:u,onChange:F=>{m(B1(F.target.value)),L.weddingDate&&B(W=>({...W,weddingDate:""}))},"aria-invalid":!!L.weddingDate,required:!0}),L.weddingDate&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:L.weddingDate})]}),r.jsxs("div",{className:`field wcr-cb-field${L.pickupArea?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-venue",className:"wcr-cb-label",children:"Pickup Area / Venue"}),r.jsx("input",{id:"wcr-inquiry-venue",type:"text",list:"wcr-ranchi-venues",className:"wcr-cb-input",placeholder:"e.g. Radisson Blu, Chanakya BNR, Kanke Road",value:h,onChange:F=>{y(F.target.value),L.pickupArea&&B(W=>({...W,pickupArea:""}))},"aria-invalid":!!L.pickupArea,required:!0}),r.jsx("datalist",{id:"wcr-ranchi-venues",children:H1.map(F=>r.jsx("option",{value:F},F))}),L.pickupArea&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:L.pickupArea})]}),r.jsxs("div",{className:"field wcr-cb-field",children:[r.jsx("label",{htmlFor:"wcr-inquiry-car",className:"wcr-cb-label",children:"Selected Car"}),r.jsxs("select",{id:"wcr-inquiry-car",className:"wcr-cb-select",value:x,onChange:F=>N(F.target.value),children:[r.jsx("optgroup",{label:"Royal Luxury Fleet",children:Tp.map(F=>r.jsxs("option",{value:F.name,children:[F.name," — ",F.rate]},F.slug))}),r.jsx("optgroup",{label:"Heritage Vintage Fleet",children:Ap.map(F=>r.jsxs("option",{value:F.name,children:[F.name," — ",F.rate]},F.slug))})]})]}),r.jsxs("div",{className:`field wcr-cb-field${L.phone?" error":""}`,children:[r.jsx("label",{htmlFor:"wcr-inquiry-phone",className:"wcr-cb-label",children:"Phone / WhatsApp Number"}),r.jsx("input",{id:"wcr-inquiry-phone",type:"tel",className:"wcr-cb-input",placeholder:"+91 98350 XXXXX",value:z,onChange:F=>{C(F.target.value),L.phone&&B(W=>({...W,phone:""}))},"aria-invalid":!!L.phone,required:!0}),L.phone&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:L.phone})]}),r.jsxs("fieldset",{name:"interestgroup_field",className:"wcr-cb-consent",children:[r.jsxs("label",{htmlFor:"wcr-inquiry-consent",children:[r.jsx("input",{id:"wcr-inquiry-consent",type:"checkbox",checked:g,onChange:F=>{T(F.target.checked),L.consent&&B(W=>({...W,consent:""}))}}),r.jsx("span",{children:"Yes, please contact me regarding availability."})]}),L.consent&&r.jsx("span",{className:"wcr-cb-error",role:"alert",children:L.consent})]}),r.jsx("div",{className:"submit wcr-cb-actions",children:r.jsx("button",{type:"submit",className:"button stroke gold wcr-cb-submit",children:"CHECK AVAILABILITY"})})]}),_&&r.jsxs("div",{className:"wcr-cb-success",role:"status","aria-live":"polite",children:[r.jsxs("div",{className:"wcr-cb-success-head",children:[r.jsx(qb,{size:20}),r.jsx("span",{children:"Availability Request Ready"})]}),r.jsxs("p",{style:{margin:0,fontSize:"0.92rem",color:"rgba(255,255,255,0.9)",textWrap:"pretty"},children:[x," for ",r.jsx("strong",{children:u})," at"," ",r.jsx("strong",{children:h.trim()}),". Tap below to send directly to our Ranchi WhatsApp concierge for instant"," ","confirmation."]}),r.jsx("div",{children:r.jsx("a",{href:_,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"SEND ON WHATSAPP"})})]})]})]})]})},U1="/weddingrental/logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg",q1="/weddingrental/logo/wcr-ranchi-heritage-atelier-mark-burgundy.svg",G1=[{label:"PRIVACY POLICY",to:"/legal/privacy"},{label:"CONSENT",to:"/legal/consent"},{label:"FAQ",to:"/faq"},{label:"HERITAGE",to:"/about"},{label:"TERMS & POLICIES",to:"/legal/terms"},{label:"SITEMAP",to:"/legal/sitemap"}],I1=["UPI","BANK TRANSFER","CASH","VISA / MASTERCARD"],ia=()=>{const o=Vn("Royal Wedding Fleet");return r.jsxs("footer",{className:"wcr-footer",style:{backgroundColor:"#152a16",position:"relative",overflow:"hidden",color:"#ffffff"},children:[r.jsx("style",{children:`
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
        footer.wcr-footer .wcr-ft-socials {
          list-style: none;
          margin: 0 auto 26px;
          padding: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 24px;
        }
        footer.wcr-footer .wcr-ft-socials li {
          margin: 0;
          height: 25px;
          width: 25px;
          display: flex;
          flex-flow: row;
          justify-content: center;
          align-items: center;
        }
        footer.wcr-footer .wcr-ft-socials a {
          color: #ffffff;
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
        @media only screen and (max-width: 767px) {
          footer.wcr-footer .wcr-ft-top .wcr-ft-logo img {
            height: 96px;
          }
          footer.wcr-footer .wcr-ft-nav ul {
            gap: 10px 20px;
            font-size: 1.05rem;
          }
          footer.wcr-footer .wcr-ft-bottom {
            flex-direction: column;
            padding: 48px 20px 64px;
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
            margin: 0 auto 26px;
            justify-content: center;
          }
          footer.wcr-footer .wcr-ft-right {
            width: 100%;
            margin: 0;
            padding: 0;
            order: 1;
          }
          footer.wcr-footer .wcr-ft-watermark {
            width: 280px;
            right: -95px;
            bottom: -110px;
          }
        }
      `}),r.jsxs("div",{className:"top wcr-ft-top",children:[r.jsx("div",{className:"logo-wrapper wcr-ft-logo",children:r.jsx(le,{to:"/","aria-label":"Wedding Car Rental Ranchi Home",children:r.jsx("img",{src:U1,alt:"Wedding Car Rental Ranchi"})})}),r.jsx("nav",{className:"wcr-ft-nav","aria-label":"Footer navigation",children:r.jsx("ul",{children:G1.map(c=>r.jsx("li",{children:r.jsx(le,{to:c.to,children:c.label})},c.to))})}),r.jsx("div",{className:"wcr-ft-payments","aria-label":"Accepted payment methods",children:I1.map(c=>r.jsx("span",{className:"wcr-ft-payment-badge",children:c},c))})]}),r.jsx("div",{className:"wcr-ft-divider","aria-hidden":"true"}),r.jsxs("div",{className:"bottom wcr-ft-bottom",children:[r.jsxs("div",{className:"left wcr-ft-left",children:[r.jsx("h4",{children:"STAY UPDATED"}),r.jsxs("ul",{className:"icons wcr-ft-socials",children:[r.jsx("li",{children:r.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:r.jsx(e1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://facebook.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",children:r.jsx(Kb,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:"https://youtube.com",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:r.jsx(j1,{size:22,strokeWidth:1.7})})}),r.jsx("li",{children:r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer","aria-label":"WhatsApp Concierge",children:r.jsx(_o,{size:22,strokeWidth:1.7})})})]}),r.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff",display:"inline-block"},children:"WHATSAPP CONCIERGE"})]}),r.jsxs("div",{className:"right wcr-ft-right wcr-ft-hours",children:[r.jsx("h4",{children:"OPENING HOURS"}),r.jsxs("p",{children:[r.jsx("strong",{children:"Mon – Sun:"})," 08:00 – 21:00"]}),r.jsxs("p",{children:[r.jsx("strong",{children:"Peak Lagan Season:"})," 24/7"," ","Dispatch"]}),r.jsxs("p",{className:"wcr-ft-hours-note",children:["Advance showroom viewings at Kanke Road, Ranchi by"," ","appointment."]}),r.jsx("div",{className:"links",style:{marginTop:"20px"},children:r.jsxs(le,{to:"/legal/hours",style:{color:"#c2a05b",fontFamily:"'DINCondensed', sans-serif",fontSize:"1.05rem",letterSpacing:"1px",textTransform:"uppercase",textDecoration:"none",borderBottom:"1px solid rgba(194,160,91,0.55)",paddingBottom:"2px"},children:["View Dispatch & Showroom"," ","Hours"]})})]})]}),r.jsx("div",{className:"wcr-ft-watermark-wrap","aria-hidden":"true",style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:1},children:r.jsx("img",{src:q1,alt:"",className:"wcr-ft-watermark"})}),r.jsxs("div",{className:"wcr-ft-copyright",children:["© ",new Date().getFullYear()," Wedding Car Rental Ranchi · Operating in Ranchi Since"," ","2002"]})]})},Gi=[{src:"/weddingrental/showcase/rolls-royce-ghost.jpg",title:"Rolls-Royce Ghost",subtitle:"Sovereign Flagship · Chauffeur-Driven in Ranchi",slug:"rolls-royce-ghost"},{src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",title:"Mercedes-Maybach S680",subtitle:"First-Class Bridal Lounge · Morabadi & Capitol Hill",slug:"mercedes-maybach-s680"},{src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",title:"1923 Rolls-Royce Silver Ghost",subtitle:"Centenary Open-Canopy Baraat Heritage",slug:"rolls-royce-silver-ghost"},{src:"/weddingrental/showcase/bentley-flying-spur.jpg",title:"Bentley Flying Spur",subtitle:"British Grand Tourer · Kanke Road & Chanakya BNR",slug:"bentley-flying-spur"}];function Xg(o){return o>=1200?4:o>=768?2:1}function Fg(o){return o>=1200?5:o>=768?3:2}function ml(o){return o.trim().replace(/\s+(\S+)$/," $1")}function Zg(o){return o.length<=1?o.join(""):o.length===2?`${o[0]} and ${o[1]}`:`${o.slice(0,-1).join(", ")}, and ${o[o.length-1]}`}function V1(){const[o,c]=v.useState(!1);return v.useEffect(()=>{var m;if(typeof window>"u"||!window.matchMedia)return;const d=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>c(d.matches);return u(),(m=d.addEventListener)==null||m.call(d,"change",u),()=>{var h;return(h=d.removeEventListener)==null?void 0:h.call(d,"change",u)}},[]),o}const Y1=()=>{const o=V1(),c=v.useRef(null);v.useEffect(()=>{const O=c.current;if(!O)return;const U=Array.from(O.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(U.length===0)return;if(o||typeof IntersectionObserver>"u"){U.forEach(be=>be.classList.add("is-visible"));return}const $=new IntersectionObserver(be=>{be.forEach(he=>{he.isIntersecting&&(he.target.classList.add("is-visible"),$.unobserve(he.target))})},{threshold:.14});return U.forEach(be=>$.observe(be)),()=>$.disconnect()},[o]);const[d,u]=v.useState(0),[m,h]=v.useState(!0),y=v.useRef(null),x=v.useRef(null);v.useEffect(()=>{if(o)return;const O=window.setInterval(()=>{u(U=>(U+1)%Gi.length)},6e3);return()=>window.clearInterval(O)},[o]),v.useEffect(()=>{const O=()=>{var $;const U=(($=y.current)==null?void 0:$.offsetHeight)??window.innerHeight;h(window.scrollY<U*.55)};return O(),window.addEventListener("scroll",O,{passive:!0}),()=>window.removeEventListener("scroll",O)},[]);const N=()=>{var O;(O=x.current)==null||O.scrollIntoView({behavior:o?"auto":"smooth",block:"start"})},[z,C]=v.useState(()=>typeof window>"u"?5:Fg(window.innerWidth)),[g,T]=v.useState(0),L=v.useMemo(()=>{const O=[];for(let U=0;U<Yg.length;U+=z)O.push(Yg.slice(U,U+z));return O},[z]);v.useEffect(()=>{T(O=>Math.min(O,Math.max(0,L.length-1)))},[L.length]);const[B,_]=v.useState(!1),[H,V]=v.useState(!1),[Q,G]=v.useState(0),[Y,ne]=v.useState(0),se=v.useMemo(()=>Kg.length>0?Kg:Gi.map(O=>({src:O.src,title:O.title,subtitle:O.subtitle})),[]),q=v.useCallback(()=>{_(!1),V(!1),ne(0)},[]),X=v.useCallback(O=>{G(U=>(U+O+se.length)%se.length),ne(0)},[se.length]);v.useEffect(()=>{if(!B||H||o)return;const O=5e3,U=50,$=window.setInterval(()=>{ne(be=>{const he=be+U/O*100;return he>=100?(G(Rt=>(Rt+1)%se.length),0):he})},U);return()=>window.clearInterval($)},[B,H,o,se.length]),v.useEffect(()=>{if(!B)return;const O=U=>{U.key==="Escape"&&q(),U.key==="ArrowRight"&&X(1),U.key==="ArrowLeft"&&X(-1)};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[B,q,X]);const[F,W]=v.useState(()=>typeof window>"u"?4:Xg(window.innerWidth)),[xe,fe]=v.useState(0);v.useEffect(()=>{const O=()=>{W(Xg(window.innerWidth)),C(Fg(window.innerWidth))};return window.addEventListener("resize",O,{passive:!0}),()=>window.removeEventListener("resize",O)},[]);const Be=v.useMemo(()=>{const O=[];for(let U=0;U<st.length;U+=F)O.push(st.slice(U,U+F));return O},[F]);v.useEffect(()=>{fe(O=>Math.min(O,Math.max(0,Be.length-1)))},[Be.length]);const gt=Gi[d],Le=se[Q];return r.jsxs("main",{ref:c,className:"mg-home-page",children:[r.jsx("style",{children:`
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
            rgba(12, 27, 13, 0.72) 0%,
            rgba(12, 27, 13, 0.28) 42%,
            rgba(12, 27, 13, 0.88) 100%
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
          top: -72px;
          bottom: -56px;
          pointer-events: none;
          z-index: -1;
          background: radial-gradient(
            ellipse 68% 82% at 50% 62%,
            rgba(12, 27, 13, 0.62) 0%,
            rgba(12, 27, 13, 0.26) 55%,
            rgba(12, 27, 13, 0) 100%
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
          .mg-home-hero-cta {
            display: none;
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
          font-size: 0.76rem;
          line-height: 1.35;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(19, 57, 34, 0.85);
          text-wrap: balance;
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
            text-align: center;
            align-items: center;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy h2,
          section.one-column-image .wrapper .column.mg-home-split-copy p {
            text-align: center;
            margin-left: auto;
            margin-right: auto;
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
          section.partner-grid a.partner.mg-home-partner-tile::after {
            width: 84px;
            left: calc(50% - 42px);
          }
        }
      `}),r.jsxs("section",{ref:y,className:"hero mg-home-hero","aria-label":"Flagship wedding fleet showcase",children:[Gi.map((O,U)=>r.jsx("div",{className:`mg-home-hero-slide${U===d?" is-active":""}`,"aria-hidden":U!==d,children:r.jsx("img",{src:O.src,alt:`${O.title} — ${O.subtitle}`,className:U===d&&!o?"animate-kb":"",loading:U===0?"eager":"lazy"})},O.slug)),r.jsx("div",{className:"mg-home-hero-overlay"}),r.jsx("div",{className:"mg-home-hero-caption",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-hero-caption-inner",children:[r.jsxs("div",{children:[r.jsx("p",{className:"mg-home-hero-eyebrow",children:ml(`${Ht.title} · Chauffeur-Driven`)}),r.jsx("h1",{className:"mg-home-hero-title",children:ml(gt.title)}),r.jsx("p",{className:"mg-home-hero-sub",children:ml(gt.subtitle)}),r.jsx("div",{className:"mg-home-hero-dots",role:"tablist","aria-label":"Hero showcase slides",children:Gi.map((O,U)=>r.jsx("button",{type:"button",role:"tab","aria-selected":U===d,"aria-label":`Show ${O.title}`,className:`mg-home-hero-dot${U===d?" is-active":""}`,onClick:()=>u(U)},O.slug))})]}),r.jsx("div",{className:"mg-home-hero-cta",children:r.jsx(le,{to:`/car/${gt.slug}`,className:"button stroke gold w200",style:{color:"#ffffff",borderColor:"#c2a05b"},children:"VIEW VEHICLE"})})]})})}),r.jsxs("button",{id:"scroll-indicator",type:"button",onClick:N,"aria-label":"Scroll to fleet marques",className:`mg-home-scroll-btn${m?"":" is-hidden"}`,children:[r.jsx("span",{children:"SCROLL"}),r.jsx("div",{className:"indicator-wrapper","aria-hidden":"true",children:r.jsx("div",{className:"indicator"})})]})]}),r.jsx("section",{id:"marque-strip",ref:x,className:"partner-grid beige mg-home-marques","aria-label":"Fleet marques",children:r.jsx("div",{className:"mg-home-inner",children:r.jsxs("div",{className:"mg-home-marque-bar",children:[r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-prev",onClick:()=>T(O=>Math.max(0,O-1)),disabled:g===0,"aria-label":"Previous fleet marques",children:r.jsx(Eu,{size:24,strokeWidth:2.25})}),r.jsx("div",{className:"mg-home-marque-viewport",children:r.jsx("div",{className:"mg-home-marque-track",style:{transform:`translateX(-${g*100}%)`},children:L.map((O,U)=>r.jsx("div",{className:"mg-home-marque-page",children:O.map($=>r.jsx(le,{to:`/fleet?brand=${encodeURIComponent($.brandFilter)}`,className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{className:"mg-marque-title",children:$.name}),r.jsx("span",{className:"mg-marque-subtitle",children:ml($.subtitle)})]})},$.name))},`marque-page-${U}`))})}),r.jsx("button",{type:"button",className:"mg-home-round-btn mg-home-marque-arrow-next",onClick:()=>T(O=>Math.min(L.length-1,O+1)),disabled:g>=L.length-1,"aria-label":"Next fleet marques",children:r.jsx(Ii,{size:24,strokeWidth:2.25})})]})})}),r.jsx("section",{className:"one-column beige",style:{background:"#ebe7de",paddingTop:"72px",paddingBottom:"26px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textWrap:"balance"},children:"WATCH THE STORY OF OUR ROYAL FLEET"})})})}),r.jsx("section",{className:"video-inline bg-sand",style:{background:"#ebe7de",padding:"24px 0 80px"},children:r.jsx("div",{className:"mg-home-inner",children:r.jsx("div",{className:"video mg-home-reel-frame mg-slide-right",children:B?r.jsxs("div",{style:{position:"absolute",inset:0,background:"#152a16"},children:[se.map((O,U)=>r.jsx("img",{src:O.src,alt:O.title,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:U===Q?1:0,transition:"opacity 0.7s ease",transform:U===Q&&!H&&!o?"scale(1.04)":"scale(1)"}},`${O.src}-${U}`)),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.55) 0%, rgba(21,42,22,0.12) 45%, rgba(21,42,22,0.82) 100%)",pointerEvents:"none"}}),r.jsxs("div",{style:{position:"absolute",top:"20px",left:"24px",right:"24px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:4},children:[r.jsxs("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.2em",color:"#c2a05b",textTransform:"uppercase"},children:["FRAME ",String(Q+1).padStart(2,"0")," /"," ",String(se.length).padStart(2,"0")]}),r.jsx("button",{type:"button",onClick:q,"aria-label":"Close showcase reel",style:{width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(194,160,91,0.75)",background:"rgba(21,42,22,0.75)",color:"#ffffff",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:r.jsx(ba,{size:20})})]}),r.jsxs("div",{style:{position:"absolute",left:"24px",right:"24px",bottom:"22px",zIndex:4},children:[r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:"16px",marginBottom:"14px"},children:[r.jsxs("div",{children:[r.jsx("h3",{style:{fontFamily:"DINCondensed, sans-serif",color:"#ffffff",letterSpacing:"0.18rem",textTransform:"uppercase",margin:"0 0 6px",fontSize:"clamp(1.5rem, 3vw, 2.3rem)",textWrap:"balance"},children:ml(Le.title)}),r.jsx("p",{style:{fontFamily:"DINLight, sans-serif",color:"rgba(255,255,255,0.88)",margin:0,fontSize:"0.95rem",textWrap:"pretty"},children:ml(Le.subtitle)})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>X(-1),"aria-label":"Previous reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:r.jsx(Eu,{size:20,strokeWidth:2.25})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>V(O=>!O),"aria-label":H?"Resume showcase reel":"Pause showcase reel",style:{color:"#152a16",background:"#c2a05b",borderColor:"#c2a05b"},children:H?r.jsx(Gu,{size:18,fill:"#152a16"}):r.jsx(jp,{size:18})}),r.jsx("button",{type:"button",className:"mg-home-round-btn",onClick:()=>X(1),"aria-label":"Next reel frame",style:{color:"#fff",background:"rgba(21,42,22,0.65)",borderColor:"#c2a05b"},children:r.jsx(Ii,{size:20,strokeWidth:2.25})})]})]}),r.jsx("div",{style:{display:"flex",gap:"6px"},children:se.map((O,U)=>r.jsx("button",{type:"button","aria-label":`Jump to frame ${U+1}: ${O.title}`,onClick:()=>{G(U),ne(0)},style:{flex:1,height:"3px",border:"none",padding:0,background:"rgba(255,255,255,0.28)",cursor:"pointer",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,background:"#c2a05b",transformOrigin:"left",transform:U<Q?"scaleX(1)":U===Q?`scaleX(${Math.min(1,Y/100)})`:"scaleX(0)",transition:U===Q?"transform 0.05s linear":"none"}})},`prog-${O.title}-${U}`))})]})]}):r.jsxs("div",{className:"controls active",style:{position:"absolute",inset:0,display:"flex",justifyContent:"center",alignItems:"center"},children:[r.jsx("div",{className:"poster",style:{position:"absolute",inset:0,backgroundImage:"url(/weddingrental/showcase/rolls-royce-ghost.jpg)",backgroundPosition:"50%",backgroundRepeat:"no-repeat",backgroundSize:"cover"}}),r.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(21,42,22,0.18) 0%, rgba(21,42,22,0.48) 100%)"}}),r.jsx("button",{type:"button",className:"mg-home-reel-play",onClick:()=>{G(0),ne(0),V(!1),_(!0)},"aria-label":"Play royal fleet showcase reel",children:r.jsx(Gu,{size:34,fill:"#ffffff",stroke:"#ffffff",style:{marginLeft:"4px"}})}),r.jsxs("div",{style:{position:"absolute",bottom:"24px",left:"28px",right:"28px",display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:"10px 28px",textAlign:"center",color:"#ffffff",zIndex:2},children:[r.jsx("span",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.05rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"#c2a05b",textWrap:"pretty"},children:ml(Ht.weddingsServed)}),r.jsx("span",{style:{fontFamily:"DINLight, sans-serif",fontSize:"0.88rem",letterSpacing:"0.08em",textTransform:"uppercase",textWrap:"pretty"},children:ml(`${se.length} Curated Frames · Click Play`)})]})]})})})}),r.jsx("section",{className:"featured-cars bg-sand",style:{background:"#ebe7de",paddingTop:"95px",paddingBottom:"105px"},"aria-label":"Featured wedding rental cars",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-home-featured-header mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",margin:"0 auto",textAlign:"center",textWrap:"balance"},children:"FEATURED CARS FROM OUR WEDDING FLEET"}),r.jsxs("div",{className:"mg-home-featured-controls",children:[r.jsx("button",{type:"button",className:"mg-home-featured-prev mg-home-round-btn",onClick:()=>fe(O=>Math.max(0,O-1)),disabled:xe===0,"aria-label":"Previous fleet vehicles",children:r.jsx(Eu,{size:24,strokeWidth:2.25})}),r.jsx("button",{type:"button",className:"mg-home-featured-next mg-home-round-btn",onClick:()=>fe(O=>Math.min(Be.length-1,O+1)),disabled:xe>=Be.length-1,"aria-label":"Next fleet vehicles",children:r.jsx(Ii,{size:24,strokeWidth:2.25})})]})]}),r.jsx("div",{className:"mg-home-carousel-viewport mg-slide-right",children:r.jsx("div",{className:"mg-home-carousel-track",style:{transform:`translateX(-${xe*100}%)`},children:Be.map((O,U)=>r.jsx("div",{className:"mg-home-carousel-page",children:O.map($=>r.jsx(Dp,{car:$},$.slug))},`page-${U}`))})}),Be.length>1&&r.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"8px",margin:"12px 0 36px"},children:Be.map((O,U)=>r.jsx("button",{type:"button","aria-label":`Show fleet page ${U+1}`,onClick:()=>fe(U),style:{width:U===xe?"36px":"16px",height:"3px",border:"none",padding:0,cursor:"pointer",background:U===xe?"#7C5F25":"rgba(19,57,34,0.28)",transition:"width 0.3s ease, background 0.3s ease"}},`car-dot-${U}`))}),r.jsx("div",{style:{textAlign:"center",marginTop:"12px"},children:r.jsx(le,{to:"/fleet",className:"button stroke gold w250",children:"VIEW ALL RENTAL CARS"})})]})}),r.jsx("section",{className:"one-column-image bg-sand",style:{background:"#ebe7de",padding:"40px 0 70px"},children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"wrapper column-right mg-home-split-row",children:[r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-left",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/mercedes-maybach-s680.jpg",alt:"Mercedes-Maybach S680 bridal convoy and floral styling in Ranchi",loading:"lazy"})})}),r.jsxs("article",{className:"column mg-home-split-copy mg-slide-right",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"CONVOY & DECOR"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["Orchestrate an unmistakable baraat procession with coordinated multi-car escort convoys — pairing your flagship Rolls-Royce, Maybach, or Bentley with 3–4 matching Fortuner, Innova Hycross, or Mercedes family vehicles timed under one"," ","route lead."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Every booking includes paint-safe fresh floral & silk ribbon styling, with zero harsh tape or glue, backed by our"," ",r.jsxs("strong",{style:{fontFamily:"DINBoldCondensed, sans-serif",letterSpacing:"0.5px"},children:[Un.arrivalWindow," early arrival"]})," ","and peak-season standby backup vehicle policy."]}),r.jsx(le,{to:"/convoy",className:"button stroke gold w200",children:"READ MORE"})]})]}),r.jsxs("div",{className:"wrapper column-left mg-home-split-row reverse",children:[r.jsxs("article",{className:"column mg-home-split-copy mg-slide-left",children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"26px",textWrap:"balance"},children:"BARAAT & EVENTS"}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"16px",textWrap:"pretty"},children:["From royal open-canopy baraats and serene vidaais to sangeet nights and pre-wedding photoshoots, our chauffeur-driven fleet anchors celebrations across"," ",Zg(Ht.venues)," — with"," ",r.jsx("span",{style:{whiteSpace:"nowrap"},children:"white-glove"})," venue coordination at"," ","every porte-cochère."]}),r.jsxs("p",{style:{fontFamily:"DINLight, sans-serif",color:"#133922",fontSize:"0.98rem",lineHeight:1.75,marginBottom:"30px",textWrap:"pretty"},children:["Celebrating beyond the capital? We dispatch outstation wedding fleets across Jharkhand, including ",Zg(Bn.outstation),", with flatbed staging for heritage vintage classics and transparent ","highway quotes."]}),r.jsx(le,{to:"/events",className:"button stroke gold w200",children:"SEE PACKAGES"})]}),r.jsx("div",{className:"image-wrapper mg-home-split-media mg-slide-right",children:r.jsx("div",{className:"image mg-home-split-media-box",children:r.jsx("img",{src:"/weddingrental/showcase/rolls-royce-silver-ghost.jpg",alt:"1923 Rolls-Royce Silver Ghost vintage baraat procession in Ranchi",loading:"lazy"})})})]})]})}),r.jsx("section",{className:"partner-grid beige",style:{background:"#ebe7de",padding:"85px 0 95px"},"aria-label":"Ranchi venues and service partners",children:r.jsxs("div",{className:"mg-home-inner",children:[r.jsxs("div",{className:"heading mg-slide-left",style:{textAlign:"center"},children:[r.jsx("h2",{style:{fontFamily:"DINCondensed, sans-serif",color:"#133922",textTransform:"uppercase",letterSpacing:"0.3rem",lineHeight:"0.95em",marginBottom:"18px",textWrap:"balance"},children:"MEET OUR RANCHI VENUES & PARTNERS"}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"1.15rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"#7C5F25",margin:"0 auto",maxWidth:"780px",textWrap:"pretty"},children:"OPERATING IN RANCHI SINCE 2002 · CHAUFFEUR, DECOR, CONVOY & HOSPITALITY"})]}),r.jsx("div",{className:"grid mg-home-venues-grid mg-slide-right",children:zp.map(O=>r.jsx(le,{to:"/venues",className:"partner mg-home-partner-tile",children:r.jsxs("div",{className:"mg-partner-content",children:[r.jsx("span",{style:{display:"block",fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.22rem",letterSpacing:"0.08em",lineHeight:"1.1em",textTransform:"uppercase",color:"#133922"},children:O.name}),r.jsx("span",{style:{display:"block",marginTop:"6px",fontFamily:"DINLight, sans-serif",fontSize:"0.8rem",letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(19, 57, 34, 0.9)"},children:O.category})]})},O.slug))}),r.jsx("div",{style:{textAlign:"center",marginTop:"52px"},children:r.jsx(le,{to:"/venues",className:"button stroke gold w250",children:"EXPLORE ALL PARTNERS"})})]})}),r.jsx(na,{id:"contact"}),r.jsx(ia,{})]})},Op=["Rolls-Royce","Mercedes-Maybach","Bentley","Range Rover","BMW","Audi","Cadillac","Ford","Chevrolet","Volkswagen"];function $g(o){const c=o.toLowerCase(),d=Op.find(m=>c.includes(m.toLowerCase()));return d||o.replace(/^\d{4}\s+/,"").trim().split(" ")[0]||"Heritage"}const K1=(o,c)=>o==="luxury"||o==="vintage"||o==="all"?o:c,zu=o=>o.trim().replace(/\s+(\S+)$/," $1");function Q1(o){const c=v.useRef(null);return v.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const h=new IntersectionObserver(y=>{y.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),h.unobserve(x.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||h.observe(y)}),()=>h.disconnect()},[o]),c}const Jg=({initialCategory:o="all"})=>{const[c,d]=gb(),[u,m]=v.useState(()=>c.get("q")??""),[h,y]=v.useState(()=>K1(c.get("collection"),o)),[x,N]=v.useState(()=>c.get("brand")??"all"),[z,C]=v.useState("featured");v.useEffect(()=>{const q=c.get("collection");y(q==="luxury"||q==="vintage"||q==="all"?q:o)},[o,c]),v.useEffect(()=>{const q=c.get("brand");if(q!==null){const F=q.toLowerCase(),W=Op.find(xe=>xe.toLowerCase()===F||xe.toLowerCase().includes(F));N(W??q)}else N("all");const X=c.get("q");X!==null&&m(X)},[c]);const g=v.useMemo(()=>{const q=new Set;return st.forEach(X=>q.add($g(X.name))),Array.from(q).sort((X,F)=>X.localeCompare(F))},[]),T=q=>{const X=new URLSearchParams(c);q.q!==void 0&&(q.q.trim()?X.set("q",q.q.trim()):X.delete("q")),q.brand!==void 0&&(q.brand&&q.brand!=="all"?X.set("brand",q.brand):X.delete("brand")),q.collection!==void 0&&(q.collection!==o?X.set("collection",q.collection):X.delete("collection")),d(X,{replace:!0})},L=v.useMemo(()=>{const q=u.trim().toLowerCase(),F=[...st.filter(W=>{if(h!=="all"&&W.category!==h)return!1;if(x!=="all"){const fe=$g(W.name).toLowerCase(),Be=x.toLowerCase();if(fe!==Be&&!fe.includes(Be))return!1}return q?[W.name,W.category,W.year,W.chauffeurTier,W.decorStyle,W.locationHub,W.coverage,W.badgeAccent,W.description,W.plateCode,...W.specs.map(fe=>`${fe.label} ${fe.value}`),...W.highlights.flatMap(fe=>[fe.category,...fe.items])].join(" ").toLowerCase().includes(q):!0})];return z==="rate-asc"?F.sort((W,xe)=>W.baseRateInr-xe.baseRateInr):z==="rate-desc"?F.sort((W,xe)=>xe.baseRateInr-W.baseRateInr):z==="year-desc"&&F.sort((W,xe)=>Number(xe.year)-Number(W.year)),F},[x,h,u,z]),B=v.useMemo(()=>L.filter(q=>q.category==="luxury"),[L]),_=v.useMemo(()=>L.filter(q=>q.category==="vintage"),[L]),H=u.trim().length>0||h!==o||x!=="all"||z!=="featured",V=h==="all"&&z==="featured"&&!u.trim()&&x==="all",Q=()=>{m(""),y(o),N("all"),C("featured"),d({},{replace:!0})},G=o==="vintage"||h==="vintage"?"HERITAGE VINTAGE FLEET":h==="luxury"?"ROYAL LUXURY FLEET":"OUR WEDDING FLEET",Y=o==="vintage"||h==="vintage"?"CENTENARY & CLASSIC COLLECTION · RANCHI":h==="luxury"?"MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI":"12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES",ne=Q1(`${h}-${x}-${z}-${u}-${L.length}`),se=q=>r.jsx("div",{className:"fleet-cards-grid",children:q.map(X=>r.jsx(Dp,{car:X},X.slug))});return r.jsxs("main",{ref:ne,className:"fleet-page",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{className:"fleet-inner",children:[r.jsxs("header",{className:"fleet-header",children:[r.jsx("p",{className:"fleet-eyebrow",children:Y}),r.jsx("h1",{children:G}),r.jsx("p",{className:"fleet-lead",children:zu("Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery.")})]}),r.jsxs("div",{className:"search-filter-wrapper fleet-filter-bar",role:"search","aria-label":"Filter wedding fleet",children:[r.jsxs("div",{className:"search-wrapper fleet-search-box",children:[r.jsx("span",{className:"fleet-search-icon","aria-hidden":"true",children:r.jsx(To,{size:20,strokeWidth:2.2})}),r.jsx("input",{type:"text",className:"fleet-search-input",value:u,onChange:q=>{m(q.target.value),T({q:q.target.value})},placeholder:"Search model, marque, or feature...","aria-label":"Search model, marque, or feature"}),u&&r.jsx("button",{type:"button",className:"fleet-clear-query",onClick:()=>{m(""),T({q:""})},"aria-label":"Clear search query",children:r.jsx(ba,{size:18})})]}),r.jsxs("div",{className:"filter fleet-filters-group",children:[r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Collection"}),r.jsxs("select",{className:"fleet-select",value:h,onChange:q=>{const X=q.target.value;y(X),T({collection:X})},children:[r.jsx("option",{value:"all",children:"All"}),r.jsx("option",{value:"luxury",children:"Royal Luxury"}),r.jsx("option",{value:"vintage",children:"Heritage Vintage"})]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Brand"}),r.jsxs("select",{className:"fleet-select",value:x,onChange:q=>{N(q.target.value),T({brand:q.target.value})},children:[r.jsx("option",{value:"all",children:"All Marques"}),g.map(q=>r.jsx("option",{value:q,children:q},q))]})]}),r.jsxs("label",{className:"fleet-select-cell",children:[r.jsx("span",{className:"fleet-select-label",children:"Sort"}),r.jsxs("select",{className:"fleet-select",value:z,onChange:q=>C(q.target.value),children:[r.jsx("option",{value:"featured",children:"Featured"}),r.jsx("option",{value:"rate-asc",children:"Rate: Low to High"}),r.jsx("option",{value:"rate-desc",children:"Rate: High to Low"}),r.jsx("option",{value:"year-desc",children:"Year"})]})]}),r.jsxs("button",{type:"button",className:"filter-reset fleet-reset-btn",onClick:Q,"aria-label":"Reset all filters",title:"Reset filters",children:[r.jsx(u1,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"Reset"})]})]})]}),r.jsxs("div",{className:"fleet-status-row",children:[r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx(v1,{size:16,color:"#7C5F25","aria-hidden":"true"}),r.jsxs("span",{children:["Showing ",L.length," of ",st.length," vehicles",x!=="all"?` · ${x}`:""]})]}),r.jsx("div",{className:"fleet-category-pills",role:"group","aria-label":"Quick collection switcher",children:[{id:"all",label:"All (12)"},{id:"luxury",label:"Royal Luxury (6)"},{id:"vintage",label:"Heritage Vintage (6)"}].map(q=>r.jsx("button",{type:"button",className:`fleet-pill ${h===q.id?"active":""}`,onClick:()=>{y(q.id),T({collection:q.id})},children:q.label},q.id))})]}),L.length===0?r.jsxs("div",{className:"fleet-empty",children:[r.jsx("h2",{children:"NO MATCHING VEHICLES"}),r.jsx("p",{children:zu("Try clearing your marque filter or searching for a broader feature like “V12”, “Patratu”, or “Open-top”.")}),r.jsx("button",{type:"button",className:"button stroke gold w250",onClick:Q,children:"RESET ALL FILTERS"})]}):V?r.jsxs(r.Fragment,{children:[B.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Royal Luxury Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:"ROYAL LUXURY COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[B.length," Flagships · 8 hrs / 80 km base"]})]}),se(B)]}),_.length>0&&r.jsxs("section",{className:"fleet-group-section","aria-label":"Heritage Vintage Collection",children:[r.jsxs("div",{className:"fleet-group-head mg-slide-right",children:[r.jsx("h2",{children:"HERITAGE VINTAGE COLLECTION"}),r.jsxs("span",{className:"fleet-group-count",children:[_.length," Classics · 6 hrs local base"]})]}),se(_)]})]}):r.jsxs("section",{className:"fleet-group-section","aria-label":"Filtered Fleet Results",children:[H&&r.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[r.jsx("h2",{children:x!=="all"?`${x.toUpperCase()} SELECTION`:h==="vintage"?"HERITAGE VINTAGE RESULTS":h==="luxury"?"ROYAL LUXURY RESULTS":"FILTERED RESULTS"}),r.jsxs("span",{className:"fleet-group-count",children:[L.length," Matched"]})]}),se(L)]}),r.jsxs("div",{className:"fleet-note-strip mg-slide-right",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Planning a Multi-Car Baraat Convoy?"}),r.jsx("p",{children:zu("Pair any flagship Rolls-Royce, Maybach, or Heritage Vintage car with coordinated Mercedes, BMW, Audi, or SUV family escort vehicles dressed in matching paint-safe florals.")})]}),r.jsx(le,{to:"/convoy",className:"button stroke gold w250",children:"VIEW CONVOY PACKAGES"})]})]}),r.jsx(na,{id:"fleet-inquiry"}),r.jsx(ia,{})]})},X1=({isOpen:o,onClose:c,carTitle:d,images:u,initialIndex:m=0})=>{const[h,y]=v.useState(m),[x,N]=v.useState(!0),[z,C]=v.useState(0),g=u.length>0?u:["/weddingrental/showcase/rolls-royce-ghost.jpg"];if(v.useEffect(()=>{o&&(y(m),C(0),N(!0))},[o,m]),v.useEffect(()=>{if(!o)return;const B=_=>{_.key==="Escape"?c():_.key==="ArrowRight"?(y(H=>(H+1)%g.length),C(0)):_.key==="ArrowLeft"?(y(H=>(H-1+g.length)%g.length),C(0)):_.key===" "&&(_.preventDefault(),N(H=>!H))};return window.addEventListener("keydown",B),()=>window.removeEventListener("keydown",B)},[o,c,g.length]),v.useEffect(()=>{if(!o||!x||g.length<=1)return;const B=50,H=B/3600*100,V=window.setInterval(()=>{C(Q=>Q+H>=100?(y(G=>(G+1)%g.length),0):Q+H)},B);return()=>window.clearInterval(V)},[o,x,g.length]),!o)return null;const T=()=>{y(B=>(B-1+g.length)%g.length),C(0)},L=()=>{y(B=>(B+1)%g.length),C(0)};return r.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`${d} Gallery Reel`,style:{position:"fixed",inset:0,zIndex:5e3,backgroundColor:"rgba(34, 4, 11, 0.96)",backdropFilter:"blur(12px)",color:"var(--color-ivory)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"1.75em var(--gutter)"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Gallery Reel"}),r.jsx("h2",{className:"heading-xs",style:{marginTop:"0.2em",color:"var(--color-ivory)"},children:d})]}),r.jsxs("button",{type:"button",onClick:c,className:"hover-text eyebrow paragraph-xs","aria-label":"Close gallery reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-ivory)"},children:[r.jsx("span",{children:"CLOSE"}),r.jsx(ba,{size:16,"aria-hidden":"true"})]})]}),r.jsxs("div",{style:{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",margin:"1.5em 0",overflow:"hidden",border:"0.5px solid var(--color-gold-dim)",backgroundColor:"var(--color-wine-deep)"},children:[r.jsx("img",{src:g[h],alt:`${d} editorial view ${h+1}`,style:{width:"100%",height:"100%",maxHeight:"68dvh",objectFit:"cover"}}),g.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",onClick:T,"aria-label":"Previous gallery frame",style:{position:"absolute",left:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(m1,{size:16})}),r.jsx("button",{type:"button",onClick:L,"aria-label":"Next gallery frame",style:{position:"absolute",right:"1em",top:"50%",transform:"translateY(-50%)",width:"2.75em",height:"2.75em",borderRadius:"999px",backgroundColor:"rgba(34, 4, 11, 0.78)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-gold)",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx(p1,{size:16})})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25em",borderTop:"0.5px solid var(--color-gold-dim)",paddingTop:"1em"},children:[r.jsxs("button",{type:"button",onClick:()=>N(B=>!B),"aria-label":x?"Pause reel":"Play reel",style:{display:"inline-flex",alignItems:"center",gap:"0.5em",color:"var(--color-gold)",minWidth:"5.5em"},children:[x?r.jsx(jp,{size:16}):r.jsx(Gu,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:x?"PAUSE":"PLAY"})]}),r.jsx("div",{style:{flex:1,display:"flex",alignItems:"center",gap:"0.5em"},children:g.map((B,_)=>{const H=_===h,V=H?z:_<h?100:0;return r.jsx("button",{type:"button","aria-label":`Jump to frame ${_+1}`,onClick:()=>{y(_),C(0)},style:{flex:1,height:"4px",backgroundColor:"rgba(212, 175, 55, 0.22)",position:"relative",overflow:"hidden"},children:r.jsx("span",{style:{position:"absolute",inset:0,width:`${V}%`,backgroundColor:"var(--color-gold)",transition:H?"none":"width 0.25s ease"}})},`${B}-${_}`)})}),r.jsxs("span",{className:"paragraph-xs eyebrow",style:{color:"var(--color-ivory-muted)",fontVariantNumeric:"tabular-nums"},children:[String(h+1).padStart(2,"0")," / ",String(g.length).padStart(2,"0")]})]})]})},Du=[{id:"kanke-road",label:"Kanke Road",surcharge:0},{id:"morabadi",label:"Morabadi",surcharge:0},{id:"bariatu",label:"Bariatu",surcharge:0},{id:"ormanjhi",label:"Ormanjhi",surcharge:2500},{id:"patratu-valley",label:"Patratu Valley",surcharge:4500}],Ou=[{id:"baraat-4h",label:"Baraat Arrival · 4 Hrs",multiplier:.75},{id:"wedding-8h",label:"Full Wedding Day · 8 Hrs",multiplier:1},{id:"royal-24h",label:"Royal Weekend · 24 Hrs",multiplier:2.1}],Mu=[{id:"marigold-rose",label:"Fresh Marigold & Rose",cost:3500},{id:"white-orchid",label:"White Orchid Minimal",cost:5500},{id:"unadorned",label:"Unadorned (Factory Finish)",cost:0}],xa=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),F1=({isOpen:o,onClose:c,car:d})=>{const[u,m]=v.useState("2026-11-24"),[h,y]=v.useState("kanke-road"),[x,N]=v.useState("wedding-8h"),[z,C]=v.useState("marigold-rose"),[g,T]=v.useState(!1),L=v.useMemo(()=>Du.find(Y=>Y.id===h)??Du[0],[h]),B=v.useMemo(()=>Ou.find(Y=>Y.id===x)??Ou[1],[x]),_=v.useMemo(()=>Mu.find(Y=>Y.id===z)??Mu[0],[z]),H=v.useMemo(()=>{const Y=Math.round(d.baseRateInr*B.multiplier),ne=Y+L.surcharge+_.cost;return{packageRate:Y,zoneSurcharge:L.surcharge,decorCost:_.cost,total:ne}},[d.baseRateInr,B.multiplier,L.surcharge,_.cost]);if(!o)return null;const V=["WEDDING CAR RENTAL RANCHI — RESERVATION BRIEF",`Vehicle: ${d.name} (${d.year}, ${d.category.toUpperCase()})`,`Chauffeur: ${d.chauffeur} · Dispatch Hub: ${d.hub}`,`Wedding Date: ${u||"TBD"}`,`Ranchi Venue Zone: ${L.label}`,`Service Package: ${B.label}`,`Floral Decor: ${_.label}`,"---",`Package Fare: ${xa(H.packageRate)}`,`Zone Dispatch: ${xa(H.zoneSurcharge)}`,`Floral Styling: ${xa(H.decorCost)}`,`Estimated Total: ${xa(H.total)}`].join(`
`),Q=`mailto:bookings@weddingcarrentalranchi.in?subject=${encodeURIComponent(`Wedding Car Inquiry: ${d.name} (${u||"Date TBD"})`)}&body=${encodeURIComponent(V)}`,G=async()=>{try{await navigator.clipboard.writeText(V),T(!0),window.setTimeout(()=>T(!1),2e3)}catch{T(!1)}};return r.jsx("div",{role:"dialog","aria-modal":"true","aria-label":`Book ${d.name}`,style:{position:"fixed",inset:0,zIndex:5200,backgroundColor:"rgba(34, 4, 11, 0.88)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.25em",overflowY:"auto"},onClick:Y=>{Y.target===Y.currentTarget&&c()},children:r.jsxs("div",{style:{width:"100%",maxWidth:"44em",backgroundColor:"var(--color-wine)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"2em",position:"relative",maxHeight:"92dvh",overflowY:"auto"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",borderBottom:"0.5px solid var(--color-gold-dim)",paddingBottom:"1em",marginBottom:"1.5em"},children:[r.jsxs("div",{children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Ranchi Wedding Reservation & Instant Fare Estimator"}),r.jsx("h2",{className:"heading-s",style:{marginTop:"0.25em",color:"var(--color-ivory)"},children:d.name})]}),r.jsx("button",{type:"button",onClick:c,"aria-label":"Close booking estimator",style:{color:"var(--color-ivory-muted)",padding:"0.25em"},children:r.jsx(ba,{size:20})})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(16em, 1fr))",gap:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Wedding Date"}),r.jsx("input",{type:"date",value:u,onChange:Y=>m(Y.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"}})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Ranchi Venue / Zone"}),r.jsx("select",{value:h,onChange:Y=>y(Y.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Du.map(Y=>r.jsxs("option",{value:Y.id,children:[Y.label," ",Y.surcharge>0?`(+${xa(Y.surcharge)})`:"(Included)"]},Y.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Service Package"}),r.jsx("select",{value:x,onChange:Y=>N(Y.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Ou.map(Y=>r.jsx("option",{value:Y.id,children:Y.label},Y.id))})]}),r.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:"0.4em"},children:[r.jsx("span",{className:"eyebrow paragraph-xxs",style:{color:"var(--color-gold)"},children:"Floral Decor Styling"}),r.jsx("select",{value:z,onChange:Y=>C(Y.target.value),style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",padding:"0.75em 0.9em",fontFamily:"var(--font-sans)",fontSize:"0.95em"},children:Mu.map(Y=>r.jsxs("option",{value:Y.id,children:[Y.label," ",Y.cost>0?`(+${xa(Y.cost)})`:""]},Y.id))})]})]}),r.jsxs("div",{style:{backgroundColor:"var(--color-wine-deep)",border:"0.5px solid var(--color-gold-dim)",padding:"1.25em",marginBottom:"1.5em"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsx("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:B.label}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:xa(H.packageRate)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.6em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.6em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Zone Dispatch (",L.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:xa(H.zoneSurcharge)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",paddingBottom:"0.75em",borderBottom:"0.5px solid var(--color-gold-dim)",marginBottom:"0.75em"},children:[r.jsxs("span",{className:"paragraph-s",style:{color:"var(--color-ivory-muted)"},children:["Floral Styling (",_.label,")"]}),r.jsx("span",{className:"paragraph-s",style:{fontVariantNumeric:"tabular-nums"},children:xa(H.decorCost)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[r.jsx("span",{className:"eyebrow paragraph-xs",style:{color:"var(--color-gold)"},children:"Estimated Total (Chauffeur & Fuel Included)"}),r.jsx("span",{className:"heading-s","data-testid":"booking-total",style:{color:"var(--color-gold-light)",fontVariantNumeric:"tabular-nums"},children:xa(H.total)})]})]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"1em",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("button",{type:"button",onClick:G,style:{display:"inline-flex",alignItems:"center",gap:"0.5em",padding:"0.8em 1.25em",border:"0.5px solid var(--color-gold-dim)",color:"var(--color-ivory)",backgroundColor:"var(--color-wine-mid)"},children:[g?r.jsx(Vl,{size:16,color:"#D4AF37"}):r.jsx(Vb,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:g?"Copied Brief":"Copy Booking Brief"})]}),r.jsxs("a",{href:Q,style:{display:"inline-flex",alignItems:"center",gap:"0.6em",padding:"0.85em 1.5em",backgroundColor:"var(--color-gold)",color:"var(--color-wine-deep)",fontWeight:600},children:[r.jsx(ko,{size:16}),r.jsx("span",{className:"eyebrow paragraph-xs",children:"Dispatch Booking Email"})]})]})]})})},ku=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),ea=o=>o.trim().replace(/\s+(\S+)$/," $1"),Il=o=>{const c=ea(o),d=c.split(/(white-glove)/gi);return d.length===1?c:d.map((u,m)=>/^white-glove$/i.test(u)?r.jsx("span",{style:{whiteSpace:"nowrap"},children:u},m):u)};function Z1(o){const c=v.useRef(null);return v.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const h=new IntersectionObserver(y=>{y.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),h.unobserve(x.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||h.observe(y)}),()=>h.disconnect()},[o]),c}const $1=()=>{const{slug:o}=pp(),c=v.useMemo(()=>(o?D1(o):void 0)??st[0],[o]),d=v.useMemo(()=>O1(c.slug),[c.slug]),u=Z1(c.slug),[m,h]=v.useState(c.showcaseImg),[y,x]=v.useState(!1),[N,z]=v.useState(0),[C,g]=v.useState(!1);v.useEffect(()=>{h(c.showcaseImg),x(!1),z(0),g(!1),window.scrollTo(0,0)},[c.slug,c.showcaseImg]);const T=v.useMemo(()=>{const G=[],Y=ne=>{ne&&!G.includes(ne)&&G.push(ne)};return Y(c.showcaseImg),c.galleryImages.forEach(Y),c.realEvents.forEach(ne=>Y(ne.src)),G},[c.showcaseImg,c.galleryImages,c.realEvents]),L=G=>{if(!G){z(0),x(!0);return}const Y=T.indexOf(G);z(Y>=0?Y:0),x(!0)},B=()=>{const G=document.getElementById("car-inquiry");G?G.scrollIntoView({behavior:"smooth",block:"start"}):g(!0)},_=c.packageBreakdown,H=Vn(c.name),V=c.category==="luxury"?"LUXURY":"VINTAGE",Q=c.category==="luxury"?"/fleet?collection=luxury":"/vintage";return r.jsxs("main",{ref:u,className:"car-detail-mg",children:[r.jsx("style",{children:`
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
      `}),r.jsxs("section",{className:"detail-inner",children:[r.jsxs("nav",{className:"detail-breadcrumb","aria-label":"Breadcrumb",children:[r.jsx(le,{to:"/fleet",children:"FLEET"}),r.jsx(Ii,{size:14,"aria-hidden":"true"}),r.jsx(le,{to:Q,children:V}),r.jsx(Ii,{size:14,"aria-hidden":"true"}),r.jsx("span",{className:"current",children:c.name})]}),r.jsxs("header",{className:"detail-header",children:[r.jsxs("div",{children:[r.jsxs("span",{className:"detail-badge",children:[c.badgeAccent," · ",c.locationHub]}),r.jsx("h1",{children:c.name}),r.jsxs("p",{className:"detail-subtitle",children:[Il(c.chauffeurTier)," · ",c.seating," · Plate ",c.plateCode]})]}),r.jsxs("div",{className:"detail-meta-strip",children:[r.jsxs("div",{className:"detail-misc-line",children:[r.jsxs("span",{children:["YEAR ",c.year]}),r.jsx("span",{className:"sep",children:"|"}),r.jsx("span",{children:_.baseDurationKm})]}),r.jsx("h3",{className:"detail-rate",children:c.rate}),r.jsxs("div",{className:"detail-cta-row",children:[r.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",className:"detail-btn-solid-gold",children:[r.jsx(_o,{size:18,"aria-hidden":"true"}),r.jsx("span",{children:"WHATSAPP AVAILABILITY"})]}),r.jsx("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:B,children:"REQUEST BOOKING"}),r.jsxs("button",{type:"button",className:"button stroke gold detail-btn-inline",onClick:()=>g(!0),children:[r.jsx(zb,{size:16,"aria-hidden":"true"}),r.jsx("span",{children:"ESTIMATOR"})]})]})]})]}),r.jsxs("div",{className:"detail-gallery-stage",children:[r.jsxs("button",{type:"button",className:"detail-main-image-btn",onClick:()=>L(m),"aria-label":`Open ${c.name} full gallery lightbox`,children:[r.jsx("img",{src:m,alt:`${c.name} showcase`}),r.jsxs("span",{className:"detail-zoom-pill",children:[r.jsx(Wb,{size:16,"aria-hidden":"true"}),r.jsxs("span",{children:["VIEW GALLERY (",T.length,")"]})]})]}),T.length>1&&r.jsx("div",{className:"detail-thumbs",role:"list","aria-label":"Vehicle gallery thumbnails",children:T.map((G,Y)=>r.jsx("button",{type:"button",className:`detail-thumb-btn ${m===G?"active":""}`,onClick:()=>{h(G),L(G)},"aria-label":`View ${c.name} photo ${Y+1}`,children:r.jsx("img",{src:G,alt:`${c.name} gallery thumbnail ${Y+1}`})},`${G}-${Y}`))})]})]}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"TECHNICAL & PACKAGE DATA"}),r.jsx("p",{className:"detail-section-sub",children:"Transparent Ranchi Chauffeur Tariff · Zero Hidden Surcharges"}),r.jsxs("div",{className:"specs-two-col",children:[r.jsxs("div",{className:"spec-table mg-slide-left",role:"table","aria-label":`${c.name} specifications`,children:[r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Collection"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.category==="luxury"?"Royal Luxury Fleet":"Heritage Vintage Fleet"})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Model Year"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.year})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Dispatch Hub"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.locationHub})]}),r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:"Service Coverage"}),r.jsx("span",{className:"spec-val",role:"cell",children:c.coverage})]}),c.specs.map(G=>r.jsxs("div",{className:"spec-row",role:"row",children:[r.jsx("span",{className:"spec-key",role:"rowheader",children:G.label}),r.jsx("span",{className:"spec-val",role:"cell",children:Il(G.value)})]},G.label))]}),r.jsxs("div",{className:"package-card-grid mg-slide-right",children:[r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Cp,{size:14,"aria-hidden":"true"}),"Base Duration & Distance"]}),r.jsx("p",{className:"package-cell-value",children:_.baseDurationKm}),r.jsx("p",{className:"package-cell-copy",children:ea(`Standard rate: ${c.rate}`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsx("span",{className:"package-cell-label",children:"Extra Hour / Extra Km Rate"}),r.jsxs("p",{className:"package-cell-value",children:[ku(_.extraHourRateInr)," / hr"]}),r.jsx("p",{className:"package-cell-copy",children:ea(`Extra distance: ${ku(_.extraKmRateInr)} / km beyond base limit`)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx($b,{size:14,"aria-hidden":"true"}),"Fuel Included"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:ea(_.fuelIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(Ep,{size:14,"aria-hidden":"true"}),"Uniformed Chauffeur"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:Il(_.chauffeurIncluded)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(qu,{size:14,"aria-hidden":"true"}),"Included Floral / Ribbon Decor"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:ea(_.floralDecorOptions.included)})]}),r.jsxs("div",{className:"package-cell",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(qu,{size:14,"aria-hidden":"true"}),"Custom Floral Upgrade"]}),r.jsx("p",{className:"package-cell-copy",style:{marginTop:2},children:ea(_.floralDecorOptions.customizable)})]}),r.jsxs("div",{className:"package-cell full",children:[r.jsxs("span",{className:"package-cell-label",children:[r.jsx(ed,{size:14,"aria-hidden":"true"}),"Multi-Car Baraat Convoy Package"]}),r.jsx("p",{className:"package-cell-value",children:_.convoyPackage.title}),r.jsx("p",{className:"package-cell-copy",children:ea(_.convoyPackage.composition)}),r.jsx("p",{className:"package-cell-copy",children:ea(_.convoyPackage.note)}),r.jsxs("div",{className:"convoy-rate-line",children:[r.jsxs("span",{className:"convoy-rate-num",children:["Starting ",ku(_.convoyPackage.startingRateInr)]}),r.jsx(le,{to:"/convoy",className:"button stroke gold",style:{color:"#ffffff",padding:"12px 20px"},children:"EXPLORE CONVOY TIERS"})]})]})]})]})]})}),r.jsx("section",{className:"detail-section sand",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"DESCRIPTION"}),r.jsx("p",{className:"detail-section-sub",children:"Crafted for Ranchi Baraats, Vidaais & Grand Receptions"}),r.jsxs("div",{className:"description-grid",children:[r.jsxs("div",{className:"mg-slide-left",children:[r.jsx("p",{className:"description-copy",children:Il(c.description)}),r.jsx("div",{className:"highlights-grid",children:c.highlights.map(G=>r.jsxs("div",{className:"highlight-box",children:[r.jsx("h4",{children:Il(G.category)}),r.jsx("ul",{children:G.items.map(Y=>r.jsxs("li",{children:[r.jsx(Vl,{size:15,color:"#7C5F25",style:{flexShrink:0},"aria-hidden":"true"}),r.jsx("span",{children:Il(Y)})]},Y))})]},G.category))})]}),r.jsx("div",{className:"reviews-stack mg-slide-right",children:c.reviews.map((G,Y)=>r.jsxs("blockquote",{className:"review-card",style:{margin:0},children:[r.jsx("div",{style:{display:"inline-flex",gap:4},"aria-label":`${G.rating} out of 5 stars`,children:[1,2,3,4,5].map(ne=>r.jsx(w1,{size:14,fill:ne<=Math.round(G.rating)?"#7C5F25":"transparent",stroke:"#7C5F25","aria-hidden":"true"},ne))}),r.jsxs("p",{className:"review-quote",children:["“",Il(G.quote),"”"]}),r.jsx("div",{className:"review-author",children:G.author})]},Y))})]}),r.jsxs("div",{className:"trust-inline-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsx("strong",{children:Un.title}),r.jsx("span",{children:ea(`${Ht.title} · ${Ht.weddingsServed} · Arrives ${Un.arrivalWindow} early with standby backup support.`)})]}),r.jsx(le,{to:"/faq",className:"button stroke gold",style:{color:"#ffffff"},children:"READ BOOKING FAQ"})]})]})}),r.jsx("section",{className:"detail-section grey",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("h2",{className:"detail-section-title",children:"REAL EVENT GALLERY & CLIPS"}),r.jsx("p",{className:"detail-section-sub",children:"Verified Ranchi Weddings & Upcoming Couple Media Slots"}),r.jsx("div",{className:"events-grid-mg",children:c.realEvents.map((G,Y)=>G.src?r.jsxs("button",{type:"button",className:`event-photo-tile ${Y%2===0?"mg-slide-left":"mg-slide-right"}`,onClick:()=>L(G.src),"aria-label":`Open ${G.title} at ${G.venue}`,children:[r.jsxs("div",{className:"event-photo-frame",children:[r.jsx("img",{src:G.src,alt:`${G.title} — ${G.venue}`}),r.jsxs("span",{className:"event-badge-overlay",children:[r.jsx(Uu,{size:13,"aria-hidden":"true"}),r.jsx("span",{children:G.kind==="clip"?"EVENT CLIP":"REAL PHOTO"})]})]}),r.jsxs("div",{className:"event-body",children:[r.jsx("p",{className:"event-venue",children:G.venue}),r.jsx("h3",{className:"event-title",children:G.title}),r.jsx("p",{className:"event-caption",children:ea(G.caption)})]})]},G.id):r.jsxs("div",{className:`event-placeholder-tile ${Y%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{children:[r.jsx("div",{className:"placeholder-icon-badge","aria-hidden":"true",children:G.kind==="clip"?r.jsx(Xb,{size:20}):r.jsx(Uu,{size:20})}),r.jsx("span",{className:"placeholder-tag",children:G.kind==="clip"?"WEDDING CLIP SLOT":"CLIENT PHOTO SLOT"}),r.jsx("p",{className:"event-venue",children:G.venue}),r.jsx("h3",{className:"event-title",children:G.title})]}),r.jsx("p",{className:"event-caption",children:ea(G.caption)})]},G.id))})]})}),r.jsx("section",{className:"next-car-band",children:r.jsxs("div",{className:"detail-inner",children:[r.jsx("p",{className:"detail-section-sub",style:{marginBottom:18},children:"NEXT VEHICLE"}),r.jsxs("div",{className:"next-car-card",children:[r.jsx(le,{to:`/car/${d.slug}`,className:"next-car-image mg-slide-left",children:r.jsx("img",{src:d.showcaseImg,alt:d.name})}),r.jsxs("div",{className:"next-car-copy mg-slide-right",children:[r.jsxs("div",{className:"next-car-meta",children:[d.category==="luxury"?"ROYAL LUXURY":"HERITAGE VINTAGE"," · YEAR"," ",d.year," · ",d.packageBreakdown.baseDurationKm]}),r.jsx("h3",{children:d.name}),r.jsx("p",{className:"next-car-rate",children:d.rate}),r.jsx(le,{to:`/car/${d.slug}`,className:"button stroke gold w250",children:r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[r.jsx("span",{children:"EXPLORE VEHICLE"}),r.jsx(Eb,{size:16,"aria-hidden":"true"})]})})]})]})]})}),r.jsx(na,{id:"car-inquiry",preselectedCar:c.name}),r.jsx(ia,{}),r.jsx(X1,{isOpen:y,onClose:()=>x(!1),carTitle:c.name,images:T,initialIndex:N}),r.jsx(F1,{isOpen:C,onClose:()=>g(!1),car:{name:c.name,slug:c.slug,category:c.category,baseRateInr:c.baseRateInr,year:Number(c.year)||2024,hub:c.locationHub,chauffeur:c.chauffeurTier}})]})},J1=o=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(o),je=o=>o.trim().replace(/\s+(\S+)$/," $1"),Mp=o=>{const c=je(o),d=c.split(/(white-glove)/gi);return d.length===1?c:d.map((u,m)=>/^white-glove$/i.test(u)?r.jsx("span",{style:{whiteSpace:"nowrap"},children:u},m):u)};function gl(o){const c=v.useRef(null);return v.useEffect(()=>{const d=c.current;if(!d)return;const u=Array.from(d.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(u.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){u.forEach(y=>y.classList.add("is-visible"));return}const h=new IntersectionObserver(y=>{y.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),h.unobserve(x.target))})},{threshold:.12});return u.forEach(y=>{y.classList.contains("is-visible")||h.observe(y)}),()=>h.disconnect()},[o]),c}const pl=`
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
`,yl=({eyebrow:o,title:c,lead:d})=>r.jsx("section",{className:"info-hero",children:r.jsxs("div",{className:"info-container",children:[r.jsx("p",{className:"info-eyebrow",children:o}),r.jsx("h1",{children:c}),r.jsx("p",{className:"info-hero-lead",children:Mp(d)})]})}),W1=[{year:"2002",title:"Founded on Kanke Road, Ranchi",detail:"Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures."},{year:"2011",title:"Preferred Partner Across Ranchi Hotels",detail:"Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals."},{year:"2018",title:"Heritage Vintage Restoration Wing",detail:"Introduced flatbed-staged classics including the 1923 Rolls-Royce Silver Ghost, 1956 Cadillac Series 62, and 1966 Eldorado convertible."},{year:"2026",title:"1,400+ Royal Baraats & Vidaais",detail:"Operating Jharkhand’s most trusted fleet of 12 flagship luxury and vintage cars with dedicated standby backup protection on peak lagan dates."}],P1=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:`EST. ${Ht.since} · RANCHI, JHARKHAND`,title:"ABOUT OUR HERITAGE",lead:Ht.summary}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-stats-grid",children:[r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"2002"}),r.jsx("p",{className:"info-stat-label",children:"Serving Ranchi Since"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"1,400+"}),r.jsx("p",{className:"info-stat-label",children:"Royal Baraats & Vidaais"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"30–45 MIN"}),r.jsx("p",{className:"info-stat-label",children:"Early Muhurat Arrival"})]}),r.jsxs("div",{className:"info-stat-card",children:[r.jsx("p",{className:"info-stat-num",children:"12"}),r.jsx("p",{className:"info-stat-label",children:"Luxury & Vintage Icons"})]})]})})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsx("div",{className:"info-image-frame mg-slide-left",children:r.jsx("img",{src:"/weddingrental/showcase/rolls-royce-ghost.jpg",alt:"Rolls-Royce Ghost flagship staged in Ranchi"})}),r.jsxs("div",{className:"info-split-copy mg-slide-right",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:Ht.title}),r.jsx("h2",{className:"info-band-title",children:"RANCHI'S WEDDING TRANSPORT ATELIER"}),r.jsx("p",{className:"info-copy",children:je(`Across ${Ht.venues.join(", ")}, our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs.`)}),r.jsxs("p",{className:"info-copy",children:[r.jsxs("strong",{children:[Un.title,":"]})," ",je(Un.description)]}),r.jsxs("div",{className:"info-cta-row",children:[r.jsx(le,{to:"/fleet",className:"button stroke gold w250",children:"EXPLORE THE FLEET"}),r.jsx(le,{to:"/faq",className:"button stroke gold w200",children:"READ POLICIES"})]})]})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CHAUFFEUR & PROTOCOL STANDARDS"}),r.jsxs("p",{className:"info-band-sub",children:["Strictly Chauffeur-Driven ·"," ",r.jsx("span",{style:{whiteSpace:"nowrap"},children:"White-Glove"})," Ceremonial Dress Code"]}),r.jsxs("div",{className:"info-grid-3",children:[r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(Ep,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Modern Luxury Livery"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:je("Chauffeurs assigned to the Rolls-Royce Ghost, Maybach S680, Bentley, Range Rover, BMW 7 Series, and Audi A8 L arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol.")})]}),r.jsxs("article",{className:"info-card mg-slide-right",children:[r.jsx(Np,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Vintage Concours Attire"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:je("Heritage models including the 1923 Rolls-Royce Silver Ghost are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant.")})]}),r.jsxs("article",{className:"info-card mg-slide-left",children:[r.jsx(ed,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Standby Backup Guarantee"}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:je("During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips.")})]})]})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"OUR JOURNEY"}),r.jsx("p",{className:"info-band-sub",children:"Two Decades of Royal Arrivals Across Jharkhand"}),r.jsx("div",{children:W1.map((c,d)=>r.jsxs("div",{className:`info-milestone-row ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("div",{className:"info-milestone-year",children:c.year}),r.jsxs("div",{children:[r.jsx("h3",{className:"info-milestone-title",children:c.title}),r.jsx("p",{className:"info-copy",style:{margin:0},children:je(c.detail)})]})]},c.year))})]})}),r.jsx(na,{id:"about-inquiry"}),r.jsx(ia,{})]})},e2=[{name:"THE ROYAL BARAAT TRIO",tier:"FLAGSHIP + 2 LUXURY ESCORTS",rate:145e3,composition:"Rolls-Royce Ghost lead + 2 Mercedes-Maybach / BMW 7 Series escorts",highlights:["Matching ivory phalaenopsis orchid & silk ribbon styling","Dedicated route pilot & 30–45 min early venue staging","Synchronized portico entrance at Chanakya BNR or Radisson Blu"]},{name:"GROOM + FAMILY CONVOY",tier:"4-TO-5 VEHICLE PROCESSION",rate:108e3,composition:"Mercedes-Maybach S680 bridal lead + 2 Audi A8 L family sedans + optional SUVs",highlights:["Coordinated colour-matched garlands across every vehicle","Chauffeurs connected via live dispatch radio & GPS share","Flexible extra-hour standby buffer for late-night vidaais"]},{name:"MAHARAJA CENTENARY COMBO",tier:"HERITAGE BARAAT + AC VIDAAI",rate:175e3,composition:"1923 Rolls-Royce Silver Ghost + Rolls-Royce Ghost (AC) + 1 escort sedan",highlights:["Open-canopy vintage drama for the evening baraat procession","Whisper-quiet air-conditioned flagship waiting for late-night vidaai","Flatbed staging & dedicated mechanical attendant included locally"]},{name:"CLASSIC MUSCLE & FAMILY",tier:"SANGEET & RECEPTION LINEUP",rate:82e3,composition:"1966 Ford Mustang Fastback + 1968 Chevrolet Camaro SS (or Range Rover escort)",highlights:["Unmistakable dual V8 soundtrack for groom-and-brothers entry","Show-wax ceramic detailing ahead of evening venue spotlights","Optional minimal unadorned finish for cinematic wedding films"]}],t2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:"MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS",title:"CONVOY & DECOR",lead:"Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"BARAAT & FAMILY CONVOY TIERS"}),r.jsx("p",{className:"info-band-sub",children:"Synchronized Multi-Car Arrivals Across Ranchi"}),r.jsx("div",{className:"info-grid-2",children:e2.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.tier}),r.jsx("h3",{children:c.name}),r.jsxs("p",{className:"info-card-rate",children:["Starting ",J1(c.rate)]}),r.jsx("p",{className:"info-copy",style:{margin:0},children:je(c.composition)}),r.jsx("ul",{className:"info-checklist",children:c.highlights.map(u=>r.jsxs("li",{children:[r.jsx(Vl,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je(u)})]},u))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:18},children:r.jsx("a",{href:Vn(c.name),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:"CHECK CONVOY AVAILABILITY"})})]},c.name))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"PAINT-SAFE BRIDAL FLORAL & RIBBON POLICY"}),r.jsx("p",{className:"info-band-sub",children:"Included Styling & Outside Florist Guidelines"}),r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(qu,{size:28,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Permitted & Recommended"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(Vl,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("Soft cotton, organza, or satin ribbons tied around mirrors and handles")})]}),r.jsxs("li",{children:[r.jsx(Vl,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("Padded florist foam collars and paint-safe suction cups on modern clearcoats")})]}),r.jsxs("li",{children:[r.jsx(Vl,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands")})]}),r.jsxs("li",{children:[r.jsx(Vl,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("Outside wedding florists welcome at zero extra surcharge with prior coordination")})]})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",style:{borderTopColor:"#133922"},children:[r.jsx(ed,{size:28,color:"#133922","aria-hidden":"true"}),r.jsx("h3",{children:"Strictly Prohibited on Fleet Paint"}),r.jsxs("ul",{className:"info-checklist",children:[r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets")})]}),r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer")})]}),r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("No wet dye-bleeding garlands or synthetic colour powders near open interiors")})]}),r.jsxs("li",{children:[r.jsx(ba,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),r.jsx("span",{children:je("No heavy structural props mounted directly on heritage brass lamps or roofs")})]})]})]})]})]})}),r.jsx(na,{id:"convoy-inquiry"}),r.jsx(ia,{})]})},a2=[{title:"BARAAT ARRIVAL",subtitle:"4–6 HRS · OPEN-CANOPY & FLAGSHIPS",description:"Staged 30–45 minutes before the band starts. Ideal for the 1923 Rolls-Royce Silver Ghost, 1966 Cadillac Eldorado, or Rolls-Royce Ghost with route-pilot pacing.",recommended:"Silver Ghost · Eldorado · Ghost"},{title:"VIDAAI & DEPARTURE",subtitle:"6–8 HRS · ACOUSTIC COMFORT",description:"Extended rear legroom and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.",recommended:"Maybach S680 · Bentley · A8 L"},{title:"GRAND RECEPTION",subtitle:"8 HRS / 80 KM · PORTICO PROTOCOL",description:"Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.",recommended:"BMW 7 Series · Maybach · Ghost"},{title:"PRE-WEDDING SHOOTS",subtitle:"HALF-DAY & GOLDEN HOUR",description:'Curated vintage and luxury silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',recommended:"1967 Beetle · Mustang · Range Rover"}],l2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:"RANCHI CITY & OUTSTATION JHARKHAND",title:"BARAAT & EVENTS",lead:"Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"CEREMONY PACKAGES"}),r.jsx("p",{className:"info-band-sub",children:"Tailored Duration, Decor & Chauffeur Etiquette"}),r.jsx("div",{className:"info-grid-2",children:a2.map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("p",{className:"info-card-meta",children:c.subtitle}),r.jsx("h3",{children:c.title}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:Mp(c.description)}),r.jsxs("p",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",letterSpacing:"0.06em",color:"#133922",margin:"8px 0 0",textTransform:"uppercase"},children:["Recommended: ",r.jsx("span",{style:{color:"#7C5F25"},children:c.recommended})]})]},c.title))})]})}),r.jsx("section",{className:"info-band grey",children:r.jsxs("div",{className:"info-container info-split",children:[r.jsxs("div",{className:"info-split-copy mg-slide-left",children:[r.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:"PRIMARY & OUTSTATION COVERAGE"}),r.jsx("h2",{className:"info-band-title",children:"SERVING ALL JHARKHAND"}),r.jsx("p",{className:"info-copy",children:je(Bn.terms)}),r.jsxs("div",{className:"coverage-chips",children:[r.jsxs("span",{className:"coverage-chip",children:[Bn.primary," (Base)"]}),Bn.outstation.map(c=>r.jsx("span",{className:"coverage-chip",children:c},c))]}),r.jsx(le,{to:"/fleet",className:"button stroke gold w250",children:"BROWSE ALL VEHICLES"})]}),r.jsx("div",{className:"info-image-frame mg-slide-right",children:r.jsx("img",{src:"/weddingrental/showcase/range-rover-autobiography.jpg",alt:"Range Rover Autobiography staged for destination Jharkhand wedding"})})]})}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"KEY BOOKING QUESTIONS"}),r.jsx("p",{className:"info-band-sub",children:"Quick Policy Preview Before You Reserve"}),r.jsx("div",{className:"info-grid-3",children:Vi.slice(0,3).map((c,d)=>r.jsxs("article",{className:`info-card ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:c.question}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.94rem"},children:je(c.answer)})]},c.id))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:40},children:r.jsx(le,{to:"/faq",className:"button stroke gold w250",children:"VIEW ALL 6 FAQS"})})]})}),r.jsx(na,{id:"events-inquiry"}),r.jsx(ia,{})]})},n2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:"12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS",title:"VENUES & PARTNERS",lead:"Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("h2",{className:"info-band-title",children:"RANCHI HOSPITALITY & ATELIER NETWORK"}),r.jsxs("p",{className:"info-band-sub",children:[Ht.title," · ",Ht.weddingsServed]}),r.jsx("div",{className:"venue-partner-grid",children:zp.map((c,d)=>r.jsx("article",{className:`venue-tile ${d%2===0?"mg-slide-left":"mg-slide-right"}`,children:r.jsxs("div",{children:[r.jsx("p",{className:"venue-tile-cat",children:c.category}),r.jsx("h3",{children:c.name}),r.jsx("p",{children:je(c.description)})]})},c.slug))}),r.jsx("div",{className:"info-cta-row",style:{marginTop:52},children:r.jsx(le,{to:"/fleet",className:"button stroke gold w250",children:"VIEW MATCHING FLEET"})})]})}),r.jsx(na,{id:"venues-inquiry"}),r.jsx(ia,{})]})},i2=()=>{const[o,c]=v.useState("all"),d=gl(o),u=v.useMemo(()=>Array.from(new Set(Au.map(y=>y.year))).sort((y,x)=>Number(x)-Number(y)),[]),m=v.useMemo(()=>o==="all"?Au:Au.filter(h=>h.year===o),[o]);return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:"REAL RANCHI WEDDING DISPATCHES",title:"STORIES",lead:"Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsxs("div",{className:"story-filter-row",role:"group","aria-label":"Filter stories by year",children:[r.jsx("button",{type:"button",className:`story-filter-btn ${o==="all"?"active":""}`,onClick:()=>c("all"),children:"All Years"}),u.map(h=>r.jsx("button",{type:"button",className:`story-filter-btn ${o===h?"active":""}`,onClick:()=>c(h),children:h},h))]}),r.jsx("div",{className:"info-grid-3",children:m.map((h,y)=>r.jsxs("article",{className:`story-card ${y%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsxs("div",{className:"story-card-img",children:[r.jsx("img",{src:h.image,alt:`${h.title} — ${h.venue}`}),r.jsx("span",{className:"story-year-pill",children:h.year})]}),r.jsxs("div",{className:"story-card-body",children:[r.jsxs("p",{className:"info-card-meta",children:[r.jsx(Uu,{size:13,style:{verticalAlign:"middle",marginRight:6}}),h.venue]}),r.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.5rem",textTransform:"uppercase",color:"#133922",margin:0,textWrap:"balance"},children:h.title}),r.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"0.92rem",letterSpacing:"0.08em",textTransform:"uppercase",color:"#7C5F25",margin:0},children:h.carName}),r.jsx("p",{className:"info-copy info-prose",style:{margin:"6px 0 0",fontSize:"0.94rem"},children:je(h.excerpt)})]})]},h.id))})]})}),r.jsx(na,{id:"stories-inquiry"}),r.jsx(ia,{})]})},r2=()=>{var m;const[o,c]=v.useState(((m=Vi[0])==null?void 0:m.id)??null),d=gl(),u=h=>{c(y=>y===h?null:h)};return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:"TRANSPARENT RANCHI POLICIES",title:"FREQUENTLY ASKED QUESTIONS",lead:"Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("div",{className:"faq-accordion",role:"list",children:Vi.map((h,y)=>{const x=o===h.id,N=`faq-panel-${h.id}`,z=`faq-trigger-${h.id}`;return r.jsxs("div",{className:`faq-row ${y%2===0?"mg-slide-left":"mg-slide-right"}`,"data-open":x?"true":"false",role:"listitem",children:[r.jsxs("button",{id:z,type:"button",className:"faq-row-trigger","aria-expanded":x,"aria-controls":N,onClick:()=>u(h.id),children:[r.jsx("span",{className:"faq-row-num",children:String(y+1).padStart(2,"0")}),r.jsx("span",{className:"faq-row-q",children:h.question}),r.jsx(Hb,{size:22,className:"faq-row-chevron","aria-hidden":"true"})]}),r.jsx("div",{id:N,role:"region","aria-labelledby":z,className:"faq-row-panel",children:r.jsx("div",{className:"faq-row-panel-inner",children:r.jsx("p",{className:"faq-row-answer",children:je(h.answer)})})})]},h.id)})}),r.jsxs("div",{className:"faq-concierge-banner mg-slide-left",children:[r.jsxs("div",{children:[r.jsxs("p",{className:"info-card-meta",style:{marginBottom:6},children:[r.jsx(Cp,{size:13,style:{verticalAlign:"middle",marginRight:6}}),"STILL HAVE A QUESTION?"]}),r.jsx("p",{className:"info-copy",style:{color:"#ffffff",margin:"0 auto"},children:je("Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability.")})]}),r.jsxs("a",{href:Vn("Royal Wedding Fleet"),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",style:{color:"#ffffff"},children:[r.jsx(_o,{size:16,style:{verticalAlign:"middle",marginRight:8}}),"WHATSAPP CONCIERGE"]})]})]})}),r.jsx(na,{id:"faq-inquiry"}),r.jsx(ia,{})]})},o2=()=>{const o=gl();return r.jsxs("main",{ref:o,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:"KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH",title:"CONTACT US",lead:"Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."}),r.jsx("section",{className:"info-band sand",children:r.jsx("div",{className:"info-container",children:r.jsxs("div",{className:"info-contact-cards",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Pu,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Address"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.company,r.jsx("br",{}),mt.address,r.jsx("br",{}),je(mt.regNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(Eo,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Direct Concierge"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[r.jsx("a",{href:mt.phoneHref,style:{color:"#133922",fontWeight:600},children:mt.phone}),r.jsx("br",{}),r.jsx(ko,{size:14,style:{verticalAlign:"middle",marginRight:6}}),r.jsx("a",{href:`mailto:${mt.email}`,style:{color:"#133922"},children:mt.email})]})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Rp,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Opening Hours"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.hoursWeekday,r.jsx("br",{}),mt.hoursPeak,r.jsx("br",{}),je(mt.hoursNote)]})]})]})})}),r.jsx(na,{id:"contact-form"}),r.jsx(ia,{})]})},Wg=[{slug:"privacy",label:"Privacy Policy"},{slug:"consent",label:"Inquiry Consent"},{slug:"terms",label:"Terms & Policies"},{slug:"sitemap",label:"Sitemap"},{slug:"hours",label:"Opening Hours"}],s2=()=>{const{slug:o="terms"}=pp(),c=Wg.some(h=>h.slug===o)?o:"terms",d=gl(c),m={privacy:{eyebrow:"DATA PROTECTION & DISCRETION",title:"PRIVACY POLICY",lead:"How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules."},consent:{eyebrow:"COMMUNICATION CONSENT",title:"INQUIRY CONSENT",lead:"Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request."},terms:{eyebrow:"BOOKING & FLEET STANDARDS",title:"TERMS & POLICIES",lead:"Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules."},sitemap:{eyebrow:"SITE DIRECTORY",title:"SITEMAP",lead:"Complete index of pages, luxury flagships, heritage vintage icons, and policy resources."},hours:{eyebrow:"SHOWROOM & DISPATCH SCHEDULE",title:"OPENING HOURS",lead:"Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand."}}[c];return r.jsxs("main",{ref:d,className:"info-page",children:[r.jsx("style",{children:pl}),r.jsx(yl,{eyebrow:m.eyebrow,title:m.title,lead:m.lead}),r.jsx("section",{className:"info-band sand",children:r.jsxs("div",{className:"info-container",children:[r.jsx("nav",{className:"legal-tabs","aria-label":"Legal and information sections",children:Wg.map(h=>r.jsx(le,{to:`/legal/${h.slug}`,className:`legal-tab ${c===h.slug?"active":""}`,children:h.label},h.slug))}),c==="privacy"&&r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Client Privacy & Discretion"}),r.jsx("p",{className:"info-copy info-prose",children:je("We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number.")}),r.jsx("p",{className:"info-copy info-prose",children:je("Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval.")}),r.jsxs("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:["To request deletion of your inquiry record, email"," ",r.jsx("a",{href:`mailto:${mt.email}`,style:{color:"#7C5F25"},children:mt.email}),"."]})]}),c==="consent"&&r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Inquiry & WhatsApp Consent"}),r.jsx("p",{className:"info-copy info-prose",children:je("By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date.")}),r.jsx("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:je("We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk.")})]}),c==="terms"&&r.jsx("div",{className:"info-grid-2",children:Vi.map((h,y)=>r.jsxs("article",{className:`info-card ${y%2===0?"mg-slide-left":"mg-slide-right"}`,children:[r.jsx("h3",{children:h.question}),r.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.96rem"},children:je(h.answer)})]},h.id))}),c==="hours"&&r.jsxs("div",{className:"info-grid-2",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx(Rp,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Showroom Viewing & Bookings"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.hoursWeekday,r.jsx("br",{}),je(mt.hoursNote)]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx(Mb,{size:26,color:"#7C5F25","aria-hidden":"true"}),r.jsx("h3",{children:"Chauffeur Dispatch Window"}),r.jsxs("p",{className:"info-copy",style:{margin:0},children:[mt.hoursPeak,r.jsx("br",{}),je(`${Un.arrivalWindow} early staging ahead of scheduled muhurat times.`)]})]})]}),c==="sitemap"&&r.jsxs("div",{className:"sitemap-grid",children:[r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Core Pages"}),r.jsxs("ul",{className:"sitemap-list",children:[r.jsx("li",{children:r.jsx(le,{to:"/",children:"Home"})}),r.jsx("li",{children:r.jsx(le,{to:"/fleet",children:"All Wedding Fleet (12)"})}),r.jsx("li",{children:r.jsx(le,{to:"/vintage",children:"Heritage Vintage Fleet (6)"})}),r.jsx("li",{children:r.jsx(le,{to:"/convoy",children:"Convoy & Decor"})}),r.jsx("li",{children:r.jsx(le,{to:"/events",children:"Baraat & Events"})}),r.jsx("li",{children:r.jsx(le,{to:"/venues",children:"Venues & Partners"})}),r.jsx("li",{children:r.jsx(le,{to:"/stories",children:"Wedding Stories"})}),r.jsx("li",{children:r.jsx(le,{to:"/about",children:"About Our Heritage"})}),r.jsx("li",{children:r.jsx(le,{to:"/faq",children:"FAQ & Policies"})}),r.jsx("li",{children:r.jsx(le,{to:"/contact",children:"Contact Us"})})]})]}),r.jsxs("div",{className:"info-card mg-slide-right",children:[r.jsx("h3",{children:"Royal Luxury Fleet"}),r.jsx("ul",{className:"sitemap-list",children:st.filter(h=>h.category==="luxury").map(h=>r.jsx("li",{children:r.jsx(le,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]}),r.jsxs("div",{className:"info-card mg-slide-left",children:[r.jsx("h3",{children:"Heritage Vintage Fleet"}),r.jsx("ul",{className:"sitemap-list",children:st.filter(h=>h.category==="vintage").map(h=>r.jsx("li",{children:r.jsx(le,{to:`/car/${h.slug}`,children:h.name})},h.slug))})]})]})]})}),r.jsx(na,{id:"legal-inquiry"}),r.jsx(ia,{})]})},c2=()=>{const{pathname:o,hash:c}=Nt();return v.useEffect(()=>{if(c){const d=document.getElementById(c.slice(1));if(d){d.scrollIntoView({behavior:"smooth",block:"start"});return}}window.scrollTo(0,0)},[o,c]),null},u2=()=>{const o=Nt(),[c,d]=v.useState(!1),u=o.pathname==="/fleet"||o.pathname==="/vintage"||o.pathname.startsWith("/car/");return r.jsxs(r.Fragment,{children:[r.jsx(Sb,{}),r.jsx(c2,{}),r.jsx(z1,{invert:u,searchOpen:c,onOpenSearch:()=>d(!0)}),r.jsx(_1,{isOpen:c,onClose:()=>d(!1)}),r.jsxs(Ux,{children:[r.jsx(St,{path:"/",element:r.jsx(Y1,{})}),r.jsx(St,{path:"/fleet",element:r.jsx(Jg,{initialCategory:"all"})}),r.jsx(St,{path:"/vintage",element:r.jsx(Jg,{initialCategory:"vintage"})}),r.jsx(St,{path:"/car/:slug",element:r.jsx($1,{})}),r.jsx(St,{path:"/about",element:r.jsx(P1,{})}),r.jsx(St,{path:"/convoy",element:r.jsx(t2,{})}),r.jsx(St,{path:"/events",element:r.jsx(l2,{})}),r.jsx(St,{path:"/venues",element:r.jsx(n2,{})}),r.jsx(St,{path:"/stories",element:r.jsx(i2,{})}),r.jsx(St,{path:"/faq",element:r.jsx(r2,{})}),r.jsx(St,{path:"/contact",element:r.jsx(o2,{})}),r.jsx(St,{path:"/legal/:slug",element:r.jsx(s2,{})}),r.jsx(St,{path:"*",element:r.jsx(Bx,{to:"/",replace:!0})})]})]})};function d2(){return r.jsx(ub,{basename:"/weddingrental/",children:r.jsx(u2,{})})}Uv.createRoot(document.getElementById("root")).render(r.jsx(v.StrictMode,{children:r.jsx(d2,{})}));
