import jsQR from "./jsqr.js";
import {
  DEFAULT_SETTINGS,
  NVIDIA_MODELS,
  MODEL_VERSION,
  analyzeScan,
  localSimpleSummary,
} from "./tabscan-core.js";

var by=Object.create;var cs=Object.defineProperty;var Sy=Object.getOwnPropertyDescriptor;var Ty=Object.getOwnPropertyNames;var Ay=Object.getPrototypeOf,Ey=Object.prototype.hasOwnProperty;var le=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var _y=(t,e,a,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Ty(e))!Ey.call(t,n)&&n!==a&&cs(t,n,{get:()=>e[n],enumerable:!(l=Sy(e,n))||l.enumerable});return t};var ua=(t,e,a)=>(a=t!=null?by(Ay(t)):{},_y(e||!t||!t.__esModule?cs(a,"default",{value:t,enumerable:!0}):a,t));var vs=le(N=>{"use strict";var ou=Symbol.for("react.transitional.element"),My=Symbol.for("react.portal"),zy=Symbol.for("react.fragment"),Dy=Symbol.for("react.strict_mode"),Ny=Symbol.for("react.profiler"),Uy=Symbol.for("react.consumer"),Oy=Symbol.for("react.context"),Ry=Symbol.for("react.forward_ref"),Cy=Symbol.for("react.suspense"),xy=Symbol.for("react.memo"),ds=Symbol.for("react.lazy"),Hy=Symbol.for("react.activity"),os=Symbol.iterator;function Ly(t){return t===null||typeof t!="object"?null:(t=os&&t[os]||t["@@iterator"],typeof t=="function"?t:null)}var ms={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ys=Object.assign,hs={};function Na(t,e,a){this.props=t,this.context=e,this.refs=hs,this.updater=a||ms}Na.prototype.isReactComponent={};Na.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Na.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ps(){}ps.prototype=Na.prototype;function su(t,e,a){this.props=t,this.context=e,this.refs=hs,this.updater=a||ms}var fu=su.prototype=new ps;fu.constructor=su;ys(fu,Na.prototype);fu.isPureReactComponent=!0;var ss=Array.isArray;function cu(){}var K={H:null,A:null,T:null,S:null},gs=Object.prototype.hasOwnProperty;function ru(t,e,a){var l=a.ref;return{$$typeof:ou,type:t,key:e,ref:l!==void 0?l:null,props:a}}function wy(t,e){return ru(t.type,e,t.props)}function du(t){return typeof t=="object"&&t!==null&&t.$$typeof===ou}function By(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var fs=/\/+/g;function uu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?By(""+t.key):e.toString(36)}function qy(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(cu,cu):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Da(t,e,a,l,n){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(t.$$typeof){case ou:case My:u=!0;break;case ds:return u=t._init,Da(u(t._payload),e,a,l,n)}}if(u)return n=n(t),u=l===""?"."+uu(t,0):l,ss(n)?(a="",u!=null&&(a=u.replace(fs,"$&/")+"/"),Da(n,e,a,"",function(d){return d})):n!=null&&(du(n)&&(n=wy(n,a+(n.key==null||t&&t.key===n.key?"":(""+n.key).replace(fs,"$&/")+"/")+u)),e.push(n)),1;u=0;var c=l===""?".":l+":";if(ss(t))for(var o=0;o<t.length;o++)l=t[o],i=c+uu(l,o),u+=Da(l,e,a,i,n);else if(o=Ly(t),typeof o=="function")for(t=o.call(t),o=0;!(l=t.next()).done;)l=l.value,i=c+uu(l,o++),u+=Da(l,e,a,i,n);else if(i==="object"){if(typeof t.then=="function")return Da(qy(t),e,a,l,n);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function zn(t,e,a){if(t==null)return t;var l=[],n=0;return Da(t,l,"","",function(i){return e.call(a,i,n++)}),l}function Yy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var rs=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ky={map:zn,forEach:function(t,e,a){zn(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return zn(t,function(){e++}),e},toArray:function(t){return zn(t,function(e){return e})||[]},only:function(t){if(!du(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};N.Activity=Hy;N.Children=ky;N.Component=Na;N.Fragment=zy;N.Profiler=Ny;N.PureComponent=su;N.StrictMode=Dy;N.Suspense=Cy;N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=K;N.__COMPILER_RUNTIME={__proto__:null,c:function(t){return K.H.useMemoCache(t)}};N.cache=function(t){return function(){return t.apply(null,arguments)}};N.cacheSignal=function(){return null};N.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var l=ys({},t.props),n=t.key;if(e!=null)for(i in e.key!==void 0&&(n=""+e.key),e)!gs.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(l[i]=e[i]);var i=arguments.length-2;if(i===1)l.children=a;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];l.children=u}return ru(t.type,n,l)};N.createContext=function(t){return t={$$typeof:Oy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:Uy,_context:t},t};N.createElement=function(t,e,a){var l,n={},i=null;if(e!=null)for(l in e.key!==void 0&&(i=""+e.key),e)gs.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(n[l]=e[l]);var u=arguments.length-2;if(u===1)n.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];n.children=c}if(t&&t.defaultProps)for(l in u=t.defaultProps,u)n[l]===void 0&&(n[l]=u[l]);return ru(t,i,n)};N.createRef=function(){return{current:null}};N.forwardRef=function(t){return{$$typeof:Ry,render:t}};N.isValidElement=du;N.lazy=function(t){return{$$typeof:ds,_payload:{_status:-1,_result:t},_init:Yy}};N.memo=function(t,e){return{$$typeof:xy,type:t,compare:e===void 0?null:e}};N.startTransition=function(t){var e=K.T,a={};K.T=a;try{var l=t(),n=K.S;n!==null&&n(a,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(cu,rs)}catch(i){rs(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),K.T=e}};N.unstable_useCacheRefresh=function(){return K.H.useCacheRefresh()};N.use=function(t){return K.H.use(t)};N.useActionState=function(t,e,a){return K.H.useActionState(t,e,a)};N.useCallback=function(t,e){return K.H.useCallback(t,e)};N.useContext=function(t){return K.H.useContext(t)};N.useDebugValue=function(){};N.useDeferredValue=function(t,e){return K.H.useDeferredValue(t,e)};N.useEffect=function(t,e){return K.H.useEffect(t,e)};N.useEffectEvent=function(t){return K.H.useEffectEvent(t)};N.useId=function(){return K.H.useId()};N.useImperativeHandle=function(t,e,a){return K.H.useImperativeHandle(t,e,a)};N.useInsertionEffect=function(t,e){return K.H.useInsertionEffect(t,e)};N.useLayoutEffect=function(t,e){return K.H.useLayoutEffect(t,e)};N.useMemo=function(t,e){return K.H.useMemo(t,e)};N.useOptimistic=function(t,e){return K.H.useOptimistic(t,e)};N.useReducer=function(t,e,a){return K.H.useReducer(t,e,a)};N.useRef=function(t){return K.H.useRef(t)};N.useState=function(t){return K.H.useState(t)};N.useSyncExternalStore=function(t,e,a){return K.H.useSyncExternalStore(t,e,a)};N.useTransition=function(){return K.H.useTransition()};N.version="19.2.1"});var Sl=le((Ug,bs)=>{"use strict";bs.exports=vs()});var Us=le(I=>{"use strict";function pu(t,e){var a=t.length;t.push(e);t:for(;0<a;){var l=a-1>>>1,n=t[l];if(0<Dn(n,e))t[l]=e,t[a]=n,a=l;else break t}}function ne(t){return t.length===0?null:t[0]}function Un(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var l=0,n=t.length,i=n>>>1;l<i;){var u=2*(l+1)-1,c=t[u],o=u+1,d=t[o];if(0>Dn(c,a))o<n&&0>Dn(d,c)?(t[l]=d,t[o]=a,l=o):(t[l]=c,t[u]=a,l=u);else if(o<n&&0>Dn(d,a))t[l]=d,t[o]=a,l=o;else break t}}return e}function Dn(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}I.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ss=performance,I.unstable_now=function(){return Ss.now()}):(mu=Date,Ts=mu.now(),I.unstable_now=function(){return mu.now()-Ts});var Ss,mu,Ts,re=[],Re=[],Gy=1,jt=null,St=3,gu=!1,Tl=!1,Al=!1,vu=!1,_s=typeof setTimeout=="function"?setTimeout:null,Ms=typeof clearTimeout=="function"?clearTimeout:null,As=typeof setImmediate<"u"?setImmediate:null;function Nn(t){for(var e=ne(Re);e!==null;){if(e.callback===null)Un(Re);else if(e.startTime<=t)Un(Re),e.sortIndex=e.expirationTime,pu(re,e);else break;e=ne(Re)}}function bu(t){if(Al=!1,Nn(t),!Tl)if(ne(re)!==null)Tl=!0,Oa||(Oa=!0,Ua());else{var e=ne(Re);e!==null&&Su(bu,e.startTime-t)}}var Oa=!1,El=-1,zs=5,Ds=-1;function Ns(){return vu?!0:!(I.unstable_now()-Ds<zs)}function yu(){if(vu=!1,Oa){var t=I.unstable_now();Ds=t;var e=!0;try{t:{Tl=!1,Al&&(Al=!1,Ms(El),El=-1),gu=!0;var a=St;try{e:{for(Nn(t),jt=ne(re);jt!==null&&!(jt.expirationTime>t&&Ns());){var l=jt.callback;if(typeof l=="function"){jt.callback=null,St=jt.priorityLevel;var n=l(jt.expirationTime<=t);if(t=I.unstable_now(),typeof n=="function"){jt.callback=n,Nn(t),e=!0;break e}jt===ne(re)&&Un(re),Nn(t)}else Un(re);jt=ne(re)}if(jt!==null)e=!0;else{var i=ne(Re);i!==null&&Su(bu,i.startTime-t),e=!1}}break t}finally{jt=null,St=a,gu=!1}e=void 0}}finally{e?Ua():Oa=!1}}}var Ua;typeof As=="function"?Ua=function(){As(yu)}:typeof MessageChannel<"u"?(hu=new MessageChannel,Es=hu.port2,hu.port1.onmessage=yu,Ua=function(){Es.postMessage(null)}):Ua=function(){_s(yu,0)};var hu,Es;function Su(t,e){El=_s(function(){t(I.unstable_now())},e)}I.unstable_IdlePriority=5;I.unstable_ImmediatePriority=1;I.unstable_LowPriority=4;I.unstable_NormalPriority=3;I.unstable_Profiling=null;I.unstable_UserBlockingPriority=2;I.unstable_cancelCallback=function(t){t.callback=null};I.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):zs=0<t?Math.floor(1e3/t):5};I.unstable_getCurrentPriorityLevel=function(){return St};I.unstable_next=function(t){switch(St){case 1:case 2:case 3:var e=3;break;default:e=St}var a=St;St=e;try{return t()}finally{St=a}};I.unstable_requestPaint=function(){vu=!0};I.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=St;St=t;try{return e()}finally{St=a}};I.unstable_scheduleCallback=function(t,e,a){var l=I.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?l+a:l):a=l,t){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=a+n,t={id:Gy++,callback:e,priorityLevel:t,startTime:a,expirationTime:n,sortIndex:-1},a>l?(t.sortIndex=a,pu(Re,t),ne(re)===null&&t===ne(Re)&&(Al?(Ms(El),El=-1):Al=!0,Su(bu,a-l))):(t.sortIndex=n,pu(re,t),Tl||gu||(Tl=!0,Oa||(Oa=!0,Ua()))),t};I.unstable_shouldYield=Ns;I.unstable_wrapCallback=function(t){var e=St;return function(){var a=St;St=e;try{return t.apply(this,arguments)}finally{St=a}}}});var Rs=le((Rg,Os)=>{"use strict";Os.exports=Us()});var xs=le(At=>{"use strict";var jy=Sl();function Cs(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ce(){}var Tt={d:{f:Ce,r:function(){throw Error(Cs(522))},D:Ce,C:Ce,L:Ce,m:Ce,X:Ce,S:Ce,M:Ce},p:0,findDOMNode:null},Qy=Symbol.for("react.portal");function Vy(t,e,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qy,key:l==null?null:""+l,children:t,containerInfo:e,implementation:a}}var _l=jy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function On(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}At.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Tt;At.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Cs(299));return Vy(t,e,null,a)};At.flushSync=function(t){var e=_l.T,a=Tt.p;try{if(_l.T=null,Tt.p=2,t)return t()}finally{_l.T=e,Tt.p=a,Tt.d.f()}};At.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Tt.d.C(t,e))};At.prefetchDNS=function(t){typeof t=="string"&&Tt.d.D(t)};At.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,l=On(a,e.crossOrigin),n=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Tt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:n,fetchPriority:i}):a==="script"&&Tt.d.X(t,{crossOrigin:l,integrity:n,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};At.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=On(e.as,e.crossOrigin);Tt.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Tt.d.M(t)};At.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,l=On(a,e.crossOrigin);Tt.d.L(t,a,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};At.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=On(e.as,e.crossOrigin);Tt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Tt.d.m(t)};At.requestFormReset=function(t){Tt.d.r(t)};At.unstable_batchedUpdates=function(t,e){return t(e)};At.useFormState=function(t,e,a){return _l.H.useFormState(t,e,a)};At.useFormStatus=function(){return _l.H.useHostTransitionStatus()};At.version="19.2.1"});var ws=le((xg,Ls)=>{"use strict";function Hs(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hs)}catch(t){console.error(t)}}Hs(),Ls.exports=xs()});var $m=le(eu=>{"use strict";var rt=Rs(),sr=Sl(),Xy=ws();function S(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function fr(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function rn(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function rr(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function dr(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Bs(t){if(rn(t)!==t)throw Error(S(188))}function Zy(t){var e=t.alternate;if(!e){if(e=rn(t),e===null)throw Error(S(188));return e!==t?null:t}for(var a=t,l=e;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return Bs(n),t;if(i===l)return Bs(n),e;i=i.sibling}throw Error(S(188))}if(a.return!==l.return)a=n,l=i;else{for(var u=!1,c=n.child;c;){if(c===a){u=!0,a=n,l=i;break}if(c===l){u=!0,l=n,a=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===a){u=!0,a=i,l=n;break}if(c===l){u=!0,l=i,a=n;break}c=c.sibling}if(!u)throw Error(S(189))}}if(a.alternate!==l)throw Error(S(190))}if(a.tag!==3)throw Error(S(188));return a.stateNode.current===a?t:e}function mr(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=mr(t),e!==null)return e;t=t.sibling}return null}var F=Object.assign,Ky=Symbol.for("react.element"),Rn=Symbol.for("react.transitional.element"),Cl=Symbol.for("react.portal"),wa=Symbol.for("react.fragment"),yr=Symbol.for("react.strict_mode"),tc=Symbol.for("react.profiler"),hr=Symbol.for("react.consumer"),be=Symbol.for("react.context"),$c=Symbol.for("react.forward_ref"),ec=Symbol.for("react.suspense"),ac=Symbol.for("react.suspense_list"),Fc=Symbol.for("react.memo"),xe=Symbol.for("react.lazy");Symbol.for("react.scope");var lc=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var Jy=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var qs=Symbol.iterator;function Ml(t){return t===null||typeof t!="object"?null:(t=qs&&t[qs]||t["@@iterator"],typeof t=="function"?t:null)}var $y=Symbol.for("react.client.reference");function nc(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===$y?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case wa:return"Fragment";case tc:return"Profiler";case yr:return"StrictMode";case ec:return"Suspense";case ac:return"SuspenseList";case lc:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Cl:return"Portal";case be:return t.displayName||"Context";case hr:return(t._context.displayName||"Context")+".Consumer";case $c:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Fc:return e=t.displayName||null,e!==null?e:nc(t.type)||"Memo";case xe:e=t._payload,t=t._init;try{return nc(t(e))}catch{}}return null}var xl=Array.isArray,z=sr.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=Xy.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,da={pending:!1,data:null,method:null,action:null},ic=[],Ba=-1;function se(t){return{current:t}}function yt(t){0>Ba||(t.current=ic[Ba],ic[Ba]=null,Ba--)}function Z(t,e){Ba++,ic[Ba]=t.current,t.current=e}var oe=se(null),Fl=se(null),Ve=se(null),fi=se(null);function ri(t,e){switch(Z(Ve,e),Z(Fl,t),Z(oe,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Zf(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Zf(e),t=Lm(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}yt(oe),Z(oe,t)}function el(){yt(oe),yt(Fl),yt(Ve)}function uc(t){t.memoizedState!==null&&Z(fi,t);var e=oe.current,a=Lm(e,t.type);e!==a&&(Z(Fl,t),Z(oe,a))}function di(t){Fl.current===t&&(yt(oe),yt(Fl)),fi.current===t&&(yt(fi),on._currentValue=da)}var Tu,Ys;function oa(t){if(Tu===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Tu=e&&e[1]||"",Ys=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tu+t+Ys}var Au=!1;function Eu(t,e){if(!t||Au)return"";Au=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(h){var y=h}Reflect.construct(t,[],b)}else{try{b.call()}catch(h){y=h}t.call(b.prototype)}}else{try{throw Error()}catch(h){y=h}(b=t())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(h){if(h&&y&&typeof h.stack=="string")return[h.stack,y.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`
`),d=c.split(`
`);for(n=l=0;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;for(;n<d.length&&!d[n].includes("DetermineComponentFrameRoot");)n++;if(l===o.length||n===d.length)for(l=o.length-1,n=d.length-1;1<=l&&0<=n&&o[l]!==d[n];)n--;for(;1<=l&&0<=n;l--,n--)if(o[l]!==d[n]){if(l!==1||n!==1)do if(l--,n--,0>n||o[l]!==d[n]){var g=`
`+o[l].replace(" at new "," at ");return t.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",t.displayName)),g}while(1<=l&&0<=n);break}}}finally{Au=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?oa(a):""}function Fy(t,e){switch(t.tag){case 26:case 27:case 5:return oa(t.type);case 16:return oa("Lazy");case 13:return t.child!==e&&e!==null?oa("Suspense Fallback"):oa("Suspense");case 19:return oa("SuspenseList");case 0:case 15:return Eu(t.type,!1);case 11:return Eu(t.type.render,!1);case 1:return Eu(t.type,!0);case 31:return oa("Activity");default:return""}}function ks(t){try{var e="",a=null;do e+=Fy(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var cc=Object.prototype.hasOwnProperty,Wc=rt.unstable_scheduleCallback,_u=rt.unstable_cancelCallback,Wy=rt.unstable_shouldYield,Iy=rt.unstable_requestPaint,wt=rt.unstable_now,Py=rt.unstable_getCurrentPriorityLevel,pr=rt.unstable_ImmediatePriority,gr=rt.unstable_UserBlockingPriority,mi=rt.unstable_NormalPriority,th=rt.unstable_LowPriority,vr=rt.unstable_IdlePriority,eh=rt.log,ah=rt.unstable_setDisableYieldValue,dn=null,Bt=null;function Ye(t){if(typeof eh=="function"&&ah(t),Bt&&typeof Bt.setStrictMode=="function")try{Bt.setStrictMode(dn,t)}catch{}}var qt=Math.clz32?Math.clz32:ih,lh=Math.log,nh=Math.LN2;function ih(t){return t>>>=0,t===0?32:31-(lh(t)/nh|0)|0}var Cn=256,xn=262144,Hn=4194304;function sa(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Yi(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var n=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=l&134217727;return c!==0?(l=c&~i,l!==0?n=sa(l):(u&=c,u!==0?n=sa(u):a||(a=c&~t,a!==0&&(n=sa(a))))):(c=l&~i,c!==0?n=sa(c):u!==0?n=sa(u):a||(a=l&~t,a!==0&&(n=sa(a)))),n===0?0:e!==0&&e!==n&&(e&i)===0&&(i=n&-n,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:n}function mn(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function uh(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function br(){var t=Hn;return Hn<<=1,(Hn&62914560)===0&&(Hn=4194304),t}function Mu(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function yn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ch(t,e,a,l,n,i){var u=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var c=t.entanglements,o=t.expirationTimes,d=t.hiddenUpdates;for(a=u&~a;0<a;){var g=31-qt(a),b=1<<g;c[g]=0,o[g]=-1;var y=d[g];if(y!==null)for(d[g]=null,g=0;g<y.length;g++){var h=y[g];h!==null&&(h.lane&=-536870913)}a&=~b}l!==0&&Sr(t,l,0),i!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~e))}function Sr(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-qt(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function Tr(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-qt(a),n=1<<l;n&e|t[l]&e&&(t[l]|=e),a&=~n}}function Ar(t,e){var a=e&-e;return a=(a&42)!==0?1:Ic(a),(a&(t.suspendedLanes|e))!==0?0:a}function Ic(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Pc(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Er(){var t=k.p;return t!==0?t:(t=window.event,t===void 0?32:Zm(t.type))}function Gs(t,e){var a=k.p;try{return k.p=t,e()}finally{k.p=a}}var la=Math.random().toString(36).slice(2),pt="__reactFiber$"+la,Ot="__reactProps$"+la,dl="__reactContainer$"+la,oc="__reactEvents$"+la,oh="__reactListeners$"+la,sh="__reactHandles$"+la,js="__reactResources$"+la,hn="__reactMarker$"+la;function to(t){delete t[pt],delete t[Ot],delete t[oc],delete t[oh],delete t[sh]}function qa(t){var e=t[pt];if(e)return e;for(var a=t.parentNode;a;){if(e=a[dl]||a[pt]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Wf(t);t!==null;){if(a=t[pt])return a;t=Wf(t)}return e}t=a,a=t.parentNode}return null}function ml(t){if(t=t[pt]||t[dl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Hl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(S(33))}function Ja(t){var e=t[js];return e||(e=t[js]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function mt(t){t[hn]=!0}var _r=new Set,Mr={};function Aa(t,e){al(t,e),al(t+"Capture",e)}function al(t,e){for(Mr[t]=e,t=0;t<e.length;t++)_r.add(e[t])}var fh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qs={},Vs={};function rh(t){return cc.call(Vs,t)?!0:cc.call(Qs,t)?!1:fh.test(t)?Vs[t]=!0:(Qs[t]=!0,!1)}function $n(t,e,a){if(rh(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Ln(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function de(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+l)}}function Vt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zr(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function dh(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return n.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function sc(t){if(!t._valueTracker){var e=zr(t)?"checked":"value";t._valueTracker=dh(t,e,""+t[e])}}function Dr(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=zr(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}function yi(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var mh=/[\n"\\]/g;function Kt(t){return t.replace(mh,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function fc(t,e,a,l,n,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Vt(e)):t.value!==""+Vt(e)&&(t.value=""+Vt(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?rc(t,u,Vt(e)):a!=null?rc(t,u,Vt(a)):l!=null&&t.removeAttribute("value"),n==null&&i!=null&&(t.defaultChecked=!!i),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Vt(c):t.removeAttribute("name")}function Nr(t,e,a,l,n,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){sc(t);return}a=a!=null?""+Vt(a):"",e=e!=null?""+Vt(e):a,c||e===t.value||(t.value=e),t.defaultValue=e}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=c?t.checked:!!l,t.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),sc(t)}function rc(t,e,a){e==="number"&&yi(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function $a(t,e,a,l){if(t=t.options,e){e={};for(var n=0;n<a.length;n++)e["$"+a[n]]=!0;for(a=0;a<t.length;a++)n=e.hasOwnProperty("$"+t[a].value),t[a].selected!==n&&(t[a].selected=n),n&&l&&(t[a].defaultSelected=!0)}else{for(a=""+Vt(a),e=null,n=0;n<t.length;n++){if(t[n].value===a){t[n].selected=!0,l&&(t[n].defaultSelected=!0);return}e!==null||t[n].disabled||(e=t[n])}e!==null&&(e.selected=!0)}}function Ur(t,e,a){if(e!=null&&(e=""+Vt(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Vt(a):""}function Or(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(S(92));if(xl(l)){if(1<l.length)throw Error(S(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=Vt(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),sc(t)}function ll(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var yh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xs(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||yh.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Rr(t,e,a){if(e!=null&&typeof e!="object")throw Error(S(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var n in e)l=e[n],e.hasOwnProperty(n)&&a[n]!==l&&Xs(t,n,l)}else for(var i in e)e.hasOwnProperty(i)&&Xs(t,i,e[i])}function eo(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ph=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fn(t){return ph.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Se(){}var dc=null;function ao(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ya=null,Fa=null;function Zs(t){var e=ml(t);if(e&&(t=e.stateNode)){var a=t[Ot]||null;t:switch(t=e.stateNode,e.type){case"input":if(fc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Kt(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var n=l[Ot]||null;if(!n)throw Error(S(90));fc(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&Dr(l)}break t;case"textarea":Ur(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&$a(t,!!a.multiple,e,!1)}}}var zu=!1;function Cr(t,e,a){if(zu)return t(e,a);zu=!0;try{var l=t(e);return l}finally{if(zu=!1,(Ya!==null||Fa!==null)&&(Wi(),Ya&&(e=Ya,t=Fa,Fa=Ya=null,Zs(e),t)))for(e=0;e<t.length;e++)Zs(t[e])}}function Wl(t,e){var a=t.stateNode;if(a===null)return null;var l=a[Ot]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(S(231,e,typeof a));return a}var Me=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mc=!1;if(Me)try{Ra={},Object.defineProperty(Ra,"passive",{get:function(){mc=!0}}),window.addEventListener("test",Ra,Ra),window.removeEventListener("test",Ra,Ra)}catch{mc=!1}var Ra,ke=null,lo=null,Wn=null;function xr(){if(Wn)return Wn;var t,e=lo,a=e.length,l,n="value"in ke?ke.value:ke.textContent,i=n.length;for(t=0;t<a&&e[t]===n[t];t++);var u=a-t;for(l=1;l<=u&&e[a-l]===n[i-l];l++);return Wn=n.slice(t,1<l?1-l:void 0)}function In(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function wn(){return!0}function Ks(){return!1}function Rt(t){function e(a,l,n,i,u){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(a=t[c],this[c]=a?a(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?wn:Ks,this.isPropagationStopped=Ks,this}return F(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wn)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wn)},persist:function(){},isPersistent:wn}),e}var Ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ki=Rt(Ea),pn=F({},Ea,{view:0,detail:0}),gh=Rt(pn),Du,Nu,zl,Gi=F({},pn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:no,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zl&&(zl&&t.type==="mousemove"?(Du=t.screenX-zl.screenX,Nu=t.screenY-zl.screenY):Nu=Du=0,zl=t),Du)},movementY:function(t){return"movementY"in t?t.movementY:Nu}}),Js=Rt(Gi),vh=F({},Gi,{dataTransfer:0}),bh=Rt(vh),Sh=F({},pn,{relatedTarget:0}),Uu=Rt(Sh),Th=F({},Ea,{animationName:0,elapsedTime:0,pseudoElement:0}),Ah=Rt(Th),Eh=F({},Ea,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_h=Rt(Eh),Mh=F({},Ea,{data:0}),$s=Rt(Mh),zh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uh(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Nh[t])?!!e[t]:!1}function no(){return Uh}var Oh=F({},pn,{key:function(t){if(t.key){var e=zh[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=In(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Dh[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:no,charCode:function(t){return t.type==="keypress"?In(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?In(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Rh=Rt(Oh),Ch=F({},Gi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fs=Rt(Ch),xh=F({},pn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:no}),Hh=Rt(xh),Lh=F({},Ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),wh=Rt(Lh),Bh=F({},Gi,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),qh=Rt(Bh),Yh=F({},Ea,{newState:0,oldState:0}),kh=Rt(Yh),Gh=[9,13,27,32],io=Me&&"CompositionEvent"in window,Bl=null;Me&&"documentMode"in document&&(Bl=document.documentMode);var jh=Me&&"TextEvent"in window&&!Bl,Hr=Me&&(!io||Bl&&8<Bl&&11>=Bl),Ws=" ",Is=!1;function Lr(t,e){switch(t){case"keyup":return Gh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wr(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ka=!1;function Qh(t,e){switch(t){case"compositionend":return wr(e);case"keypress":return e.which!==32?null:(Is=!0,Ws);case"textInput":return t=e.data,t===Ws&&Is?null:t;default:return null}}function Vh(t,e){if(ka)return t==="compositionend"||!io&&Lr(t,e)?(t=xr(),Wn=lo=ke=null,ka=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Hr&&e.locale!=="ko"?null:e.data;default:return null}}var Xh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ps(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Xh[t.type]:e==="textarea"}function Br(t,e,a,l){Ya?Fa?Fa.push(l):Fa=[l]:Ya=l,e=Ci(e,"onChange"),0<e.length&&(a=new ki("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var ql=null,Il=null;function Zh(t){Cm(t,0)}function ji(t){var e=Hl(t);if(Dr(e))return t}function tf(t,e){if(t==="change")return e}var qr=!1;Me&&(Me?(qn="oninput"in document,qn||(Ou=document.createElement("div"),Ou.setAttribute("oninput","return;"),qn=typeof Ou.oninput=="function"),Bn=qn):Bn=!1,qr=Bn&&(!document.documentMode||9<document.documentMode));var Bn,qn,Ou;function ef(){ql&&(ql.detachEvent("onpropertychange",Yr),Il=ql=null)}function Yr(t){if(t.propertyName==="value"&&ji(Il)){var e=[];Br(e,Il,t,ao(t)),Cr(Zh,e)}}function Kh(t,e,a){t==="focusin"?(ef(),ql=e,Il=a,ql.attachEvent("onpropertychange",Yr)):t==="focusout"&&ef()}function Jh(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ji(Il)}function $h(t,e){if(t==="click")return ji(e)}function Fh(t,e){if(t==="input"||t==="change")return ji(e)}function Wh(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var kt=typeof Object.is=="function"?Object.is:Wh;function Pl(t,e){if(kt(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!cc.call(e,n)||!kt(t[n],e[n]))return!1}return!0}function af(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function lf(t,e){var a=af(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=af(a)}}function kr(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?kr(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Gr(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=yi(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=yi(t.document)}return e}function uo(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Ih=Me&&"documentMode"in document&&11>=document.documentMode,Ga=null,yc=null,Yl=null,hc=!1;function nf(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hc||Ga==null||Ga!==yi(l)||(l=Ga,"selectionStart"in l&&uo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Yl&&Pl(Yl,l)||(Yl=l,l=Ci(yc,"onSelect"),0<l.length&&(e=new ki("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=Ga)))}function ca(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var ja={animationend:ca("Animation","AnimationEnd"),animationiteration:ca("Animation","AnimationIteration"),animationstart:ca("Animation","AnimationStart"),transitionrun:ca("Transition","TransitionRun"),transitionstart:ca("Transition","TransitionStart"),transitioncancel:ca("Transition","TransitionCancel"),transitionend:ca("Transition","TransitionEnd")},Ru={},jr={};Me&&(jr=document.createElement("div").style,"AnimationEvent"in window||(delete ja.animationend.animation,delete ja.animationiteration.animation,delete ja.animationstart.animation),"TransitionEvent"in window||delete ja.transitionend.transition);function _a(t){if(Ru[t])return Ru[t];if(!ja[t])return t;var e=ja[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in jr)return Ru[t]=e[a];return t}var Qr=_a("animationend"),Vr=_a("animationiteration"),Xr=_a("animationstart"),Ph=_a("transitionrun"),tp=_a("transitionstart"),ep=_a("transitioncancel"),Zr=_a("transitionend"),Kr=new Map,pc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pc.push("scrollEnd");function ee(t,e){Kr.set(t,e),Aa(e,[t])}var hi=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Qt=[],Qa=0,co=0;function Qi(){for(var t=Qa,e=co=Qa=0;e<t;){var a=Qt[e];Qt[e++]=null;var l=Qt[e];Qt[e++]=null;var n=Qt[e];Qt[e++]=null;var i=Qt[e];if(Qt[e++]=null,l!==null&&n!==null){var u=l.pending;u===null?n.next=n:(n.next=u.next,u.next=n),l.pending=n}i!==0&&Jr(a,n,i)}}function Vi(t,e,a,l){Qt[Qa++]=t,Qt[Qa++]=e,Qt[Qa++]=a,Qt[Qa++]=l,co|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function oo(t,e,a,l){return Vi(t,e,a,l),pi(t)}function Ma(t,e){return Vi(t,null,null,e),pi(t)}function Jr(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=t.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(n=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,n&&e!==null&&(n=31-qt(a),t=i.hiddenUpdates,l=t[n],l===null?t[n]=[e]:l.push(e),e.lane=a|536870912),i):null}function pi(t){if(50<Jl)throw Jl=0,Bc=null,Error(S(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Va={};function ap(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ht(t,e,a,l){return new ap(t,e,a,l)}function so(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ae(t,e){var a=t.alternate;return a===null?(a=Ht(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function $r(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Pn(t,e,a,l,n,i){var u=0;if(l=t,typeof t=="function")so(t)&&(u=1);else if(typeof t=="string")u=ig(t,a,oe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case lc:return t=Ht(31,a,e,n),t.elementType=lc,t.lanes=i,t;case wa:return ma(a.children,n,i,e);case yr:u=8,n|=24;break;case tc:return t=Ht(12,a,e,n|2),t.elementType=tc,t.lanes=i,t;case ec:return t=Ht(13,a,e,n),t.elementType=ec,t.lanes=i,t;case ac:return t=Ht(19,a,e,n),t.elementType=ac,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case be:u=10;break t;case hr:u=9;break t;case $c:u=11;break t;case Fc:u=14;break t;case xe:u=16,l=null;break t}u=29,a=Error(S(130,t===null?"null":typeof t,"")),l=null}return e=Ht(u,a,e,n),e.elementType=t,e.type=l,e.lanes=i,e}function ma(t,e,a,l){return t=Ht(7,t,l,e),t.lanes=a,t}function Cu(t,e,a){return t=Ht(6,t,null,e),t.lanes=a,t}function Fr(t){var e=Ht(18,null,null,0);return e.stateNode=t,e}function xu(t,e,a){return e=Ht(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var uf=new WeakMap;function Jt(t,e){if(typeof t=="object"&&t!==null){var a=uf.get(t);return a!==void 0?a:(e={value:t,source:e,stack:ks(e)},uf.set(t,e),e)}return{value:t,source:e,stack:ks(e)}}var Xa=[],Za=0,gi=null,tn=0,Xt=[],Zt=0,Pe=null,ie=1,ue="";function ge(t,e){Xa[Za++]=tn,Xa[Za++]=gi,gi=t,tn=e}function Wr(t,e,a){Xt[Zt++]=ie,Xt[Zt++]=ue,Xt[Zt++]=Pe,Pe=t;var l=ie;t=ue;var n=32-qt(l)-1;l&=~(1<<n),a+=1;var i=32-qt(e)+n;if(30<i){var u=n-n%5;i=(l&(1<<u)-1).toString(32),l>>=u,n-=u,ie=1<<32-qt(e)+n|a<<n|l,ue=i+t}else ie=1<<i|a<<n|l,ue=t}function fo(t){t.return!==null&&(ge(t,1),Wr(t,1,0))}function ro(t){for(;t===gi;)gi=Xa[--Za],Xa[Za]=null,tn=Xa[--Za],Xa[Za]=null;for(;t===Pe;)Pe=Xt[--Zt],Xt[Zt]=null,ue=Xt[--Zt],Xt[Zt]=null,ie=Xt[--Zt],Xt[Zt]=null}function Ir(t,e){Xt[Zt++]=ie,Xt[Zt++]=ue,Xt[Zt++]=Pe,ie=e.id,ue=e.overflow,Pe=t}var gt=null,$=null,w=!1,Xe=null,$t=!1,gc=Error(S(519));function ta(t){var e=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw en(Jt(e,t)),gc}function cf(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[pt]=t,e[Ot]=l,a){case"dialog":C("cancel",e),C("close",e);break;case"iframe":case"object":case"embed":C("load",e);break;case"video":case"audio":for(a=0;a<un.length;a++)C(un[a],e);break;case"source":C("error",e);break;case"img":case"image":case"link":C("error",e),C("load",e);break;case"details":C("toggle",e);break;case"input":C("invalid",e),Nr(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":C("invalid",e);break;case"textarea":C("invalid",e),Or(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||Hm(e.textContent,a)?(l.popover!=null&&(C("beforetoggle",e),C("toggle",e)),l.onScroll!=null&&C("scroll",e),l.onScrollEnd!=null&&C("scrollend",e),l.onClick!=null&&(e.onclick=Se),e=!0):e=!1,e||ta(t,!0)}function of(t){for(gt=t.return;gt;)switch(gt.tag){case 5:case 31:case 13:$t=!1;return;case 27:case 3:$t=!0;return;default:gt=gt.return}}function Ca(t){if(t!==gt)return!1;if(!w)return of(t),w=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jc(t.type,t.memoizedProps)),a=!a),a&&$&&ta(t),of(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));$=Ff(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));$=Ff(t)}else e===27?(e=$,na(t.type)?(t=Zc,Zc=null,$=t):$=e):$=gt?Wt(t.stateNode.nextSibling):null;return!0}function ga(){$=gt=null,w=!1}function Hu(){var t=Xe;return t!==null&&(Nt===null?Nt=t:Nt.push.apply(Nt,t),Xe=null),t}function en(t){Xe===null?Xe=[t]:Xe.push(t)}var vc=se(null),za=null,Te=null;function Le(t,e,a){Z(vc,e._currentValue),e._currentValue=a}function Ee(t){t._currentValue=vc.current,yt(vc)}function bc(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function Sc(t,e,a,l){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=n;for(var o=0;o<e.length;o++)if(c.context===e[o]){i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),bc(i.return,a,t),l||(u=null);break t}i=c.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(S(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),bc(u,a,t),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===t){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function yl(t,e,a,l){t=null;for(var n=e,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(S(387));if(u=u.memoizedProps,u!==null){var c=n.type;kt(n.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(n===fi.current){if(u=n.alternate,u===null)throw Error(S(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(on):t=[on])}n=n.return}t!==null&&Sc(e,t,a,l),e.flags|=262144}function vi(t){for(t=t.firstContext;t!==null;){if(!kt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function va(t){za=t,Te=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function vt(t){return Pr(za,t)}function Yn(t,e){return za===null&&va(t),Pr(t,e)}function Pr(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Te===null){if(t===null)throw Error(S(308));Te=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Te=Te.next=e;return a}var lp=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},np=rt.unstable_scheduleCallback,ip=rt.unstable_NormalPriority,ot={$$typeof:be,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function mo(){return{controller:new lp,data:new Map,refCount:0}}function gn(t){t.refCount--,t.refCount===0&&np(ip,function(){t.controller.abort()})}var kl=null,Tc=0,nl=0,Wa=null;function up(t,e){if(kl===null){var a=kl=[];Tc=0,nl=qo(),Wa={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Tc++,e.then(sf,sf),e}function sf(){if(--Tc===0&&kl!==null){Wa!==null&&(Wa.status="fulfilled");var t=kl;kl=null,nl=0,Wa=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function cp(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var n=0;n<a.length;n++)(0,a[n])(e)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var ff=z.S;z.S=function(t,e){mm=wt(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&up(t,e),ff!==null&&ff(t,e)};var ya=se(null);function yo(){var t=ya.current;return t!==null?t:X.pooledCache}function ti(t,e){e===null?Z(ya,ya.current):Z(ya,e.pool)}function td(){var t=yo();return t===null?null:{parent:ot._currentValue,pool:t}}var hl=Error(S(460)),ho=Error(S(474)),Xi=Error(S(542)),bi={then:function(){}};function rf(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ed(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Se,Se),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,mf(t),t;default:if(typeof e.status=="string")e.then(Se,Se);else{if(t=X,t!==null&&100<t.shellSuspendCounter)throw Error(S(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var n=e;n.status="fulfilled",n.value=l}},function(l){if(e.status==="pending"){var n=e;n.status="rejected",n.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,mf(t),t}throw ha=e,hl}}function fa(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ha=a,hl):a}}var ha=null;function df(){if(ha===null)throw Error(S(459));var t=ha;return ha=null,t}function mf(t){if(t===hl||t===Xi)throw Error(S(483))}var Ia=null,an=0;function kn(t){var e=an;return an+=1,Ia===null&&(Ia=[]),ed(Ia,t,e)}function Dl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Gn(t,e){throw e.$$typeof===Ky?Error(S(525)):(t=Object.prototype.toString.call(e),Error(S(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function ad(t){function e(f,s){if(t){var r=f.deletions;r===null?(f.deletions=[s],f.flags|=16):r.push(s)}}function a(f,s){if(!t)return null;for(;s!==null;)e(f,s),s=s.sibling;return null}function l(f){for(var s=new Map;f!==null;)f.key!==null?s.set(f.key,f):s.set(f.index,f),f=f.sibling;return s}function n(f,s){return f=Ae(f,s),f.index=0,f.sibling=null,f}function i(f,s,r){return f.index=r,t?(r=f.alternate,r!==null?(r=r.index,r<s?(f.flags|=67108866,s):r):(f.flags|=67108866,s)):(f.flags|=1048576,s)}function u(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function c(f,s,r,v){return s===null||s.tag!==6?(s=Cu(r,f.mode,v),s.return=f,s):(s=n(s,r),s.return=f,s)}function o(f,s,r,v){var A=r.type;return A===wa?g(f,s,r.props.children,v,r.key):s!==null&&(s.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===xe&&fa(A)===s.type)?(s=n(s,r.props),Dl(s,r),s.return=f,s):(s=Pn(r.type,r.key,r.props,null,f.mode,v),Dl(s,r),s.return=f,s)}function d(f,s,r,v){return s===null||s.tag!==4||s.stateNode.containerInfo!==r.containerInfo||s.stateNode.implementation!==r.implementation?(s=xu(r,f.mode,v),s.return=f,s):(s=n(s,r.children||[]),s.return=f,s)}function g(f,s,r,v,A){return s===null||s.tag!==7?(s=ma(r,f.mode,v,A),s.return=f,s):(s=n(s,r),s.return=f,s)}function b(f,s,r){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=Cu(""+s,f.mode,r),s.return=f,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Rn:return r=Pn(s.type,s.key,s.props,null,f.mode,r),Dl(r,s),r.return=f,r;case Cl:return s=xu(s,f.mode,r),s.return=f,s;case xe:return s=fa(s),b(f,s,r)}if(xl(s)||Ml(s))return s=ma(s,f.mode,r,null),s.return=f,s;if(typeof s.then=="function")return b(f,kn(s),r);if(s.$$typeof===be)return b(f,Yn(f,s),r);Gn(f,s)}return null}function y(f,s,r,v){var A=s!==null?s.key:null;if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return A!==null?null:c(f,s,""+r,v);if(typeof r=="object"&&r!==null){switch(r.$$typeof){case Rn:return r.key===A?o(f,s,r,v):null;case Cl:return r.key===A?d(f,s,r,v):null;case xe:return r=fa(r),y(f,s,r,v)}if(xl(r)||Ml(r))return A!==null?null:g(f,s,r,v,null);if(typeof r.then=="function")return y(f,s,kn(r),v);if(r.$$typeof===be)return y(f,s,Yn(f,r),v);Gn(f,r)}return null}function h(f,s,r,v,A){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return f=f.get(r)||null,c(s,f,""+v,A);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Rn:return f=f.get(v.key===null?r:v.key)||null,o(s,f,v,A);case Cl:return f=f.get(v.key===null?r:v.key)||null,d(s,f,v,A);case xe:return v=fa(v),h(f,s,r,v,A)}if(xl(v)||Ml(v))return f=f.get(r)||null,g(s,f,v,A,null);if(typeof v.then=="function")return h(f,s,r,kn(v),A);if(v.$$typeof===be)return h(f,s,r,Yn(s,v),A);Gn(s,v)}return null}function T(f,s,r,v){for(var A=null,L=null,_=s,D=s=0,R=null;_!==null&&D<r.length;D++){_.index>D?(R=_,_=null):R=_.sibling;var B=y(f,_,r[D],v);if(B===null){_===null&&(_=R);break}t&&_&&B.alternate===null&&e(f,_),s=i(B,s,D),L===null?A=B:L.sibling=B,L=B,_=R}if(D===r.length)return a(f,_),w&&ge(f,D),A;if(_===null){for(;D<r.length;D++)_=b(f,r[D],v),_!==null&&(s=i(_,s,D),L===null?A=_:L.sibling=_,L=_);return w&&ge(f,D),A}for(_=l(_);D<r.length;D++)R=h(_,f,D,r[D],v),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?D:R.key),s=i(R,s,D),L===null?A=R:L.sibling=R,L=R);return t&&_.forEach(function(ae){return e(f,ae)}),w&&ge(f,D),A}function M(f,s,r,v){if(r==null)throw Error(S(151));for(var A=null,L=null,_=s,D=s=0,R=null,B=r.next();_!==null&&!B.done;D++,B=r.next()){_.index>D?(R=_,_=null):R=_.sibling;var ae=y(f,_,B.value,v);if(ae===null){_===null&&(_=R);break}t&&_&&ae.alternate===null&&e(f,_),s=i(ae,s,D),L===null?A=ae:L.sibling=ae,L=ae,_=R}if(B.done)return a(f,_),w&&ge(f,D),A;if(_===null){for(;!B.done;D++,B=r.next())B=b(f,B.value,v),B!==null&&(s=i(B,s,D),L===null?A=B:L.sibling=B,L=B);return w&&ge(f,D),A}for(_=l(_);!B.done;D++,B=r.next())B=h(_,f,D,B.value,v),B!==null&&(t&&B.alternate!==null&&_.delete(B.key===null?D:B.key),s=i(B,s,D),L===null?A=B:L.sibling=B,L=B);return t&&_.forEach(function(_n){return e(f,_n)}),w&&ge(f,D),A}function O(f,s,r,v){if(typeof r=="object"&&r!==null&&r.type===wa&&r.key===null&&(r=r.props.children),typeof r=="object"&&r!==null){switch(r.$$typeof){case Rn:t:{for(var A=r.key;s!==null;){if(s.key===A){if(A=r.type,A===wa){if(s.tag===7){a(f,s.sibling),v=n(s,r.props.children),v.return=f,f=v;break t}}else if(s.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===xe&&fa(A)===s.type){a(f,s.sibling),v=n(s,r.props),Dl(v,r),v.return=f,f=v;break t}a(f,s);break}else e(f,s);s=s.sibling}r.type===wa?(v=ma(r.props.children,f.mode,v,r.key),v.return=f,f=v):(v=Pn(r.type,r.key,r.props,null,f.mode,v),Dl(v,r),v.return=f,f=v)}return u(f);case Cl:t:{for(A=r.key;s!==null;){if(s.key===A)if(s.tag===4&&s.stateNode.containerInfo===r.containerInfo&&s.stateNode.implementation===r.implementation){a(f,s.sibling),v=n(s,r.children||[]),v.return=f,f=v;break t}else{a(f,s);break}else e(f,s);s=s.sibling}v=xu(r,f.mode,v),v.return=f,f=v}return u(f);case xe:return r=fa(r),O(f,s,r,v)}if(xl(r))return T(f,s,r,v);if(Ml(r)){if(A=Ml(r),typeof A!="function")throw Error(S(150));return r=A.call(r),M(f,s,r,v)}if(typeof r.then=="function")return O(f,s,kn(r),v);if(r.$$typeof===be)return O(f,s,Yn(f,r),v);Gn(f,r)}return typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint"?(r=""+r,s!==null&&s.tag===6?(a(f,s.sibling),v=n(s,r),v.return=f,f=v):(a(f,s),v=Cu(r,f.mode,v),v.return=f,f=v),u(f)):a(f,s)}return function(f,s,r,v){try{an=0;var A=O(f,s,r,v);return Ia=null,A}catch(_){if(_===hl||_===Xi)throw _;var L=Ht(29,_,null,f.mode);return L.lanes=v,L.return=f,L}finally{}}}var ba=ad(!0),ld=ad(!1),He=!1;function po(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ac(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ze(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ke(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Y&2)!==0){var n=l.pending;return n===null?e.next=e:(e.next=n.next,n.next=e),l.pending=e,e=pi(t),Jr(t,null,a),e}return Vi(t,l,e,a),pi(t)}function Gl(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Tr(t,a)}}function Lu(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?n=i=e:i=i.next=e}else n=i=e;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Ec=!1;function jl(){if(Ec){var t=Wa;if(t!==null)throw t}}function Ql(t,e,a,l){Ec=!1;var n=t.updateQueue;He=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var o=c,d=o.next;o.next=null,u===null?i=d:u.next=d,u=o;var g=t.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==u&&(c===null?g.firstBaseUpdate=d:c.next=d,g.lastBaseUpdate=o))}if(i!==null){var b=n.baseState;u=0,g=d=o=null,c=i;do{var y=c.lane&-536870913,h=y!==c.lane;if(h?(H&y)===y:(l&y)===y){y!==0&&y===nl&&(Ec=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var T=t,M=c;y=e;var O=a;switch(M.tag){case 1:if(T=M.payload,typeof T=="function"){b=T.call(O,b,y);break t}b=T;break t;case 3:T.flags=T.flags&-65537|128;case 0:if(T=M.payload,y=typeof T=="function"?T.call(O,b,y):T,y==null)break t;b=F({},b,y);break t;case 2:He=!0}}y=c.callback,y!==null&&(t.flags|=64,h&&(t.flags|=8192),h=n.callbacks,h===null?n.callbacks=[y]:h.push(y))}else h={lane:y,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(d=g=h,o=b):g=g.next=h,u|=y;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;h=c,c=h.next,h.next=null,n.lastBaseUpdate=h,n.shared.pending=null}}while(!0);g===null&&(o=b),n.baseState=o,n.firstBaseUpdate=d,n.lastBaseUpdate=g,i===null&&(n.shared.lanes=0),aa|=u,t.lanes=u,t.memoizedState=b}}function nd(t,e){if(typeof t!="function")throw Error(S(191,t));t.call(e)}function id(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)nd(a[t],e)}var il=se(null),Si=se(0);function yf(t,e){t=Ue,Z(Si,t),Z(il,e),Ue=t|e.baseLanes}function _c(){Z(Si,Ue),Z(il,il.current)}function go(){Ue=Si.current,yt(il),yt(Si)}var Gt=se(null),Ft=null;function we(t){var e=t.alternate;Z(lt,lt.current&1),Z(Gt,t),Ft===null&&(e===null||il.current!==null||e.memoizedState!==null)&&(Ft=t)}function Mc(t){Z(lt,lt.current),Z(Gt,t),Ft===null&&(Ft=t)}function ud(t){t.tag===22?(Z(lt,lt.current),Z(Gt,t),Ft===null&&(Ft=t)):Be(t)}function Be(){Z(lt,lt.current),Z(Gt,Gt.current)}function xt(t){yt(Gt),Ft===t&&(Ft=null),yt(lt)}var lt=se(0);function Ti(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Vc(a)||Xc(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ze=0,U=null,V=null,ut=null,Ai=!1,Pa=!1,Sa=!1,Ei=0,ln=0,tl=null,op=0;function et(){throw Error(S(321))}function vo(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!kt(t[a],e[a]))return!1;return!0}function bo(t,e,a,l,n,i){return ze=i,U=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,z.H=t===null||t.memoizedState===null?Bd:Oo,Sa=!1,i=a(l,n),Sa=!1,Pa&&(i=od(e,a,l,n)),cd(t),i}function cd(t){z.H=nn;var e=V!==null&&V.next!==null;if(ze=0,ut=V=U=null,Ai=!1,ln=0,tl=null,e)throw Error(S(300));t===null||st||(t=t.dependencies,t!==null&&vi(t)&&(st=!0))}function od(t,e,a,l){U=t;var n=0;do{if(Pa&&(tl=null),ln=0,Pa=!1,25<=n)throw Error(S(301));if(n+=1,ut=V=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}z.H=qd,i=e(a,l)}while(Pa);return i}function sp(){var t=z.H,e=t.useState()[0];return e=typeof e.then=="function"?vn(e):e,t=t.useState()[0],(V!==null?V.memoizedState:null)!==t&&(U.flags|=1024),e}function So(){var t=Ei!==0;return Ei=0,t}function To(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Ao(t){if(Ai){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ai=!1}ze=0,ut=V=U=null,Pa=!1,ln=Ei=0,tl=null}function Et(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ut===null?U.memoizedState=ut=t:ut=ut.next=t,ut}function nt(){if(V===null){var t=U.alternate;t=t!==null?t.memoizedState:null}else t=V.next;var e=ut===null?U.memoizedState:ut.next;if(e!==null)ut=e,V=t;else{if(t===null)throw U.alternate===null?Error(S(467)):Error(S(310));V=t,t={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},ut===null?U.memoizedState=ut=t:ut=ut.next=t}return ut}function Zi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vn(t){var e=ln;return ln+=1,tl===null&&(tl=[]),t=ed(tl,t,e),e=U,(ut===null?e.memoizedState:ut.next)===null&&(e=e.alternate,z.H=e===null||e.memoizedState===null?Bd:Oo),t}function Ki(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return vn(t);if(t.$$typeof===be)return vt(t)}throw Error(S(438,String(t)))}function Eo(t){var e=null,a=U.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=U.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(n){return n.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Zi(),U.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=Jy;return e.index++,a}function De(t,e){return typeof e=="function"?e(t):e}function ei(t){var e=nt();return _o(e,V,t)}function _o(t,e,a){var l=t.queue;if(l===null)throw Error(S(311));l.lastRenderedReducer=a;var n=t.baseQueue,i=l.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}e.baseQueue=n=i,l.pending=null}if(i=t.baseState,n===null)t.memoizedState=i;else{e=n.next;var c=u=null,o=null,d=e,g=!1;do{var b=d.lane&-536870913;if(b!==d.lane?(H&b)===b:(ze&b)===b){var y=d.revertLane;if(y===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),b===nl&&(g=!0);else if((ze&y)===y){d=d.next,y===nl&&(g=!0);continue}else b={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},o===null?(c=o=b,u=i):o=o.next=b,U.lanes|=y,aa|=y;b=d.action,Sa&&a(i,b),i=d.hasEagerState?d.eagerState:a(i,b)}else y={lane:b,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},o===null?(c=o=y,u=i):o=o.next=y,U.lanes|=b,aa|=b;d=d.next}while(d!==null&&d!==e);if(o===null?u=i:o.next=c,!kt(i,t.memoizedState)&&(st=!0,g&&(a=Wa,a!==null)))throw a;t.memoizedState=i,t.baseState=u,t.baseQueue=o,l.lastRenderedState=i}return n===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function wu(t){var e=nt(),a=e.queue;if(a===null)throw Error(S(311));a.lastRenderedReducer=t;var l=a.dispatch,n=a.pending,i=e.memoizedState;if(n!==null){a.pending=null;var u=n=n.next;do i=t(i,u.action),u=u.next;while(u!==n);kt(i,e.memoizedState)||(st=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,l]}function sd(t,e,a){var l=U,n=nt(),i=w;if(i){if(a===void 0)throw Error(S(407));a=a()}else a=e();var u=!kt((V||n).memoizedState,a);if(u&&(n.memoizedState=a,st=!0),n=n.queue,Mo(dd.bind(null,l,n,t),[t]),n.getSnapshot!==e||u||ut!==null&&ut.memoizedState.tag&1){if(l.flags|=2048,ul(9,{destroy:void 0},rd.bind(null,l,n,a,e),null),X===null)throw Error(S(349));i||(ze&127)!==0||fd(l,e,a)}return a}function fd(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=U.updateQueue,e===null?(e=Zi(),U.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function rd(t,e,a,l){e.value=a,e.getSnapshot=l,md(e)&&yd(t)}function dd(t,e,a){return a(function(){md(e)&&yd(t)})}function md(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!kt(t,a)}catch{return!0}}function yd(t){var e=Ma(t,2);e!==null&&Ut(e,t,2)}function zc(t){var e=Et();if(typeof t=="function"){var a=t;if(t=a(),Sa){Ye(!0);try{a()}finally{Ye(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:De,lastRenderedState:t},e}function hd(t,e,a,l){return t.baseState=a,_o(t,V,typeof l=="function"?l:De)}function fp(t,e,a,l,n){if($i(t))throw Error(S(485));if(t=e.action,t!==null){var i={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};z.T!==null?a(!0):i.isTransition=!1,l(i),a=e.pending,a===null?(i.next=e.pending=i,pd(e,i)):(i.next=a.next,e.pending=a.next=i)}}function pd(t,e){var a=e.action,l=e.payload,n=t.state;if(e.isTransition){var i=z.T,u={};z.T=u;try{var c=a(n,l),o=z.S;o!==null&&o(u,c),hf(t,e,c)}catch(d){Dc(t,e,d)}finally{i!==null&&u.types!==null&&(i.types=u.types),z.T=i}}else try{i=a(n,l),hf(t,e,i)}catch(d){Dc(t,e,d)}}function hf(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){pf(t,e,l)},function(l){return Dc(t,e,l)}):pf(t,e,a)}function pf(t,e,a){e.status="fulfilled",e.value=a,gd(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,pd(t,a)))}function Dc(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,gd(e),e=e.next;while(e!==l)}t.action=null}function gd(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function vd(t,e){return e}function gf(t,e){if(w){var a=X.formState;if(a!==null){t:{var l=U;if(w){if($){e:{for(var n=$,i=$t;n.nodeType!==8;){if(!i){n=null;break e}if(n=Wt(n.nextSibling),n===null){n=null;break e}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){$=Wt(n.nextSibling),l=n.data==="F!";break t}}ta(l)}l=!1}l&&(e=a[0])}}return a=Et(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vd,lastRenderedState:e},a.queue=l,a=Hd.bind(null,U,l),l.dispatch=a,l=zc(!1),i=Uo.bind(null,U,!1,l.queue),l=Et(),n={state:e,dispatch:null,action:t,pending:null},l.queue=n,a=fp.bind(null,U,n,i,a),n.dispatch=a,l.memoizedState=t,[e,a,!1]}function vf(t){var e=nt();return bd(e,V,t)}function bd(t,e,a){if(e=_o(t,e,vd)[0],t=ei(De)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=vn(e)}catch(u){throw u===hl?Xi:u}else l=e;e=nt();var n=e.queue,i=n.dispatch;return a!==e.memoizedState&&(U.flags|=2048,ul(9,{destroy:void 0},rp.bind(null,n,a),null)),[l,i,t]}function rp(t,e){t.action=e}function bf(t){var e=nt(),a=V;if(a!==null)return bd(e,a,t);nt(),e=e.memoizedState,a=nt();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function ul(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=U.updateQueue,e===null&&(e=Zi(),U.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function Sd(){return nt().memoizedState}function ai(t,e,a,l){var n=Et();U.flags|=t,n.memoizedState=ul(1|e,{destroy:void 0},a,l===void 0?null:l)}function Ji(t,e,a,l){var n=nt();l=l===void 0?null:l;var i=n.memoizedState.inst;V!==null&&l!==null&&vo(l,V.memoizedState.deps)?n.memoizedState=ul(e,i,a,l):(U.flags|=t,n.memoizedState=ul(1|e,i,a,l))}function Sf(t,e){ai(8390656,8,t,e)}function Mo(t,e){Ji(2048,8,t,e)}function dp(t){U.flags|=4;var e=U.updateQueue;if(e===null)e=Zi(),U.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function Td(t){var e=nt().memoizedState;return dp({ref:e,nextImpl:t}),function(){if((Y&2)!==0)throw Error(S(440));return e.impl.apply(void 0,arguments)}}function Ad(t,e){return Ji(4,2,t,e)}function Ed(t,e){return Ji(4,4,t,e)}function _d(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Md(t,e,a){a=a!=null?a.concat([t]):null,Ji(4,4,_d.bind(null,e,t),a)}function zo(){}function zd(t,e){var a=nt();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&vo(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function Dd(t,e){var a=nt();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&vo(e,l[1]))return l[0];if(l=t(),Sa){Ye(!0);try{t()}finally{Ye(!1)}}return a.memoizedState=[l,e],l}function Do(t,e,a){return a===void 0||(ze&1073741824)!==0&&(H&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=hm(),U.lanes|=t,aa|=t,a)}function Nd(t,e,a,l){return kt(a,e)?a:il.current!==null?(t=Do(t,a,l),kt(t,e)||(st=!0),t):(ze&42)===0||(ze&1073741824)!==0&&(H&261930)===0?(st=!0,t.memoizedState=a):(t=hm(),U.lanes|=t,aa|=t,e)}function Ud(t,e,a,l,n){var i=k.p;k.p=i!==0&&8>i?i:8;var u=z.T,c={};z.T=c,Uo(t,!1,e,a);try{var o=n(),d=z.S;if(d!==null&&d(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var g=cp(o,l);Vl(t,e,g,Yt(t))}else Vl(t,e,l,Yt(t))}catch(b){Vl(t,e,{then:function(){},status:"rejected",reason:b},Yt())}finally{k.p=i,u!==null&&c.types!==null&&(u.types=c.types),z.T=u}}function mp(){}function Nc(t,e,a,l){if(t.tag!==5)throw Error(S(476));var n=Od(t).queue;Ud(t,n,e,da,a===null?mp:function(){return Rd(t),a(l)})}function Od(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:da,baseState:da,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:De,lastRenderedState:da},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:De,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Rd(t){var e=Od(t);e.next===null&&(e=t.alternate.memoizedState),Vl(t,e.next.queue,{},Yt())}function No(){return vt(on)}function Cd(){return nt().memoizedState}function xd(){return nt().memoizedState}function yp(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Yt();t=Ze(a);var l=Ke(e,t,a);l!==null&&(Ut(l,e,a),Gl(l,e,a)),e={cache:mo()},t.payload=e;return}e=e.return}}function hp(t,e,a){var l=Yt();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},$i(t)?Ld(e,a):(a=oo(t,e,a,l),a!==null&&(Ut(a,t,l),wd(a,e,l)))}function Hd(t,e,a){var l=Yt();Vl(t,e,a,l)}function Vl(t,e,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if($i(t))Ld(e,n);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,c=i(u,a);if(n.hasEagerState=!0,n.eagerState=c,kt(c,u))return Vi(t,e,n,0),X===null&&Qi(),!1}catch{}finally{}if(a=oo(t,e,n,l),a!==null)return Ut(a,t,l),wd(a,e,l),!0}return!1}function Uo(t,e,a,l){if(l={lane:2,revertLane:qo(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},$i(t)){if(e)throw Error(S(479))}else e=oo(t,a,l,2),e!==null&&Ut(e,t,2)}function $i(t){var e=t.alternate;return t===U||e!==null&&e===U}function Ld(t,e){Pa=Ai=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function wd(t,e,a){if((a&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Tr(t,a)}}var nn={readContext:vt,use:Ki,useCallback:et,useContext:et,useEffect:et,useImperativeHandle:et,useLayoutEffect:et,useInsertionEffect:et,useMemo:et,useReducer:et,useRef:et,useState:et,useDebugValue:et,useDeferredValue:et,useTransition:et,useSyncExternalStore:et,useId:et,useHostTransitionStatus:et,useFormState:et,useActionState:et,useOptimistic:et,useMemoCache:et,useCacheRefresh:et};nn.useEffectEvent=et;var Bd={readContext:vt,use:Ki,useCallback:function(t,e){return Et().memoizedState=[t,e===void 0?null:e],t},useContext:vt,useEffect:Sf,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,ai(4194308,4,_d.bind(null,e,t),a)},useLayoutEffect:function(t,e){return ai(4194308,4,t,e)},useInsertionEffect:function(t,e){ai(4,2,t,e)},useMemo:function(t,e){var a=Et();e=e===void 0?null:e;var l=t();if(Sa){Ye(!0);try{t()}finally{Ye(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=Et();if(a!==void 0){var n=a(e);if(Sa){Ye(!0);try{a(e)}finally{Ye(!1)}}}else n=e;return l.memoizedState=l.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},l.queue=t,t=t.dispatch=hp.bind(null,U,t),[l.memoizedState,t]},useRef:function(t){var e=Et();return t={current:t},e.memoizedState=t},useState:function(t){t=zc(t);var e=t.queue,a=Hd.bind(null,U,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:zo,useDeferredValue:function(t,e){var a=Et();return Do(a,t,e)},useTransition:function(){var t=zc(!1);return t=Ud.bind(null,U,t.queue,!0,!1),Et().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=U,n=Et();if(w){if(a===void 0)throw Error(S(407));a=a()}else{if(a=e(),X===null)throw Error(S(349));(H&127)!==0||fd(l,e,a)}n.memoizedState=a;var i={value:a,getSnapshot:e};return n.queue=i,Sf(dd.bind(null,l,i,t),[t]),l.flags|=2048,ul(9,{destroy:void 0},rd.bind(null,l,i,a,e),null),a},useId:function(){var t=Et(),e=X.identifierPrefix;if(w){var a=ue,l=ie;a=(l&~(1<<32-qt(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Ei++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=op++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:No,useFormState:gf,useActionState:gf,useOptimistic:function(t){var e=Et();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Uo.bind(null,U,!0,a),a.dispatch=e,[t,e]},useMemoCache:Eo,useCacheRefresh:function(){return Et().memoizedState=yp.bind(null,U)},useEffectEvent:function(t){var e=Et(),a={impl:t};return e.memoizedState=a,function(){if((Y&2)!==0)throw Error(S(440));return a.impl.apply(void 0,arguments)}}},Oo={readContext:vt,use:Ki,useCallback:zd,useContext:vt,useEffect:Mo,useImperativeHandle:Md,useInsertionEffect:Ad,useLayoutEffect:Ed,useMemo:Dd,useReducer:ei,useRef:Sd,useState:function(){return ei(De)},useDebugValue:zo,useDeferredValue:function(t,e){var a=nt();return Nd(a,V.memoizedState,t,e)},useTransition:function(){var t=ei(De)[0],e=nt().memoizedState;return[typeof t=="boolean"?t:vn(t),e]},useSyncExternalStore:sd,useId:Cd,useHostTransitionStatus:No,useFormState:vf,useActionState:vf,useOptimistic:function(t,e){var a=nt();return hd(a,V,t,e)},useMemoCache:Eo,useCacheRefresh:xd};Oo.useEffectEvent=Td;var qd={readContext:vt,use:Ki,useCallback:zd,useContext:vt,useEffect:Mo,useImperativeHandle:Md,useInsertionEffect:Ad,useLayoutEffect:Ed,useMemo:Dd,useReducer:wu,useRef:Sd,useState:function(){return wu(De)},useDebugValue:zo,useDeferredValue:function(t,e){var a=nt();return V===null?Do(a,t,e):Nd(a,V.memoizedState,t,e)},useTransition:function(){var t=wu(De)[0],e=nt().memoizedState;return[typeof t=="boolean"?t:vn(t),e]},useSyncExternalStore:sd,useId:Cd,useHostTransitionStatus:No,useFormState:bf,useActionState:bf,useOptimistic:function(t,e){var a=nt();return V!==null?hd(a,V,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Eo,useCacheRefresh:xd};qd.useEffectEvent=Td;function Bu(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:F({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Uc={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=Yt(),n=Ze(l);n.payload=e,a!=null&&(n.callback=a),e=Ke(t,n,l),e!==null&&(Ut(e,t,l),Gl(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=Yt(),n=Ze(l);n.tag=1,n.payload=e,a!=null&&(n.callback=a),e=Ke(t,n,l),e!==null&&(Ut(e,t,l),Gl(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Yt(),l=Ze(a);l.tag=2,e!=null&&(l.callback=e),e=Ke(t,l,a),e!==null&&(Ut(e,t,a),Gl(e,t,a))}};function Tf(t,e,a,l,n,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,i,u):e.prototype&&e.prototype.isPureReactComponent?!Pl(a,l)||!Pl(n,i):!0}function Af(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&Uc.enqueueReplaceState(e,e.state,null)}function Ta(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=F({},a));for(var n in t)a[n]===void 0&&(a[n]=t[n])}return a}function Yd(t){hi(t)}function kd(t){console.error(t)}function Gd(t){hi(t)}function _i(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Ef(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Oc(t,e,a){return a=Ze(a),a.tag=3,a.payload={element:null},a.callback=function(){_i(t,e)},a}function jd(t){return t=Ze(t),t.tag=3,t}function Qd(t,e,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;t.payload=function(){return n(i)},t.callback=function(){Ef(e,a,l)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){Ef(e,a,l),typeof n!="function"&&(Je===null?Je=new Set([this]):Je.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function pp(t,e,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&yl(e,a,n,!0),a=Gt.current,a!==null){switch(a.tag){case 31:case 13:return Ft===null?Ui():a.alternate===null&&at===0&&(at=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===bi?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),Ju(t,l,n)),!1;case 22:return a.flags|=65536,l===bi?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),Ju(t,l,n)),!1}throw Error(S(435,a.tag))}return Ju(t,l,n),Ui(),!1}if(w)return e=Gt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=n,l!==gc&&(t=Error(S(422),{cause:l}),en(Jt(t,a)))):(l!==gc&&(e=Error(S(423),{cause:l}),en(Jt(e,a))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,l=Jt(l,a),n=Oc(t.stateNode,l,n),Lu(t,n),at!==4&&(at=2)),!1;var i=Error(S(520),{cause:l});if(i=Jt(i,a),Kl===null?Kl=[i]:Kl.push(i),at!==4&&(at=2),e===null)return!0;l=Jt(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=n&-n,a.lanes|=t,t=Oc(a.stateNode,l,t),Lu(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Je===null||!Je.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=jd(n),Qd(n,t,a,l),Lu(a,n),!1}a=a.return}while(a!==null);return!1}var Ro=Error(S(461)),st=!1;function ht(t,e,a,l){e.child=t===null?ld(e,null,a,l):ba(e,t.child,a,l)}function _f(t,e,a,l,n){a=a.render;var i=e.ref;if("ref"in l){var u={};for(var c in l)c!=="ref"&&(u[c]=l[c])}else u=l;return va(e),l=bo(t,e,a,u,i,n),c=So(),t!==null&&!st?(To(t,e,n),Ne(t,e,n)):(w&&c&&fo(e),e.flags|=1,ht(t,e,l,n),e.child)}function Mf(t,e,a,l,n){if(t===null){var i=a.type;return typeof i=="function"&&!so(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,Vd(t,e,i,l,n)):(t=Pn(a.type,null,l,e,e.mode,n),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!Co(t,n)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:Pl,a(u,l)&&t.ref===e.ref)return Ne(t,e,n)}return e.flags|=1,t=Ae(i,l),t.ref=e.ref,t.return=e,e.child=t}function Vd(t,e,a,l,n){if(t!==null){var i=t.memoizedProps;if(Pl(i,l)&&t.ref===e.ref)if(st=!1,e.pendingProps=l=i,Co(t,n))(t.flags&131072)!==0&&(st=!0);else return e.lanes=t.lanes,Ne(t,e,n)}return Rc(t,e,a,l,n)}function Xd(t,e,a,l){var n=l.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(l=e.child=t.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,e.child=null;return zf(t,e,i,a,l)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&ti(e,i!==null?i.cachePool:null),i!==null?yf(e,i):_c(),ud(e);else return l=e.lanes=536870912,zf(t,e,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(ti(e,i.cachePool),yf(e,i),Be(e),e.memoizedState=null):(t!==null&&ti(e,null),_c(),Be(e));return ht(t,e,n,a),e.child}function Ll(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function zf(t,e,a,l,n){var i=yo();return i=i===null?null:{parent:ot._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&ti(e,null),_c(),ud(e),t!==null&&yl(t,e,l,!0),e.childLanes=n,null}function li(t,e){return e=Mi({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Df(t,e,a){return ba(e,t.child,null,a),t=li(e,e.pendingProps),t.flags|=2,xt(e),e.memoizedState=null,t}function gp(t,e,a){var l=e.pendingProps,n=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(w){if(l.mode==="hidden")return t=li(e,l),e.lanes=536870912,Ll(null,t);if(Mc(e),(t=$)?(t=Bm(t,$t),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Pe!==null?{id:ie,overflow:ue}:null,retryLane:536870912,hydrationErrors:null},a=Fr(t),a.return=e,e.child=a,gt=e,$=null)):t=null,t===null)throw ta(e);return e.lanes=536870912,null}return li(e,l)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(Mc(e),n)if(e.flags&256)e.flags&=-257,e=Df(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(S(558));else if(st||yl(t,e,a,!1),n=(a&t.childLanes)!==0,st||n){if(l=X,l!==null&&(u=Ar(l,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,Ma(t,u),Ut(l,t,u),Ro;Ui(),e=Df(t,e,a)}else t=i.treeContext,$=Wt(u.nextSibling),gt=e,w=!0,Xe=null,$t=!1,t!==null&&Ir(e,t),e=li(e,l),e.flags|=4096;return e}return t=Ae(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ni(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(S(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Rc(t,e,a,l,n){return va(e),a=bo(t,e,a,l,void 0,n),l=So(),t!==null&&!st?(To(t,e,n),Ne(t,e,n)):(w&&l&&fo(e),e.flags|=1,ht(t,e,a,n),e.child)}function Nf(t,e,a,l,n,i){return va(e),e.updateQueue=null,a=od(e,l,a,n),cd(t),l=So(),t!==null&&!st?(To(t,e,i),Ne(t,e,i)):(w&&l&&fo(e),e.flags|=1,ht(t,e,a,i),e.child)}function Uf(t,e,a,l,n){if(va(e),e.stateNode===null){var i=Va,u=a.contextType;typeof u=="object"&&u!==null&&(i=vt(u)),i=new a(l,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Uc,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=l,i.state=e.memoizedState,i.refs={},po(e),u=a.contextType,i.context=typeof u=="object"&&u!==null?vt(u):Va,i.state=e.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Bu(e,a,u,l),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Uc.enqueueReplaceState(i,i.state,null),Ql(e,l,i,n),jl(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){i=e.stateNode;var c=e.memoizedProps,o=Ta(a,c);i.props=o;var d=i.context,g=a.contextType;u=Va,typeof g=="object"&&g!==null&&(u=vt(g));var b=a.getDerivedStateFromProps;g=typeof b=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||d!==u)&&Af(e,i,l,u),He=!1;var y=e.memoizedState;i.state=y,Ql(e,l,i,n),jl(),d=e.memoizedState,c||y!==d||He?(typeof b=="function"&&(Bu(e,a,b,l),d=e.memoizedState),(o=He||Tf(e,a,o,l,y,d,u))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=d),i.props=l,i.state=d,i.context=u,l=o):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{i=e.stateNode,Ac(t,e),u=e.memoizedProps,g=Ta(a,u),i.props=g,b=e.pendingProps,y=i.context,d=a.contextType,o=Va,typeof d=="object"&&d!==null&&(o=vt(d)),c=a.getDerivedStateFromProps,(d=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==b||y!==o)&&Af(e,i,l,o),He=!1,y=e.memoizedState,i.state=y,Ql(e,l,i,n),jl();var h=e.memoizedState;u!==b||y!==h||He||t!==null&&t.dependencies!==null&&vi(t.dependencies)?(typeof c=="function"&&(Bu(e,a,c,l),h=e.memoizedState),(g=He||Tf(e,a,g,l,y,h,o)||t!==null&&t.dependencies!==null&&vi(t.dependencies))?(d||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,h,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,h,o)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=h),i.props=l,i.state=h,i.context=o,l=g):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),l=!1)}return i=l,ni(t,e),l=(e.flags&128)!==0,i||l?(i=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&l?(e.child=ba(e,t.child,null,n),e.child=ba(e,null,a,n)):ht(t,e,a,n),e.memoizedState=i.state,t=e.child):t=Ne(t,e,n),t}function Of(t,e,a,l){return ga(),e.flags|=256,ht(t,e,a,l),e.child}var qu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yu(t){return{baseLanes:t,cachePool:td()}}function ku(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Lt),t}function Zd(t,e,a){var l=e.pendingProps,n=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(lt.current&2)!==0),u&&(n=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(w){if(n?we(e):Be(e),(t=$)?(t=Bm(t,$t),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Pe!==null?{id:ie,overflow:ue}:null,retryLane:536870912,hydrationErrors:null},a=Fr(t),a.return=e,e.child=a,gt=e,$=null)):t=null,t===null)throw ta(e);return Xc(t)?e.lanes=32:e.lanes=536870912,null}var c=l.children;return l=l.fallback,n?(Be(e),n=e.mode,c=Mi({mode:"hidden",children:c},n),l=ma(l,n,a,null),c.return=e,l.return=e,c.sibling=l,e.child=c,l=e.child,l.memoizedState=Yu(a),l.childLanes=ku(t,u,a),e.memoizedState=qu,Ll(null,l)):(we(e),Cc(e,c))}var o=t.memoizedState;if(o!==null&&(c=o.dehydrated,c!==null)){if(i)e.flags&256?(we(e),e.flags&=-257,e=Gu(t,e,a)):e.memoizedState!==null?(Be(e),e.child=t.child,e.flags|=128,e=null):(Be(e),c=l.fallback,n=e.mode,l=Mi({mode:"visible",children:l.children},n),c=ma(c,n,a,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,ba(e,t.child,null,a),l=e.child,l.memoizedState=Yu(a),l.childLanes=ku(t,u,a),e.memoizedState=qu,e=Ll(null,l));else if(we(e),Xc(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var d=u.dgst;u=d,l=Error(S(419)),l.stack="",l.digest=u,en({value:l,source:null,stack:null}),e=Gu(t,e,a)}else if(st||yl(t,e,a,!1),u=(a&t.childLanes)!==0,st||u){if(u=X,u!==null&&(l=Ar(u,a),l!==0&&l!==o.retryLane))throw o.retryLane=l,Ma(t,l),Ut(u,t,l),Ro;Vc(c)||Ui(),e=Gu(t,e,a)}else Vc(c)?(e.flags|=192,e.child=t.child,e=null):(t=o.treeContext,$=Wt(c.nextSibling),gt=e,w=!0,Xe=null,$t=!1,t!==null&&Ir(e,t),e=Cc(e,l.children),e.flags|=4096);return e}return n?(Be(e),c=l.fallback,n=e.mode,o=t.child,d=o.sibling,l=Ae(o,{mode:"hidden",children:l.children}),l.subtreeFlags=o.subtreeFlags&65011712,d!==null?c=Ae(d,c):(c=ma(c,n,a,null),c.flags|=2),c.return=e,l.return=e,l.sibling=c,e.child=l,Ll(null,l),l=e.child,c=t.child.memoizedState,c===null?c=Yu(a):(n=c.cachePool,n!==null?(o=ot._currentValue,n=n.parent!==o?{parent:o,pool:o}:n):n=td(),c={baseLanes:c.baseLanes|a,cachePool:n}),l.memoizedState=c,l.childLanes=ku(t,u,a),e.memoizedState=qu,Ll(t.child,l)):(we(e),a=t.child,t=a.sibling,a=Ae(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=a,e.memoizedState=null,a)}function Cc(t,e){return e=Mi({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Mi(t,e){return t=Ht(22,t,null,e),t.lanes=0,t}function Gu(t,e,a){return ba(e,t.child,null,a),t=Cc(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Rf(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),bc(t.return,e,a)}function ju(t,e,a,l,n,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=a,u.tailMode=n,u.treeForkCount=i)}function Kd(t,e,a){var l=e.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var u=lt.current,c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,Z(lt,u),ht(t,e,l,a),l=w?tn:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Rf(t,a,e);else if(t.tag===19)Rf(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"forwards":for(a=e.child,n=null;a!==null;)t=a.alternate,t!==null&&Ti(t)===null&&(n=a),a=a.sibling;a=n,a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null),ju(e,!1,n,a,i,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=e.child,e.child=null;n!==null;){if(t=n.alternate,t!==null&&Ti(t)===null){e.child=n;break}t=n.sibling,n.sibling=a,a=n,n=t}ju(e,!0,a,null,i,l);break;case"together":ju(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Ne(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),aa|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(yl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(S(153));if(e.child!==null){for(t=e.child,a=Ae(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Ae(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Co(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&vi(t)))}function vp(t,e,a){switch(e.tag){case 3:ri(e,e.stateNode.containerInfo),Le(e,ot,t.memoizedState.cache),ga();break;case 27:case 5:uc(e);break;case 4:ri(e,e.stateNode.containerInfo);break;case 10:Le(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Mc(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(we(e),e.flags|=128,null):(a&e.child.childLanes)!==0?Zd(t,e,a):(we(e),t=Ne(t,e,a),t!==null?t.sibling:null);we(e);break;case 19:var n=(t.flags&128)!==0;if(l=(a&e.childLanes)!==0,l||(yl(t,e,a,!1),l=(a&e.childLanes)!==0),n){if(l)return Kd(t,e,a);e.flags|=128}if(n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Z(lt,lt.current),l)break;return null;case 22:return e.lanes=0,Xd(t,e,a,e.pendingProps);case 24:Le(e,ot,t.memoizedState.cache)}return Ne(t,e,a)}function Jd(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)st=!0;else{if(!Co(t,a)&&(e.flags&128)===0)return st=!1,vp(t,e,a);st=(t.flags&131072)!==0}else st=!1,w&&(e.flags&1048576)!==0&&Wr(e,tn,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=fa(e.elementType),e.type=t,typeof t=="function")so(t)?(l=Ta(t,l),e.tag=1,e=Uf(null,e,t,l,a)):(e.tag=0,e=Rc(null,e,t,l,a));else{if(t!=null){var n=t.$$typeof;if(n===$c){e.tag=11,e=_f(null,e,t,l,a);break t}else if(n===Fc){e.tag=14,e=Mf(null,e,t,l,a);break t}}throw e=nc(t)||t,Error(S(306,e,""))}}return e;case 0:return Rc(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,n=Ta(l,e.pendingProps),Uf(t,e,l,n,a);case 3:t:{if(ri(e,e.stateNode.containerInfo),t===null)throw Error(S(387));l=e.pendingProps;var i=e.memoizedState;n=i.element,Ac(t,e),Ql(e,l,null,a);var u=e.memoizedState;if(l=u.cache,Le(e,ot,l),l!==i.cache&&Sc(e,[ot],a,!0),jl(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Of(t,e,l,a);break t}else if(l!==n){n=Jt(Error(S(424)),e),en(n),e=Of(t,e,l,a);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for($=Wt(t.firstChild),gt=e,w=!0,Xe=null,$t=!0,a=ld(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(ga(),l===n){e=Ne(t,e,a);break t}ht(t,e,l,a)}e=e.child}return e;case 26:return ni(t,e),t===null?(a=Pf(e.type,null,e.pendingProps,null))?e.memoizedState=a:w||(a=e.type,t=e.pendingProps,l=xi(Ve.current).createElement(a),l[pt]=e,l[Ot]=t,bt(l,a,t),mt(l),e.stateNode=l):e.memoizedState=Pf(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return uc(e),t===null&&w&&(l=e.stateNode=qm(e.type,e.pendingProps,Ve.current),gt=e,$t=!0,n=$,na(e.type)?(Zc=n,$=Wt(l.firstChild)):$=n),ht(t,e,e.pendingProps.children,a),ni(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&w&&((n=l=$)&&(l=Zp(l,e.type,e.pendingProps,$t),l!==null?(e.stateNode=l,gt=e,$=Wt(l.firstChild),$t=!1,n=!0):n=!1),n||ta(e)),uc(e),n=e.type,i=e.pendingProps,u=t!==null?t.memoizedProps:null,l=i.children,jc(n,i)?l=null:u!==null&&jc(n,u)&&(e.flags|=32),e.memoizedState!==null&&(n=bo(t,e,sp,null,null,a),on._currentValue=n),ni(t,e),ht(t,e,l,a),e.child;case 6:return t===null&&w&&((t=a=$)&&(a=Kp(a,e.pendingProps,$t),a!==null?(e.stateNode=a,gt=e,$=null,t=!0):t=!1),t||ta(e)),null;case 13:return Zd(t,e,a);case 4:return ri(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=ba(e,null,l,a):ht(t,e,l,a),e.child;case 11:return _f(t,e,e.type,e.pendingProps,a);case 7:return ht(t,e,e.pendingProps,a),e.child;case 8:return ht(t,e,e.pendingProps.children,a),e.child;case 12:return ht(t,e,e.pendingProps.children,a),e.child;case 10:return l=e.pendingProps,Le(e,e.type,l.value),ht(t,e,l.children,a),e.child;case 9:return n=e.type._context,l=e.pendingProps.children,va(e),n=vt(n),l=l(n),e.flags|=1,ht(t,e,l,a),e.child;case 14:return Mf(t,e,e.type,e.pendingProps,a);case 15:return Vd(t,e,e.type,e.pendingProps,a);case 19:return Kd(t,e,a);case 31:return gp(t,e,a);case 22:return Xd(t,e,a,e.pendingProps);case 24:return va(e),l=vt(ot),t===null?(n=yo(),n===null&&(n=X,i=mo(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),e.memoizedState={parent:l,cache:n},po(e),Le(e,ot,n)):((t.lanes&a)!==0&&(Ac(t,e),Ql(e,null,null,a),jl()),n=t.memoizedState,i=e.memoizedState,n.parent!==l?(n={parent:l,cache:l},e.memoizedState=n,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=n),Le(e,ot,l)):(l=i.cache,Le(e,ot,l),l!==n.cache&&Sc(e,[ot],a,!0))),ht(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(S(156,e.tag))}function me(t){t.flags|=4}function Qu(t,e,a,l,n){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(vm())t.flags|=8192;else throw ha=bi,ho}else t.flags&=-16777217}function Cf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Gm(e))if(vm())t.flags|=8192;else throw ha=bi,ho}function jn(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?br():536870912,t.lanes|=e,cl|=e)}function Nl(t,e){if(!w)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function J(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function bp(t,e,a){var l=e.pendingProps;switch(ro(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return J(e),null;case 1:return J(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Ee(ot),el(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ca(e)?me(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Hu())),J(e),null;case 26:var n=e.type,i=e.memoizedState;return t===null?(me(e),i!==null?(J(e),Cf(e,i)):(J(e),Qu(e,n,null,l,a))):i?i!==t.memoizedState?(me(e),J(e),Cf(e,i)):(J(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&me(e),J(e),Qu(e,n,t,l,a)),null;case 27:if(di(e),a=Ve.current,n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&me(e);else{if(!l){if(e.stateNode===null)throw Error(S(166));return J(e),null}t=oe.current,Ca(e)?cf(e,t):(t=qm(n,l,a),e.stateNode=t,me(e))}return J(e),null;case 5:if(di(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&me(e);else{if(!l){if(e.stateNode===null)throw Error(S(166));return J(e),null}if(i=oe.current,Ca(e))cf(e,i);else{var u=xi(Ve.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(n,{is:l.is}):u.createElement(n)}}i[pt]=e,i[Ot]=l;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;t:switch(bt(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&me(e)}}return J(e),Qu(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&me(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(S(166));if(t=Ve.current,Ca(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,n=gt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}t[pt]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Hm(t.nodeValue,a)),t||ta(e,!0)}else t=xi(t).createTextNode(l),t[pt]=e,e.stateNode=t}return J(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=Ca(e),a!==null){if(t===null){if(!l)throw Error(S(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(557));t[pt]=e}else ga(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;J(e),t=!1}else a=Hu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(xt(e),e):(xt(e),null);if((e.flags&128)!==0)throw Error(S(558))}return J(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=Ca(e),l!==null&&l.dehydrated!==null){if(t===null){if(!n)throw Error(S(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(S(317));n[pt]=e}else ga(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;J(e),n=!1}else n=Hu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return e.flags&256?(xt(e),e):(xt(e),null)}return xt(e),(e.flags&128)!==0?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),jn(e,e.updateQueue),J(e),null);case 4:return el(),t===null&&Yo(e.stateNode.containerInfo),J(e),null;case 10:return Ee(e.type),J(e),null;case 19:if(yt(lt),l=e.memoizedState,l===null)return J(e),null;if(n=(e.flags&128)!==0,i=l.rendering,i===null)if(n)Nl(l,!1);else{if(at!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=Ti(t),i!==null){for(e.flags|=128,Nl(l,!1),t=i.updateQueue,e.updateQueue=t,jn(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)$r(a,t),a=a.sibling;return Z(lt,lt.current&1|2),w&&ge(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&wt()>Di&&(e.flags|=128,n=!0,Nl(l,!1),e.lanes=4194304)}else{if(!n)if(t=Ti(i),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,jn(e,t),Nl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!w)return J(e),null}else 2*wt()-l.renderingStartTime>Di&&a!==536870912&&(e.flags|=128,n=!0,Nl(l,!1),e.lanes=4194304);l.isBackwards?(i.sibling=e.child,e.child=i):(t=l.last,t!==null?t.sibling=i:e.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=wt(),t.sibling=null,a=lt.current,Z(lt,n?a&1|2:a&1),w&&ge(e,l.treeForkCount),t):(J(e),null);case 22:case 23:return xt(e),go(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(a&536870912)!==0&&(e.flags&128)===0&&(J(e),e.subtreeFlags&6&&(e.flags|=8192)):J(e),a=e.updateQueue,a!==null&&jn(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&yt(ya),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ee(ot),J(e),null;case 25:return null;case 30:return null}throw Error(S(156,e.tag))}function Sp(t,e){switch(ro(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ee(ot),el(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return di(e),null;case 31:if(e.memoizedState!==null){if(xt(e),e.alternate===null)throw Error(S(340));ga()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(xt(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(S(340));ga()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return yt(lt),null;case 4:return el(),null;case 10:return Ee(e.type),null;case 22:case 23:return xt(e),go(),t!==null&&yt(ya),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ee(ot),null;case 25:return null;default:return null}}function $d(t,e){switch(ro(e),e.tag){case 3:Ee(ot),el();break;case 26:case 27:case 5:di(e);break;case 4:el();break;case 31:e.memoizedState!==null&&xt(e);break;case 13:xt(e);break;case 19:yt(lt);break;case 10:Ee(e.type);break;case 22:case 23:xt(e),go(),t!==null&&yt(ya);break;case 24:Ee(ot)}}function bn(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&t)===t){l=void 0;var i=a.create,u=a.inst;l=i(),u.destroy=l}a=a.next}while(a!==n)}}catch(c){j(e,e.return,c)}}function ea(t,e,a){try{var l=e.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&t)===t){var u=l.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,n=e;var o=a,d=c;try{d()}catch(g){j(n,o,g)}}}l=l.next}while(l!==i)}}catch(g){j(e,e.return,g)}}function Fd(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{id(e,a)}catch(l){j(t,t.return,l)}}}function Wd(t,e,a){a.props=Ta(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){j(t,e,l)}}function Xl(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(n){j(t,e,n)}}function ce(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){j(t,e,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){j(t,e,n)}else a.current=null}function Id(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){j(t,t.return,n)}}function Vu(t,e,a){try{var l=t.stateNode;kp(l,t.type,a,e),l[Ot]=e}catch(n){j(t,t.return,n)}}function Pd(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&na(t.type)||t.tag===4}function Xu(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Pd(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&na(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function xc(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Se));else if(l!==4&&(l===27&&na(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(xc(t,e,a),t=t.sibling;t!==null;)xc(t,e,a),t=t.sibling}function zi(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(l!==4&&(l===27&&na(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(zi(t,e,a),t=t.sibling;t!==null;)zi(t,e,a),t=t.sibling}function tm(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,n=e.attributes;n.length;)e.removeAttributeNode(n[0]);bt(e,l,a),e[pt]=t,e[Ot]=a}catch(i){j(t,t.return,i)}}var ve=!1,ct=!1,Zu=!1,xf=typeof WeakSet=="function"?WeakSet:Set,dt=null;function Tp(t,e){if(t=t.containerInfo,kc=Bi,t=Gr(t),uo(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break t}var u=0,c=-1,o=-1,d=0,g=0,b=t,y=null;e:for(;;){for(var h;b!==a||n!==0&&b.nodeType!==3||(c=u+n),b!==i||l!==0&&b.nodeType!==3||(o=u+l),b.nodeType===3&&(u+=b.nodeValue.length),(h=b.firstChild)!==null;)y=b,b=h;for(;;){if(b===t)break e;if(y===a&&++d===n&&(c=u),y===i&&++g===l&&(o=u),(h=b.nextSibling)!==null)break;b=y,y=b.parentNode}b=h}a=c===-1||o===-1?null:{start:c,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(Gc={focusedElem:t,selectionRange:a},Bi=!1,dt=e;dt!==null;)if(e=dt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,dt=t;else for(;dt!==null;){switch(e=dt,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)n=t[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,a=e,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var T=Ta(a.type,n);t=l.getSnapshotBeforeUpdate(T,i),l.__reactInternalSnapshotBeforeUpdate=t}catch(M){j(a,a.return,M)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)Qc(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Qc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(S(163))}if(t=e.sibling,t!==null){t.return=e.return,dt=t;break}dt=e.return}}function em(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:he(t,a),l&4&&bn(5,a);break;case 1:if(he(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(u){j(a,a.return,u)}else{var n=Ta(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(n,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){j(a,a.return,u)}}l&64&&Fd(a),l&512&&Xl(a,a.return);break;case 3:if(he(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{id(t,e)}catch(u){j(a,a.return,u)}}break;case 27:e===null&&l&4&&tm(a);case 26:case 5:he(t,a),e===null&&l&4&&Id(a),l&512&&Xl(a,a.return);break;case 12:he(t,a);break;case 31:he(t,a),l&4&&nm(t,a);break;case 13:he(t,a),l&4&&im(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Op.bind(null,a),Jp(t,a))));break;case 22:if(l=a.memoizedState!==null||ve,!l){e=e!==null&&e.memoizedState!==null||ct,n=ve;var i=ct;ve=l,(ct=e)&&!i?pe(t,a,(a.subtreeFlags&8772)!==0):he(t,a),ve=n,ct=i}break;case 30:break;default:he(t,a)}}function am(t){var e=t.alternate;e!==null&&(t.alternate=null,am(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&to(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var P=null,Dt=!1;function ye(t,e,a){for(a=a.child;a!==null;)lm(t,e,a),a=a.sibling}function lm(t,e,a){if(Bt&&typeof Bt.onCommitFiberUnmount=="function")try{Bt.onCommitFiberUnmount(dn,a)}catch{}switch(a.tag){case 26:ct||ce(a,e),ye(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ct||ce(a,e);var l=P,n=Dt;na(a.type)&&(P=a.stateNode,Dt=!1),ye(t,e,a),$l(a.stateNode),P=l,Dt=n;break;case 5:ct||ce(a,e);case 6:if(l=P,n=Dt,P=null,ye(t,e,a),P=l,Dt=n,P!==null)if(Dt)try{(P.nodeType===9?P.body:P.nodeName==="HTML"?P.ownerDocument.body:P).removeChild(a.stateNode)}catch(i){j(a,e,i)}else try{P.removeChild(a.stateNode)}catch(i){j(a,e,i)}break;case 18:P!==null&&(Dt?(t=P,Jf(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),rl(t)):Jf(P,a.stateNode));break;case 4:l=P,n=Dt,P=a.stateNode.containerInfo,Dt=!0,ye(t,e,a),P=l,Dt=n;break;case 0:case 11:case 14:case 15:ea(2,a,e),ct||ea(4,a,e),ye(t,e,a);break;case 1:ct||(ce(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Wd(a,e,l)),ye(t,e,a);break;case 21:ye(t,e,a);break;case 22:ct=(l=ct)||a.memoizedState!==null,ye(t,e,a),ct=l;break;default:ye(t,e,a)}}function nm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{rl(t)}catch(a){j(e,e.return,a)}}}function im(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{rl(t)}catch(a){j(e,e.return,a)}}function Ap(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new xf),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new xf),e;default:throw Error(S(435,t.tag))}}function Qn(t,e){var a=Ap(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var n=Rp.bind(null,t,l);l.then(n,n)}})}function Mt(t,e){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=t,u=e,c=u;t:for(;c!==null;){switch(c.tag){case 27:if(na(c.type)){P=c.stateNode,Dt=!1;break t}break;case 5:P=c.stateNode,Dt=!1;break t;case 3:case 4:P=c.stateNode.containerInfo,Dt=!0;break t}c=c.return}if(P===null)throw Error(S(160));lm(i,u,n),P=null,Dt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)um(e,t),e=e.sibling}var te=null;function um(t,e){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Mt(e,t),zt(t),l&4&&(ea(3,t,t.return),bn(3,t),ea(5,t,t.return));break;case 1:Mt(e,t),zt(t),l&512&&(ct||a===null||ce(a,a.return)),l&64&&ve&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=te;if(Mt(e,t),zt(t),l&512&&(ct||a===null||ce(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=t.memoizedState,a===null)if(l===null)if(t.stateNode===null){t:{l=t.type,a=t.memoizedProps,n=n.ownerDocument||n;e:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[hn]||i[pt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),bt(i,l,a),i[pt]=t,mt(i),l=i;break t;case"link":var u=er("link","href",n).get(l+(a.href||""));if(u){for(var c=0;c<u.length;c++)if(i=u[c],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break e}}i=n.createElement(l),bt(i,l,a),n.head.appendChild(i);break;case"meta":if(u=er("meta","content",n).get(l+(a.content||""))){for(c=0;c<u.length;c++)if(i=u[c],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break e}}i=n.createElement(l),bt(i,l,a),n.head.appendChild(i);break;default:throw Error(S(468,l))}i[pt]=t,mt(i),l=i}t.stateNode=l}else ar(n,t.type,t.stateNode);else t.stateNode=tr(n,l,t.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?ar(n,t.type,t.stateNode):tr(n,l,t.memoizedProps)):l===null&&t.stateNode!==null&&Vu(t,t.memoizedProps,a.memoizedProps)}break;case 27:Mt(e,t),zt(t),l&512&&(ct||a===null||ce(a,a.return)),a!==null&&l&4&&Vu(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Mt(e,t),zt(t),l&512&&(ct||a===null||ce(a,a.return)),t.flags&32){n=t.stateNode;try{ll(n,"")}catch(T){j(t,t.return,T)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Vu(t,n,a!==null?a.memoizedProps:n)),l&1024&&(Zu=!0);break;case 6:if(Mt(e,t),zt(t),l&4){if(t.stateNode===null)throw Error(S(162));l=t.memoizedProps,a=t.stateNode;try{a.nodeValue=l}catch(T){j(t,t.return,T)}}break;case 3:if(ci=null,n=te,te=Hi(e.containerInfo),Mt(e,t),te=n,zt(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{rl(e.containerInfo)}catch(T){j(t,t.return,T)}Zu&&(Zu=!1,cm(t));break;case 4:l=te,te=Hi(t.stateNode.containerInfo),Mt(e,t),zt(t),te=l;break;case 12:Mt(e,t),zt(t);break;case 31:Mt(e,t),zt(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Qn(t,l)));break;case 13:Mt(e,t),zt(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Fi=wt()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Qn(t,l)));break;case 22:n=t.memoizedState!==null;var o=a!==null&&a.memoizedState!==null,d=ve,g=ct;if(ve=d||n,ct=g||o,Mt(e,t),ct=g,ve=d,zt(t),l&8192)t:for(e=t.stateNode,e._visibility=n?e._visibility&-2:e._visibility|1,n&&(a===null||o||ve||ct||ra(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){o=a=e;try{if(i=o.stateNode,n)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{c=o.stateNode;var b=o.memoizedProps.style,y=b!=null&&b.hasOwnProperty("display")?b.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(T){j(o,o.return,T)}}}else if(e.tag===6){if(a===null){o=e;try{o.stateNode.nodeValue=n?"":o.memoizedProps}catch(T){j(o,o.return,T)}}}else if(e.tag===18){if(a===null){o=e;try{var h=o.stateNode;n?$f(h,!0):$f(o.stateNode,!1)}catch(T){j(o,o.return,T)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=t.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,Qn(t,a))));break;case 19:Mt(e,t),zt(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Qn(t,l)));break;case 30:break;case 21:break;default:Mt(e,t),zt(t)}}function zt(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(Pd(l)){a=l;break}l=l.return}if(a==null)throw Error(S(160));switch(a.tag){case 27:var n=a.stateNode,i=Xu(t);zi(t,i,n);break;case 5:var u=a.stateNode;a.flags&32&&(ll(u,""),a.flags&=-33);var c=Xu(t);zi(t,c,u);break;case 3:case 4:var o=a.stateNode.containerInfo,d=Xu(t);xc(t,d,o);break;default:throw Error(S(161))}}catch(g){j(t,t.return,g)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function cm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;cm(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function he(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)em(t,e.alternate,e),e=e.sibling}function ra(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ea(4,e,e.return),ra(e);break;case 1:ce(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&Wd(e,e.return,a),ra(e);break;case 27:$l(e.stateNode);case 26:case 5:ce(e,e.return),ra(e);break;case 22:e.memoizedState===null&&ra(e);break;case 30:ra(e);break;default:ra(e)}t=t.sibling}}function pe(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,n=t,i=e,u=i.flags;switch(i.tag){case 0:case 11:case 15:pe(n,i,a),bn(4,i);break;case 1:if(pe(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(d){j(l,l.return,d)}if(l=i,n=l.updateQueue,n!==null){var c=l.stateNode;try{var o=n.shared.hiddenCallbacks;if(o!==null)for(n.shared.hiddenCallbacks=null,n=0;n<o.length;n++)nd(o[n],c)}catch(d){j(l,l.return,d)}}a&&u&64&&Fd(i),Xl(i,i.return);break;case 27:tm(i);case 26:case 5:pe(n,i,a),a&&l===null&&u&4&&Id(i),Xl(i,i.return);break;case 12:pe(n,i,a);break;case 31:pe(n,i,a),a&&u&4&&nm(n,i);break;case 13:pe(n,i,a),a&&u&4&&im(n,i);break;case 22:i.memoizedState===null&&pe(n,i,a),Xl(i,i.return);break;case 30:break;default:pe(n,i,a)}e=e.sibling}}function xo(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&gn(a))}function Ho(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&gn(t))}function Pt(t,e,a,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)om(t,e,a,l),e=e.sibling}function om(t,e,a,l){var n=e.flags;switch(e.tag){case 0:case 11:case 15:Pt(t,e,a,l),n&2048&&bn(9,e);break;case 1:Pt(t,e,a,l);break;case 3:Pt(t,e,a,l),n&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&gn(t)));break;case 12:if(n&2048){Pt(t,e,a,l),t=e.stateNode;try{var i=e.memoizedProps,u=i.id,c=i.onPostCommit;typeof c=="function"&&c(u,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(o){j(e,e.return,o)}}else Pt(t,e,a,l);break;case 31:Pt(t,e,a,l);break;case 13:Pt(t,e,a,l);break;case 23:break;case 22:i=e.stateNode,u=e.alternate,e.memoizedState!==null?i._visibility&2?Pt(t,e,a,l):Zl(t,e):i._visibility&2?Pt(t,e,a,l):(i._visibility|=2,Ha(t,e,a,l,(e.subtreeFlags&10256)!==0||!1)),n&2048&&xo(u,e);break;case 24:Pt(t,e,a,l),n&2048&&Ho(e.alternate,e);break;default:Pt(t,e,a,l)}}function Ha(t,e,a,l,n){for(n=n&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,u=e,c=a,o=l,d=u.flags;switch(u.tag){case 0:case 11:case 15:Ha(i,u,c,o,n),bn(8,u);break;case 23:break;case 22:var g=u.stateNode;u.memoizedState!==null?g._visibility&2?Ha(i,u,c,o,n):Zl(i,u):(g._visibility|=2,Ha(i,u,c,o,n)),n&&d&2048&&xo(u.alternate,u);break;case 24:Ha(i,u,c,o,n),n&&d&2048&&Ho(u.alternate,u);break;default:Ha(i,u,c,o,n)}e=e.sibling}}function Zl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,n=l.flags;switch(l.tag){case 22:Zl(a,l),n&2048&&xo(l.alternate,l);break;case 24:Zl(a,l),n&2048&&Ho(l.alternate,l);break;default:Zl(a,l)}e=e.sibling}}var wl=8192;function xa(t,e,a){if(t.subtreeFlags&wl)for(t=t.child;t!==null;)sm(t,e,a),t=t.sibling}function sm(t,e,a){switch(t.tag){case 26:xa(t,e,a),t.flags&wl&&t.memoizedState!==null&&ug(a,te,t.memoizedState,t.memoizedProps);break;case 5:xa(t,e,a);break;case 3:case 4:var l=te;te=Hi(t.stateNode.containerInfo),xa(t,e,a),te=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=wl,wl=16777216,xa(t,e,a),wl=l):xa(t,e,a));break;default:xa(t,e,a)}}function fm(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ul(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];dt=l,dm(l,t)}fm(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)rm(t),t=t.sibling}function rm(t){switch(t.tag){case 0:case 11:case 15:Ul(t),t.flags&2048&&ea(9,t,t.return);break;case 3:Ul(t);break;case 12:Ul(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ii(t)):Ul(t);break;default:Ul(t)}}function ii(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];dt=l,dm(l,t)}fm(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ea(8,e,e.return),ii(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,ii(e));break;default:ii(e)}t=t.sibling}}function dm(t,e){for(;dt!==null;){var a=dt;switch(a.tag){case 0:case 11:case 15:ea(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:gn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,dt=l;else t:for(a=t;dt!==null;){l=dt;var n=l.sibling,i=l.return;if(am(l),l===a){dt=null;break t}if(n!==null){n.return=i,dt=n;break t}dt=i}}}var Ep={getCacheForType:function(t){var e=vt(ot),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return vt(ot).controller.signal}},_p=typeof WeakMap=="function"?WeakMap:Map,Y=0,X=null,x=null,H=0,G=0,Ct=null,Ge=!1,pl=!1,Lo=!1,Ue=0,at=0,aa=0,pa=0,wo=0,Lt=0,cl=0,Kl=null,Nt=null,Hc=!1,Fi=0,mm=0,Di=1/0,Ni=null,Je=null,ft=0,$e=null,ol=null,_e=0,Lc=0,wc=null,ym=null,Jl=0,Bc=null;function Yt(){return(Y&2)!==0&&H!==0?H&-H:z.T!==null?qo():Er()}function hm(){if(Lt===0)if((H&536870912)===0||w){var t=xn;xn<<=1,(xn&3932160)===0&&(xn=262144),Lt=t}else Lt=536870912;return t=Gt.current,t!==null&&(t.flags|=32),Lt}function Ut(t,e,a){(t===X&&(G===2||G===9)||t.cancelPendingCommit!==null)&&(sl(t,0),je(t,H,Lt,!1)),yn(t,a),((Y&2)===0||t!==X)&&(t===X&&((Y&2)===0&&(pa|=a),at===4&&je(t,H,Lt,!1)),fe(t))}function pm(t,e,a){if((Y&6)!==0)throw Error(S(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||mn(t,e),n=l?Dp(t,e):Ku(t,e,!0),i=l;do{if(n===0){pl&&!l&&je(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!Mp(a)){n=Ku(t,e,!1),i=!1;continue}if(n===2){if(i=e,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var c=t;n=Kl;var o=c.current.memoizedState.isDehydrated;if(o&&(sl(c,u).flags|=256),u=Ku(c,u,!1),u!==2){if(Lo&&!o){c.errorRecoveryDisabledLanes|=i,pa|=i,n=4;break t}i=Nt,Nt=n,i!==null&&(Nt===null?Nt=i:Nt.push.apply(Nt,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){sl(t,0),je(t,e,0,!0);break}t:{switch(l=t,i=n,i){case 0:case 1:throw Error(S(345));case 4:if((e&4194048)!==e)break;case 6:je(l,e,Lt,!Ge);break t;case 2:Nt=null;break;case 3:case 5:break;default:throw Error(S(329))}if((e&62914560)===e&&(n=Fi+300-wt(),10<n)){if(je(l,e,Lt,!Ge),Yi(l,0,!0)!==0)break t;_e=e,l.timeoutHandle=wm(Hf.bind(null,l,a,Nt,Ni,Hc,e,Lt,pa,cl,Ge,i,"Throttled",-0,0),n);break t}Hf(l,a,Nt,Ni,Hc,e,Lt,pa,cl,Ge,i,null,-0,0)}}break}while(!0);fe(t)}function Hf(t,e,a,l,n,i,u,c,o,d,g,b,y,h){if(t.timeoutHandle=-1,b=e.subtreeFlags,b&8192||(b&16785408)===16785408){b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Se},sm(e,i,b);var T=(i&62914560)===i?Fi-wt():(i&4194048)===i?mm-wt():0;if(T=cg(b,T),T!==null){_e=i,t.cancelPendingCommit=T(wf.bind(null,t,e,i,a,l,n,u,c,o,g,b,null,y,h)),je(t,i,u,!d);return}}wf(t,e,i,a,l,n,u,c,o)}function Mp(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!kt(i(),n))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function je(t,e,a,l){e&=~wo,e&=~pa,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var n=e;0<n;){var i=31-qt(n),u=1<<i;l[i]=-1,n&=~u}a!==0&&Sr(t,a,e)}function Wi(){return(Y&6)===0?(Sn(0,!1),!1):!0}function Bo(){if(x!==null){if(G===0)var t=x.return;else t=x,Te=za=null,Ao(t),Ia=null,an=0,t=x;for(;t!==null;)$d(t.alternate,t),t=t.return;x=null}}function sl(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,Qp(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),_e=0,Bo(),X=t,x=a=Ae(t.current,null),H=e,G=0,Ct=null,Ge=!1,pl=mn(t,e),Lo=!1,cl=Lt=wo=pa=aa=at=0,Nt=Kl=null,Hc=!1,(e&8)!==0&&(e|=e&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=e;0<l;){var n=31-qt(l),i=1<<n;e|=t[n],l&=~i}return Ue=e,Qi(),a}function gm(t,e){U=null,z.H=nn,e===hl||e===Xi?(e=df(),G=3):e===ho?(e=df(),G=4):G=e===Ro?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ct=e,x===null&&(at=1,_i(t,Jt(e,t.current)))}function vm(){var t=Gt.current;return t===null?!0:(H&4194048)===H?Ft===null:(H&62914560)===H||(H&536870912)!==0?t===Ft:!1}function bm(){var t=z.H;return z.H=nn,t===null?nn:t}function Sm(){var t=z.A;return z.A=Ep,t}function Ui(){at=4,Ge||(H&4194048)!==H&&Gt.current!==null||(pl=!0),(aa&134217727)===0&&(pa&134217727)===0||X===null||je(X,H,Lt,!1)}function Ku(t,e,a){var l=Y;Y|=2;var n=bm(),i=Sm();(X!==t||H!==e)&&(Ni=null,sl(t,e)),e=!1;var u=at;t:do try{if(G!==0&&x!==null){var c=x,o=Ct;switch(G){case 8:Bo(),u=6;break t;case 3:case 2:case 9:case 6:Gt.current===null&&(e=!0);var d=G;if(G=0,Ct=null,Ka(t,c,o,d),a&&pl){u=0;break t}break;default:d=G,G=0,Ct=null,Ka(t,c,o,d)}}zp(),u=at;break}catch(g){gm(t,g)}while(!0);return e&&t.shellSuspendCounter++,Te=za=null,Y=l,z.H=n,z.A=i,x===null&&(X=null,H=0,Qi()),u}function zp(){for(;x!==null;)Tm(x)}function Dp(t,e){var a=Y;Y|=2;var l=bm(),n=Sm();X!==t||H!==e?(Ni=null,Di=wt()+500,sl(t,e)):pl=mn(t,e);t:do try{if(G!==0&&x!==null){e=x;var i=Ct;e:switch(G){case 1:G=0,Ct=null,Ka(t,e,i,1);break;case 2:case 9:if(rf(i)){G=0,Ct=null,Lf(e);break}e=function(){G!==2&&G!==9||X!==t||(G=7),fe(t)},i.then(e,e);break t;case 3:G=7;break t;case 4:G=5;break t;case 7:rf(i)?(G=0,Ct=null,Lf(e)):(G=0,Ct=null,Ka(t,e,i,7));break;case 5:var u=null;switch(x.tag){case 26:u=x.memoizedState;case 5:case 27:var c=x;if(u?Gm(u):c.stateNode.complete){G=0,Ct=null;var o=c.sibling;if(o!==null)x=o;else{var d=c.return;d!==null?(x=d,Ii(d)):x=null}break e}}G=0,Ct=null,Ka(t,e,i,5);break;case 6:G=0,Ct=null,Ka(t,e,i,6);break;case 8:Bo(),at=6;break t;default:throw Error(S(462))}}Np();break}catch(g){gm(t,g)}while(!0);return Te=za=null,z.H=l,z.A=n,Y=a,x!==null?0:(X=null,H=0,Qi(),at)}function Np(){for(;x!==null&&!Wy();)Tm(x)}function Tm(t){var e=Jd(t.alternate,t,Ue);t.memoizedProps=t.pendingProps,e===null?Ii(t):x=e}function Lf(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Nf(a,e,e.pendingProps,e.type,void 0,H);break;case 11:e=Nf(a,e,e.pendingProps,e.type.render,e.ref,H);break;case 5:Ao(e);default:$d(a,e),e=x=$r(e,Ue),e=Jd(a,e,Ue)}t.memoizedProps=t.pendingProps,e===null?Ii(t):x=e}function Ka(t,e,a,l){Te=za=null,Ao(e),Ia=null,an=0;var n=e.return;try{if(pp(t,n,e,a,H)){at=1,_i(t,Jt(a,t.current)),x=null;return}}catch(i){if(n!==null)throw x=n,i;at=1,_i(t,Jt(a,t.current)),x=null;return}e.flags&32768?(w||l===1?t=!0:pl||(H&536870912)!==0?t=!1:(Ge=t=!0,(l===2||l===9||l===3||l===6)&&(l=Gt.current,l!==null&&l.tag===13&&(l.flags|=16384))),Am(e,t)):Ii(e)}function Ii(t){var e=t;do{if((e.flags&32768)!==0){Am(e,Ge);return}t=e.return;var a=bp(e.alternate,e,Ue);if(a!==null){x=a;return}if(e=e.sibling,e!==null){x=e;return}x=e=t}while(e!==null);at===0&&(at=5)}function Am(t,e){do{var a=Sp(t.alternate,t);if(a!==null){a.flags&=32767,x=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){x=t;return}x=t=a}while(t!==null);at=6,x=null}function wf(t,e,a,l,n,i,u,c,o){t.cancelPendingCommit=null;do Pi();while(ft!==0);if((Y&6)!==0)throw Error(S(327));if(e!==null){if(e===t.current)throw Error(S(177));if(i=e.lanes|e.childLanes,i|=co,ch(t,a,i,u,c,o),t===X&&(x=X=null,H=0),ol=e,$e=t,_e=a,Lc=i,wc=n,ym=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Cp(mi,function(){return Dm(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=z.T,z.T=null,n=k.p,k.p=2,u=Y,Y|=4;try{Tp(t,e,a)}finally{Y=u,k.p=n,z.T=l}}ft=1,Em(),_m(),Mm()}}function Em(){if(ft===1){ft=0;var t=$e,e=ol,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=z.T,z.T=null;var l=k.p;k.p=2;var n=Y;Y|=4;try{um(e,t);var i=Gc,u=Gr(t.containerInfo),c=i.focusedElem,o=i.selectionRange;if(u!==c&&c&&c.ownerDocument&&kr(c.ownerDocument.documentElement,c)){if(o!==null&&uo(c)){var d=o.start,g=o.end;if(g===void 0&&(g=d),"selectionStart"in c)c.selectionStart=d,c.selectionEnd=Math.min(g,c.value.length);else{var b=c.ownerDocument||document,y=b&&b.defaultView||window;if(y.getSelection){var h=y.getSelection(),T=c.textContent.length,M=Math.min(o.start,T),O=o.end===void 0?M:Math.min(o.end,T);!h.extend&&M>O&&(u=O,O=M,M=u);var f=lf(c,M),s=lf(c,O);if(f&&s&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==s.node||h.focusOffset!==s.offset)){var r=b.createRange();r.setStart(f.node,f.offset),h.removeAllRanges(),M>O?(h.addRange(r),h.extend(s.node,s.offset)):(r.setEnd(s.node,s.offset),h.addRange(r))}}}}for(b=[],h=c;h=h.parentNode;)h.nodeType===1&&b.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<b.length;c++){var v=b[c];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Bi=!!kc,Gc=kc=null}finally{Y=n,k.p=l,z.T=a}}t.current=e,ft=2}}function _m(){if(ft===2){ft=0;var t=$e,e=ol,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=z.T,z.T=null;var l=k.p;k.p=2;var n=Y;Y|=4;try{em(t,e.alternate,e)}finally{Y=n,k.p=l,z.T=a}}ft=3}}function Mm(){if(ft===4||ft===3){ft=0,Iy();var t=$e,e=ol,a=_e,l=ym;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?ft=5:(ft=0,ol=$e=null,zm(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(Je=null),Pc(a),e=e.stateNode,Bt&&typeof Bt.onCommitFiberRoot=="function")try{Bt.onCommitFiberRoot(dn,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=z.T,n=k.p,k.p=2,z.T=null;try{for(var i=t.onRecoverableError,u=0;u<l.length;u++){var c=l[u];i(c.value,{componentStack:c.stack})}}finally{z.T=e,k.p=n}}(_e&3)!==0&&Pi(),fe(t),n=t.pendingLanes,(a&261930)!==0&&(n&42)!==0?t===Bc?Jl++:(Jl=0,Bc=t):Jl=0,Sn(0,!1)}}function zm(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,gn(e)))}function Pi(){return Em(),_m(),Mm(),Dm()}function Dm(){if(ft!==5)return!1;var t=$e,e=Lc;Lc=0;var a=Pc(_e),l=z.T,n=k.p;try{k.p=32>a?32:a,z.T=null,a=wc,wc=null;var i=$e,u=_e;if(ft=0,ol=$e=null,_e=0,(Y&6)!==0)throw Error(S(331));var c=Y;if(Y|=4,rm(i.current),om(i,i.current,u,a),Y=c,Sn(0,!1),Bt&&typeof Bt.onPostCommitFiberRoot=="function")try{Bt.onPostCommitFiberRoot(dn,i)}catch{}return!0}finally{k.p=n,z.T=l,zm(t,e)}}function Bf(t,e,a){e=Jt(a,e),e=Oc(t.stateNode,e,2),t=Ke(t,e,2),t!==null&&(yn(t,2),fe(t))}function j(t,e,a){if(t.tag===3)Bf(t,t,a);else for(;e!==null;){if(e.tag===3){Bf(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Je===null||!Je.has(l))){t=Jt(a,t),a=jd(2),l=Ke(e,a,2),l!==null&&(Qd(a,l,e,t),yn(l,2),fe(l));break}}e=e.return}}function Ju(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new _p;var n=new Set;l.set(e,n)}else n=l.get(e),n===void 0&&(n=new Set,l.set(e,n));n.has(a)||(Lo=!0,n.add(a),t=Up.bind(null,t,e,a),e.then(t,t))}function Up(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,X===t&&(H&a)===a&&(at===4||at===3&&(H&62914560)===H&&300>wt()-Fi?(Y&2)===0&&sl(t,0):wo|=a,cl===H&&(cl=0)),fe(t)}function Nm(t,e){e===0&&(e=br()),t=Ma(t,e),t!==null&&(yn(t,e),fe(t))}function Op(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Nm(t,a)}function Rp(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,n=t.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(S(314))}l!==null&&l.delete(e),Nm(t,a)}function Cp(t,e){return Wc(t,e)}var Oi=null,La=null,qc=!1,Ri=!1,$u=!1,Qe=0;function fe(t){t!==La&&t.next===null&&(La===null?Oi=La=t:La=La.next=t),Ri=!0,qc||(qc=!0,Hp())}function Sn(t,e){if(!$u&&Ri){$u=!0;do for(var a=!1,l=Oi;l!==null;){if(!e)if(t!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var u=l.suspendedLanes,c=l.pingedLanes;i=(1<<31-qt(42|t)+1)-1,i&=n&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,qf(l,i))}else i=H,i=Yi(l,l===X?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||mn(l,i)||(a=!0,qf(l,i));l=l.next}while(a);$u=!1}}function xp(){Um()}function Um(){Ri=qc=!1;var t=0;Qe!==0&&jp()&&(t=Qe);for(var e=wt(),a=null,l=Oi;l!==null;){var n=l.next,i=Om(l,e);i===0?(l.next=null,a===null?Oi=n:a.next=n,n===null&&(La=a)):(a=l,(t!==0||(i&3)!==0)&&(Ri=!0)),l=n}ft!==0&&ft!==5||Sn(t,!1),Qe!==0&&(Qe=0)}function Om(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,n=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-qt(i),c=1<<u,o=n[u];o===-1?((c&a)===0||(c&l)!==0)&&(n[u]=uh(c,e)):o<=e&&(t.expiredLanes|=c),i&=~c}if(e=X,a=H,a=Yi(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(G===2||G===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&_u(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||mn(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&_u(l),Pc(a)){case 2:case 8:a=gr;break;case 32:a=mi;break;case 268435456:a=vr;break;default:a=mi}return l=Rm.bind(null,t),a=Wc(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&_u(l),t.callbackPriority=2,t.callbackNode=null,2}function Rm(t,e){if(ft!==0&&ft!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Pi()&&t.callbackNode!==a)return null;var l=H;return l=Yi(t,t===X?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(pm(t,l,e),Om(t,wt()),t.callbackNode!=null&&t.callbackNode===a?Rm.bind(null,t):null)}function qf(t,e){if(Pi())return null;pm(t,e,!0)}function Hp(){Vp(function(){(Y&6)!==0?Wc(pr,xp):Um()})}function qo(){if(Qe===0){var t=nl;t===0&&(t=Cn,Cn<<=1,(Cn&261888)===0&&(Cn=256)),Qe=t}return Qe}function Yf(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Fn(""+t)}function kf(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function Lp(t,e,a,l,n){if(e==="submit"&&a&&a.stateNode===n){var i=Yf((n[Ot]||null).action),u=l.submitter;u&&(e=(e=u[Ot]||null)?Yf(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var c=new ki("action","action",null,l,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Qe!==0){var o=u?kf(n,u):new FormData(n);Nc(a,{pending:!0,data:o,method:n.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=u?kf(n,u):new FormData(n),Nc(a,{pending:!0,data:o,method:n.method,action:i},i,o))},currentTarget:n}]})}}for(Vn=0;Vn<pc.length;Vn++)Xn=pc[Vn],Gf=Xn.toLowerCase(),jf=Xn[0].toUpperCase()+Xn.slice(1),ee(Gf,"on"+jf);var Xn,Gf,jf,Vn;ee(Qr,"onAnimationEnd");ee(Vr,"onAnimationIteration");ee(Xr,"onAnimationStart");ee("dblclick","onDoubleClick");ee("focusin","onFocus");ee("focusout","onBlur");ee(Ph,"onTransitionRun");ee(tp,"onTransitionStart");ee(ep,"onTransitionCancel");ee(Zr,"onTransitionEnd");al("onMouseEnter",["mouseout","mouseover"]);al("onMouseLeave",["mouseout","mouseover"]);al("onPointerEnter",["pointerout","pointerover"]);al("onPointerLeave",["pointerout","pointerover"]);Aa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Aa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Aa("onBeforeInput",["compositionend","keypress","textInput","paste"]);Aa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Aa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Aa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var un="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(un));function Cm(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],n=l.event;l=l.listeners;t:{var i=void 0;if(e)for(var u=l.length-1;0<=u;u--){var c=l[u],o=c.instance,d=c.currentTarget;if(c=c.listener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=d;try{i(n)}catch(g){hi(g)}n.currentTarget=null,i=o}else for(u=0;u<l.length;u++){if(c=l[u],o=c.instance,d=c.currentTarget,c=c.listener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=d;try{i(n)}catch(g){hi(g)}n.currentTarget=null,i=o}}}}function C(t,e){var a=e[oc];a===void 0&&(a=e[oc]=new Set);var l=t+"__bubble";a.has(l)||(xm(e,t,2,!1),a.add(l))}function Fu(t,e,a){var l=0;e&&(l|=4),xm(a,t,l,e)}var Zn="_reactListening"+Math.random().toString(36).slice(2);function Yo(t){if(!t[Zn]){t[Zn]=!0,_r.forEach(function(a){a!=="selectionchange"&&(wp.has(a)||Fu(a,!1,t),Fu(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Zn]||(e[Zn]=!0,Fu("selectionchange",!1,e))}}function xm(t,e,a,l){switch(Zm(e)){case 2:var n=fg;break;case 8:n=rg;break;default:n=Qo}a=n.bind(null,e,a,t),n=void 0,!mc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(n=!0),l?n!==void 0?t.addEventListener(e,a,{capture:!0,passive:n}):t.addEventListener(e,a,!0):n!==void 0?t.addEventListener(e,a,{passive:n}):t.addEventListener(e,a,!1)}function Wu(t,e,a,l,n){var i=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var c=l.stateNode.containerInfo;if(c===n)break;if(u===4)for(u=l.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;c!==null;){if(u=qa(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){l=i=u;continue t}c=c.parentNode}}l=l.return}Cr(function(){var d=i,g=ao(a),b=[];t:{var y=Kr.get(t);if(y!==void 0){var h=ki,T=t;switch(t){case"keypress":if(In(a)===0)break t;case"keydown":case"keyup":h=Rh;break;case"focusin":T="focus",h=Uu;break;case"focusout":T="blur",h=Uu;break;case"beforeblur":case"afterblur":h=Uu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Js;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=bh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Hh;break;case Qr:case Vr:case Xr:h=Ah;break;case Zr:h=wh;break;case"scroll":case"scrollend":h=gh;break;case"wheel":h=qh;break;case"copy":case"cut":case"paste":h=_h;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Fs;break;case"toggle":case"beforetoggle":h=kh}var M=(e&4)!==0,O=!M&&(t==="scroll"||t==="scrollend"),f=M?y!==null?y+"Capture":null:y;M=[];for(var s=d,r;s!==null;){var v=s;if(r=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||r===null||f===null||(v=Wl(s,f),v!=null&&M.push(cn(s,v,r))),O)break;s=s.return}0<M.length&&(y=new h(y,T,null,a,g),b.push({event:y,listeners:M}))}}if((e&7)===0){t:{if(y=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",y&&a!==dc&&(T=a.relatedTarget||a.fromElement)&&(qa(T)||T[dl]))break t;if((h||y)&&(y=g.window===g?g:(y=g.ownerDocument)?y.defaultView||y.parentWindow:window,h?(T=a.relatedTarget||a.toElement,h=d,T=T?qa(T):null,T!==null&&(O=rn(T),M=T.tag,T!==O||M!==5&&M!==27&&M!==6)&&(T=null)):(h=null,T=d),h!==T)){if(M=Js,v="onMouseLeave",f="onMouseEnter",s="mouse",(t==="pointerout"||t==="pointerover")&&(M=Fs,v="onPointerLeave",f="onPointerEnter",s="pointer"),O=h==null?y:Hl(h),r=T==null?y:Hl(T),y=new M(v,s+"leave",h,a,g),y.target=O,y.relatedTarget=r,v=null,qa(g)===d&&(M=new M(f,s+"enter",T,a,g),M.target=r,M.relatedTarget=O,v=M),O=v,h&&T)e:{for(M=Bp,f=h,s=T,r=0,v=f;v;v=M(v))r++;v=0;for(var A=s;A;A=M(A))v++;for(;0<r-v;)f=M(f),r--;for(;0<v-r;)s=M(s),v--;for(;r--;){if(f===s||s!==null&&f===s.alternate){M=f;break e}f=M(f),s=M(s)}M=null}else M=null;h!==null&&Qf(b,y,h,M,!1),T!==null&&O!==null&&Qf(b,O,T,M,!0)}}t:{if(y=d?Hl(d):window,h=y.nodeName&&y.nodeName.toLowerCase(),h==="select"||h==="input"&&y.type==="file")var L=tf;else if(Ps(y))if(qr)L=Fh;else{L=Jh;var _=Kh}else h=y.nodeName,!h||h.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?d&&eo(d.elementType)&&(L=tf):L=$h;if(L&&(L=L(t,d))){Br(b,L,a,g);break t}_&&_(t,y,d),t==="focusout"&&d&&y.type==="number"&&d.memoizedProps.value!=null&&rc(y,"number",y.value)}switch(_=d?Hl(d):window,t){case"focusin":(Ps(_)||_.contentEditable==="true")&&(Ga=_,yc=d,Yl=null);break;case"focusout":Yl=yc=Ga=null;break;case"mousedown":hc=!0;break;case"contextmenu":case"mouseup":case"dragend":hc=!1,nf(b,a,g);break;case"selectionchange":if(Ih)break;case"keydown":case"keyup":nf(b,a,g)}var D;if(io)t:{switch(t){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else ka?Lr(t,a)&&(R="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(R="onCompositionStart");R&&(Hr&&a.locale!=="ko"&&(ka||R!=="onCompositionStart"?R==="onCompositionEnd"&&ka&&(D=xr()):(ke=g,lo="value"in ke?ke.value:ke.textContent,ka=!0)),_=Ci(d,R),0<_.length&&(R=new $s(R,t,null,a,g),b.push({event:R,listeners:_}),D?R.data=D:(D=wr(a),D!==null&&(R.data=D)))),(D=jh?Qh(t,a):Vh(t,a))&&(R=Ci(d,"onBeforeInput"),0<R.length&&(_=new $s("onBeforeInput","beforeinput",null,a,g),b.push({event:_,listeners:R}),_.data=D)),Lp(b,t,d,a,g)}Cm(b,e)})}function cn(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Ci(t,e){for(var a=e+"Capture",l=[];t!==null;){var n=t,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Wl(t,a),n!=null&&l.unshift(cn(t,n,i)),n=Wl(t,e),n!=null&&l.push(cn(t,n,i))),t.tag===3)return l;t=t.return}return[]}function Bp(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Qf(t,e,a,l,n){for(var i=e._reactName,u=[];a!==null&&a!==l;){var c=a,o=c.alternate,d=c.stateNode;if(c=c.tag,o!==null&&o===l)break;c!==5&&c!==26&&c!==27||d===null||(o=d,n?(d=Wl(a,i),d!=null&&u.unshift(cn(a,d,o))):n||(d=Wl(a,i),d!=null&&u.push(cn(a,d,o)))),a=a.return}u.length!==0&&t.push({event:e,listeners:u})}var qp=/\r\n?/g,Yp=/\u0000|\uFFFD/g;function Vf(t){return(typeof t=="string"?t:""+t).replace(qp,`
`).replace(Yp,"")}function Hm(t,e){return e=Vf(e),Vf(t)===e}function Q(t,e,a,l,n,i){switch(a){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||ll(t,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&ll(t,""+l);break;case"className":Ln(t,"class",l);break;case"tabIndex":Ln(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Ln(t,a,l);break;case"style":Rr(t,l,i);break;case"data":if(e!=="object"){Ln(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=Fn(""+l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&Q(t,e,"name",n.name,n,null),Q(t,e,"formEncType",n.formEncType,n,null),Q(t,e,"formMethod",n.formMethod,n,null),Q(t,e,"formTarget",n.formTarget,n,null)):(Q(t,e,"encType",n.encType,n,null),Q(t,e,"method",n.method,n,null),Q(t,e,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=Fn(""+l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=Se);break;case"onScroll":l!=null&&C("scroll",t);break;case"onScrollEnd":l!=null&&C("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(S(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(S(60));t.innerHTML=a}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=Fn(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""+l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":C("beforetoggle",t),C("toggle",t),$n(t,"popover",l);break;case"xlinkActuate":de(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":de(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":de(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":de(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":de(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":de(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":de(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":de(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":de(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":$n(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=hh.get(a)||a,$n(t,a,l))}}function Yc(t,e,a,l,n,i){switch(a){case"style":Rr(t,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(S(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(S(60));t.innerHTML=a}}break;case"children":typeof l=="string"?ll(t,l):(typeof l=="number"||typeof l=="bigint")&&ll(t,""+l);break;case"onScroll":l!=null&&C("scroll",t);break;case"onScrollEnd":l!=null&&C("scrollend",t);break;case"onClick":l!=null&&(t.onclick=Se);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Mr.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),e=a.slice(2,n?a.length-7:void 0),i=t[Ot]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,l,n);break t}a in t?t[a]=l:l===!0?t.setAttribute(a,""):$n(t,a,l)}}}function bt(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":C("error",t),C("load",t);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:Q(t,e,i,u,a,null)}}n&&Q(t,e,"srcSet",a.srcSet,a,null),l&&Q(t,e,"src",a.src,a,null);return;case"input":C("invalid",t);var c=i=u=n=null,o=null,d=null;for(l in a)if(a.hasOwnProperty(l)){var g=a[l];if(g!=null)switch(l){case"name":n=g;break;case"type":u=g;break;case"checked":o=g;break;case"defaultChecked":d=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(S(137,e));break;default:Q(t,e,l,g,a,null)}}Nr(t,i,c,o,d,u,n,!1);return;case"select":C("invalid",t),l=u=i=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":l=c;default:Q(t,e,n,c,a,null)}e=i,a=u,t.multiple=!!l,e!=null?$a(t,!!l,e,!1):a!=null&&$a(t,!!l,a,!0);return;case"textarea":C("invalid",t),i=n=l=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":l=c;break;case"defaultValue":n=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(S(91));break;default:Q(t,e,u,c,a,null)}Or(t,l,n,i);return;case"option":for(o in a)if(a.hasOwnProperty(o)&&(l=a[o],l!=null))switch(o){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Q(t,e,o,l,a,null)}return;case"dialog":C("beforetoggle",t),C("toggle",t),C("cancel",t),C("close",t);break;case"iframe":case"object":C("load",t);break;case"video":case"audio":for(l=0;l<un.length;l++)C(un[l],t);break;case"image":C("error",t),C("load",t);break;case"details":C("toggle",t);break;case"embed":case"source":case"link":C("error",t),C("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in a)if(a.hasOwnProperty(d)&&(l=a[d],l!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:Q(t,e,d,l,a,null)}return;default:if(eo(e)){for(g in a)a.hasOwnProperty(g)&&(l=a[g],l!==void 0&&Yc(t,e,g,l,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(l=a[c],l!=null&&Q(t,e,c,l,a,null))}function kp(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,u=null,c=null,o=null,d=null,g=null;for(h in a){var b=a[h];if(a.hasOwnProperty(h)&&b!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":o=b;default:l.hasOwnProperty(h)||Q(t,e,h,null,l,b)}}for(var y in l){var h=l[y];if(b=a[y],l.hasOwnProperty(y)&&(h!=null||b!=null))switch(y){case"type":i=h;break;case"name":n=h;break;case"checked":d=h;break;case"defaultChecked":g=h;break;case"value":u=h;break;case"defaultValue":c=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(S(137,e));break;default:h!==b&&Q(t,e,y,h,l,b)}}fc(t,u,c,o,d,g,i,n);return;case"select":h=u=c=y=null;for(i in a)if(o=a[i],a.hasOwnProperty(i)&&o!=null)switch(i){case"value":break;case"multiple":h=o;default:l.hasOwnProperty(i)||Q(t,e,i,null,l,o)}for(n in l)if(i=l[n],o=a[n],l.hasOwnProperty(n)&&(i!=null||o!=null))switch(n){case"value":y=i;break;case"defaultValue":c=i;break;case"multiple":u=i;default:i!==o&&Q(t,e,n,i,l,o)}e=c,a=u,l=h,y!=null?$a(t,!!a,y,!1):!!l!=!!a&&(e!=null?$a(t,!!a,e,!0):$a(t,!!a,a?[]:"",!1));return;case"textarea":h=y=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Q(t,e,c,null,l,n)}for(u in l)if(n=l[u],i=a[u],l.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case"value":y=n;break;case"defaultValue":h=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(S(91));break;default:n!==i&&Q(t,e,u,n,l,i)}Ur(t,y,h);return;case"option":for(var T in a)if(y=a[T],a.hasOwnProperty(T)&&y!=null&&!l.hasOwnProperty(T))switch(T){case"selected":t.selected=!1;break;default:Q(t,e,T,null,l,y)}for(o in l)if(y=l[o],h=a[o],l.hasOwnProperty(o)&&y!==h&&(y!=null||h!=null))switch(o){case"selected":t.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:Q(t,e,o,y,l,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in a)y=a[M],a.hasOwnProperty(M)&&y!=null&&!l.hasOwnProperty(M)&&Q(t,e,M,null,l,y);for(d in l)if(y=l[d],h=a[d],l.hasOwnProperty(d)&&y!==h&&(y!=null||h!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(S(137,e));break;default:Q(t,e,d,y,l,h)}return;default:if(eo(e)){for(var O in a)y=a[O],a.hasOwnProperty(O)&&y!==void 0&&!l.hasOwnProperty(O)&&Yc(t,e,O,void 0,l,y);for(g in l)y=l[g],h=a[g],!l.hasOwnProperty(g)||y===h||y===void 0&&h===void 0||Yc(t,e,g,y,l,h);return}}for(var f in a)y=a[f],a.hasOwnProperty(f)&&y!=null&&!l.hasOwnProperty(f)&&Q(t,e,f,null,l,y);for(b in l)y=l[b],h=a[b],!l.hasOwnProperty(b)||y===h||y==null&&h==null||Q(t,e,b,y,l,h)}function Xf(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Gp(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,u=n.initiatorType,c=n.duration;if(i&&c&&Xf(u)){for(u=0,c=n.responseEnd,l+=1;l<a.length;l++){var o=a[l],d=o.startTime;if(d>c)break;var g=o.transferSize,b=o.initiatorType;g&&Xf(b)&&(o=o.responseEnd,u+=g*(o<c?1:(c-d)/(o-d)))}if(--l,e+=8*(i+u)/(n.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var kc=null,Gc=null;function xi(t){return t.nodeType===9?t:t.ownerDocument}function Zf(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lm(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function jc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Iu=null;function jp(){var t=window.event;return t&&t.type==="popstate"?t===Iu?!1:(Iu=t,!0):(Iu=null,!1)}var wm=typeof setTimeout=="function"?setTimeout:void 0,Qp=typeof clearTimeout=="function"?clearTimeout:void 0,Kf=typeof Promise=="function"?Promise:void 0,Vp=typeof queueMicrotask=="function"?queueMicrotask:typeof Kf<"u"?function(t){return Kf.resolve(null).then(t).catch(Xp)}:wm;function Xp(t){setTimeout(function(){throw t})}function na(t){return t==="head"}function Jf(t,e){var a=e,l=0;do{var n=a.nextSibling;if(t.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(n),rl(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")$l(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,$l(a);for(var i=a.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[hn]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&$l(t.ownerDocument.body);a=n}while(a);rl(e)}function $f(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function Qc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qc(a),to(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Zp(t,e,a,l){for(;t.nodeType===1;){var n=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[hn])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Wt(t.nextSibling),t===null)break}return null}function Kp(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Wt(t.nextSibling),t===null))return null;return t}function Bm(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Wt(t.nextSibling),t===null))return null;return t}function Vc(t){return t.data==="$?"||t.data==="$~"}function Xc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Jp(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Wt(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Zc=null;function Ff(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Wt(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Wf(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function qm(t,e,a){switch(e=xi(a),t){case"html":if(t=e.documentElement,!t)throw Error(S(452));return t;case"head":if(t=e.head,!t)throw Error(S(453));return t;case"body":if(t=e.body,!t)throw Error(S(454));return t;default:throw Error(S(451))}}function $l(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);to(t)}var It=new Map,If=new Set;function Hi(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Oe=k.d;k.d={f:$p,r:Fp,D:Wp,C:Ip,L:Pp,m:tg,X:ag,S:eg,M:lg};function $p(){var t=Oe.f(),e=Wi();return t||e}function Fp(t){var e=ml(t);e!==null&&e.tag===5&&e.type==="form"?Rd(e):Oe.r(t)}var gl=typeof document>"u"?null:document;function Ym(t,e,a){var l=gl;if(l&&typeof e=="string"&&e){var n=Kt(e);n='link[rel="'+t+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),If.has(n)||(If.add(n),t={rel:t,crossOrigin:a,href:e},l.querySelector(n)===null&&(e=l.createElement("link"),bt(e,"link",t),mt(e),l.head.appendChild(e)))}}function Wp(t){Oe.D(t),Ym("dns-prefetch",t,null)}function Ip(t,e){Oe.C(t,e),Ym("preconnect",t,e)}function Pp(t,e,a){Oe.L(t,e,a);var l=gl;if(l&&t&&e){var n='link[rel="preload"][as="'+Kt(e)+'"]';e==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Kt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Kt(a.imageSizes)+'"]')):n+='[href="'+Kt(t)+'"]';var i=n;switch(e){case"style":i=fl(t);break;case"script":i=vl(t)}It.has(i)||(t=F({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),It.set(i,t),l.querySelector(n)!==null||e==="style"&&l.querySelector(Tn(i))||e==="script"&&l.querySelector(An(i))||(e=l.createElement("link"),bt(e,"link",t),mt(e),l.head.appendChild(e)))}}function tg(t,e){Oe.m(t,e);var a=gl;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",n='link[rel="modulepreload"][as="'+Kt(l)+'"][href="'+Kt(t)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=vl(t)}if(!It.has(i)&&(t=F({rel:"modulepreload",href:t},e),It.set(i,t),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(An(i)))return}l=a.createElement("link"),bt(l,"link",t),mt(l),a.head.appendChild(l)}}}function eg(t,e,a){Oe.S(t,e,a);var l=gl;if(l&&t){var n=Ja(l).hoistableStyles,i=fl(t);e=e||"default";var u=n.get(i);if(!u){var c={loading:0,preload:null};if(u=l.querySelector(Tn(i)))c.loading=5;else{t=F({rel:"stylesheet",href:t,"data-precedence":e},a),(a=It.get(i))&&ko(t,a);var o=u=l.createElement("link");mt(o),bt(o,"link",t),o._p=new Promise(function(d,g){o.onload=d,o.onerror=g}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ui(u,e,l)}u={type:"stylesheet",instance:u,count:1,state:c},n.set(i,u)}}}function ag(t,e){Oe.X(t,e);var a=gl;if(a&&t){var l=Ja(a).hoistableScripts,n=vl(t),i=l.get(n);i||(i=a.querySelector(An(n)),i||(t=F({src:t,async:!0},e),(e=It.get(n))&&Go(t,e),i=a.createElement("script"),mt(i),bt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function lg(t,e){Oe.M(t,e);var a=gl;if(a&&t){var l=Ja(a).hoistableScripts,n=vl(t),i=l.get(n);i||(i=a.querySelector(An(n)),i||(t=F({src:t,async:!0,type:"module"},e),(e=It.get(n))&&Go(t,e),i=a.createElement("script"),mt(i),bt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function Pf(t,e,a,l){var n=(n=Ve.current)?Hi(n):null;if(!n)throw Error(S(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=fl(a.href),a=Ja(n).hoistableStyles,l=a.get(e),l||(l={type:"style",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=fl(a.href);var i=Ja(n).hoistableStyles,u=i.get(t);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=n.querySelector(Tn(t)))&&!i._p&&(u.instance=i,u.state.loading=5),It.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},It.set(t,a),i||ng(n,t,a,u.state))),e&&l===null)throw Error(S(528,""));return u}if(e&&l!==null)throw Error(S(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=vl(a),a=Ja(n).hoistableScripts,l=a.get(e),l||(l={type:"script",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,t))}}function fl(t){return'href="'+Kt(t)+'"'}function Tn(t){return'link[rel="stylesheet"]['+t+"]"}function km(t){return F({},t,{"data-precedence":t.precedence,precedence:null})}function ng(t,e,a,l){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=t.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),bt(e,"link",a),mt(e),t.head.appendChild(e))}function vl(t){return'[src="'+Kt(t)+'"]'}function An(t){return"script[async]"+t}function tr(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+Kt(a.href)+'"]');if(l)return e.instance=l,mt(l),l;var n=F({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),mt(l),bt(l,"style",n),ui(l,a.precedence,t),e.instance=l;case"stylesheet":n=fl(a.href);var i=t.querySelector(Tn(n));if(i)return e.state.loading|=4,e.instance=i,mt(i),i;l=km(a),(n=It.get(n))&&ko(l,n),i=(t.ownerDocument||t).createElement("link"),mt(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),bt(i,"link",l),e.state.loading|=4,ui(i,a.precedence,t),e.instance=i;case"script":return i=vl(a.src),(n=t.querySelector(An(i)))?(e.instance=n,mt(n),n):(l=a,(n=It.get(i))&&(l=F({},a),Go(l,n)),t=t.ownerDocument||t,n=t.createElement("script"),mt(n),bt(n,"link",l),t.head.appendChild(n),e.instance=n);case"void":return null;default:throw Error(S(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,ui(l,a.precedence,t));return e.instance}function ui(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,u=0;u<l.length;u++){var c=l[u];if(c.dataset.precedence===e)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function ko(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Go(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ci=null;function er(t,e,a){if(ci===null){var l=new Map,n=ci=new Map;n.set(a,l)}else n=ci,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),n=0;n<a.length;n++){var i=a[n];if(!(i[hn]||i[pt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var c=l.get(u);c?c.push(i):l.set(u,[i])}}return l}function ar(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function ig(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Gm(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ug(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=fl(l.href),i=e.querySelector(Tn(n));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Li.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,mt(i);return}i=e.ownerDocument||e,l=km(l),(n=It.get(n))&&ko(l,n),i=i.createElement("link"),mt(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),bt(i,"link",l),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Li.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Pu=0;function cg(t,e){return t.stylesheets&&t.count===0&&oi(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&oi(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&Pu===0&&(Pu=62500*Gp());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&oi(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Pu?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function Li(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)oi(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var wi=null;function oi(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,wi=new Map,e.forEach(og,t),wi=null,Li.call(t))}function og(t,e){if(!(e.state.loading&4)){var a=wi.get(t);if(a)var l=a.get(null);else{a=new Map,wi.set(t,a);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),l=u)}l&&a.set(null,l)}n=e.instance,u=n.getAttribute("data-precedence"),i=a.get(u)||l,i===l&&a.set(null,n),a.set(u,n),this.count++,l=Li.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),e.state.loading|=4}}var on={$$typeof:be,Provider:null,Consumer:null,_currentValue:da,_currentValue2:da,_threadCount:0};function sg(t,e,a,l,n,i,u,c,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mu(0),this.hiddenUpdates=Mu(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function jm(t,e,a,l,n,i,u,c,o,d,g,b){return t=new sg(t,e,a,u,o,d,g,b,c),e=1,i===!0&&(e|=24),i=Ht(3,null,null,e),t.current=i,i.stateNode=t,e=mo(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:e},po(i),t}function Qm(t){return t?(t=Va,t):Va}function Vm(t,e,a,l,n,i){n=Qm(n),l.context===null?l.context=n:l.pendingContext=n,l=Ze(e),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Ke(t,l,e),a!==null&&(Ut(a,t,e),Gl(a,t,e))}function lr(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function jo(t,e){lr(t,e),(t=t.alternate)&&lr(t,e)}function Xm(t){if(t.tag===13||t.tag===31){var e=Ma(t,67108864);e!==null&&Ut(e,t,67108864),jo(t,67108864)}}function nr(t){if(t.tag===13||t.tag===31){var e=Yt();e=Ic(e);var a=Ma(t,e);a!==null&&Ut(a,t,e),jo(t,e)}}var Bi=!0;function fg(t,e,a,l){var n=z.T;z.T=null;var i=k.p;try{k.p=2,Qo(t,e,a,l)}finally{k.p=i,z.T=n}}function rg(t,e,a,l){var n=z.T;z.T=null;var i=k.p;try{k.p=8,Qo(t,e,a,l)}finally{k.p=i,z.T=n}}function Qo(t,e,a,l){if(Bi){var n=Kc(l);if(n===null)Wu(t,e,l,qi,a),ir(t,l);else if(mg(n,t,e,a,l))l.stopPropagation();else if(ir(t,l),e&4&&-1<dg.indexOf(t)){for(;n!==null;){var i=ml(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=sa(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-qt(u);c.entanglements[1]|=o,u&=~o}fe(i),(Y&6)===0&&(Di=wt()+500,Sn(0,!1))}}break;case 31:case 13:c=Ma(i,2),c!==null&&Ut(c,i,2),Wi(),jo(i,2)}if(i=Kc(l),i===null&&Wu(t,e,l,qi,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Wu(t,e,l,null,a)}}function Kc(t){return t=ao(t),Vo(t)}var qi=null;function Vo(t){if(qi=null,t=qa(t),t!==null){var e=rn(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=rr(e),t!==null)return t;t=null}else if(a===31){if(t=dr(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return qi=t,null}function Zm(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Py()){case pr:return 2;case gr:return 8;case mi:case th:return 32;case vr:return 268435456;default:return 32}default:return 32}}var Jc=!1,Fe=null,We=null,Ie=null,sn=new Map,fn=new Map,qe=[],dg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ir(t,e){switch(t){case"focusin":case"focusout":Fe=null;break;case"dragenter":case"dragleave":We=null;break;case"mouseover":case"mouseout":Ie=null;break;case"pointerover":case"pointerout":sn.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":fn.delete(e.pointerId)}}function Ol(t,e,a,l,n,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},e!==null&&(e=ml(e),e!==null&&Xm(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}function mg(t,e,a,l,n){switch(e){case"focusin":return Fe=Ol(Fe,t,e,a,l,n),!0;case"dragenter":return We=Ol(We,t,e,a,l,n),!0;case"mouseover":return Ie=Ol(Ie,t,e,a,l,n),!0;case"pointerover":var i=n.pointerId;return sn.set(i,Ol(sn.get(i)||null,t,e,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,fn.set(i,Ol(fn.get(i)||null,t,e,a,l,n)),!0}return!1}function Km(t){var e=qa(t.target);if(e!==null){var a=rn(e);if(a!==null){if(e=a.tag,e===13){if(e=rr(a),e!==null){t.blockedOn=e,Gs(t.priority,function(){nr(a)});return}}else if(e===31){if(e=dr(a),e!==null){t.blockedOn=e,Gs(t.priority,function(){nr(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function si(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Kc(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);dc=l,a.target.dispatchEvent(l),dc=null}else return e=ml(a),e!==null&&Xm(e),t.blockedOn=a,!1;e.shift()}return!0}function ur(t,e,a){si(t)&&a.delete(e)}function yg(){Jc=!1,Fe!==null&&si(Fe)&&(Fe=null),We!==null&&si(We)&&(We=null),Ie!==null&&si(Ie)&&(Ie=null),sn.forEach(ur),fn.forEach(ur)}function Kn(t,e){t.blockedOn===e&&(t.blockedOn=null,Jc||(Jc=!0,rt.unstable_scheduleCallback(rt.unstable_NormalPriority,yg)))}var Jn=null;function cr(t){Jn!==t&&(Jn=t,rt.unstable_scheduleCallback(rt.unstable_NormalPriority,function(){Jn===t&&(Jn=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],n=t[e+2];if(typeof l!="function"){if(Vo(l||a)===null)continue;break}var i=ml(a);i!==null&&(t.splice(e,3),e-=3,Nc(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function rl(t){function e(o){return Kn(o,t)}Fe!==null&&Kn(Fe,t),We!==null&&Kn(We,t),Ie!==null&&Kn(Ie,t),sn.forEach(e),fn.forEach(e);for(var a=0;a<qe.length;a++){var l=qe[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<qe.length&&(a=qe[0],a.blockedOn===null);)Km(a),a.blockedOn===null&&qe.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],u=n[Ot]||null;if(typeof i=="function")u||cr(a);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[Ot]||null)c=u.formAction;else if(Vo(n)!==null)continue}else c=u.action;typeof c=="function"?a[l+1]=c:(a.splice(l,3),l-=3),cr(a)}}}function Jm(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function Xo(t){this._internalRoot=t}tu.prototype.render=Xo.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(S(409));var a=e.current,l=Yt();Vm(a,l,t,e,null,null)};tu.prototype.unmount=Xo.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Vm(t.current,2,null,t,null,null),Wi(),e[dl]=null}};function tu(t){this._internalRoot=t}tu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Er();t={blockedOn:null,target:t,priority:e};for(var a=0;a<qe.length&&e!==0&&e<qe[a].priority;a++);qe.splice(a,0,t),a===0&&Km(t)}};var or=sr.version;if(or!=="19.2.1")throw Error(S(527,or,"19.2.1"));k.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(S(188)):(t=Object.keys(t).join(","),Error(S(268,t)));return t=Zy(e),t=t!==null?mr(t):null,t=t===null?null:t.stateNode,t};var hg={bundleType:0,version:"19.2.1",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Rl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Rl.isDisabled&&Rl.supportsFiber))try{dn=Rl.inject(hg),Bt=Rl}catch{}var Rl;eu.createRoot=function(t,e){if(!fr(t))throw Error(S(299));var a=!1,l="",n=Yd,i=kd,u=Gd;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=jm(t,1,!1,null,null,a,l,null,n,i,u,Jm),t[dl]=e.current,Yo(t),new Xo(e)};eu.hydrateRoot=function(t,e,a){if(!fr(t))throw Error(S(299));var l=!1,n="",i=Yd,u=kd,c=Gd,o=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),e=jm(t,1,!0,e,a??null,l,n,o,i,u,c,Jm),e.context=Qm(null),a=e.current,l=Yt(),l=Ic(l),n=Ze(l),n.callback=null,Ke(a,n,l),a=l,e.current.lanes=a,yn(e,a),fe(e),t[dl]=e.current,Yo(t),new tu(e)};eu.version="19.2.1"});var Im=le((Lg,Wm)=>{"use strict";function Fm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fm)}catch(t){console.error(t)}}Fm(),Wm.exports=$m()});var ay=le(au=>{"use strict";var Tg=Symbol.for("react.transitional.element"),Ag=Symbol.for("react.fragment");function ey(t,e,a){var l=null;if(a!==void 0&&(l=""+a),e.key!==void 0&&(l=""+e.key),"key"in e){a={};for(var n in e)n!=="key"&&(a[n]=e[n])}else a=e;return e=a.ref,{$$typeof:Tg,type:t,key:l,ref:e!==void 0?e:null,props:a}}au.Fragment=Ag;au.jsx=ey;au.jsxs=ey});var En=le((o0,ly)=>{"use strict";ly.exports=ay()});var uy=ua(Sl(),1),cy=ua(Im(),1);var tt=ua(Sl(),1);

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[i] = c >>> 0;
}
function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function buildZip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const centrals = [];
  let offset = 0;
  const now = new Date();
  const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
  for (const f of files) {
    const nb = enc.encode(f.name);
    const d = typeof f.content === "string" ? enc.encode(f.content) : f.content;
    const sum = crc32(d);
    const loc = new Uint8Array(30);
    const lv = new DataView(loc.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 2048, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, sum, true);
    lv.setUint32(18, d.length, true);
    lv.setUint32(22, d.length, true);
    lv.setUint16(26, nb.length, true);
    lv.setUint16(28, 0, true);
    parts.push(loc, nb, d);
    const cen = new Uint8Array(46);
    const cv = new DataView(cen.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 2048, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, sum, true);
    cv.setUint32(20, d.length, true);
    cv.setUint32(24, d.length, true);
    cv.setUint16(28, nb.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centrals.push(cen, nb);
    offset += loc.length + nb.length + d.length;
  }
  let cs = 0;
  for (const c of centrals) cs += c.length;
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cs, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);
  const out = new Uint8Array(offset + cs + end.length);
  let pos = 0;
  for (const p of parts) { out.set(p, pos); pos += p.length; }
  for (const c of centrals) { out.set(c, pos); pos += c.length; }
  out.set(end, pos);
  return out;
}
function buildCsv(history) {
  const h = "timestamp,source,verdict,score,payload_type,target,repeat_scam_match_pct,user_feedback,source_page\n";
  return h + history.map((i) => [
    new Date(i.lastSeenAt).toISOString(),
    i.source,
    i.verdict,
    i.score,
    `"${i.payload.label.replace(/"/g, '""')}"`,
    `"${i.rawContent.replace(/"/g, '""')}"`,
    i.repeatScamMatch?.matched ? `${i.repeatScamMatch.similarity}%` : "",
    i.userFeedback || "",
    `"${(i.sourcePageUrl || "").replace(/"/g, '""')}"`,
  ].join(",")).join("\n");
}
function buildVaultZip({ history, patterns, storageStatus }) {
  const exportedAt = new Date().toISOString();
  const manifest = {
    app: "TabScan",
    exportedAt,
    totalScans: history.length,
    safeScans: history.filter((i) => i.verdict === "safe").length,
    suspiciousScans: history.filter((i) => i.verdict === "caution").length,
    unsafeScans: history.filter((i) => i.verdict === "dangerous").length,
    scamPatternsLearned: patterns.length,
    storagePolicy: {
      primary: "Host computer local archive (ZIP + JSON)",
      fallback: "500 MB local extension IndexedDB vault (unlimitedStorage)",
      currentMode: storageStatus?.mode || "extension_fallback_500mb",
      usedBytes: storageStatus?.usedBytes || 0,
      fallbackLimitBytes: storageStatus?.fallbackLimitBytes || 500 * 1024 * 1024,
    },
  };
  const readme = `TabScan Local QR & Link Scan Vault
==================================
Exported: ${exportedAt}
Total Scans: ${manifest.totalScans} (Safe: ${manifest.safeScans}, Suspicious: ${manifest.suspiciousScans}, Unsafe: ${manifest.unsafeScans})
Learned Scam Feedback Patterns: ${manifest.scamPatternsLearned}
`;
  return buildZip([
    { name: "README.txt", content: readme },
    { name: "vault-manifest.json", content: JSON.stringify(manifest, null, 2) },
    { name: "scan-history.json", content: JSON.stringify(history, null, 2) },
    { name: "scam-feedback-patterns.json", content: JSON.stringify(patterns, null, 2) },
    { name: "scan-summary.csv", content: buildCsv(history) },
  ]);
}

const jsx = ua(En(), 1);

function sendMsg(msg) {
  return new Promise((resolve) => {
    if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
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

function fmtAgo(ts) {
  if (!ts) return "Never";
  const diff = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return hrs < 24 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`;
}

function fmtBytes(b) {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

function hostPreview(u) {
  if (!u) return "Direct scan";
  try { return new URL(u).hostname; } catch { return u.slice(0, 28); }
}

function getOpenableUrl(item) {
  const raw = (item.resolvedUrl || item.payload?.url || "").trim();
  if (/^https?:\/\//i.test(raw)) return raw;
  return null;
}


function renderPayeeDetailsCard(item) {
  const pd = item?.payload?.paymentDetails;
  if (!pd || item?.payload?.type !== "payment") return null;
  return (0, jsx.jsxs)("div", {
    className: "payee-card",
    children: [
      (0, jsx.jsxs)("div", {
        className: "payee-card-head",
        children: [
          (0, jsx.jsx)("div", { className: "payee-person-name", children: pd.payeeName || "Unnamed Recipient" }),
          (0, jsx.jsx)("span", { className: "payee-app-tag", children: pd.appName || "UPI Payment" }),
        ],
      }),
      (0, jsx.jsxs)("div", {
        className: "payee-grid",
        children: [
          pd.vpa && (0, jsx.jsxs)("div", {
            className: "payee-cell wide",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "UPI ID / Payment Address" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.vpa }),
            ],
          }),
          pd.bankName && (0, jsx.jsxs)("div", {
            className: "payee-cell",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "Bank / Handle" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.bankName }),
            ],
          }),
          pd.accountType && (0, jsx.jsxs)("div", {
            className: "payee-cell",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "Account Type" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.accountType }),
            ],
          }),
          pd.phoneHint && (0, jsx.jsxs)("div", {
            className: "payee-cell",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "Mobile" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.phoneHint }),
            ],
          }),
          (0, jsx.jsxs)("div", {
            className: "payee-cell",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "Amount" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.amount || "Open Amount" }),
            ],
          }),
          pd.merchantCategory && (0, jsx.jsxs)("div", {
            className: "payee-cell",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "Category" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.merchantCategory }),
            ],
          }),
          pd.verifiedQr !== undefined && (0, jsx.jsxs)("div", {
            className: "payee-cell",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "QR Signature" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.verifiedQr ? "Signed NPCI QR" : "Static QR" }),
            ],
          }),
          pd.note && (0, jsx.jsxs)("div", {
            className: "payee-cell wide",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "Transaction Note" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.note }),
            ],
          }),
          pd.refId && (0, jsx.jsxs)("div", {
            className: "payee-cell wide",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "Reference / Ref ID" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.refId }),
            ],
          }),
          pd.city && (0, jsx.jsxs)("div", {
            className: "payee-cell",
            children: [
              (0, jsx.jsx)("div", { className: "payee-lbl", children: "City" }),
              (0, jsx.jsx)("div", { className: "payee-val", children: pd.city }),
            ],
          }),
        ],
      }),
    ],
  });
}

function TabScanPopup() {
  const [tab, setTab] = (0, tt.useState)("history");
  const [history, setHistory] = (0, tt.useState)([]);
  const [patterns, setPatterns] = (0, tt.useState)([]);
  const [storageStatus, setStorageStatus] = (0, tt.useState)({
    mode: "extension_fallback_500mb",
    usedBytes: 0,
    fallbackLimitBytes: 524288000,
    hostStorageSufficient: true,
    totalScans: 0,
    scamPatternsLearned: 0,
    mlStats: { totalObserved: 0, safeObserved: 0, riskyObserved: 0, feedbackUpdates: 0, lastLearnedAt: 0, seenTargetsCount: 0 },
  });
  const [settings, setSettings] = (0, tt.useState)(DEFAULT_SETTINGS);
  const [search, setSearch] = (0, tt.useState)("");
  const [srcFilter, setSrcFilter] = (0, tt.useState)("all");
  const [verdictFilter, setVerdictFilter] = (0, tt.useState)("all");
  const [expandedId, setExpandedId] = (0, tt.useState)(null);
  const [copiedId, setCopiedId] = (0, tt.useState)(null);
  const [toast, setToast] = (0, tt.useState)(null);
  const [domainInput, setDomainInput] = (0, tt.useState)("");
  const [digest, setDigest] = (0, tt.useState)(null);
  const [digestProvider, setDigestProvider] = (0, tt.useState)(null);
  const [digestBusy, setDigestBusy] = (0, tt.useState)(false);
  const [explainingId, setExplainingId] = (0, tt.useState)(null);
  const [apiKeyInput, setApiKeyInput] = (0, tt.useState)("");
  const [testingApi, setTestingApi] = (0, tt.useState)(false);

  // In-popup Camera, Image Upload & Direct Risk Analyzer state
  const videoRef = (0, tt.useRef)(null);
  const canvasRef = (0, tt.useRef)(null);
  const streamRef = (0, tt.useRef)(null);
  const camTimerRef = (0, tt.useRef)(null);
  const detectorRef = (0, tt.useRef)(null);
  const inFlightRef = (0, tt.useRef)(false);
  const lastCamScanRef = (0, tt.useRef)({ value: "", at: 0 });
  const fileInputRef = (0, tt.useRef)(null);

  const [camLive, setCamLive] = (0, tt.useState)(false);
  const [camFacing, setCamFacing] = (0, tt.useState)("environment");
  const [camStatus, setCamStatus] = (0, tt.useState)("Point camera at any QR (Web, Google Pay, Paytm) or drop/upload a screenshot.");
  const [camError, setCamError] = (0, tt.useState)(null);
  const [scanBusy, setScanBusy] = (0, tt.useState)(false);
  const [scanResult, setScanResult] = (0, tt.useState)(null);
  const [manualInput, setManualInput] = (0, tt.useState)("");
  const [scanReasonsOpen, setScanReasonsOpen] = (0, tt.useState)(true);

  const showToast = (msg, ms = 2200) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), ms);
  };

  const refreshAll = (0, tt.useCallback)(async () => {
    const [h, p, s, cfg] = await Promise.all([
      sendMsg({ type: "GET_HISTORY" }),
      sendMsg({ type: "GET_FEEDBACK_PATTERNS" }),
      sendMsg({ type: "GET_STORAGE_STATUS" }),
      sendMsg({ type: "GET_SETTINGS" }),
    ]);
    if (h.ok && "history" in h) setHistory(h.history);
    if (p.ok && "patterns" in p) setPatterns(p.patterns);
    if (s.ok && "storageStatus" in s) setStorageStatus(s.storageStatus);
    if (cfg.ok && "settings" in cfg) {
      setSettings(cfg.settings);
      setApiKeyInput(cfg.settings.nvidiaApiKey || "");
    }
  }, []);

  (0, tt.useEffect)(() => {
    refreshAll();
    const onChange = (changes, area) => {
      if (area !== "local") return;
      if (changes.tabscan_history_v1?.newValue) setHistory(changes.tabscan_history_v1.newValue);
      if (changes.tabscan_patterns_v1?.newValue) setPatterns(changes.tabscan_patterns_v1.newValue);
      if (changes.tabscan_settings_v1?.newValue) setSettings({ ...DEFAULT_SETTINGS, ...changes.tabscan_settings_v1.newValue });
    };
    const onRuntimeMsg = (msg) => {
      if (msg?.type === "SCAN_ENRICHED" && msg.payload?.id) {
        setScanResult((prev) => (prev && prev.id === msg.payload.id ? { ...prev, ...msg.payload } : prev));
        setHistory((prev) => prev.map((item) => (item.id === msg.payload.id ? { ...item, ...msg.payload } : item)));
      }
    };
    const cleanups = [];
    if (typeof chrome !== "undefined" && chrome.storage?.onChanged) {
      chrome.storage.onChanged.addListener(onChange);
      cleanups.push(() => chrome.storage.onChanged.removeListener(onChange));
    }
    if (typeof chrome !== "undefined" && chrome.runtime?.onMessage) {
      chrome.runtime.onMessage.addListener(onRuntimeMsg);
      cleanups.push(() => chrome.runtime.onMessage.removeListener(onRuntimeMsg));
    }
    return () => cleanups.forEach((fn) => fn());
  }, [refreshAll]);

  const stopInlineCamera = (0, tt.useCallback)(() => {
    if (camTimerRef.current) {
      window.clearInterval(camTimerRef.current);
      camTimerRef.current = null;
    }
    if (streamRef.current) {
      for (const tr of streamRef.current.getTracks()) tr.stop();
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCamLive(false);
  }, []);

  const analyzeInlinePayload = (0, tt.useCallback)(
    async (source, rawContent) => {
      const clean = (rawContent || "").trim();
      if (!clean) return;
      setScanBusy(true);
      setCamError(null);
      setCamStatus("Running TabScan ML v3.0 & repeat check inside extension...");

      const preview = analyzeScan({
        source,
        rawContent: clean,
        sourcePageUrl: "tabscan://extension-popup",
        sourcePageTitle: "TabScan Extension Popup Scanner",
        allowlistDomains: settings.allowlistDomains,
      });
      const immediate = {
        ...preview,
        simpleSummary: localSimpleSummary(preview),
        summaryProvider: "local_simple",
      };
      setScanResult(immediate);
      setScanReasonsOpen(true);

      try {
        const res = await sendMsg({
          type: "ANALYZE_AND_RECORD",
          payload: {
            source,
            rawContent: clean,
            sourcePageUrl: "tabscan://extension-popup",
            sourcePageTitle: "TabScan Extension Popup Scanner",
          },
        });
        if (res.ok && "analysis" in res) {
          setScanResult(res.analysis);
          const vWord =
            res.analysis.verdict === "dangerous"
              ? "UNSAFE"
              : res.analysis.verdict === "caution"
              ? "SUSPICIOUS"
              : "SAFE";
          setCamStatus(
            res.analysis.repeatScamMatch?.exactMatch
              ? `Repeat Flagged Item (${vWord}) — matched earlier scan`
              : `Analyzed inside extension (${vWord} · ${res.analysis.score}/100)`
          );
          await refreshAll();
        } else {
          setCamStatus("Analyzed offline inside extension.");
        }
      } finally {
        setScanBusy(false);
      }
    },
    [settings.allowlistDomains, refreshAll]
  );

  const tickCameraFrame = (0, tt.useCallback)(async () => {
    if (inFlightRef.current) return;
    const vid = videoRef.current;
    const can = canvasRef.current;
    if (!vid || !can || vid.readyState < 2) return;
    const vw = vid.videoWidth;
    const vh = vid.videoHeight;
    if (!vw || !vh) return;
    inFlightRef.current = true;
    try {
      let decoded = null;
      if (window.BarcodeDetector) {
        try {
          if (!detectorRef.current) detectorRef.current = new window.BarcodeDetector({ formats: ["qr_code"] });
          decoded = (await detectorRef.current.detect(vid)).find((d) => d.rawValue)?.rawValue || null;
        } catch {
          decoded = null;
        }
      }
      if (!decoded) {
        const targetW = Math.min(vw, 680);
        const scale = targetW / vw;
        const targetH = Math.round(vh * scale);
        can.width = targetW;
        can.height = targetH;
        const ctx = can.getContext("2d", { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(vid, 0, 0, targetW, targetH);
          const imgData = ctx.getImageData(0, 0, targetW, targetH);
          decoded = jsQR(imgData.data, targetW, targetH, { inversionAttempts: "attemptBoth" })?.data || null;
        }
      }
      if (decoded) {
        const clean = decoded.trim();
        const now = Date.now();
        if (!lastCamScanRef.current || lastCamScanRef.current.value !== clean || now - lastCamScanRef.current.at >= 2200) {
          lastCamScanRef.current = { value: clean, at: now };
          await analyzeInlinePayload("qr", clean);
        }
      }
    } finally {
      inFlightRef.current = false;
    }
  }, [analyzeInlinePayload]);

  const startInlineCamera = (0, tt.useCallback)(
    async (mode = camFacing) => {
      stopInlineCamera();
      setCamError(null);
      setCamStatus("Opening camera inside extension...");
      if (!navigator.mediaDevices?.getUserMedia) {
        setCamError("Camera access unavailable here. Upload or paste (Ctrl+V) any QR image below.");
        setCamStatus("Camera unavailable — use image upload or paste.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: mode }, width: { ideal: 960 }, height: { ideal: 600 } },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setCamLive(true);
        setCamStatus("Camera live inside extension — hold any QR or GPay / Paytm code steady.");
        camTimerRef.current = window.setInterval(() => {
          void tickCameraFrame();
        }, 220);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Camera permission denied";
        setCamError(
          `Camera blocked or dismissed (${msg}). Allow camera permission for TabScan in browser Settings or upload/paste (Ctrl+V) a QR photo below.`
        );
        setCamStatus("Waiting for image upload, paste, or camera retry.");
      }
    },
    [camFacing, stopInlineCamera, tickCameraFrame]
  );

  const decodeImageFile = (0, tt.useCallback)(
    async (file) => {
      if (!file) return;
      setCamError(null);
      setCamStatus("Decoding QR image inside extension...");
      const objUrl = URL.createObjectURL(file);
      try {
        const img = new Image();
        await new Promise((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Could not load image"));
          img.src = objUrl;
        });

        let found = null;
        if (window.BarcodeDetector) {
          try {
            if (!detectorRef.current) detectorRef.current = new window.BarcodeDetector({ formats: ["qr_code"] });
            found = (await detectorRef.current.detect(img)).find((d) => d.rawValue)?.rawValue || null;
          } catch {
            found = null;
          }
        }
        if (!found) {
          const can = canvasRef.current || document.createElement("canvas");
          const iw = img.naturalWidth || img.width;
          const ih = img.naturalHeight || img.height;
          const maxDim = Math.max(iw, ih);
          const scale = maxDim < 240 ? 2 : Math.min(1, 1400 / maxDim);
          const rw = Math.max(1, Math.round(iw * scale));
          const rh = Math.max(1, Math.round(ih * scale));
          const pad = 18;
          can.width = rw + pad * 2;
          can.height = rh + pad * 2;
          const ctx = can.getContext("2d", { willReadFrequently: true });
          if (ctx) {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, can.width, can.height);
            if (scale > 1) ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, pad, pad, rw, rh);
            const imgData = ctx.getImageData(0, 0, can.width, can.height);
            found = jsQR(imgData.data, can.width, can.height, { inversionAttempts: "attemptBoth" })?.data || null;
            if (!found && iw >= 32 && ih >= 32) {
              can.width = iw;
              can.height = ih;
              ctx.drawImage(img, 0, 0, iw, ih);
              const rawData = ctx.getImageData(0, 0, iw, ih);
              found = jsQR(rawData.data, iw, ih, { inversionAttempts: "attemptBoth" })?.data || null;
            }
          }
        }
        if (found) {
          lastCamScanRef.current = { value: found.trim(), at: 0 };
          await analyzeInlinePayload("qr", found);
        } else {
          setCamError("No QR code found in that image. Try cropping closer to the QR pattern.");
          setCamStatus("Ready for another QR screenshot or live scan.");
        }
      } catch (err) {
        setCamError(err instanceof Error ? err.message : "Image scan failed");
      } finally {
        URL.revokeObjectURL(objUrl);
      }
    },
    [analyzeInlinePayload]
  );

  (0, tt.useEffect)(() => {
    if (tab !== "scanner") {
      stopInlineCamera();
      return;
    }
    void startInlineCamera(camFacing);
    const onPaste = (ev) => {
      const items = ev.clipboardData?.items;
      if (!items) return;
      for (const it of items) {
        if (it.type.startsWith("image/")) {
          const blob = it.getAsFile();
          if (blob) {
            void decodeImageFile(blob);
            return;
          }
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("paste", onPaste);
      stopInlineCamera();
    };
  }, [tab]);

  const flipInlineCamera = () => {
    const next = camFacing === "environment" ? "user" : "environment";
    setCamFacing(next);
    if (tab === "scanner") void startInlineCamera(next);
  };

  const stats = (0, tt.useMemo)(() => {
    let safe = 0, caution = 0, dangerous = 0;
    for (const item of history) {
      if (item.verdict === "safe") safe++;
      else if (item.verdict === "caution") caution++;
      else dangerous++;
    }
    return { total: history.length, safe, caution, dangerous };
  }, [history]);

  const filtered = (0, tt.useMemo)(() => {
    const q = search.trim().toLowerCase();
    return history.filter((item) => {
      if (srcFilter !== "all" && item.source !== srcFilter) return false;
      if (verdictFilter !== "all" && item.verdict !== verdictFilter) return false;
      if (!q) return true;
      return (
        item.rawContent.toLowerCase().includes(q) ||
        item.displayTarget.toLowerCase().includes(q) ||
        item.payload.label.toLowerCase().includes(q) ||
        (item.payload.paymentDetails?.payeeName || "").toLowerCase().includes(q) ||
        (item.payload.paymentDetails?.vpa || "").toLowerCase().includes(q) ||
        (item.sourcePageUrl || "").toLowerCase().includes(q)
      );
    });
  }, [history, search, srcFilter, verdictFilter]);

  const updateSettings = async (patch) => {
    const res = await sendMsg({ type: "UPDATE_SETTINGS", payload: patch });
    if (res.ok && "settings" in res) setSettings(res.settings);
  };

  const addTrustedDomain = async () => {
    const raw = domainInput.trim().toLowerCase();
    if (!raw) return;
    let host = raw;
    try {
      host = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).hostname.replace(/^www\./, "");
    } catch {
      host = raw.replace(/^www\./, "").split("/")[0] || "";
    }
    if (!host || !host.includes(".")) {
      showToast("Enter a valid domain like github.com");
      return;
    }
    if (settings.allowlistDomains.includes(host)) {
      setDomainInput("");
      showToast(`${host} is already trusted.`);
      return;
    }
    await updateSettings({ allowlistDomains: [...settings.allowlistDomains, host] });
    setDomainInput("");
    showToast(`Added ${host} to Trusted Sites.`);
  };

  const removeTrustedDomain = async (dom) => {
    await updateSettings({ allowlistDomains: settings.allowlistDomains.filter((d) => d !== dom) });
    showToast(`Removed ${dom} from Trusted Sites.`);
  };

  const openCameraScanner = () => {
    if (tab === "scanner") {
      if (!camLive) void startInlineCamera(camFacing);
      else showToast("Live camera already active inside extension");
    } else {
      setTab("scanner");
    }
  };

  const openScannedLink = (item) => {
    const target = getOpenableUrl(item);
    if (!target) return;
    if (
      item.verdict === "dangerous" &&
      !window.confirm(`TabScan flagged this destination as UNSAFE (${item.score}/100):\n\n${target}\n\nOpen in a new browser tab anyway?`)
    ) {
      return;
    }
    if (typeof chrome !== "undefined" && chrome.tabs?.create) {
      chrome.tabs.create({ url: target, active: true }).catch(() => {
        window.open(target, "_blank", "noopener,noreferrer");
      });
    } else {
      window.open(target, "_blank", "noopener,noreferrer");
    }
  };

  const summarizeAll = async () => {
    if (history.length === 0) return;
    setDigestBusy(true);
    const res = await sendMsg({ type: "SUMMARIZE_ALL_HISTORY" });
    setDigestBusy(false);
    if (res.ok && "summary" in res) {
      setDigest(res.summary);
      setDigestProvider(res.provider);
      if (res.warning) showToast("Used local simple summary (add NVIDIA key in Settings).", 2800);
      else if (res.provider === "nvidia_ai") showToast("Summarized all scans with NVIDIA AI!");
    }
  };

  const explainScan = async (item) => {
    setExplainingId(item.id);
    const res = await sendMsg({ type: "SUMMARIZE_SCAN", payload: { analysis: item } });
    setExplainingId(null);
    if (res.ok && "summary" in res) {
      const applySummary = (x) => ({ ...x, simpleSummary: res.summary, summaryProvider: res.provider, summaryModel: res.model });
      setHistory((prev) => prev.map((x) => (x.id === item.id ? applySummary(x) : x)));
      setScanResult((prev) => (prev && prev.id === item.id ? applySummary(prev) : prev));
      setExpandedId(item.id);
      showToast(res.provider === "nvidia_ai" ? "NVIDIA AI simple summary ready!" : "Simple summary generated locally.");
    }
  };

  const saveApiKey = async () => {
    const k = apiKeyInput.trim();
    await updateSettings({ nvidiaApiKey: k });
    showToast(k ? "NVIDIA API key saved locally in extension!" : "NVIDIA API key cleared.");
  };

  const testApiKey = async () => {
    const k = apiKeyInput.trim() || settings.nvidiaApiKey || "";
    setTestingApi(true);
    if (k) await updateSettings({ nvidiaApiKey: k });
    const res = await sendMsg({ type: "TEST_NVIDIA_API", payload: { apiKey: k, model: settings.nvidiaModel } });
    setTestingApi(false);
    if (res.ok && "summary" in res) showToast("NVIDIA AI connected and ready!", 2800);
    else showToast(`NVIDIA test failed: ${(res.error || "Unknown").slice(0, 60)}`, 3200);
  };

  const rescanActiveTab = async () => {
    try {
      const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!active?.id || !/^https?:\/\//i.test(active.url || "")) {
        showToast("Open an http(s) webpage to rescan", 2200);
        return;
      }
      chrome.tabs.sendMessage(active.id, { type: "TRIGGER_RESCAN_TAB" }, (res) => {
        const err = chrome.runtime.lastError;
        if (err || !res?.ok) {
          showToast("Reload this tab once to connect TabScan", 2400);
          return;
        }
        showToast("Re-scanning page (safe items log silently)...", 1600);
        setTimeout(() => void refreshAll(), 900);
      });
    } catch {
      showToast("Open a webpage to scan");
    }
  };

  const submitFeedback = async (item, label) => {
    const res = await sendMsg({ type: "SUBMIT_FEEDBACK", payload: { analysis: item, label } });
    if (res.ok && "history" in res && "patterns" in res) {
      setHistory(res.history);
      setPatterns(res.patterns);
      if (res.analysis) setScanResult((prev) => (prev && prev.id === item.id ? res.analysis : prev));
      showToast(label === "confirmed_scam" ? "Saved! Exact item will auto-flag next time." : "Marked safe — won't alert again.");
      refreshAll();
    }
  };

  const deleteItem = async (id) => {
    const res = await sendMsg({ type: "DELETE_HISTORY_ITEM", payload: { id } });
    if (res.ok && "history" in res) {
      setHistory(res.history);
      refreshAll();
    }
  };

  const clearHistory = async () => {
    if (!window.confirm("Clear all TabScan QR and link scan history?")) return;
    const res = await sendMsg({ type: "CLEAR_HISTORY" });
    if (res.ok) {
      setHistory([]);
      setScanResult(null);
      refreshAll();
    }
  };

  const triggerDownload = (blob, name) => {
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = u;
    a.download = name;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(u), 1500);
  };

  const downloadZip = async () => {
    const res = await sendMsg({ type: "DOWNLOAD_VAULT_ZIP" });
    if (res.ok && "fileName" in res && "storageStatus" in res) {
      setStorageStatus(res.storageStatus);
      showToast(`Saved ${res.fileName} to host computer!`);
      return;
    }
    const zip = buildVaultZip({ history, patterns, storageStatus });
    const fname = `tabscan-local-vault-${new Date().toISOString().slice(0, 10)}.zip`;
    triggerDownload(new Blob([zip], { type: "application/zip" }), fname);
    const rec = await sendMsg({ type: "RECORD_HOST_EXPORT", payload: { fileName: fname } });
    if (rec.ok && "storageStatus" in rec) setStorageStatus(rec.storageStatus);
    showToast(`Downloaded ${fname} locally!`);
  };

  const downloadJson = async () => {
    const res = await sendMsg({ type: "DOWNLOAD_HISTORY_JSON" });
    if (res.ok && "fileName" in res && "storageStatus" in res) {
      setStorageStatus(res.storageStatus);
      showToast(`Saved ${res.fileName} to host computer!`);
      return;
    }
    const text = JSON.stringify({ app: "TabScan", exportedAt: new Date().toISOString(), history, scamPatterns: patterns }, null, 2);
    const fname = `tabscan-scan-data-${new Date().toISOString().slice(0, 10)}.json`;
    triggerDownload(new Blob([text], { type: "application/json" }), fname);
    showToast(`Downloaded ${fname} locally!`);
  };

  const pickHostFolder = async () => {
    const zip = buildVaultZip({ history, patterns, storageStatus });
    const fname = `tabscan-local-vault-${new Date().toISOString().slice(0, 10)}.zip`;
    const picker = window.showSaveFilePicker;
    if (picker) {
      try {
        const writable = await (await picker({
          suggestedName: fname,
          types: [{ description: "TabScan Local Vault ZIP", accept: { "application/zip": [".zip"] } }],
        })).createWritable();
        await writable.write(zip);
        await writable.close();
        const rec = await sendMsg({ type: "RECORD_HOST_EXPORT", payload: { fileName: fname } });
        if (rec.ok && "storageStatus" in rec) setStorageStatus(rec.storageStatus);
        showToast("Saved ZIP directly to your chosen host folder!");
        return;
      } catch {
        showToast("Host save skipped — data remains safely in 500 MB extension fallback.");
        return;
      }
    }
    await downloadZip();
  };

  const quotaPct = Math.min(100, (storageStatus.usedBytes / storageStatus.fallbackLimitBytes) * 100);
  const mlStats = storageStatus.mlStats || { totalObserved: 0, safeObserved: 0, riskyObserved: 0, feedbackUpdates: 0, lastLearnedAt: 0, seenTargetsCount: 0 };
  const selectStatFilter = (nextVerdict) => {
    setTab("history");
    if (nextVerdict === "all") {
      setVerdictFilter("all");
      setSrcFilter("all");
      return;
    }
    setVerdictFilter((prev) => (tab === "history" && prev === nextVerdict ? "all" : nextVerdict));
  };

  const renderScannerTab = () => {
    const resVerdict = scanResult ? (scanResult.verdict === "dangerous" ? "Unsafe" : scanResult.verdict === "caution" ? "Suspicious" : "Safe") : null;
    const resOpenTarget = scanResult ? getOpenableUrl(scanResult) : null;
    const mlProb = scanResult?.mlAssessment ? Math.min(100, Math.max(0, Math.round(scanResult.mlAssessment.scamProbability))) : scanResult ? Math.max(4, 100 - scanResult.score) : 0;

    return (0, jsx.jsxs)("div", {
      className: "scanner-pane",
      children: [
        (0, jsx.jsxs)("div", {
          className: `scanner-stage ${camLive ? "" : "is-hidden"}`,
          onDragOver: (e) => { e.preventDefault(); },
          onDrop: (e) => {
            e.preventDefault();
            const f = e.dataTransfer?.files?.[0];
            if (f) void decodeImageFile(f);
          },
          children: [
            (0, jsx.jsx)("video", { ref: videoRef, playsInline: true, muted: true, autoPlay: true }),
            (0, jsx.jsx)("canvas", { ref: canvasRef, hidden: true }),
            (0, jsx.jsxs)("div", {
              className: "scanner-hud-top",
              children: [
                (0, jsx.jsx)("span", { className: `cam-status-chip ${camLive ? "live" : ""}`, children: camLive ? "Live Camera • In-Extension" : "Camera Standby" }),
                scanBusy && (0, jsx.jsx)("span", { className: "cam-status-chip live", children: "Analyzing..." }),
              ],
            }),
            camLive && (0, jsx.jsxs)("div", {
              className: "reticle-frame",
              children: [
                (0, jsx.jsx)("span", { className: "reticle-corner tl" }),
                (0, jsx.jsx)("span", { className: "reticle-corner tr" }),
                (0, jsx.jsx)("span", { className: "reticle-corner bl" }),
                (0, jsx.jsx)("span", { className: "reticle-corner br" }),
                (0, jsx.jsx)("div", { className: "scan-laser" }),
              ],
            }),
            !camLive && (0, jsx.jsxs)("div", {
              className: "scanner-overlay-msg",
              children: [
                (0, jsx.jsx)("p", { children: camError || camStatus }),
                (0, jsx.jsxs)("div", {
                  className: "chip-group",
                  children: [
                    (0, jsx.jsx)("button", { type: "button", className: "mini-btn primary", onClick: () => void startInlineCamera(camFacing), children: "Start Camera" }),
                    (0, jsx.jsx)("button", { type: "button", className: "mini-btn", onClick: () => fileInputRef.current?.click(), children: "Upload QR Photo" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, jsx.jsxs)("div", {
          className: "scanner-controls",
          children: [
            camLive
              ? (0, jsx.jsx)("button", { type: "button", className: "mini-btn danger", onClick: stopInlineCamera, children: "Stop Cam" })
              : (0, jsx.jsx)("button", { type: "button", className: "mini-btn primary", onClick: () => void startInlineCamera(camFacing), children: "Start Cam" }),
            (0, jsx.jsx)("button", { type: "button", className: "mini-btn", onClick: flipInlineCamera, children: camFacing === "environment" ? "Front Cam" : "Back Cam" }),
            (0, jsx.jsx)("button", { type: "button", className: "mini-btn open-btn", onClick: () => fileInputRef.current?.click(), children: "Upload QR / Photo" }),
            (0, jsx.jsx)("input", {
              ref: fileInputRef,
              type: "file",
              accept: "image/*",
              hidden: true,
              onChange: (e) => {
                const f = e.target.files?.[0];
                if (f) void decodeImageFile(f);
                e.target.value = "";
              },
            }),
          ],
        }),
        (0, jsx.jsxs)("form", {
          className: "manual-scan-row",
          onSubmit: (e) => {
            e.preventDefault();
            if (!manualInput.trim()) return;
            const looksQr = /^(upi:|tez:|gpay:|paytmmp:|phonepe:|000201|WIFI:|BEGIN:VCARD|MATMSG:|smsto:|tel:|geo:)/i.test(manualInput.trim());
            void analyzeInlinePayload(looksQr ? "qr" : "link", manualInput);
          },
          children: [
            (0, jsx.jsx)("input", {
              type: "text",
              className: "search-input",
              placeholder: "Paste link, GPay / Paytm upi:// or Ctrl+V QR image...",
              value: manualInput,
              onChange: (e) => setManualInput(e.target.value),
            }),
            (0, jsx.jsx)("button", { type: "submit", className: "mini-btn primary", disabled: !manualInput.trim() || scanBusy, children: "Scan" }),
          ],
        }),
        !scanResult
          ? (0, jsx.jsxs)("div", {
              className: "empty-state",
              style: { padding: "14px 12px" },
              children: [
                (0, jsx.jsx)("h3", { children: "Ready inside extension" }),
                (0, jsx.jsx)("p", { children: "Hold any Web, Google Pay, or Paytm QR in front of the camera, upload/paste (Ctrl+V) a QR screenshot, or paste any URL above." }),
              ],
            })
          : (0, jsx.jsxs)("div", {
              className: `scanner-result-card ${scanResult.verdict}`,
              children: [
                (0, jsx.jsxs)("div", {
                  className: "card-top",
                  children: [
                    (0, jsx.jsxs)("div", {
                      className: "badges",
                      children: [
                        (0, jsx.jsx)("span", { className: `pill ${scanResult.source === "qr" ? "pill-qr" : "pill-link"}`, children: scanResult.source === "qr" ? "QR" : "Link" }),
                        (0, jsx.jsxs)("span", { className: `pill pill-${scanResult.verdict}`, children: [resVerdict, " · ", scanResult.score] }),
                        scanResult.repeatScamMatch?.matched && (0, jsx.jsx)("span", {
                          className: "pill pill-loop",
                          children: scanResult.repeatScamMatch.exactMatch
                            ? `Exact Repeat ×${scanResult.repeatScamMatch.previousEncounters || 1}`
                            : `${scanResult.repeatScamMatch.similarity}% Repeat`,
                        }),
                      ],
                    }),
                    (0, jsx.jsx)("span", { className: "card-time", children: scanResult.payload.label }),
                  ],
                }),
                (0, jsx.jsx)("div", { style: { fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "13px", color: "var(--ink)" }, children: scanResult.headline }),
                (0, jsx.jsxs)("div", {
                  className: "ml-bar-wrap",
                  children: [
                    (0, jsx.jsxs)("div", {
                      className: "ml-bar-meta",
                      children: [
                        (0, jsx.jsx)("span", { children: scanResult.mlAssessment?.modelVersion || MODEL_VERSION }),
                        (0, jsx.jsxs)("span", { children: ["Risk ", mlProb, "% · ", scanResult.mlAssessment?.confidence || 92, "% conf"] }),
                      ],
                    }),
                    (0, jsx.jsx)("div", {
                      className: "ml-bar-track",
                      children: (0, jsx.jsx)("div", { className: `ml-bar-fill ${scanResult.verdict}`, style: { width: `${mlProb}%` } }),
                    }),
                  ],
                }),
                scanResult.repeatScamMatch?.matched && (0, jsx.jsxs)("div", {
                  className: "exact-repeat-alert",
                  children: [
                    (0, jsx.jsx)("strong", {
                      children: scanResult.repeatScamMatch.exactMatch
                        ? `Previously Flagged Exact Repeat (Seen ${scanResult.repeatScamMatch.previousEncounters || 1}× Before)`
                        : `Looping ML Pattern Match (${scanResult.repeatScamMatch.similarity}%)`,
                    }),
                    scanResult.repeatScamMatch.explanation,
                  ],
                }),
                renderPayeeDetailsCard(scanResult),
                (0, jsx.jsx)("div", { className: "card-target", children: scanResult.resolvedUrl || scanResult.payload.url || scanResult.rawContent }),
                scanResult.simpleSummary && (0, jsx.jsxs)("div", {
                  className: "card-simple-summary",
                  children: [(0, jsx.jsx)("strong", { children: scanResult.summaryProvider === "nvidia_ai" ? "NVIDIA AI:" : "Simple:" }), " ", scanResult.simpleSummary],
                }),
                scanReasonsOpen && (0, jsx.jsx)("div", {
                  className: "card-reasons",
                  children: scanResult.reasons.map((r) =>
                    (0, jsx.jsxs)("div", { className: "reason-row", children: [(0, jsx.jsxs)("strong", { children: [r.title, ":"] }), " ", r.detail] }, r.code)
                  ),
                }),
                (0, jsx.jsxs)("div", {
                  className: "card-actions",
                  children: [
                    resOpenTarget && (0, jsx.jsx)("button", { type: "button", className: "mini-btn open-btn", onClick: () => openScannedLink(scanResult), children: "Open" }),
                    (0, jsx.jsx)("button", { type: "button", className: "mini-btn", onClick: () => setScanReasonsOpen((v) => !v), children: scanReasonsOpen ? "Hide Why" : "Why?" }),
                    (0, jsx.jsx)("button", { type: "button", className: "mini-btn", disabled: explainingId === scanResult.id, onClick: () => void explainScan(scanResult), children: explainingId === scanResult.id ? "..." : "AI Explain" }),
                    (0, jsx.jsx)("button", { type: "button", className: "mini-btn danger", onClick: () => void submitFeedback(scanResult, "confirmed_scam"), children: scanResult.userFeedback === "confirmed_scam" ? "Scam ✓" : "Flag Scam" }),
                    scanResult.verdict !== "safe" && (0, jsx.jsx)("button", { type: "button", className: "mini-btn safe", onClick: () => void submitFeedback(scanResult, "false_positive"), children: "Mark Safe" }),
                  ],
                }),
              ],
            }),
      ],
    });
  };

  return (0, jsx.jsxs)("div", {
    className: "popup-shell",
    children: [
      (0, jsx.jsxs)("header", {
        className: "popup-header",
        children: [
          (0, jsx.jsxs)("div", {
            className: "header-top",
            children: [
              (0, jsx.jsxs)("div", {
                className: "brand",
                children: [
                  (0, jsx.jsx)("img", { src: "icons/icon-48.png", alt: "TabScan" }),
                  (0, jsx.jsxs)("div", {
                    children: [
                      (0, jsx.jsx)("div", { className: "brand-name", children: "TabScan" }),
                      (0, jsx.jsx)("div", { className: "brand-sub", children: toast || (tab === "scanner" ? "Live camera & risk analysis" : "Silent logs · Alerts on risks") }),
                    ],
                  }),
                ],
              }),
              (0, jsx.jsxs)("div", {
                className: "header-actions",
                children: [
                  (0, jsx.jsx)("button", { type: "button", className: "rescan-btn camera-btn", onClick: openCameraScanner, title: "Open camera QR & risk analyzer inside this popup", children: tab === "scanner" ? "Cam View" : "Camera QR" }),
                  (0, jsx.jsx)("button", { type: "button", className: "rescan-btn", onClick: rescanActiveTab, title: "Re-scan active tab", children: "Rescan" }),
                  (0, jsx.jsx)("button", { type: "button", className: `status-pill ${settings.enabled ? "" : "paused"}`, onClick: () => updateSettings({ enabled: !settings.enabled }), children: settings.enabled ? "Active" : "Paused" }),
                ],
              }),
            ],
          }),
          (0, jsx.jsxs)("div", {
            className: "stats-grid",
            children: [
              (0, jsx.jsxs)("button", {
                type: "button",
                className: `stat-tile ${tab === "history" && verdictFilter === "all" && srcFilter === "all" ? "active" : ""}`,
                title: "Show all logged QR codes and links",
                onClick: () => selectStatFilter("all"),
                children: [(0, jsx.jsx)("div", { className: "stat-val", children: stats.total }), (0, jsx.jsx)("div", { className: "stat-label", children: "Logged" })],
              }),
              (0, jsx.jsxs)("button", {
                type: "button",
                className: `stat-tile ${tab === "history" && verdictFilter === "safe" ? "active" : ""}`,
                title: "Filter to Safe QR codes and links",
                onClick: () => selectStatFilter("safe"),
                children: [(0, jsx.jsx)("div", { className: "stat-val stat-safe", children: stats.safe }), (0, jsx.jsx)("div", { className: "stat-label", children: "Safe" })],
              }),
              (0, jsx.jsxs)("button", {
                type: "button",
                className: `stat-tile ${tab === "history" && verdictFilter === "caution" ? "active" : ""}`,
                title: "Filter to Suspicious QR codes and links",
                onClick: () => selectStatFilter("caution"),
                children: [(0, jsx.jsx)("div", { className: "stat-val stat-caution", children: stats.caution }), (0, jsx.jsx)("div", { className: "stat-label", children: "Suspicious" })],
              }),
              (0, jsx.jsxs)("button", {
                type: "button",
                className: `stat-tile ${tab === "history" && verdictFilter === "dangerous" ? "active" : ""}`,
                title: "Filter to Unsafe QR codes and links",
                onClick: () => selectStatFilter("dangerous"),
                children: [(0, jsx.jsx)("div", { className: "stat-val stat-danger", children: stats.dangerous }), (0, jsx.jsx)("div", { className: "stat-label", children: "Unsafe" })],
              }),
            ],
          }),
        ],
      }),
      (0, jsx.jsxs)("nav", {
        className: "tab-bar",
        children: [
          (0, jsx.jsx)("button", { type: "button", className: `tab-btn ${tab === "scanner" ? "active" : ""}`, onClick: () => setTab("scanner"), children: "Scanner" }),
          (0, jsx.jsxs)("button", { type: "button", className: `tab-btn ${tab === "history" ? "active" : ""}`, onClick: () => setTab("history"), children: ["History (", history.length, ")"] }),
          (0, jsx.jsx)("button", { type: "button", className: `tab-btn ${tab === "vault" ? "active" : ""}`, onClick: () => setTab("vault"), children: "Vault & Loop" }),
          (0, jsx.jsx)("button", { type: "button", className: `tab-btn ${tab === "settings" ? "active" : ""}`, onClick: () => setTab("settings"), children: "Settings" }),
        ],
      }),
      tab === "scanner"
        ? renderScannerTab()
        : tab === "history"
        ? (0, jsx.jsxs)(jsx.Fragment, {
            children: [
              (0, jsx.jsxs)("div", {
                className: "toolbar",
                children: [
                  (0, jsx.jsxs)("div", {
                    className: "ai-digest-bar",
                    children: [
                      (0, jsx.jsxs)("div", {
                        className: "ai-digest-top",
                        children: [
                          (0, jsx.jsx)("span", { className: "ai-digest-title", children: settings.nvidiaApiKey ? "NVIDIA AI Simple Summary" : "Simple Words Summary" }),
                          (0, jsx.jsx)("button", { type: "button", className: "mini-btn primary", disabled: history.length === 0 || digestBusy, onClick: () => void summarizeAll(), children: digestBusy ? "Summarizing..." : "Summarize All" }),
                        ],
                      }),
                      digest && (0, jsx.jsxs)("div", { className: "ai-digest-body", children: [(0, jsx.jsx)("strong", { children: digestProvider === "nvidia_ai" ? "NVIDIA AI:" : "Simple Overview:" }), " ", digest] }),
                    ],
                  }),
                  (0, jsx.jsx)("input", { type: "search", className: "search-input", placeholder: "Search QR codes, URLs, GPay / Paytm payees...", value: search, onChange: (e) => setSearch(e.target.value) }),
                  (0, jsx.jsxs)("div", {
                    className: "filter-row",
                    children: [
                      (0, jsx.jsx)("div", {
                        className: "chip-group",
                        children: ["all", "qr", "link"].map((k) =>
                          (0, jsx.jsx)("button", { type: "button", className: `chip ${srcFilter === k ? "active" : ""}`, onClick: () => setSrcFilter(k), children: k === "all" ? "All" : k === "qr" ? "QR" : "Links" }, k)
                        ),
                      }),
                      (0, jsx.jsx)("div", {
                        className: "chip-group",
                        children: ["all", "safe", "caution", "dangerous"].map((k) =>
                          (0, jsx.jsx)("button", { type: "button", className: `chip ${verdictFilter === k ? "active" : ""}`, onClick: () => setVerdictFilter(k), children: k === "all" ? "Any" : k === "safe" ? "Safe" : k === "caution" ? "Suspicious" : "Unsafe" }, k)
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              (0, jsx.jsx)("div", {
                className: "list-scroll",
                children:
                  filtered.length === 0
                    ? (0, jsx.jsxs)("div", {
                        className: "empty-state",
                        children: [
                          (0, jsx.jsx)("h3", { children: "No scans recorded yet" }),
                          (0, jsx.jsx)("p", { children: "Every QR code and link you encounter is automatically scanned and updated here. Open the Scanner tab above to use live camera or upload QR screenshots." }),
                        ],
                      })
                    : filtered.map((item) => {
                        const isOpen = expandedId === item.id;
                        const label = item.verdict === "safe" ? "Safe" : item.verdict === "caution" ? "Suspicious" : "Unsafe";
                        const openTarget = getOpenableUrl(item);
                        return (0, jsx.jsxs)(
                          "div",
                          {
                            className: `history-card ${item.verdict}`,
                            children: [
                              (0, jsx.jsxs)("div", {
                                className: "card-top",
                                children: [
                                  (0, jsx.jsxs)("div", {
                                    className: "badges",
                                    children: [
                                      (0, jsx.jsx)("span", { className: `pill ${item.source === "qr" ? "pill-qr" : "pill-link"}`, children: item.source === "qr" ? "QR" : "Link" }),
                                      (0, jsx.jsxs)("span", { className: `pill pill-${item.verdict}`, children: [label, " · ", item.score] }),
                                      item.repeatScamMatch?.matched && (0, jsx.jsx)("span", {
                                        className: "pill pill-loop",
                                        children: item.repeatScamMatch.exactMatch ? "Exact Repeat" : `${item.repeatScamMatch.similarity}% Repeat`,
                                      }),
                                    ],
                                  }),
                                  (0, jsx.jsxs)("span", { className: "card-time", children: [fmtAgo(item.lastSeenAt), item.scanCount > 1 ? ` · ×${item.scanCount}` : ""] }),
                                ],
                              }),
                              (0, jsx.jsx)("div", { className: "card-target", children: item.payload.url || item.payload.summary }),
                              renderPayeeDetailsCard(item),
                              (0, jsx.jsxs)("div", {
                                className: "card-meta",
                                children: [
                                  (0, jsx.jsx)("span", { children: item.payload.label }),
                                  (0, jsx.jsxs)("span", { children: ["on ", hostPreview(item.sourcePageUrl)] }),
                                ],
                              }),
                              item.simpleSummary && (0, jsx.jsxs)("div", {
                                className: "card-simple-summary",
                                children: [(0, jsx.jsx)("strong", { children: item.summaryProvider === "nvidia_ai" ? "NVIDIA AI:" : "Simple:" }), " ", item.simpleSummary],
                              }),
                              isOpen && (0, jsx.jsxs)("div", {
                                className: "card-reasons",
                                children: [
                                  item.mlAssessment && (0, jsx.jsxs)("div", {
                                    className: "reason-row",
                                    children: [(0, jsx.jsxs)("strong", { children: [item.mlAssessment.modelVersion, ":"] }), " ", item.mlAssessment.scamProbability, "% scam probability (", item.mlAssessment.confidence, "% confidence) — ", item.mlAssessment.featureSummary],
                                  }),
                                  item.repeatScamMatch?.matched && (0, jsx.jsxs)("div", {
                                    className: "reason-row repeat-row",
                                    children: [(0, jsx.jsx)("strong", { children: item.repeatScamMatch.exactMatch ? "Exact Repeat Match:" : "Looping Feedback Match:" }), " ", item.repeatScamMatch.explanation],
                                  }),
                                  item.resolvedUrl && item.resolvedUrl !== item.payload.url && (0, jsx.jsxs)("div", {
                                    className: "reason-row",
                                    children: [(0, jsx.jsx)("strong", { children: "Expanded Redirect:" }), " ", item.resolvedUrl],
                                  }),
                                  item.reasons.map((r) =>
                                    (0, jsx.jsxs)("div", { className: "reason-row", children: [(0, jsx.jsxs)("strong", { children: [r.title, ":"] }), " ", r.detail] }, r.code)
                                  ),
                                ],
                              }),
                              (0, jsx.jsxs)("div", {
                                className: "card-actions",
                                children: [
                                  (0, jsx.jsx)("button", {
                                    type: "button",
                                    className: "mini-btn open-btn",
                                    disabled: !openTarget,
                                    title: openTarget ? `Open ${openTarget} in a new browser tab` : "No web link inside this scan",
                                    onClick: () => openScannedLink(item),
                                    children: "Open",
                                  }),
                                  (0, jsx.jsx)("button", { type: "button", className: "mini-btn", onClick: () => setExpandedId(isOpen ? null : item.id), children: isOpen ? "Hide" : "Why?" }),
                                  (0, jsx.jsx)("button", { type: "button", className: "mini-btn", disabled: explainingId === item.id, onClick: () => void explainScan(item), title: "Explain this QR/link in simple words via NVIDIA AI", children: explainingId === item.id ? "..." : "AI Explain" }),
                                  (0, jsx.jsx)("button", { type: "button", className: "mini-btn", onClick: () => { navigator.clipboard?.writeText(item.rawContent).catch(() => {}); setCopiedId(item.id); setTimeout(() => setCopiedId(null), 1200); }, children: copiedId === item.id ? "Copied" : "Copy" }),
                                  (0, jsx.jsx)("button", { type: "button", className: "mini-btn danger", onClick: () => submitFeedback(item, "confirmed_scam"), title: "Teach TabScan to catch similar scams", children: item.userFeedback === "confirmed_scam" ? "Scam ✓" : "Flag Scam" }),
                                  item.verdict !== "safe" && (0, jsx.jsx)("button", { type: "button", className: "mini-btn safe", onClick: () => submitFeedback(item, "false_positive"), children: "Safe" }),
                                  (0, jsx.jsx)("button", { type: "button", className: "mini-btn", onClick: () => deleteItem(item.id), title: "Remove entry", children: "×" }),
                                ],
                              }),
                            ],
                          },
                          item.id
                        );
                      }),
              }),
              (0, jsx.jsxs)("footer", {
                className: "footer-bar",
                children: [
                  (0, jsx.jsxs)("div", {
                    className: "chip-group",
                    children: [
                      (0, jsx.jsx)("button", { type: "button", className: "mini-btn primary", disabled: history.length === 0, onClick: downloadZip, children: "Download ZIP" }),
                      (0, jsx.jsx)("button", { type: "button", className: "mini-btn", disabled: history.length === 0, onClick: downloadJson, children: "Save JSON Link" }),
                    ],
                  }),
                  (0, jsx.jsx)("button", { type: "button", className: "mini-btn danger", disabled: history.length === 0, onClick: clearHistory, children: "Clear" }),
                ],
              }),
            ],
          })
        : tab === "vault"
        ? (0, jsx.jsxs)("div", {
            className: "settings-pane",
            children: [
              (0, jsx.jsxs)("div", {
                className: "vault-card",
                children: [
                  (0, jsx.jsxs)("div", {
                    className: "vault-head",
                    children: [
                      (0, jsx.jsxs)("div", {
                        children: [
                          (0, jsx.jsx)("div", { className: "setting-title", children: "Local Storage & 500 MB Fallback" }),
                          (0, jsx.jsx)("div", { className: "setting-desc", children: storageStatus.mode === "host_synced" ? `Host disk synced (${storageStatus.lastHostFileName})` : "500 MB local extension fallback vault active" }),
                        ],
                      }),
                      (0, jsx.jsx)("span", { className: "pill pill-safe", children: storageStatus.mode === "host_synced" ? "Host + 500MB" : "500 MB Cap" }),
                    ],
                  }),
                  (0, jsx.jsx)("div", { className: "quota-track", children: (0, jsx.jsx)("div", { className: "quota-fill", style: { width: `${Math.max(2, quotaPct)}%` } }) }),
                  (0, jsx.jsxs)("div", {
                    className: "quota-meta",
                    children: [
                      (0, jsx.jsxs)("span", { children: ["Used: ", fmtBytes(storageStatus.usedBytes)] }),
                      (0, jsx.jsx)("span", { children: "Fallback Limit: 500 MB" }),
                    ],
                  }),
                  (0, jsx.jsxs)("div", {
                    className: "vault-actions",
                    children: [
                      (0, jsx.jsx)("button", { type: "button", className: "vault-btn primary", onClick: downloadZip, children: "Download Local Vault (.ZIP)" }),
                      (0, jsx.jsx)("button", { type: "button", className: "vault-btn", onClick: downloadJson, children: "Download Scan Data Link (.JSON)" }),
                      (0, jsx.jsx)("button", { type: "button", className: "vault-btn", onClick: pickHostFolder, children: "Choose Folder on Host Computer" }),
                    ],
                  }),
                ],
              }),
              (0, jsx.jsxs)("div", {
                className: "vault-card",
                children: [
                  (0, jsx.jsxs)("div", {
                    className: "vault-head",
                    children: [
                      (0, jsx.jsxs)("div", {
                        children: [
                          (0, jsx.jsxs)("div", { className: "setting-title", children: ["Continuous Looping ML Model (", storageStatus.scamPatternsLearned, ")"] }),
                          (0, jsx.jsx)("div", { className: "setting-desc", children: "Automatically learns exact targets and scam structures from every QR code & link you scan and flags repeats immediately." }),
                        ],
                      }),
                      (0, jsx.jsx)("span", { className: "pill pill-loop", children: "Live Loop" }),
                    ],
                  }),
                  (0, jsx.jsxs)("div", {
                    className: "quota-meta",
                    children: [
                      (0, jsx.jsxs)("span", { children: ["Observed: ", mlStats.totalObserved, " · Indexed Targets: ", mlStats.seenTargetsCount || 0] }),
                      (0, jsx.jsxs)("span", { children: ["Last: ", fmtAgo(mlStats.lastLearnedAt)] }),
                    ],
                  }),
                  patterns.filter((p) => p.feedbackState !== "false_positive").length === 0
                    ? (0, jsx.jsx)("div", { className: "setting-desc", children: "No threat fingerprints saved yet. Every QR and link you surf continuously updates the adaptive model; suspicious or flagged items appear here." })
                    : (0, jsx.jsx)("div", {
                        className: "pattern-list",
                        children: patterns
                          .filter((p) => p.feedbackState !== "false_positive")
                          .slice(0, 6)
                          .map((p) =>
                            (0, jsx.jsxs)(
                              "div",
                              {
                                className: "pattern-row",
                                children: [
                                  (0, jsx.jsxs)("div", {
                                    children: [
                                      (0, jsx.jsx)("div", { className: "pattern-title", children: p.lureArchetype }),
                                      (0, jsx.jsx)("div", { className: "pattern-sub", children: p.sampleTarget }),
                                    ],
                                  }),
                                  (0, jsx.jsxs)("span", { className: "pill pill-loop", children: ["×", p.encounters, p.feedbackState === "confirmed_scam" ? " · Verified" : ""] }),
                                ],
                              },
                              p.id
                            )
                          ),
                      }),
                ],
              }),
            ],
          })
        : (0, jsx.jsxs)("div", {
            className: "settings-pane",
            children: [
              (0, jsx.jsxs)("div", {
                className: "vault-card",
                children: [
                  (0, jsx.jsxs)("div", {
                    className: "vault-head",
                    children: [
                      (0, jsx.jsxs)("div", {
                        children: [
                          (0, jsx.jsx)("div", { className: "setting-title", children: "NVIDIA AI Plain-English Summarizer" }),
                          (0, jsx.jsx)("div", { className: "setting-desc", children: "Your NVIDIA NIM API key is pre-attached locally (or proxied via Vercel). You can also switch models or paste a custom override key." }),
                        ],
                      }),
                      (0, jsx.jsx)("span", { className: "pill pill-safe", children: settings.nvidiaApiKey ? "Key Attached" : "Cloud Ready" }),
                    ],
                  }),
                  (0, jsx.jsxs)("div", {
                    className: "allowlist-input-row",
                    children: [
                      (0, jsx.jsx)("input", { type: "password", className: "search-input", placeholder: "nvapi-xxxxxxxxxxxxxxxxxxxx", value: apiKeyInput, onChange: (e) => setApiKeyInput(e.target.value) }),
                      (0, jsx.jsx)("button", { type: "button", className: "mini-btn primary", onClick: () => void saveApiKey(), children: "Save" }),
                    ],
                  }),
                  (0, jsx.jsxs)("div", {
                    className: "allowlist-input-row",
                    children: [
                      (0, jsx.jsx)("select", {
                        className: "search-input",
                        value: settings.nvidiaModel,
                        onChange: (e) => void updateSettings({ nvidiaModel: e.target.value }),
                        children: NVIDIA_MODELS.map((m) => (0, jsx.jsx)("option", { value: m.id, children: m.label }, m.id)),
                      }),
                      (0, jsx.jsx)("button", { type: "button", className: "mini-btn", disabled: testingApi, onClick: () => void testApiKey(), children: testingApi ? "Testing..." : "Test" }),
                    ],
                  }),
                ],
              }),
              (0, jsx.jsxs)("div", {
                className: "vault-card",
                children: [
                  (0, jsx.jsxs)("div", {
                    className: "vault-head",
                    children: [
                      (0, jsx.jsxs)("div", {
                        children: [
                          (0, jsx.jsx)("div", { className: "setting-title", children: "Trusted Sites (Zero-Alert Allowlist)" }),
                          (0, jsx.jsx)("div", { className: "setting-desc", children: "TabScan ML v3.0 automatically trusts major verified sites (GitHub, Google, etc.). Add any custom domains you trust here." }),
                        ],
                      }),
                      (0, jsx.jsx)("span", { className: "pill pill-safe", children: "ML v3.0" }),
                    ],
                  }),
                  (0, jsx.jsxs)("div", {
                    className: "allowlist-input-row",
                    children: [
                      (0, jsx.jsx)("input", {
                        type: "text",
                        className: "search-input",
                        placeholder: "e.g. intranet.company.com",
                        value: domainInput,
                        onChange: (e) => setDomainInput(e.target.value),
                        onKeyDown: (e) => { if (e.key === "Enter") addTrustedDomain(); },
                      }),
                      (0, jsx.jsx)("button", { type: "button", className: "mini-btn primary", onClick: () => void addTrustedDomain(), children: "Trust" }),
                    ],
                  }),
                  settings.allowlistDomains.length > 0 && (0, jsx.jsx)("div", {
                    className: "allowlist-chips",
                    children: settings.allowlistDomains.map((d) =>
                      (0, jsx.jsxs)(
                        "span",
                        {
                          className: "allowlist-chip",
                          children: [d, (0, jsx.jsx)("button", { type: "button", "aria-label": `Remove ${d}`, onClick: () => void removeTrustedDomain(d), children: "×" })],
                        },
                        d
                      )
                    ),
                  }),
                ],
              }),
              [
                { key: "alertOnlyOnUnsafeOrSuspicious", title: "Pop up ONLY on Suspicious & Unsafe", desc: "Safe QR codes and safe links always update silently in your history without popping up on screen." },
                { key: "enableFeedbackLoop", title: "Continuous looping ML feedback model", desc: "Learn automatically from every QR code and link while surfing and detect repeat scam targets & structures." },
                { key: "enableNvidiaSummary", title: "Auto-summarize QR codes & risks with NVIDIA AI", desc: "Automatically explain decoded QR codes and suspicious/unsafe links in simple words when an NVIDIA key is saved." },
                { key: "autoScanQr", title: "Auto-scan QR codes on screen", desc: "Decode every visible QR code (IMG, Canvas, SVG) and log it into local storage automatically." },
                { key: "autoScanLinks", title: "Auto-scan links on screen", desc: "Continuously inspect visible links and pop up immediately if phishing or spoofing is found." },
                { key: "inspectLinksOnHover", title: "Silent link inspection on hover", desc: "Inspect hovered links quietly and alert only when suspicious or unsafe." },
                { key: "unshortenLinks", title: "Auto-expand shortened URLs", desc: "Resolve bit.ly, tinyurl, and redirect hops in the background before scoring." },
                { key: "liveThreatFeed", title: "Live malware feed lookup (URLhaus)", desc: "Check detected URLs against abuse.ch live malware intelligence." },
                { key: "autoHostBackupOnRisk", title: "Auto-save ZIP snapshot to host on unsafe scam", desc: "Automatically download an updated vault ZIP to your host Downloads/TabScan folder when an unsafe scam is caught." },
              ].map((cfg) =>
                (0, jsx.jsxs)(
                  "div",
                  {
                    className: "setting-row",
                    children: [
                      (0, jsx.jsxs)("div", {
                        children: [
                          (0, jsx.jsx)("div", { className: "setting-title", children: cfg.title }),
                          (0, jsx.jsx)("div", { className: "setting-desc", children: cfg.desc }),
                        ],
                      }),
                      (0, jsx.jsx)("button", {
                        type: "button",
                        className: `toggle ${settings[cfg.key] ? "on" : ""}`,
                        "aria-label": cfg.title,
                        onClick: () => updateSettings({ [cfg.key]: !settings[cfg.key] }),
                      }),
                    ],
                  },
                  cfg.key
                )
              ),
            ],
          }),
    ],
  });
}

const rootWrapper = ua(En(), 1);
const rootEl = document.getElementById("root");
if (rootEl) {
  (0, cy.createRoot)(rootEl).render((0, rootWrapper.jsx)(uy.default.StrictMode, { children: (0, rootWrapper.jsx)(TabScanPopup, {}) }));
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
