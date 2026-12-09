(function(Te,i){typeof exports=="object"&&typeof module<"u"?i(exports,require("react/jsx-runtime"),require("react"),require("react-dom")):typeof define=="function"&&define.amd?define(["exports","react/jsx-runtime","react","react-dom"],i):(Te=typeof globalThis<"u"?globalThis:Te||self,i(Te["react-scheduler"]={},Te["react/jsx-runtime"],Te.React,Te.ReactDOM))})(this,function(Te,i,p,zo){"use strict";var Bd=Object.defineProperty;var Wd=(Te,i,p)=>i in Te?Bd(Te,i,{enumerable:!0,configurable:!0,writable:!0,value:p}):Te[i]=p;var Fo=(Te,i,p)=>(Wd(Te,typeof i!="symbol"?i+"":i,p),p);function Ho(e){const r=Object.create(null,{[Symbol.toStringTag]:{value:"Module"}});if(e){for(const t in e)if(t!=="default"){const n=Object.getOwnPropertyDescriptor(e,t);Object.defineProperty(r,t,n.get?n:{enumerable:!0,get:()=>e[t]})}}return r.default=e,Object.freeze(r)}const re=Ho(p);var _e=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},It={},Bo={get exports(){return It},set exports(e){It=e}},me={};/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tr;function Wo(){if(tr)return me;tr=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),a=Symbol.for("react.context"),l=Symbol.for("react.server_context"),d=Symbol.for("react.forward_ref"),c=Symbol.for("react.suspense"),f=Symbol.for("react.suspense_list"),u=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),k=Symbol.for("react.offscreen"),x;x=Symbol.for("react.module.reference");function b(m){if(typeof m=="object"&&m!==null){var O=m.$$typeof;switch(O){case e:switch(m=m.type,m){case t:case o:case n:case c:case f:return m;default:switch(m=m&&m.$$typeof,m){case l:case a:case d:case v:case u:case s:return m;default:return O}}case r:return O}}}return me.ContextConsumer=a,me.ContextProvider=s,me.Element=e,me.ForwardRef=d,me.Fragment=t,me.Lazy=v,me.Memo=u,me.Portal=r,me.Profiler=o,me.StrictMode=n,me.Suspense=c,me.SuspenseList=f,me.isAsyncMode=function(){return!1},me.isConcurrentMode=function(){return!1},me.isContextConsumer=function(m){return b(m)===a},me.isContextProvider=function(m){return b(m)===s},me.isElement=function(m){return typeof m=="object"&&m!==null&&m.$$typeof===e},me.isForwardRef=function(m){return b(m)===d},me.isFragment=function(m){return b(m)===t},me.isLazy=function(m){return b(m)===v},me.isMemo=function(m){return b(m)===u},me.isPortal=function(m){return b(m)===r},me.isProfiler=function(m){return b(m)===o},me.isStrictMode=function(m){return b(m)===n},me.isSuspense=function(m){return b(m)===c},me.isSuspenseList=function(m){return b(m)===f},me.isValidElementType=function(m){return typeof m=="string"||typeof m=="function"||m===t||m===o||m===n||m===c||m===f||m===k||typeof m=="object"&&m!==null&&(m.$$typeof===v||m.$$typeof===u||m.$$typeof===s||m.$$typeof===a||m.$$typeof===d||m.$$typeof===x||m.getModuleId!==void 0)},me.typeOf=b,me}var ye={};/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nr;function jo(){return nr||(nr=1,process.env.NODE_ENV!=="production"&&function(){var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),a=Symbol.for("react.context"),l=Symbol.for("react.server_context"),d=Symbol.for("react.forward_ref"),c=Symbol.for("react.suspense"),f=Symbol.for("react.suspense_list"),u=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),k=Symbol.for("react.offscreen"),x=!1,b=!1,m=!1,O=!1,K=!1,z;z=Symbol.for("react.module.reference");function V(_){return!!(typeof _=="string"||typeof _=="function"||_===t||_===o||K||_===n||_===c||_===f||O||_===k||x||b||m||typeof _=="object"&&_!==null&&(_.$$typeof===v||_.$$typeof===u||_.$$typeof===s||_.$$typeof===a||_.$$typeof===d||_.$$typeof===z||_.getModuleId!==void 0))}function S(_){if(typeof _=="object"&&_!==null){var q=_.$$typeof;switch(q){case e:var te=_.type;switch(te){case t:case o:case n:case c:case f:return te;default:var J=te&&te.$$typeof;switch(J){case l:case a:case d:case v:case u:case s:return J;default:return q}}case r:return q}}}var g=a,h=s,E=e,M=d,C=t,H=v,B=u,A=r,I=o,P=n,Z=c,L=f,$=!1,Y=!1;function Q(_){return $||($=!0,console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")),!1}function oe(_){return Y||(Y=!0,console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")),!1}function W(_){return S(_)===a}function F(_){return S(_)===s}function N(_){return typeof _=="object"&&_!==null&&_.$$typeof===e}function ne(_){return S(_)===d}function D(_){return S(_)===t}function U(_){return S(_)===v}function T(_){return S(_)===u}function ee(_){return S(_)===r}function G(_){return S(_)===o}function j(_){return S(_)===n}function y(_){return S(_)===c}function X(_){return S(_)===f}ye.ContextConsumer=g,ye.ContextProvider=h,ye.Element=E,ye.ForwardRef=M,ye.Fragment=C,ye.Lazy=H,ye.Memo=B,ye.Portal=A,ye.Profiler=I,ye.StrictMode=P,ye.Suspense=Z,ye.SuspenseList=L,ye.isAsyncMode=Q,ye.isConcurrentMode=oe,ye.isContextConsumer=W,ye.isContextProvider=F,ye.isElement=N,ye.isForwardRef=ne,ye.isFragment=D,ye.isLazy=U,ye.isMemo=T,ye.isPortal=ee,ye.isProfiler=G,ye.isStrictMode=j,ye.isSuspense=y,ye.isSuspenseList=X,ye.isValidElementType=V,ye.typeOf=S}()),ye}(function(e){process.env.NODE_ENV==="production"?e.exports=Wo():e.exports=jo()})(Bo);function Zo(e){function r(W,F,N,ne,D){for(var U=0,T=0,ee=0,G=0,j,y,X=0,_=0,q,te=q=j=0,J=0,ae=0,fe=0,ce=0,pe=N.length,ke=pe-1,be,se="",ue="",Ie="",Ze="",Le;J<pe;){if(y=N.charCodeAt(J),J===ke&&T+G+ee+U!==0&&(T!==0&&(y=T===47?10:47),G=ee=U=0,pe++,ke++),T+G+ee+U===0){if(J===ke&&(0<ae&&(se=se.replace(v,"")),0<se.trim().length)){switch(y){case 32:case 9:case 59:case 13:case 10:break;default:se+=N.charAt(J)}y=59}switch(y){case 123:for(se=se.trim(),j=se.charCodeAt(0),q=1,ce=++J;J<pe;){switch(y=N.charCodeAt(J)){case 123:q++;break;case 125:q--;break;case 47:switch(y=N.charCodeAt(J+1)){case 42:case 47:e:{for(te=J+1;te<ke;++te)switch(N.charCodeAt(te)){case 47:if(y===42&&N.charCodeAt(te-1)===42&&J+2!==te){J=te+1;break e}break;case 10:if(y===47){J=te+1;break e}}J=te}}break;case 91:y++;case 40:y++;case 34:case 39:for(;J++<ke&&N.charCodeAt(J)!==y;);}if(q===0)break;J++}switch(q=N.substring(ce,J),j===0&&(j=(se=se.replace(u,"").trim()).charCodeAt(0)),j){case 64:switch(0<ae&&(se=se.replace(v,"")),y=se.charCodeAt(1),y){case 100:case 109:case 115:case 45:ae=F;break;default:ae=Z}if(q=r(F,ae,q,y,D+1),ce=q.length,0<$&&(ae=t(Z,se,fe),Le=l(3,q,ae,F,A,B,ce,y,D,ne),se=ae.join(""),Le!==void 0&&(ce=(q=Le.trim()).length)===0&&(y=0,q="")),0<ce)switch(y){case 115:se=se.replace(g,a);case 100:case 109:case 45:q=se+"{"+q+"}";break;case 107:se=se.replace(K,"$1 $2"),q=se+"{"+q+"}",q=P===1||P===2&&s("@"+q,3)?"@-webkit-"+q+"@"+q:"@"+q;break;default:q=se+q,ne===112&&(q=(ue+=q,""))}else q="";break;default:q=r(F,t(F,se,fe),q,ne,D+1)}Ie+=q,q=fe=ae=te=j=0,se="",y=N.charCodeAt(++J);break;case 125:case 59:if(se=(0<ae?se.replace(v,""):se).trim(),1<(ce=se.length))switch(te===0&&(j=se.charCodeAt(0),j===45||96<j&&123>j)&&(ce=(se=se.replace(" ",":")).length),0<$&&(Le=l(1,se,F,W,A,B,ue.length,ne,D,ne))!==void 0&&(ce=(se=Le.trim()).length)===0&&(se="\0\0"),j=se.charCodeAt(0),y=se.charCodeAt(1),j){case 0:break;case 64:if(y===105||y===99){Ze+=se+N.charAt(J);break}default:se.charCodeAt(ce-1)!==58&&(ue+=o(se,j,y,se.charCodeAt(2)))}fe=ae=te=j=0,se="",y=N.charCodeAt(++J)}}switch(y){case 13:case 10:T===47?T=0:1+j===0&&ne!==107&&0<se.length&&(ae=1,se+="\0"),0<$*Q&&l(0,se,F,W,A,B,ue.length,ne,D,ne),B=1,A++;break;case 59:case 125:if(T+G+ee+U===0){B++;break}default:switch(B++,be=N.charAt(J),y){case 9:case 32:if(G+U+T===0)switch(X){case 44:case 58:case 9:case 32:be="";break;default:y!==32&&(be=" ")}break;case 0:be="\\0";break;case 12:be="\\f";break;case 11:be="\\v";break;case 38:G+T+U===0&&(ae=fe=1,be="\f"+be);break;case 108:if(G+T+U+I===0&&0<te)switch(J-te){case 2:X===112&&N.charCodeAt(J-3)===58&&(I=X);case 8:_===111&&(I=_)}break;case 58:G+T+U===0&&(te=J);break;case 44:T+ee+G+U===0&&(ae=1,be+="\r");break;case 34:case 39:T===0&&(G=G===y?0:G===0?y:G);break;case 91:G+T+ee===0&&U++;break;case 93:G+T+ee===0&&U--;break;case 41:G+T+U===0&&ee--;break;case 40:if(G+T+U===0){if(j===0)switch(2*X+3*_){case 533:break;default:j=1}ee++}break;case 64:T+ee+G+U+te+q===0&&(q=1);break;case 42:case 47:if(!(0<G+U+ee))switch(T){case 0:switch(2*y+3*N.charCodeAt(J+1)){case 235:T=47;break;case 220:ce=J,T=42}break;case 42:y===47&&X===42&&ce+2!==J&&(N.charCodeAt(ce+2)===33&&(ue+=N.substring(ce,J+1)),be="",T=0)}}T===0&&(se+=be)}_=X,X=y,J++}if(ce=ue.length,0<ce){if(ae=F,0<$&&(Le=l(2,ue,ae,W,A,B,ce,ne,D,ne),Le!==void 0&&(ue=Le).length===0))return Ze+ue+Ie;if(ue=ae.join(",")+"{"+ue+"}",P*I!==0){switch(P!==2||s(ue,2)||(I=0),I){case 111:ue=ue.replace(V,":-moz-$1")+ue;break;case 112:ue=ue.replace(z,"::-webkit-input-$1")+ue.replace(z,"::-moz-$1")+ue.replace(z,":-ms-input-$1")+ue}I=0}}return Ze+ue+Ie}function t(W,F,N){var ne=F.trim().split(m);F=ne;var D=ne.length,U=W.length;switch(U){case 0:case 1:var T=0;for(W=U===0?"":W[0]+" ";T<D;++T)F[T]=n(W,F[T],N).trim();break;default:var ee=T=0;for(F=[];T<D;++T)for(var G=0;G<U;++G)F[ee++]=n(W[G]+" ",ne[T],N).trim()}return F}function n(W,F,N){var ne=F.charCodeAt(0);switch(33>ne&&(ne=(F=F.trim()).charCodeAt(0)),ne){case 38:return F.replace(O,"$1"+W.trim());case 58:return W.trim()+F.replace(O,"$1"+W.trim());default:if(0<1*N&&0<F.indexOf("\f"))return F.replace(O,(W.charCodeAt(0)===58?"":"$1")+W.trim())}return W+F}function o(W,F,N,ne){var D=W+";",U=2*F+3*N+4*ne;if(U===944){W=D.indexOf(":",9)+1;var T=D.substring(W,D.length-1).trim();return T=D.substring(0,W).trim()+T+";",P===1||P===2&&s(T,1)?"-webkit-"+T+T:T}if(P===0||P===2&&!s(D,1))return D;switch(U){case 1015:return D.charCodeAt(10)===97?"-webkit-"+D+D:D;case 951:return D.charCodeAt(3)===116?"-webkit-"+D+D:D;case 963:return D.charCodeAt(5)===110?"-webkit-"+D+D:D;case 1009:if(D.charCodeAt(4)!==100)break;case 969:case 942:return"-webkit-"+D+D;case 978:return"-webkit-"+D+"-moz-"+D+D;case 1019:case 983:return"-webkit-"+D+"-moz-"+D+"-ms-"+D+D;case 883:if(D.charCodeAt(8)===45)return"-webkit-"+D+D;if(0<D.indexOf("image-set(",11))return D.replace(H,"$1-webkit-$2")+D;break;case 932:if(D.charCodeAt(4)===45)switch(D.charCodeAt(5)){case 103:return"-webkit-box-"+D.replace("-grow","")+"-webkit-"+D+"-ms-"+D.replace("grow","positive")+D;case 115:return"-webkit-"+D+"-ms-"+D.replace("shrink","negative")+D;case 98:return"-webkit-"+D+"-ms-"+D.replace("basis","preferred-size")+D}return"-webkit-"+D+"-ms-"+D+D;case 964:return"-webkit-"+D+"-ms-flex-"+D+D;case 1023:if(D.charCodeAt(8)!==99)break;return T=D.substring(D.indexOf(":",15)).replace("flex-","").replace("space-between","justify"),"-webkit-box-pack"+T+"-webkit-"+D+"-ms-flex-pack"+T+D;case 1005:return x.test(D)?D.replace(k,":-webkit-")+D.replace(k,":-moz-")+D:D;case 1e3:switch(T=D.substring(13).trim(),F=T.indexOf("-")+1,T.charCodeAt(0)+T.charCodeAt(F)){case 226:T=D.replace(S,"tb");break;case 232:T=D.replace(S,"tb-rl");break;case 220:T=D.replace(S,"lr");break;default:return D}return"-webkit-"+D+"-ms-"+T+D;case 1017:if(D.indexOf("sticky",9)===-1)break;case 975:switch(F=(D=W).length-10,T=(D.charCodeAt(F)===33?D.substring(0,F):D).substring(W.indexOf(":",7)+1).trim(),U=T.charCodeAt(0)+(T.charCodeAt(7)|0)){case 203:if(111>T.charCodeAt(8))break;case 115:D=D.replace(T,"-webkit-"+T)+";"+D;break;case 207:case 102:D=D.replace(T,"-webkit-"+(102<U?"inline-":"")+"box")+";"+D.replace(T,"-webkit-"+T)+";"+D.replace(T,"-ms-"+T+"box")+";"+D}return D+";";case 938:if(D.charCodeAt(5)===45)switch(D.charCodeAt(6)){case 105:return T=D.replace("-items",""),"-webkit-"+D+"-webkit-box-"+T+"-ms-flex-"+T+D;case 115:return"-webkit-"+D+"-ms-flex-item-"+D.replace(E,"")+D;default:return"-webkit-"+D+"-ms-flex-line-pack"+D.replace("align-content","").replace(E,"")+D}break;case 973:case 989:if(D.charCodeAt(3)!==45||D.charCodeAt(4)===122)break;case 931:case 953:if(C.test(W)===!0)return(T=W.substring(W.indexOf(":")+1)).charCodeAt(0)===115?o(W.replace("stretch","fill-available"),F,N,ne).replace(":fill-available",":stretch"):D.replace(T,"-webkit-"+T)+D.replace(T,"-moz-"+T.replace("fill-",""))+D;break;case 962:if(D="-webkit-"+D+(D.charCodeAt(5)===102?"-ms-"+D:"")+D,N+ne===211&&D.charCodeAt(13)===105&&0<D.indexOf("transform",10))return D.substring(0,D.indexOf(";",27)+1).replace(b,"$1-webkit-$2")+D}return D}function s(W,F){var N=W.indexOf(F===1?":":"{"),ne=W.substring(0,F!==3?N:10);return N=W.substring(N+1,W.length-1),Y(F!==2?ne:ne.replace(M,"$1"),N,F)}function a(W,F){var N=o(F,F.charCodeAt(0),F.charCodeAt(1),F.charCodeAt(2));return N!==F+";"?N.replace(h," or ($1)").substring(4):"("+F+")"}function l(W,F,N,ne,D,U,T,ee,G,j){for(var y=0,X=F,_;y<$;++y)switch(_=L[y].call(f,W,X,N,ne,D,U,T,ee,G,j)){case void 0:case!1:case!0:case null:break;default:X=_}if(X!==F)return X}function d(W){switch(W){case void 0:case null:$=L.length=0;break;default:if(typeof W=="function")L[$++]=W;else if(typeof W=="object")for(var F=0,N=W.length;F<N;++F)d(W[F]);else Q=!!W|0}return d}function c(W){return W=W.prefix,W!==void 0&&(Y=null,W?typeof W!="function"?P=1:(P=2,Y=W):P=0),c}function f(W,F){var N=W;if(33>N.charCodeAt(0)&&(N=N.trim()),oe=N,N=[oe],0<$){var ne=l(-1,F,N,N,A,B,0,0,0,0);ne!==void 0&&typeof ne=="string"&&(F=ne)}var D=r(Z,N,F,0,0);return 0<$&&(ne=l(-2,D,N,N,A,B,D.length,0,0,0),ne!==void 0&&(D=ne)),oe="",I=0,B=A=1,D}var u=/^\0+/g,v=/[\0\r\f]/g,k=/: */g,x=/zoo|gra/,b=/([,: ])(transform)/g,m=/,\r+?/g,O=/([\t\r\n ])*\f?&/g,K=/@(k\w+)\s*(\S*)\s*/,z=/::(place)/g,V=/:(read-only)/g,S=/[svh]\w+-[tblr]{2}/,g=/\(\s*(.*)\s*\)/g,h=/([\s\S]*?);/g,E=/-self|flex-/g,M=/[^]*?(:[rp][el]a[\w-]+)[^]*/,C=/stretch|:\s*\w+\-(?:conte|avail)/,H=/([^-])(image-set\()/,B=1,A=1,I=0,P=1,Z=[],L=[],$=0,Y=null,Q=0,oe="";return f.use=d,f.set=c,e!==void 0&&c(e),f}var Vo={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Go(e){var r=Object.create(null);return function(t){return r[t]===void 0&&(r[t]=e(t)),r[t]}}var Uo=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,rr=Go(function(e){return Uo.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91}),dn={},Xo={get exports(){return dn},set exports(e){dn=e}},ve={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var or;function Ko(){if(or)return ve;or=1;var e=typeof Symbol=="function"&&Symbol.for,r=e?Symbol.for("react.element"):60103,t=e?Symbol.for("react.portal"):60106,n=e?Symbol.for("react.fragment"):60107,o=e?Symbol.for("react.strict_mode"):60108,s=e?Symbol.for("react.profiler"):60114,a=e?Symbol.for("react.provider"):60109,l=e?Symbol.for("react.context"):60110,d=e?Symbol.for("react.async_mode"):60111,c=e?Symbol.for("react.concurrent_mode"):60111,f=e?Symbol.for("react.forward_ref"):60112,u=e?Symbol.for("react.suspense"):60113,v=e?Symbol.for("react.suspense_list"):60120,k=e?Symbol.for("react.memo"):60115,x=e?Symbol.for("react.lazy"):60116,b=e?Symbol.for("react.block"):60121,m=e?Symbol.for("react.fundamental"):60117,O=e?Symbol.for("react.responder"):60118,K=e?Symbol.for("react.scope"):60119;function z(S){if(typeof S=="object"&&S!==null){var g=S.$$typeof;switch(g){case r:switch(S=S.type,S){case d:case c:case n:case s:case o:case u:return S;default:switch(S=S&&S.$$typeof,S){case l:case f:case x:case k:case a:return S;default:return g}}case t:return g}}}function V(S){return z(S)===c}return ve.AsyncMode=d,ve.ConcurrentMode=c,ve.ContextConsumer=l,ve.ContextProvider=a,ve.Element=r,ve.ForwardRef=f,ve.Fragment=n,ve.Lazy=x,ve.Memo=k,ve.Portal=t,ve.Profiler=s,ve.StrictMode=o,ve.Suspense=u,ve.isAsyncMode=function(S){return V(S)||z(S)===d},ve.isConcurrentMode=V,ve.isContextConsumer=function(S){return z(S)===l},ve.isContextProvider=function(S){return z(S)===a},ve.isElement=function(S){return typeof S=="object"&&S!==null&&S.$$typeof===r},ve.isForwardRef=function(S){return z(S)===f},ve.isFragment=function(S){return z(S)===n},ve.isLazy=function(S){return z(S)===x},ve.isMemo=function(S){return z(S)===k},ve.isPortal=function(S){return z(S)===t},ve.isProfiler=function(S){return z(S)===s},ve.isStrictMode=function(S){return z(S)===o},ve.isSuspense=function(S){return z(S)===u},ve.isValidElementType=function(S){return typeof S=="string"||typeof S=="function"||S===n||S===c||S===s||S===o||S===u||S===v||typeof S=="object"&&S!==null&&(S.$$typeof===x||S.$$typeof===k||S.$$typeof===a||S.$$typeof===l||S.$$typeof===f||S.$$typeof===m||S.$$typeof===O||S.$$typeof===K||S.$$typeof===b)},ve.typeOf=z,ve}var xe={};/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sr;function Jo(){return sr||(sr=1,process.env.NODE_ENV!=="production"&&function(){var e=typeof Symbol=="function"&&Symbol.for,r=e?Symbol.for("react.element"):60103,t=e?Symbol.for("react.portal"):60106,n=e?Symbol.for("react.fragment"):60107,o=e?Symbol.for("react.strict_mode"):60108,s=e?Symbol.for("react.profiler"):60114,a=e?Symbol.for("react.provider"):60109,l=e?Symbol.for("react.context"):60110,d=e?Symbol.for("react.async_mode"):60111,c=e?Symbol.for("react.concurrent_mode"):60111,f=e?Symbol.for("react.forward_ref"):60112,u=e?Symbol.for("react.suspense"):60113,v=e?Symbol.for("react.suspense_list"):60120,k=e?Symbol.for("react.memo"):60115,x=e?Symbol.for("react.lazy"):60116,b=e?Symbol.for("react.block"):60121,m=e?Symbol.for("react.fundamental"):60117,O=e?Symbol.for("react.responder"):60118,K=e?Symbol.for("react.scope"):60119;function z(y){return typeof y=="string"||typeof y=="function"||y===n||y===c||y===s||y===o||y===u||y===v||typeof y=="object"&&y!==null&&(y.$$typeof===x||y.$$typeof===k||y.$$typeof===a||y.$$typeof===l||y.$$typeof===f||y.$$typeof===m||y.$$typeof===O||y.$$typeof===K||y.$$typeof===b)}function V(y){if(typeof y=="object"&&y!==null){var X=y.$$typeof;switch(X){case r:var _=y.type;switch(_){case d:case c:case n:case s:case o:case u:return _;default:var q=_&&_.$$typeof;switch(q){case l:case f:case x:case k:case a:return q;default:return X}}case t:return X}}}var S=d,g=c,h=l,E=a,M=r,C=f,H=n,B=x,A=k,I=t,P=s,Z=o,L=u,$=!1;function Y(y){return $||($=!0,console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")),Q(y)||V(y)===d}function Q(y){return V(y)===c}function oe(y){return V(y)===l}function W(y){return V(y)===a}function F(y){return typeof y=="object"&&y!==null&&y.$$typeof===r}function N(y){return V(y)===f}function ne(y){return V(y)===n}function D(y){return V(y)===x}function U(y){return V(y)===k}function T(y){return V(y)===t}function ee(y){return V(y)===s}function G(y){return V(y)===o}function j(y){return V(y)===u}xe.AsyncMode=S,xe.ConcurrentMode=g,xe.ContextConsumer=h,xe.ContextProvider=E,xe.Element=M,xe.ForwardRef=C,xe.Fragment=H,xe.Lazy=B,xe.Memo=A,xe.Portal=I,xe.Profiler=P,xe.StrictMode=Z,xe.Suspense=L,xe.isAsyncMode=Y,xe.isConcurrentMode=Q,xe.isContextConsumer=oe,xe.isContextProvider=W,xe.isElement=F,xe.isForwardRef=N,xe.isFragment=ne,xe.isLazy=D,xe.isMemo=U,xe.isPortal=T,xe.isProfiler=ee,xe.isStrictMode=G,xe.isSuspense=j,xe.isValidElementType=z,xe.typeOf=V}()),xe}(function(e){process.env.NODE_ENV==="production"?e.exports=Ko():e.exports=Jo()})(Xo);var un=dn,qo={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},Qo={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Ro={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},ir={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},fn={};fn[un.ForwardRef]=Ro,fn[un.Memo]=ir;function ar(e){return un.isMemo(e)?ir:fn[e.$$typeof]||qo}var es=Object.defineProperty,ts=Object.getOwnPropertyNames,cr=Object.getOwnPropertySymbols,ns=Object.getOwnPropertyDescriptor,rs=Object.getPrototypeOf,lr=Object.prototype;function dr(e,r,t){if(typeof r!="string"){if(lr){var n=rs(r);n&&n!==lr&&dr(e,n,t)}var o=ts(r);cr&&(o=o.concat(cr(r)));for(var s=ar(e),a=ar(r),l=0;l<o.length;++l){var d=o[l];if(!Qo[d]&&!(t&&t[d])&&!(a&&a[d])&&!(s&&s[d])){var c=ns(r,d);try{es(e,d,c)}catch{}}}}return e}var os=dr;function Ue(){return(Ue=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e}).apply(this,arguments)}var ur=function(e,r){for(var t=[e[0]],n=0,o=r.length;n<o;n+=1)t.push(r[n],e[n+1]);return t},hn=function(e){return e!==null&&typeof e=="object"&&(e.toString?e.toString():Object.prototype.toString.call(e))==="[object Object]"&&!It.typeOf(e)},jt=Object.freeze([]),st=Object.freeze({});function xt(e){return typeof e=="function"}function pn(e){return process.env.NODE_ENV!=="production"&&typeof e=="string"&&e||e.displayName||e.name||"Component"}function gn(e){return e&&typeof e.styledComponentId=="string"}var bt=typeof process<"u"&&process.env!==void 0&&(process.env.REACT_APP_SC_ATTR||process.env.SC_ATTR)||"data-styled",mn=typeof window<"u"&&"HTMLElement"in window,ss=Boolean(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&process.env!==void 0&&(process.env.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&process.env.REACT_APP_SC_DISABLE_SPEEDY!==""?process.env.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&process.env.REACT_APP_SC_DISABLE_SPEEDY:process.env.SC_DISABLE_SPEEDY!==void 0&&process.env.SC_DISABLE_SPEEDY!==""?process.env.SC_DISABLE_SPEEDY!=="false"&&process.env.SC_DISABLE_SPEEDY:process.env.NODE_ENV!=="production")),is={},as=process.env.NODE_ENV!=="production"?{1:`Cannot create styled-component for component: %s.

`,2:`Can't collect styles once you've consumed a \`ServerStyleSheet\`'s styles! \`ServerStyleSheet\` is a one off instance for each server-side render cycle.

- Are you trying to reuse it across renders?
- Are you accidentally calling collectStyles twice?

`,3:`Streaming SSR is only supported in a Node.js environment; Please do not try to call this method in the browser.

`,4:`The \`StyleSheetManager\` expects a valid target or sheet prop!

- Does this error occur on the client and is your target falsy?
- Does this error occur on the server and is the sheet falsy?

`,5:`The clone method cannot be used on the client!

- Are you running in a client-like environment on the server?
- Are you trying to run SSR on the client?

`,6:`Trying to insert a new style tag, but the given Node is unmounted!

- Are you using a custom target that isn't mounted?
- Does your document not have a valid head element?
- Have you accidentally removed a style tag manually?

`,7:'ThemeProvider: Please return an object from your "theme" prop function, e.g.\n\n```js\ntheme={() => ({})}\n```\n\n',8:`ThemeProvider: Please make your "theme" prop an object.

`,9:"Missing document `<head>`\n\n",10:`Cannot find a StyleSheet instance. Usually this happens if there are multiple copies of styled-components loaded at once. Check out this issue for how to troubleshoot and fix the common cases where this situation can happen: https://github.com/styled-components/styled-components/issues/1941#issuecomment-417862021

`,11:`_This error was replaced with a dev-time warning, it will be deleted for v4 final._ [createGlobalStyle] received children which will not be rendered. Please use the component without passing children elements.

`,12:"It seems you are interpolating a keyframe declaration (%s) into an untagged string. This was supported in styled-components v3, but is not longer supported in v4 as keyframes are now injected on-demand. Please wrap your string in the css\\`\\` helper which ensures the styles are injected correctly. See https://www.styled-components.com/docs/api#css\n\n",13:`%s is not a styled component and cannot be referred to via component selector. See https://www.styled-components.com/docs/advanced#referring-to-other-components for more details.

`,14:`ThemeProvider: "theme" prop is required.

`,15:"A stylis plugin has been supplied that is not named. We need a name for each plugin to be able to prevent styling collisions between different stylis configurations within the same app. Before you pass your plugin to `<StyleSheetManager stylisPlugins={[]}>`, please make sure each plugin is uniquely-named, e.g.\n\n```js\nObject.defineProperty(importedPlugin, 'name', { value: 'some-unique-name' });\n```\n\n",16:`Reached the limit of how many styled components may be created at group %s.
You may only create up to 1,073,741,824 components. If you're creating components dynamically,
as for instance in your render method then you may be running into this limitation.

`,17:`CSSStyleSheet could not be found on HTMLStyleElement.
Has styled-components' style tag been unmounted or altered by another script?
`}:{};function cs(){for(var e=arguments.length<=0?void 0:arguments[0],r=[],t=1,n=arguments.length;t<n;t+=1)r.push(t<0||arguments.length<=t?void 0:arguments[t]);return r.forEach(function(o){e=e.replace(/%[a-z]/,o)}),e}function Je(e){for(var r=arguments.length,t=new Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];throw process.env.NODE_ENV==="production"?new Error("An error occurred. See https://git.io/JUIaE#"+e+" for more information."+(t.length>0?" Args: "+t.join(", "):"")):new Error(cs.apply(void 0,[as[e]].concat(t)).trim())}var ls=function(){function e(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t}var r=e.prototype;return r.indexOfGroup=function(t){for(var n=0,o=0;o<t;o++)n+=this.groupSizes[o];return n},r.insertRules=function(t,n){if(t>=this.groupSizes.length){for(var o=this.groupSizes,s=o.length,a=s;t>=a;)(a<<=1)<0&&Je(16,""+t);this.groupSizes=new Uint32Array(a),this.groupSizes.set(o),this.length=a;for(var l=s;l<a;l++)this.groupSizes[l]=0}for(var d=this.indexOfGroup(t+1),c=0,f=n.length;c<f;c++)this.tag.insertRule(d,n[c])&&(this.groupSizes[t]++,d++)},r.clearGroup=function(t){if(t<this.length){var n=this.groupSizes[t],o=this.indexOfGroup(t),s=o+n;this.groupSizes[t]=0;for(var a=o;a<s;a++)this.tag.deleteRule(o)}},r.getGroup=function(t){var n="";if(t>=this.length||this.groupSizes[t]===0)return n;for(var o=this.groupSizes[t],s=this.indexOfGroup(t),a=s+o,l=s;l<a;l++)n+=this.tag.getRule(l)+`/*!sc*/
`;return n},e}(),Zt=new Map,Vt=new Map,Lt=1,Gt=function(e){if(Zt.has(e))return Zt.get(e);for(;Vt.has(Lt);)Lt++;var r=Lt++;return process.env.NODE_ENV!=="production"&&((0|r)<0||r>1<<30)&&Je(16,""+r),Zt.set(e,r),Vt.set(r,e),r},ds=function(e){return Vt.get(e)},us=function(e,r){r>=Lt&&(Lt=r+1),Zt.set(e,r),Vt.set(r,e)},fs="style["+bt+'][data-styled-version="5.3.8"]',hs=new RegExp("^"+bt+'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),ps=function(e,r,t){for(var n,o=t.split(","),s=0,a=o.length;s<a;s++)(n=o[s])&&e.registerName(r,n)},gs=function(e,r){for(var t=(r.textContent||"").split(`/*!sc*/
`),n=[],o=0,s=t.length;o<s;o++){var a=t[o].trim();if(a){var l=a.match(hs);if(l){var d=0|parseInt(l[1],10),c=l[2];d!==0&&(us(c,d),ps(e,c,l[3]),e.getTag().insertRules(d,n)),n.length=0}else n.push(a)}}},ms=function(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null},fr=function(e){var r=document.head,t=e||r,n=document.createElement("style"),o=function(l){for(var d=l.childNodes,c=d.length;c>=0;c--){var f=d[c];if(f&&f.nodeType===1&&f.hasAttribute(bt))return f}}(t),s=o!==void 0?o.nextSibling:null;n.setAttribute(bt,"active"),n.setAttribute("data-styled-version","5.3.8");var a=ms();return a&&n.setAttribute("nonce",a),t.insertBefore(n,s),n},ys=function(){function e(t){var n=this.element=fr(t);n.appendChild(document.createTextNode("")),this.sheet=function(o){if(o.sheet)return o.sheet;for(var s=document.styleSheets,a=0,l=s.length;a<l;a++){var d=s[a];if(d.ownerNode===o)return d}Je(17)}(n),this.length=0}var r=e.prototype;return r.insertRule=function(t,n){try{return this.sheet.insertRule(n,t),this.length++,!0}catch{return!1}},r.deleteRule=function(t){this.sheet.deleteRule(t),this.length--},r.getRule=function(t){var n=this.sheet.cssRules[t];return n!==void 0&&typeof n.cssText=="string"?n.cssText:""},e}(),vs=function(){function e(t){var n=this.element=fr(t);this.nodes=n.childNodes,this.length=0}var r=e.prototype;return r.insertRule=function(t,n){if(t<=this.length&&t>=0){var o=document.createTextNode(n),s=this.nodes[t];return this.element.insertBefore(o,s||null),this.length++,!0}return!1},r.deleteRule=function(t){this.element.removeChild(this.nodes[t]),this.length--},r.getRule=function(t){return t<this.length?this.nodes[t].textContent:""},e}(),xs=function(){function e(t){this.rules=[],this.length=0}var r=e.prototype;return r.insertRule=function(t,n){return t<=this.length&&(this.rules.splice(t,0,n),this.length++,!0)},r.deleteRule=function(t){this.rules.splice(t,1),this.length--},r.getRule=function(t){return t<this.length?this.rules[t]:""},e}(),hr=mn,bs={isServer:!mn,useCSSOMInjection:!ss},Ut=function(){function e(t,n,o){t===void 0&&(t=st),n===void 0&&(n={}),this.options=Ue({},bs,{},t),this.gs=n,this.names=new Map(o),this.server=!!t.isServer,!this.server&&mn&&hr&&(hr=!1,function(s){for(var a=document.querySelectorAll(fs),l=0,d=a.length;l<d;l++){var c=a[l];c&&c.getAttribute(bt)!=="active"&&(gs(s,c),c.parentNode&&c.parentNode.removeChild(c))}}(this))}e.registerId=function(t){return Gt(t)};var r=e.prototype;return r.reconstructWithOptions=function(t,n){return n===void 0&&(n=!0),new e(Ue({},this.options,{},t),this.gs,n&&this.names||void 0)},r.allocateGSInstance=function(t){return this.gs[t]=(this.gs[t]||0)+1},r.getTag=function(){return this.tag||(this.tag=(o=(n=this.options).isServer,s=n.useCSSOMInjection,a=n.target,t=o?new xs(a):s?new ys(a):new vs(a),new ls(t)));var t,n,o,s,a},r.hasNameForId=function(t,n){return this.names.has(t)&&this.names.get(t).has(n)},r.registerName=function(t,n){if(Gt(t),this.names.has(t))this.names.get(t).add(n);else{var o=new Set;o.add(n),this.names.set(t,o)}},r.insertRules=function(t,n,o){this.registerName(t,n),this.getTag().insertRules(Gt(t),o)},r.clearNames=function(t){this.names.has(t)&&this.names.get(t).clear()},r.clearRules=function(t){this.getTag().clearGroup(Gt(t)),this.clearNames(t)},r.clearTag=function(){this.tag=void 0},r.toString=function(){return function(t){for(var n=t.getTag(),o=n.length,s="",a=0;a<o;a++){var l=ds(a);if(l!==void 0){var d=t.names.get(l),c=n.getGroup(a);if(d&&c&&d.size){var f=bt+".g"+a+'[id="'+l+'"]',u="";d!==void 0&&d.forEach(function(v){v.length>0&&(u+=v+",")}),s+=""+c+f+'{content:"'+u+`"}/*!sc*/
`}}}return s}(this)},e}(),ws=/(a)(d)/gi,pr=function(e){return String.fromCharCode(e+(e>25?39:97))};function yn(e){var r,t="";for(r=Math.abs(e);r>52;r=r/52|0)t=pr(r%52)+t;return(pr(r%52)+t).replace(ws,"$1-$2")}var ut=function(e,r){for(var t=r.length;t;)e=33*e^r.charCodeAt(--t);return e},gr=function(e){return ut(5381,e)};function mr(e){for(var r=0;r<e.length;r+=1){var t=e[r];if(xt(t)&&!gn(t))return!1}return!0}var Ss=gr("5.3.8"),Cs=function(){function e(r,t,n){this.rules=r,this.staticRulesId="",this.isStatic=process.env.NODE_ENV==="production"&&(n===void 0||n.isStatic)&&mr(r),this.componentId=t,this.baseHash=ut(Ss,t),this.baseStyle=n,Ut.registerId(t)}return e.prototype.generateAndInjectStyles=function(r,t,n){var o=this.componentId,s=[];if(this.baseStyle&&s.push(this.baseStyle.generateAndInjectStyles(r,t,n)),this.isStatic&&!n.hash)if(this.staticRulesId&&t.hasNameForId(o,this.staticRulesId))s.push(this.staticRulesId);else{var a=ft(this.rules,r,t,n).join(""),l=yn(ut(this.baseHash,a)>>>0);if(!t.hasNameForId(o,l)){var d=n(a,"."+l,void 0,o);t.insertRules(o,l,d)}s.push(l),this.staticRulesId=l}else{for(var c=this.rules.length,f=ut(this.baseHash,n.hash),u="",v=0;v<c;v++){var k=this.rules[v];if(typeof k=="string")u+=k,process.env.NODE_ENV!=="production"&&(f=ut(f,k+v));else if(k){var x=ft(k,r,t,n),b=Array.isArray(x)?x.join(""):x;f=ut(f,b+v),u+=b}}if(u){var m=yn(f>>>0);if(!t.hasNameForId(o,m)){var O=n(u,"."+m,void 0,o);t.insertRules(o,m,O)}s.push(m)}}return s.join(" ")},e}(),ks=/^\s*\/\/.*$/gm,Ms=[":","[",".","#"];function $s(e){var r,t,n,o,s=e===void 0?st:e,a=s.options,l=a===void 0?st:a,d=s.plugins,c=d===void 0?jt:d,f=new Zo(l),u=[],v=function(b){function m(O){if(O)try{b(O+"}")}catch{}}return function(O,K,z,V,S,g,h,E,M,C){switch(O){case 1:if(M===0&&K.charCodeAt(0)===64)return b(K+";"),"";break;case 2:if(E===0)return K+"/*|*/";break;case 3:switch(E){case 102:case 112:return b(z[0]+K),"";default:return K+(C===0?"/*|*/":"")}case-2:K.split("/*|*/}").forEach(m)}}}(function(b){u.push(b)}),k=function(b,m,O){return m===0&&Ms.indexOf(O[t.length])!==-1||O.match(o)?b:"."+r};function x(b,m,O,K){K===void 0&&(K="&");var z=b.replace(ks,""),V=m&&O?O+" "+m+" { "+z+" }":z;return r=K,t=m,n=new RegExp("\\"+t+"\\b","g"),o=new RegExp("(\\"+t+"\\b){2,}"),f(O||!m?"":m,V)}return f.use([].concat(c,[function(b,m,O){b===2&&O.length&&O[0].lastIndexOf(t)>0&&(O[0]=O[0].replace(n,k))},v,function(b){if(b===-2){var m=u;return u=[],m}}])),x.hash=c.length?c.reduce(function(b,m){return m.name||Je(15),ut(b,m.name)},5381).toString():"",x}var yr=p.createContext();yr.Consumer;var vr=p.createContext(),Ds=(vr.Consumer,new Ut),vn=$s();function xr(){return p.useContext(yr)||Ds}function br(){return p.useContext(vr)||vn}var wr=function(){function e(r,t){var n=this;this.inject=function(o,s){s===void 0&&(s=vn);var a=n.name+s.hash;o.hasNameForId(n.id,a)||o.insertRules(n.id,a,s(n.rules,a,"@keyframes"))},this.toString=function(){return Je(12,String(n.name))},this.name=r,this.id="sc-keyframes-"+r,this.rules=t}return e.prototype.getName=function(r){return r===void 0&&(r=vn),this.name+r.hash},e}(),Es=/([A-Z])/,Ts=/([A-Z])/g,_s=/^ms-/,Ps=function(e){return"-"+e.toLowerCase()};function Sr(e){return Es.test(e)?e.replace(Ts,Ps).replace(_s,"-ms-"):e}var Cr=function(e){return e==null||e===!1||e===""};function ft(e,r,t,n){if(Array.isArray(e)){for(var o,s=[],a=0,l=e.length;a<l;a+=1)(o=ft(e[a],r,t,n))!==""&&(Array.isArray(o)?s.push.apply(s,o):s.push(o));return s}if(Cr(e))return"";if(gn(e))return"."+e.styledComponentId;if(xt(e)){if(typeof(c=e)!="function"||c.prototype&&c.prototype.isReactComponent||!r)return e;var d=e(r);return process.env.NODE_ENV!=="production"&&It.isElement(d)&&console.warn(pn(e)+" is not a styled component and cannot be referred to via component selector. See https://www.styled-components.com/docs/advanced#referring-to-other-components for more details."),ft(d,r,t,n)}var c;return e instanceof wr?t?(e.inject(t,n),e.getName(n)):e:hn(e)?function f(u,v){var k,x,b=[];for(var m in u)u.hasOwnProperty(m)&&!Cr(u[m])&&(Array.isArray(u[m])&&u[m].isCss||xt(u[m])?b.push(Sr(m)+":",u[m],";"):hn(u[m])?b.push.apply(b,f(u[m],m)):b.push(Sr(m)+": "+(k=m,(x=u[m])==null||typeof x=="boolean"||x===""?"":typeof x!="number"||x===0||k in Vo?String(x).trim():x+"px")+";"));return v?[v+" {"].concat(b,["}"]):b}(e):e.toString()}var kr=function(e){return Array.isArray(e)&&(e.isCss=!0),e};function ht(e){for(var r=arguments.length,t=new Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];return xt(e)||hn(e)?kr(ft(ur(jt,[e].concat(t)))):t.length===0&&e.length===1&&typeof e[0]=="string"?e:kr(ft(ur(e,t)))}var Mr=/invalid hook call/i,Xt=new Set,$r=function(e,r){if(process.env.NODE_ENV!=="production"){var t="The component "+e+(r?' with the id of "'+r+'"':"")+` has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.`,n=console.error;try{var o=!0;console.error=function(s){if(Mr.test(s))o=!1,Xt.delete(t);else{for(var a=arguments.length,l=new Array(a>1?a-1:0),d=1;d<a;d++)l[d-1]=arguments[d];n.apply(void 0,[s].concat(l))}},p.useRef(),o&&!Xt.has(t)&&(console.warn(t),Xt.add(t))}catch(s){Mr.test(s.message)&&Xt.delete(t)}finally{console.error=n}}},Dr=function(e,r,t){return t===void 0&&(t=st),e.theme!==t.theme&&e.theme||r||t.theme},As=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Os=/(^-|-$)/g;function xn(e){return e.replace(As,"-").replace(Os,"")}var bn=function(e){return yn(gr(e)>>>0)};function Kt(e){return typeof e=="string"&&(process.env.NODE_ENV==="production"||e.charAt(0)===e.charAt(0).toLowerCase())}var wn=function(e){return typeof e=="function"||typeof e=="object"&&e!==null&&!Array.isArray(e)},Is=function(e){return e!=="__proto__"&&e!=="constructor"&&e!=="prototype"};function Ls(e,r,t){var n=e[t];wn(r)&&wn(n)?Er(n,r):e[t]=r}function Er(e){for(var r=arguments.length,t=new Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];for(var o=0,s=t;o<s.length;o++){var a=s[o];if(wn(a))for(var l in a)Is(l)&&Ls(e,a[l],l)}return e}var wt=p.createContext();wt.Consumer;function Ys(e){var r=p.useContext(wt),t=p.useMemo(function(){return function(n,o){if(!n)return Je(14);if(xt(n)){var s=n(o);return process.env.NODE_ENV==="production"||s!==null&&!Array.isArray(s)&&typeof s=="object"?s:Je(7)}return Array.isArray(n)||typeof n!="object"?Je(8):o?Ue({},o,{},n):n}(e.theme,r)},[e.theme,r]);return e.children?p.createElement(wt.Provider,{value:t},e.children):null}var Sn={};function Tr(e,r,t){var n=gn(e),o=!Kt(e),s=r.attrs,a=s===void 0?jt:s,l=r.componentId,d=l===void 0?function(K,z){var V=typeof K!="string"?"sc":xn(K);Sn[V]=(Sn[V]||0)+1;var S=V+"-"+bn("5.3.8"+V+Sn[V]);return z?z+"-"+S:S}(r.displayName,r.parentComponentId):l,c=r.displayName,f=c===void 0?function(K){return Kt(K)?"styled."+K:"Styled("+pn(K)+")"}(e):c,u=r.displayName&&r.componentId?xn(r.displayName)+"-"+r.componentId:r.componentId||d,v=n&&e.attrs?Array.prototype.concat(e.attrs,a).filter(Boolean):a,k=r.shouldForwardProp;n&&e.shouldForwardProp&&(k=r.shouldForwardProp?function(K,z,V){return e.shouldForwardProp(K,z,V)&&r.shouldForwardProp(K,z,V)}:e.shouldForwardProp);var x,b=new Cs(t,u,n?e.componentStyle:void 0),m=b.isStatic&&a.length===0,O=function(K,z){return function(V,S,g,h){var E=V.attrs,M=V.componentStyle,C=V.defaultProps,H=V.foldedComponentIds,B=V.shouldForwardProp,A=V.styledComponentId,I=V.target;process.env.NODE_ENV!=="production"&&p.useDebugValue(A);var P=function(ne,D,U){ne===void 0&&(ne=st);var T=Ue({},D,{theme:ne}),ee={};return U.forEach(function(G){var j,y,X,_=G;for(j in xt(_)&&(_=_(T)),_)T[j]=ee[j]=j==="className"?(y=ee[j],X=_[j],y&&X?y+" "+X:y||X):_[j]}),[T,ee]}(Dr(S,p.useContext(wt),C)||st,S,E),Z=P[0],L=P[1],$=function(ne,D,U,T){var ee=xr(),G=br(),j=D?ne.generateAndInjectStyles(st,ee,G):ne.generateAndInjectStyles(U,ee,G);return process.env.NODE_ENV!=="production"&&p.useDebugValue(j),process.env.NODE_ENV!=="production"&&!D&&T&&T(j),j}(M,h,Z,process.env.NODE_ENV!=="production"?V.warnTooManyClasses:void 0),Y=g,Q=L.$as||S.$as||L.as||S.as||I,oe=Kt(Q),W=L!==S?Ue({},S,{},L):S,F={};for(var N in W)N[0]!=="$"&&N!=="as"&&(N==="forwardedAs"?F.as=W[N]:(B?B(N,rr,Q):!oe||rr(N))&&(F[N]=W[N]));return S.style&&L.style!==S.style&&(F.style=Ue({},S.style,{},L.style)),F.className=Array.prototype.concat(H,A,$!==A?$:null,S.className,L.className).filter(Boolean).join(" "),F.ref=Y,p.createElement(Q,F)}(x,K,z,m)};return O.displayName=f,(x=p.forwardRef(O)).attrs=v,x.componentStyle=b,x.displayName=f,x.shouldForwardProp=k,x.foldedComponentIds=n?Array.prototype.concat(e.foldedComponentIds,e.styledComponentId):jt,x.styledComponentId=u,x.target=n?e.target:e,x.withComponent=function(K){var z=r.componentId,V=function(g,h){if(g==null)return{};var E,M,C={},H=Object.keys(g);for(M=0;M<H.length;M++)E=H[M],h.indexOf(E)>=0||(C[E]=g[E]);return C}(r,["componentId"]),S=z&&z+"-"+(Kt(K)?K:xn(pn(K)));return Tr(K,Ue({},V,{attrs:v,componentId:S}),t)},Object.defineProperty(x,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(K){this._foldedDefaultProps=n?Er({},e.defaultProps,K):K}}),process.env.NODE_ENV!=="production"&&($r(f,u),x.warnTooManyClasses=function(K,z){var V={},S=!1;return function(g){if(!S&&(V[g]=!0,Object.keys(V).length>=200)){var h=z?' with the id of "'+z+'"':"";console.warn("Over 200 classes were generated for component "+K+h+`.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`),S=!0,V={}}}}(f,u)),x.toString=function(){return"."+x.styledComponentId},o&&os(x,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),x}var Cn=function(e){return function r(t,n,o){if(o===void 0&&(o=st),!It.isValidElementType(n))return Je(1,String(n));var s=function(){return t(n,o,ht.apply(void 0,arguments))};return s.withConfig=function(a){return r(t,n,Ue({},o,{},a))},s.attrs=function(a){return r(t,n,Ue({},o,{attrs:Array.prototype.concat(o.attrs,a).filter(Boolean)}))},s}(Tr,e)};["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","textPath","tspan"].forEach(function(e){Cn[e]=Cn(e)});var Ns=function(){function e(t,n){this.rules=t,this.componentId=n,this.isStatic=mr(t),Ut.registerId(this.componentId+1)}var r=e.prototype;return r.createStyles=function(t,n,o,s){var a=s(ft(this.rules,n,o,s).join(""),""),l=this.componentId+t;o.insertRules(l,l,a)},r.removeStyles=function(t,n){n.clearRules(this.componentId+t)},r.renderStyles=function(t,n,o,s){t>2&&Ut.registerId(this.componentId+t),this.removeStyles(t,o),this.createStyles(t,n,o,s)},e}();function Fs(e){for(var r=arguments.length,t=new Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];var o=ht.apply(void 0,[e].concat(t)),s="sc-global-"+bn(JSON.stringify(o)),a=new Ns(o,s);function l(c){var f=xr(),u=br(),v=p.useContext(wt),k=p.useRef(f.allocateGSInstance(s)).current;return process.env.NODE_ENV!=="production"&&p.Children.count(c.children)&&console.warn("The global style component "+s+" was given child JSX. createGlobalStyle does not render children."),process.env.NODE_ENV!=="production"&&o.some(function(x){return typeof x=="string"&&x.indexOf("@import")!==-1})&&console.warn("Please do not use @import CSS syntax in createGlobalStyle at this time, as the CSSOM APIs we use in production do not handle it well. Instead, we recommend using a library such as react-helmet to inject a typical <link> meta tag to the stylesheet, or simply embedding it manually in your index.html <head> section for a simpler app."),f.server&&d(k,c,f,v,u),p.useLayoutEffect(function(){if(!f.server)return d(k,c,f,v,u),function(){return a.removeStyles(k,f)}},[k,c,f,v,u]),null}function d(c,f,u,v,k){if(a.isStatic)a.renderStyles(c,is,u,k);else{var x=Ue({},f,{theme:Dr(f,v,l.defaultProps)});a.renderStyles(c,x,u,k)}}return process.env.NODE_ENV!=="production"&&$r(s),p.memo(l)}function Fe(e){process.env.NODE_ENV!=="production"&&typeof navigator<"u"&&navigator.product==="ReactNative"&&console.warn("`keyframes` cannot be used on ReactNative, only on the web. To do animation in ReactNative please use Animated.");for(var r=arguments.length,t=new Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];var o=ht.apply(void 0,[e].concat(t)).join(""),s=bn(o);return new wr(s,o)}var Jt=function(){return p.useContext(wt)};process.env.NODE_ENV!=="production"&&typeof navigator<"u"&&navigator.product==="ReactNative"&&console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://www.styled-components.com/docs/basics#react-native`),process.env.NODE_ENV!=="production"&&process.env.NODE_ENV!=="test"&&typeof window<"u"&&(window["__styled-components-init__"]=window["__styled-components-init__"]||0,window["__styled-components-init__"]===1&&console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://s-c.sh/2BAXzed for more info.`),window["__styled-components-init__"]+=1);const w=Cn;var pt={},zs={get exports(){return pt},set exports(e){pt=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){var t=1e3,n=6e4,o=36e5,s="millisecond",a="second",l="minute",d="hour",c="day",f="week",u="month",v="quarter",k="year",x="date",b="Invalid Date",m=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,O=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,K={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(A){var I=["th","st","nd","rd"],P=A%100;return"["+A+(I[(P-20)%10]||I[P]||I[0])+"]"}},z=function(A,I,P){var Z=String(A);return!Z||Z.length>=I?A:""+Array(I+1-Z.length).join(P)+A},V={s:z,z:function(A){var I=-A.utcOffset(),P=Math.abs(I),Z=Math.floor(P/60),L=P%60;return(I<=0?"+":"-")+z(Z,2,"0")+":"+z(L,2,"0")},m:function A(I,P){if(I.date()<P.date())return-A(P,I);var Z=12*(P.year()-I.year())+(P.month()-I.month()),L=I.clone().add(Z,u),$=P-L<0,Y=I.clone().add(Z+($?-1:1),u);return+(-(Z+(P-L)/($?L-Y:Y-L))||0)},a:function(A){return A<0?Math.ceil(A)||0:Math.floor(A)},p:function(A){return{M:u,y:k,w:f,d:c,D:x,h:d,m:l,s:a,ms:s,Q:v}[A]||String(A||"").toLowerCase().replace(/s$/,"")},u:function(A){return A===void 0}},S="en",g={};g[S]=K;var h=function(A){return A instanceof H},E=function A(I,P,Z){var L;if(!I)return S;if(typeof I=="string"){var $=I.toLowerCase();g[$]&&(L=$),P&&(g[$]=P,L=$);var Y=I.split("-");if(!L&&Y.length>1)return A(Y[0])}else{var Q=I.name;g[Q]=I,L=Q}return!Z&&L&&(S=L),L||!Z&&S},M=function(A,I){if(h(A))return A.clone();var P=typeof I=="object"?I:{};return P.date=A,P.args=arguments,new H(P)},C=V;C.l=E,C.i=h,C.w=function(A,I){return M(A,{locale:I.$L,utc:I.$u,x:I.$x,$offset:I.$offset})};var H=function(){function A(P){this.$L=E(P.locale,null,!0),this.parse(P)}var I=A.prototype;return I.parse=function(P){this.$d=function(Z){var L=Z.date,$=Z.utc;if(L===null)return new Date(NaN);if(C.u(L))return new Date;if(L instanceof Date)return new Date(L);if(typeof L=="string"&&!/Z$/i.test(L)){var Y=L.match(m);if(Y){var Q=Y[2]-1||0,oe=(Y[7]||"0").substring(0,3);return $?new Date(Date.UTC(Y[1],Q,Y[3]||1,Y[4]||0,Y[5]||0,Y[6]||0,oe)):new Date(Y[1],Q,Y[3]||1,Y[4]||0,Y[5]||0,Y[6]||0,oe)}}return new Date(L)}(P),this.$x=P.x||{},this.init()},I.init=function(){var P=this.$d;this.$y=P.getFullYear(),this.$M=P.getMonth(),this.$D=P.getDate(),this.$W=P.getDay(),this.$H=P.getHours(),this.$m=P.getMinutes(),this.$s=P.getSeconds(),this.$ms=P.getMilliseconds()},I.$utils=function(){return C},I.isValid=function(){return this.$d.toString()!==b},I.isSame=function(P,Z){var L=M(P);return this.startOf(Z)<=L&&L<=this.endOf(Z)},I.isAfter=function(P,Z){return M(P)<this.startOf(Z)},I.isBefore=function(P,Z){return this.endOf(Z)<M(P)},I.$g=function(P,Z,L){return C.u(P)?this[Z]:this.set(L,P)},I.unix=function(){return Math.floor(this.valueOf()/1e3)},I.valueOf=function(){return this.$d.getTime()},I.startOf=function(P,Z){var L=this,$=!!C.u(Z)||Z,Y=C.p(P),Q=function(T,ee){var G=C.w(L.$u?Date.UTC(L.$y,ee,T):new Date(L.$y,ee,T),L);return $?G:G.endOf(c)},oe=function(T,ee){return C.w(L.toDate()[T].apply(L.toDate("s"),($?[0,0,0,0]:[23,59,59,999]).slice(ee)),L)},W=this.$W,F=this.$M,N=this.$D,ne="set"+(this.$u?"UTC":"");switch(Y){case k:return $?Q(1,0):Q(31,11);case u:return $?Q(1,F):Q(0,F+1);case f:var D=this.$locale().weekStart||0,U=(W<D?W+7:W)-D;return Q($?N-U:N+(6-U),F);case c:case x:return oe(ne+"Hours",0);case d:return oe(ne+"Minutes",1);case l:return oe(ne+"Seconds",2);case a:return oe(ne+"Milliseconds",3);default:return this.clone()}},I.endOf=function(P){return this.startOf(P,!1)},I.$set=function(P,Z){var L,$=C.p(P),Y="set"+(this.$u?"UTC":""),Q=(L={},L[c]=Y+"Date",L[x]=Y+"Date",L[u]=Y+"Month",L[k]=Y+"FullYear",L[d]=Y+"Hours",L[l]=Y+"Minutes",L[a]=Y+"Seconds",L[s]=Y+"Milliseconds",L)[$],oe=$===c?this.$D+(Z-this.$W):Z;if($===u||$===k){var W=this.clone().set(x,1);W.$d[Q](oe),W.init(),this.$d=W.set(x,Math.min(this.$D,W.daysInMonth())).$d}else Q&&this.$d[Q](oe);return this.init(),this},I.set=function(P,Z){return this.clone().$set(P,Z)},I.get=function(P){return this[C.p(P)]()},I.add=function(P,Z){var L,$=this;P=Number(P);var Y=C.p(Z),Q=function(F){var N=M($);return C.w(N.date(N.date()+Math.round(F*P)),$)};if(Y===u)return this.set(u,this.$M+P);if(Y===k)return this.set(k,this.$y+P);if(Y===c)return Q(1);if(Y===f)return Q(7);var oe=(L={},L[l]=n,L[d]=o,L[a]=t,L)[Y]||1,W=this.$d.getTime()+P*oe;return C.w(W,this)},I.subtract=function(P,Z){return this.add(-1*P,Z)},I.format=function(P){var Z=this,L=this.$locale();if(!this.isValid())return L.invalidDate||b;var $=P||"YYYY-MM-DDTHH:mm:ssZ",Y=C.z(this),Q=this.$H,oe=this.$m,W=this.$M,F=L.weekdays,N=L.months,ne=function(ee,G,j,y){return ee&&(ee[G]||ee(Z,$))||j[G].slice(0,y)},D=function(ee){return C.s(Q%12||12,ee,"0")},U=L.meridiem||function(ee,G,j){var y=ee<12?"AM":"PM";return j?y.toLowerCase():y},T={YY:String(this.$y).slice(-2),YYYY:this.$y,M:W+1,MM:C.s(W+1,2,"0"),MMM:ne(L.monthsShort,W,N,3),MMMM:ne(N,W),D:this.$D,DD:C.s(this.$D,2,"0"),d:String(this.$W),dd:ne(L.weekdaysMin,this.$W,F,2),ddd:ne(L.weekdaysShort,this.$W,F,3),dddd:F[this.$W],H:String(Q),HH:C.s(Q,2,"0"),h:D(1),hh:D(2),a:U(Q,oe,!0),A:U(Q,oe,!1),m:String(oe),mm:C.s(oe,2,"0"),s:String(this.$s),ss:C.s(this.$s,2,"0"),SSS:C.s(this.$ms,3,"0"),Z:Y};return $.replace(O,function(ee,G){return G||T[ee]||Y.replace(":","")})},I.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},I.diff=function(P,Z,L){var $,Y=C.p(Z),Q=M(P),oe=(Q.utcOffset()-this.utcOffset())*n,W=this-Q,F=C.m(this,Q);return F=($={},$[k]=F/12,$[u]=F,$[v]=F/3,$[f]=(W-oe)/6048e5,$[c]=(W-oe)/864e5,$[d]=W/o,$[l]=W/n,$[a]=W/t,$)[Y]||W,L?F:C.a(F)},I.daysInMonth=function(){return this.endOf(u).$D},I.$locale=function(){return g[this.$L]},I.locale=function(P,Z){if(!P)return this.$L;var L=this.clone(),$=E(P,Z,!0);return $&&(L.$L=$),L},I.clone=function(){return C.w(this.$d,this)},I.toDate=function(){return new Date(this.valueOf())},I.toJSON=function(){return this.isValid()?this.toISOString():null},I.toISOString=function(){return this.$d.toISOString()},I.toString=function(){return this.$d.toUTCString()},A}(),B=H.prototype;return M.prototype=B,[["$ms",s],["$s",a],["$m",l],["$H",d],["$W",c],["$M",u],["$y",k],["$D",x]].forEach(function(A){B[A[1]]=function(I){return this.$g(I,A[0],A[1])}}),M.extend=function(A,I){return A.$i||(A(I,H,M),A.$i=!0),M},M.locale=E,M.isDayjs=h,M.unix=function(A){return M(1e3*A)},M.en=g[S],M.Ls=g,M.p={},M})})(zs);const Ve=pt;var kn={},Hs={get exports(){return kn},set exports(e){kn=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){var t="minute",n=/[+-]\d\d(?::?\d\d)?/g,o=/([+-]|\d\d)/g;return function(s,a,l){var d=a.prototype;l.utc=function(b){var m={date:b,utc:!0,args:arguments};return new a(m)},d.utc=function(b){var m=l(this.toDate(),{locale:this.$L,utc:!0});return b?m.add(this.utcOffset(),t):m},d.local=function(){return l(this.toDate(),{locale:this.$L,utc:!1})};var c=d.parse;d.parse=function(b){b.utc&&(this.$u=!0),this.$utils().u(b.$offset)||(this.$offset=b.$offset),c.call(this,b)};var f=d.init;d.init=function(){if(this.$u){var b=this.$d;this.$y=b.getUTCFullYear(),this.$M=b.getUTCMonth(),this.$D=b.getUTCDate(),this.$W=b.getUTCDay(),this.$H=b.getUTCHours(),this.$m=b.getUTCMinutes(),this.$s=b.getUTCSeconds(),this.$ms=b.getUTCMilliseconds()}else f.call(this)};var u=d.utcOffset;d.utcOffset=function(b,m){var O=this.$utils().u;if(O(b))return this.$u?0:O(this.$offset)?u.call(this):this.$offset;if(typeof b=="string"&&(b=function(S){S===void 0&&(S="");var g=S.match(n);if(!g)return null;var h=(""+g[0]).match(o)||["-",0,0],E=h[0],M=60*+h[1]+ +h[2];return M===0?0:E==="+"?M:-M}(b),b===null))return this;var K=Math.abs(b)<=16?60*b:b,z=this;if(m)return z.$offset=K,z.$u=b===0,z;if(b!==0){var V=this.$u?this.toDate().getTimezoneOffset():-1*this.utcOffset();(z=this.local().add(K+V,t)).$offset=K,z.$x.$localOffset=V}else z=this.utc();return z};var v=d.format;d.format=function(b){var m=b||(this.$u?"YYYY-MM-DDTHH:mm:ss[Z]":"");return v.call(this,m)},d.valueOf=function(){var b=this.$utils().u(this.$offset)?0:this.$offset+(this.$x.$localOffset||this.$d.getTimezoneOffset());return this.$d.valueOf()-6e4*b},d.isUTC=function(){return!!this.$u},d.toISOString=function(){return this.toDate().toISOString()},d.toString=function(){return this.toDate().toUTCString()};var k=d.toDate;d.toDate=function(b){return b==="s"&&this.$offset?l(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate():k.call(this)};var x=d.diff;d.diff=function(b,m,O){if(b&&this.$u===b.$u)return x.call(this,b,m,O);var K=this.local(),z=l(b).local();return x.call(K,z,m,O)}}})})(Hs);const Bs=kn;var Mn={},Ws={get exports(){return Mn},set exports(e){Mn=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){var t="week",n="year";return function(o,s,a){var l=s.prototype;l.week=function(d){if(d===void 0&&(d=null),d!==null)return this.add(7*(d-this.week()),"day");var c=this.$locale().yearStart||1;if(this.month()===11&&this.date()>25){var f=a(this).startOf(n).add(1,n).date(c),u=a(this).endOf(t);if(f.isBefore(u))return 1}var v=a(this).startOf(n).date(c).startOf(t).subtract(1,"millisecond"),k=this.diff(v,t,!0);return k<0?a(this).startOf("week").week():Math.ceil(k)},l.weeks=function(d){return d===void 0&&(d=null),this.week(d)}}})})(Ws);const js=Mn;var $n={},Zs={get exports(){return $n},set exports(e){$n=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){return function(t,n,o){n.prototype.dayOfYear=function(s){var a=Math.round((o(this).startOf("day")-o(this).startOf("year"))/864e5)+1;return s==null?a:this.add(s-a,"day")}}})})(Zs);const Vs=$n;var Dn={},Gs={get exports(){return Dn},set exports(e){Dn=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){var t="day";return function(n,o,s){var a=function(c){return c.add(4-c.isoWeekday(),t)},l=o.prototype;l.isoWeekYear=function(){return a(this).year()},l.isoWeek=function(c){if(!this.$utils().u(c))return this.add(7*(c-this.isoWeek()),t);var f,u,v,k,x=a(this),b=(f=this.isoWeekYear(),u=this.$u,v=(u?s.utc:s)().year(f).startOf("year"),k=4-v.isoWeekday(),v.isoWeekday()>4&&(k+=7),v.add(k,t));return x.diff(b,"week")+1},l.isoWeekday=function(c){return this.$utils().u(c)?this.day()||7:this.day(this.day()%7?c:c-7)};var d=l.startOf;l.startOf=function(c,f){var u=this.$utils(),v=!!u.u(f)||f;return u.p(c)==="isoweek"?v?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):d.bind(this)(c,f)}}})})(Gs);const Us=Dn;var En={},Xs={get exports(){return En},set exports(e){En=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){return function(t,n,o){n.prototype.isBetween=function(s,a,l,d){var c=o(s),f=o(a),u=(d=d||"()")[0]==="(",v=d[1]===")";return(u?this.isAfter(c,l):!this.isBefore(c,l))&&(v?this.isBefore(f,l):!this.isAfter(f,l))||(u?this.isBefore(c,l):!this.isAfter(c,l))&&(v?this.isAfter(f,l):!this.isBefore(f,l))}}})})(Xs);const Ks=En;var Tn={},Js={get exports(){return Tn},set exports(e){Tn=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){return function(t,n){n.prototype.isSameOrBefore=function(o,s){return this.isSame(o,s)||this.isBefore(o,s)}}})})(Js);const qs=Tn;var _n={},Qs={get exports(){return _n},set exports(e){_n=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){return function(t,n){n.prototype.isSameOrAfter=function(o,s){return this.isSame(o,s)||this.isAfter(o,s)}}})})(Qs);const Rs=_n;var Pn={},ei={get exports(){return Pn},set exports(e){Pn=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){var t,n,o=1e3,s=6e4,a=36e5,l=864e5,d=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,c=31536e6,f=2592e6,u=/^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/,v={years:c,months:f,days:l,hours:a,minutes:s,seconds:o,milliseconds:1,weeks:6048e5},k=function(S){return S instanceof V},x=function(S,g,h){return new V(S,h,g.$l)},b=function(S){return n.p(S)+"s"},m=function(S){return S<0},O=function(S){return m(S)?Math.ceil(S):Math.floor(S)},K=function(S){return Math.abs(S)},z=function(S,g){return S?m(S)?{negative:!0,format:""+K(S)+g}:{negative:!1,format:""+S+g}:{negative:!1,format:""}},V=function(){function S(h,E,M){var C=this;if(this.$d={},this.$l=M,h===void 0&&(this.$ms=0,this.parseFromMilliseconds()),E)return x(h*v[b(E)],this);if(typeof h=="number")return this.$ms=h,this.parseFromMilliseconds(),this;if(typeof h=="object")return Object.keys(h).forEach(function(A){C.$d[b(A)]=h[A]}),this.calMilliseconds(),this;if(typeof h=="string"){var H=h.match(u);if(H){var B=H.slice(2).map(function(A){return A!=null?Number(A):0});return this.$d.years=B[0],this.$d.months=B[1],this.$d.weeks=B[2],this.$d.days=B[3],this.$d.hours=B[4],this.$d.minutes=B[5],this.$d.seconds=B[6],this.calMilliseconds(),this}}return this}var g=S.prototype;return g.calMilliseconds=function(){var h=this;this.$ms=Object.keys(this.$d).reduce(function(E,M){return E+(h.$d[M]||0)*v[M]},0)},g.parseFromMilliseconds=function(){var h=this.$ms;this.$d.years=O(h/c),h%=c,this.$d.months=O(h/f),h%=f,this.$d.days=O(h/l),h%=l,this.$d.hours=O(h/a),h%=a,this.$d.minutes=O(h/s),h%=s,this.$d.seconds=O(h/o),h%=o,this.$d.milliseconds=h},g.toISOString=function(){var h=z(this.$d.years,"Y"),E=z(this.$d.months,"M"),M=+this.$d.days||0;this.$d.weeks&&(M+=7*this.$d.weeks);var C=z(M,"D"),H=z(this.$d.hours,"H"),B=z(this.$d.minutes,"M"),A=this.$d.seconds||0;this.$d.milliseconds&&(A+=this.$d.milliseconds/1e3);var I=z(A,"S"),P=h.negative||E.negative||C.negative||H.negative||B.negative||I.negative,Z=H.format||B.format||I.format?"T":"",L=(P?"-":"")+"P"+h.format+E.format+C.format+Z+H.format+B.format+I.format;return L==="P"||L==="-P"?"P0D":L},g.toJSON=function(){return this.toISOString()},g.format=function(h){var E=h||"YYYY-MM-DDTHH:mm:ss",M={Y:this.$d.years,YY:n.s(this.$d.years,2,"0"),YYYY:n.s(this.$d.years,4,"0"),M:this.$d.months,MM:n.s(this.$d.months,2,"0"),D:this.$d.days,DD:n.s(this.$d.days,2,"0"),H:this.$d.hours,HH:n.s(this.$d.hours,2,"0"),m:this.$d.minutes,mm:n.s(this.$d.minutes,2,"0"),s:this.$d.seconds,ss:n.s(this.$d.seconds,2,"0"),SSS:n.s(this.$d.milliseconds,3,"0")};return E.replace(d,function(C,H){return H||String(M[C])})},g.as=function(h){return this.$ms/v[b(h)]},g.get=function(h){var E=this.$ms,M=b(h);return M==="milliseconds"?E%=1e3:E=M==="weeks"?O(E/v[M]):this.$d[M],E===0?0:E},g.add=function(h,E,M){var C;return C=E?h*v[b(E)]:k(h)?h.$ms:x(h,this).$ms,x(this.$ms+C*(M?-1:1),this)},g.subtract=function(h,E){return this.add(h,E,!0)},g.locale=function(h){var E=this.clone();return E.$l=h,E},g.clone=function(){return x(this.$ms,this)},g.humanize=function(h){return t().add(this.$ms,"ms").locale(this.$l).fromNow(!h)},g.milliseconds=function(){return this.get("milliseconds")},g.asMilliseconds=function(){return this.as("milliseconds")},g.seconds=function(){return this.get("seconds")},g.asSeconds=function(){return this.as("seconds")},g.minutes=function(){return this.get("minutes")},g.asMinutes=function(){return this.as("minutes")},g.hours=function(){return this.get("hours")},g.asHours=function(){return this.as("hours")},g.days=function(){return this.get("days")},g.asDays=function(){return this.as("days")},g.weeks=function(){return this.get("weeks")},g.asWeeks=function(){return this.as("weeks")},g.months=function(){return this.get("months")},g.asMonths=function(){return this.as("months")},g.years=function(){return this.get("years")},g.asYears=function(){return this.as("years")},S}();return function(S,g,h){t=h,n=h().$utils(),h.duration=function(C,H){var B=h.locale();return x(C,{$l:B},H)},h.isDuration=k;var E=g.prototype.add,M=g.prototype.subtract;g.prototype.add=function(C,H){return k(C)&&(C=C.asMilliseconds()),E.bind(this)(C,H)},g.prototype.subtract=function(C,H){return k(C)&&(C=C.asMilliseconds()),M.bind(this)(C,H)}}})})(ei);const ti=Pn;Ve.extend(Bs),Ve.extend(js),Ve.extend(Vs),Ve.extend(Us),Ve.extend(Ks),Ve.extend(qs),Ve.extend(Rs),Ve.extend(ti);const R=e=>Ve.utc(e),_r=()=>{const e=new Date;return new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate(),e.getHours(),e.getMinutes(),e.getSeconds(),e.getMilliseconds()))};let Pr=_r;const ni=e=>{Pr=e??_r},Se=()=>Ve.utc(Pr()),Yt="reactSchedulerOutsideWrapper",ze="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",ri=Fs`

  #${Yt} {
    font-family: ${ze};
    box-sizing: border-box;
    line-height: 1.15;
    -webkit-text-size-adjust: 100%;
    margin: 0;
  }

 #${Yt} *,
 #${Yt} *:before,
 #${Yt} *:after {
    box-sizing: inherit;
    font-family: inherit;
    line-height: inherit;
  }
`,oi={mode:"light",navHeight:"44px",colors:{background:"#FFFFFF",gridBackground:"#FFFFFF",primary:"#F8F8FD",secondary:"#E6F3FF",tertiary:"#C9E5FF",textPrimary:"#1C222F",textSecondary:"#FFFFFF",placeholder:"#777777",button:"#FFFFFF",border:"#D2D2D2",tooltip:"#3B3C5F",hover:"#E6F3FF",disabled:"#777777",warning:"#EF4444",defaultTile:"#728DE2",accent:"#0A11EB",currentDay:"#B3D9FF",today:"#0F7D66",subcontractBg:"#FFF7ED",subcontractBorder:"#F59E0B",subcontractText:"#92400E",unassignedBorder:"#F59E0B",unassignedText:"#92400E"}},si={mode:"dark",navHeight:"44px",colors:{background:"#161B22",gridBackground:"#1E252E",primary:"#303b49",secondary:"#444e5b",tertiary:"#6E757F",textPrimary:"#DADCE0",textSecondary:"#EAEBED",placeholder:"#bbbbbb",button:"#60676f",border:"#2C333A",hover:"#303439",tooltip:"#3B3C5F",disabled:"#38414a",warning:"#FF4C4C",defaultTile:"#728DE2",accent:"#1798c2",currentDay:"#2A4A6B",today:"#2DD4BF",subcontractBg:"#422006",subcontractBorder:"#D97706",subcontractText:"#FCD34D",unassignedBorder:"#D97706",unassignedText:"#FCD34D"}},St=`
margin: 0;
padding: 0;
`,gt=`
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
`;w.div`
  margin: 10rem 10rem;
  position: relative;
  width: 40vw;
  height: 40vh;
`;const Me=50,Ke=24,mt=16,Ct=40,qt=Ct+mt+Ke,kt=84,he=56,Oe=196,je=12,Ae=50,Mt=24,Nt=16,An=40,ii=Mt+Nt+An,Ar=24,Or=52,it={topRow:`600 14px ${ze}`,middleRow:`400 10px ${ze}`,bottomRow:{name:`600 14px ${ze}`,number:`600 10px ${ze}`,hoursInDay:`400 9px ${ze}`}},$t=3,Ir=12,Qt=24,Lr="reactSchedulerCanvasHeaderWrapper",Yr="reactSchedulerCanvasWrapper",qe=Yt,ai=4,Rt=48,at=5,ci=40,Nr=8,On=Ke/2+2,Fr=mt/2+Ke+1,zr=2,Pe=60,Ye=21,Hr=58,Br="reactSchedulerBody",Wr=e=>e%4===0&&e%100>0||e%400===0?366:365,In=e=>{const r=e.day();return r!==0&&r!==6},jr=(e,r)=>R(`${e.year}-${e.month+1}-${e.dayOfMonth}`).add(r,"months").daysInMonth(),Zr=e=>({hour:e.hour(),dayName:e.format("ddd"),dayOfMonth:e.date(),weekOfYear:e.isoWeek(),month:e.month(),monthName:e.format("MMMM"),isBusinessDay:In(e),isCurrentDay:e.isSame(Se(),"day"),year:parseInt(e.format("YYYY"))}),Ln=(e,r,t,n,o,s,a,l=!1)=>{s?e.fillStyle=a.colors.currentDay:o?e.fillStyle="transparent":e.fillStyle=a.mode==="dark"?a.colors.primary:"#F2F6F4",e.beginPath(),e.setLineDash([]),e.fillRect(r,t,n,he);const d=a.mode==="dark";e.strokeStyle=d?a.colors.border:"#EEF3F0",e.beginPath(),e.moveTo(r+n-.5,t),e.lineTo(r+n-.5,t+he),e.stroke(),e.strokeStyle=d?a.colors.border:"#E4EAE7",e.beginPath(),e.moveTo(r,t+.5),e.lineTo(r+n,t+.5),e.stroke(),l&&(e.strokeStyle=d?a.colors.today:"#5C8374",e.beginPath(),e.moveTo(r+.5,t),e.lineTo(r+.5,t+he),e.stroke())},Yn=(e,r)=>{let t=0;for(const n of r)n<=e&&t++;return t*Ye},li=(e,r,t,n,o,s=[])=>{for(let a=0;a<r;a++){const l=Yn(a,s);for(let d=0;d<=t;d++){const c=R(`${n.year}-${n.month+1}-${n.dayOfMonth}`).add(d,"days"),f=c.isSame(Se(),"day"),u=c.date()===1;Ln(e,d*Me,a*he+l,Me,In(c),f,o,u)}}},di=(e,r,t,n)=>{e.setLineDash([5,5]),e.strokeStyle=n.colors.border,e.moveTo(r+.5,.5),e.lineTo(r+.5,t+.5),e.stroke()},ui=(e,r,t,n,o,s=[])=>{let a=0,l=-(n.dayOfMonth-1)*je;const d=r*he+s.length*Ye;for(let c=0;c<=t;c++){const u=R(`${n.year}-${n.month+1}-${n.dayOfMonth}`).add(c,"weeks").isSame(Se(),"week");for(let v=0;v<r;v++){const k=Yn(v,s);Ln(e,a,v*he+k,kt,!0,u,o)}a+=kt}for(let c=0;c<t;c++){const f=jr(n,c)*je;di(e,l,d,o),l+=f}},fi=(e,r,t,n,o,s=[])=>{const a=R(`${n.year}-${n.month+1}-${n.dayOfMonth+1}`);for(let l=0;l<r;l++){const d=Yn(l,s);for(let c=0;c<=t;c++){let f;c===Math.floor(t/2)?f=Se():c>Math.floor(t/2)?f=Se().add(c-Math.floor(t/2),"hours"):f=Se().subtract(Math.floor(t/2)-l,"hours");const u=a.isSame(Se(),"day")&&f.isSame(Se(),"hour");Ln(e,c*Ae+Ae/2-.5,l*he+d,Ae,In(f),u,o)}}},hi=(e,r,t,n,o="group")=>{const s=t*he+r*Ye,a=e.canvas.width;e.fillStyle=o==="subcontract"?n.colors.subcontractBorder+"40":o==="provider"?n.colors.subcontractBorder+"2E":o==="warning"?n.colors.unassignedBorder+"26":n.mode==="dark"?n.colors.primary+"80":"#E9EFEC",e.fillRect(0,s,a,Ye)},pi=(e,r,t,n,o,s,a=[],l=-1,d=-1,c=[])=>{if(e.clearRect(0,0,e.canvas.width,e.canvas.height),!!document.getElementById(Yr)){switch(r){case 0:ui(e,t,n,o,s,a);break;case 1:li(e,t,n,o,s,a);break;case 2:fi(e,t,n,o,s,a);break}for(let u=0;u<a.length;u++){const v=u===l?"subcontract":u===d?"warning":c.includes(u)?"provider":"group";hi(e,u,a[u],s,v)}if(r===1){const u=R(`${o.year}-${o.month+1}-${o.dayOfMonth}`),v=t*he+a.length*Ye;e.strokeStyle=s.mode==="dark"?s.colors.today:"#5C8374",e.setLineDash([]);for(let k=0;k<=n;k++)if(u.add(k,"days").date()===1){const x=k*Me+.5;e.beginPath(),e.moveTo(x,0),e.lineTo(x,v),e.stroke()}}}};var gi="Expected a function",Vr=0/0,mi="[object Symbol]",yi=/^\s+|\s+$/g,vi=/^[-+]0x[0-9a-f]+$/i,xi=/^0b[01]+$/i,bi=/^0o[0-7]+$/i,wi=parseInt,Si=typeof _e=="object"&&_e&&_e.Object===Object&&_e,Ci=typeof self=="object"&&self&&self.Object===Object&&self,ki=Si||Ci||Function("return this")(),Mi=Object.prototype,$i=Mi.toString,Di=Math.max,Ei=Math.min,Nn=function(){return ki.Date.now()};function Ti(e,r,t){var n,o,s,a,l,d,c=0,f=!1,u=!1,v=!0;if(typeof e!="function")throw new TypeError(gi);r=Gr(r)||0,Fn(t)&&(f=!!t.leading,u="maxWait"in t,s=u?Di(Gr(t.maxWait)||0,r):s,v="trailing"in t?!!t.trailing:v);function k(g){var h=n,E=o;return n=o=void 0,c=g,a=e.apply(E,h),a}function x(g){return c=g,l=setTimeout(O,r),f?k(g):a}function b(g){var h=g-d,E=g-c,M=r-h;return u?Ei(M,s-E):M}function m(g){var h=g-d,E=g-c;return d===void 0||h>=r||h<0||u&&E>=s}function O(){var g=Nn();if(m(g))return K(g);l=setTimeout(O,b(g))}function K(g){return l=void 0,v&&n?k(g):(n=o=void 0,a)}function z(){l!==void 0&&clearTimeout(l),c=0,n=d=o=l=void 0}function V(){return l===void 0?a:K(Nn())}function S(){var g=Nn(),h=m(g);if(n=arguments,o=this,d=g,h){if(l===void 0)return x(d);if(u)return l=setTimeout(O,r),k(d)}return l===void 0&&(l=setTimeout(O,r)),a}return S.cancel=z,S.flush=V,S}function Fn(e){var r=typeof e;return!!e&&(r=="object"||r=="function")}function _i(e){return!!e&&typeof e=="object"}function Pi(e){return typeof e=="symbol"||_i(e)&&$i.call(e)==mi}function Gr(e){if(typeof e=="number")return e;if(Pi(e))return Vr;if(Fn(e)){var r=typeof e.valueOf=="function"?e.valueOf():e;e=Fn(r)?r+"":r}if(typeof e!="string")return e===0?e:+e;e=e.replace(yi,"");var t=xi.test(e);return t||bi.test(e)?wi(e.slice(2),t?2:8):vi.test(e)?Vr:+e}var zn=Ti;const en=[0,1,2];var Ft=(e=>(e[e.Tour=0]="Tour",e[e.Transfer=1]="Transfer",e))(Ft||{});const Ur=e=>en.includes(e),Dt=e=>{var n;const t=(((n=document.getElementById(qe))==null?void 0:n.clientWidth)||0)-Oe;switch(e){case 1:return Math.ceil(t/Me)*$t;case 2:return Math.ceil(t/Ae)*$t;default:return Math.ceil(t/kt)*$t}},Ai=e=>Dt(e)/$t,tn=(e,r)=>{const t=Dt(r)/2;let n;switch(r){case 1:n=e.subtract(t,"days");break;case 2:n=e.subtract(t,"hours");break;default:n=e.subtract(t,"weeks");break}let o;switch(r){case 1:o=e.add(t,"days");break;case 2:o=e.add(t,"hours");break;default:o=e.add(t,"weeks");break}return{startDate:n,endDate:o}},Oi=(e,r)=>{const t=tn(e,r);return{startDate:t.startDate.toDate(),endDate:t.endDate.toDate()}},Hn=()=>{var t;const e=((t=document.getElementById(qe))==null?void 0:t.clientWidth)||0;return Math.max(0,e-Oe)*$t},Xr=p.createContext({handleGoNext:()=>{},handleScrollNext:()=>{},handleGoPrev:()=>{},handleScrollPrev:()=>{},handleGoToday:()=>{},goToDate:()=>{},zoomIn:()=>{},zoomOut:()=>{},setZoom:()=>{},toggleDisplayActiveUnits:()=>{},updateTilesCoords:()=>{},tilesCoords:[],zoom:0,isNextZoom:!1,isPrevZoom:!1,date:Se(),jumpDate:null,isLoading:!1,cols:0,startDate:{hour:0,dayName:"",dayOfMonth:0,weekOfYear:0,month:0,monthName:"",isCurrentDay:!1,isBusinessDay:!1,year:0},dayOfYear:0,recordsThreshold:0,config:{zoom:0}}),Ii=({data:e,children:r,isLoading:t,config:n,defaultStartDate:o=Se(),onRangeChange:s,handleToggleDisplayActiveUnits:a,onClearFilterData:l,toolbarActions:d})=>{const{zoom:c,maxRecordsPerPage:f=50}=n,[u,v]=p.useState(c),[k,x]=p.useState(Se()),[b,m]=p.useState(null),[O,K]=p.useState(!1),[z,V]=p.useState(Dt(u)),S=en[u]!==en[en.length-1],g=u!==0,h=p.useMemo(()=>Oi(k,u),[k,u]),E=tn(k,u).startDate,M=R(E).dayOfYear(),C=Zr(E),H=p.useRef(null),B=p.useRef(!1),A=p.useRef(null),[I,P]=p.useState([{x:0,y:0}]),Z=p.useCallback((G,j="auto")=>{var X,_,q,te;const y=Hn();switch(G){case"back":return(X=H.current)==null?void 0:X.scrollTo({behavior:j,left:y/3});case"forward":return(_=H.current)==null?void 0:_.scrollTo({behavior:j,left:y/3});case"middle":{const J=y/$t/4;return(q=H.current)==null?void 0:q.scrollTo({behavior:j,left:y/2-J})}default:return(te=H.current)==null?void 0:te.scrollTo({behavior:j,left:y/2})}},[]),L=G=>{P(G)},$=p.useCallback(G=>{const j=Ai(u);let y;switch(u){case 0:y=j*7;break;case 1:y=j;break;case 2:y=Math.ceil(j/Qt);break}zn(()=>{switch((G==="forward"||G==="back")&&(B.current=!0),A.current=G,G){case"back":x(_=>_.subtract(y,"days"));break;case"forward":x(_=>_.add(y,"days"));break;case"middle":x(Se());break}s==null||s(h)},300)()},[s,h,u]);p.useEffect(()=>{A.current&&(Z(A.current),A.current=null)},[k,Z]),p.useEffect(()=>{H.current=document.getElementById(qe),V(Dt(u))},[u]),p.useEffect(()=>{const G=()=>V(Dt(u));return window.addEventListener("resize",G),()=>window.removeEventListener("resize",G)},[u]),p.useEffect(()=>{s==null||s(h)},[s,h]),p.useEffect(()=>{K(!1)},[o]),p.useEffect(()=>{O||(Z("middle"),K(!0),x(o))},[o,O,Z]);const Y=()=>{t||(x(G=>u===2?G.add(Ar,"hours"):G.add(zr,"weeks")),s==null||s(h))},Q=p.useCallback(()=>{t||$("forward")},[t,$]),oe=()=>{t||(x(G=>u===2?G.subtract(Ar,"hours"):G.subtract(zr,"weeks")),s==null||s(h))},W=p.useCallback(()=>{!O||t||$("back")},[O,t,$]),F=p.useCallback(()=>{t||(A.current="middle",x(Se()),m(null),s==null||s(h))},[t,s,h]),N=p.useCallback(G=>{if(t)return;const j=R(G).startOf("day");j.isValid()&&(A.current="middle",x(j),m(j),s==null||s(h))},[t,s,h]);p.useEffect(()=>{if(!b)return;const G=()=>m(null);return document.addEventListener("mousedown",G,{once:!0}),()=>document.removeEventListener("mousedown",G)},[b]);const ne=()=>U(u+1),D=()=>U(u-1),U=G=>{Ur(G)&&(v(G),V(Dt(G)),s==null||s(h))},T=()=>a==null?void 0:a(),{Provider:ee}=Xr;return i.jsx(ee,{value:{data:e,config:n,handleGoNext:Y,handleScrollNext:Q,handleGoPrev:oe,handleScrollPrev:W,handleGoToday:F,goToDate:N,zoomIn:ne,zoomOut:D,setZoom:U,zoom:u,isNextZoom:S,isPrevZoom:g,date:k,jumpDate:b,isLoading:t,cols:z,startDate:C,dayOfYear:M,toggleDisplayActiveUnits:T,tilesCoords:I,updateTilesCoords:L,recordsThreshold:f,onClearFilterData:l,suppressNextSlideRef:B,toolbarActions:d},children:r})},Xe=()=>p.useContext(Xr),Kr=(e,r,t)=>{const n=Math.max(0,r),o=Math.max(0,t);e.canvas.width=n*window.devicePixelRatio,e.canvas.height=o*window.devicePixelRatio,e.canvas.style.width=n+"px",e.canvas.style.height=o+"px",e.scale(window.devicePixelRatio,window.devicePixelRatio)},Jr=()=>{var e;return typeof window<"u"&&!!((e=window.matchMedia)!=null&&e.call(window,"(prefers-reduced-motion: reduce)").matches)},qr=(e,r)=>{if(r.length===0)return e;let t=e,n=0;for(const o of r){const s=o*he+n*Ye;if(e>=s+Ye)n++;else if(e>=s)return o*he+n*Ye-n*Ye}return t-n*Ye},Li=5,Qr=(e,r)=>{const t=Math.abs(r.x-e.x),n=Math.abs(r.y-e.y);return Math.sqrt(t*t+n*n)>Li},Et=(e,r,t)=>{const n=t.getBoundingClientRect();return{x:e-n.left+t.scrollLeft,y:r-n.top+t.scrollTop}},Yi=({data:e,baseData:r,zoom:t,startDate:n,onEventDrop:o,onEventDrag:s,draggableConfig:a={},gridRef:l,separatorRowIndices:d=[]})=>{const c=r?r.length>0&&r[0].data.length>0&&!Array.isArray(r[0].data[0])?r.map(U=>({...U,data:[U.data]})):r:e,{enabled:f=!0,isDraggable:u,resourceOnly:v=!1,isValidDrop:k}=a,[x,b]=p.useState("idle"),[m,O]=p.useState(null),[K,z]=p.useState({x:0,y:0}),[V,S]=p.useState({width:0,height:48}),[g,h]=p.useState(null),[E,M]=p.useState(!0),C=p.useRef({x:0,y:0}),H=p.useRef({x:0,y:0}),B=p.useRef({x:0,y:0}),A=p.useRef(null),I=p.useRef(null),P=p.useRef(0),Z=p.useRef(null),L=p.useCallback(U=>!f||U.draggable===!1?!1:u?u(U):!0,[f,u]),$=p.useCallback((U,T)=>{const ee=qr(T,d),G=Math.floor(ee/he);let j;switch(t){case 0:j=je*7;break;case 1:j=Me;break;case 2:j=Ae;break;default:j=Me}const y=Math.floor(U/j);let X;const _=Se().year(n.year).month(n.month).date(n.dayOfMonth).hour(n.hour).minute(0).second(0).millisecond(0);switch(t){case 0:X=_.add(y*7,"days").toDate();break;case 1:X=_.add(y,"days").toDate();break;case 2:X=_.add(y,"hours").toDate();break;default:X=_.toDate()}return{snappedDate:X,snappedResourceIndex:G}},[t,n,d]),Y=p.useCallback((U,T,ee,G)=>{const j=[],y=T.getTime(),X=ee.getTime(),_=c.find(te=>te.id===G);if(!_)return j;const q=[];for(const te of _.data)Array.isArray(te)?q.push(...te):q.push(te);for(const te of q){if(te.segmentId===U.segmentId)continue;const J=te.startDate.getTime(),ae=te.endDate.getTime();if(y>=J&&y<ae||X>J&&X<=ae||y<=J&&X>=ae){const ce=new Date(Math.max(y,J)),pe=new Date(Math.min(X,ae)),ke=pe.getTime()-ce.getTime();j.push({event:te,conflictStart:ce,conflictEnd:pe,overlapDuration:ke})}}return j},[c]),Q=p.useCallback((U,T,ee,G)=>{const j=[],y=T.getTime(),X=ee.getTime(),_=R(T).format("YYYY-MM-DD"),q=c.find(J=>J.id===G);if(!q)return j;const te=[];for(const J of q.data)Array.isArray(J)?te.push(...J):te.push(J);for(const J of te){if(J.segmentId===U.segmentId)continue;const ae=J.startDate.getTime(),fe=J.endDate.getTime(),ce=R(J.startDate).format("YYYY-MM-DD"),pe=R(J.endDate).format("YYYY-MM-DD"),ke=R(ee).format("YYYY-MM-DD");if(!(ce===_||pe===_||ce===ke||pe===ke||R(J.startDate).isBefore(T,"day")&&R(J.endDate).isAfter(ee,"day"))||y>=ae&&y<fe||X>ae&&X<=fe||y<=ae&&X>=fe)continue;let ue,Ie;fe<=y?(ue=y-fe,Ie="before"):(ue=ae-X,Ie="after"),j.push({event:J,timeGap:ue,position:Ie})}return j.sort((J,ae)=>J.timeGap-ae.timeGap)},[c]),oe=p.useCallback((U,T,ee)=>{const G=$(T,ee);let j,y;if(v)j=U.startDate,y=U.endDate;else{const fe=R(U.endDate).diff(U.startDate);j=G.snappedDate,y=R(j).add(fe,"milliseconds").toDate()}let X=0,_="",q;for(const fe of e){const ce=Math.max(fe.data.length,1);if(G.snappedResourceIndex<X+ce){_=fe.id,q=fe.capacity;break}X+=ce}if(!_)return null;let te=!0;q!==void 0&&U.totalPassengers!==void 0&&(te=U.totalPassengers<=q);const J=Y(U,j,y,_),ae=J.length===0?Q(U,j,y,_):[];return{startDate:j,endDate:y,resourceId:_,resourceIndex:G.snappedResourceIndex,resourceCapacity:q,hasCapacity:te,conflicts:J,hasConflict:J.length>0,nearbyEvents:ae}},[$,e,v,Y,Q]),W=p.useCallback((U,T)=>{if(!s)return;const ee=Date.now();if(ee-P.current<100)return;P.current=ee;const G={event:U,currentStartDate:T.startDate,currentEndDate:T.endDate,currentResourceId:T.resourceId,conflicts:T.conflicts};s(G)},[s]),F=p.useCallback((U,T)=>{if(!L(U)||!l.current)return;T.preventDefault(),T.stopPropagation();const ee=T.target.closest('[style*="left"]');let G=0,j=0;ee&&ee.style.left&&ee.style.top&&(G=parseInt(ee.style.left),j=parseInt(ee.style.top));const y=Et(T.clientX,T.clientY,l.current);C.current={x:G,y:j},H.current={x:T.clientX,y:T.clientY},B.current={x:y.x-G,y:20},Z.current={startDate:U.startDate,endDate:U.endDate,resourceId:""};for(const q of e){for(const te of q.data)if(te.some(J=>J.segmentId===U.segmentId)){Z.current.resourceId=q.id;break}if(Z.current.resourceId)break}O(U),b("potential"),z({x:G,y:j});let X=100,_=48;if(ee){const q=ee.getBoundingClientRect();X=q.width,_=q.height}S({width:X,height:_})},[L,l,e,t]),N=p.useCallback(U=>{if(!l.current)return;let T=l.current;for(;T&&T!==document.body;){const J=window.getComputedStyle(T);if(T.scrollHeight>T.clientHeight&&(J.overflowY==="auto"||J.overflowY==="scroll"||J.overflow==="auto"||J.overflow==="scroll"))break;T=T.parentElement}(!T||T===document.body)&&(T=document.documentElement);const ee=T.getBoundingClientRect(),G=U.clientY,j=50,y=12,X=G-ee.top,_=ee.bottom-G;let q=!1,te=0;X<j&&X>0?(q=!0,te=-y*(1-X/j)):_<j&&_>0&&(q=!0,te=y*(1-_/j)),q?(I.current&&cancelAnimationFrame(I.current),I.current=requestAnimationFrame(()=>{T.scrollTop+=te,x==="dragging"&&N(U)})):I.current&&(cancelAnimationFrame(I.current),I.current=null)},[l,x]),ne=p.useCallback(U=>{if(x==="idle"||x==="animating"||!m||!l.current)return;const T={x:U.clientX,y:U.clientY};if(x==="potential")if(Qr(H.current,T))b("dragging");else return;N(U);const ee=Et(U.clientX,U.clientY,l.current);A.current&&cancelAnimationFrame(A.current),A.current=requestAnimationFrame(()=>{const G={x:ee.x-B.current.x,y:ee.y-B.current.y};z(G);const j=oe(m,ee.x,ee.y);if(j&&k){const y={event:m,currentStartDate:j.startDate,currentEndDate:j.endDate,currentResourceId:j.resourceId,conflicts:j.conflicts};j.hasConflict=!k(y)}if(h(j),j){const y=j.hasCapacity!==!1;M(y),W(m,j)}})},[x,m,l,oe,W,k,N]),D=p.useCallback(async U=>{if(x==="idle"||x==="animating")return;const T={x:U.clientX,y:U.clientY};if(!Qr(H.current,T)||x==="potential"){b("idle"),O(null),h(null);return}if(!m||!g||!Z.current){b("idle"),O(null),h(null);return}if(g.hasCapacity===!1){M(!1),b("animating"),z(C.current),setTimeout(()=>{b("idle"),O(null),h(null),M(!0)},300);return}const G={event:m,originalStartDate:Z.current.startDate,originalEndDate:Z.current.endDate,originalResourceId:Z.current.resourceId,newStartDate:g.startDate,newEndDate:g.endDate,newResourceId:g.resourceId,hasConflict:g.hasConflict,conflicts:g.conflicts};let j=!0;if(o)try{const y=o(G);j=y instanceof Promise?await y:y}catch{j=!1}j?(M(!0),b("idle"),O(null),h(null)):(M(!1),b("animating"),z(C.current),setTimeout(()=>{b("idle"),O(null),h(null),M(!0)},300))},[x,m,g,o,k]);return p.useEffect(()=>{if(x==="potential"||x==="dragging"){const U=ee=>ne(ee),T=ee=>D(ee);return document.addEventListener("mousemove",U),document.addEventListener("mouseup",T),()=>{document.removeEventListener("mousemove",U),document.removeEventListener("mouseup",T)}}else return()=>{}},[x,ne,D]),p.useEffect(()=>()=>{A.current&&(cancelAnimationFrame(A.current),A.current=null),I.current&&(cancelAnimationFrame(I.current),I.current=null)},[]),p.useEffect(()=>{(x==="idle"||x==="animating")&&(A.current&&(cancelAnimationFrame(A.current),A.current=null),I.current&&(cancelAnimationFrame(I.current),I.current=null))},[x]),p.useEffect(()=>{(x==="dragging"||x==="potential")&&(x==="dragging"?(b("animating"),z(C.current),setTimeout(()=>{b("idle"),O(null),h(null)},300)):(b("idle"),O(null),h(null)))},[t]),p.useEffect(()=>{if((x==="dragging"||x==="potential")&&m){let U=!1;for(const T of e){for(const ee of T.data)if(ee.some(G=>G.segmentId===m.segmentId)){U=!0;break}if(U)break}U||(x==="dragging"?(b("animating"),z(C.current),setTimeout(()=>{b("idle"),O(null),h(null)},300)):(b("idle"),O(null),h(null)))}},[e,x,m]),{dragState:x,draggedEvent:m,ghostPosition:K,ghostDimensions:V,dropTarget:g,isValidDrop:E,handleDragStart:F,isDraggable:L,draggingEventId:(m==null?void 0:m.segmentId)||null,resourceOnly:v}},Ni=(e,r,t)=>{const n=Se().year(t.year).month(t.month).date(t.dayOfMonth).hour(r===2?t.hour:0).minute(0).second(0).millisecond(0);switch(r){case 0:return n.add(e*7,"days").toDate();case 2:return n.add(e,"hours").toDate();default:return n.add(e,"days").toDate()}},Fi=(e,r,t,n)=>t===n?t>=e&&t<=r:e<n&&r>t,zi=({data:e,baseData:r,zoom:t,startDate:n,onTimeRangeSelect:o,onMultiTimeRangeSelect:s,clickToAddConfig:a={},gridRef:l,isDragging:d,separatorRowIndices:c=[]})=>{const{enabled:f=!1,isSelectable:u}=a,v=f&&!!o,k=p.useCallback(y=>{let X=0;for(const _ of c)_<=y&&X++;return y*he+X*Ye},[c]),[x,b]=p.useState("idle"),[m,O]=p.useState(null),[K,z]=p.useState(null),[V,S]=p.useState(null),[g,h]=p.useState(!1),[E,M]=p.useState([]),[C,H]=p.useState(!1),B=p.useRef(null),A=p.useRef(null),I=p.useRef(null),P=p.useRef(null),Z=p.useCallback(()=>{switch(t){case 0:return je*7;case 1:return Me;case 2:return Ae;default:return Me}},[t]),L=p.useCallback(y=>Ni(Math.floor(y/Z()),t,n),[t,n,Z]),$=p.useCallback(y=>{const X=qr(y,c),_=Math.floor(X/he);let q=0;for(const te of e){const J=Math.max(te.data.length,1);if(_<q+J)return{resourceId:te.id,resourceIndex:_,resourceLabel:te.label};q+=J}return null},[e,c]),Y=p.useCallback(y=>{const X=Z();return Math.floor(y/X)*X},[Z]),Q=p.useCallback((y,X,_,q=[])=>{const te=[],ae=(r||e).find(pe=>pe.id===y),fe=X.getTime(),ce=_.getTime();if(ae){const pe=ae.data[0],ke=pe&&Array.isArray(pe)?ae.data.flat():ae.data;for(const be of ke){const se=new Date(be.startDate).getTime(),ue=new Date(be.endDate).getTime();if(Fi(fe,ce,se,ue)){const Ie=new Date(Math.max(fe,se)),Ze=new Date(Math.min(ce,ue)),Le=Ze.getTime()-Ie.getTime();te.push({event:be,conflictStart:Ie,conflictEnd:Ze,overlapDuration:Le})}}}for(const pe of q){if(pe.resourceId!==y)continue;const ke=pe.startDate.getTime(),be=pe.endDate.getTime();if(fe<be&&ce>ke){const se=new Date(Math.max(fe,ke)),ue=new Date(Math.min(ce,be)),Ie=ue.getTime()-se.getTime(),Ze={segmentId:`pending-${pe.startDate.getTime()}`,reservationId:`pending-${pe.startDate.getTime()}`,startDate:pe.startDate,endDate:pe.endDate,occupancy:0,title:`New Event (${pe.resourceLabel.title})`,bookingNumber:"",description:"Pending selection"};te.push({event:Ze,conflictStart:se,conflictEnd:ue,overlapDuration:Ie})}}return te},[e,r]),oe=p.useCallback(y=>{if(!v||d||!l.current||y.button!==0)return;const X=y.target;if(X.closest("[data-segment-id]")||X.closest("[data-multi-select-ui]"))return;const _=Et(y.clientX,y.clientY,l.current),q=$(_.y);if(!q)return;B.current={x:y.clientX,y:y.clientY},A.current=q.resourceIndex;const te=Y(_.x),J=Z(),ae=k(q.resourceIndex);O(_),z(_),S({x:te,y:ae,width:J,height:he}),b("selecting")},[v,d,l,$,Y,Z,k]),W=p.useCallback(y=>{z(y);const X=Z(),_=Y((m==null?void 0:m.x)||0),q=Y(y.x),te=k(A.current),J=Math.min(_,q),ae=Math.max(_,q)+X;S({x:J,y:te,width:ae-J,height:he})},[m,Z,Y,k]),F=p.useCallback(()=>{P.current&&(cancelAnimationFrame(P.current),P.current=null)},[]),N=p.useCallback((y,X)=>{const _=document.getElementById(qe);if(!_||!l.current)return;const q=_.getBoundingClientRect(),te=60,J=12,ae=y-(q.left+Oe),fe=q.right-y;let ce=0;ae<te?ce=-J*(1-Math.max(0,ae)/te):fe<te&&(ce=J*(1-Math.max(0,fe)/te)),F(),ce!==0&&(P.current=requestAnimationFrame(()=>{_.scrollLeft+=ce,W(Et(y,X,l.current)),N(y,X)}))},[l,W,F]),ne=p.useCallback(y=>{if(x!=="selecting"||!l.current||A.current===null)return;const X=Et(y.clientX,y.clientY,l.current);I.current&&cancelAnimationFrame(I.current),I.current=requestAnimationFrame(()=>W(X)),N(y.clientX,y.clientY)},[x,l,W,N]),D=p.useCallback(y=>{if(x!=="selecting")return;if(F(),!l.current||!m||!B.current){b("idle"),O(null),z(null),S(null);return}const X=Et(y.clientX,y.clientY,l.current),_=$(m.y);if(!_){b("idle"),O(null),z(null),S(null);return}const q=Math.min(m.x,X.x),te=Math.max(m.x,X.x),J=L(q),ae=L(te),fe=R(ae).endOf("day").toDate();if(u&&!u(_.resourceId,J,fe)){b("idle"),O(null),z(null),S(null);return}const ce=Q(_.resourceId,J,fe,E),pe=ce.length>0,ke={startDate:J,endDate:fe,resourceId:_.resourceId,resourceLabel:_.resourceLabel,zoomLevel:t,hasConflict:pe,conflicts:pe?ce:void 0};if(g)M(be=>[...be,ke]),H(!0);else if(o){const be=o(ke),se=ue=>{ue!=null&&ue.continueMultiSelect&&(h(!0),M([ke]),H(!0))};be instanceof Promise?be.then(se):se(be)}b("idle"),O(null),z(null),S(null),B.current=null,A.current=null},[x,l,m,$,L,u,o,t,g,Q,E,F]),U=p.useCallback(()=>{if(E.length>0&&s){H(!1);const y=s(E),X=_=>{_!=null&&_.continueMultiSelect?H(!0):(M([]),h(!1),H(!1))};y instanceof Promise?y.then(X):X(y);return}M([]),h(!1),H(!1)},[E,s]),T=p.useCallback(()=>{M([]),h(!1),H(!1)},[]),ee=p.useCallback(y=>{M(X=>{const _=X.filter((q,te)=>te!==y);return _.length===0&&(h(!1),H(!1)),_})},[]),G=p.useCallback((y,X)=>{M(_=>_.map((q,te)=>{if(te!==y)return q;const J={...q,...X},ae=_.filter((ce,pe)=>pe!==y),fe=Q(J.resourceId,J.startDate,J.endDate,ae);return{...J,hasConflict:fe.length>0,conflicts:fe.length>0?fe:void 0}}))},[Q]),j=p.useCallback(y=>{y.key==="Escape"&&(x==="selecting"?(F(),b("idle"),O(null),z(null),S(null),B.current=null,A.current=null):g&&E.length>0&&(M([]),h(!1),H(!1)))},[x,g,E.length,F]);return p.useEffect(()=>{if(x==="selecting")return document.addEventListener("mousemove",ne),document.addEventListener("mouseup",D),document.addEventListener("keydown",j),()=>{document.removeEventListener("mousemove",ne),document.removeEventListener("mouseup",D),document.removeEventListener("keydown",j)}},[x,ne,D,j]),p.useEffect(()=>{if(g&&E.length>0)return document.addEventListener("keydown",j),()=>{document.removeEventListener("keydown",j)}},[g,E.length,j]),p.useEffect(()=>()=>{I.current&&(cancelAnimationFrame(I.current),I.current=null),F()},[F]),p.useEffect(()=>{d&&x==="selecting"&&(F(),b("idle"),O(null),z(null),S(null),B.current=null,A.current=null)},[d,x,F]),{selectionState:x,selectionStart:m,selectionEnd:K,selectionBox:V,handleGridMouseDown:oe,isEnabled:v,pendingSelections:E,confirmSelections:U,clearSelections:T,removeSelection:ee,updateSelection:G,isMultiSelectActive:g,hasUnconfirmedSelections:C}},Hi=w.div`
  height: calc(100vh - headerHeight);
  position: relative;
`,Bi=w.div`
  position: relative;
`,Wi=w.canvas``;w.canvas``;const ji=w.canvas`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  opacity: 0;
`,Rr=w.span`
  width: 1px;
  height: 100%;
  position: absolute;
  top: 0;
  left: ${({position:e})=>e==="left"?0:"auto"};
  right: ${({position:e})=>e==="right"?0:"auto"};
`,Zi=[],Vi=p.forwardRef(function({zoom:r,rows:t,data:n,baseData:o,onTileClick:s,onTileContextMenu:a,onEventDrop:l,onEventDrag:d,draggableConfig:c,onDragStateChange:f,onTimeRangeSelect:u,onMultiTimeRangeSelect:v,clickToAddConfig:k,separatorRowIndices:x=[],subcontractSeparatorIndex:b=-1,warningSeparatorIndex:m=-1,providerSeparatorIndices:O=Zi,fadingUnitIds:K},z){const V=p.useRef(!1),{handleScrollNext:S,handleScrollPrev:g,date:h,isLoading:E,cols:M,startDate:C,suppressNextSlideRef:H,config:B}=Xe(),A=p.useRef(null),I=p.useRef(null),P=p.useRef(t),Z=p.useRef(h),L=p.useRef(null),$=p.useRef(null),Y=p.useRef(null),Q=p.useRef(null),[oe,W]=p.useState(!1),F=Jt(),{dragState:N,draggedEvent:ne,ghostPosition:D,ghostDimensions:U,dropTarget:T,isValidDrop:ee,handleDragStart:G,isDraggable:j,draggingEventId:y,resourceOnly:X}=Yi({data:n,baseData:o||n,zoom:r,startDate:C,onEventDrop:l,onEventDrag:d,draggableConfig:c,gridRef:Q,separatorRowIndices:x});p.useEffect(()=>{const ge=N==="dragging"||N==="potential";W(ge),f&&f(ge)},[N,f]);const _=p.useRef(!1),q=p.useRef(h),te=p.useRef(null);p.useEffect(()=>{var ie;const ge=q.current;if(q.current=h,!_.current){_.current=!0;return}if(H!=null&&H.current){H.current=!1;return}const $e=Q.current;if(!($e!=null&&$e.animate))return;const Be=h.isAfter(ge)?48:-48;(ie=te.current)==null||ie.cancel(),$e.style.willChange="transform";const De=$e.animate([{transform:`translateX(${Be}px)`,opacity:.4},{transform:"translateX(0)",opacity:1}],{duration:600,easing:"cubic-bezier(0.16, 1, 0.3, 1)"}),tt=()=>{$e.style.willChange=""};De.onfinish=tt,De.oncancel=tt,te.current=De},[h,H]);const{selectionState:J,selectionBox:ae,handleGridMouseDown:fe,pendingSelections:ce,confirmSelections:pe,clearSelections:ke,removeSelection:be,updateSelection:se,isMultiSelectActive:ue,hasUnconfirmedSelections:Ie}=zi({data:n,baseData:o||n,zoom:r,startDate:C,onTimeRangeSelect:u,onMultiTimeRangeSelect:v,clickToAddConfig:k,gridRef:Q,isDragging:oe,separatorRowIndices:x}),Ze=p.useCallback(ge=>{ge.preventDefault()},[]),Le=p.useCallback(ge=>{ge.preventDefault()},[]),_t=x.length*Ye,et=p.useCallback(ge=>{const $e=Hn(),Be=t*he+1+_t;Kr(ge,$e,Be),pi(ge,r,t,M,C,F,x,b,m,O)},[M,C,t,r,F,x,b,m,O,_t]);return p.useEffect(()=>{if(!A.current)return;const ge=A.current.getContext("2d");if(!ge)return;const $e=()=>et(ge);return window.addEventListener("resize",$e),()=>window.removeEventListener("resize",$e)},[et]),p.useEffect(()=>{var le;const ge=P.current,$e=Z.current;if(P.current=t,Z.current=h,ge===t||!h.isSame($e,"day")||Jr())return;const Be=A.current,De=I.current;if(!Be||!De||Be.width===0||Be.height===0)return;const tt=De.getContext("2d");if(!tt)return;De.width=Be.width,De.height=Be.height,De.style.width=Be.style.width,De.style.height=Be.style.height,tt.setTransform(1,0,0,1,0,0),tt.clearRect(0,0,De.width,De.height),tt.drawImage(Be,0,0),(le=L.current)==null||le.cancel(),De.style.opacity="1";const ie=De.animate([{opacity:1},{opacity:0}],{duration:260,easing:"ease"});ie.onfinish=()=>{De.style.opacity="0"},L.current=ie},[t,h]),p.useEffect(()=>{const ge=A.current;if(!ge)return;ge.style.letterSpacing="1px";const $e=ge.getContext("2d");$e&&et($e)},[h,t,r,et]),p.useEffect(()=>{if(!$.current)return;const ge=new IntersectionObserver($e=>{$e[0].isIntersecting&&!V.current&&(V.current=!0,S(),setTimeout(()=>{V.current=!1},1e3))},{root:document.getElementById(qe)});return ge.observe($.current),()=>{ge.disconnect()}},[S]),p.useEffect(()=>{if(!Y.current)return;const ge=new IntersectionObserver($e=>{$e[0].isIntersecting&&!V.current&&(V.current=!0,g(),setTimeout(()=>{V.current=!1},1e3))},{root:document.getElementById(qe),rootMargin:`0px 0px 0px -${Oe}px`});return ge.observe(Y.current),()=>{ge.disconnect()}},[g]),i.jsxs(Hi,{id:Yr,children:[i.jsxs(Bi,{ref:ge=>{typeof z=="function"?z(ge):z&&(z.current=ge),Q.current=ge},onMouseDown:fe,style:{cursor:u?"crosshair":"default"},children:[i.jsx(Rr,{position:"left",ref:Y}),i.jsx(Xn,{isLoading:E,position:"left"}),i.jsx(Wi,{ref:A,onDragStart:Ze,onDragOver:Le,style:{userSelect:N==="dragging"?"none":"auto"}}),i.jsx(ji,{ref:I,"aria-hidden":!0}),i.jsx(Nd,{zoom:r,startDate:C}),i.jsx(Hd,{zoom:r,startDate:C}),i.jsx(Gl,{data:n,zoom:r,onTileClick:s,onTileContextMenu:a,onDragStart:G,isDraggable:j,draggingEventId:y,separatorRowIndices:x,fadingUnitIds:K,highlightedSegmentId:(B==null?void 0:B.highlightedSegmentId)??null,focusedUnitIds:(B==null?void 0:B.focusedUnitIds)??null,leavingSegmentIds:(B==null?void 0:B.leavingSegmentIds)??null,ghostProject:(B==null?void 0:B.ghostProject)??null}),i.jsx(Rr,{ref:$,position:"right"}),i.jsx(Xn,{isLoading:E,position:"right"}),(N==="dragging"||N==="animating")&&i.jsx(vd,{draggedEvent:ne,ghostPosition:D,ghostDimensions:U,dropTarget:T,isValidDrop:ee,dragState:N,zoom:r,data:n,resourceOnly:X,separatorRowIndices:x}),i.jsx(wd,{selectionBox:ae,isSelecting:J==="selecting"}),ue&&ce.length>0&&i.jsx(Ld,{selections:ce,data:n,zoom:r,startDate:C,onRemove:be,onUpdate:se,separatorRowIndices:x})]}),ue&&Ie&&ce.length>0&&i.jsx(Td,{selections:ce,onConfirm:pe,onClear:ke,onRemove:be})]})}),Ce=(e,r="12h")=>R(e).format(r==="24h"?"HH:mm":"h:mm A"),eo=e=>{const r=Ve.duration(e,"seconds"),t=r.hours(),n=r.minutes();return{hours:t,minutes:n}},to=e=>{let r=0,t=0,n=0;return e.forEach(o=>{r+=o.minutes;const s=Math.floor(r/Pe);t+=o.hours+s,n+=r%Pe,n>=Pe&&(t++,n-=Pe)}),{hours:t,minutes:n}},no=(e,r)=>{let t=Nr;switch(r){case 0:t=ci;break;case 1:t=Nr;break;case 2:t=1;break}const n=()=>{let s=t-e.hours-1,a=Pe-e.minutes;return a===Pe&&(s++,a=0),{hours:Math.max(0,s),minutes:s<0?0:a}},o=()=>{const s=e.hours-t,a=e.minutes;return{hours:Math.max(0,s),minutes:s<0?0:a}};return{free:n(),overtime:o()}},Gi=(e,r,t)=>{const n=r.isoWeek(),o=e.map(c=>{const f=R(c.startDate).isoWeek(),u=R(c.startDate).isoWeekday(),v=R(c.endDate).isoWeek(),k=R(c.endDate).isoWeekday(),{hours:x,minutes:b}=eo(c.occupancy);if(n===f){const m=(at+1-u)*x,O=(at+1-u)*b;return{hours:Math.max(0,m),minutes:O}}else if(n===v){const m=k>at?at*x:k*x,O=k>at?at*b:k*b;return{hours:m,minutes:O}}else if(R(r).isBetween(c.startDate,c.endDate))return{hours:at*x,minutes:at*b};return{hours:0,minutes:0}}),{hours:s,minutes:a}=to(o),{free:l,overtime:d}=no({hours:s,minutes:a},t);return{taken:{hours:Math.max(0,s),minutes:Math.max(0,a)},free:l,overtime:d}},Ui=(e,r,t,n)=>{const o=r.isoWeekday(),s=e.map(f=>{const{hours:u,minutes:v}=eo(f.occupancy);return o<=(n?7:5)?{hours:u,minutes:v}:{hours:0,minutes:0}}),{hours:a,minutes:l}=to(s),{free:d,overtime:c}=no({hours:a,minutes:l},t);return{taken:{hours:Math.max(0,a),minutes:Math.max(0,l)},free:d,overtime:c}},Xi=(e,r)=>{let t=0;e.forEach(l=>{const d=R(l.startDate).hour(),c=R(l.endDate).hour(),f=r.hour(),u=R(l.endDate).minute(),v=R(l.startDate).minute();d<f&&c>f?t+=Pe:d===f&&c===f&&v&&u?t+=u?u-v:Pe-v:d===f&&c>=f?t+=v?Pe-v:Pe:c===f&&u&&(t+=u)});const n=Math.floor(t/Pe),o=t%Pe,s=n||o?0:1,a=n?0:o?Pe-o:0;return{taken:{hours:n,minutes:o},free:{hours:s,minutes:a},overtime:{hours:0,minutes:0}}},Ki=(e,r,t,n,o=!1)=>{if(r<0)return{taken:{hours:0,minutes:0},free:{hours:0,minutes:0},overtime:{hours:0,minutes:0}};const s=e.flat(2).filter(a=>n===1?R(t).isBetween(a.startDate,a.endDate,"day","[]"):n===2?R(t).isBetween(a.startDate,a.endDate,"hour","[]"):R(a.startDate).isBetween(R(t),R(t).add(6,"days"),"day","[]")||R(t).isBetween(R(a.startDate),R(a.endDate),"day","[]"));switch(n){case 1:return Ui(s,t,n,o);case 2:return Xi(s,t);default:return Gi(s,t,n)}},Ji=(e,r,t,n,o,s,a=!1,l="12h")=>{let d="weeks",c;switch(s){case 0:d="weeks",c=kt;break;case 1:d="days",c=Me;break;case 2:d="hours",c=Ae;break}const f=Math.ceil(s===2?(t.x-.5*c)/c:t.x/c),u=R(`${r.year}-${r.month+1}-${r.dayOfMonth}T${r.hour}:00:00`).add(f-1,d),v=Math.ceil(t.y/he),k=n.findIndex((K,z,V)=>V.slice(0,z+1).reduce((g,h)=>g+h,0)>=v),x=s===2?(f+1)*c:f*c,b=(v-1)*he+he,m=Ki(o[k],k,u,s,a),O=R(e.startDate).isSame(R(e.endDate),"day");return{coords:{x,y:b},mouseCoords:t,resourceIndex:k,disposition:m,reservationData:{startTime:Ce(e.startDate,l),startDate:R(e.startDate).format("MMM D, YYYY"),endTime:Ce(e.endDate,l),endDate:R(e.endDate).format("MMM D, YYYY"),client:e.subtitle??"",eventName:e.title,reservationType:e.eventType,bookingNumber:e.bookingNumber,groupName:e.groupName,driver:e.driver,flightNumber:e.flightNumber,serviceNotes:e.serviceNotes,reservationNotes:e.reservationNotes,departureAddress:e.departureAddress,destinationAddress:e.destinationAddress,returnAddress:e.returnAddress,isOneDayEvent:O,passengers:e.totalPassengers,readiness:e.readiness,readinessNote:e.readinessNote,subcontractConfirmed:e.subcontractConfirmed,subcontractDetails:e.subcontractDetails}}};function qi(e,r){if(e.length<=1)return[];if(e.length<=r){const o=[];for(let s=1;s<e.length;s++)o.push(s);return o}const t=[];for(let o=1;o<e.length;o++)t.push({index:o,gap:e[o]-e[o-1]});t.sort((o,s)=>s.gap-o.gap);const n=Math.min(r-1,t.length);return t.slice(0,n).map(o=>o.index).sort((o,s)=>o-s)}function Qi(e){const r={categories:[],capacityToCategoryId:new Map},t=new Set;for(const f of e)!f.isSubcontract&&!f.isUnassigned&&f.capacity!=null&&t.add(f.capacity);const n=[...t].sort((f,u)=>f-u);if(n.length<2)return r;const o=Math.min(5,n.length),s=qi(n,o),a=[];let l=0;for(const f of s)a.push({min:n[l],max:n[f-1],values:n.slice(l,f)}),l=f;a.push({min:n[l],max:n[n.length-1],values:n.slice(l)});const d=[],c=new Map;return a.forEach((f,u)=>{const v="__auto_cat_"+u,k=f.min===f.max?f.min+" pax":f.min+"-"+f.max+" pax";d.push({id:v,name:k,minPassengers:f.min,maxPassengers:f.max});for(const x of f.values)c.set(x,v)}),{categories:d,capacityToCategoryId:c}}const Ri=(e,r,t,n)=>{const o=[];let s=0,a=[],l=0;return r.length>n?(r.forEach((d,c)=>{const f={id:e[c].id,label:e[c].label,data:d,capacity:e[c].capacity,isSubcontract:e[c].isSubcontract,isUnassigned:e[c].isUnassigned,provider:e[c].provider,categoryId:e[c].categoryId};l>=n&&(o.push(a),s+=a.length,a=[],l=0),l++,a.push(f)}),t.slice(s).length<=n&&(a=[],r.slice(s).forEach((d,c)=>{const f={id:e[c+s].id,label:e[c+s].label,data:d,capacity:e[c+s].capacity,isSubcontract:e[c+s].isSubcontract,isUnassigned:e[c+s].isUnassigned,provider:e[c+s].provider,categoryId:e[c+s].categoryId};a.push(f),c===r.length-s-1&&o.push(a)})),o):(r.forEach((d,c)=>{const f={id:e[c].id,label:e[c].label,data:d,capacity:e[c].capacity,isSubcontract:e[c].isSubcontract,isUnassigned:e[c].isUnassigned,provider:e[c].provider,categoryId:e[c].categoryId};a.push(f)}),o.push(a),o)},ea=e=>{const r=[];for(const t of e){let n=!1;if(r.length)for(const o of r){let s=!1;for(let a=0;a<o.length;a++){const l=R(t.startDate).startOf("day"),d=R(t.endDate).startOf("day"),c=R(o[a].startDate).startOf("day"),f=R(o[a].endDate).startOf("day");if(l.isBetween(c,f,null,"[]")||d.isBetween(c,f,null,"[]")||l.isBefore(c,"minute")&&d.isAfter(f,"minute")||l.isAfter(c,"minute")&&d.isBefore(f,"minute")){s=!0;break}}if(!s){o.push(t),n=!0;break}}n||r.push([t])}return r},ro=new WeakMap,ta=e=>{const r=ro.get(e);if(r)return r;const t=[...e].sort((o,s)=>{const a=R(o.startDate),l=R(s.startDate),d=a.startOf("day").diff(l.startOf("day"),"day");return d!==0?d:a.diff(l)}),n=ea(t);return ro.set(e,n),n},na=e=>{const r=[[],[]],[t,n]=e.reduce((o,s)=>{const a=ta(s.data);return o[0].push(a),o[1].push(Math.max(a.length,1)),o},r);return{projectsPerPerson:t,rowsPerPerson:n}},ra=e=>e?e.map(r=>r.data.length).reduce((r,t)=>r+Math.max(t,1),0):0,oa=e=>{const{recordsThreshold:r}=Xe(),[t,n]=p.useState(0),[o,s]=p.useState(0),a=p.useRef(null);p.useEffect(()=>{a.current=document.getElementById(qe)},[]);const{projectsPerPerson:l,rowsPerPerson:d}=p.useMemo(()=>na(e),[e]),c=p.useMemo(()=>Ri(e,l,d,r),[e,l,r,d]),f=p.useCallback(()=>{c[o].length&&a.current&&(a.current.scroll({top:0}),n(m=>m+c[Math.max(o,0)].length),s(m=>Math.min(m+1,c.length-1)),window.scroll({top:0}))},[o,c]),u=p.useCallback(()=>{c[o].length&&(n(m=>Math.max(m-c[o-1].length,0)),s(m=>Math.max(m-1,0)))},[o,c]),v=p.useCallback(()=>{n(0),s(0)},[]),k=t+c[o].length,x=p.useMemo(()=>d.slice(t,k),[k,d,t]),b=p.useMemo(()=>l.slice(t,k),[k,l,t]);return{page:c[o],currentPageNum:o,pagesAmount:c.length,projectsPerPerson:b,rowsPerItem:x,totalRowsPerPage:ra(c[o]),next:f,previous:u,reset:v}},Qe="__subcontract__",nn=e=>`${Qe}:${e}`,Bn=e=>{const r=[],t=new Map;for(const o of e){if(!o.provider){r.push(o);continue}const s=t.get(o.provider.id)??{id:o.provider.id,name:o.provider.name,items:[]};s.items.push(o),t.set(o.provider.id,s)}const n=[...t.values()].sort((o,s)=>o.name.localeCompare(s.name));return{loose:r,providers:n}};var Wn={},sa={get exports(){return Wn},set exports(e){Wn=e}};(function(e,r){(function(t,n){e.exports=n()})(_e,function(){return{name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(t){var n=["th","st","nd","rd"],o=t%100;return"["+t+(n[(o-20)%10]||n[o]||n[0])+"]"}}})})(sa);const ia=Wn;var jn={},aa={get exports(){return jn},set exports(e){jn=e}};(function(e,r){(function(t,n){e.exports=n(pt)})(_e,function(t){function n(v){return v&&typeof v=="object"&&"default"in v?v:{default:v}}var o=n(t);function s(v){return v%10<5&&v%10>1&&~~(v/10)%10!=1}function a(v,k,x){var b=v+" ";switch(x){case"m":return k?"minuta":"minutę";case"mm":return b+(s(v)?"minuty":"minut");case"h":return k?"godzina":"godzinę";case"hh":return b+(s(v)?"godziny":"godzin");case"MM":return b+(s(v)?"miesiące":"miesięcy");case"yy":return b+(s(v)?"lata":"lat")}}var l="stycznia_lutego_marca_kwietnia_maja_czerwca_lipca_sierpnia_września_października_listopada_grudnia".split("_"),d="styczeń_luty_marzec_kwiecień_maj_czerwiec_lipiec_sierpień_wrzesień_październik_listopad_grudzień".split("_"),c=/D MMMM/,f=function(v,k){return c.test(k)?l[v.month()]:d[v.month()]};f.s=d,f.f=l;var u={name:"pl",weekdays:"niedziela_poniedziałek_wtorek_środa_czwartek_piątek_sobota".split("_"),weekdaysShort:"ndz_pon_wt_śr_czw_pt_sob".split("_"),weekdaysMin:"Nd_Pn_Wt_Śr_Cz_Pt_So".split("_"),months:f,monthsShort:"sty_lut_mar_kwi_maj_cze_lip_sie_wrz_paź_lis_gru".split("_"),ordinal:function(v){return v+"."},weekStart:1,yearStart:4,relativeTime:{future:"za %s",past:"%s temu",s:"kilka sekund",m:a,mm:a,h:a,hh:a,d:"1 dzień",dd:"%d dni",M:"miesiąc",MM:a,y:"rok",yy:a},formats:{LT:"HH:mm",LTS:"HH:mm:ss",L:"DD.MM.YYYY",LL:"D MMMM YYYY",LLL:"D MMMM YYYY HH:mm",LLLL:"dddd, D MMMM YYYY HH:mm"}};return o.default.locale(u,null,!0),u})})(aa);const ca=jn;var Zn={},la={get exports(){return Zn},set exports(e){Zn=e}};(function(e,r){(function(t,n){e.exports=n(pt)})(_e,function(t){function n(d){return d&&typeof d=="object"&&"default"in d?d:{default:d}}var o=n(t),s={s:"ein paar Sekunden",m:["eine Minute","einer Minute"],mm:"%d Minuten",h:["eine Stunde","einer Stunde"],hh:"%d Stunden",d:["ein Tag","einem Tag"],dd:["%d Tage","%d Tagen"],M:["ein Monat","einem Monat"],MM:["%d Monate","%d Monaten"],y:["ein Jahr","einem Jahr"],yy:["%d Jahre","%d Jahren"]};function a(d,c,f){var u=s[f];return Array.isArray(u)&&(u=u[c?0:1]),u.replace("%d",d)}var l={name:"de",weekdays:"Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"),weekdaysShort:"So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),weekdaysMin:"So_Mo_Di_Mi_Do_Fr_Sa".split("_"),months:"Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),monthsShort:"Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.".split("_"),ordinal:function(d){return d+"."},weekStart:1,yearStart:4,formats:{LTS:"HH:mm:ss",LT:"HH:mm",L:"DD.MM.YYYY",LL:"D. MMMM YYYY",LLL:"D. MMMM YYYY HH:mm",LLLL:"dddd, D. MMMM YYYY HH:mm"},relativeTime:{future:"in %s",past:"vor %s",s:a,m:a,mm:a,h:a,hh:a,d:a,dd:a,M:a,MM:a,y:a,yy:a}};return o.default.locale(l,null,!0),l})})(la);const da=Zn;var Vn={},ua={get exports(){return Vn},set exports(e){Vn=e}};(function(e,r){(function(t,n){e.exports=n(pt)})(_e,function(t){function n(f){return f&&typeof f=="object"&&"default"in f?f:{default:f}}var o=n(t),s="sausio_vasario_kovo_balandžio_gegužės_birželio_liepos_rugpjūčio_rugsėjo_spalio_lapkričio_gruodžio".split("_"),a="sausis_vasaris_kovas_balandis_gegužė_birželis_liepa_rugpjūtis_rugsėjis_spalis_lapkritis_gruodis".split("_"),l=/D[oD]?(\[[^\[\]]*\]|\s)+MMMM?|MMMM?(\[[^\[\]]*\]|\s)+D[oD]?/,d=function(f,u){return l.test(u)?s[f.month()]:a[f.month()]};d.s=a,d.f=s;var c={name:"lt",weekdays:"sekmadienis_pirmadienis_antradienis_trečiadienis_ketvirtadienis_penktadienis_šeštadienis".split("_"),weekdaysShort:"sek_pir_ant_tre_ket_pen_šeš".split("_"),weekdaysMin:"s_p_a_t_k_pn_š".split("_"),months:d,monthsShort:"sau_vas_kov_bal_geg_bir_lie_rgp_rgs_spa_lap_grd".split("_"),ordinal:function(f){return f+"."},weekStart:1,relativeTime:{future:"už %s",past:"prieš %s",s:"kelias sekundes",m:"minutę",mm:"%d minutes",h:"valandą",hh:"%d valandas",d:"dieną",dd:"%d dienas",M:"mėnesį",MM:"%d mėnesius",y:"metus",yy:"%d metus"},format:{LT:"HH:mm",LTS:"HH:mm:ss",L:"YYYY-MM-DD",LL:"YYYY [m.] MMMM D [d.]",LLL:"YYYY [m.] MMMM D [d.], HH:mm [val.]",LLLL:"YYYY [m.] MMMM D [d.], dddd, HH:mm [val.]",l:"YYYY-MM-DD",ll:"YYYY [m.] MMMM D [d.]",lll:"YYYY [m.] MMMM D [d.], HH:mm [val.]",llll:"YYYY [m.] MMMM D [d.], ddd, HH:mm [val.]"},formats:{LT:"HH:mm",LTS:"HH:mm:ss",L:"YYYY-MM-DD",LL:"YYYY [m.] MMMM D [d.]",LLL:"YYYY [m.] MMMM D [d.], HH:mm [val.]",LLLL:"YYYY [m.] MMMM D [d.], dddd, HH:mm [val.]",l:"YYYY-MM-DD",ll:"YYYY [m.] MMMM D [d.]",lll:"YYYY [m.] MMMM D [d.], HH:mm [val.]",llll:"YYYY [m.] MMMM D [d.], ddd, HH:mm [val.]"}};return o.default.locale(c,null,!0),c})})(ua);const fa=Vn;var Gn={},ha={get exports(){return Gn},set exports(e){Gn=e}};(function(e,r){(function(t,n){e.exports=n(pt)})(_e,function(t){function n(a){return a&&typeof a=="object"&&"default"in a?a:{default:a}}var o=n(t),s={name:"es",monthsShort:"ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_"),weekdays:"domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"),weekdaysShort:"dom._lun._mar._mié._jue._vie._sáb.".split("_"),weekdaysMin:"do_lu_ma_mi_ju_vi_sá".split("_"),months:"enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split("_"),weekStart:1,formats:{LT:"H:mm",LTS:"H:mm:ss",L:"DD/MM/YYYY",LL:"D [de] MMMM [de] YYYY",LLL:"D [de] MMMM [de] YYYY H:mm",LLLL:"dddd, D [de] MMMM [de] YYYY H:mm"},relativeTime:{future:"en %s",past:"hace %s",s:"unos segundos",m:"un minuto",mm:"%d minutos",h:"una hora",hh:"%d horas",d:"un día",dd:"%d días",M:"un mes",MM:"%d meses",y:"un año",yy:"%d años"},ordinal:function(a){return a+"º"}};return o.default.locale(s,null,!0),s})})(ha);const pa=[{id:"en",lang:{feelingEmpty:"I feel so empty...",free:"Free",loadNext:"Next",loadPrevious:"Previous",over:"over",taken:"Taken",topbar:{filters:"Filters",next:"next",prev:"prev",today:"Today",view:"View"},search:"search",week:"week",conflicts:{detected:"Conflict",detectedPlural:"Conflicts",detectedSuffix:"Detected",conflictsWith:"Conflicts with",movingTo:"Moving to",currentlyAt:"Currently at",conflictTime:"Conflict time",to:"to",nearbyEvent:"Nearby Event",nearbyEvents:"Nearby Events",before:"before",after:"after",gap:"gap",yourEvent:"Your event",sameDay:"Same day",changeStart:"Change start time",changeEnd:"Change end time",changeBoth:"Change times"},multiSelect:{selectionsPending:"selection(s) pending",selectionPending:"selection pending",clickToRemove:"Click × on selections to remove",pressEscToClear:"Press Esc to clear all",clearAll:"Clear All",confirmSelection:"Confirm Selection",confirmSelections:"Confirm Selections",conflictWarning:"1 selection has conflicts",conflictsWarning:"{count} selections have conflicts",confirmWithConflict:"Confirm with Conflict",confirmWithConflicts:"Confirm with Conflicts"},tooltip:{client:"Client",schedule:"Schedule",startDate:"Start",endDate:"End",groupName:"Group Name",driver:"Driver",flightNumber:"Flight",serviceNotes:"Service Notes",reservationNotes:"Reservation Notes",tour:"Tour",transfer:"Transfer",oneDay:"One-day",passengers:"Pax"},subcontract:"Subcontract",unassigned:"No unit assigned"},translateCode:"en-GB",dayjsTranslations:ia},{id:"pl",lang:{feelingEmpty:"Czuję się taki pusty...",free:"Wolne",loadNext:"Następne",loadPrevious:"Poprzednie",over:"ponad",taken:"Zajęte",topbar:{filters:"Filtry",next:"następny",prev:"poprzedni",today:"Dziś",view:"Widok"},search:"szukaj",week:"tydzień",conflicts:{detected:"Konflikt",detectedPlural:"Konflikty",detectedSuffix:"Wykryto",conflictsWith:"Konflikt z",movingTo:"Przenoszenie do",currentlyAt:"Obecnie o",conflictTime:"Czas konfliktu",to:"do",nearbyEvent:"Bliskie wydarzenie",nearbyEvents:"Bliskie wydarzenia",before:"przed",after:"po",gap:"przerwa",yourEvent:"Twoje wydarzenie",sameDay:"Ten sam dzień",changeStart:"Zmień czas rozpoczęcia",changeEnd:"Zmień czas zakończenia",changeBoth:"Zmień czasy"},multiSelect:{selectionsPending:"wybór(y) oczekujące",selectionPending:"wybór oczekujący",clickToRemove:"Kliknij × aby usunąć",pressEscToClear:"Naciśnij Esc aby wyczyścić",clearAll:"Wyczyść Wszystko",confirmSelection:"Potwierdź Wybór",confirmSelections:"Potwierdź Wybory",conflictWarning:"1 wybór ma konflikty",conflictsWarning:"{count} wyborów ma konflikty",confirmWithConflict:"Potwierdź z Konfliktem",confirmWithConflicts:"Potwierdź z Konfliktami"},tooltip:{client:"Klient",schedule:"Harmonogram",startDate:"Początek",endDate:"Koniec",groupName:"Nazwa Grupy",driver:"Kierowca",flightNumber:"Lot",serviceNotes:"Uwagi Serwisowe",reservationNotes:"Uwagi Rezerwacji",tour:"Wycieczka",transfer:"Transfer",oneDay:"Jednodniowy",passengers:"Pax"},subcontract:"Podwykonawca",unassigned:"Nie przypisano pojazdu"},translateCode:"pl-PL",dayjsTranslations:ca},{id:"es",lang:{feelingEmpty:"Sin datos para mostrar",free:"Libre",loadNext:"Siguiente",loadPrevious:"Anterior",over:"terminado",taken:"Transcurrido",topbar:{filters:"Unidades con reservas",next:"siguiente",prev:"anterior",today:"Hoy",view:"Vista"},search:"buscar",week:"semana",conflicts:{detected:"Conflicto",detectedPlural:"Conflictos",detectedSuffix:"Detectado",conflictsWith:"Conflicto con",movingTo:"Moviendo a",currentlyAt:"Actualmente en",conflictTime:"Hora de conflicto",to:"a",nearbyEvent:"Evento Cercano",nearbyEvents:"Eventos Cercanos",before:"antes",after:"después",gap:"espacio",yourEvent:"Tu evento",sameDay:"Mismo día",changeStart:"Cambiar hora de inicio",changeEnd:"Cambiar hora de fin",changeBoth:"Cambiar horarios"},multiSelect:{selectionsPending:"selección(es) pendiente(s)",selectionPending:"selección pendiente",clickToRemove:"Haz clic en × para eliminar",pressEscToClear:"Presiona Esc para limpiar todo",clearAll:"Limpiar Todo",confirmSelection:"Revisar Selección",confirmSelections:"Revisar Selecciones",conflictWarning:"1 selección tiene conflictos",conflictsWarning:"{count} selecciones tienen conflictos",confirmWithConflict:"Revisar con Conflicto",confirmWithConflicts:"Revisar con Conflictos"},tooltip:{client:"Cliente",schedule:"Horario",startDate:"Inicio",endDate:"Fin",groupName:"Nombre del Grupo",driver:"Conductor",flightNumber:"Vuelo",serviceNotes:"Notas de Servicio",reservationNotes:"Notas de Reserva",tour:"Gira",transfer:"Transfer",oneDay:"One Day",passengers:"Pax"},subcontract:"Subcontrato",unassigned:"Sin unidad asignada"},translateCode:"es-ES",dayjsTranslations:Gn},{id:"lt",lang:{feelingEmpty:"Jaučiuosi toks tuščias...",free:"Laisva",loadNext:"Kitas",loadPrevious:"Ankstesnis",over:"virš",taken:"Užimta",topbar:{filters:"Filtras",next:"kitas",prev:"ankstesnis",today:"Šiandien",view:"Rodinys"},search:"ieškoti",week:"savaitė",conflicts:{detected:"Konfliktas",detectedPlural:"Konfliktai",detectedSuffix:"Aptikta",conflictsWith:"Konfliktas su",movingTo:"Perkeliama į",currentlyAt:"Šiuo metu",conflictTime:"Konflikto laikas",to:"iki",nearbyEvent:"Artimas įvykis",nearbyEvents:"Artimi įvykiai",before:"prieš",after:"po",gap:"tarpas",yourEvent:"Jūsų įvykis",sameDay:"Ta pati diena",changeStart:"Keisti pradžios laiką",changeEnd:"Keisti pabaigos laiką",changeBoth:"Keisti laikus"},multiSelect:{selectionsPending:"pasirinkimas(-ai) laukia",selectionPending:"pasirinkimas laukia",clickToRemove:"Spustelėkite × norėdami pašalinti",pressEscToClear:"Paspauskite Esc norėdami išvalyti",clearAll:"Išvalyti Viską",confirmSelection:"Patvirtinti Pasirinkimą",confirmSelections:"Patvirtinti Pasirinkimus",conflictWarning:"1 pasirinkimas turi konfliktų",conflictsWarning:"{count} pasirinkimai turi konfliktų",confirmWithConflict:"Patvirtinti su Konfliktu",confirmWithConflicts:"Patvirtinti su Konfliktais"},tooltip:{client:"Klientas",schedule:"Tvarkaraštis",startDate:"Pradžia",endDate:"Pabaiga",groupName:"Grupės Pavadinimas",driver:"Vairuotojas",flightNumber:"Skrydis",serviceNotes:"Paslaugų Pastabos",reservationNotes:"Rezervacijos Pastabos",tour:"Turas",transfer:"Pervežimas",oneDay:"Vienos dienos",passengers:"Pax"},subcontract:"Subrangovas",unassigned:"Nepriskirta transporto priemonė"},translateCode:"lt-LT",dayjsTranslations:fa},{id:"de",lang:{feelingEmpty:"Keine Ergebnisse...",free:"Frei",loadNext:"Weiter",loadPrevious:"Zurück",over:"über",taken:"Gebucht",topbar:{filters:"Filter",next:"vor",prev:"zurück",today:"Heute",view:"Ansicht"},search:"Suche",week:"Woche",conflicts:{detected:"Konflikt",detectedPlural:"Konflikte",detectedSuffix:"Erkannt",conflictsWith:"Konflikt mit",movingTo:"Verschieben nach",currentlyAt:"Derzeit um",conflictTime:"Konfliktzeit",to:"bis",nearbyEvent:"Nahes Ereignis",nearbyEvents:"Nahe Ereignisse",before:"vorher",after:"nachher",gap:"Abstand",yourEvent:"Ihr Ereignis",sameDay:"Gleicher Tag",changeStart:"Startzeit ändern",changeEnd:"Endzeit ändern",changeBoth:"Zeiten ändern"},multiSelect:{selectionsPending:"Auswahl(en) ausstehend",selectionPending:"Auswahl ausstehend",clickToRemove:"Klicken Sie auf × zum Entfernen",pressEscToClear:"Esc drücken zum Löschen",clearAll:"Alle Löschen",confirmSelection:"Auswahl Bestätigen",confirmSelections:"Auswahlen Bestätigen",conflictWarning:"1 Auswahl hat Konflikte",conflictsWarning:"{count} Auswahlen haben Konflikte",confirmWithConflict:"Mit Konflikt Bestätigen",confirmWithConflicts:"Mit Konflikten Bestätigen"},tooltip:{client:"Kunde",schedule:"Zeitplan",startDate:"Start",endDate:"Ende",groupName:"Gruppenname",driver:"Fahrer",flightNumber:"Flug",serviceNotes:"Servicehinweise",reservationNotes:"Reservierungshinweise",tour:"Tour",transfer:"Transfer",oneDay:"Eintägig",passengers:"Pax"},subcontract:"Subunternehmer",unassigned:"Kein Fahrzeug zugewiesen"},translateCode:"de-DE",dayjsTranslations:da}];class ga{constructor(){Fo(this,"locales",pa)}getLocales(){return this.locales}addLocales(r){this.locales.push(r)}}const rn=new ga,oo=p.createContext({localesData:rn.getLocales(),currentLocale:rn.getLocales()[0],setCurrentLocale:()=>{}}),ma=({children:e,lang:r,translations:t})=>{const[n,o]=p.useState("en"),s=rn.getLocales(),a=p.useCallback(()=>{const u=s.find(v=>v.id===n);return typeof(u==null?void 0:u.dayjsTranslations)=="object"&&Ve.locale(u.dayjsTranslations),u||s[0]},[n,s]),[l,d]=p.useState(a()),c=u=>{localStorage.setItem("locale",u.translateCode),d(u)};p.useEffect(()=>{t==null||t.forEach(u=>{s.find(k=>k.id===u.id)||rn.addLocales(u)})},[s,t]),p.useEffect(()=>{const u=localStorage.getItem("locale"),v=r??u??"en";localStorage.setItem("locale",v),o(v),d(a())},[a,r]);const{Provider:f}=oo;return i.jsx(f,{value:{currentLocale:l,localesData:s,setCurrentLocale:c},children:e})},ct=()=>p.useContext(oo).currentLocale.lang,ya=e=>re.createElement("svg",{id:"Layer_1",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink",viewBox:"0 0 514 440",...e},re.createElement("defs",null,re.createElement("style",null,".cls-1{fill:#fff;}.cls-2{fill:#dbf0fd;}.cls-3{fill:#1c222f;}.cls-4{fill:url(#radial-gradient);}"),re.createElement("radialGradient",{id:"radial-gradient",cx:256.33,cy:218.64,fx:256.33,fy:218.64,r:206.09,gradientUnits:"userSpaceOnUse"},re.createElement("stop",{offset:.47,stopColor:"#ccc"}),re.createElement("stop",{offset:.49,stopColor:"#ccc",stopOpacity:.95}),re.createElement("stop",{offset:.59,stopColor:"#ccc",stopOpacity:.67}),re.createElement("stop",{offset:.69,stopColor:"#ccc",stopOpacity:.43}),re.createElement("stop",{offset:.78,stopColor:"#ccc",stopOpacity:.24}),re.createElement("stop",{offset:.87,stopColor:"#ccc",stopOpacity:.11}),re.createElement("stop",{offset:.94,stopColor:"#ccc",stopOpacity:.03}),re.createElement("stop",{offset:1,stopColor:"#ccc",stopOpacity:0}))),re.createElement("path",{className:"cls-4",d:"m462.42,66.49v-1h-2.13V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13Zm-54.06,0v49.92h-49.81v-49.92h49.81Zm-152.54,151.65h-49.92v-49.92h49.92v49.92Zm1-49.92h49.81v49.92h-49.81v-49.92Zm-51.92,49.92h-49.81v-49.92h49.81v49.92Zm0,1v49.81h-49.81v-49.81h49.81Zm1,0h49.92v49.81h-49.92v-49.81Zm50.92,0h49.81v49.81h-49.81v-49.81Zm50.81,0h49.92v49.81h-49.92v-49.81Zm0-1v-49.92h49.92v49.92h-49.92Zm0-50.92v-49.81h49.92v49.81h-49.92Zm-1,0h-49.81v-49.81h49.81v49.81Zm-50.81,0h-49.92v-49.81h49.92v49.81Zm-50.92,0h-49.81v-49.81h49.81v49.81Zm-50.81,0h-49.92v-49.81h49.92v49.81Zm0,1v49.92h-49.92v-49.92h49.92Zm0,50.92v49.81h-49.92v-49.81h49.92Zm0,50.81v49.92h-49.92v-49.92h49.92Zm1,0h49.81v49.92h-49.81v-49.92Zm50.81,0h49.92v49.92h-49.92v-49.92Zm50.92,0h49.81v49.92h-49.81v-49.92Zm50.81,0h49.92v49.92h-49.92v-49.92Zm50.92,0h49.81v49.92h-49.81v-49.92Zm0-1v-49.81h49.81v49.81h-49.81Zm0-50.81v-49.92h49.81v49.92h-49.81Zm0-50.92v-49.81h49.81v49.81h-49.81Zm-1-100.73v49.92h-49.92v-49.92h49.92Zm-50.92,0v49.92h-49.81v-49.92h49.81Zm-50.81,0v49.92h-49.92v-49.92h49.92Zm-50.92,0v49.92h-49.81v-49.92h49.81Zm-50.81,0v49.92h-49.92v-49.92h49.92Zm-100.73,0h49.81v49.92h-49.81v-49.92Zm0,50.92h49.81v49.81h-49.81v-49.81Zm0,50.81h49.81v49.92h-49.81v-49.92Zm0,50.92h49.81v49.81h-49.81v-49.81Zm0,50.81h49.81v49.92h-49.81v-49.92Zm0,100.73v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm100.73,0h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Zm0-50.92h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Zm0-50.92h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Z"}),re.createElement("path",{className:"cls-1",d:"m418.99,155.87l-48.04,18.79v108.18h-227.53v-108.18l-48.04-18.79,38.34-27.86,42.94,13.48h161.03l42.94-13.48,38.34,27.86Zm-229.89-87.54c2.6-2.6,4.23-5.54,4.56-7.85,2.63,1.44,5.25,1.63,6.66.22,1.41-1.42,1.22-4.04-.23-6.66,2.31-.34,5.25-1.97,7.84-4.58,4.09-4.1,5.79-9.04,3.8-11.04-2-2-6.94-.29-11.03,3.81-2.42,2.42-3.99,5.13-4.47,7.35-3.13-2.38-6.62-3.01-8.33-1.29s-1.08,5.21,1.31,8.33c-2.23.48-4.93,2.06-7.35,4.48-4.09,4.1-5.79,9.04-3.8,11.04,2,2,6.94.29,11.03-3.81Zm10.82-2.58c1.28,1.28,3.55,1.1,5.06-.41,1.51-1.51,1.69-3.77.41-5.06-1.28-1.28-3.55-1.1-5.06.41-1.51,1.51-1.69,3.77-.41,5.06Z"}),re.createElement("path",{className:"cls-2",d:"m251.22,145.7c-.21-.72.21-1.48.93-1.68.72-.21,1.48.21,1.68.93.75,2.63,1.57,5.34,2.43,8.06.23.72-.17,1.48-.89,1.71-.14.04-.28.06-.41.06-.58,0-1.11-.37-1.3-.95-.87-2.74-1.69-5.48-2.46-8.13Zm-3.07-25.31c-.48-2.83-.87-5.63-1.17-8.3-.08-.75-.76-1.29-1.5-1.2-.75.08-1.28.76-1.2,1.5.31,2.72.71,5.56,1.19,8.45.11.66.69,1.13,1.34,1.13.07,0,.15,0,.23-.02.74-.12,1.24-.83,1.12-1.57Zm-3.2-15.22s.04,0,.06,0c.75-.03,1.33-.67,1.3-1.42-.07-1.55-.1-3.07-.1-4.53,0-1.31.03-2.58.08-3.81.03-.75-.55-1.39-1.3-1.42-.72-.02-1.39.55-1.42,1.3-.06,1.27-.08,2.57-.08,3.92,0,1.5.04,3.07.11,4.65.03.73.63,1.3,1.36,1.3Zm.6-16.88c.08.01.15.02.22.02.65,0,1.23-.47,1.34-1.14.47-2.88,1.14-5.56,1.98-7.97.25-.71-.13-1.49-.84-1.73-.71-.25-1.49.13-1.73.84-.89,2.56-1.6,5.39-2.1,8.42-.12.74.38,1.44,1.12,1.56Zm3.46,49.2c.16.62.71,1.03,1.32,1.03.11,0,.22-.01.33-.04.73-.18,1.17-.92.99-1.65-.7-2.78-1.35-5.53-1.91-8.19-.16-.74-.88-1.2-1.61-1.05-.73.16-1.2.88-1.05,1.61.57,2.69,1.23,5.48,1.94,8.28Zm16.4-73.89c.64-.08,1.28-.09,1.95-.12,1.95,0,3.88.34,5.75,1.02.15.06.31.08.46.08.56,0,1.08-.34,1.28-.9.26-.71-.11-1.49-.82-1.74-2.16-.78-4.41-1.18-6.67-1.18h0c-.76,0-1.52.05-2.27.14-.75.09-1.28.77-1.19,1.51.09.75.77,1.28,1.51,1.19Zm-16.95,29.4c-.25.71.12,1.49.83,1.74,2.87,1.01,5.66,1.82,8.28,2.4.1.02.2.03.3.03.62,0,1.19-.43,1.33-1.07.16-.73-.3-1.46-1.03-1.62-2.51-.56-5.19-1.34-7.96-2.31-.71-.25-1.49.12-1.74.83Zm35-17.62c.16.61.71,1.01,1.31,1.01.12,0,.24-.02.36-.05.73-.2,1.15-.94.96-1.67-.78-2.9-2.34-5.61-4.5-7.85-.52-.54-1.39-.56-1.92-.03-.54.52-.56,1.38-.03,1.92,1.84,1.9,3.16,4.21,3.83,6.67Zm-9.33,19.12c-2.25.77-4.91,1.12-7.86,1.05-.75-.03-1.38.57-1.4,1.32-.02.75.57,1.38,1.32,1.4.29,0,.57.01.86.01,2.95,0,5.63-.41,7.95-1.2.71-.24,1.09-1.02.84-1.73-.24-.71-1.02-1.09-1.73-.84Zm11-12.44c-.73-.16-1.46.31-1.62,1.04-.62,2.84-1.68,5.23-3.16,7.09-.47.59-.37,1.44.22,1.91.25.2.55.29.84.29.4,0,.8-.18,1.07-.51,1.74-2.19,2.98-4.95,3.68-8.2.16-.73-.31-1.46-1.04-1.62Zm-33.61-9.51c.44,0,.86-.21,1.13-.6,1.58-2.34,3.44-4.23,5.51-5.63.62-.42.79-1.27.37-1.89-.42-.62-1.27-.79-1.89-.37-2.37,1.6-4.47,3.74-6.25,6.36-.42.62-.26,1.47.36,1.89.23.16.5.23.76.23Zm-17.85,15.17c2.56,1.38,5.14,2.66,7.67,3.8.18.08.37.12.56.12.52,0,1.01-.3,1.24-.8.31-.68,0-1.49-.68-1.8-2.47-1.11-4.99-2.36-7.5-3.72-.66-.36-1.49-.11-1.84.55-.36.66-.11,1.49.55,1.84Zm-25.71-38.23c4.09-4.1-4.68,1.35-6.68-.64-2-2,3.54-10.69-.56-6.58-4.09,4.1-4.86,7.57-2.87,9.56,2,2,6.01,1.77,10.1-2.34Zm121.24,179.57c0,6.06-4.91,10.97-10.97,10.97s-10.97-4.91-10.97-10.97,4.91-10.97,10.97-10.97,10.97,4.91,10.97,10.97Zm-5.51-.85c0-3.53-2.86-6.38-6.38-6.38s-6.38,2.86-6.38,6.38,2.86,6.38,6.38,6.38,6.38-2.86,6.38-6.38Zm-84.1,31.49c-1.86,1.86-1.86,4.87,0,6.73.93.93,2.15,1.4,3.37,1.4s2.44-.47,3.37-1.39c6.97-6.97,18.31-6.97,25.28,0,1.86,1.86,4.87,1.86,6.73,0,1.86-1.86,1.86-4.87,0-6.73-10.68-10.68-28.06-10.68-38.75,0Zm-47.36-41.78c2.19-1.14,4.69-1.36,7.05-.62,1.43.45,2.96-.35,3.41-1.78.45-1.43-.35-2.96-1.78-3.41-3.74-1.18-7.72-.83-11.2.99-3.48,1.81-6.04,4.87-7.22,8.62-.45,1.43.35,2.96,1.78,3.41.27.09.55.13.82.13,1.16,0,2.23-.74,2.59-1.91.74-2.36,2.35-4.28,4.54-5.42Zm139.73,7.33c.27,0,.55-.04.82-.13,1.43-.45,2.23-1.98,1.78-3.41-2.43-7.72-10.69-12.04-18.41-9.6-1.43.45-2.23,1.98-1.78,3.41.45,1.43,1.98,2.23,3.41,1.78,4.87-1.53,10.06,1.18,11.59,6.05.37,1.16,1.44,1.91,2.59,1.91Zm-144.88,3.81c0-6.06,4.91-10.97,10.97-10.97s10.97,4.91,10.97,10.97-4.91,10.97-10.97,10.97-10.97-4.91-10.97-10.97Zm3.65-.85c0,3.53,2.86,6.38,6.38,6.38s6.38-2.86,6.38-6.38-2.86-6.38-6.38-6.38-6.38,2.86-6.38,6.38Zm18.69-157.72c.91.91,1.93,1.87,3.05,2.85.26.23.58.34.9.34.38,0,.76-.16,1.02-.46.49-.57.44-1.43-.13-1.92-1.07-.94-2.05-1.85-2.91-2.72-.53-.53-1.39-.54-1.92,0-.53.53-.54,1.39,0,1.92Zm16.89,12.95c.22.14.47.21.72.21.45,0,.9-.23,1.16-.64.4-.64.2-1.48-.43-1.87-2.41-1.51-4.75-3.08-6.95-4.67-.61-.44-1.46-.3-1.9.3-.44.61-.3,1.46.3,1.9,2.25,1.62,4.63,3.23,7.1,4.77Zm-25.94-22.7c2-2-4-2-7.43-5.42-3.43-3.43-3-8.98-4.99-6.98-1.99,2-.83,6.39,2.6,9.82,3.43,3.43,7.83,4.58,9.82,2.58Zm137.37,101.16h-78.49c-.09-.25-.18-.52-.27-.77-.24-.71-1.02-1.09-1.73-.84-.67.23-1.03.94-.86,1.61h-79.68l-10.81,12.8h185.72l-13.89-12.8Zm-148.6-93.53c4.09-4.1-4.71,1.02-6.7-.98s3.56-10.35-.53-6.25c-4.09,4.1-5.79,9.04-3.8,11.04,2,2,6.94.29,11.03-3.81Zm211.17,194.3h-29.32v14.55s-209.51.67-218.27-4.49c-7.39-4.36-5.84-98.04-5.84-98.04h-3.42v87.98h-30.68c-10.34,0-18.72,8.38-18.72,18.72h0c0,10.34,8.38,18.72,18.72,18.72h287.53c10.34,0,18.72-8.38,18.72-18.72h0c0-10.34-8.38-18.72-18.72-18.72Z"}),re.createElement("path",{className:"cls-3",d:"m274.16,260.36c.53.53.53,1.39,0,1.92-.27.27-.61.4-.96.4s-.7-.13-.96-.4c-8.3-8.3-21.8-8.3-30.09,0-.53.53-1.39.53-1.92,0-.53-.53-.53-1.39,0-1.92,9.36-9.36,24.58-9.36,33.94,0Zm-97.05-187.21c-1.35-1.35-1.61-3.53-.71-6.13.78-2.28,2.38-4.7,4.51-6.83,1.93-1.94,4.11-3.42,6.18-4.27-.55-.94-.97-1.91-1.23-2.86-.09-.35-.15-.68-.2-1.01l-5.62-1.9c-.71-.24-1.09-1.01-.85-1.72.24-.71,1.01-1.1,1.72-.85l4.93,1.66c.23-.71.6-1.34,1.11-1.86.52-.52,1.14-.89,1.85-1.12l-1.67-4.92c-.24-.71.14-1.48.85-1.73.71-.24,1.48.14,1.73.85l1.91,5.62c.33.05.67.11,1.02.2.95.25,1.92.68,2.87,1.22.84-2.08,2.33-4.27,4.26-6.19,4.77-4.78,10.34-6.42,12.96-3.82,1.35,1.35,1.61,3.53.71,6.13-.78,2.28-2.38,4.7-4.51,6.83-2.14,2.14-4.61,3.74-6.87,4.52.42,1.1.62,2.18.61,3.18.06,0,.12-.03.18-.03,1.36-.11,2.61.33,3.52,1.23.91.91,1.35,2.16,1.24,3.51-.1,1.28-.69,2.51-1.64,3.47-.96.96-2.19,1.54-3.46,1.65-.14.01-.28.02-.41.02-1.2,0-2.29-.44-3.1-1.25-.91-.91-1.35-2.15-1.24-3.51,0-.06.02-.11.03-.17-.02,0-.05,0-.07,0-.65,0-1.35-.09-2.07-.28-.34-.09-.69-.23-1.03-.36-.77,2.27-2.36,4.74-4.52,6.9-3.25,3.25-6.86,5.05-9.66,5.05-1.32,0-2.46-.4-3.3-1.23Zm24.19-11.45c-.5.5-.81,1.13-.86,1.76-.04.55.11,1.04.45,1.37.33.33.82.5,1.37.45.63-.05,1.26-.36,1.76-.86.5-.5.81-1.13.86-1.76.04-.55-.11-1.04-.45-1.37h0c-.3-.3-.71-.46-1.19-.46-.06,0-.12,0-.18,0-.63.05-1.26.36-1.76.86Zm-3.51-12.55c.31.26.62.52.91.81.82.82,1.52,1.69,2.1,2.58,1.95-.56,4.2-2.01,6.2-4,1.81-1.81,3.22-3.92,3.86-5.79.52-1.52.5-2.76-.06-3.32-1.11-1.11-5.11-.19-9.11,3.81-1.88,1.88-3.27,4.01-3.89,5.91Zm-9.29,3.22c.42,1.6,1.51,3.36,2.98,4.83,1.47,1.47,3.23,2.55,4.83,2.97,1.35.36,2.47.21,3.07-.39,1.25-1.26.5-4.81-2.6-7.9-1.47-1.47-3.23-2.55-4.83-2.97-.49-.13-.95-.19-1.36-.19-.73,0-1.32.2-1.7.58-.6.6-.74,1.72-.38,3.07Zm-9.46,18.86c1.11,1.1,5.11.19,9.11-3.81,1.98-1.98,3.44-4.28,3.99-6.22-.9-.58-1.78-1.27-2.58-2.07-.29-.29-.55-.61-.81-.91-1.88.62-4.04,2.04-5.9,3.9-1.81,1.81-3.22,3.92-3.86,5.79-.52,1.52-.5,2.76.06,3.32Zm136.18,140.83c-.72.23-1.12.99-.89,1.71.23.72.99,1.12,1.71.89,5.58-1.76,11.54,1.36,13.3,6.93.18.58.72.95,1.3.95.14,0,.27-.02.41-.06.72-.23,1.12-.99.89-1.71-2.2-7.01-9.7-10.92-16.71-8.71Zm-110.38,16.16c0,4.27-3.47,7.74-7.74,7.74s-7.74-3.47-7.74-7.74,3.47-7.74,7.74-7.74,7.74,3.47,7.74,7.74Zm-2.72,0c0-2.77-2.25-5.02-5.02-5.02s-5.02,2.25-5.02,5.02,2.25,5.02,5.02,5.02,5.02-2.25,5.02-5.02Zm-3.76-13.57c.71.23,1.48-.17,1.71-.89.23-.72-.17-1.48-.89-1.71-7.01-2.21-14.5,1.71-16.71,8.71-.23.72.17,1.48.89,1.71.14.04.27.06.41.06.58,0,1.11-.37,1.3-.95,1.75-5.58,7.72-8.69,13.3-6.93Zm221.99-58.56c-.06.49-.39.91-.85,1.09l-47.17,18.45v107.25c0,.75-.61,1.36-1.36,1.36h-227.53c-.75,0-1.36-.61-1.36-1.36v-107.25l-47.17-18.45c-.46-.18-.79-.6-.85-1.09-.06-.49.15-.98.55-1.27l38.34-27.86c.35-.25.8-.33,1.21-.2l42.74,13.42h160.61l42.74-13.42c.41-.13.86-.06,1.21.2l38.34,27.86c.4.29.61.78.55,1.27Zm-81.28,17.26h28.6l-28.6-28.53v28.53Zm-161.03,0h158.31v-30.45h-158.31v30.45Zm-23.23-11.91l19.32-19.27-40.15-12.6-35.78,25.99,44.89,17.56,11.71-11.68Zm-8.09,11.91h28.6v-28.53l-28.6,28.53Zm222.88,2.72h-224.81v105.46h224.81v-105.46Zm46.59-20.51l-35.78-25.99-40.14,12.6,31.03,30.95,44.89-17.56Zm-91.14,72.66c0,4.27-3.47,7.74-7.74,7.74s-7.74-3.47-7.74-7.74,3.47-7.74,7.74-7.74,7.74,3.47,7.74,7.74Zm-2.72,0c0-2.77-2.25-5.02-5.02-5.02s-5.02,2.25-5.02,5.02,2.25,5.02,5.02,5.02,5.02-2.25,5.02-5.02Z"})),va=w.div`
  height: 440px;
  width: 514px;
  position: relative;
`,xa=w.p`
  position: absolute;
  top: 75%;
  left: 50%;
  transform: translateX(-50%);
  font-size: 20px;
  letter-spacing: 1px;
  line-height: 1px;
  color: ${({theme:e})=>e.colors.textPrimary};
`,ba=({onTileClick:e})=>{const{feelingEmpty:r}=ct();return i.jsxs(va,{onClick:e,children:[i.jsx(ya,{}),i.jsx(xa,{children:r})]})},wa=w.div`
  position: relative;
  display: flex;
`,Sa=w.div`
  position: relative;
  margin-left: ${Oe};
  display: flex;
  flex-direction: column;
  contain: paint;
`,Ca=w.div`
  width: calc(${({width:e})=>e}px - ${Oe}px);
  position: sticky;
  top: 0;
  min-height: 440px;
  height: 100%;
  left: ${Oe}px;
  display: flex;
  justify-content: center;
  align-items: center;
`,ka=new Set,Ma={coords:{x:0,y:0},mouseCoords:{x:0,y:0},resourceIndex:0,disposition:{taken:{hours:0,minutes:0},free:{hours:0,minutes:0},overtime:{hours:0,minutes:0}},reservationData:{startTime:"",startDate:"",client:"",eventName:"",reservationType:Ft.Tour,bookingNumber:""},tileBounds:{x:0,y:0,width:0,height:0}};function $a(e,r){const t=r?[...r].sort((c,f)=>c.maxPassengers-f.maxPassengers):[],n=[],o=e.filter(c=>c.isUnassigned);o.length>0&&n.push({type:"unassigned",items:o});const s=e.filter(c=>!c.isUnassigned);for(const c of t){const f=s.filter(u=>!u.isSubcontract&&u.categoryId===c.id);f.length>0&&n.push({type:"category",category:c,items:f})}const a=t.length>0,l=s.filter(c=>!c.isSubcontract&&(!c.categoryId||!a));l.length>0&&a?n.push({type:"uncategorized",items:l}):l.length>0&&n.push({type:"uncategorized",items:l});const d=s.filter(c=>c.isSubcontract);return d.length>0&&n.push({type:"subcontract",items:d}),n}const Da=({data:e,baseData:r,categories:t,onTileClick:n,onTileContextMenu:o,onItemClick:s,toggleTheme:a,topBarWidth:l,onEventDrop:d,onEventDrag:c,draggableConfig:f,onTimeRangeSelect:u,onMultiTimeRangeSelect:v,clickToAddConfig:k})=>{const[x,b]=p.useState(Ma),[m,O]=p.useState(e),[K,z]=p.useState(!1),[V,S]=p.useState(!1),[g,h]=p.useState(""),[E,M]=p.useState(new Set),[C,H]=p.useState(new Set),B=p.useRef([]);p.useEffect(()=>()=>B.current.forEach(clearTimeout),[]);const{zoom:A,startDate:I,isLoading:P,config:{includeTakenHoursOnWeekendsInDayView:Z,showTooltip:L,showThemeToggle:$,hourFormat:Y}}=Xe(),Q=p.useRef(null),oe=p.useRef(null),[W,F]=p.useState(124),{page:N,projectsPerPerson:ne,rowsPerItem:D,currentPageNum:U,pagesAmount:T,next:ee,previous:G,reset:j}=oa(m),{effectiveCategories:y,effectivePage:X}=p.useMemo(()=>{if(t&&t.length>0)return{effectiveCategories:t,effectivePage:N};const ie=Qi(N);if(ie.categories.length===0)return{effectiveCategories:void 0,effectivePage:N};const le=N.map(de=>{if(de.isSubcontract||de.isUnassigned||de.capacity==null)return de;const we=ie.capacityToCategoryId.get(de.capacity);return we?{...de,categoryId:we}:de});return{effectiveCategories:ie.categories,effectivePage:le}},[t,N]),_=p.useCallback(ie=>{if(E.has(ie)){M(de=>{const we=new Set(de);return we.delete(ie),we});return}if(Jr()){M(de=>new Set(de).add(ie));return}H(de=>new Set(de).add(ie));const le=setTimeout(()=>{M(de=>new Set(de).add(ie)),H(de=>{const we=new Set(de);return we.delete(ie),we})},190);B.current.push(le)},[E]),q=p.useMemo(()=>{const ie=[];X.some(we=>we.isUnassigned)&&ie.push("__unassigned__");const le=y?[...y].sort((we,We)=>we.maxPassengers-We.maxPassengers):[];for(const we of le)X.some(We=>!We.isSubcontract&&We.categoryId===we.id)&&ie.push(we.id);const de=X.filter(we=>we.isSubcontract);return de.length>0&&(ie.push(Qe),ie.push(...Bn(de).providers.map(we=>nn(we.id)))),ie},[y,X]),te=p.useCallback(()=>{M(new Set)},[]),J=p.useCallback(()=>{M(new Set(q))},[q]),ae=p.useMemo(()=>{if(C.size===0)return ka;const ie=new Set;for(const le of X){const de=le.isUnassigned?"__unassigned__":le.isSubcontract?Qe:le.categoryId,we=!!le.provider&&C.has(nn(le.provider.id));(de&&C.has(de)||we)&&ie.add(le.id)}return ie},[C,X]),{visiblePage:fe,visibleRowsPerItem:ce,visibleTotalRows:pe,visibleProjectsPerPerson:ke,separatorRowIndices:be,subcontractSeparatorIndex:se,unassignedSeparatorIndex:ue,providerSeparatorIndices:Ie}=p.useMemo(()=>{const ie=$a(X,y),le=((y==null?void 0:y.length)??0)>0,de=new Map;N.forEach((Ee,ot)=>de.set(Ee.id,ot));const we=[],We=[],dt=[],Ge=[];let Pt=0,vt=-1,cn=-1;const nt=[],rt=Ee=>{for(const ot of Ee){const At=de.get(ot.id)??0,Ot=D[At];we.push(ot),We.push(Ot),dt.push(ne[At]),Pt+=Ot}};for(const Ee of ie)if(Ee.type==="unassigned"||Ee.type==="subcontract"||Ee.type==="category"&&le){const At=Ee.type==="unassigned"?"__unassigned__":Ee.type==="subcontract"?Qe:Ee.category.id,Ot=E.has(At);if(Ee.type==="subcontract"&&(vt=Ge.length),Ee.type==="unassigned"&&(cn=Ge.length),Ge.push(Pt),Ot)continue;if(Ee.type!=="subcontract"){rt(Ee.items);continue}const{loose:Rn,providers:er}=Bn(Ee.items);rt(Rn);for(const ln of er)nt.push(Ge.length),Ge.push(Pt),E.has(nn(ln.id))||rt(ln.items)}else rt(Ee.items);const Qn=We.reduce((Ee,ot)=>Ee+ot,0);return{visiblePage:we,visibleRowsPerItem:We,visibleTotalRows:Qn,visibleProjectsPerPerson:dt,separatorRowIndices:Ge,subcontractSeparatorIndex:vt,unassignedSeparatorIndex:cn,providerSeparatorIndices:nt}},[X,y,N,E,D,ne]),Ze=p.useMemo(()=>X.reduce((ie,le)=>le.isUnassigned?ie+le.data.reduce((de,we)=>de+we.length,0):ie,0),[X]),Le=p.useRef(null),_t=p.useRef(zn((ie,le,de,we,We,dt,Ge)=>{if(!Q.current)return;const{tile:Pt,segmentId:vt}=$e(ie);if(vt&&vt===Le.current)return;if(Le.current=null,!vt||!Pt){z(!1);return}const cn=ge(vt,le),nt=Q.current.getBoundingClientRect(),rt=Pt.getBoundingClientRect(),Qn={x:ie.clientX-nt.left,y:ie.clientY-nt.top},Ee={x:ie.clientX-nt.left,y:ie.clientY-nt.top},ot={x:rt.left-nt.left,y:rt.top-nt.top,width:rt.width,height:rt.height},{coords:{x:At,y:Ot},resourceIndex:Rn,disposition:er,reservationData:ln}=Ji(cn,de,Qn,we,We,dt,Z,Ge);b({coords:{x:At,y:Ot},mouseCoords:Ee,resourceIndex:Rn,disposition:er,reservationData:ln,tileBounds:ot}),z(!0)},4)),et=p.useRef(zn((ie,le)=>{j(),O(ie.map(de=>({...de,data:de.data.filter(we=>{const{title:We,description:dt,subtitle:Ge}=we;return(We==null?void 0:We.toLowerCase().includes(le.toLowerCase()))||(Ge==null?void 0:Ge.toLowerCase().includes(le.toLowerCase()))||(dt==null?void 0:dt.toLowerCase().includes(le.toLowerCase()))})})).filter(de=>de.data.length>0))},500)),ge=(ie,le)=>{if(ie)return le.flatMap(de=>de.data).find(de=>de.segmentId===ie)},$e=ie=>{if(!ie.target)return{tile:null,segmentId:null};const le=ie.target.closest("[data-segment-id]");return le?{tile:le,segmentId:le.getAttribute("data-segment-id")}:{tile:null,segmentId:null}},Be=ie=>{const le=ie.target.value;h(le),et.current.cancel(),le?et.current(e,le):(j(),O(e))},De=p.useCallback(()=>{_t.current.cancel(),z(!1)},[]),tt=p.useCallback((ie,le)=>{Le.current=String(ie.segmentId),De(),o==null||o(ie,le)},[De,o]);return p.useEffect(()=>{const ie=de=>_t.current(de,e,I,ce,ke,A,Y??"12h"),le=Q.current;if(le)return le.addEventListener("mousemove",ie),le.addEventListener("mouseleave",De),()=>{le.removeEventListener("mousemove",ie),le.removeEventListener("mouseleave",De)}},[_t,De,ke,ce,I,A,Y,e]),p.useEffect(()=>{g?(et.current.cancel(),et.current(e,g)):O(e)},[e,g]),p.useLayoutEffect(()=>{const ie=oe.current;if(!ie)return;const le=()=>F(ie.offsetHeight);le();const de=new ResizeObserver(le);return de.observe(ie),()=>de.disconnect()},[]),i.jsxs(wa,{children:[i.jsx(Wc,{headerHeight:W,data:X,categories:y,pageNum:U,pagesAmount:T,rows:D,onLoadNext:ee,onLoadPrevious:G,searchInputValue:g,onSearchInputChange:Be,onItemClick:s,collapsedGroups:E,fadingGroups:C,onToggleGroup:_,allGroupIds:q,onExpandAll:te,onCollapseAll:J,unassignedCount:Ze}),i.jsxs(Sa,{children:[i.jsx(vl,{ref:oe,zoom:A,topBarWidth:l,showThemeToggle:$,toggleTheme:a}),e.length?i.jsx(Vi,{data:fe,baseData:r||e,zoom:A,rows:pe,ref:Q,onTileClick:n,onTileContextMenu:o&&tt,onEventDrop:d,onEventDrag:c,draggableConfig:f,onDragStateChange:S,onTimeRangeSelect:u,onMultiTimeRangeSelect:v,clickToAddConfig:k,separatorRowIndices:be,subcontractSeparatorIndex:se,warningSeparatorIndex:Ze>0?ue:-1,providerSeparatorIndices:Ie,fadingUnitIds:ae}):i.jsx(Ca,{width:l,children:P?i.jsx(Xn,{isLoading:P,position:"left"}):i.jsx(ba,{})}),L&&i.jsx(ad,{tooltipData:x,visible:K&&!V})]})]})},Ea=w.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 9px 16px 9px ${Oe+16}px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.border};
  background: ${({theme:e})=>e.mode==="dark"?e.colors.primary:"#fff"};
`,so=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: ${({$at:e})=>e==="end"?"flex-end":"flex-start"};
`,Ta=w.span`
  width: 1px;
  height: 20px;
  background: #c8d5cd;
  margin: 0 3px;
`,_a=w.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
`,io=w.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: 1px solid #c8d5cd;
  background: #fff;
  border-radius: 8px;
  color: #3a4c46;
  cursor: pointer;
  & svg {
    width: 16px;
    height: 16px;
  }
  &:hover {
    background: ${({theme:e})=>e.colors.hover};
  }
`,Pa=w.button`
  font-size: 13px;
  font-weight: 700;
  color: #184546;
  border: 1px solid #c8d5cd;
  background: #fff;
  border-radius: 8px;
  padding: 6px 14px;
  cursor: pointer;
  &:hover {
    background: ${({theme:e})=>e.colors.hover};
  }
`,Aa=w.div`
  display: inline-flex;
  background: #fff;
  border: 1px solid #c8d5cd;
  border-radius: 8px;
  overflow: hidden;
  & > button {
    font-size: 12px;
    font-weight: 650;
    color: #3a4c46;
    padding: 5px 11px;
    border: 0;
    background: transparent;
    cursor: pointer;
  }
  & > button + button {
    border-left: 1px solid ${({theme:e})=>e.colors.border};
  }
  & > button.on {
    background: #5c8374;
    color: #fff;
  }
`,ao=w.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 650;
  color: ${({$primary:e})=>e?"#fff":"#3a4c46"};
  border: 1px solid ${({$primary:e})=>e?"transparent":"#c8d5cd"};
  background: ${({$primary:e})=>e?"#5c8374":"#fff"};
  border-radius: 8px;
  padding: 6px 11px;
  cursor: pointer;
  white-space: nowrap;
  & svg {
    width: 15px;
    height: 15px;
  }
  &:hover {
    filter: brightness(0.98);
  }
`,Oa=w.label`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  position: relative;
  font-size: 12.5px;
  font-weight: 650;
  color: #3a4c46;
  border: 1px solid #c8d5cd;
  background: #fff;
  border-radius: 8px;
  padding: 6px 11px;
  cursor: pointer;
  white-space: nowrap;
  & svg {
    width: 15px;
    height: 15px;
  }
  & input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }
`,Ia=w.span`
  background: #5c8374;
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  min-width: 16px;
  height: 16px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  margin-left: 2px;
`,zt=({children:e,sw:r=2})=>i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",children:e}),La=()=>{var r,t;const e=document.getElementById(Br);document.fullscreenElement?(t=document.exitFullscreen)==null||t.call(document):(r=e==null?void 0:e.requestFullscreen)==null||r.call(e)},Ya=()=>{const{config:e,zoom:r,handleGoNext:t,handleGoPrev:n,handleGoToday:o,setZoom:s,goToDate:a,toggleDisplayActiveUnits:l,toolbarActions:d}=Xe(),{filterButtonState:c=-1}=e;return i.jsxs(Ea,{width:0,children:[i.jsxs(so,{$at:"start",children:[i.jsxs(_a,{children:[i.jsx(io,{onClick:n,"aria-label":"Anterior",children:i.jsx(zt,{children:i.jsx("path",{d:"m15 18-6-6 6-6"})})}),i.jsx(Pa,{onClick:o,children:"Hoy"}),i.jsx(io,{onClick:t,"aria-label":"Siguiente",children:i.jsx(zt,{children:i.jsx("path",{d:"m9 18 6-6-6-6"})})})]}),e.showViewSwitcher!==!1&&i.jsxs(i.Fragment,{children:[i.jsx(Ta,{}),i.jsxs(Aa,{children:[i.jsx("button",{className:r===2?"on":"",onClick:()=>s(2),children:"Día"}),i.jsx("button",{className:r===0?"on":"",onClick:()=>s(0),children:"Semana"}),i.jsx("button",{className:r===1?"on":"",onClick:()=>s(1),children:"Mes"})]})]}),e.showJumpToDate!==!1&&i.jsxs(Oa,{children:[i.jsxs(zt,{children:[i.jsx("path",{d:"M20.5 11.5V7.5A2.5 2.5 0 0 0 18 5H6A2.5 2.5 0 0 0 3.5 7.5V18A2.5 2.5 0 0 0 6 20.5h5"}),i.jsx("path",{d:"M3.5 9.5h17M8 3.5v3M16 3.5v3"}),i.jsx("circle",{cx:"16.7",cy:"16.7",r:"2.7"})]}),"Ir a fecha",i.jsx("input",{type:"date",onClick:f=>{var u,v;try{(v=(u=f.currentTarget).showPicker)==null||v.call(u)}catch{}},onChange:f=>f.target.value&&a(f.target.value)})]})]}),i.jsxs(so,{$at:"end",children:[e.showFilterButton!==!1&&c>=0&&i.jsxs(ao,{$primary:!!c,onClick:l,children:[i.jsx(zt,{children:i.jsx("path",{d:"M4 6.5h16l-6 7v4.5l-4 2v-6.5z"})}),"Filtros",!!c&&i.jsx(Ia,{children:c})]}),e.showFullscreenButton!==!1&&i.jsxs(ao,{onClick:La,children:[i.jsx(zt,{children:i.jsx("path",{d:"M8 4H5.5A1.5 1.5 0 0 0 4 5.5V8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M16 20h2.5a1.5 1.5 0 0 0 1.5-1.5V16"})}),"Pantalla completa"]}),d]})]})},Na={add:e=>re.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 5.25C12.4142 5.25 12.75 5.58579 12.75 6V11.25H18C18.4142 11.25 18.75 11.5858 18.75 12C18.75 12.4142 18.4142 12.75 18 12.75H12.75V18C12.75 18.4142 12.4142 18.75 12 18.75C11.5858 18.75 11.25 18.4142 11.25 18V12.75H6C5.58579 12.75 5.25 12.4142 5.25 12C5.25 11.5858 5.58579 11.25 6 11.25H11.25V6C11.25 5.58579 11.5858 5.25 12 5.25Z"})),subtract:e=>re.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.25 12C5.25 11.5858 5.58579 11.25 6 11.25H18C18.4142 11.25 18.75 11.5858 18.75 12C18.75 12.4142 18.4142 12.75 18 12.75H6C5.58579 12.75 5.25 12.4142 5.25 12Z"})),filter:e=>re.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.33008 2.76001C4.65781 2.76001 4.06006 3.31031 4.06006 4.13V6.45001C4.06006 6.6129 4.11982 6.88231 4.25809 7.19052C4.39356 7.49249 4.5738 7.76311 4.75036 7.93967L4.76365 7.9533L8.60367 11.9933C8.61628 12.0066 8.6284 12.0203 8.64001 12.0345C8.90276 12.3549 9.14136 12.7775 9.31532 13.2131C9.48804 13.6456 9.62006 14.1484 9.62006 14.63V19.98C9.62006 20.9693 10.7551 21.5824 11.6002 21.0655L13.0033 20.1599L13.0205 20.1491C13.1208 20.0882 13.2665 19.9358 13.3909 19.6966C13.5132 19.4611 13.5701 19.2272 13.5701 19.07C13.5701 18.6558 13.9059 18.32 14.3201 18.32C14.7343 18.32 15.0701 18.6558 15.0701 19.07C15.0701 19.5228 14.9269 19.9939 14.7218 20.3885C14.5202 20.7761 14.2142 21.1755 13.8093 21.425L12.4068 22.3302L12.3945 22.3379C10.6202 23.435 8.12006 22.2286 8.12006 19.98V14.63C8.12006 14.4016 8.05207 14.0944 7.92229 13.7694C7.79829 13.4589 7.63905 13.1851 7.49575 13.0049L3.68249 8.9931C3.3523 8.66063 3.08013 8.22943 2.8895 7.80449C2.70028 7.38271 2.56006 6.89712 2.56006 6.45001V4.13C2.56006 2.5297 3.78235 1.26001 5.33008 1.26001H18.67C20.1942 1.26001 21.4401 2.50577 21.4401 4.03V6.25C21.4401 6.79751 21.2722 7.36158 21.0548 7.83769C20.8366 8.31586 20.5373 8.77344 20.2104 9.10034C19.9175 9.39323 19.4426 9.39323 19.1497 9.10034C18.8568 8.80744 18.8568 8.33257 19.1497 8.03968C19.3228 7.86657 19.5285 7.56915 19.6903 7.21482C19.853 6.85843 19.9401 6.51249 19.9401 6.25V4.03C19.9401 3.33423 19.3658 2.76001 18.67 2.76001H5.33008Z",fill:"currentColor"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M16.0701 10.87C14.717 10.87 13.6201 11.9669 13.6201 13.32C13.6201 14.6731 14.717 15.77 16.0701 15.77C17.4232 15.77 18.5201 14.6731 18.5201 13.32C18.5201 11.9669 17.4232 10.87 16.0701 10.87ZM12.1201 13.32C12.1201 11.1385 13.8885 9.37 16.0701 9.37C18.2516 9.37 20.0201 11.1385 20.0201 13.32C20.0201 15.5015 18.2516 17.27 16.0701 17.27C13.8886 17.27 12.1201 15.5015 12.1201 13.32Z",fill:"currentColor"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M18.3397 15.5897C18.6326 15.2968 19.1075 15.2968 19.4004 15.5897L20.4004 16.5897C20.6933 16.8826 20.6933 17.3574 20.4004 17.6503C20.1075 17.9432 19.6326 17.9432 19.3397 17.6503L18.3397 16.6503C18.0468 16.3574 18.0468 15.8826 18.3397 15.5897Z",fill:"currentColor"})),arrowLeft:e=>re.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M10.1003 5.39966C10.3932 5.69256 10.3932 6.16743 10.1003 6.46032L5.31065 11.25H20.5C20.9142 11.25 21.25 11.5858 21.25 12C21.25 12.4142 20.9142 12.75 20.5 12.75H5.31067L10.1003 17.5397C10.3932 17.8326 10.3932 18.3074 10.1003 18.6003C9.80744 18.8932 9.33256 18.8932 9.03967 18.6003L2.96967 12.5303C2.82902 12.3897 2.75 12.1989 2.75 12C2.75 11.8011 2.82902 11.6103 2.96967 11.4697L9.03967 5.39966C9.33256 5.10677 9.80744 5.10677 10.1003 5.39966Z"})),arrowRight:e=>re.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M13.8997 5.39966C14.1926 5.10677 14.6674 5.10677 14.9603 5.39966L21.0303 11.4697C21.171 11.6103 21.25 11.8011 21.25 12C21.25 12.1989 21.171 12.3897 21.0303 12.5303L14.9603 18.6003C14.6674 18.8932 14.1926 18.8932 13.8997 18.6003C13.6068 18.3074 13.6068 17.8326 13.8997 17.5397L18.6893 12.75H3.5C3.08579 12.75 2.75 12.4142 2.75 12C2.75 11.5858 3.08579 11.25 3.5 11.25H18.6893L13.8997 6.46032C13.6068 6.16743 13.6068 5.69256 13.8997 5.39966Z"})),defaultAvatar:e=>re.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 2.75C6.89137 2.75 2.75 6.89137 2.75 12C2.75 14.2736 3.57027 16.3556 4.93102 17.9662C5.29334 17.2869 5.86897 16.6773 6.61129 16.1778L6.61502 16.1753L6.61503 16.1753C8.13359 15.1666 10.0914 14.685 12.0075 14.685C13.9234 14.685 15.8774 15.1665 17.3871 16.1767L17.3887 16.1778C18.131 16.6773 18.7067 17.2869 19.069 17.9662C20.4297 16.3556 21.25 14.2736 21.25 12C21.25 6.89137 17.1086 2.75 12 2.75ZM13.6371 22.6261C18.7972 21.8377 22.75 17.3805 22.75 12C22.75 6.06294 17.9371 1.25 12 1.25C6.06294 1.25 1.25 6.06294 1.25 12C1.25 17.9371 6.06294 22.75 12 22.75C12.1855 22.75 12.37 22.7453 12.5532 22.736C12.8268 22.7221 13.0977 22.698 13.3655 22.6641C13.4564 22.6526 13.5469 22.6399 13.6371 22.6261ZM17.9216 19.1C17.7538 18.5356 17.323 17.9417 16.5521 17.4228C15.3419 16.6133 13.6963 16.185 12.0075 16.185C10.3195 16.185 8.66811 16.613 7.44686 17.4235C6.67666 17.9422 6.24614 18.5359 6.07838 19.1C7.06079 19.9227 8.21266 20.5433 9.47543 20.9013C10.2779 21.1284 11.1248 21.25 12 21.25C12.8752 21.25 13.7221 21.1284 14.5246 20.9013C15.7873 20.5433 16.9392 19.9227 17.9216 19.1ZM12 6.98C10.5957 6.98 9.47 8.11272 9.47 9.51C9.47 10.8588 10.5236 11.9585 11.8587 12.0284C11.9506 12.0209 12.0487 12.0202 12.1439 12.0283C13.4732 11.9572 14.5212 10.8618 14.53 9.50795C14.5289 8.1131 13.3951 6.98 12 6.98ZM7.97 9.51C7.97 7.28728 9.7643 5.48 12 5.48C14.2242 5.48 16.03 7.28579 16.03 9.51V9.51424H16.03C16.0177 11.6826 14.3122 13.4557 12.1456 13.5296C12.1016 13.5311 12.0575 13.5287 12.0139 13.5225C12.0182 13.5231 12.0191 13.523 12.0163 13.5228C12.0137 13.5227 12.0094 13.5225 12.0037 13.5225C11.9915 13.5225 11.9801 13.5233 11.973 13.5242C11.9337 13.5291 11.8941 13.5309 11.8544 13.5296C9.69161 13.4558 7.97 11.6855 7.97 9.51Z",fill:"#777"})),calendarWarning:e=>re.createElement("svg",{width:14,height:14,viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M1.3125 2.91536C1.3125 2.02941 2.03071 1.3112 2.91667 1.3112H11.0833C11.9693 1.3112 12.6875 2.02941 12.6875 2.91536V11.082C12.6875 11.968 11.9693 12.6862 11.0833 12.6862H2.91667C2.03071 12.6862 1.3125 11.968 1.3125 11.082V2.91536ZM2.91667 2.1862C2.51396 2.1862 2.1875 2.51266 2.1875 2.91536V11.082C2.1875 11.4847 2.51396 11.8112 2.91667 11.8112H11.0833C11.486 11.8112 11.8125 11.4847 11.8125 11.082V2.91536C11.8125 2.51266 11.486 2.1862 11.0833 2.1862H2.91667Z",fill:"#EF4444"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M4.375 0.144531C4.61662 0.144531 4.8125 0.340407 4.8125 0.582031V3.20703C4.8125 3.44866 4.61662 3.64453 4.375 3.64453C4.13338 3.64453 3.9375 3.44866 3.9375 3.20703V0.582031C3.9375 0.340407 4.13338 0.144531 4.375 0.144531Z",fill:"#EF4444"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.625 0.144531C9.86662 0.144531 10.0625 0.340407 10.0625 0.582031V3.20703C10.0625 3.44866 9.86662 3.64453 9.625 3.64453C9.38338 3.64453 9.1875 3.44866 9.1875 3.20703V0.582031C9.1875 0.340407 9.38338 0.144531 9.625 0.144531Z",fill:"#EF4444"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.05936 6.01326C9.23021 6.18411 9.23021 6.46112 9.05936 6.63198L5.55936 10.132C5.3885 10.3028 5.11149 10.3028 4.94064 10.132C4.76979 9.96112 4.76979 9.68411 4.94064 9.51326L8.44064 6.01326C8.6115 5.8424 8.8885 5.8424 9.05936 6.01326Z",fill:"#EF4444"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.05936 10.132C8.8885 10.3028 8.61149 10.3028 8.44064 10.132L4.94064 6.63198C4.76979 6.46112 4.76979 6.18411 4.94064 6.01326C5.11149 5.8424 5.3885 5.8424 5.55936 6.01326L9.05936 9.51326C9.23021 9.68411 9.23021 9.96112 9.05936 10.132Z",fill:"#EF4444"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12.6875 4.66536C12.6875 4.90699 12.4916 5.10286 12.25 5.10286H1.75C1.50838 5.10286 1.3125 4.90699 1.3125 4.66536C1.3125 4.42374 1.50838 4.22786 1.75 4.22786H12.25C12.4916 4.22786 12.6875 4.42374 12.6875 4.66536Z",fill:"#EF4444"})),calendarFree:e=>re.createElement("svg",{width:14,height:14,viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M1.3125 2.91536C1.3125 2.02941 2.03071 1.3112 2.91667 1.3112H11.0833C11.9693 1.3112 12.6875 2.02941 12.6875 2.91536V11.082C12.6875 11.968 11.9693 12.6862 11.0833 12.6862H2.91667C2.03071 12.6862 1.3125 11.968 1.3125 11.082V2.91536ZM2.91667 2.1862C2.51396 2.1862 2.1875 2.51266 2.1875 2.91536V11.082C2.1875 11.4847 2.51396 11.8112 2.91667 11.8112H11.0833C11.486 11.8112 11.8125 11.4847 11.8125 11.082V2.91536C11.8125 2.51266 11.486 2.1862 11.0833 2.1862H2.91667Z",fill:"#278904"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M4.375 0.144531C4.61662 0.144531 4.8125 0.340407 4.8125 0.582031V3.20703C4.8125 3.44866 4.61662 3.64453 4.375 3.64453C4.13338 3.64453 3.9375 3.44866 3.9375 3.20703V0.582031C3.9375 0.340407 4.13338 0.144531 4.375 0.144531Z",fill:"#278904"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.625 0.144531C9.86662 0.144531 10.0625 0.340407 10.0625 0.582031V3.20703C10.0625 3.44866 9.86662 3.64453 9.625 3.64453C9.38338 3.64453 9.1875 3.44866 9.1875 3.20703V0.582031C9.1875 0.340407 9.38338 0.144531 9.625 0.144531Z",fill:"#278904"}),re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12.6875 4.66536C12.6875 4.90699 12.4916 5.10286 12.25 5.10286H1.75C1.50838 5.10286 1.3125 4.90699 1.3125 4.66536C1.3125 4.42374 1.50838 4.22786 1.75 4.22786H12.25C12.4916 4.22786 12.6875 4.42374 12.6875 4.66536Z",fill:"#278904"})),arrowDown:e=>re.createElement("svg",{width:17,height:16,viewBox:"0 0 17 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M4.09957 9.26775C4.29483 9.07249 4.61142 9.07249 4.80668 9.26775L7.9998 12.4609L7.9998 2.33463C7.9998 2.05848 8.22365 1.83463 8.4998 1.83463C8.77594 1.83463 8.9998 2.05848 8.9998 2.33463L8.9998 12.4609L12.1929 9.26775C12.3882 9.07249 12.7047 9.07249 12.9 9.26775C13.0953 9.46301 13.0953 9.77959 12.9 9.97486L8.85334 14.0215C8.75958 14.1153 8.6324 14.168 8.49979 14.168C8.36718 14.168 8.24001 14.1153 8.14624 14.0215L4.09957 9.97486C3.90431 9.77959 3.90431 9.46301 4.09957 9.26775Z"})),arrowUp:e=>re.createElement("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M3.59957 6.73486C3.40431 6.5396 3.40431 6.22301 3.59957 6.02775L7.64624 1.98108C7.74001 1.88732 7.86718 1.83464 7.99979 1.83464C8.1324 1.83464 8.25958 1.88732 8.35334 1.98108L12.4 6.02775C12.5953 6.22301 12.5953 6.5396 12.4 6.73486C12.2047 6.93012 11.8882 6.93012 11.6929 6.73486L8.4998 3.54175L8.4998 13.668C8.4998 13.9441 8.27594 14.168 7.9998 14.168C7.72365 14.168 7.4998 13.9441 7.4998 13.668L7.4998 3.54174L4.30668 6.73486C4.11142 6.93012 3.79483 6.93012 3.59957 6.73486Z"})),search:e=>re.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M11 4.75C7.54822 4.75 4.75 7.54822 4.75 11C4.75 14.4518 7.54822 17.25 11 17.25C14.4518 17.25 17.25 14.4518 17.25 11C17.25 7.54822 14.4518 4.75 11 4.75ZM3.25 11C3.25 6.71979 6.71979 3.25 11 3.25C15.2802 3.25 18.75 6.71979 18.75 11C18.75 12.87 18.0877 14.5853 16.9848 15.9242L21.5303 20.4697C21.8232 20.7626 21.8232 21.2374 21.5303 21.5303C21.2374 21.8232 20.7626 21.8232 20.4697 21.5303L15.9242 16.9848C14.5853 18.0877 12.87 18.75 11 18.75C6.71979 18.75 3.25 15.2802 3.25 11Z",fill:"#777777"})),close:e=>re.createElement("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M3.64645 3.64645C3.84171 3.45118 4.15829 3.45118 4.35355 3.64645L8 7.29289L11.6464 3.64645C11.8417 3.45118 12.1583 3.45118 12.3536 3.64645C12.5488 3.84171 12.5488 4.15829 12.3536 4.35355L8.70711 8L12.3536 11.6464C12.5488 11.8417 12.5488 12.1583 12.3536 12.3536C12.1583 12.5488 11.8417 12.5488 11.6464 12.3536L8 8.70711L4.35355 12.3536C4.15829 12.5488 3.84171 12.5488 3.64645 12.3536C3.45118 12.1583 3.45118 11.8417 3.64645 11.6464L7.29289 8L3.64645 4.35355C3.45118 4.15829 3.45118 3.84171 3.64645 3.64645Z"})),moon:e=>re.createElement("svg",{width:"800px",height:"800px",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("path",{d:"M12 22C17.5228 22 22 17.5228 22 12C22 11.5373 21.3065 11.4608 21.0672 11.8568C19.9289 13.7406 17.8615 15 15.5 15C11.9101 15 9 12.0899 9 8.5C9 6.13845 10.2594 4.07105 12.1432 2.93276C12.5392 2.69347 12.4627 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z",fill:"#1C274C"})),sun:e=>re.createElement("svg",{width:"800px",height:"800px",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e},re.createElement("circle",{cx:12,cy:12,r:5,stroke:"#1C274C",strokeWidth:1.5}),re.createElement("path",{d:"M12 2V4",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}),re.createElement("path",{d:"M12 20V22",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}),re.createElement("path",{d:"M4 12L2 12",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}),re.createElement("path",{d:"M22 12L20 12",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}),re.createElement("path",{d:"M19.7778 4.22266L17.5558 6.25424",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}),re.createElement("path",{d:"M4.22217 4.22266L6.44418 6.25424",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}),re.createElement("path",{d:"M6.44434 17.5557L4.22211 19.7779",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}),re.createElement("path",{d:"M19.7778 19.7773L17.5558 17.5551",stroke:"#1C274C",strokeWidth:1.5,strokeLinecap:"round"}))},Un=({iconName:e,width:r,height:t,fill:n,className:o})=>{const{colors:s}=Jt(),a=Na[e];return a?i.jsx(a,{style:{transition:".5s ease"},fill:n??s.accent,width:r,height:t,className:o}):null},Fa=(e,r,t)=>({outlined:{color:t?e.colors.disabled:e.colors.accent,border:`1px solid ${t?e.colors.disabled:e.colors.accent}`,background:"transparent"},filled:{color:t?e.colors.primary:e.colors.textSecondary,background:t?e.colors.disabled:e.colors.accent,border:"1px solid transparent"}})[r];w.button`
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  min-height: 24px;
  border-radius: ${({isFullRounded:e})=>e?"50%":"4px"};
  cursor: ${({disabled:e})=>e?"auto":"pointer"};
  font-size: 14px;
  gap: 4px;
  padding: ${({hasChildren:e})=>e?"0 10px":"0"};
  transition: 0.5s ease;
  ${({theme:e,variant:r,disabled:t})=>Fa(e,r,t)}
`;const za=w.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${Hr}px;
  box-sizing: border-box;
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 16px 8px;
  border-top: 1px solid #e0e8e3;
  background: #f3f7f4;
  font-family: ${ze};
`,Ha=w.div`
  flex: none;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #74897f;
  white-space: nowrap;
  line-height: 1.3;
`,Ba=w.div`
  position: relative;
  flex: 1;
  height: 40px;
  background: #fff;
  border: 1px solid #c8d5cd;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
`,Wa=w.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 16px;
  border-bottom: 1px solid #e0e8e3;
  & > span {
    position: absolute;
    top: 3.5px;
    font-size: 8px;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: #74897f;
    padding-left: 5px;
  }
`,ja=w.span`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 1px;
  background: #e0e8e3;
`,Za=w.div`
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 5px;
  top: 18px;
  display: flex;
  align-items: flex-end;
  gap: 2px;
`,Va=w.div`
  flex: 1;
  border-radius: 2px 2px 0 0;
  min-height: 3px;
`,Ga=w.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 2px;
  background: ${({theme:e})=>e.colors.today};
  z-index: 2;
  pointer-events: none;
  & > span {
    position: absolute;
    top: -14.5px;
    left: 0;
    transform: translateX(-2px);
    font-size: 7.5px;
    font-weight: 800;
    color: #fff;
    background: ${({theme:e})=>e.colors.today};
    padding: 0 3px;
    border-radius: 3px;
    letter-spacing: 0.03em;
  }
`,Ua=w.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  background: rgba(15, 125, 102, 0.1);
  border: 1.6px solid ${({theme:e})=>e.colors.today};
  border-radius: 6px;
  pointer-events: none;
`,Xa=w.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  background: rgba(58, 76, 70, 0.06);
  border: 1.4px dashed #7d938b;
  border-radius: 6px;
  z-index: 1;
  pointer-events: none;
`,Ka=w.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 1px;
  background: #3a4c46;
  z-index: 3;
  pointer-events: none;
`,Ja=w.div`
  position: absolute;
  top: 1px;
  transform: translateX(-50%);
  font-size: 9px;
  font-weight: 800;
  color: #fff;
  background: #0c1a17;
  padding: 1px 6px;
  border-radius: 5px;
  white-space: nowrap;
  z-index: 4;
  pointer-events: none;
`,co="#cdd8d2",lo=[178,216,195],qa=[15,125,102],Qa=e=>{const r=Math.min(1,Math.max(0,e)),t=n=>Math.round(lo[n]+(qa[n]-lo[n])*r);return`rgb(${t(0)}, ${t(1)}, ${t(2)})`},Ra=()=>{const{date:e,zoom:r,data:t,goToDate:n,config:o}=Xe(),s=ct(),a=p.useRef(null),[l,d]=p.useState(null),c=p.useMemo(()=>Array.from({length:12},(M,C)=>Se().month(C).format("MMM").toUpperCase()),[s]),f=p.useMemo(()=>Se().startOf("day"),[]),{domainStart:u,domainEnd:v,domainDays:k}=p.useMemo(()=>{const M=f.subtract(3,"month").startOf("month"),C=f.add(9,"month").endOf("month");return{domainStart:M,domainEnd:C,domainDays:C.diff(M,"day")+1}},[f]),x=M=>M.diff(u,"day")/k*100,b=M=>Math.min(100,Math.max(0,M)),m=p.useMemo(()=>{const M=[];let C=u.startOf("month");for(;C.isBefore(v);)M.push(C),C=C.add(1,"month");return M},[u,v]),O=o==null?void 0:o.yearCounts,K=p.useMemo(()=>{const M=Math.ceil(k/7),C=new Array(M).fill(0),H=$=>{const Y=$.diff(u,"day");return Y<0||Y>=k?-1:Math.floor(Y/7)};if(O&&O.length)for(const $ of O){const Y=H(R($.date));Y>=0&&(C[Y]+=$.count)}else for(const $ of t??[])for(const Y of $.data??[]){const Q=H(R(Y.startDate));Q>=0&&(C[Q]+=1)}const B=Math.max(0,...C);if(B<=0)return C.map(()=>({h:0,color:co}));const A=C.filter($=>$>0).sort(($,Y)=>$-Y),I=A.length>>1,P=A.length%2?A[I]:(A[I-1]+A[I])/2,Z=P>0?B/P:1,L=Math.min(1,Math.max(.45,1/(1+Math.log2(Math.max(1,Z)))));return C.map($=>$>0?{h:Math.min(100,100*Math.pow($/B,L)),color:Qa($/B)}:{h:0,color:co})},[t,O,u,k]),z=x(f),V=M=>{const{startDate:C,endDate:H}=tn(M,r),B=b(x(C));return{left:B,width:b(x(H))-B,startDate:C,endDate:H}},S=V(e),g=l?V(l.d):null,h=M=>`${M.date()} ${c[M.month()]}`,E=M=>{var B;const C=(B=a.current)==null?void 0:B.getBoundingClientRect();if(!C)return null;const H=Math.min(1,Math.max(0,(M-C.left)/C.width));return{f:H,d:u.add(Math.round(H*(k-1)),"day")}};return i.jsxs(za,{"data-tour":"planner-navegar",children:[i.jsxs(Ha,{children:["Navegar",i.jsx("br",{}),"por fecha"]}),i.jsxs(Ba,{ref:a,onClick:M=>{const C=E(M.clientX);C&&n(C.d.toDate())},onMouseMove:M=>{const C=E(M.clientX);C&&d({left:C.f*100,d:C.d})},onMouseLeave:()=>d(null),children:[i.jsx(Wa,{children:m.map((M,C)=>i.jsx("span",{style:{left:`${x(M)}%`},children:C===0||M.month()===0?`${c[M.month()]} ${M.format("YY")}`:c[M.month()]},C))}),m.map((M,C)=>C===0?null:i.jsx(ja,{style:{left:`${x(M)}%`}},C)),i.jsx(Za,{children:K.map((M,C)=>i.jsx(Va,{style:{height:`${M.h}%`,background:M.color}},C))}),i.jsx(Ua,{style:{left:`${S.left}%`,width:`${S.width}%`}}),i.jsx(Ga,{style:{left:`${b(z)}%`},children:i.jsx("span",{children:"HOY"})}),l&&g&&i.jsxs(i.Fragment,{children:[i.jsx(Xa,{style:{left:`${g.left}%`,width:`${g.width}%`}}),i.jsx(Ka,{style:{left:`${l.left}%`}}),i.jsx(Ja,{style:{left:`${l.left}%`},children:`Ir a ${h(l.d)}`})]})]})]})},uo=p.createContext(new Map),ec=()=>p.useContext(uo),tc=10500,nc=60,rc=600,oc=e=>{var d;const r=document.getElementById(qe),t=r==null?void 0:r.querySelector(`[data-segment-id="${CSS.escape(e)}"]`);if(!r||!t)return!1;const n=r.getBoundingClientRect(),o=(d=document.getElementById(Lr))==null?void 0:d.getBoundingClientRect(),s=t.getBoundingClientRect(),a=Math.max((o==null?void 0:o.bottom)??n.top,n.top,0),l=Math.min(n.bottom,window.innerHeight);return s.width>0&&s.right>n.left+Oe&&s.left<n.right&&s.bottom>a&&s.top<l},sc=()=>{const[e,r]=p.useState(()=>new Map),t=p.useRef(0),n=p.useRef(new Set);p.useEffect(()=>{const s=n.current;return()=>s.forEach(clearTimeout)},[]);const o=p.useCallback(s=>{const a=s.filter(f=>oc(f.segmentId));if(!a.length)return[];const l=++t.current,d=new Map(a.map((f,u)=>[f.segmentId,{kind:f.kind,key:l,delayMs:Math.min(u*nc,rc)}]));r(f=>new Map([...Array.from(f),...Array.from(d)]));const c=setTimeout(()=>{n.current.delete(c),r(f=>{const u=new Map(f);return d.forEach((v,k)=>{var x;((x=u.get(k))==null?void 0:x.key)===l&&u.delete(k)}),u})},tc);return n.current.add(c),a.map(f=>f.segmentId)},[]);return{pulses:e,pulseTiles:o}},ic=w.div`
  position: absolute;
  inset: 0;
  background-color: ${({theme:e})=>e.colors.gridBackground};
`,ac=w.div`
  position: absolute;
  top: 0;
  bottom: ${({$footer:e})=>e?Hr:0}px;
  left: 0;
  right: 0;
  display: flex;
  overflow-x: ${({showScroll:e})=>e?"scroll":"hidden"};
  background-color: ${({theme:e})=>e.colors.gridBackground};
`,cc=w.div`
  position: relative;
`,lc=({data:e,baseData:r,categories:t,onTileClick:n,onTileContextMenu:o,topBarWidth:s,onItemClick:a,toggleTheme:l,onEventDrop:d,onEventDrag:c,draggableConfig:f,schedulerRef:u,onTimeRangeSelect:v,onMultiTimeRangeSelect:k,clickToAddConfig:x})=>{const{goToDate:b,handleGoToday:m,zoomIn:O,zoomOut:K,zoom:z}=Xe(),{pulses:V,pulseTiles:S}=sc();return p.useImperativeHandle(u,()=>({goToDate:b,goToToday:m,setZoom:g=>{if(!Ur(g))return;const h=g-z;if(h>0)for(let E=0;E<h;E++)O();else for(let E=0;E<Math.abs(h);E++)K()},pulseTiles:S}),[b,m,z,O,K,S]),i.jsx(uo.Provider,{value:V,children:i.jsx(Da,{data:e,baseData:r,categories:t,onTileClick:n,onTileContextMenu:o,topBarWidth:s,onItemClick:a,toggleTheme:l,onEventDrop:d,onEventDrag:c,draggableConfig:f,onTimeRangeSelect:v,onMultiTimeRangeSelect:k,clickToAddConfig:x})})},dc=p.forwardRef(function({data:r,categories:t,baseData:n,config:o,startDate:s,onRangeChange:a,onTileClick:l,onTileContextMenu:d,handleToggleDisplayActiveUnits:c,onClearFilterData:f,toolbarActions:u,onItemClick:v,isLoading:k,onEventDrop:x,onEventDrag:b,draggableConfig:m,onTimeRangeSelect:O,onMultiTimeRangeSelect:K,clickToAddConfig:z,now:V},S){var $;ni(V);const g=p.useMemo(()=>({zoom:0,filterButtonState:1,includeTakenHoursOnWeekendsInDayView:!1,hourFormat:"12h",showTooltip:!0,showTopbar:!0,showLegend:!0,translations:void 0,...o}),[o]),h=p.useRef(null),E=p.useRef(null),[M,C]=p.useState(($=h.current)==null?void 0:$.clientWidth),H=p.useMemo(()=>s?R(s):Se(),[s]),[B,A]=p.useState(g.defaultTheme??"light"),I=()=>{A(B==="light"?"dark":"light")},P=B==="light"?oi:si,Z=g.theme?g.theme[P.mode]:{},L={...P,colors:{...P.colors,...Z}};return p.useImperativeHandle(S,()=>({goToDate:Y=>{var Q;return(Q=E.current)==null?void 0:Q.goToDate(Y)},goToToday:()=>{var Y;return(Y=E.current)==null?void 0:Y.goToToday()},setZoom:Y=>{var Q;return(Q=E.current)==null?void 0:Q.setZoom(Y)},pulseTiles:Y=>{var Q;return((Q=E.current)==null?void 0:Q.pulseTiles(Y))??[]}}),[]),p.useLayoutEffect(()=>{const Y=()=>{h.current&&C(h.current.clientWidth)};Y(),window.addEventListener("resize",Y);let Q;const oe=h.current;return oe&&typeof ResizeObserver<"u"&&(Q=new ResizeObserver(Y),Q.observe(oe)),()=>{window.removeEventListener("resize",Y),Q==null||Q.disconnect()}},[]),i.jsxs(i.Fragment,{children:[i.jsx(ri,{}),i.jsx(Ys,{theme:L,children:i.jsx(ma,{lang:g.lang,translations:g.translations,children:i.jsx(Ii,{data:r,isLoading:!!k,config:g,onRangeChange:a,defaultStartDate:H,handleToggleDisplayActiveUnits:c,onClearFilterData:f,toolbarActions:u,children:i.jsxs(ic,{id:Br,children:[i.jsx(ac,{showScroll:!!r.length,$footer:g.showOverview!==!1&&!!r.length,id:qe,ref:h,children:i.jsx(cc,{children:i.jsx(lc,{data:r,baseData:n,categories:t,onTileClick:l,onTileContextMenu:d,topBarWidth:M??0,onItemClick:v,toggleTheme:I,onEventDrop:x,onEventDrag:b,draggableConfig:m,schedulerRef:E,onTimeRangeSelect:O,onMultiTimeRangeSelect:K,clickToAddConfig:z})})}),g.showOverview!==!1&&!!r.length&&i.jsx(Ra,{})]})})})})]})}),uc=w.div`
  padding: 4px 11px 0;
  width: 100%;
  border-top: ${({intent:e,theme:r})=>e==="next"?`1px solid ${r.colors.border}`:"none"};
`,fc=w.button`
  margin-top: 0px;
  padding: 0;
  width: 100%;
  display: flex;
  align-items: center;
  background-color: transparent;
  border: 1px solid ${({theme:e})=>e.colors.accent};
  border-radius: 4px;
  font-size: 14px;
  color: ${({theme:e})=>e.colors.accent};
  line-height: 150%;
  letter-spacing: 1px;
  cursor: pointer;
  opacity: ${({isVisible:e})=>e?"1":"0"};
  pointer-events: ${({isVisible:e})=>e?"auto":"none"};
  &:hover {
    transition: 0.5s ease;
    background-color: ${({theme:e})=>e.colors.hover};
  }
`,hc=w.div`
  position: absolute;
  max-height: 16px;
  margin: 0 4px 0 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`,pc=w.p`
  ${St}
  margin-left: 14px;
  width: 100%;
  text-align: center;
`,fo=({intent:e,onClick:r,icon:t,isVisible:n,pageNum:o,pagesAmount:s})=>{const{loadNext:a,loadPrevious:l}=ct(),d=e==="next"?`${a} ${o+2}/${s}`:`${l} ${o}/${s}`;return i.jsx(uc,{intent:e,children:i.jsxs(fc,{onClick:r,isVisible:n,children:[t&&i.jsx(hc,{children:t}),i.jsx(pc,{children:d})]})})},gc=w.div`
  min-width: ${Oe+"px"};
  max-width: ${Oe+"px"};
  min-height: 100vh;
  position: sticky;
  left: 0;
  background-color: ${({theme:e})=>e.colors.background};
  box-shadow: 0px 4px 15px rgba(39, 55, 75, 0.16);
  z-index: 2;
`,mc=w.div`
  padding-bottom: 4px;
  position: sticky;
  top: 0;
  height: ${({$height:e})=>e}px;
  display: flex;
  flex-direction: column;
  justify-content: end;
  width: ${Oe}px;
  background-color: ${({theme:e})=>e.colors.background};
  z-index: 3;
`,yc=w.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding-right: 10px;
`,vc=w.input`
  height: 100%;
  width: calc(100% - 44px);
  background-color: transparent;
  color: ${({theme:e})=>e.colors.textPrimary};
  padding: 7px 0 7px 12px;
  border: 0;
  outline: none;
  &::placeholder {
    color: ${({theme:e})=>e.colors.placeholder};
  }
`,xc=w.div`
  margin-left: 10px;
  height: 36px;
  flex: 1;
  min-width: 0;
  background-color: ${({theme:e})=>e.colors.primary};
  border: 1px solid
    ${({theme:e,isFocused:r})=>r?e.colors.accent:e.colors.border};
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  svg {
    margin-left: auto;
    margin-right: 12px;
    height: 24px;
    width: 24px;
  }
`,bc=Fe`
  from { opacity: 1; }
  to { opacity: 0; }
`,on=w.div`
  ${({$fading:e})=>e&&ht`
      opacity: 0;
      @media (prefers-reduced-motion: no-preference) {
        animation: ${bc} 180ms ease forwards;
      }
    `}
`,wc=w.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 4px;
  background: ${({theme:e})=>e.colors.primary};
  cursor: pointer;
  padding: 0;
  color: ${({theme:e})=>e.colors.placeholder};
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: ${({theme:e})=>e.colors.hover};
    color: ${({theme:e})=>e.colors.textPrimary};
    border-color: ${({theme:e})=>e.colors.accent};
  }

  &:active {
    transform: scale(0.95);
  }
`,Sc=Fe`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: none; }
`,Cc=w.div`
  display: flex;
  align-items: ${({rows:e})=>e>1?"start":"center"};
  padding: 0.813rem 0 0.813rem ${({$nested:e})=>e?"1.75rem":"1rem"};
  width: 100%;
  min-height: ${he}px;
  height: calc(${he}px * ${({rows:e})=>e});
  border-top: 1px solid
    ${({theme:e,$isSubcontract:r})=>r?e.colors.subcontractBorder+"33":e.colors.border};
  border-left: 3px solid
    ${({theme:e,$isSubcontract:r})=>r?e.colors.subcontractBorder:"transparent"};
  background-color: ${({theme:e,$isSubcontract:r})=>r?e.colors.subcontractBg:"transparent"};
  /* Scope the transition to paint-only props. It was transition:0.5s ease (= transition:all), which animated the row
     height (a LAYOUT property) for 500ms on every add/remove/collapse — layout thrash that made rowIn hitch. */
  transition: background-color 0.15s ease, border-color 0.15s ease;
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Sc} 200ms ease-out;
  }
  cursor: ${({clickable:e})=>e?"pointer":"auto"};
  &:hover {
    background-color: ${({theme:e})=>e.colors.hover};
  }
`,kc=w.div`
  display: flex;
  align-items: center;
`,Mc=w.div`
  margin-right: 0.625rem;
  width: 27px;
  height: 27px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: ${({theme:e,$provider:r})=>r?e.colors.subcontractBg:e.colors.accent+"1A"};
  color: ${({theme:e,$provider:r})=>r?e.colors.subcontractText:e.colors.accent};
  & svg {
    width: 17px;
    height: 17px;
  }
`,$c=w.img`
  object-fit: cover;
  height: 100%;
  width: 100%;
`,Dc=w.div`
  display: flex;
  flex-direction: column;
  flex: 1 0 0;
`,ho=w.p`
  margin: 0;
  padding: 0;
  font-size: ${({isMain:e})=>e?.75+"rem":.625+"rem"};
  letter-spacing: ${({isMain:e})=>e?1+"px":.5+"px"};
  line-height: ${({isMain:e})=>e?1.125+"rem":.75+"rem"};
  color: ${({isMain:e,theme:r})=>e?r.colors.textPrimary:r.colors.placeholder};
  text-overflow: ellipsis;
  display: inline-block;
  max-width: 144px;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
`,Ec=w.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 3px;
  line-height: 1;
  max-width: 148px;
`,Tc=w.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex: none;
  font-size: 10px;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.accent};
  background: ${({theme:e})=>e.colors.accent+"1A"};
  padding: 1px 6px;
  border-radius: 5px;
  & svg {
    width: 11px;
    height: 11px;
  }
`,_c=w.span`
  min-width: 0;
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: ${({theme:e})=>e.colors.placeholder};
  border: 1px solid ${({theme:e})=>e.colors.border};
  padding: 1px 6px;
  border-radius: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Pc=e=>!!e&&/^(https?:|data:|blob:|\/)/.test(e),Ac=()=>i.jsxs("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":!0,children:[i.jsx("circle",{cx:"9",cy:"8",r:"3.2"}),i.jsx("path",{d:"M3.4 19c0-3.3 2.5-5.3 5.6-5.3s5.6 2 5.6 5.3z"}),i.jsx("circle",{cx:"16.8",cy:"8.6",r:"2.5"}),i.jsx("path",{d:"M15.2 14c2.5.1 4.4 1.9 4.4 5h-2.8"})]}),Oc=()=>i.jsxs("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:[i.jsx("rect",{x:"4.5",y:"2.5",width:"15",height:"17.5",rx:"3.4"}),i.jsx("rect",{x:"6.6",y:"4.6",width:"10.8",height:"2.4",rx:".7",fill:"#fff",fillOpacity:".5"}),i.jsx("rect",{x:"6.6",y:"8.6",width:"10.8",height:"5",rx:"1.3",fill:"#fff",fillOpacity:".92"}),i.jsx("circle",{cx:"7.4",cy:"17.4",r:"1.05",fill:"#fff",fillOpacity:".92"}),i.jsx("circle",{cx:"16.6",cy:"17.4",r:"1.05",fill:"#fff",fillOpacity:".92"})]}),Ic=()=>i.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"5",y:"3.5",width:"14",height:"17",rx:"1.5"}),i.jsx("path",{d:"M8.5 7h2M13.5 7h2M8.5 11h2M13.5 11h2M8.5 15h2M13.5 15h2M10 20.5v-3h4v3"})]}),Lc=({id:e,item:r,rows:t,onItemClick:n,isSubcontract:o,nested:s})=>i.jsx(Cc,{title:r.title,clickable:typeof n=="function",rows:t,$isSubcontract:o,$nested:s,onClick:()=>n==null?void 0:n({id:e,label:r}),children:i.jsxs(kc,{children:[i.jsx(Mc,{$provider:o,children:Pc(r.icon)?i.jsx($c,{src:r.icon,alt:""}):o&&!s?i.jsx(Ic,{}):i.jsx(Oc,{})}),i.jsxs(Dc,{children:[i.jsx(ho,{isMain:!0,children:r.title}),r.capacity!=null||r.plate?i.jsxs(Ec,{children:[r.capacity!=null&&i.jsxs(Tc,{title:`${r.capacity} pasajeros`,children:[i.jsx(Ac,{}),r.capacity]}),r.plate&&i.jsx(_c,{title:r.plate,children:r.plate})]}):r.subtitle&&i.jsx(ho,{children:r.subtitle})]})]})}),Yc=Fe`
  0% { box-shadow: 0 0 0 0 var(--attention-ring); }
  70%, 100% { box-shadow: 0 0 0 5px transparent; }
`,yt=(e,r,t)=>{const{unassignedBorder:n,unassignedText:o,subcontractBorder:s,subcontractText:a,subcontractBg:l}=e.colors;return t==="warning"?{text:o,bg:n+"26",edge:n,bottom:n+"66",hover:n+"38"}:r==="subcontract"?{text:a,bg:s+"24",edge:s,bottom:s,hover:s+"33"}:r==="provider"?{text:a,bg:s+"2E",edge:s,bottom:s+"55",hover:s+"40"}:{text:"#5C8374",bg:"#E9EFEC",edge:"transparent",bottom:"#D4DFD9",hover:"#DAE6E0"}},Nc=w.div`
  display: flex;
  align-items: center;
  gap: ${({$tone:e})=>e?"4px":"5px"};
  padding: ${({$tone:e,$variant:r})=>e?"0 7px 0 9px":r==="provider"?"0 11px 0 20px":"0 11px 0 9px"};
  height: 21px;
  color: ${({theme:e,$variant:r,$tone:t})=>yt(e,r,t).text};
  background: ${({theme:e,$variant:r,$tone:t})=>yt(e,r,t).bg};
  border-left: 3px solid ${({theme:e,$variant:r,$tone:t})=>yt(e,r,t).edge};
  border-top: ${({theme:e,$variant:r})=>r==="provider"?`1px solid ${e.colors.subcontractBorder}`:"none"};
  border-bottom: 1px solid ${({theme:e,$variant:r,$tone:t})=>yt(e,r,t).bottom};
  cursor: pointer;
  user-select: none;
  transition: background 0.15s ease;

  &:hover {
    background: ${({theme:e,$variant:r,$tone:t})=>yt(e,r,t).hover};
  }
`,Fc=w.span`
  font-size: ${({$variant:e})=>e==="provider"?"10.5px":"9.5px"};
  font-weight: ${({$variant:e})=>e==="provider"?700:750};
  letter-spacing: ${({$tone:e,$variant:r})=>e?"0.03em":r==="provider"?"0.01em":"0.07em"};
  text-transform: ${({$variant:e})=>e==="provider"?"none":"uppercase"};
  color: ${({theme:e,$variant:r,$tone:t})=>yt(e,r,t).text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
`,zc=w.span`
  font-size: 9.5px;
  font-weight: 700;
  opacity: 0.75;
  color: ${({theme:e,$variant:r})=>yt(e,r).text};
  flex-shrink: 0;
`,Hc=w.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 15px;
  padding: 0 5px 0 4px;
  border-radius: 8px;
  font-size: 9.5px;
  font-weight: 750;
  line-height: 1;
  flex-shrink: 0;
  color: ${({theme:e,$tone:r})=>r==="warning"?e.mode==="dark"?"#1C1917":"#FFFFFF":"#2E8B63"};
  background: ${({theme:e,$tone:r})=>r==="warning"?e.mode==="dark"?e.colors.unassignedBorder:e.colors.unassignedText:"#2E8B6324"};
  --attention-ring: ${({theme:e})=>e.colors.unassignedBorder}99;
  ${({$pulse:e})=>e&&ht`
      animation: ${Yc} 1.8s ease-out infinite;
      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Bc=w.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: inherit;
  opacity: 0.85;
  transition: transform 0.2s ease;
  transform: rotate(${({$collapsed:e})=>e?"-90deg":"0deg"});
  & svg {
    width: 11px;
    height: 11px;
  }
`,sn=({label:e,count:r,isCollapsed:t,onToggle:n,variant:o="category"})=>{const s=o==="unassigned"?r===0?"ok":"warning":void 0;return i.jsxs(Nc,{$variant:o,$tone:s,onClick:n,title:e,children:[i.jsx(Bc,{$collapsed:t,children:i.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",children:i.jsx("path",{d:"M3 4.5L6 7.5L9 4.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})}),i.jsx(Fc,{$variant:o,$tone:s,children:e}),s?i.jsxs(Hc,{$tone:s,$pulse:s==="warning"&&t,children:[i.jsx("svg",{width:"10",height:"10",viewBox:"0 0 12 12",fill:"none","aria-hidden":"true",children:s==="ok"?i.jsx("path",{d:"M2.5 6.5L5 9L9.5 3.5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}):i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M6 1.5L11 10.5H1L6 1.5Z",stroke:"currentColor",strokeWidth:"1.4",strokeLinejoin:"round"}),i.jsx("path",{d:"M6 5V7.2",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"}),i.jsx("circle",{cx:"6",cy:"8.9",r:"0.75",fill:"currentColor"})]})}),r]}):i.jsx(zc,{$variant:o,children:r})]})},Wc=({data:e,categories:r,headerHeight:t,rows:n,onLoadNext:o,onLoadPrevious:s,pageNum:a,pagesAmount:l,searchInputValue:d,onSearchInputChange:c,onItemClick:f,collapsedGroups:u,fadingGroups:v,onToggleGroup:k,allGroupIds:x,onExpandAll:b,onCollapseAll:m,unassignedCount:O})=>{const[K,z]=p.useState(!1),V=ct(),S=()=>z($=>!$),g=r?[...r].sort(($,Y)=>$.maxPassengers-Y.maxPassengers):[],h=g.length>0,E=x.length>0,M=E&&u.size===x.length;E&&u.size;const C=e.filter($=>$.isUnassigned),H=V.unassigned??"No unit assigned",B=e.filter($=>$.isSubcontract),A=V.subcontract??"Subcontract",I=Bn(B),P=$=>{const Y=e.indexOf($);return i.jsx(Lc,{id:$.id,item:$.label,rows:n[Y],onItemClick:f,isSubcontract:$.isSubcontract,nested:!!$.provider},$.id)},Z=$=>{const Y=e.filter(F=>!F.isSubcontract&&F.categoryId===$.id);if(Y.length===0)return null;const Q=u.has($.id),oe=v.has($.id),W=$.name;return i.jsxs("div",{children:[i.jsx(sn,{label:W,count:Y.length,isCollapsed:Q||oe,onToggle:()=>k($.id),variant:"category"}),!Q&&i.jsx(on,{$fading:oe,children:Y.map(P)})]},$.id)},L=e.filter($=>!$.isSubcontract&&!$.isUnassigned&&(!$.categoryId||!h));return i.jsxs(gc,{children:[i.jsxs(mc,{$height:t,children:[i.jsxs(yc,{children:[i.jsxs(xc,{isFocused:K,children:[i.jsx(vc,{placeholder:V.search,value:d,onChange:c,onFocus:S,onBlur:S}),i.jsx(Un,{iconName:"search"})]}),E&&i.jsx(wc,{title:M?"Expand all":"Collapse all",onClick:M?b:m,$allCollapsed:M,children:i.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:M?i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M4 6.5L8 3L12 6.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),i.jsx("path",{d:"M4 13L8 9.5L12 13",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}):i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M4 3L8 6.5L12 3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),i.jsx("path",{d:"M4 9.5L8 13L12 9.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})})})]}),i.jsx(fo,{intent:"previous",isVisible:a!==0,onClick:s,icon:i.jsx(Un,{iconName:"arrowUp",width:"16",height:"16"}),pageNum:a,pagesAmount:l})]}),C.length>0&&i.jsxs(i.Fragment,{children:[i.jsx(sn,{label:H,count:O,isCollapsed:u.has("__unassigned__")||v.has("__unassigned__"),onToggle:()=>k("__unassigned__"),variant:"unassigned"}),!u.has("__unassigned__")&&i.jsx(on,{$fading:v.has("__unassigned__"),children:C.map(P)})]}),h?g.map(Z):L.map(P),h&&L.length>0&&L.map(P),B.length>0&&i.jsxs(i.Fragment,{children:[i.jsx(sn,{label:A,count:B.length,isCollapsed:u.has(Qe)||v.has(Qe),onToggle:()=>k(Qe),variant:"subcontract"}),!u.has(Qe)&&i.jsxs(on,{$fading:v.has(Qe),children:[I.loose.map(P),I.providers.map($=>{const Y=nn($.id);return i.jsxs("div",{children:[i.jsx(sn,{label:$.name,count:$.items.length,isCollapsed:u.has(Y)||v.has(Y),onToggle:()=>k(Y),variant:"provider"}),!u.has(Y)&&i.jsx(on,{$fading:v.has(Y),children:$.items.map(P)})]},Y)})]})]}),i.jsx(fo,{intent:"next",isVisible:a!==l-1,onClick:o,icon:i.jsx(Un,{iconName:"arrowDown",width:"16",height:"16"}),pageNum:a,pagesAmount:l})]})},jc=w.div`
  width: 388px;
  height: 100%;
  position: absolute;
  top: 0;
  left: ${({position:e})=>e==="left"?0:"auto"};
  right: ${({position:e})=>e==="right"?0:"auto"};
  background-color: ${({theme:e})=>e.colors.secondary};
  opacity: 0.7;
  overflow: hidden;
  z-index: 1;
`,Zc=Fe`
from{
    left: -100%;
}
to{
    left: 100%;
}`,Vc=w.div`
  width: inherit;
  height: 100%;
  position: absolute;
  background: linear-gradient(90deg, #e6f3ff 1%, #9ec4e7 50%, #e6f3ff 100%);
  animation: ${Zc} 1s infinite;
`,Xn=({isLoading:e,position:r})=>e?i.jsx(jc,{position:r,children:i.jsx(Vc,{})}):null,Re=(e,r)=>{const{ctx:t,x:n,y:o,width:s,height:a,textYPos:l,label:d,font:c,isBottomRow:f,fillStyle:u,topText:v,bottomText:k,strokeStyle:x,labelBetweenCells:b}=e;t.beginPath();const m=x??(r.mode==="dark"?r.colors.border:"#E4EAE7");if(t.strokeStyle=m,t.setLineDash([]),d&&c&&l){t.fillStyle=r.colors.gridBackground,t.fillRect(n,o,s,a),b?(t.moveTo(n,o),t.lineTo(n+s,o),t.stroke(),t.moveTo(n,o+a),t.lineTo(n+s,o+a),t.stroke(),t.moveTo(n+s/2,o+a),t.lineTo(n+s/2,o+a-5),t.stroke()):(t.moveTo(n,o+a-.5),t.lineTo(n+s,o+a-.5),t.stroke()),t.font=c;const O=n+s/2-t.measureText(d).width/2;t.textBaseline="middle",t.fillStyle=r.mode==="dark"?r.colors.textPrimary:"#184546",t.fillText(d,O,l)}if(f&&u&&v&&k){t.fillStyle=u,t.fillRect(n,o,s,a),t.beginPath(),t.moveTo(n,o+a-.5),t.lineTo(n+s,o+a-.5),t.stroke(),t.font=v.font;const O=n+s/2-t.measureText(v.label).width/2;t.fillStyle=v.color,t.fillText(v.label,O,v.y),t.font=k.font;const K=n+s/2-t.measureText(k.label).width/2;t.fillStyle=k.color,t.fillText(k.label,K,k.y)}},Gc=(e,r,t,n,o=mt)=>{const s=Ke+o,a=s+13,l=s+27;let d=0;for(let c=0;c<r;c++){const f=Zr(R(`${t.year}-${t.month+1}-${t.dayOfMonth}`).add(c,"days")),u=f.isCurrentDay;if(Re({ctx:e,x:d,y:s,width:Me,height:Ct,isBottomRow:!0,fillStyle:u?n.colors.currentDay:n.colors.gridBackground,topText:{y:a,label:u?"":f.dayName.replace(/\./g,"").toUpperCase(),font:`600 10px ${ze}`,color:n.mode==="dark"?n.colors.placeholder:"#74897F"},bottomText:{y:l,label:`${f.dayOfMonth}`,font:u?`700 12px ${ze}`:`700 13px ${ze}`,color:u?n.colors.today:n.mode==="dark"?n.colors.textPrimary:"#184546"}},n),u){const x=d+Me/2,b=a-13/2;e.save(),e.fillStyle=n.colors.today,e.beginPath(),e.roundRect?e.roundRect(x-30/2,b,30,13,5):e.rect(x-30/2,b,30,13),e.fill(),e.fillStyle="#fff",e.font=`800 8.5px ${ze}`,e.textAlign="center",e.textBaseline="middle",e.fillText("HOY",x,b+13/2+.5),e.restore()}d+=Me}},Uc=(e,r,t,n)=>{let o=-(t.dayOfMonth-1)*je;const s=Ke;let l=t.month;for(let d=0;d<r;d++){l>=Ir&&(l=0);const c=jr(t,d)*je;Re({ctx:e,x:o,y:s,width:c,height:mt,textYPos:Fr,label:Se().month(l).format("MMMM").toUpperCase(),font:it.bottomRow.number},n),o+=c,l++}},Xc=" ".repeat(98),Kc=(e,r,t)=>{const o=R(`${r.year}-${r.month+1}-${r.dayOfMonth}`);let s=-r.dayOfMonth*Me+Me;for(let a=0;a<Ir;a++){const l=o.add(a,"months"),d=l.daysInMonth()*Me,c=l.format("MMMM YYYY").toUpperCase();Re({ctx:e,x:s,y:0,width:d,height:Ke,textYPos:On,label:`${c}${Xc}${c}`,font:`800 12px ${ze}`},t),s+=d}},Jc=(e,r,t,n)=>{const o=7*Me,s=Ke,a=e.canvas.width/o+o,l=r.weekOfYear;let d=0;for(let c=0;c<a;c++){const f=R(`${r.year}-${r.month+1}-${r.dayOfMonth}`).day();let u=(l+c)%Or;u<=0&&(u+=Or),f!==1&&c===0&&(d=-f*Me+Me),Re({ctx:e,x:d,y:s,width:o,height:mt,textYPos:Fr,label:`${t.toUpperCase()} ${u}`,font:it.middleRow},n),d+=o}},qc=(e,r)=>{const{isCurrent:t,isBusinessDay:n,variant:o}=e;return o==="yearView"?t?r.colors.tertiary:r.colors.gridBackground:t?r.colors.currentDay:n?r.colors.primary:r.colors.secondary},Qc=(e,r)=>{const{isCurrent:t,isBusinessDay:n,variant:o}=e;return t?o==="bottomRow"?r.colors.placeholder:r.colors.accent:n?o==="bottomRow"?r.colors.placeholder:r.colors.textPrimary:r.colors.placeholder},Rc=(e,r,t,n,o)=>{const s=qt-Ct/1.6,a=qt-Ct/4.5,l=Ke+mt;let d=0;for(let c=0;c<r;c++){const f=R(`${t.year}-${t.month+1}-${t.dayOfMonth}`).add(c,"weeks"),u=f.isSame(Se(),"week");Re({ctx:e,x:d,y:l,width:kt,height:Ct,isBottomRow:!0,fillStyle:u?o.colors.today+"26":qc({isCurrent:u,variant:"yearView"},o),topText:{y:s,label:f.isoWeek().toString(),font:u?`700 14px ${ze}`:it.bottomRow.name,color:u?o.colors.today:Qc({isCurrent:u},o)},bottomText:{y:a,label:n.toUpperCase(),font:it.middleRow,color:o.colors.placeholder}},o),d+=kt}},el=(e,r,t,n)=>{const s=r.year,a=e.canvas.width*2;let l=0,d=0,c=(Wr(s)-t+1)*je,f=0;for(;l+f<=a;)d>0&&(c=Wr(s+d)*je),f+c>a&&d>0&&(c=Math.ceil((a-f)/je)*je),Re({ctx:e,x:l,y:0,width:c,height:Ke,textYPos:On,label:(s+d).toString(),font:it.topRow},n),l+=c,f+=c,d++},tl=(e,r,t,n)=>{const o=Math.floor(r/Qt)+2,s=Qt*Ae;let d=-R(`${t.year}-${t.month+1}-${t.dayOfMonth}T${t.hour}:00:00`).hour()*Ae+.5*Ae;for(let c=0;c<o;c++){const f=R(`${t.year}-${t.month+1}-${t.dayOfMonth}`).add(c,"day").format("dddd DD/MM/YYYY").toUpperCase();Re({ctx:e,x:d,y:Mt,width:s,height:Nt,textYPos:Mt+Nt/2+2,label:f,font:it.bottomRow.number},n),d+=s}},nl=(e,r,t,n)=>{const o=Math.ceil(r/Qt),s=R(`${t.year}-${t.month+1}-${t.dayOfMonth}`),a=s.add(o-1,"days"),l=s.month(),d=a.add(1,"day").month(),c=l===d?1:2;let f=.5*Ae;for(let u=0;u<c;u++){const v=R(`${t.year}-${t.month+1}-${t.dayOfMonth}T${t.hour}:00:00`),x=R(`${t.year}-${t.month+u+1}-01T:23:59:59`).endOf("month"),b=x.format("MMMM").toUpperCase(),m=x.diff(v,"hour")+1,O=u===0?m*Ae:r*Ae;Re({ctx:e,x:f,y:0,width:O,height:Mt,textYPos:On,label:b,font:it.topRow},n),f+=O}},rl=(e,r,t,n,o="12h")=>{let s=0;const a=Mt+Nt,l=R(`${t.year}-${t.month+1}-${t.dayOfMonth}T${t.hour}:00:00`),d=Ae;for(let c=0;c<r;c++){const f=o==="24h"?l.add(c,"hours").format("HH:00"):l.add(c,"hours").format("h:00a").toUpperCase();Re({ctx:e,x:s,y:a,width:d,height:An,label:f,font:it.bottomRow.hoursInDay,textYPos:Mt+Nt+An/2+2,labelBetweenCells:!0},n),s+=Ae}},ol=(e,r,t,n,o,s,a,l=!0,d="12h")=>{switch(r){case 0:el(e,n,s,a),Uc(e,t,n,a),Rc(e,t,n,o,a);break;case 1:Kc(e,n,a),l&&Jc(e,n,o,a),Gc(e,t,n,a,l?mt:0);break;case 2:nl(e,t,n,a),tl(e,t,n,a),rl(e,t,n,a,d);break}},sl=w.div`
  position: sticky;
  top: 0;
  /* Rows must scroll BEHIND the day-header. Tiles now isolate their internal z-indexes (stripe 3 / cluster 6), but as a
     defensive margin keep the header above the tiles' escaping max (6) in case a host stacking context defeats them. */
  z-index: 10;
`,il=w.div`
  position: sticky;
  left: 0;
  width: ${({$width:e})=>e}px;
  z-index: 3;
`,al=w.div`
  height: ${({$height:e})=>e??qt}px;
  display: block;
`,cl=w.canvas``,ll={transfer:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M4 8h13l-3-3"}),i.jsx("path",{d:"M20 16H7l3 3"})]}),sun:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"12",cy:"12",r:"4"}),i.jsx("path",{d:"M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"})]}),tour:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11z"}),i.jsx("circle",{cx:"12",cy:"10",r:"2.4"})]}),person:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"12",cy:"7.5",r:"3.4"}),i.jsx("path",{d:"M4.5 20c0-4 3.4-6.4 7.5-6.4S19.5 16 19.5 20z"})]}),check:i.jsx("path",{d:"M20 6 9 17l-5-5"}),warn:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M12 3 2 20h20z"}),i.jsx("path",{d:"M12 9v5M12 17h.01"})]}),clock:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"12",cy:"12",r:"8.5"}),i.jsx("path",{d:"M12 7.5V12l3 2"})]}),dash:i.jsx("path",{d:"M6 12h12"})},Ne=({name:e,className:r,strokeWidth:t=2})=>i.jsx("svg",{className:r,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:t,strokeLinecap:"round",strokeLinejoin:"round",children:ll[e]}),He={crit:"#C6483D",warn:"#D98A22",ok:"#2E8B63",info:"#2C6BB0",muted:"#9AA4B2"},lt={sin_chofer:{icon:"warn",color:He.muted,label:"Sin conductor"},sin_avisar:{icon:"warn",color:He.crit,label:"Aviso atrasado"},programado:{icon:"dash",color:He.muted,label:"Pendiente de notificar"},por_confirmar:{icon:"clock",color:He.warn,label:"Notificado, esperando confirmación"},notificado:{icon:"clock",color:He.info,label:"Notificado"},confirmado:{icon:"check",color:He.ok,label:"Confirmado"}},dl={confirmed:{icon:"check",color:He.ok,label:"Subcontrato confirmado"},unconfirmed:{icon:"clock",color:He.warn,label:"Subcontrato sin confirmar"}},po=(e,r)=>e==="lost"?He.crit:e==="confirmed"?He.ok:r==="notificado"?He.info:He.warn,ul=w.div`
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 8px 16px 8px ${Oe+16}px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.border};
  background: ${({theme:e})=>e.colors.gridBackground};
  overflow-x: auto;
`,go=w.span`
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #74897f;
  white-space: nowrap;
  flex: none;
  & em {
    font-style: normal;
    font-weight: 600;
    text-transform: none;
    letter-spacing: 0;
    color: #74897f;
    font-size: 9.5px;
    opacity: 0.85;
    margin-left: 3px;
  }
`,an=w.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: #3a4c46;
  white-space: nowrap;
  flex: none;
  & svg {
    width: 14px;
    height: 14px;
    color: ${({theme:e})=>e.colors.accent};
  }
`,fl=w.span`
  display: inline-flex;
  align-items: center;
  font-size: 9px;
  font-weight: 800;
  color: ${({theme:e})=>e.colors.subcontractText};
  background: ${({theme:e})=>e.colors.subcontractBg};
  border: 1px solid ${({theme:e})=>e.colors.subcontractBorder};
  padding: 1px 5px;
  border-radius: 5px;
`,hl=w.span`
  width: 1px;
  height: 16px;
  background: ${({theme:e})=>e.colors.border};
  flex: none;
`,pl=w.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 600;
  color: #3a4c46;
  white-space: nowrap;
  flex: none;
`,gl=w.span`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.98);
  display: grid;
  place-items: center;
  box-shadow: 0 0 0 1px ${({theme:e})=>e.colors.border};
  flex: none;
  & svg {
    width: 9px;
    height: 9px;
  }
`,ml=[lt.sin_chofer,lt.programado,lt.sin_avisar,lt.por_confirmar,lt.confirmado],yl=()=>i.jsxs(ul,{children:[i.jsx(go,{children:"Leyenda"}),i.jsxs(an,{children:[i.jsx(Ne,{name:"transfer"})," Transfer"]}),i.jsxs(an,{children:[i.jsx(Ne,{name:"sun"})," Gira 1 día"]}),i.jsxs(an,{children:[i.jsx(Ne,{name:"tour"})," Gira multidía"]}),i.jsxs(an,{children:[i.jsx(fl,{children:"SUB"})," Subcontrato"]}),i.jsx(hl,{}),i.jsxs(go,{children:["Estado ",i.jsx("em",{children:"ícono en la esquina"})]}),ml.map(e=>i.jsxs(pl,{children:[i.jsx(gl,{style:{color:e.color},children:i.jsx(Ne,{name:e.icon,strokeWidth:e.icon==="check"?2.6:2.2})}),e.label]},e.label))]}),vl=p.forwardRef(function({zoom:r,topBarWidth:t,showThemeToggle:n,toggleTheme:o},s){const{week:a}=ct(),{date:l,cols:d,dayOfYear:c,startDate:f,config:u}=Xe(),v=p.useRef(null),k=Jt(),x=u.showWeekRow!==!1,b=u.hourFormat??"12h",m=r===2?ii:r===1&&!x?Ke+Ct:qt,O=p.useCallback(K=>{const z=Hn(),V=m+1;Kr(K,z,V),ol(K,r,d,f,a,c,k,x,b)},[d,c,f,a,r,k,x,b,m]);return p.useEffect(()=>{if(!v.current)return;const K=v.current.getContext("2d");if(!K)return;const z=()=>O(K);return window.addEventListener("resize",z),()=>window.removeEventListener("resize",z)},[O]),p.useEffect(()=>{const K=v.current;if(!K)return;K.style.letterSpacing="1px";const z=K.getContext("2d");z&&O(z)},[l,r,O]),i.jsxs(sl,{ref:s,children:[(u.showTopbar!==!1||u.showLegend!==!1)&&i.jsxs(il,{$width:t,children:[u.showTopbar!==!1&&i.jsx(Ya,{width:t,showThemeToggle:n,toggleTheme:o}),u.showLegend!==!1&&i.jsx(yl,{})]}),i.jsx(al,{$height:m,id:Lr,children:i.jsx(cl,{ref:v})})]})}),xl=(e,r,t)=>{let n;switch(t){case 0:n=je;break;case 2:n=Ae;break;default:n=Me}const s=e.startDate.startOf("day"),a=e.endDate.startOf("day"),l=r.startDate.startOf("day"),d=r.endDate.startOf("day"),c=()=>{let f;switch(t){case 2:f=(e.startDate.diff(r.startDate,"minute")/Pe+1)*n-n/2;break;default:f=s.diff(l,"day")*n}return Math.max(0,f)};if(e.startDate.isAfter(r.startDate)&&e.endDate.isBefore(r.endDate)){let f;switch(t){case 2:f=Math.max(e.endDate.diff(e.startDate,"minute")/Pe*n,50);break;default:f=Math.max(a.diff(s,"day")*n+n,50)}return{x:c(),width:f}}if(e.startDate.isBefore(r.startDate)&&e.endDate.isBefore(r.endDate)){let f;switch(t){case 2:f=Math.max(e.endDate.diff(r.startDate,"minute")/Pe*n+.5*n,50);break;default:f=Math.max(a.diff(l,"day")*n+n,50)}return{x:c(),width:f}}if(e.startDate.isAfter(r.startDate)&&e.endDate.isAfter(r.endDate)){let f;switch(t){case 2:f=Math.max(r.endDate.diff(e.startDate,"minute")/Pe*n,50);break;default:f=Math.max(d.diff(s,"day")*n+n,50)}return{x:c(),width:f}}if(e.startDate.isBefore(r.startDate)&&e.endDate.isAfter(r.endDate)){let f;switch(t){case 2:f=Math.max(r.endDate.diff(r.startDate,"minute")/Pe*n,50);break;default:f=Math.max(d.diff(l,"day")*n+n,50)}return{x:c(),width:f}}return{x:c(),width:50}},bl=(e,r,t,n,o,s)=>{const a=e*he+ai,l=r.hour(),d=t.hour();let c,f,u,v;switch(s){case 2:{c=R(n),f=R(o),u=R(r).hour(l).minute(0),v=R(t).hour(d).minute(0);break}default:{c=R(n).hour(0).minute(0),f=R(o).hour(23).minute(59),u=r,v=t;break}}return{...xl({startDate:c,endDate:f},{startDate:u,endDate:v},s),y:a}},mo=e=>{if(!e)return"white";const r=[];for(let o=1;o<6;o+=2)r.push(parseInt(e.slice(o,o+2),16)/255);const t=r.map(o=>o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4));return .2126*t[0]+.7152*t[1]+.0722*t[2]>.5?"black":"white"};w.div`
  margin: 10px 16px;
  position: relative;
  display: flex;
  font-size: 10px;
  letter-spacing: 0.5px;
  line-height: 12px;
`,w.p`
  ${St}
  ${gt}
  display: inline;
  font-weight: ${({bold:e})=>e?"600":"400"};
  &:first-child {
    &::after {
      content: "|";
      margin: 0 3px;
    }
  }
`;const wl=Fe`
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: none; }
`,Sl=Fe`
  from { opacity: 1; transform: none; }
  to { opacity: 0; transform: scale(0.96); }
`,Cl=w.button`
  ${St}
  position: absolute;
  height: ${Rt}px;
  border-radius: 7px;
  /* NO overflow:hidden — it would make the tile the sticky scroll-container and break the floating text (the multi-day
     body sticks to the visible-left as a wide event scrolls). */
  /* Isolate so the top-right status cluster (z 6) stays contained in the tile instead of escaping to the
     grid level and painting OVER the sticky day-header on vertical scroll. */
  isolation: isolate;
  outline: none;
  border: none;
  text-align: left;
  color: #fff;
  width: 100%;
  box-shadow: 0 2px 5px -1px rgba(12, 26, 23, 0.28), 0 0 0 0.5px rgba(12, 26, 23, 0.14);
  cursor: ${({isDraggable:e,isDragging:r})=>e?r?"grabbing":"grab":"not-allowed"};
  opacity: ${({isDragging:e})=>e?.3:1};
  transition: opacity 0.2s ease;
  /* Motion (gated on reduced-motion): fade/scale a newly-mounted tile in, fade a removed one out, and a subtle lift
     on hover. Only transform/opacity/box-shadow are transitioned — NOT top: transitioning top animated a LAYOUT
     property on every displaced tile on unit add/remove (reflow+paint per frame across many nodes = the reported
     lag), and it made the tiles glide while the canvas grid lane snaps. Tiles now snap to their new row in lockstep
     with the canvas; the enter/exit fades + the left-column rowIn carry the motion. */
  @media (prefers-reduced-motion: no-preference) {
    animation: ${wl} 180ms ease-out;
    transition: opacity 0.2s ease, transform 160ms ease, box-shadow 160ms ease;
    &:hover:not(:active) {
      transform: translateY(-1.5px);
      box-shadow: 0 6px 13px -3px rgba(12, 26, 23, 0.42), 0 0 0 0.5px rgba(12, 26, 23, 0.16);
    }
  }
  ${({$unconfirmed:e})=>e&&`background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.14) 0 6px, transparent 6px 12px);
     box-shadow: 0 0 0 1.5px ${He.warn}, 0 2px 5px -1px rgba(12,26,23,0.28);
     @media (prefers-reduced-motion: no-preference) {
       &:hover:not(:active) { box-shadow: 0 0 0 1.5px ${He.warn}, 0 6px 13px -3px rgba(12,26,23,0.42); }
     }`}
  ${({$exiting:e})=>e&&ht`
      opacity: 0;
      transform: scale(0.96);
      pointer-events: none;
      @media (prefers-reduced-motion: no-preference) {
        animation: ${Sl} 190ms ease-out forwards;
      }
    `}
  /* A pulsing tile's flare and rings reach past its edges; lift it so neighbours don't cover them. */
  ${({$pulsing:e})=>e&&"z-index: 8;"}
  /* Persistent green highlight for the event focused from a warning: a bold green ring + glow + an inset green wash
     over the tile bg (below the text, which stays readable). Lifted above neighbours so the ring isn't clipped. */
  ${({$highlighted:e})=>e&&`z-index: 9;
     box-shadow: 0 0 0 3px #0F7D66, 0 0 16px 3px rgba(15, 125, 102, 0.55), inset 0 0 0 200px rgba(15, 125, 102, 0.3);`}
  /* Focus-mode: rows outside the focused set fade back and go inert. */
  ${({$dimmed:e})=>e&&"opacity: 0.26; filter: grayscale(0.45); pointer-events: none;"}
  /* Focus-mode: a blocking service that will vacate the target unit — amber dashed outline, faded. */
  ${({$leaving:e})=>e&&"opacity: 0.74; filter: grayscale(0.2); outline: 2px dashed #D98A22; outline-offset: -2px; z-index: 7;"}
`,kl=w.div`
  position: sticky;
  left: ${Oe+4}px;
  width: fit-content;
  max-width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1px;
  padding: 4px 10px;
`,yo=w.div`
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  line-height: 1.12;
  ${({$pad:e})=>e&&"padding-right: 24px;"}
`,Ml=w.span`
  flex: none;
  opacity: 0.95;
  display: inline-flex;
  & svg {
    width: 15px;
    height: 15px;
  }
`,$l=w.span`
  ${gt}
  flex: 0 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 550;
`,Dl=w.span`
  ${gt}
  flex: 0 1 auto;
  min-width: 0;
  font-size: 10.5px;
  font-weight: 600;
  opacity: 0.92;
`,El=w.span`
  position: absolute;
  bottom: 3px;
  right: 8px;
  z-index: 4;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.62);
  white-space: nowrap;
  pointer-events: none;
`,Tl=w.div`
  ${gt}
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding-right: 46px;
  opacity: 0.9;
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1.1;
  & svg {
    width: 10px;
    height: 10px;
    flex: none;
    opacity: 0.9;
  }
`,vo=w.div`
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 4px;
  top: ${({$sm:e})=>e?"3px":"5px"};
  right: ${({$sm:e})=>e?"3px":"6px"};
`,xo=w.span`
  width: ${({$sm:e})=>e?"14px":"16px"};
  height: ${({$sm:e})=>e?"14px":"16px"};
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.94);
  display: grid;
  place-items: center;
  flex: none;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12);
  & svg {
    width: ${({$sm:e})=>e?"9px":"11px"};
    height: ${({$sm:e})=>e?"9px":"11px"};
  }
`,bo=w.span`
  font-size: 8px;
  font-weight: 850;
  letter-spacing: 0.04em;
  background: rgba(255, 255, 255, 0.95);
  color: ${({theme:e})=>e.colors.subcontractText};
  padding: 1px 4px;
  border-radius: 4px;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.15);
  white-space: nowrap;
`,_l=Fe`
  0% { box-shadow: 0 0 0 0 transparent, 0 0 0 0 transparent; }
  12% { box-shadow: 0 0 0 3px var(--pulse-ring), 0 0 16px 4px var(--pulse-glow); }
  100% { box-shadow: 0 0 0 1.5px var(--pulse-ring), 0 0 0 0 transparent; }
`,Pl=Fe`
  0%, 80% { opacity: 1; }
  100% { opacity: 0; }
`,Al=Fe`
  0% { transform: scale(0.4); opacity: 0; }
  60% { transform: scale(1.18); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`,Ol=Fe`
  0% { transform: scale(0.6); opacity: 0.65; }
  100% { transform: scale(2.2); opacity: 0; }
`,Il=w.span`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  --pulse-ring: ${({$color:e})=>e};
  --pulse-glow: ${({$color:e})=>`${e}73`};
  animation:
    ${_l} 2160ms ease-out var(--pulse-delay, 0ms) both,
    ${Pl} 9600ms linear var(--pulse-delay, 0ms) both;
`,Ll=w.span`
  position: relative;
  display: inline-flex;
  --pulse-ring: ${({$color:e})=>e};
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Al} 420ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--pulse-delay, 0ms) both;
    &::before,
    &::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 16px;
      height: 16px;
      margin: -8px 0 0 -8px;
      border-radius: 50%;
      border: 1.5px solid var(--pulse-ring);
      opacity: 0;
      pointer-events: none;
      animation: ${Ol} 750ms cubic-bezier(0.22, 1, 0.36, 1) var(--pulse-delay, 0ms);
    }
    &::after {
      animation-delay: calc(var(--pulse-delay, 0ms) + 170ms);
    }
  }
`,Yl=w.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 3px 2px;
  position: relative;
  & svg {
    width: ${({$transfer:e})=>e?"18px":"12px"};
    height: ${({$transfer:e})=>e?"18px":"12px"};
    color: #fff;
    filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.32));
  }
`,wo=w.span`
  font-size: 8.5px;
  font-weight: 750;
  padding: 0 4px;
  border-radius: 4px;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  white-space: nowrap;
  text-align: center;
  max-width: 100%;
  background: ${({$end:e})=>e?"rgba(255,255,255,0.72)":"rgba(255,255,255,0.95)"};
  color: ${({$end:e})=>e?"#3A4C46":"#184546"};
`,Nl=Fe`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
`,Fl=w.div`
  position: absolute;
  height: ${Rt}px;
  border-radius: 7px;
  /* A clearly-green "this is the event that lands here" preview — nearly opaque so it doesn't muddy over the dark
     blocker underneath; the dashed light border + the "entra a…" badge keep it reading as a preview, not a real tile. */
  background: rgba(21, 133, 97, 0.74);
  border: 2px dashed rgba(255, 255, 255, 0.92);
  box-shadow: 0 0 0 3px rgba(15, 125, 102, 0.28), 0 3px 9px -2px rgba(12, 26, 23, 0.4);
  pointer-events: none;
  z-index: 8;
  overflow: visible;
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Nl} 0.42s cubic-bezier(0.2, 0.7, 0.3, 1) both;
  }
`,zl=w.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 5px 10px;
  min-width: 0;
`,Hl=w.div`
  ${gt}
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  font-size: 12px;
  font-weight: 800;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  line-height: 1.15;
  & svg {
    width: 14px;
    height: 14px;
    flex: none;
    color: #fff;
  }
`,Bl=w.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.95);
  line-height: 1.1;
  & svg {
    width: 11px;
    height: 11px;
    flex: none;
    color: #fff;
  }
`,Wl=w.span`
  position: absolute;
  bottom: -11px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  background: #2e8b63;
  color: #fff;
  font-size: 9px;
  font-weight: 800;
  border-radius: 6px;
  padding: 2px 8px;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.22);
  z-index: 9;
`,jl=w.span`
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  background: #d98a22;
  color: #fff;
  font-size: 9px;
  font-weight: 800;
  border-radius: 6px;
  padding: 1px 7px;
  z-index: 8;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
`,Zl=34,Kn=({row:e,data:r,zoom:t,isSubcontract:n=!1,onTileClick:o,onTileContextMenu:s,onDragStart:a,isDragging:l=!1,isDraggable:d=!0,yOffset:c=0,exiting:f=!1,highlighted:u=!1,dimmed:v=!1,leaving:k=!1,ghost:x=!1,ghostBadge:b="",pulse:m})=>{const{date:O,config:K}=Xe(),z=K.hourFormat??"12h",V=tn(O,t),{y:S,x:g,width:h}=bl(e,V.startDate,V.endDate,r.startDate,r.endDate,t),{colors:E}=Jt(),M=p.useRef(null),C=R(r.startDate).isSame(R(r.endDate),"day"),H=r.eventType===Ft.Tour,B=r.eventType===Ft.Transfer,A=C&&(H||B);if(x)return i.jsxs(Fl,{style:{left:`${g}px`,top:`${S+c}px`,width:`${h}px`},children:[i.jsxs(zl,{children:[i.jsxs(Hl,{children:[i.jsx(Ne,{name:B?"transfer":"tour"}),r.title]}),i.jsxs(Bl,{children:[i.jsx(Ne,{name:"check",strokeWidth:2.6}),"flota propia"]})]}),b&&i.jsx(Wl,{children:b})]});const I=N=>{N.button===0&&(M.current={x:N.clientX,y:N.clientY},d&&a&&(N.preventDefault(),a(r,N)))},P=N=>{s&&(N.preventDefault(),s(r,{x:N.clientX,y:N.clientY}))},Z=N=>{if(M.current){const ne=Math.abs(N.clientX-M.current.x),D=Math.abs(N.clientY-M.current.y);Math.sqrt(ne*ne+D*D)<=5&&(o==null||o(r)),M.current=null}else o==null||o(r)},L={left:`${g}px`,top:`${S+c}px`,backgroundColor:`${r.bgColor??E.defaultTile}`,width:`${h}px`,color:mo(r.bgColor??"")},$=!n&&r.readiness?lt[r.readiness]:null,Y=n&&r.subcontractConfirmed===!1,Q=m?{"--pulse-delay":`${m.delayMs}ms`}:void 0,oe=m?po(m.kind,n?void 0:r.readiness):"",W=N=>m?i.jsx(Ll,{$color:oe,style:Q,children:N},`${m.key}-${r.readiness??""}-${String(r.subcontractConfirmed)}`):N,F=N=>i.jsxs(Cl,{"data-segment-id":r.segmentId,style:L,onClick:Z,onMouseDown:I,onContextMenu:P,onDragStart:ne=>ne.preventDefault(),isDraggable:d,isDragging:l,$unconfirmed:Y,$exiting:f,$highlighted:u,$dimmed:v,$leaving:k,$pulsing:!!m,children:[m&&i.jsx(Il,{$color:oe,style:Q,"aria-hidden":!0},m.key),k&&i.jsx(jl,{children:"Sub"}),N]});return F(A?i.jsxs(i.Fragment,{children:[(n||$)&&i.jsx(vo,{$sm:!0,children:W(n?i.jsx(bo,{children:"SUB"}):$&&i.jsx(xo,{$sm:!0,style:{color:$.color},children:i.jsx(Ne,{name:$.icon,strokeWidth:$.icon==="check"?2.6:2.2})}))}),i.jsxs(Yl,{$transfer:B,children:[i.jsx(Ne,{name:B?"transfer":"sun",strokeWidth:2.4}),h>=Zl&&i.jsxs(i.Fragment,{children:[i.jsx(wo,{children:Ce(r.startDate,z)}),!B&&i.jsx(wo,{$end:!0,children:Ce(r.endDate,z)})]})]})]}):i.jsxs(i.Fragment,{children:[i.jsx(vo,{children:(n||$)&&W(n?i.jsx(bo,{children:"SUB"}):$&&i.jsx(xo,{style:{color:$.color},children:i.jsx(Ne,{name:$.icon,strokeWidth:$.icon==="check"?2.6:2.2})}))}),r.bookingNumber&&i.jsx(El,{children:r.bookingNumber}),i.jsxs(kl,{children:[i.jsxs(yo,{$pad:!0,children:[i.jsx(Ml,{children:i.jsx(Ne,{name:B?"transfer":"tour"})}),i.jsx($l,{children:r.title})]}),r.subtitle&&i.jsx(yo,{children:i.jsx(Dl,{children:r.subtitle})}),r.driver&&i.jsxs(Tl,{children:[i.jsx(Ne,{name:"person"}),r.driver]})]})]}))},So=(e,r)=>{let t=0;for(const n of r)e>=n&&t++;return t*Ye},Vl=e=>({segmentId:e.segmentId,reservationId:e.reservationId,startDate:e.startDate,endDate:e.endDate,occupancy:0,title:e.title,bookingNumber:"",eventType:e.eventType}),Gl=({data:e,zoom:r,onTileClick:t,onTileContextMenu:n,onDragStart:o,isDraggable:s,draggingEventId:a,separatorRowIndices:l=[],fadingUnitIds:d,highlightedSegmentId:c,focusedUnitIds:f,leavingSegmentIds:u,ghostProject:v})=>{const k=ec(),{nodes:x,liveMap:b}=p.useMemo(()=>{const g=new Map,h=!!f&&f.length>0;let E=0;return{nodes:e.map((C,H)=>{H>0&&(E+=Math.max(e[H-1].data.length,1));const B=!!(d!=null&&d.has(C.id)),A=h&&!f.includes(C.id),I=So(E,l),P=v&&C.id===v.targetUnitId?i.jsx(Kn,{row:E,data:Vl(v),zoom:r,yOffset:I,isDragging:!1,isDraggable:!1,ghost:!0,ghostBadge:v.badge},`ghost-${C.id}`):null;if(!C.data.some(L=>L.length>0))return P?[P]:[];const Z=C.data.map((L,$)=>L.map(Y=>{const Q=a===Y.segmentId,oe=s?s(Y):!1,W=$+E,F=So(W,l);return g.set(Y.segmentId,{project:Y,absoluteRow:W,yOffset:F,isSubcontract:!!C.isSubcontract,faded:B}),i.jsx(Kn,{row:W,data:Y,zoom:r,isSubcontract:C.isSubcontract,onTileClick:t,onTileContextMenu:n,onDragStart:o,isDragging:Q,isDraggable:oe,yOffset:F,exiting:B,highlighted:c!=null&&Y.segmentId===c,dimmed:A,leaving:!!(u!=null&&u.includes(Y.segmentId)),pulse:k.get(Y.segmentId)},Y.segmentId)}));return P?[...Z,[P]]:Z}).flat(2),liveMap:g}},[e,t,n,r,o,s,a,l,d,c,f,u,v,k]),m=p.useRef(new Map),O=p.useRef([]),[K,z]=p.useState([]);p.useEffect(()=>()=>O.current.forEach(clearTimeout),[]),p.useEffect(()=>{const g=m.current;m.current=b;const h=[];if(g.forEach((C,H)=>{!b.has(H)&&!C.faded&&h.push(C)}),z(C=>{let H=C.filter(B=>!b.has(B.project.segmentId));for(const B of h)H.some(A=>A.project.segmentId===B.project.segmentId)||(H=[...H,B]);return H}),!h.length)return;const E=new Set(h.map(C=>C.project.segmentId)),M=setTimeout(()=>{z(C=>C.filter(H=>!E.has(H.project.segmentId)))},220);O.current.push(M)},[b]);const V=[];m.current!==b&&m.current.forEach((g,h)=>{!b.has(h)&&!g.faded&&!K.some(E=>E.project.segmentId===h)&&V.push(g)});const S=[...K,...V].filter(g=>!b.has(g.project.segmentId)).map(g=>i.jsx(Kn,{row:g.absoluteRow,data:g.project,zoom:r,isSubcontract:g.isSubcontract,yOffset:g.yOffset,isDragging:!1,isDraggable:!1,exiting:!0},g.project.segmentId));return i.jsx(i.Fragment,{children:[...x,...S]})};w.div`
  box-sizing: border-box;
  font-family: ${ze};
  padding: 0 0.5rem;
  height: 125px;
  position: fixed;
  top: ${({isExpanded:e})=>e?0:"-129px"};
  display: flex;
  flex-direction: column;
  background-color: white;
  z-index: 999;
`,w.div`
  width: 100%;
  margin-top: 2px;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  letter-spacing: 0.5px;
  background-color: white;
`,w.label`
  font-size: 14px;
`,w.input`
  width: 45px;
  height: 18px;
  font-size: 14px;
  border: 1px solid #0a11eb;
  border-radius: 4px;
  background-color: white;
  outline: none;
`,w.input`
  height: 18px;
  width: 18px;
`,w.button`
  width: 100%;
  font-size: 14px;
  outline: none;
  background-color: #fff;
  border: 1px solid #0a11eb;
  border-radius: 4px;
  color: #0a11eb;
  cursor: pointer;
  &:hover {
    background-color: #c9e5ff;
  }
`,w.form`
  background-color: rgba(255, 255, 255, 0.75);
`;const Ul=w.div`
  position: absolute;
  width: 240px;
  background: ${({theme:e})=>e.colors.background};
  border-radius: 8px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.12), 0 0 1px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  pointer-events: none;
  font-size: 12px;
  /* Kept mounted (opacity-driven) so the fade plays BOTH directions. */
  opacity: ${({$visible:e})=>e?1:0};
  transform: translateY(${({$visible:e})=>e?"0":"3px"});
  transition: opacity 150ms ease, transform 150ms ease;
`,Xl=w.div`
  padding: 10px 12px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.border};
`,Kl=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
`,Jl=w.span`
  font-size: 10px;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.accent};
  letter-spacing: 0.5px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ql=w.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: #dcfce7;
  color: #166534;
  font-size: 9px;
  font-weight: 600;
  padding: 2px 7px 2px 5px;
  border-radius: 10px;
  text-transform: uppercase;
  svg {
    width: 11px;
    height: 11px;
  }
`,Co=w.div`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  font-size: 11px;
  font-weight: 600;
  svg {
    width: 14px;
    height: 14px;
  }
`,Ql=w.div`
  ${St}
  font-size: 13px;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Rl=w.div`
  font-size: 11px;
  color: ${({theme:e})=>e.colors.placeholder};
  margin-top: 2px;
  overflow-wrap: anywhere;
`,ed=w.div`
  padding: 10px 12px;
`,td=w.div`
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
`,ko=w.div`
  flex: 1;
  ${({$isEnd:e})=>e&&"opacity: 0.8;"}
`,Mo=w.div`
  font-size: 9px;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
`,$o=w.div`
  display: flex;
  flex-direction: column;
  line-height: 1.4;
  font-size: 12px;
  font-weight: 500;
  color: ${({theme:e})=>e.colors.textPrimary};
`,Do=w.span`
  color: ${({theme:e})=>e.colors.textPrimary};
`,Eo=w.span`
  color: ${({theme:e})=>e.colors.accent};
  font-weight: 600;
`,nd=w.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.border};
`,rd=w.div`
  min-width: 0;
`,od=w.div`
  font-size: 9px;
  font-weight: 500;
  color: ${({theme:e})=>e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,sd=w.div`
  font-size: 11px;
  font-weight: 500;
  color: ${({theme:e})=>e.colors.textPrimary};
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
`,To=w.div`
  padding-top: 8px;
  border-top: 1px solid ${({theme:e})=>e.colors.border};
  margin-top: 8px;
`,Ht=w.div`
  margin-bottom: 6px;
  &:last-child {
    margin-bottom: 0;
  }
`,Bt=w.div`
  font-size: 9px;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.3px;
  margin-bottom: 2px;
`,Wt=w.div`
  font-size: 11px;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.4;
  background: ${({theme:e})=>e.colors.primary};
  padding: 6px 8px;
  border-radius: 4px;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 60px;
  overflow-y: auto;
`;w.div``,w.span``,w.span``,w.div``,w.div``,w.span``,w.span``,w.div``,w.div``,w.span``,w.span``,w.div``,w.div``,w.div``,w.span``,w.div``,w.div``,w.div``,w.div``,w.p``,w.span``;const id={client:"Client",startDate:"Start",endDate:"End",groupName:"Group",driver:"Driver",flightNumber:"Flight",serviceNotes:"Service Notes",reservationNotes:"Reservation Notes",salida:"Salida",destino:"Destino",regreso:"Regreso",tour:"Tour",transfer:"Transfer",oneDay:"One-day",passengers:"Pax"},ad=({tooltipData:e,visible:r=!0})=>{const{mouseCoords:t,reservationData:n}=e,o=p.useRef(null),[s,a]=p.useState("below"),l=ct(),d={...id,...l.tooltip};p.useLayoutEffect(()=>{if(!o.current||!t)return;const m=o.current,{width:O,height:K}=m.getBoundingClientRect(),z=m.parentElement;if(!z)return;const V=z.getBoundingClientRect(),S=12,g=4,h=V.height-t.y,E=V.width-t.x;let M=t.x+S,C=t.y+S,H="below";E<O+S&&(M=t.x-O-S),h<K+S&&(C=t.y-K-S,H="above"),M=Math.max(g,Math.min(M,V.width-O-g)),C=Math.max(g,Math.min(C,V.height-K-g)),a(H),m.style.left=`${M}px`,m.style.top=`${C}px`},[t]);const c=n.reservationType===Ft.Tour,f=c&&n.isOneDayEvent,u=c?f?"sun":"tour":"transfer",v=c?f?d.oneDay:d.tour:d.transfer,k=n.readiness?lt[n.readiness]:null,x=n.subcontractConfirmed===void 0?null:dl[n.subcontractConfirmed?"confirmed":"unconfirmed"],b=[...n.subcontractConfirmed?n.subcontractDetails??[]:[],n.groupName&&{label:d.groupName,value:n.groupName},n.driver&&{label:d.driver,value:n.driver},n.passengers&&{label:d.passengers,value:String(n.passengers)},n.flightNumber&&{label:d.flightNumber,value:n.flightNumber}].filter(Boolean);return i.jsxs(Ul,{ref:o,$position:s,$visible:r,children:[i.jsxs(Xl,{children:[i.jsxs(Kl,{children:[i.jsx(Jl,{children:n.bookingNumber}),i.jsxs(ql,{children:[i.jsx(Ne,{name:u,strokeWidth:2.4}),v]})]}),i.jsx(Ql,{children:n.eventName}),n.client&&i.jsx(Rl,{children:n.client}),k&&i.jsxs(Co,{style:{color:k.color},children:[i.jsx(Ne,{name:k.icon,strokeWidth:k.icon==="check"?2.6:2.2}),n.readinessNote||k.label]}),x&&i.jsxs(Co,{style:{color:x.color},children:[i.jsx(Ne,{name:x.icon,strokeWidth:x.icon==="check"?2.6:2.2}),x.label]})]}),i.jsxs(ed,{children:[i.jsxs(td,{children:[i.jsxs(ko,{children:[i.jsx(Mo,{children:d.startDate}),i.jsxs($o,{children:[i.jsx(Do,{children:n.startDate}),i.jsx(Eo,{children:n.startTime})]})]}),c&&n.endDate&&i.jsxs(ko,{$isEnd:!0,children:[i.jsx(Mo,{children:d.endDate}),i.jsxs($o,{children:[i.jsx(Do,{children:n.endDate}),i.jsx(Eo,{children:n.endTime})]})]})]}),b.length>0&&i.jsx(nd,{children:b.map((m,O)=>i.jsxs(rd,{children:[i.jsx(od,{children:m.label}),i.jsx(sd,{children:m.value})]},O))}),(n.departureAddress||n.destinationAddress||n.returnAddress)&&i.jsxs(To,{children:[n.departureAddress&&i.jsxs(Ht,{children:[i.jsx(Bt,{children:d.salida}),i.jsx(Wt,{children:n.departureAddress})]}),n.destinationAddress&&i.jsxs(Ht,{children:[i.jsx(Bt,{children:d.destino}),i.jsx(Wt,{children:n.destinationAddress})]}),n.returnAddress&&i.jsxs(Ht,{children:[i.jsx(Bt,{children:d.regreso}),i.jsx(Wt,{children:n.returnAddress})]})]}),(n.serviceNotes||n.reservationNotes)&&i.jsxs(To,{children:[n.serviceNotes&&i.jsxs(Ht,{children:[i.jsx(Bt,{children:d.serviceNotes}),i.jsx(Wt,{children:n.serviceNotes})]}),n.reservationNotes&&i.jsxs(Ht,{children:[i.jsx(Bt,{children:d.reservationNotes}),i.jsx(Wt,{children:n.reservationNotes})]})]})]})]})};w.div`
  display: flex;
  align-items: center;
  cursor: pointer;
  width: 60px;
  height: 26px;
  background-color: ${({theme:e})=>e.colors.secondary};
  border-radius: 30px;
  position: relative;
  transition: background-color 0.3s ease;
`,w.div`
  width: 20px;
  height: 20px;
  background-color: ${({theme:e})=>e.colors.button};
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: ${({theme:e})=>e.mode==="light"?"4px":"34px"};
  transition: left 0.3s ease;
`,w.div`
  position: absolute;
  top: 5px;
  left: ${({theme:e})=>e.mode==="light"?"38px":"4px"};
  transition: left 0.3s ease;
`;const cd=w.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
`,ld=w.div`
  position: absolute;
  height: ${Rt}px;
  border-radius: 4px;
  opacity: 0.8;
  pointer-events: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(0, 0, 0, 0.2);
  cursor: grabbing;
  transition: ${({$isAnimating:e})=>e?"transform 300ms cubic-bezier(0.4, 0.0, 0.2, 1)":"none"};

  ${({$isAnimating:e,$animateToX:r,$animateToY:t})=>e&&r!==void 0&&t!==void 0?`transform: translate3d(${r}px, ${t}px, 0);`:""}
`,dd=w.div`
  margin: 10px 16px;
  position: relative;
  display: flex;
  font-size: 10px;
  letter-spacing: 0.5px;
  line-height: 12px;
`,_o=w.p`
  ${St}
  ${gt}
  display: inline;
  font-weight: ${({$bold:e})=>e?"600":"400"};
  &:first-child {
    &::after {
      content: "|";
      margin: 0 3px;
    }
  }
`,ud=w.p`
  ${St}
  ${gt}
`,fd=w.div`
  position: sticky;
  left: ${Oe+16}px;
  overflow: hidden;
`,hd=w.div`
  position: absolute;
  height: ${Rt}px;
  border-radius: 4px;
  border: 3px dashed ${({$isValid:e,$hasConflict:r})=>e?r?"#F44336":"#4CAF50":"#757575"};
  background-color: ${({$isValid:e,$hasConflict:r})=>e?r?"rgba(244, 67, 54, 0.4)":"rgba(76, 175, 80, 0.4)":"rgba(117, 117, 117, 0.4)"};
  pointer-events: none;
`,pd=w.div`
  position: absolute;
  top: -24px;
  left: 0;
  padding: 4px 8px;
  background-color: ${({$isValid:e,$hasConflict:r})=>e?r?"#F44336":"#4CAF50":"#757575"};
  color: white;
  font-size: 10px;
  font-weight: 600;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
`,gd=w.div`
  position: absolute;
  left: 0;
  width: 100%;
  background-color: ${({$isValid:e=!0,$hasConflict:r})=>e?r?"rgba(244, 67, 54, 0.4)":"rgba(76, 175, 80, 0.4)":"rgba(117, 117, 117, 0.4)"};
  pointer-events: none;
`,md=w.div`
  position: absolute;
  left: 0;
  width: 100%;
  background-color: rgba(117, 117, 117, 0.5);
  pointer-events: none;
  z-index: 999;
`,yd=w.div`
  position: absolute;
  width: 6px;
  background-color: ${({$isValid:e,$hasConflict:r})=>e?r?"#F44336":"#4CAF50":"#757575"};
  pointer-events: none;
  border-radius: 3px;
  box-shadow: 0 0 16px ${({$isValid:e,$hasConflict:r})=>e?r?"rgba(244, 67, 54, 0.8)":"rgba(76, 175, 80, 0.8)":"rgba(117, 117, 117, 0.8)"};
`,Po=w.div`
  position: absolute;
  background-color: #fff;
  border: 2px solid #F44336;
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  pointer-events: none;
  z-index: 1001;
  min-width: 280px;
  max-width: 400px;
  font-size: 12px;
  line-height: 1.5;
`,Ao=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-weight: 600;
  color: #F44336;
  font-size: 13px;
`,Oo=w.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #F44336;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
`,Io=w.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Jn=w.div`
  padding: 10px 12px;
  background-color: #FFF3E0;
  border-left: 4px solid #FF9800;
  border-radius: 4px;
`,qn=w.div`
  font-weight: 600;
  color: #E65100;
  margin-bottom: 6px;
  font-size: 12px;
`,Tt=w.div`
  color: #555;
  font-size: 11px;
  margin-top: 4px;
  padding: 3px 6px;
  background-color: rgba(255, 255, 255, 0.6);
  border-radius: 3px;
  font-weight: 500;
`,Lo=w.div`
  color: #D84315;
  font-weight: 700;
  margin-top: 8px;
  font-size: 12px;
  background-color: #FFE0B2;
  padding: 6px 10px;
  border-radius: 4px;
  border: 2px solid #FF9800;
`,vd=({draggedEvent:e,ghostPosition:r,ghostDimensions:t,dropTarget:n,isValidDrop:o,dragState:s,data:a,resourceOnly:l,separatorRowIndices:d=[]})=>{const c=ct(),{config:f}=Xe(),u=f.hourFormat??"12h",v=g=>{let h=0;for(const E of d)E<=g&&h++;return g*he+h*Ye},[k,x]=p.useState(null),[b,m]=p.useState(0),O=p.useCallback((g=400,h=300)=>{const M=t.width,C=48,H=document.getElementById("react-scheduler");if(!H)return{x:r.x+M+16,y:r.y};const B=H.scrollLeft,A=H.scrollTop,I=H.clientWidth,P=H.clientHeight,Z=r.x-B,L=r.y-A,$={left:Oe+16,right:I-16,top:16,bottom:P-16},Y=$.right-(Z+M),Q=Z-$.left,oe=$.bottom-(L+C),W=L-$.top;let F,N;return Y>=g+16?F=Z+M+16:Q>=g+16?F=Z-g-16:Y>=Q?(F=Z+M+16,F+g>$.right&&(F=$.right-g)):(F=Z-g-16,F<$.left&&(F=$.left)),oe>=h+16?N=L+C+16:W>=h+16?N=L-h-16:oe>=W?(N=L+C+16,N+h>$.bottom&&(N=$.bottom-h)):(N=L-h-16,N<$.top&&(N=$.top)),F=Math.max($.left,Math.min(F,$.right-g)),N=Math.max($.top,Math.min(N,$.bottom-h)),{x:F+B,y:N+A}},[r.x,r.y,t.width]);p.useEffect(()=>{s==="dragging"&&e&&b===0?m(r.x):s==="idle"&&m(0)},[s,e,r.x,b]),p.useEffect(()=>{x(s==="animating"&&e?{x:0,y:0}:null)},[s,e]);const K=p.useMemo(()=>{if(!e||!e.totalPassengers||s==="idle"||s==="potential")return[];const g=[];let h=0;for(const E of a){const M=Math.max(E.data.length,1);if(E.capacity!==void 0&&e.totalPassengers>E.capacity)for(let C=0;C<M;C++)g.push(h+C);h+=M}return g},[e,a,s]);if(!e||s==="idle"||s==="potential")return null;const z=s==="animating",V=mo(e.bgColor??""),S=()=>{if(!n)return"";const g=`${R(n.startDate).format("MMM D")}, ${Ce(n.startDate,u)}`,h=Ce(n.endDate,u);return`${g} - ${h}`};return i.jsxs(cd,{children:[K.map(g=>i.jsx(md,{style:{top:`${v(g)}px`,height:`${he}px`}},g)),n&&s==="dragging"&&i.jsx(gd,{$isValid:o,$hasConflict:n.hasConflict,style:{top:`${v(n.resourceIndex)}px`,height:`${he}px`}}),n&&s==="dragging"&&!l&&i.jsxs(i.Fragment,{children:[i.jsx(hd,{$isValid:o,$hasConflict:n.hasConflict,style:{left:`${r.x}px`,top:`${v(n.resourceIndex)+(he-48)/2}px`,width:`${t.width}px`}}),i.jsx(pd,{$isValid:o,$hasConflict:n.hasConflict,style:{left:`${r.x}px`,top:`${v(n.resourceIndex)+(he-48)/2}px`},children:S()})]}),n&&s==="dragging"&&l&&i.jsx(yd,{$isValid:o,$hasConflict:n.hasConflict,style:{left:"0px",top:`${v(n.resourceIndex)}px`,height:`${he}px`}}),n&&o&&n.hasConflict&&n.conflicts&&n.conflicts.length>0&&s==="dragging"&&(()=>{const g=O(400,300);return i.jsxs(Po,{style:{left:`${g.x}px`,top:`${g.y}px`},children:[i.jsxs(Ao,{children:[i.jsx(Oo,{children:"!"}),n.conflicts.length," ",n.conflicts.length>1?c.conflicts.detectedPlural:c.conflicts.detected," ",c.conflicts.detectedSuffix]}),i.jsx(Io,{children:n.conflicts.map((h,E)=>{const M=R(n.startDate).format("YYYY-MM-DD"),C=R(n.endDate).format("YYYY-MM-DD"),H=R(h.event.startDate).format("YYYY-MM-DD"),B=R(h.event.endDate).format("YYYY-MM-DD"),A=R(h.conflictStart).format("YYYY-MM-DD"),I=R(h.conflictEnd).format("YYYY-MM-DD"),P=M!==C,Z=H!==B,L=A!==I,$=P?`${R(n.startDate).format("MMM D")}, ${Ce(n.startDate,u)}`:Ce(n.startDate,u),Y=P?`${R(n.endDate).format("MMM D")}, ${Ce(n.endDate,u)}`:Ce(n.endDate,u),Q=Z?`${R(h.event.startDate).format("MMM D")}, ${Ce(h.event.startDate,u)}`:Ce(h.event.startDate,u),oe=Z?`${R(h.event.endDate).format("MMM D")}, ${Ce(h.event.endDate,u)}`:Ce(h.event.endDate,u),W=L?`${R(h.conflictStart).format("MMM D")}, ${Ce(h.conflictStart,u)}`:Ce(h.conflictStart,u),F=L?`${R(h.conflictEnd).format("MMM D")}, ${Ce(h.conflictEnd,u)}`:Ce(h.conflictEnd,u),N=L?"":R(h.conflictStart).format("MMM D"),ne=n.startDate.getTime(),D=n.endDate.getTime(),U=h.event.startDate.getTime(),T=h.event.endDate.getTime(),ee=ne>=U&&ne<T,G=D>U&&D<=T,j=ne<=U&&D>=T,y=U<=ne&&T>=D;let X=!1,_=!1,q=!1,te=!1,J="";return j||y?(X=!0,_=!0,q=!0,te=!0,J=`⚠️ ${c.conflicts.changeBoth}`):ee&&G?(X=!0,_=!0,q=!0,te=!0,J=`⚠️ ${c.conflicts.changeBoth}`):ee?(X=!0,te=!0,J=`⚠️ ${c.conflicts.changeStart}`):G&&(_=!0,q=!0,J=`⚠️ ${c.conflicts.changeEnd}`),i.jsxs(Jn,{children:[i.jsxs(qn,{children:[c.conflicts.conflictsWith,": ",h.event.title,h.event.subtitle&&` - ${h.event.subtitle}`]}),i.jsxs(Tt,{children:[i.jsx("strong",{children:e.title})," ",c.conflicts.movingTo,":"," ",X?i.jsx("span",{style:{color:"#D32F2F",fontWeight:700},children:$}):$," ",c.conflicts.to," ",_?i.jsx("span",{style:{color:"#D32F2F",fontWeight:700},children:Y}):Y]}),i.jsxs(Tt,{children:[i.jsx("strong",{children:h.event.title})," ",c.conflicts.currentlyAt,":"," ",q?i.jsx("span",{style:{color:"#D32F2F",fontWeight:700},children:Q}):Q," ",c.conflicts.to," ",te?i.jsx("span",{style:{color:"#D32F2F",fontWeight:700},children:oe}):oe]}),i.jsxs(Lo,{children:[c.conflicts.conflictTime,": ",N&&`${N}, `,W," - ",F]}),J&&i.jsx(Tt,{style:{backgroundColor:"#FFEBEE",color:"#C62828",fontWeight:600,marginTop:"6px",border:"1px solid #EF5350"},children:J})]},E)})})]})})(),n&&o&&!n.hasConflict&&n.nearbyEvents&&n.nearbyEvents.length>0&&s==="dragging"&&(()=>{const g=O(400,400);return i.jsxs(Po,{style:{left:`${g.x}px`,top:`${g.y}px`,borderColor:"#4CAF50"},children:[i.jsxs(Ao,{style:{color:"#2E7D32"},children:[i.jsx(Oo,{style:{backgroundColor:"#4CAF50"},children:"✓"}),n.nearbyEvents.length," ",n.nearbyEvents.length>1?c.conflicts.nearbyEvents:c.conflicts.nearbyEvent]}),i.jsxs(Io,{children:[(()=>{const h=n.nearbyEvents.some(H=>H.position==="before"),E=n.nearbyEvents.some(H=>H.position==="after"),M=Ce(n.startDate,u),C=Ce(n.endDate,u);return i.jsxs(Jn,{style:{backgroundColor:"#F1F8E9",borderLeftColor:"#8BC34A"},children:[i.jsxs(qn,{style:{color:"#33691E"},children:[c.conflicts.yourEvent,": ",e.title,e.subtitle&&` - ${e.subtitle}`]}),i.jsxs(Tt,{style:{fontWeight:600},children:[R(n.startDate).format("MMM D"),":"," ",h?i.jsx("span",{style:{color:"#2E7D32",fontWeight:700},children:M}):M," ",c.conflicts.to," ",E?i.jsx("span",{style:{color:"#2E7D32",fontWeight:700},children:C}):C]}),i.jsx(Tt,{style:{backgroundColor:"#DCEDC8",marginTop:"4px",fontSize:"10px",color:"#558B2F"},children:c.conflicts.sameDay})]})})(),n.nearbyEvents.map((h,E)=>{const M=R(h.event.startDate).format("YYYY-MM-DD"),C=R(h.event.endDate).format("YYYY-MM-DD"),H=M!==C,B=H?`${R(h.event.startDate).format("MMM D")}, ${Ce(h.event.startDate,u)}`:Ce(h.event.startDate,u),A=H?`${R(h.event.endDate).format("MMM D")}, ${Ce(h.event.endDate,u)}`:Ce(h.event.endDate,u),I=R(h.event.startDate).format("MMM D"),P=Math.floor(h.timeGap/(1e3*60*60)),Z=Math.floor(h.timeGap%(1e3*60*60)/(1e3*60)),L=P>0?`${P}h ${Z}m`:`${Z}m`,$=h.position==="after",Y=h.position==="before";return i.jsxs(Jn,{style:{backgroundColor:"#E8F5E9",borderLeftColor:"#4CAF50"},children:[i.jsxs(qn,{style:{color:"#1B5E20"},children:[h.event.title,h.event.subtitle&&` - ${h.event.subtitle}`]}),i.jsxs(Tt,{children:[!H&&`${I}: `,$?i.jsx("span",{style:{color:"#2E7D32",fontWeight:700},children:B}):B," ",c.conflicts.to," ",Y?i.jsx("span",{style:{color:"#2E7D32",fontWeight:700},children:A}):A]}),i.jsxs(Lo,{style:{backgroundColor:"#C8E6C9",borderColor:"#4CAF50",color:"#1B5E20"},children:[L," ",h.position==="before"?c.conflicts.before:c.conflicts.after]})]},E)})]})]})})(),i.jsx(ld,{$isAnimating:z,$animateToX:k==null?void 0:k.x,$animateToY:k==null?void 0:k.y,style:{left:z?`${(k==null?void 0:k.x)??0}px`:"0",top:z?`${(k==null?void 0:k.y)??0}px`:"0",transform:z?void 0:`translate3d(${l?b:r.x}px, ${r.y}px, 0)`,backgroundColor:e.bgColor??"rgb(114, 141, 226)",width:`${t.width}px`,color:V},children:i.jsx(dd,{children:i.jsxs(fd,{children:[i.jsx(_o,{$bold:!0,children:e.title}),e.subtitle&&i.jsx(_o,{children:e.subtitle}),e.description&&i.jsx(ud,{children:e.description})]})})})]})},xd=Fe`
  0% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4);
  }
  70% {
    box-shadow: 0 0 0 6px rgba(34, 197, 94, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
  }
`,bd=w.div`
  position: absolute;
  background: linear-gradient(
    135deg,
    rgba(34, 197, 94, 0.25) 0%,
    rgba(34, 197, 94, 0.15) 100%
  );
  border: 2px solid #22c55e;
  border-radius: 6px;
  pointer-events: none;
  z-index: 10;
  box-sizing: border-box;
  animation: ${xd} 1.5s ease-in-out infinite;
  backdrop-filter: blur(1px);

  &::before {
    content: "+";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 24px;
    font-weight: 600;
    color: #16a34a;
    opacity: 0.8;
  }
`,wd=({selectionBox:e,isSelecting:r})=>!e||!r?null:i.jsx(bd,{style:{left:e.x,top:e.y,width:e.width,height:e.height}}),Sd=Fe`
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Cd=w.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: ${({$hasConflicts:e})=>e?"linear-gradient(to right, rgba(245, 158, 11, 0.95), rgba(245, 158, 11, 0.9))":"linear-gradient(to right, rgba(34, 197, 94, 0.95), rgba(34, 197, 94, 0.9))"};
  border-bottom: 2px solid ${({$hasConflicts:e})=>e?"#d97706":"#16a34a"};
  padding: 10px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  z-index: 9999;
  animation: ${Sd} 0.2s ease-out;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`,kd=w.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`,Md=w.span`
  font-weight: 600;
  font-size: 14px;
  color: white;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: "${({$hasConflicts:e})=>e?"!":"✓"}";
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    background: white;
    color: ${({$hasConflicts:e})=>e?"#f59e0b":"#22c55e"};
    border-radius: 50%;
    font-size: 12px;
    font-weight: bold;
  }
`,$d=w.span`
  font-size: 13px;
  font-weight: 500;
  color: white;
  background: rgba(0, 0, 0, 0.2);
  padding: 4px 10px;
  border-radius: 4px;
`,Dd=w.span`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
`;w.div`
  display: none;
`,w.div`
  display: none;
`,w.button`
  display: none;
`;const Ed=w.div`
  display: flex;
  gap: 8px;
`,Yo=w.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;

  ${({variant:e,$hasConflicts:r})=>e==="primary"?`
    background: white;
    color: ${r?"#b45309":"#15803d"};
    border: none;
    
    &:hover {
      background: ${r?"#fef3c7":"#f0fdf4"};
    }
  `:`
    background: transparent;
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.5);
    
    &:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: white;
    }
  `}
`,Td=({selections:e,onConfirm:r,onClear:t})=>{var x;const o=ct().multiSelect,s=p.useMemo(()=>e.filter(b=>b.hasConflict).length,[e]),a=e.length===1?(o==null?void 0:o.selectionPending)||"selection pending":(o==null?void 0:o.selectionsPending)||"selection(s) pending",l=`${(o==null?void 0:o.clickToRemove)||"Click × on selections to remove"} • ${(o==null?void 0:o.pressEscToClear)||"Press Esc to clear all"}`,d=(o==null?void 0:o.clearAll)||"Clear All",c=e.length===1?(o==null?void 0:o.confirmSelection)||"Confirm Selection":(o==null?void 0:o.confirmSelections)||"Confirm Selections",f=e.length===1?(o==null?void 0:o.confirmWithConflict)||"Confirm with Conflict":(o==null?void 0:o.confirmWithConflicts)||"Confirm with Conflicts",u=s===1?(o==null?void 0:o.conflictWarning)||"1 selection has conflicts":((x=o==null?void 0:o.conflictsWarning)==null?void 0:x.replace("{count}",String(s)))||`${s} selections have conflicts`;if(e.length===0)return null;const v=s>0,k=i.jsxs(Cd,{$hasConflicts:v,"data-multi-select-ui":!0,children:[i.jsxs(kd,{children:[i.jsxs(Md,{$hasConflicts:v,children:[e.length," ",a]}),v&&i.jsxs($d,{children:["⚠️ ",u]}),i.jsx(Dd,{children:l})]}),i.jsxs(Ed,{children:[i.jsxs(Yo,{variant:"secondary",onClick:t,children:["✕ ",d]}),i.jsx(Yo,{variant:"primary",$hasConflicts:v,onClick:r,children:v?`⚠️ ${f}`:`✓ ${c}`})]})]});return zo.createPortal(k,document.body)},_d=Fe`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Pd=w.div`
  position: absolute;
  background: ${({$hasConflict:e,$isDragging:r})=>r?e?"rgba(245, 158, 11, 0.4)":"rgba(34, 197, 94, 0.4)":e?"rgba(245, 158, 11, 0.2)":"rgba(34, 197, 94, 0.2)"};
  border: 2px solid ${({$hasConflict:e})=>e?"#f59e0b":"#22c55e"};
  border-radius: 4px;
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  box-sizing: border-box;
  animation: ${_d} 0.2s ease-out;
  z-index: ${({$isDragging:e})=>e?100:5};
  cursor: ${({$isDragging:e})=>e?"grabbing":"grab"};
  user-select: none;
  transition: ${({$isDragging:e})=>e?"none":"background 0.15s ease"};
  box-shadow: ${({$isDragging:e})=>e?"0 4px 12px rgba(0, 0, 0, 0.15)":"none"};

  &:hover {
    background: ${({$hasConflict:e})=>e?"rgba(245, 158, 11, 0.3)":"rgba(34, 197, 94, 0.3)"};
  }

  ${({$hasConflict:e})=>e&&ht`
      border-style: dashed;
    `}
`,Ad=w.span`
  font-size: 11px;
  font-weight: 500;
  color: ${({$hasConflict:e})=>e?"#b45309":"#15803d"};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
`,Od=w.span`
  font-size: 12px;
  margin-right: 4px;
  flex-shrink: 0;
  cursor: help;
`,Id=w.button`
  background: rgba(220, 38, 38, 0.1);
  border: none;
  color: #dc2626;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
  padding: 2px 6px;
  border-radius: 4px;
  opacity: 0.7;
  flex-shrink: 0;
  margin-left: 4px;

  &:hover {
    opacity: 1;
    background: rgba(220, 38, 38, 0.2);
  }
`,Ld=({selections:e,data:r,zoom:t,startDate:n,onRemove:o,onUpdate:s,separatorRowIndices:a=[]})=>{const[l,d]=p.useState(null),[c,f]=p.useState({x:0,y:0}),u=p.useRef(null),v=p.useMemo(()=>{switch(t){case 0:return je*7;case 1:return Me;case 2:return Ae;default:return Me}},[t]),k=p.useMemo(()=>Se().year(n.year).month(n.month).date(n.dayOfMonth).hour(n.hour).minute(0).second(0).millisecond(0),[n]),x=p.useMemo(()=>e.map((g,h)=>{let E=0,M=!1;for(const $ of r){if($.id===g.resourceId){M=!0;break}E+=Math.max($.data.length,1)}if(!M)return null;const C=R(g.startDate),H=R(g.endDate);let B,A;switch(t){case 0:B=Math.floor(C.diff(k,"days")/7),A=Math.max(1,Math.ceil(H.diff(C,"days")/7)+1);break;case 1:B=C.diff(k,"days"),A=Math.max(1,H.diff(C,"days")+1);break;case 2:B=C.diff(k,"hours"),A=Math.max(1,H.diff(C,"hours")+1);break;default:B=0,A=1}const I=B*v;let P=0;for(const $ of a)$<=E&&P++;const Z=E*he+P*Ye,L=A*v;return{index:h,selection:g,x:I,y:Z,width:L,height:he}}),[e,r,t,k,v]),b=(g,h)=>{const E=R(g).format("MMM D"),M=R(h).format("MMM D");return E===M?E:`${E} - ${M}`},m=g=>!g.hasConflict||!g.conflicts?"":`⚠️ Conflicts with:
${g.conflicts.map(E=>{const M=(E.overlapDuration/36e5).toFixed(1);return`• ${E.event.title} (${M}h overlap)`}).join(`
`)}`,O=p.useCallback(g=>{let h=0;for(const E of r){const M=Math.max(E.data.length,1);if(g>=h*he&&g<(h+M)*he)return{resourceId:E.id,resourceLabel:E.label};h+=M}return null},[r]),K=p.useCallback(g=>{const h=Math.floor(g/v);switch(t){case 0:return k.add(h*7,"days").toDate();case 1:return k.add(h,"days").toDate();case 2:return k.add(h,"hours").toDate();default:return k.toDate()}},[t,k,v]),z=p.useCallback((g,h)=>{!s||(g.preventDefault(),g.stopPropagation(),!x[h])||(u.current={x:g.clientX,y:g.clientY},d(h),f({x:0,y:0}))},[s,x]),V=p.useCallback(g=>{if(l===null||!u.current)return;const h=g.clientX-u.current.x,E=g.clientY-u.current.y,M=Math.round(h/v)*v,C=Math.round(E/he)*he;f({x:M,y:C})},[l,v]),S=p.useCallback(()=>{if(l===null||!s){d(null),f({x:0,y:0}),u.current=null;return}const g=x[l];if(!g){d(null),f({x:0,y:0}),u.current=null;return}const h=g.x+c.x,E=g.y+c.y,M=O(E+he/2);if(!M){d(null),f({x:0,y:0}),u.current=null;return}const C=K(h),H=e[l],B=H.endDate.getTime()-H.startDate.getTime(),A=new Date(C.getTime()+B);s(l,{startDate:C,endDate:A,resourceId:M.resourceId,resourceLabel:M.resourceLabel}),d(null),f({x:0,y:0}),u.current=null},[l,c,x,e,s,O,K]);return p.useEffect(()=>{if(l!==null)return document.addEventListener("mousemove",V),document.addEventListener("mouseup",S),()=>{document.removeEventListener("mousemove",V),document.removeEventListener("mouseup",S)}},[l,V,S]),i.jsx(i.Fragment,{children:x.map(g=>{if(!g)return null;const h=g.selection.hasConflict||!1,E=l===g.index,M=E?g.x+c.x:g.x,C=E?g.y+c.y:g.y;return i.jsxs(Pd,{$hasConflict:h,$isDragging:E,style:{left:M,top:C,width:g.width,height:g.height},"data-multi-select-ui":!0,onMouseDown:H=>z(H,g.index),children:[h&&i.jsx(Od,{title:m(g.selection),children:"⚠️"}),i.jsx(Ad,{$hasConflict:h,children:b(g.selection.startDate,g.selection.endDate)}),i.jsx(Id,{onClick:H=>{H.stopPropagation(),o(g.index)},onMouseDown:H=>H.stopPropagation(),title:h?"Remove conflicting selection":"Remove selection",children:"×"})]},g.index)})})},No=(e,r,t,n)=>{if(r===2)return null;const o=r===0?je*7:Me,s=Se().year(t.year).month(t.month).date(t.dayOfMonth).startOf("day"),a=e.startOf("day"),l=r===0?a.startOf("week").diff(s.startOf("week"),"week"):a.diff(s,"days");return l<0||l>=n?null:{x:l*o,width:o}},Yd=w.div`
  position: absolute;
  top: 0;
  bottom: 0;
  pointer-events: none;
  background: ${({theme:e})=>e.colors.today}12;
`,Nd=({zoom:e,startDate:r})=>{const{cols:t}=Xe(),n=p.useMemo(()=>No(Se(),e,r,t),[e,r,t]);return n?i.jsx(Yd,{style:{left:`${n.x}px`,width:`${n.width}px`},"aria-hidden":!0}):null},Fd="#2f6fed",zd=w.div`
  position: absolute;
  top: 0;
  bottom: 0;
  pointer-events: none;
  background: ${Fd}1c;
`,Hd=({zoom:e,startDate:r})=>{const{cols:t,jumpDate:n}=Xe(),o=p.useMemo(()=>!n||n.isSame(Se(),"day")?null:No(n,e,r,t),[n,e,r,t]);return o?i.jsx(zd,{style:{left:`${o.x}px`,width:`${o.width}px`},"aria-hidden":!0}):null},y1="";Te.READINESS=lt,Te.Scheduler=dc,Te.TileIcon=Ne,Te.tilePulseColor=po,Object.defineProperty(Te,Symbol.toStringTag,{value:"Module"})});
