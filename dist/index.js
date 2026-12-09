var Ko = Object.defineProperty;
var Jo = (e, r, t) => r in e ? Ko(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var ur = (e, r, t) => (Jo(e, typeof r != "symbol" ? r + "" : r, t), t);
import { jsx as h, jsxs as z, Fragment as Ie } from "react/jsx-runtime";
import * as re from "react";
import bt, { useRef as ue, useContext as lt, useMemo as ke, useLayoutEffect as pn, useDebugValue as fr, createElement as qo, createContext as Qn, useState as he, useCallback as ae, useEffect as ge, forwardRef as er, useImperativeHandle as ho } from "react";
import { createPortal as Qo } from "react-dom";
var Le = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Gt = {}, es = {
  get exports() {
    return Gt;
  },
  set exports(e) {
    Gt = e;
  }
}, Se = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hr;
function ts() {
  if (hr)
    return Se;
  hr = 1;
  var e = Symbol.for("react.element"), r = Symbol.for("react.portal"), t = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), s = Symbol.for("react.provider"), i = Symbol.for("react.context"), c = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), a = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), C = Symbol.for("react.offscreen"), v;
  v = Symbol.for("react.module.reference");
  function x(m) {
    if (typeof m == "object" && m !== null) {
      var A = m.$$typeof;
      switch (A) {
        case e:
          switch (m = m.type, m) {
            case t:
            case o:
            case n:
            case a:
            case u:
              return m;
            default:
              switch (m = m && m.$$typeof, m) {
                case c:
                case i:
                case l:
                case y:
                case d:
                case s:
                  return m;
                default:
                  return A;
              }
          }
        case r:
          return A;
      }
    }
  }
  return Se.ContextConsumer = i, Se.ContextProvider = s, Se.Element = e, Se.ForwardRef = l, Se.Fragment = t, Se.Lazy = y, Se.Memo = d, Se.Portal = r, Se.Profiler = o, Se.StrictMode = n, Se.Suspense = a, Se.SuspenseList = u, Se.isAsyncMode = function() {
    return !1;
  }, Se.isConcurrentMode = function() {
    return !1;
  }, Se.isContextConsumer = function(m) {
    return x(m) === i;
  }, Se.isContextProvider = function(m) {
    return x(m) === s;
  }, Se.isElement = function(m) {
    return typeof m == "object" && m !== null && m.$$typeof === e;
  }, Se.isForwardRef = function(m) {
    return x(m) === l;
  }, Se.isFragment = function(m) {
    return x(m) === t;
  }, Se.isLazy = function(m) {
    return x(m) === y;
  }, Se.isMemo = function(m) {
    return x(m) === d;
  }, Se.isPortal = function(m) {
    return x(m) === r;
  }, Se.isProfiler = function(m) {
    return x(m) === o;
  }, Se.isStrictMode = function(m) {
    return x(m) === n;
  }, Se.isSuspense = function(m) {
    return x(m) === a;
  }, Se.isSuspenseList = function(m) {
    return x(m) === u;
  }, Se.isValidElementType = function(m) {
    return typeof m == "string" || typeof m == "function" || m === t || m === o || m === n || m === a || m === u || m === C || typeof m == "object" && m !== null && (m.$$typeof === y || m.$$typeof === d || m.$$typeof === s || m.$$typeof === i || m.$$typeof === l || m.$$typeof === v || m.getModuleId !== void 0);
  }, Se.typeOf = x, Se;
}
var Ce = {};
/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pr;
function ns() {
  return pr || (pr = 1, process.env.NODE_ENV !== "production" && function() {
    var e = Symbol.for("react.element"), r = Symbol.for("react.portal"), t = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), s = Symbol.for("react.provider"), i = Symbol.for("react.context"), c = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), a = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), C = Symbol.for("react.offscreen"), v = !1, x = !1, m = !1, A = !1, X = !1, N;
    N = Symbol.for("react.module.reference");
    function Z(_) {
      return !!(typeof _ == "string" || typeof _ == "function" || _ === t || _ === o || X || _ === n || _ === a || _ === u || A || _ === C || v || x || m || typeof _ == "object" && _ !== null && (_.$$typeof === y || _.$$typeof === d || _.$$typeof === s || _.$$typeof === i || _.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      _.$$typeof === N || _.getModuleId !== void 0));
    }
    function w(_) {
      if (typeof _ == "object" && _ !== null) {
        var J = _.$$typeof;
        switch (J) {
          case e:
            var te = _.type;
            switch (te) {
              case t:
              case o:
              case n:
              case a:
              case u:
                return te;
              default:
                var K = te && te.$$typeof;
                switch (K) {
                  case c:
                  case i:
                  case l:
                  case y:
                  case d:
                  case s:
                    return K;
                  default:
                    return J;
                }
            }
          case r:
            return J;
        }
      }
    }
    var p = i, f = s, D = e, $ = l, S = t, F = y, H = d, P = r, O = o, T = n, j = a, I = u, M = !1, Y = !1;
    function q(_) {
      return M || (M = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function oe(_) {
      return Y || (Y = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function B(_) {
      return w(_) === i;
    }
    function R(_) {
      return w(_) === s;
    }
    function L(_) {
      return typeof _ == "object" && _ !== null && _.$$typeof === e;
    }
    function ne(_) {
      return w(_) === l;
    }
    function k(_) {
      return w(_) === t;
    }
    function G(_) {
      return w(_) === y;
    }
    function E(_) {
      return w(_) === d;
    }
    function ee(_) {
      return w(_) === r;
    }
    function V(_) {
      return w(_) === o;
    }
    function W(_) {
      return w(_) === n;
    }
    function g(_) {
      return w(_) === a;
    }
    function U(_) {
      return w(_) === u;
    }
    Ce.ContextConsumer = p, Ce.ContextProvider = f, Ce.Element = D, Ce.ForwardRef = $, Ce.Fragment = S, Ce.Lazy = F, Ce.Memo = H, Ce.Portal = P, Ce.Profiler = O, Ce.StrictMode = T, Ce.Suspense = j, Ce.SuspenseList = I, Ce.isAsyncMode = q, Ce.isConcurrentMode = oe, Ce.isContextConsumer = B, Ce.isContextProvider = R, Ce.isElement = L, Ce.isForwardRef = ne, Ce.isFragment = k, Ce.isLazy = G, Ce.isMemo = E, Ce.isPortal = ee, Ce.isProfiler = V, Ce.isStrictMode = W, Ce.isSuspense = g, Ce.isSuspenseList = U, Ce.isValidElementType = Z, Ce.typeOf = w;
  }()), Ce;
}
(function(e) {
  process.env.NODE_ENV === "production" ? e.exports = ts() : e.exports = ns();
})(es);
function rs(e) {
  function r(B, R, L, ne, k) {
    for (var G = 0, E = 0, ee = 0, V = 0, W, g, U = 0, _ = 0, J, te = J = W = 0, K = 0, ce = 0, me = 0, le = 0, ve = L.length, De = ve - 1, be, se = "", pe = "", Ne = "", Ue = "", Fe; K < ve; ) {
      if (g = L.charCodeAt(K), K === De && E + V + ee + G !== 0 && (E !== 0 && (g = E === 47 ? 10 : 47), V = ee = G = 0, ve++, De++), E + V + ee + G === 0) {
        if (K === De && (0 < ce && (se = se.replace(y, "")), 0 < se.trim().length)) {
          switch (g) {
            case 32:
            case 9:
            case 59:
            case 13:
            case 10:
              break;
            default:
              se += L.charAt(K);
          }
          g = 59;
        }
        switch (g) {
          case 123:
            for (se = se.trim(), W = se.charCodeAt(0), J = 1, le = ++K; K < ve; ) {
              switch (g = L.charCodeAt(K)) {
                case 123:
                  J++;
                  break;
                case 125:
                  J--;
                  break;
                case 47:
                  switch (g = L.charCodeAt(K + 1)) {
                    case 42:
                    case 47:
                      e: {
                        for (te = K + 1; te < De; ++te)
                          switch (L.charCodeAt(te)) {
                            case 47:
                              if (g === 42 && L.charCodeAt(te - 1) === 42 && K + 2 !== te) {
                                K = te + 1;
                                break e;
                              }
                              break;
                            case 10:
                              if (g === 47) {
                                K = te + 1;
                                break e;
                              }
                          }
                        K = te;
                      }
                  }
                  break;
                case 91:
                  g++;
                case 40:
                  g++;
                case 34:
                case 39:
                  for (; K++ < De && L.charCodeAt(K) !== g; )
                    ;
              }
              if (J === 0)
                break;
              K++;
            }
            switch (J = L.substring(le, K), W === 0 && (W = (se = se.replace(d, "").trim()).charCodeAt(0)), W) {
              case 64:
                switch (0 < ce && (se = se.replace(y, "")), g = se.charCodeAt(1), g) {
                  case 100:
                  case 109:
                  case 115:
                  case 45:
                    ce = R;
                    break;
                  default:
                    ce = j;
                }
                if (J = r(R, ce, J, g, k + 1), le = J.length, 0 < M && (ce = t(j, se, me), Fe = c(3, J, ce, R, P, H, le, g, k, ne), se = ce.join(""), Fe !== void 0 && (le = (J = Fe.trim()).length) === 0 && (g = 0, J = "")), 0 < le)
                  switch (g) {
                    case 115:
                      se = se.replace(p, i);
                    case 100:
                    case 109:
                    case 45:
                      J = se + "{" + J + "}";
                      break;
                    case 107:
                      se = se.replace(X, "$1 $2"), J = se + "{" + J + "}", J = T === 1 || T === 2 && s("@" + J, 3) ? "@-webkit-" + J + "@" + J : "@" + J;
                      break;
                    default:
                      J = se + J, ne === 112 && (J = (pe += J, ""));
                  }
                else
                  J = "";
                break;
              default:
                J = r(R, t(R, se, me), J, ne, k + 1);
            }
            Ne += J, J = me = ce = te = W = 0, se = "", g = L.charCodeAt(++K);
            break;
          case 125:
          case 59:
            if (se = (0 < ce ? se.replace(y, "") : se).trim(), 1 < (le = se.length))
              switch (te === 0 && (W = se.charCodeAt(0), W === 45 || 96 < W && 123 > W) && (le = (se = se.replace(" ", ":")).length), 0 < M && (Fe = c(1, se, R, B, P, H, pe.length, ne, k, ne)) !== void 0 && (le = (se = Fe.trim()).length) === 0 && (se = "\0\0"), W = se.charCodeAt(0), g = se.charCodeAt(1), W) {
                case 0:
                  break;
                case 64:
                  if (g === 105 || g === 99) {
                    Ue += se + L.charAt(K);
                    break;
                  }
                default:
                  se.charCodeAt(le - 1) !== 58 && (pe += o(se, W, g, se.charCodeAt(2)));
              }
            me = ce = te = W = 0, se = "", g = L.charCodeAt(++K);
        }
      }
      switch (g) {
        case 13:
        case 10:
          E === 47 ? E = 0 : 1 + W === 0 && ne !== 107 && 0 < se.length && (ce = 1, se += "\0"), 0 < M * q && c(0, se, R, B, P, H, pe.length, ne, k, ne), H = 1, P++;
          break;
        case 59:
        case 125:
          if (E + V + ee + G === 0) {
            H++;
            break;
          }
        default:
          switch (H++, be = L.charAt(K), g) {
            case 9:
            case 32:
              if (V + G + E === 0)
                switch (U) {
                  case 44:
                  case 58:
                  case 9:
                  case 32:
                    be = "";
                    break;
                  default:
                    g !== 32 && (be = " ");
                }
              break;
            case 0:
              be = "\\0";
              break;
            case 12:
              be = "\\f";
              break;
            case 11:
              be = "\\v";
              break;
            case 38:
              V + E + G === 0 && (ce = me = 1, be = "\f" + be);
              break;
            case 108:
              if (V + E + G + O === 0 && 0 < te)
                switch (K - te) {
                  case 2:
                    U === 112 && L.charCodeAt(K - 3) === 58 && (O = U);
                  case 8:
                    _ === 111 && (O = _);
                }
              break;
            case 58:
              V + E + G === 0 && (te = K);
              break;
            case 44:
              E + ee + V + G === 0 && (ce = 1, be += "\r");
              break;
            case 34:
            case 39:
              E === 0 && (V = V === g ? 0 : V === 0 ? g : V);
              break;
            case 91:
              V + E + ee === 0 && G++;
              break;
            case 93:
              V + E + ee === 0 && G--;
              break;
            case 41:
              V + E + G === 0 && ee--;
              break;
            case 40:
              if (V + E + G === 0) {
                if (W === 0)
                  switch (2 * U + 3 * _) {
                    case 533:
                      break;
                    default:
                      W = 1;
                  }
                ee++;
              }
              break;
            case 64:
              E + ee + V + G + te + J === 0 && (J = 1);
              break;
            case 42:
            case 47:
              if (!(0 < V + G + ee))
                switch (E) {
                  case 0:
                    switch (2 * g + 3 * L.charCodeAt(K + 1)) {
                      case 235:
                        E = 47;
                        break;
                      case 220:
                        le = K, E = 42;
                    }
                    break;
                  case 42:
                    g === 47 && U === 42 && le + 2 !== K && (L.charCodeAt(le + 2) === 33 && (pe += L.substring(le, K + 1)), be = "", E = 0);
                }
          }
          E === 0 && (se += be);
      }
      _ = U, U = g, K++;
    }
    if (le = pe.length, 0 < le) {
      if (ce = R, 0 < M && (Fe = c(2, pe, ce, B, P, H, le, ne, k, ne), Fe !== void 0 && (pe = Fe).length === 0))
        return Ue + pe + Ne;
      if (pe = ce.join(",") + "{" + pe + "}", T * O !== 0) {
        switch (T !== 2 || s(pe, 2) || (O = 0), O) {
          case 111:
            pe = pe.replace(Z, ":-moz-$1") + pe;
            break;
          case 112:
            pe = pe.replace(N, "::-webkit-input-$1") + pe.replace(N, "::-moz-$1") + pe.replace(N, ":-ms-input-$1") + pe;
        }
        O = 0;
      }
    }
    return Ue + pe + Ne;
  }
  function t(B, R, L) {
    var ne = R.trim().split(m);
    R = ne;
    var k = ne.length, G = B.length;
    switch (G) {
      case 0:
      case 1:
        var E = 0;
        for (B = G === 0 ? "" : B[0] + " "; E < k; ++E)
          R[E] = n(B, R[E], L).trim();
        break;
      default:
        var ee = E = 0;
        for (R = []; E < k; ++E)
          for (var V = 0; V < G; ++V)
            R[ee++] = n(B[V] + " ", ne[E], L).trim();
    }
    return R;
  }
  function n(B, R, L) {
    var ne = R.charCodeAt(0);
    switch (33 > ne && (ne = (R = R.trim()).charCodeAt(0)), ne) {
      case 38:
        return R.replace(A, "$1" + B.trim());
      case 58:
        return B.trim() + R.replace(A, "$1" + B.trim());
      default:
        if (0 < 1 * L && 0 < R.indexOf("\f"))
          return R.replace(A, (B.charCodeAt(0) === 58 ? "" : "$1") + B.trim());
    }
    return B + R;
  }
  function o(B, R, L, ne) {
    var k = B + ";", G = 2 * R + 3 * L + 4 * ne;
    if (G === 944) {
      B = k.indexOf(":", 9) + 1;
      var E = k.substring(B, k.length - 1).trim();
      return E = k.substring(0, B).trim() + E + ";", T === 1 || T === 2 && s(E, 1) ? "-webkit-" + E + E : E;
    }
    if (T === 0 || T === 2 && !s(k, 1))
      return k;
    switch (G) {
      case 1015:
        return k.charCodeAt(10) === 97 ? "-webkit-" + k + k : k;
      case 951:
        return k.charCodeAt(3) === 116 ? "-webkit-" + k + k : k;
      case 963:
        return k.charCodeAt(5) === 110 ? "-webkit-" + k + k : k;
      case 1009:
        if (k.charCodeAt(4) !== 100)
          break;
      case 969:
      case 942:
        return "-webkit-" + k + k;
      case 978:
        return "-webkit-" + k + "-moz-" + k + k;
      case 1019:
      case 983:
        return "-webkit-" + k + "-moz-" + k + "-ms-" + k + k;
      case 883:
        if (k.charCodeAt(8) === 45)
          return "-webkit-" + k + k;
        if (0 < k.indexOf("image-set(", 11))
          return k.replace(F, "$1-webkit-$2") + k;
        break;
      case 932:
        if (k.charCodeAt(4) === 45)
          switch (k.charCodeAt(5)) {
            case 103:
              return "-webkit-box-" + k.replace("-grow", "") + "-webkit-" + k + "-ms-" + k.replace("grow", "positive") + k;
            case 115:
              return "-webkit-" + k + "-ms-" + k.replace("shrink", "negative") + k;
            case 98:
              return "-webkit-" + k + "-ms-" + k.replace("basis", "preferred-size") + k;
          }
        return "-webkit-" + k + "-ms-" + k + k;
      case 964:
        return "-webkit-" + k + "-ms-flex-" + k + k;
      case 1023:
        if (k.charCodeAt(8) !== 99)
          break;
        return E = k.substring(k.indexOf(":", 15)).replace("flex-", "").replace("space-between", "justify"), "-webkit-box-pack" + E + "-webkit-" + k + "-ms-flex-pack" + E + k;
      case 1005:
        return v.test(k) ? k.replace(C, ":-webkit-") + k.replace(C, ":-moz-") + k : k;
      case 1e3:
        switch (E = k.substring(13).trim(), R = E.indexOf("-") + 1, E.charCodeAt(0) + E.charCodeAt(R)) {
          case 226:
            E = k.replace(w, "tb");
            break;
          case 232:
            E = k.replace(w, "tb-rl");
            break;
          case 220:
            E = k.replace(w, "lr");
            break;
          default:
            return k;
        }
        return "-webkit-" + k + "-ms-" + E + k;
      case 1017:
        if (k.indexOf("sticky", 9) === -1)
          break;
      case 975:
        switch (R = (k = B).length - 10, E = (k.charCodeAt(R) === 33 ? k.substring(0, R) : k).substring(B.indexOf(":", 7) + 1).trim(), G = E.charCodeAt(0) + (E.charCodeAt(7) | 0)) {
          case 203:
            if (111 > E.charCodeAt(8))
              break;
          case 115:
            k = k.replace(E, "-webkit-" + E) + ";" + k;
            break;
          case 207:
          case 102:
            k = k.replace(E, "-webkit-" + (102 < G ? "inline-" : "") + "box") + ";" + k.replace(E, "-webkit-" + E) + ";" + k.replace(E, "-ms-" + E + "box") + ";" + k;
        }
        return k + ";";
      case 938:
        if (k.charCodeAt(5) === 45)
          switch (k.charCodeAt(6)) {
            case 105:
              return E = k.replace("-items", ""), "-webkit-" + k + "-webkit-box-" + E + "-ms-flex-" + E + k;
            case 115:
              return "-webkit-" + k + "-ms-flex-item-" + k.replace(D, "") + k;
            default:
              return "-webkit-" + k + "-ms-flex-line-pack" + k.replace("align-content", "").replace(D, "") + k;
          }
        break;
      case 973:
      case 989:
        if (k.charCodeAt(3) !== 45 || k.charCodeAt(4) === 122)
          break;
      case 931:
      case 953:
        if (S.test(B) === !0)
          return (E = B.substring(B.indexOf(":") + 1)).charCodeAt(0) === 115 ? o(B.replace("stretch", "fill-available"), R, L, ne).replace(":fill-available", ":stretch") : k.replace(E, "-webkit-" + E) + k.replace(E, "-moz-" + E.replace("fill-", "")) + k;
        break;
      case 962:
        if (k = "-webkit-" + k + (k.charCodeAt(5) === 102 ? "-ms-" + k : "") + k, L + ne === 211 && k.charCodeAt(13) === 105 && 0 < k.indexOf("transform", 10))
          return k.substring(0, k.indexOf(";", 27) + 1).replace(x, "$1-webkit-$2") + k;
    }
    return k;
  }
  function s(B, R) {
    var L = B.indexOf(R === 1 ? ":" : "{"), ne = B.substring(0, R !== 3 ? L : 10);
    return L = B.substring(L + 1, B.length - 1), Y(R !== 2 ? ne : ne.replace($, "$1"), L, R);
  }
  function i(B, R) {
    var L = o(R, R.charCodeAt(0), R.charCodeAt(1), R.charCodeAt(2));
    return L !== R + ";" ? L.replace(f, " or ($1)").substring(4) : "(" + R + ")";
  }
  function c(B, R, L, ne, k, G, E, ee, V, W) {
    for (var g = 0, U = R, _; g < M; ++g)
      switch (_ = I[g].call(u, B, U, L, ne, k, G, E, ee, V, W)) {
        case void 0:
        case !1:
        case !0:
        case null:
          break;
        default:
          U = _;
      }
    if (U !== R)
      return U;
  }
  function l(B) {
    switch (B) {
      case void 0:
      case null:
        M = I.length = 0;
        break;
      default:
        if (typeof B == "function")
          I[M++] = B;
        else if (typeof B == "object")
          for (var R = 0, L = B.length; R < L; ++R)
            l(B[R]);
        else
          q = !!B | 0;
    }
    return l;
  }
  function a(B) {
    return B = B.prefix, B !== void 0 && (Y = null, B ? typeof B != "function" ? T = 1 : (T = 2, Y = B) : T = 0), a;
  }
  function u(B, R) {
    var L = B;
    if (33 > L.charCodeAt(0) && (L = L.trim()), oe = L, L = [oe], 0 < M) {
      var ne = c(-1, R, L, L, P, H, 0, 0, 0, 0);
      ne !== void 0 && typeof ne == "string" && (R = ne);
    }
    var k = r(j, L, R, 0, 0);
    return 0 < M && (ne = c(-2, k, L, L, P, H, k.length, 0, 0, 0), ne !== void 0 && (k = ne)), oe = "", O = 0, H = P = 1, k;
  }
  var d = /^\0+/g, y = /[\0\r\f]/g, C = /: */g, v = /zoo|gra/, x = /([,: ])(transform)/g, m = /,\r+?/g, A = /([\t\r\n ])*\f?&/g, X = /@(k\w+)\s*(\S*)\s*/, N = /::(place)/g, Z = /:(read-only)/g, w = /[svh]\w+-[tblr]{2}/, p = /\(\s*(.*)\s*\)/g, f = /([\s\S]*?);/g, D = /-self|flex-/g, $ = /[^]*?(:[rp][el]a[\w-]+)[^]*/, S = /stretch|:\s*\w+\-(?:conte|avail)/, F = /([^-])(image-set\()/, H = 1, P = 1, O = 0, T = 1, j = [], I = [], M = 0, Y = null, q = 0, oe = "";
  return u.use = l, u.set = a, e !== void 0 && a(e), u;
}
var os = {
  animationIterationCount: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
};
function ss(e) {
  var r = /* @__PURE__ */ Object.create(null);
  return function(t) {
    return r[t] === void 0 && (r[t] = e(t)), r[t];
  };
}
var is = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, mr = /* @__PURE__ */ ss(
  function(e) {
    return is.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), En = {}, as = {
  get exports() {
    return En;
  },
  set exports(e) {
    En = e;
  }
}, $e = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gr;
function cs() {
  if (gr)
    return $e;
  gr = 1;
  var e = typeof Symbol == "function" && Symbol.for, r = e ? Symbol.for("react.element") : 60103, t = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, s = e ? Symbol.for("react.profiler") : 60114, i = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, l = e ? Symbol.for("react.async_mode") : 60111, a = e ? Symbol.for("react.concurrent_mode") : 60111, u = e ? Symbol.for("react.forward_ref") : 60112, d = e ? Symbol.for("react.suspense") : 60113, y = e ? Symbol.for("react.suspense_list") : 60120, C = e ? Symbol.for("react.memo") : 60115, v = e ? Symbol.for("react.lazy") : 60116, x = e ? Symbol.for("react.block") : 60121, m = e ? Symbol.for("react.fundamental") : 60117, A = e ? Symbol.for("react.responder") : 60118, X = e ? Symbol.for("react.scope") : 60119;
  function N(w) {
    if (typeof w == "object" && w !== null) {
      var p = w.$$typeof;
      switch (p) {
        case r:
          switch (w = w.type, w) {
            case l:
            case a:
            case n:
            case s:
            case o:
            case d:
              return w;
            default:
              switch (w = w && w.$$typeof, w) {
                case c:
                case u:
                case v:
                case C:
                case i:
                  return w;
                default:
                  return p;
              }
          }
        case t:
          return p;
      }
    }
  }
  function Z(w) {
    return N(w) === a;
  }
  return $e.AsyncMode = l, $e.ConcurrentMode = a, $e.ContextConsumer = c, $e.ContextProvider = i, $e.Element = r, $e.ForwardRef = u, $e.Fragment = n, $e.Lazy = v, $e.Memo = C, $e.Portal = t, $e.Profiler = s, $e.StrictMode = o, $e.Suspense = d, $e.isAsyncMode = function(w) {
    return Z(w) || N(w) === l;
  }, $e.isConcurrentMode = Z, $e.isContextConsumer = function(w) {
    return N(w) === c;
  }, $e.isContextProvider = function(w) {
    return N(w) === i;
  }, $e.isElement = function(w) {
    return typeof w == "object" && w !== null && w.$$typeof === r;
  }, $e.isForwardRef = function(w) {
    return N(w) === u;
  }, $e.isFragment = function(w) {
    return N(w) === n;
  }, $e.isLazy = function(w) {
    return N(w) === v;
  }, $e.isMemo = function(w) {
    return N(w) === C;
  }, $e.isPortal = function(w) {
    return N(w) === t;
  }, $e.isProfiler = function(w) {
    return N(w) === s;
  }, $e.isStrictMode = function(w) {
    return N(w) === o;
  }, $e.isSuspense = function(w) {
    return N(w) === d;
  }, $e.isValidElementType = function(w) {
    return typeof w == "string" || typeof w == "function" || w === n || w === a || w === s || w === o || w === d || w === y || typeof w == "object" && w !== null && (w.$$typeof === v || w.$$typeof === C || w.$$typeof === i || w.$$typeof === c || w.$$typeof === u || w.$$typeof === m || w.$$typeof === A || w.$$typeof === X || w.$$typeof === x);
  }, $e.typeOf = N, $e;
}
var Me = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yr;
function ls() {
  return yr || (yr = 1, process.env.NODE_ENV !== "production" && function() {
    var e = typeof Symbol == "function" && Symbol.for, r = e ? Symbol.for("react.element") : 60103, t = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, s = e ? Symbol.for("react.profiler") : 60114, i = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, l = e ? Symbol.for("react.async_mode") : 60111, a = e ? Symbol.for("react.concurrent_mode") : 60111, u = e ? Symbol.for("react.forward_ref") : 60112, d = e ? Symbol.for("react.suspense") : 60113, y = e ? Symbol.for("react.suspense_list") : 60120, C = e ? Symbol.for("react.memo") : 60115, v = e ? Symbol.for("react.lazy") : 60116, x = e ? Symbol.for("react.block") : 60121, m = e ? Symbol.for("react.fundamental") : 60117, A = e ? Symbol.for("react.responder") : 60118, X = e ? Symbol.for("react.scope") : 60119;
    function N(g) {
      return typeof g == "string" || typeof g == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      g === n || g === a || g === s || g === o || g === d || g === y || typeof g == "object" && g !== null && (g.$$typeof === v || g.$$typeof === C || g.$$typeof === i || g.$$typeof === c || g.$$typeof === u || g.$$typeof === m || g.$$typeof === A || g.$$typeof === X || g.$$typeof === x);
    }
    function Z(g) {
      if (typeof g == "object" && g !== null) {
        var U = g.$$typeof;
        switch (U) {
          case r:
            var _ = g.type;
            switch (_) {
              case l:
              case a:
              case n:
              case s:
              case o:
              case d:
                return _;
              default:
                var J = _ && _.$$typeof;
                switch (J) {
                  case c:
                  case u:
                  case v:
                  case C:
                  case i:
                    return J;
                  default:
                    return U;
                }
            }
          case t:
            return U;
        }
      }
    }
    var w = l, p = a, f = c, D = i, $ = r, S = u, F = n, H = v, P = C, O = t, T = s, j = o, I = d, M = !1;
    function Y(g) {
      return M || (M = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), q(g) || Z(g) === l;
    }
    function q(g) {
      return Z(g) === a;
    }
    function oe(g) {
      return Z(g) === c;
    }
    function B(g) {
      return Z(g) === i;
    }
    function R(g) {
      return typeof g == "object" && g !== null && g.$$typeof === r;
    }
    function L(g) {
      return Z(g) === u;
    }
    function ne(g) {
      return Z(g) === n;
    }
    function k(g) {
      return Z(g) === v;
    }
    function G(g) {
      return Z(g) === C;
    }
    function E(g) {
      return Z(g) === t;
    }
    function ee(g) {
      return Z(g) === s;
    }
    function V(g) {
      return Z(g) === o;
    }
    function W(g) {
      return Z(g) === d;
    }
    Me.AsyncMode = w, Me.ConcurrentMode = p, Me.ContextConsumer = f, Me.ContextProvider = D, Me.Element = $, Me.ForwardRef = S, Me.Fragment = F, Me.Lazy = H, Me.Memo = P, Me.Portal = O, Me.Profiler = T, Me.StrictMode = j, Me.Suspense = I, Me.isAsyncMode = Y, Me.isConcurrentMode = q, Me.isContextConsumer = oe, Me.isContextProvider = B, Me.isElement = R, Me.isForwardRef = L, Me.isFragment = ne, Me.isLazy = k, Me.isMemo = G, Me.isPortal = E, Me.isProfiler = ee, Me.isStrictMode = V, Me.isSuspense = W, Me.isValidElementType = N, Me.typeOf = Z;
  }()), Me;
}
(function(e) {
  process.env.NODE_ENV === "production" ? e.exports = cs() : e.exports = ls();
})(as);
var tr = En, ds = {
  childContextTypes: !0,
  contextType: !0,
  contextTypes: !0,
  defaultProps: !0,
  displayName: !0,
  getDefaultProps: !0,
  getDerivedStateFromError: !0,
  getDerivedStateFromProps: !0,
  mixins: !0,
  propTypes: !0,
  type: !0
}, us = {
  name: !0,
  length: !0,
  prototype: !0,
  caller: !0,
  callee: !0,
  arguments: !0,
  arity: !0
}, fs = {
  $$typeof: !0,
  render: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0
}, po = {
  $$typeof: !0,
  compare: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0,
  type: !0
}, nr = {};
nr[tr.ForwardRef] = fs;
nr[tr.Memo] = po;
function vr(e) {
  return tr.isMemo(e) ? po : nr[e.$$typeof] || ds;
}
var hs = Object.defineProperty, ps = Object.getOwnPropertyNames, xr = Object.getOwnPropertySymbols, ms = Object.getOwnPropertyDescriptor, gs = Object.getPrototypeOf, br = Object.prototype;
function mo(e, r, t) {
  if (typeof r != "string") {
    if (br) {
      var n = gs(r);
      n && n !== br && mo(e, n, t);
    }
    var o = ps(r);
    xr && (o = o.concat(xr(r)));
    for (var s = vr(e), i = vr(r), c = 0; c < o.length; ++c) {
      var l = o[c];
      if (!us[l] && !(t && t[l]) && !(i && i[l]) && !(s && s[l])) {
        var a = ms(r, l);
        try {
          hs(e, l, a);
        } catch {
        }
      }
    }
  }
  return e;
}
var ys = mo;
function qe() {
  return (qe = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = arguments[r];
      for (var n in t)
        Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    }
    return e;
  }).apply(this, arguments);
}
var wr = function(e, r) {
  for (var t = [e[0]], n = 0, o = r.length; n < o; n += 1)
    t.push(r[n], e[n + 1]);
  return t;
}, _n = function(e) {
  return e !== null && typeof e == "object" && (e.toString ? e.toString() : Object.prototype.toString.call(e)) === "[object Object]" && !Gt.typeOf(e);
}, cn = Object.freeze([]), ht = Object.freeze({});
function Yt(e) {
  return typeof e == "function";
}
function Tn(e) {
  return process.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function rr(e) {
  return e && typeof e.styledComponentId == "string";
}
var Lt = typeof process < "u" && process.env !== void 0 && (process.env.REACT_APP_SC_ATTR || process.env.SC_ATTR) || "data-styled", or = typeof window < "u" && "HTMLElement" in window, vs = Boolean(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : typeof process < "u" && process.env !== void 0 && (process.env.REACT_APP_SC_DISABLE_SPEEDY !== void 0 && process.env.REACT_APP_SC_DISABLE_SPEEDY !== "" ? process.env.REACT_APP_SC_DISABLE_SPEEDY !== "false" && process.env.REACT_APP_SC_DISABLE_SPEEDY : process.env.SC_DISABLE_SPEEDY !== void 0 && process.env.SC_DISABLE_SPEEDY !== "" ? process.env.SC_DISABLE_SPEEDY !== "false" && process.env.SC_DISABLE_SPEEDY : process.env.NODE_ENV !== "production")), xs = {}, bs = process.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

`, 2: `Can't collect styles once you've consumed a \`ServerStyleSheet\`'s styles! \`ServerStyleSheet\` is a one off instance for each server-side render cycle.

- Are you trying to reuse it across renders?
- Are you accidentally calling collectStyles twice?

`, 3: `Streaming SSR is only supported in a Node.js environment; Please do not try to call this method in the browser.

`, 4: `The \`StyleSheetManager\` expects a valid target or sheet prop!

- Does this error occur on the client and is your target falsy?
- Does this error occur on the server and is the sheet falsy?

`, 5: `The clone method cannot be used on the client!

- Are you running in a client-like environment on the server?
- Are you trying to run SSR on the client?

`, 6: `Trying to insert a new style tag, but the given Node is unmounted!

- Are you using a custom target that isn't mounted?
- Does your document not have a valid head element?
- Have you accidentally removed a style tag manually?

`, 7: 'ThemeProvider: Please return an object from your "theme" prop function, e.g.\n\n```js\ntheme={() => ({})}\n```\n\n', 8: `ThemeProvider: Please make your "theme" prop an object.

`, 9: "Missing document `<head>`\n\n", 10: `Cannot find a StyleSheet instance. Usually this happens if there are multiple copies of styled-components loaded at once. Check out this issue for how to troubleshoot and fix the common cases where this situation can happen: https://github.com/styled-components/styled-components/issues/1941#issuecomment-417862021

`, 11: `_This error was replaced with a dev-time warning, it will be deleted for v4 final._ [createGlobalStyle] received children which will not be rendered. Please use the component without passing children elements.

`, 12: "It seems you are interpolating a keyframe declaration (%s) into an untagged string. This was supported in styled-components v3, but is not longer supported in v4 as keyframes are now injected on-demand. Please wrap your string in the css\\`\\` helper which ensures the styles are injected correctly. See https://www.styled-components.com/docs/api#css\n\n", 13: `%s is not a styled component and cannot be referred to via component selector. See https://www.styled-components.com/docs/advanced#referring-to-other-components for more details.

`, 14: `ThemeProvider: "theme" prop is required.

`, 15: "A stylis plugin has been supplied that is not named. We need a name for each plugin to be able to prevent styling collisions between different stylis configurations within the same app. Before you pass your plugin to `<StyleSheetManager stylisPlugins={[]}>`, please make sure each plugin is uniquely-named, e.g.\n\n```js\nObject.defineProperty(importedPlugin, 'name', { value: 'some-unique-name' });\n```\n\n", 16: `Reached the limit of how many styled components may be created at group %s.
You may only create up to 1,073,741,824 components. If you're creating components dynamically,
as for instance in your render method then you may be running into this limitation.

`, 17: `CSSStyleSheet could not be found on HTMLStyleElement.
Has styled-components' style tag been unmounted or altered by another script?
` } : {};
function ws() {
  for (var e = arguments.length <= 0 ? void 0 : arguments[0], r = [], t = 1, n = arguments.length; t < n; t += 1)
    r.push(t < 0 || arguments.length <= t ? void 0 : arguments[t]);
  return r.forEach(function(o) {
    e = e.replace(/%[a-z]/, o);
  }), e;
}
function at(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  throw process.env.NODE_ENV === "production" ? new Error("An error occurred. See https://git.io/JUIaE#" + e + " for more information." + (t.length > 0 ? " Args: " + t.join(", ") : "")) : new Error(ws.apply(void 0, [bs[e]].concat(t)).trim());
}
var Ss = function() {
  function e(t) {
    this.groupSizes = new Uint32Array(512), this.length = 512, this.tag = t;
  }
  var r = e.prototype;
  return r.indexOfGroup = function(t) {
    for (var n = 0, o = 0; o < t; o++)
      n += this.groupSizes[o];
    return n;
  }, r.insertRules = function(t, n) {
    if (t >= this.groupSizes.length) {
      for (var o = this.groupSizes, s = o.length, i = s; t >= i; )
        (i <<= 1) < 0 && at(16, "" + t);
      this.groupSizes = new Uint32Array(i), this.groupSizes.set(o), this.length = i;
      for (var c = s; c < i; c++)
        this.groupSizes[c] = 0;
    }
    for (var l = this.indexOfGroup(t + 1), a = 0, u = n.length; a < u; a++)
      this.tag.insertRule(l, n[a]) && (this.groupSizes[t]++, l++);
  }, r.clearGroup = function(t) {
    if (t < this.length) {
      var n = this.groupSizes[t], o = this.indexOfGroup(t), s = o + n;
      this.groupSizes[t] = 0;
      for (var i = o; i < s; i++)
        this.tag.deleteRule(o);
    }
  }, r.getGroup = function(t) {
    var n = "";
    if (t >= this.length || this.groupSizes[t] === 0)
      return n;
    for (var o = this.groupSizes[t], s = this.indexOfGroup(t), i = s + o, c = s; c < i; c++)
      n += this.tag.getRule(c) + `/*!sc*/
`;
    return n;
  }, e;
}(), on = /* @__PURE__ */ new Map(), ln = /* @__PURE__ */ new Map(), Vt = 1, qt = function(e) {
  if (on.has(e))
    return on.get(e);
  for (; ln.has(Vt); )
    Vt++;
  var r = Vt++;
  return process.env.NODE_ENV !== "production" && ((0 | r) < 0 || r > 1 << 30) && at(16, "" + r), on.set(e, r), ln.set(r, e), r;
}, Cs = function(e) {
  return ln.get(e);
}, $s = function(e, r) {
  r >= Vt && (Vt = r + 1), on.set(e, r), ln.set(r, e);
}, Ms = "style[" + Lt + '][data-styled-version="5.3.8"]', ks = new RegExp("^" + Lt + '\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'), Ds = function(e, r, t) {
  for (var n, o = t.split(","), s = 0, i = o.length; s < i; s++)
    (n = o[s]) && e.registerName(r, n);
}, Es = function(e, r) {
  for (var t = (r.textContent || "").split(`/*!sc*/
`), n = [], o = 0, s = t.length; o < s; o++) {
    var i = t[o].trim();
    if (i) {
      var c = i.match(ks);
      if (c) {
        var l = 0 | parseInt(c[1], 10), a = c[2];
        l !== 0 && ($s(a, l), Ds(e, a, c[3]), e.getTag().insertRules(l, n)), n.length = 0;
      } else
        n.push(i);
    }
  }
}, _s = function() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : null;
}, go = function(e) {
  var r = document.head, t = e || r, n = document.createElement("style"), o = function(c) {
    for (var l = c.childNodes, a = l.length; a >= 0; a--) {
      var u = l[a];
      if (u && u.nodeType === 1 && u.hasAttribute(Lt))
        return u;
    }
  }(t), s = o !== void 0 ? o.nextSibling : null;
  n.setAttribute(Lt, "active"), n.setAttribute("data-styled-version", "5.3.8");
  var i = _s();
  return i && n.setAttribute("nonce", i), t.insertBefore(n, s), n;
}, Ts = function() {
  function e(t) {
    var n = this.element = go(t);
    n.appendChild(document.createTextNode("")), this.sheet = function(o) {
      if (o.sheet)
        return o.sheet;
      for (var s = document.styleSheets, i = 0, c = s.length; i < c; i++) {
        var l = s[i];
        if (l.ownerNode === o)
          return l;
      }
      at(17);
    }(n), this.length = 0;
  }
  var r = e.prototype;
  return r.insertRule = function(t, n) {
    try {
      return this.sheet.insertRule(n, t), this.length++, !0;
    } catch {
      return !1;
    }
  }, r.deleteRule = function(t) {
    this.sheet.deleteRule(t), this.length--;
  }, r.getRule = function(t) {
    var n = this.sheet.cssRules[t];
    return n !== void 0 && typeof n.cssText == "string" ? n.cssText : "";
  }, e;
}(), Ps = function() {
  function e(t) {
    var n = this.element = go(t);
    this.nodes = n.childNodes, this.length = 0;
  }
  var r = e.prototype;
  return r.insertRule = function(t, n) {
    if (t <= this.length && t >= 0) {
      var o = document.createTextNode(n), s = this.nodes[t];
      return this.element.insertBefore(o, s || null), this.length++, !0;
    }
    return !1;
  }, r.deleteRule = function(t) {
    this.element.removeChild(this.nodes[t]), this.length--;
  }, r.getRule = function(t) {
    return t < this.length ? this.nodes[t].textContent : "";
  }, e;
}(), As = function() {
  function e(t) {
    this.rules = [], this.length = 0;
  }
  var r = e.prototype;
  return r.insertRule = function(t, n) {
    return t <= this.length && (this.rules.splice(t, 0, n), this.length++, !0);
  }, r.deleteRule = function(t) {
    this.rules.splice(t, 1), this.length--;
  }, r.getRule = function(t) {
    return t < this.length ? this.rules[t] : "";
  }, e;
}(), Sr = or, Os = { isServer: !or, useCSSOMInjection: !vs }, dn = function() {
  function e(t, n, o) {
    t === void 0 && (t = ht), n === void 0 && (n = {}), this.options = qe({}, Os, {}, t), this.gs = n, this.names = new Map(o), this.server = !!t.isServer, !this.server && or && Sr && (Sr = !1, function(s) {
      for (var i = document.querySelectorAll(Ms), c = 0, l = i.length; c < l; c++) {
        var a = i[c];
        a && a.getAttribute(Lt) !== "active" && (Es(s, a), a.parentNode && a.parentNode.removeChild(a));
      }
    }(this));
  }
  e.registerId = function(t) {
    return qt(t);
  };
  var r = e.prototype;
  return r.reconstructWithOptions = function(t, n) {
    return n === void 0 && (n = !0), new e(qe({}, this.options, {}, t), this.gs, n && this.names || void 0);
  }, r.allocateGSInstance = function(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }, r.getTag = function() {
    return this.tag || (this.tag = (o = (n = this.options).isServer, s = n.useCSSOMInjection, i = n.target, t = o ? new As(i) : s ? new Ts(i) : new Ps(i), new Ss(t)));
    var t, n, o, s, i;
  }, r.hasNameForId = function(t, n) {
    return this.names.has(t) && this.names.get(t).has(n);
  }, r.registerName = function(t, n) {
    if (qt(t), this.names.has(t))
      this.names.get(t).add(n);
    else {
      var o = /* @__PURE__ */ new Set();
      o.add(n), this.names.set(t, o);
    }
  }, r.insertRules = function(t, n, o) {
    this.registerName(t, n), this.getTag().insertRules(qt(t), o);
  }, r.clearNames = function(t) {
    this.names.has(t) && this.names.get(t).clear();
  }, r.clearRules = function(t) {
    this.getTag().clearGroup(qt(t)), this.clearNames(t);
  }, r.clearTag = function() {
    this.tag = void 0;
  }, r.toString = function() {
    return function(t) {
      for (var n = t.getTag(), o = n.length, s = "", i = 0; i < o; i++) {
        var c = Cs(i);
        if (c !== void 0) {
          var l = t.names.get(c), a = n.getGroup(i);
          if (l && a && l.size) {
            var u = Lt + ".g" + i + '[id="' + c + '"]', d = "";
            l !== void 0 && l.forEach(function(y) {
              y.length > 0 && (d += y + ",");
            }), s += "" + a + u + '{content:"' + d + `"}/*!sc*/
`;
          }
        }
      }
      return s;
    }(this);
  }, e;
}(), Is = /(a)(d)/gi, Cr = function(e) {
  return String.fromCharCode(e + (e > 25 ? 39 : 97));
};
function Pn(e) {
  var r, t = "";
  for (r = Math.abs(e); r > 52; r = r / 52 | 0)
    t = Cr(r % 52) + t;
  return (Cr(r % 52) + t).replace(Is, "$1-$2");
}
var yt = function(e, r) {
  for (var t = r.length; t; )
    e = 33 * e ^ r.charCodeAt(--t);
  return e;
}, yo = function(e) {
  return yt(5381, e);
};
function vo(e) {
  for (var r = 0; r < e.length; r += 1) {
    var t = e[r];
    if (Yt(t) && !rr(t))
      return !1;
  }
  return !0;
}
var Ys = yo("5.3.8"), Ls = function() {
  function e(r, t, n) {
    this.rules = r, this.staticRulesId = "", this.isStatic = process.env.NODE_ENV === "production" && (n === void 0 || n.isStatic) && vo(r), this.componentId = t, this.baseHash = yt(Ys, t), this.baseStyle = n, dn.registerId(t);
  }
  return e.prototype.generateAndInjectStyles = function(r, t, n) {
    var o = this.componentId, s = [];
    if (this.baseStyle && s.push(this.baseStyle.generateAndInjectStyles(r, t, n)), this.isStatic && !n.hash)
      if (this.staticRulesId && t.hasNameForId(o, this.staticRulesId))
        s.push(this.staticRulesId);
      else {
        var i = wt(this.rules, r, t, n).join(""), c = Pn(yt(this.baseHash, i) >>> 0);
        if (!t.hasNameForId(o, c)) {
          var l = n(i, "." + c, void 0, o);
          t.insertRules(o, c, l);
        }
        s.push(c), this.staticRulesId = c;
      }
    else {
      for (var a = this.rules.length, u = yt(this.baseHash, n.hash), d = "", y = 0; y < a; y++) {
        var C = this.rules[y];
        if (typeof C == "string")
          d += C, process.env.NODE_ENV !== "production" && (u = yt(u, C + y));
        else if (C) {
          var v = wt(C, r, t, n), x = Array.isArray(v) ? v.join("") : v;
          u = yt(u, x + y), d += x;
        }
      }
      if (d) {
        var m = Pn(u >>> 0);
        if (!t.hasNameForId(o, m)) {
          var A = n(d, "." + m, void 0, o);
          t.insertRules(o, m, A);
        }
        s.push(m);
      }
    }
    return s.join(" ");
  }, e;
}(), Rs = /^\s*\/\/.*$/gm, Ns = [":", "[", ".", "#"];
function Fs(e) {
  var r, t, n, o, s = e === void 0 ? ht : e, i = s.options, c = i === void 0 ? ht : i, l = s.plugins, a = l === void 0 ? cn : l, u = new rs(c), d = [], y = function(x) {
    function m(A) {
      if (A)
        try {
          x(A + "}");
        } catch {
        }
    }
    return function(A, X, N, Z, w, p, f, D, $, S) {
      switch (A) {
        case 1:
          if ($ === 0 && X.charCodeAt(0) === 64)
            return x(X + ";"), "";
          break;
        case 2:
          if (D === 0)
            return X + "/*|*/";
          break;
        case 3:
          switch (D) {
            case 102:
            case 112:
              return x(N[0] + X), "";
            default:
              return X + (S === 0 ? "/*|*/" : "");
          }
        case -2:
          X.split("/*|*/}").forEach(m);
      }
    };
  }(function(x) {
    d.push(x);
  }), C = function(x, m, A) {
    return m === 0 && Ns.indexOf(A[t.length]) !== -1 || A.match(o) ? x : "." + r;
  };
  function v(x, m, A, X) {
    X === void 0 && (X = "&");
    var N = x.replace(Rs, ""), Z = m && A ? A + " " + m + " { " + N + " }" : N;
    return r = X, t = m, n = new RegExp("\\" + t + "\\b", "g"), o = new RegExp("(\\" + t + "\\b){2,}"), u(A || !m ? "" : m, Z);
  }
  return u.use([].concat(a, [function(x, m, A) {
    x === 2 && A.length && A[0].lastIndexOf(t) > 0 && (A[0] = A[0].replace(n, C));
  }, y, function(x) {
    if (x === -2) {
      var m = d;
      return d = [], m;
    }
  }])), v.hash = a.length ? a.reduce(function(x, m) {
    return m.name || at(15), yt(x, m.name);
  }, 5381).toString() : "", v;
}
var xo = bt.createContext();
xo.Consumer;
var bo = bt.createContext(), zs = (bo.Consumer, new dn()), An = Fs();
function wo() {
  return lt(xo) || zs;
}
function So() {
  return lt(bo) || An;
}
var Co = function() {
  function e(r, t) {
    var n = this;
    this.inject = function(o, s) {
      s === void 0 && (s = An);
      var i = n.name + s.hash;
      o.hasNameForId(n.id, i) || o.insertRules(n.id, i, s(n.rules, i, "@keyframes"));
    }, this.toString = function() {
      return at(12, String(n.name));
    }, this.name = r, this.id = "sc-keyframes-" + r, this.rules = t;
  }
  return e.prototype.getName = function(r) {
    return r === void 0 && (r = An), this.name + r.hash;
  }, e;
}(), Hs = /([A-Z])/, Bs = /([A-Z])/g, Ws = /^ms-/, js = function(e) {
  return "-" + e.toLowerCase();
};
function $r(e) {
  return Hs.test(e) ? e.replace(Bs, js).replace(Ws, "-ms-") : e;
}
var Mr = function(e) {
  return e == null || e === !1 || e === "";
};
function wt(e, r, t, n) {
  if (Array.isArray(e)) {
    for (var o, s = [], i = 0, c = e.length; i < c; i += 1)
      (o = wt(e[i], r, t, n)) !== "" && (Array.isArray(o) ? s.push.apply(s, o) : s.push(o));
    return s;
  }
  if (Mr(e))
    return "";
  if (rr(e))
    return "." + e.styledComponentId;
  if (Yt(e)) {
    if (typeof (a = e) != "function" || a.prototype && a.prototype.isReactComponent || !r)
      return e;
    var l = e(r);
    return process.env.NODE_ENV !== "production" && Gt.isElement(l) && console.warn(Tn(e) + " is not a styled component and cannot be referred to via component selector. See https://www.styled-components.com/docs/advanced#referring-to-other-components for more details."), wt(l, r, t, n);
  }
  var a;
  return e instanceof Co ? t ? (e.inject(t, n), e.getName(n)) : e : _n(e) ? function u(d, y) {
    var C, v, x = [];
    for (var m in d)
      d.hasOwnProperty(m) && !Mr(d[m]) && (Array.isArray(d[m]) && d[m].isCss || Yt(d[m]) ? x.push($r(m) + ":", d[m], ";") : _n(d[m]) ? x.push.apply(x, u(d[m], m)) : x.push($r(m) + ": " + (C = m, (v = d[m]) == null || typeof v == "boolean" || v === "" ? "" : typeof v != "number" || v === 0 || C in os ? String(v).trim() : v + "px") + ";"));
    return y ? [y + " {"].concat(x, ["}"]) : x;
  }(e) : e.toString();
}
var kr = function(e) {
  return Array.isArray(e) && (e.isCss = !0), e;
};
function Ct(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  return Yt(e) || _n(e) ? kr(wt(wr(cn, [e].concat(t)))) : t.length === 0 && e.length === 1 && typeof e[0] == "string" ? e : kr(wt(wr(e, t)));
}
var Dr = /invalid hook call/i, Qt = /* @__PURE__ */ new Set(), $o = function(e, r) {
  if (process.env.NODE_ENV !== "production") {
    var t = "The component " + e + (r ? ' with the id of "' + r + '"' : "") + ` has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.`, n = console.error;
    try {
      var o = !0;
      console.error = function(s) {
        if (Dr.test(s))
          o = !1, Qt.delete(t);
        else {
          for (var i = arguments.length, c = new Array(i > 1 ? i - 1 : 0), l = 1; l < i; l++)
            c[l - 1] = arguments[l];
          n.apply(void 0, [s].concat(c));
        }
      }, ue(), o && !Qt.has(t) && (console.warn(t), Qt.add(t));
    } catch (s) {
      Dr.test(s.message) && Qt.delete(t);
    } finally {
      console.error = n;
    }
  }
}, Mo = function(e, r, t) {
  return t === void 0 && (t = ht), e.theme !== t.theme && e.theme || r || t.theme;
}, Zs = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, Vs = /(^-|-$)/g;
function wn(e) {
  return e.replace(Zs, "-").replace(Vs, "");
}
var sr = function(e) {
  return Pn(yo(e) >>> 0);
};
function en(e) {
  return typeof e == "string" && (process.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
var On = function(e) {
  return typeof e == "function" || typeof e == "object" && e !== null && !Array.isArray(e);
}, Gs = function(e) {
  return e !== "__proto__" && e !== "constructor" && e !== "prototype";
};
function Us(e, r, t) {
  var n = e[t];
  On(r) && On(n) ? ko(n, r) : e[t] = r;
}
function ko(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  for (var o = 0, s = t; o < s.length; o++) {
    var i = s[o];
    if (On(i))
      for (var c in i)
        Gs(c) && Us(e, i[c], c);
  }
  return e;
}
var Rt = bt.createContext();
Rt.Consumer;
function Xs(e) {
  var r = lt(Rt), t = ke(function() {
    return function(n, o) {
      if (!n)
        return at(14);
      if (Yt(n)) {
        var s = n(o);
        return process.env.NODE_ENV === "production" || s !== null && !Array.isArray(s) && typeof s == "object" ? s : at(7);
      }
      return Array.isArray(n) || typeof n != "object" ? at(8) : o ? qe({}, o, {}, n) : n;
    }(e.theme, r);
  }, [e.theme, r]);
  return e.children ? bt.createElement(Rt.Provider, { value: t }, e.children) : null;
}
var Sn = {};
function Do(e, r, t) {
  var n = rr(e), o = !en(e), s = r.attrs, i = s === void 0 ? cn : s, c = r.componentId, l = c === void 0 ? function(X, N) {
    var Z = typeof X != "string" ? "sc" : wn(X);
    Sn[Z] = (Sn[Z] || 0) + 1;
    var w = Z + "-" + sr("5.3.8" + Z + Sn[Z]);
    return N ? N + "-" + w : w;
  }(r.displayName, r.parentComponentId) : c, a = r.displayName, u = a === void 0 ? function(X) {
    return en(X) ? "styled." + X : "Styled(" + Tn(X) + ")";
  }(e) : a, d = r.displayName && r.componentId ? wn(r.displayName) + "-" + r.componentId : r.componentId || l, y = n && e.attrs ? Array.prototype.concat(e.attrs, i).filter(Boolean) : i, C = r.shouldForwardProp;
  n && e.shouldForwardProp && (C = r.shouldForwardProp ? function(X, N, Z) {
    return e.shouldForwardProp(X, N, Z) && r.shouldForwardProp(X, N, Z);
  } : e.shouldForwardProp);
  var v, x = new Ls(t, d, n ? e.componentStyle : void 0), m = x.isStatic && i.length === 0, A = function(X, N) {
    return function(Z, w, p, f) {
      var D = Z.attrs, $ = Z.componentStyle, S = Z.defaultProps, F = Z.foldedComponentIds, H = Z.shouldForwardProp, P = Z.styledComponentId, O = Z.target;
      process.env.NODE_ENV !== "production" && fr(P);
      var T = function(ne, k, G) {
        ne === void 0 && (ne = ht);
        var E = qe({}, k, { theme: ne }), ee = {};
        return G.forEach(function(V) {
          var W, g, U, _ = V;
          for (W in Yt(_) && (_ = _(E)), _)
            E[W] = ee[W] = W === "className" ? (g = ee[W], U = _[W], g && U ? g + " " + U : g || U) : _[W];
        }), [E, ee];
      }(Mo(w, lt(Rt), S) || ht, w, D), j = T[0], I = T[1], M = function(ne, k, G, E) {
        var ee = wo(), V = So(), W = k ? ne.generateAndInjectStyles(ht, ee, V) : ne.generateAndInjectStyles(G, ee, V);
        return process.env.NODE_ENV !== "production" && fr(W), process.env.NODE_ENV !== "production" && !k && E && E(W), W;
      }($, f, j, process.env.NODE_ENV !== "production" ? Z.warnTooManyClasses : void 0), Y = p, q = I.$as || w.$as || I.as || w.as || O, oe = en(q), B = I !== w ? qe({}, w, {}, I) : w, R = {};
      for (var L in B)
        L[0] !== "$" && L !== "as" && (L === "forwardedAs" ? R.as = B[L] : (H ? H(L, mr, q) : !oe || mr(L)) && (R[L] = B[L]));
      return w.style && I.style !== w.style && (R.style = qe({}, w.style, {}, I.style)), R.className = Array.prototype.concat(F, P, M !== P ? M : null, w.className, I.className).filter(Boolean).join(" "), R.ref = Y, qo(q, R);
    }(v, X, N, m);
  };
  return A.displayName = u, (v = bt.forwardRef(A)).attrs = y, v.componentStyle = x, v.displayName = u, v.shouldForwardProp = C, v.foldedComponentIds = n ? Array.prototype.concat(e.foldedComponentIds, e.styledComponentId) : cn, v.styledComponentId = d, v.target = n ? e.target : e, v.withComponent = function(X) {
    var N = r.componentId, Z = function(p, f) {
      if (p == null)
        return {};
      var D, $, S = {}, F = Object.keys(p);
      for ($ = 0; $ < F.length; $++)
        D = F[$], f.indexOf(D) >= 0 || (S[D] = p[D]);
      return S;
    }(r, ["componentId"]), w = N && N + "-" + (en(X) ? X : wn(Tn(X)));
    return Do(X, qe({}, Z, { attrs: y, componentId: w }), t);
  }, Object.defineProperty(v, "defaultProps", { get: function() {
    return this._foldedDefaultProps;
  }, set: function(X) {
    this._foldedDefaultProps = n ? ko({}, e.defaultProps, X) : X;
  } }), process.env.NODE_ENV !== "production" && ($o(u, d), v.warnTooManyClasses = function(X, N) {
    var Z = {}, w = !1;
    return function(p) {
      if (!w && (Z[p] = !0, Object.keys(Z).length >= 200)) {
        var f = N ? ' with the id of "' + N + '"' : "";
        console.warn("Over 200 classes were generated for component " + X + f + `.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), w = !0, Z = {};
      }
    };
  }(u, d)), v.toString = function() {
    return "." + v.styledComponentId;
  }, o && ys(v, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0, withComponent: !0 }), v;
}
var In = function(e) {
  return function r(t, n, o) {
    if (o === void 0 && (o = ht), !Gt.isValidElementType(n))
      return at(1, String(n));
    var s = function() {
      return t(n, o, Ct.apply(void 0, arguments));
    };
    return s.withConfig = function(i) {
      return r(t, n, qe({}, o, {}, i));
    }, s.attrs = function(i) {
      return r(t, n, qe({}, o, { attrs: Array.prototype.concat(o.attrs, i).filter(Boolean) }));
    }, s;
  }(Do, e);
};
["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "big", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "marquee", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "script", "section", "select", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "text", "textPath", "tspan"].forEach(function(e) {
  In[e] = In(e);
});
var Ks = function() {
  function e(t, n) {
    this.rules = t, this.componentId = n, this.isStatic = vo(t), dn.registerId(this.componentId + 1);
  }
  var r = e.prototype;
  return r.createStyles = function(t, n, o, s) {
    var i = s(wt(this.rules, n, o, s).join(""), ""), c = this.componentId + t;
    o.insertRules(c, c, i);
  }, r.removeStyles = function(t, n) {
    n.clearRules(this.componentId + t);
  }, r.renderStyles = function(t, n, o, s) {
    t > 2 && dn.registerId(this.componentId + t), this.removeStyles(t, o), this.createStyles(t, n, o, s);
  }, e;
}();
function Js(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  var o = Ct.apply(void 0, [e].concat(t)), s = "sc-global-" + sr(JSON.stringify(o)), i = new Ks(o, s);
  function c(a) {
    var u = wo(), d = So(), y = lt(Rt), C = ue(u.allocateGSInstance(s)).current;
    return process.env.NODE_ENV !== "production" && bt.Children.count(a.children) && console.warn("The global style component " + s + " was given child JSX. createGlobalStyle does not render children."), process.env.NODE_ENV !== "production" && o.some(function(v) {
      return typeof v == "string" && v.indexOf("@import") !== -1;
    }) && console.warn("Please do not use @import CSS syntax in createGlobalStyle at this time, as the CSSOM APIs we use in production do not handle it well. Instead, we recommend using a library such as react-helmet to inject a typical <link> meta tag to the stylesheet, or simply embedding it manually in your index.html <head> section for a simpler app."), u.server && l(C, a, u, y, d), pn(function() {
      if (!u.server)
        return l(C, a, u, y, d), function() {
          return i.removeStyles(C, u);
        };
    }, [C, a, u, y, d]), null;
  }
  function l(a, u, d, y, C) {
    if (i.isStatic)
      i.renderStyles(a, xs, d, C);
    else {
      var v = qe({}, u, { theme: Mo(u, y, c.defaultProps) });
      i.renderStyles(a, v, d, C);
    }
  }
  return process.env.NODE_ENV !== "production" && $o(s), bt.memo(c);
}
function Ge(e) {
  process.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn("`keyframes` cannot be used on ReactNative, only on the web. To do animation in ReactNative please use Animated.");
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  var o = Ct.apply(void 0, [e].concat(t)).join(""), s = sr(o);
  return new Co(s, o);
}
var mn = function() {
  return lt(Rt);
};
process.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://www.styled-components.com/docs/basics#react-native`), process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && typeof window < "u" && (window["__styled-components-init__"] = window["__styled-components-init__"] || 0, window["__styled-components-init__"] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://s-c.sh/2BAXzed for more info.`), window["__styled-components-init__"] += 1);
const b = In;
var St = {}, qs = {
  get exports() {
    return St;
  },
  set exports(e) {
    St = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    var t = 1e3, n = 6e4, o = 36e5, s = "millisecond", i = "second", c = "minute", l = "hour", a = "day", u = "week", d = "month", y = "quarter", C = "year", v = "date", x = "Invalid Date", m = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, A = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, X = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(P) {
      var O = ["th", "st", "nd", "rd"], T = P % 100;
      return "[" + P + (O[(T - 20) % 10] || O[T] || O[0]) + "]";
    } }, N = function(P, O, T) {
      var j = String(P);
      return !j || j.length >= O ? P : "" + Array(O + 1 - j.length).join(T) + P;
    }, Z = { s: N, z: function(P) {
      var O = -P.utcOffset(), T = Math.abs(O), j = Math.floor(T / 60), I = T % 60;
      return (O <= 0 ? "+" : "-") + N(j, 2, "0") + ":" + N(I, 2, "0");
    }, m: function P(O, T) {
      if (O.date() < T.date())
        return -P(T, O);
      var j = 12 * (T.year() - O.year()) + (T.month() - O.month()), I = O.clone().add(j, d), M = T - I < 0, Y = O.clone().add(j + (M ? -1 : 1), d);
      return +(-(j + (T - I) / (M ? I - Y : Y - I)) || 0);
    }, a: function(P) {
      return P < 0 ? Math.ceil(P) || 0 : Math.floor(P);
    }, p: function(P) {
      return { M: d, y: C, w: u, d: a, D: v, h: l, m: c, s: i, ms: s, Q: y }[P] || String(P || "").toLowerCase().replace(/s$/, "");
    }, u: function(P) {
      return P === void 0;
    } }, w = "en", p = {};
    p[w] = X;
    var f = function(P) {
      return P instanceof F;
    }, D = function P(O, T, j) {
      var I;
      if (!O)
        return w;
      if (typeof O == "string") {
        var M = O.toLowerCase();
        p[M] && (I = M), T && (p[M] = T, I = M);
        var Y = O.split("-");
        if (!I && Y.length > 1)
          return P(Y[0]);
      } else {
        var q = O.name;
        p[q] = O, I = q;
      }
      return !j && I && (w = I), I || !j && w;
    }, $ = function(P, O) {
      if (f(P))
        return P.clone();
      var T = typeof O == "object" ? O : {};
      return T.date = P, T.args = arguments, new F(T);
    }, S = Z;
    S.l = D, S.i = f, S.w = function(P, O) {
      return $(P, { locale: O.$L, utc: O.$u, x: O.$x, $offset: O.$offset });
    };
    var F = function() {
      function P(T) {
        this.$L = D(T.locale, null, !0), this.parse(T);
      }
      var O = P.prototype;
      return O.parse = function(T) {
        this.$d = function(j) {
          var I = j.date, M = j.utc;
          if (I === null)
            return new Date(NaN);
          if (S.u(I))
            return new Date();
          if (I instanceof Date)
            return new Date(I);
          if (typeof I == "string" && !/Z$/i.test(I)) {
            var Y = I.match(m);
            if (Y) {
              var q = Y[2] - 1 || 0, oe = (Y[7] || "0").substring(0, 3);
              return M ? new Date(Date.UTC(Y[1], q, Y[3] || 1, Y[4] || 0, Y[5] || 0, Y[6] || 0, oe)) : new Date(Y[1], q, Y[3] || 1, Y[4] || 0, Y[5] || 0, Y[6] || 0, oe);
            }
          }
          return new Date(I);
        }(T), this.$x = T.x || {}, this.init();
      }, O.init = function() {
        var T = this.$d;
        this.$y = T.getFullYear(), this.$M = T.getMonth(), this.$D = T.getDate(), this.$W = T.getDay(), this.$H = T.getHours(), this.$m = T.getMinutes(), this.$s = T.getSeconds(), this.$ms = T.getMilliseconds();
      }, O.$utils = function() {
        return S;
      }, O.isValid = function() {
        return this.$d.toString() !== x;
      }, O.isSame = function(T, j) {
        var I = $(T);
        return this.startOf(j) <= I && I <= this.endOf(j);
      }, O.isAfter = function(T, j) {
        return $(T) < this.startOf(j);
      }, O.isBefore = function(T, j) {
        return this.endOf(j) < $(T);
      }, O.$g = function(T, j, I) {
        return S.u(T) ? this[j] : this.set(I, T);
      }, O.unix = function() {
        return Math.floor(this.valueOf() / 1e3);
      }, O.valueOf = function() {
        return this.$d.getTime();
      }, O.startOf = function(T, j) {
        var I = this, M = !!S.u(j) || j, Y = S.p(T), q = function(E, ee) {
          var V = S.w(I.$u ? Date.UTC(I.$y, ee, E) : new Date(I.$y, ee, E), I);
          return M ? V : V.endOf(a);
        }, oe = function(E, ee) {
          return S.w(I.toDate()[E].apply(I.toDate("s"), (M ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(ee)), I);
        }, B = this.$W, R = this.$M, L = this.$D, ne = "set" + (this.$u ? "UTC" : "");
        switch (Y) {
          case C:
            return M ? q(1, 0) : q(31, 11);
          case d:
            return M ? q(1, R) : q(0, R + 1);
          case u:
            var k = this.$locale().weekStart || 0, G = (B < k ? B + 7 : B) - k;
            return q(M ? L - G : L + (6 - G), R);
          case a:
          case v:
            return oe(ne + "Hours", 0);
          case l:
            return oe(ne + "Minutes", 1);
          case c:
            return oe(ne + "Seconds", 2);
          case i:
            return oe(ne + "Milliseconds", 3);
          default:
            return this.clone();
        }
      }, O.endOf = function(T) {
        return this.startOf(T, !1);
      }, O.$set = function(T, j) {
        var I, M = S.p(T), Y = "set" + (this.$u ? "UTC" : ""), q = (I = {}, I[a] = Y + "Date", I[v] = Y + "Date", I[d] = Y + "Month", I[C] = Y + "FullYear", I[l] = Y + "Hours", I[c] = Y + "Minutes", I[i] = Y + "Seconds", I[s] = Y + "Milliseconds", I)[M], oe = M === a ? this.$D + (j - this.$W) : j;
        if (M === d || M === C) {
          var B = this.clone().set(v, 1);
          B.$d[q](oe), B.init(), this.$d = B.set(v, Math.min(this.$D, B.daysInMonth())).$d;
        } else
          q && this.$d[q](oe);
        return this.init(), this;
      }, O.set = function(T, j) {
        return this.clone().$set(T, j);
      }, O.get = function(T) {
        return this[S.p(T)]();
      }, O.add = function(T, j) {
        var I, M = this;
        T = Number(T);
        var Y = S.p(j), q = function(R) {
          var L = $(M);
          return S.w(L.date(L.date() + Math.round(R * T)), M);
        };
        if (Y === d)
          return this.set(d, this.$M + T);
        if (Y === C)
          return this.set(C, this.$y + T);
        if (Y === a)
          return q(1);
        if (Y === u)
          return q(7);
        var oe = (I = {}, I[c] = n, I[l] = o, I[i] = t, I)[Y] || 1, B = this.$d.getTime() + T * oe;
        return S.w(B, this);
      }, O.subtract = function(T, j) {
        return this.add(-1 * T, j);
      }, O.format = function(T) {
        var j = this, I = this.$locale();
        if (!this.isValid())
          return I.invalidDate || x;
        var M = T || "YYYY-MM-DDTHH:mm:ssZ", Y = S.z(this), q = this.$H, oe = this.$m, B = this.$M, R = I.weekdays, L = I.months, ne = function(ee, V, W, g) {
          return ee && (ee[V] || ee(j, M)) || W[V].slice(0, g);
        }, k = function(ee) {
          return S.s(q % 12 || 12, ee, "0");
        }, G = I.meridiem || function(ee, V, W) {
          var g = ee < 12 ? "AM" : "PM";
          return W ? g.toLowerCase() : g;
        }, E = { YY: String(this.$y).slice(-2), YYYY: this.$y, M: B + 1, MM: S.s(B + 1, 2, "0"), MMM: ne(I.monthsShort, B, L, 3), MMMM: ne(L, B), D: this.$D, DD: S.s(this.$D, 2, "0"), d: String(this.$W), dd: ne(I.weekdaysMin, this.$W, R, 2), ddd: ne(I.weekdaysShort, this.$W, R, 3), dddd: R[this.$W], H: String(q), HH: S.s(q, 2, "0"), h: k(1), hh: k(2), a: G(q, oe, !0), A: G(q, oe, !1), m: String(oe), mm: S.s(oe, 2, "0"), s: String(this.$s), ss: S.s(this.$s, 2, "0"), SSS: S.s(this.$ms, 3, "0"), Z: Y };
        return M.replace(A, function(ee, V) {
          return V || E[ee] || Y.replace(":", "");
        });
      }, O.utcOffset = function() {
        return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
      }, O.diff = function(T, j, I) {
        var M, Y = S.p(j), q = $(T), oe = (q.utcOffset() - this.utcOffset()) * n, B = this - q, R = S.m(this, q);
        return R = (M = {}, M[C] = R / 12, M[d] = R, M[y] = R / 3, M[u] = (B - oe) / 6048e5, M[a] = (B - oe) / 864e5, M[l] = B / o, M[c] = B / n, M[i] = B / t, M)[Y] || B, I ? R : S.a(R);
      }, O.daysInMonth = function() {
        return this.endOf(d).$D;
      }, O.$locale = function() {
        return p[this.$L];
      }, O.locale = function(T, j) {
        if (!T)
          return this.$L;
        var I = this.clone(), M = D(T, j, !0);
        return M && (I.$L = M), I;
      }, O.clone = function() {
        return S.w(this.$d, this);
      }, O.toDate = function() {
        return new Date(this.valueOf());
      }, O.toJSON = function() {
        return this.isValid() ? this.toISOString() : null;
      }, O.toISOString = function() {
        return this.$d.toISOString();
      }, O.toString = function() {
        return this.$d.toUTCString();
      }, P;
    }(), H = F.prototype;
    return $.prototype = H, [["$ms", s], ["$s", i], ["$m", c], ["$H", l], ["$W", a], ["$M", d], ["$y", C], ["$D", v]].forEach(function(P) {
      H[P[1]] = function(O) {
        return this.$g(O, P[0], P[1]);
      };
    }), $.extend = function(P, O) {
      return P.$i || (P(O, F, $), P.$i = !0), $;
    }, $.locale = D, $.isDayjs = f, $.unix = function(P) {
      return $(1e3 * P);
    }, $.en = p[w], $.Ls = p, $.p = {}, $;
  });
})(qs);
const Je = St;
var Yn = {}, Qs = {
  get exports() {
    return Yn;
  },
  set exports(e) {
    Yn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    var t = "minute", n = /[+-]\d\d(?::?\d\d)?/g, o = /([+-]|\d\d)/g;
    return function(s, i, c) {
      var l = i.prototype;
      c.utc = function(x) {
        var m = { date: x, utc: !0, args: arguments };
        return new i(m);
      }, l.utc = function(x) {
        var m = c(this.toDate(), { locale: this.$L, utc: !0 });
        return x ? m.add(this.utcOffset(), t) : m;
      }, l.local = function() {
        return c(this.toDate(), { locale: this.$L, utc: !1 });
      };
      var a = l.parse;
      l.parse = function(x) {
        x.utc && (this.$u = !0), this.$utils().u(x.$offset) || (this.$offset = x.$offset), a.call(this, x);
      };
      var u = l.init;
      l.init = function() {
        if (this.$u) {
          var x = this.$d;
          this.$y = x.getUTCFullYear(), this.$M = x.getUTCMonth(), this.$D = x.getUTCDate(), this.$W = x.getUTCDay(), this.$H = x.getUTCHours(), this.$m = x.getUTCMinutes(), this.$s = x.getUTCSeconds(), this.$ms = x.getUTCMilliseconds();
        } else
          u.call(this);
      };
      var d = l.utcOffset;
      l.utcOffset = function(x, m) {
        var A = this.$utils().u;
        if (A(x))
          return this.$u ? 0 : A(this.$offset) ? d.call(this) : this.$offset;
        if (typeof x == "string" && (x = function(w) {
          w === void 0 && (w = "");
          var p = w.match(n);
          if (!p)
            return null;
          var f = ("" + p[0]).match(o) || ["-", 0, 0], D = f[0], $ = 60 * +f[1] + +f[2];
          return $ === 0 ? 0 : D === "+" ? $ : -$;
        }(x), x === null))
          return this;
        var X = Math.abs(x) <= 16 ? 60 * x : x, N = this;
        if (m)
          return N.$offset = X, N.$u = x === 0, N;
        if (x !== 0) {
          var Z = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
          (N = this.local().add(X + Z, t)).$offset = X, N.$x.$localOffset = Z;
        } else
          N = this.utc();
        return N;
      };
      var y = l.format;
      l.format = function(x) {
        var m = x || (this.$u ? "YYYY-MM-DDTHH:mm:ss[Z]" : "");
        return y.call(this, m);
      }, l.valueOf = function() {
        var x = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
        return this.$d.valueOf() - 6e4 * x;
      }, l.isUTC = function() {
        return !!this.$u;
      }, l.toISOString = function() {
        return this.toDate().toISOString();
      }, l.toString = function() {
        return this.toDate().toUTCString();
      };
      var C = l.toDate;
      l.toDate = function(x) {
        return x === "s" && this.$offset ? c(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate() : C.call(this);
      };
      var v = l.diff;
      l.diff = function(x, m, A) {
        if (x && this.$u === x.$u)
          return v.call(this, x, m, A);
        var X = this.local(), N = c(x).local();
        return v.call(X, N, m, A);
      };
    };
  });
})(Qs);
const ei = Yn;
var Ln = {}, ti = {
  get exports() {
    return Ln;
  },
  set exports(e) {
    Ln = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    var t = "week", n = "year";
    return function(o, s, i) {
      var c = s.prototype;
      c.week = function(l) {
        if (l === void 0 && (l = null), l !== null)
          return this.add(7 * (l - this.week()), "day");
        var a = this.$locale().yearStart || 1;
        if (this.month() === 11 && this.date() > 25) {
          var u = i(this).startOf(n).add(1, n).date(a), d = i(this).endOf(t);
          if (u.isBefore(d))
            return 1;
        }
        var y = i(this).startOf(n).date(a).startOf(t).subtract(1, "millisecond"), C = this.diff(y, t, !0);
        return C < 0 ? i(this).startOf("week").week() : Math.ceil(C);
      }, c.weeks = function(l) {
        return l === void 0 && (l = null), this.week(l);
      };
    };
  });
})(ti);
const ni = Ln;
var Rn = {}, ri = {
  get exports() {
    return Rn;
  },
  set exports(e) {
    Rn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    return function(t, n, o) {
      n.prototype.dayOfYear = function(s) {
        var i = Math.round((o(this).startOf("day") - o(this).startOf("year")) / 864e5) + 1;
        return s == null ? i : this.add(s - i, "day");
      };
    };
  });
})(ri);
const oi = Rn;
var Nn = {}, si = {
  get exports() {
    return Nn;
  },
  set exports(e) {
    Nn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    var t = "day";
    return function(n, o, s) {
      var i = function(a) {
        return a.add(4 - a.isoWeekday(), t);
      }, c = o.prototype;
      c.isoWeekYear = function() {
        return i(this).year();
      }, c.isoWeek = function(a) {
        if (!this.$utils().u(a))
          return this.add(7 * (a - this.isoWeek()), t);
        var u, d, y, C, v = i(this), x = (u = this.isoWeekYear(), d = this.$u, y = (d ? s.utc : s)().year(u).startOf("year"), C = 4 - y.isoWeekday(), y.isoWeekday() > 4 && (C += 7), y.add(C, t));
        return v.diff(x, "week") + 1;
      }, c.isoWeekday = function(a) {
        return this.$utils().u(a) ? this.day() || 7 : this.day(this.day() % 7 ? a : a - 7);
      };
      var l = c.startOf;
      c.startOf = function(a, u) {
        var d = this.$utils(), y = !!d.u(u) || u;
        return d.p(a) === "isoweek" ? y ? this.date(this.date() - (this.isoWeekday() - 1)).startOf("day") : this.date(this.date() - 1 - (this.isoWeekday() - 1) + 7).endOf("day") : l.bind(this)(a, u);
      };
    };
  });
})(si);
const ii = Nn;
var Fn = {}, ai = {
  get exports() {
    return Fn;
  },
  set exports(e) {
    Fn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    return function(t, n, o) {
      n.prototype.isBetween = function(s, i, c, l) {
        var a = o(s), u = o(i), d = (l = l || "()")[0] === "(", y = l[1] === ")";
        return (d ? this.isAfter(a, c) : !this.isBefore(a, c)) && (y ? this.isBefore(u, c) : !this.isAfter(u, c)) || (d ? this.isBefore(a, c) : !this.isAfter(a, c)) && (y ? this.isAfter(u, c) : !this.isBefore(u, c));
      };
    };
  });
})(ai);
const ci = Fn;
var zn = {}, li = {
  get exports() {
    return zn;
  },
  set exports(e) {
    zn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    return function(t, n) {
      n.prototype.isSameOrBefore = function(o, s) {
        return this.isSame(o, s) || this.isBefore(o, s);
      };
    };
  });
})(li);
const di = zn;
var Hn = {}, ui = {
  get exports() {
    return Hn;
  },
  set exports(e) {
    Hn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    return function(t, n) {
      n.prototype.isSameOrAfter = function(o, s) {
        return this.isSame(o, s) || this.isAfter(o, s);
      };
    };
  });
})(ui);
const fi = Hn;
var Bn = {}, hi = {
  get exports() {
    return Bn;
  },
  set exports(e) {
    Bn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    var t, n, o = 1e3, s = 6e4, i = 36e5, c = 864e5, l = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, a = 31536e6, u = 2592e6, d = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/, y = { years: a, months: u, days: c, hours: i, minutes: s, seconds: o, milliseconds: 1, weeks: 6048e5 }, C = function(w) {
      return w instanceof Z;
    }, v = function(w, p, f) {
      return new Z(w, f, p.$l);
    }, x = function(w) {
      return n.p(w) + "s";
    }, m = function(w) {
      return w < 0;
    }, A = function(w) {
      return m(w) ? Math.ceil(w) : Math.floor(w);
    }, X = function(w) {
      return Math.abs(w);
    }, N = function(w, p) {
      return w ? m(w) ? { negative: !0, format: "" + X(w) + p } : { negative: !1, format: "" + w + p } : { negative: !1, format: "" };
    }, Z = function() {
      function w(f, D, $) {
        var S = this;
        if (this.$d = {}, this.$l = $, f === void 0 && (this.$ms = 0, this.parseFromMilliseconds()), D)
          return v(f * y[x(D)], this);
        if (typeof f == "number")
          return this.$ms = f, this.parseFromMilliseconds(), this;
        if (typeof f == "object")
          return Object.keys(f).forEach(function(P) {
            S.$d[x(P)] = f[P];
          }), this.calMilliseconds(), this;
        if (typeof f == "string") {
          var F = f.match(d);
          if (F) {
            var H = F.slice(2).map(function(P) {
              return P != null ? Number(P) : 0;
            });
            return this.$d.years = H[0], this.$d.months = H[1], this.$d.weeks = H[2], this.$d.days = H[3], this.$d.hours = H[4], this.$d.minutes = H[5], this.$d.seconds = H[6], this.calMilliseconds(), this;
          }
        }
        return this;
      }
      var p = w.prototype;
      return p.calMilliseconds = function() {
        var f = this;
        this.$ms = Object.keys(this.$d).reduce(function(D, $) {
          return D + (f.$d[$] || 0) * y[$];
        }, 0);
      }, p.parseFromMilliseconds = function() {
        var f = this.$ms;
        this.$d.years = A(f / a), f %= a, this.$d.months = A(f / u), f %= u, this.$d.days = A(f / c), f %= c, this.$d.hours = A(f / i), f %= i, this.$d.minutes = A(f / s), f %= s, this.$d.seconds = A(f / o), f %= o, this.$d.milliseconds = f;
      }, p.toISOString = function() {
        var f = N(this.$d.years, "Y"), D = N(this.$d.months, "M"), $ = +this.$d.days || 0;
        this.$d.weeks && ($ += 7 * this.$d.weeks);
        var S = N($, "D"), F = N(this.$d.hours, "H"), H = N(this.$d.minutes, "M"), P = this.$d.seconds || 0;
        this.$d.milliseconds && (P += this.$d.milliseconds / 1e3);
        var O = N(P, "S"), T = f.negative || D.negative || S.negative || F.negative || H.negative || O.negative, j = F.format || H.format || O.format ? "T" : "", I = (T ? "-" : "") + "P" + f.format + D.format + S.format + j + F.format + H.format + O.format;
        return I === "P" || I === "-P" ? "P0D" : I;
      }, p.toJSON = function() {
        return this.toISOString();
      }, p.format = function(f) {
        var D = f || "YYYY-MM-DDTHH:mm:ss", $ = { Y: this.$d.years, YY: n.s(this.$d.years, 2, "0"), YYYY: n.s(this.$d.years, 4, "0"), M: this.$d.months, MM: n.s(this.$d.months, 2, "0"), D: this.$d.days, DD: n.s(this.$d.days, 2, "0"), H: this.$d.hours, HH: n.s(this.$d.hours, 2, "0"), m: this.$d.minutes, mm: n.s(this.$d.minutes, 2, "0"), s: this.$d.seconds, ss: n.s(this.$d.seconds, 2, "0"), SSS: n.s(this.$d.milliseconds, 3, "0") };
        return D.replace(l, function(S, F) {
          return F || String($[S]);
        });
      }, p.as = function(f) {
        return this.$ms / y[x(f)];
      }, p.get = function(f) {
        var D = this.$ms, $ = x(f);
        return $ === "milliseconds" ? D %= 1e3 : D = $ === "weeks" ? A(D / y[$]) : this.$d[$], D === 0 ? 0 : D;
      }, p.add = function(f, D, $) {
        var S;
        return S = D ? f * y[x(D)] : C(f) ? f.$ms : v(f, this).$ms, v(this.$ms + S * ($ ? -1 : 1), this);
      }, p.subtract = function(f, D) {
        return this.add(f, D, !0);
      }, p.locale = function(f) {
        var D = this.clone();
        return D.$l = f, D;
      }, p.clone = function() {
        return v(this.$ms, this);
      }, p.humanize = function(f) {
        return t().add(this.$ms, "ms").locale(this.$l).fromNow(!f);
      }, p.milliseconds = function() {
        return this.get("milliseconds");
      }, p.asMilliseconds = function() {
        return this.as("milliseconds");
      }, p.seconds = function() {
        return this.get("seconds");
      }, p.asSeconds = function() {
        return this.as("seconds");
      }, p.minutes = function() {
        return this.get("minutes");
      }, p.asMinutes = function() {
        return this.as("minutes");
      }, p.hours = function() {
        return this.get("hours");
      }, p.asHours = function() {
        return this.as("hours");
      }, p.days = function() {
        return this.get("days");
      }, p.asDays = function() {
        return this.as("days");
      }, p.weeks = function() {
        return this.get("weeks");
      }, p.asWeeks = function() {
        return this.as("weeks");
      }, p.months = function() {
        return this.get("months");
      }, p.asMonths = function() {
        return this.as("months");
      }, p.years = function() {
        return this.get("years");
      }, p.asYears = function() {
        return this.as("years");
      }, w;
    }();
    return function(w, p, f) {
      t = f, n = f().$utils(), f.duration = function(S, F) {
        var H = f.locale();
        return v(S, { $l: H }, F);
      }, f.isDuration = C;
      var D = p.prototype.add, $ = p.prototype.subtract;
      p.prototype.add = function(S, F) {
        return C(S) && (S = S.asMilliseconds()), D.bind(this)(S, F);
      }, p.prototype.subtract = function(S, F) {
        return C(S) && (S = S.asMilliseconds()), $.bind(this)(S, F);
      };
    };
  });
})(hi);
const pi = Bn;
Je.extend(ei);
Je.extend(ni);
Je.extend(oi);
Je.extend(ii);
Je.extend(ci);
Je.extend(di);
Je.extend(fi);
Je.extend(pi);
const Q = (e) => Je.utc(e), Eo = () => {
  const e = new Date();
  return new Date(
    Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds())
  );
};
let _o = Eo;
const mi = (e) => {
  _o = e ?? Eo;
}, _e = () => Je.utc(_o()), Zt = "reactSchedulerOutsideWrapper", Ve = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif", gi = Js`

  #${Zt} {
    font-family: ${Ve};
    box-sizing: border-box;
    line-height: 1.15;
    -webkit-text-size-adjust: 100%;
    margin: 0;
  }

 #${Zt} *,
 #${Zt} *:before,
 #${Zt} *:after {
    box-sizing: inherit;
    font-family: inherit;
    line-height: inherit;
  }
`, yi = {
  mode: "light",
  navHeight: "44px",
  colors: {
    background: "#FFFFFF",
    gridBackground: "#FFFFFF",
    primary: "#F8F8FD",
    secondary: "#E6F3FF",
    tertiary: "#C9E5FF",
    textPrimary: "#1C222F",
    textSecondary: "#FFFFFF",
    placeholder: "#777777",
    button: "#FFFFFF",
    border: "#D2D2D2",
    tooltip: "#3B3C5F",
    hover: "#E6F3FF",
    disabled: "#777777",
    warning: "#EF4444",
    defaultTile: "#728DE2",
    accent: "#0A11EB",
    currentDay: "#B3D9FF",
    today: "#0F7D66",
    subcontractBg: "#FFF7ED",
    subcontractBorder: "#F59E0B",
    subcontractText: "#92400E",
    unassignedBorder: "#F59E0B",
    unassignedText: "#92400E"
  }
}, vi = {
  mode: "dark",
  navHeight: "44px",
  colors: {
    background: "#161B22",
    gridBackground: "#1E252E",
    primary: "#303b49",
    secondary: "#444e5b",
    tertiary: "#6E757F",
    textPrimary: "#DADCE0",
    textSecondary: "#EAEBED",
    placeholder: "#bbbbbb",
    button: "#60676f",
    border: "#2C333A",
    hover: "#303439",
    tooltip: "#3B3C5F",
    disabled: "#38414a",
    warning: "#FF4C4C",
    defaultTile: "#728DE2",
    accent: "#1798c2",
    currentDay: "#2A4A6B",
    today: "#2DD4BF",
    subcontractBg: "#422006",
    subcontractBorder: "#D97706",
    subcontractText: "#FCD34D",
    unassignedBorder: "#D97706",
    unassignedText: "#FCD34D"
  }
}, zt = `
margin: 0;
padding: 0;
`, $t = `
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
`;
b.div`
  margin: 10rem 10rem;
  position: relative;
  width: 40vw;
  height: 40vh;
`;
const Pe = 50, et = 24, Mt = 16, Ot = 40, un = Ot + Mt + et, Nt = 84, ye = 56, ze = 196, Xe = 12, Re = 50, Ft = 24, Ut = 16, Wn = 40, xi = Ft + Ut + Wn, Er = 24, _r = 52, pt = {
  topRow: `600 14px ${Ve}`,
  middleRow: `400 10px ${Ve}`,
  bottomRow: {
    name: `600 14px ${Ve}`,
    number: `600 10px ${Ve}`,
    hoursInDay: `400 9px ${Ve}`
  }
}, It = 3, To = 12, fn = 24, Po = "reactSchedulerCanvasHeaderWrapper", Ao = "reactSchedulerCanvasWrapper", ct = Zt, bi = 4, gn = 48, ft = 5, wi = 40, Tr = 8, ir = et / 2 + 2, Oo = Mt / 2 + et + 1, Pr = 2, Ye = 60, He = 21, Io = 58, Yo = "reactSchedulerBody", Ar = (e) => e % 4 === 0 && e % 100 > 0 || e % 400 === 0 ? 366 : 365, ar = (e) => {
  const r = e.day();
  return r !== 0 && r !== 6;
}, Lo = (e, r) => Q(`${e.year}-${e.month + 1}-${e.dayOfMonth}`).add(r, "months").daysInMonth(), Ro = (e) => ({
  hour: e.hour(),
  dayName: e.format("ddd"),
  dayOfMonth: e.date(),
  weekOfYear: e.isoWeek(),
  month: e.month(),
  monthName: e.format("MMMM"),
  isBusinessDay: ar(e),
  isCurrentDay: e.isSame(_e(), "day"),
  year: parseInt(e.format("YYYY"))
}), cr = (e, r, t, n, o, s, i, c = !1) => {
  s ? e.fillStyle = i.colors.currentDay : o ? e.fillStyle = "transparent" : e.fillStyle = i.mode === "dark" ? i.colors.primary : "#F2F6F4", e.beginPath(), e.setLineDash([]), e.fillRect(r, t, n, ye);
  const l = i.mode === "dark";
  e.strokeStyle = l ? i.colors.border : "#EEF3F0", e.beginPath(), e.moveTo(r + n - 0.5, t), e.lineTo(r + n - 0.5, t + ye), e.stroke(), e.strokeStyle = l ? i.colors.border : "#E4EAE7", e.beginPath(), e.moveTo(r, t + 0.5), e.lineTo(r + n, t + 0.5), e.stroke(), c && (e.strokeStyle = l ? i.colors.today : "#5C8374", e.beginPath(), e.moveTo(r + 0.5, t), e.lineTo(r + 0.5, t + ye), e.stroke());
}, lr = (e, r) => {
  let t = 0;
  for (const n of r)
    n <= e && t++;
  return t * He;
}, Si = (e, r, t, n, o, s = []) => {
  for (let i = 0; i < r; i++) {
    const c = lr(i, s);
    for (let l = 0; l <= t; l++) {
      const a = Q(`${n.year}-${n.month + 1}-${n.dayOfMonth}`).add(
        l,
        "days"
      ), u = a.isSame(_e(), "day"), d = a.date() === 1;
      cr(
        e,
        l * Pe,
        i * ye + c,
        Pe,
        ar(a),
        u,
        o,
        d
      );
    }
  }
}, Ci = (e, r, t, n) => {
  e.setLineDash([5, 5]), e.strokeStyle = n.colors.border, e.moveTo(r + 0.5, 0.5), e.lineTo(r + 0.5, t + 0.5), e.stroke();
}, $i = (e, r, t, n, o, s = []) => {
  let i = 0, c = -(n.dayOfMonth - 1) * Xe;
  const l = r * ye + s.length * He;
  for (let a = 0; a <= t; a++) {
    const d = Q(`${n.year}-${n.month + 1}-${n.dayOfMonth}`).add(
      a,
      "weeks"
    ).isSame(_e(), "week");
    for (let y = 0; y < r; y++) {
      const C = lr(y, s);
      cr(e, i, y * ye + C, Nt, !0, d, o);
    }
    i += Nt;
  }
  for (let a = 0; a < t; a++) {
    const u = Lo(n, a) * Xe;
    Ci(e, c, l, o), c += u;
  }
}, Mi = (e, r, t, n, o, s = []) => {
  const i = Q(`${n.year}-${n.month + 1}-${n.dayOfMonth + 1}`);
  for (let c = 0; c < r; c++) {
    const l = lr(c, s);
    for (let a = 0; a <= t; a++) {
      let u;
      a === Math.floor(t / 2) ? u = _e() : a > Math.floor(t / 2) ? u = _e().add(a - Math.floor(t / 2), "hours") : u = _e().subtract(Math.floor(t / 2) - c, "hours");
      const d = i.isSame(_e(), "day") && u.isSame(_e(), "hour");
      cr(
        e,
        a * Re + Re / 2 - 0.5,
        c * ye + l,
        Re,
        ar(u),
        d,
        o
      );
    }
  }
}, ki = (e, r, t, n, o = "group") => {
  const s = t * ye + r * He, i = e.canvas.width;
  e.fillStyle = o === "subcontract" ? n.colors.subcontractBorder + "40" : o === "provider" ? n.colors.subcontractBorder + "2E" : o === "warning" ? n.colors.unassignedBorder + "26" : n.mode === "dark" ? n.colors.primary + "80" : "#E9EFEC", e.fillRect(0, s, i, He);
}, Di = (e, r, t, n, o, s, i = [], c = -1, l = -1, a = []) => {
  if (e.clearRect(0, 0, e.canvas.width, e.canvas.height), !!document.getElementById(Ao)) {
    switch (r) {
      case 0:
        $i(e, t, n, o, s, i);
        break;
      case 1:
        Si(e, t, n, o, s, i);
        break;
      case 2:
        Mi(e, t, n, o, s, i);
        break;
    }
    for (let d = 0; d < i.length; d++) {
      const y = d === c ? "subcontract" : d === l ? "warning" : a.includes(d) ? "provider" : "group";
      ki(e, d, i[d], s, y);
    }
    if (r === 1) {
      const d = Q(`${o.year}-${o.month + 1}-${o.dayOfMonth}`), y = t * ye + i.length * He;
      e.strokeStyle = s.mode === "dark" ? s.colors.today : "#5C8374", e.setLineDash([]);
      for (let C = 0; C <= n; C++)
        if (d.add(C, "days").date() === 1) {
          const v = C * Pe + 0.5;
          e.beginPath(), e.moveTo(v, 0), e.lineTo(v, y), e.stroke();
        }
    }
  }
};
var Ei = "Expected a function", Or = 0 / 0, _i = "[object Symbol]", Ti = /^\s+|\s+$/g, Pi = /^[-+]0x[0-9a-f]+$/i, Ai = /^0b[01]+$/i, Oi = /^0o[0-7]+$/i, Ii = parseInt, Yi = typeof Le == "object" && Le && Le.Object === Object && Le, Li = typeof self == "object" && self && self.Object === Object && self, Ri = Yi || Li || Function("return this")(), Ni = Object.prototype, Fi = Ni.toString, zi = Math.max, Hi = Math.min, Cn = function() {
  return Ri.Date.now();
};
function Bi(e, r, t) {
  var n, o, s, i, c, l, a = 0, u = !1, d = !1, y = !0;
  if (typeof e != "function")
    throw new TypeError(Ei);
  r = Ir(r) || 0, jn(t) && (u = !!t.leading, d = "maxWait" in t, s = d ? zi(Ir(t.maxWait) || 0, r) : s, y = "trailing" in t ? !!t.trailing : y);
  function C(p) {
    var f = n, D = o;
    return n = o = void 0, a = p, i = e.apply(D, f), i;
  }
  function v(p) {
    return a = p, c = setTimeout(A, r), u ? C(p) : i;
  }
  function x(p) {
    var f = p - l, D = p - a, $ = r - f;
    return d ? Hi($, s - D) : $;
  }
  function m(p) {
    var f = p - l, D = p - a;
    return l === void 0 || f >= r || f < 0 || d && D >= s;
  }
  function A() {
    var p = Cn();
    if (m(p))
      return X(p);
    c = setTimeout(A, x(p));
  }
  function X(p) {
    return c = void 0, y && n ? C(p) : (n = o = void 0, i);
  }
  function N() {
    c !== void 0 && clearTimeout(c), a = 0, n = l = o = c = void 0;
  }
  function Z() {
    return c === void 0 ? i : X(Cn());
  }
  function w() {
    var p = Cn(), f = m(p);
    if (n = arguments, o = this, l = p, f) {
      if (c === void 0)
        return v(l);
      if (d)
        return c = setTimeout(A, r), C(l);
    }
    return c === void 0 && (c = setTimeout(A, r)), i;
  }
  return w.cancel = N, w.flush = Z, w;
}
function jn(e) {
  var r = typeof e;
  return !!e && (r == "object" || r == "function");
}
function Wi(e) {
  return !!e && typeof e == "object";
}
function ji(e) {
  return typeof e == "symbol" || Wi(e) && Fi.call(e) == _i;
}
function Ir(e) {
  if (typeof e == "number")
    return e;
  if (ji(e))
    return Or;
  if (jn(e)) {
    var r = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = jn(r) ? r + "" : r;
  }
  if (typeof e != "string")
    return e === 0 ? e : +e;
  e = e.replace(Ti, "");
  var t = Ai.test(e);
  return t || Oi.test(e) ? Ii(e.slice(2), t ? 2 : 8) : Pi.test(e) ? Or : +e;
}
var Zn = Bi;
const sn = [0, 1, 2];
var Xt = /* @__PURE__ */ ((e) => (e[e.Tour = 0] = "Tour", e[e.Transfer = 1] = "Transfer", e))(Xt || {});
const No = (e) => sn.includes(e), Pt = (e) => {
  var n;
  const t = (((n = document.getElementById(ct)) == null ? void 0 : n.clientWidth) || 0) - ze;
  switch (e) {
    case 1:
      return Math.ceil(t / Pe) * It;
    case 2:
      return Math.ceil(t / Re) * It;
    default:
      return Math.ceil(t / Nt) * It;
  }
}, Zi = (e) => Pt(e) / It, yn = (e, r) => {
  const t = Pt(r) / 2;
  let n;
  switch (r) {
    case 1:
      n = e.subtract(t, "days");
      break;
    case 2:
      n = e.subtract(t, "hours");
      break;
    default:
      n = e.subtract(t, "weeks");
      break;
  }
  let o;
  switch (r) {
    case 1:
      o = e.add(t, "days");
      break;
    case 2:
      o = e.add(t, "hours");
      break;
    default:
      o = e.add(t, "weeks");
      break;
  }
  return {
    startDate: n,
    endDate: o
  };
}, Vi = (e, r) => {
  const t = yn(e, r);
  return {
    startDate: t.startDate.toDate(),
    endDate: t.endDate.toDate()
  };
}, dr = () => {
  var t;
  const e = ((t = document.getElementById(ct)) == null ? void 0 : t.clientWidth) || 0;
  return Math.max(0, e - ze) * It;
}, Fo = Qn({
  handleGoNext: () => {
  },
  handleScrollNext: () => {
  },
  handleGoPrev: () => {
  },
  handleScrollPrev: () => {
  },
  handleGoToday: () => {
  },
  goToDate: () => {
  },
  zoomIn: () => {
  },
  zoomOut: () => {
  },
  setZoom: () => {
  },
  toggleDisplayActiveUnits: () => {
  },
  updateTilesCoords: () => {
  },
  tilesCoords: [],
  zoom: 0,
  isNextZoom: !1,
  isPrevZoom: !1,
  date: _e(),
  jumpDate: null,
  isLoading: !1,
  cols: 0,
  startDate: {
    hour: 0,
    dayName: "",
    dayOfMonth: 0,
    weekOfYear: 0,
    month: 0,
    monthName: "",
    isCurrentDay: !1,
    isBusinessDay: !1,
    year: 0
  },
  dayOfYear: 0,
  recordsThreshold: 0,
  config: {
    zoom: 0
  }
}), Gi = ({
  data: e,
  children: r,
  isLoading: t,
  config: n,
  defaultStartDate: o = _e(),
  onRangeChange: s,
  handleToggleDisplayActiveUnits: i,
  onClearFilterData: c,
  toolbarActions: l
}) => {
  const { zoom: a, maxRecordsPerPage: u = 50 } = n, [d, y] = he(a), [C, v] = he(_e()), [x, m] = he(null), [A, X] = he(!1), [N, Z] = he(Pt(d)), w = sn[d] !== sn[sn.length - 1], p = d !== 0, f = ke(() => Vi(C, d), [C, d]), D = yn(C, d).startDate, $ = Q(D).dayOfYear(), S = Ro(D), F = ue(null), H = ue(!1), P = ue(null), [O, T] = he([{ x: 0, y: 0 }]), j = ae(
    (V, W = "auto") => {
      var U, _, J, te;
      const g = dr();
      switch (V) {
        case "back":
          return (U = F.current) == null ? void 0 : U.scrollTo({
            behavior: W,
            left: g / 3
          });
        case "forward":
          return (_ = F.current) == null ? void 0 : _.scrollTo({
            behavior: W,
            left: g / 3
          });
        case "middle": {
          const K = g / It / 4;
          return (J = F.current) == null ? void 0 : J.scrollTo({
            behavior: W,
            left: g / 2 - K
          });
        }
        default:
          return (te = F.current) == null ? void 0 : te.scrollTo({
            behavior: W,
            left: g / 2
          });
      }
    },
    []
  ), I = (V) => {
    T(V);
  }, M = ae(
    (V) => {
      const W = Zi(d);
      let g;
      switch (d) {
        case 0:
          g = W * 7;
          break;
        case 1:
          g = W;
          break;
        case 2:
          g = Math.ceil(W / fn);
          break;
      }
      Zn(() => {
        switch ((V === "forward" || V === "back") && (H.current = !0), P.current = V, V) {
          case "back":
            v((_) => _.subtract(g, "days"));
            break;
          case "forward":
            v((_) => _.add(g, "days"));
            break;
          case "middle":
            v(_e());
            break;
        }
        s == null || s(f);
      }, 300)();
    },
    [s, f, d]
  );
  ge(() => {
    P.current && (j(P.current), P.current = null);
  }, [C, j]), ge(() => {
    F.current = document.getElementById(ct), Z(Pt(d));
  }, [d]), ge(() => {
    const V = () => Z(Pt(d));
    return window.addEventListener("resize", V), () => window.removeEventListener("resize", V);
  }, [d]), ge(() => {
    s == null || s(f);
  }, [s, f]), ge(() => {
    X(!1);
  }, [o]), ge(() => {
    A || (j("middle"), X(!0), v(o));
  }, [o, A, j]);
  const Y = () => {
    t || (v(
      (V) => d === 2 ? V.add(Er, "hours") : V.add(Pr, "weeks")
    ), s == null || s(f));
  }, q = ae(() => {
    t || M("forward");
  }, [t, M]), oe = () => {
    t || (v(
      (V) => d === 2 ? V.subtract(Er, "hours") : V.subtract(Pr, "weeks")
    ), s == null || s(f));
  }, B = ae(() => {
    !A || t || M("back");
  }, [A, t, M]), R = ae(() => {
    t || (P.current = "middle", v(_e()), m(null), s == null || s(f));
  }, [t, s, f]), L = ae(
    (V) => {
      if (t)
        return;
      const W = Q(V).startOf("day");
      W.isValid() && (P.current = "middle", v(W), m(W), s == null || s(f));
    },
    [t, s, f]
  );
  ge(() => {
    if (!x)
      return;
    const V = () => m(null);
    return document.addEventListener("mousedown", V, { once: !0 }), () => document.removeEventListener("mousedown", V);
  }, [x]);
  const ne = () => G(d + 1), k = () => G(d - 1), G = (V) => {
    No(V) && (y(V), Z(Pt(V)), s == null || s(f));
  }, E = () => i == null ? void 0 : i(), { Provider: ee } = Fo;
  return /* @__PURE__ */ h(
    ee,
    {
      value: {
        data: e,
        config: n,
        handleGoNext: Y,
        handleScrollNext: q,
        handleGoPrev: oe,
        handleScrollPrev: B,
        handleGoToday: R,
        goToDate: L,
        zoomIn: ne,
        zoomOut: k,
        setZoom: G,
        zoom: d,
        isNextZoom: w,
        isPrevZoom: p,
        date: C,
        jumpDate: x,
        isLoading: t,
        cols: N,
        startDate: S,
        dayOfYear: $,
        toggleDisplayActiveUnits: E,
        tilesCoords: O,
        updateTilesCoords: I,
        recordsThreshold: u,
        onClearFilterData: c,
        suppressNextSlideRef: H,
        toolbarActions: l
      },
      children: r
    }
  );
}, Qe = () => lt(Fo), zo = (e, r, t) => {
  const n = Math.max(0, r), o = Math.max(0, t);
  e.canvas.width = n * window.devicePixelRatio, e.canvas.height = o * window.devicePixelRatio, e.canvas.style.width = n + "px", e.canvas.style.height = o + "px", e.scale(window.devicePixelRatio, window.devicePixelRatio);
}, Ho = () => {
  var e;
  return typeof window < "u" && !!((e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches);
}, Bo = (e, r) => {
  if (r.length === 0)
    return e;
  let t = e, n = 0;
  for (const o of r) {
    const s = o * ye + n * He;
    if (e >= s + He)
      n++;
    else if (e >= s)
      return o * ye + n * He - n * He;
  }
  return t - n * He;
}, Ui = 5, Yr = (e, r) => {
  const t = Math.abs(r.x - e.x), n = Math.abs(r.y - e.y);
  return Math.sqrt(t * t + n * n) > Ui;
}, At = (e, r, t) => {
  const n = t.getBoundingClientRect();
  return {
    x: e - n.left + t.scrollLeft,
    y: r - n.top + t.scrollTop
  };
}, Xi = ({
  data: e,
  baseData: r,
  zoom: t,
  startDate: n,
  onEventDrop: o,
  onEventDrag: s,
  draggableConfig: i = {},
  gridRef: c,
  separatorRowIndices: l = []
}) => {
  const a = r ? r.length > 0 && r[0].data.length > 0 && !Array.isArray(r[0].data[0]) ? r.map((G) => ({ ...G, data: [G.data] })) : r : e, {
    enabled: u = !0,
    isDraggable: d,
    resourceOnly: y = !1,
    isValidDrop: C
  } = i, [v, x] = he("idle"), [m, A] = he(null), [X, N] = he({ x: 0, y: 0 }), [Z, w] = he({ width: 0, height: 48 }), [p, f] = he(null), [D, $] = he(!0), S = ue({ x: 0, y: 0 }), F = ue({ x: 0, y: 0 }), H = ue({ x: 0, y: 0 }), P = ue(null), O = ue(null), T = ue(0), j = ue(null), I = ae(
    (G) => !u || G.draggable === !1 ? !1 : d ? d(G) : !0,
    [u, d]
  ), M = ae(
    (G, E) => {
      const ee = Bo(E, l), V = Math.floor(ee / ye);
      let W;
      switch (t) {
        case 0:
          W = Xe * 7;
          break;
        case 1:
          W = Pe;
          break;
        case 2:
          W = Re;
          break;
        default:
          W = Pe;
      }
      const g = Math.floor(G / W);
      let U;
      const _ = _e().year(n.year).month(n.month).date(n.dayOfMonth).hour(n.hour).minute(0).second(0).millisecond(0);
      switch (t) {
        case 0:
          U = _.add(g * 7, "days").toDate();
          break;
        case 1:
          U = _.add(g, "days").toDate();
          break;
        case 2:
          U = _.add(g, "hours").toDate();
          break;
        default:
          U = _.toDate();
      }
      return { snappedDate: U, snappedResourceIndex: V };
    },
    [t, n, l]
  ), Y = ae(
    (G, E, ee, V) => {
      const W = [], g = E.getTime(), U = ee.getTime(), _ = a.find((te) => te.id === V);
      if (!_)
        return W;
      const J = [];
      for (const te of _.data)
        Array.isArray(te) ? J.push(...te) : J.push(te);
      for (const te of J) {
        if (te.segmentId === G.segmentId)
          continue;
        const K = te.startDate.getTime(), ce = te.endDate.getTime();
        if (g >= K && g < ce || U > K && U <= ce || g <= K && U >= ce) {
          const le = new Date(Math.max(g, K)), ve = new Date(Math.min(U, ce)), De = ve.getTime() - le.getTime();
          W.push({
            event: te,
            conflictStart: le,
            conflictEnd: ve,
            overlapDuration: De
          });
        }
      }
      return W;
    },
    [a]
  ), q = ae(
    (G, E, ee, V) => {
      const W = [], g = E.getTime(), U = ee.getTime(), _ = Q(E).format("YYYY-MM-DD"), J = a.find((K) => K.id === V);
      if (!J)
        return W;
      const te = [];
      for (const K of J.data)
        Array.isArray(K) ? te.push(...K) : te.push(K);
      for (const K of te) {
        if (K.segmentId === G.segmentId)
          continue;
        const ce = K.startDate.getTime(), me = K.endDate.getTime(), le = Q(K.startDate).format("YYYY-MM-DD"), ve = Q(K.endDate).format("YYYY-MM-DD"), De = Q(ee).format("YYYY-MM-DD");
        if (!(le === _ || ve === _ || le === De || ve === De || Q(K.startDate).isBefore(E, "day") && Q(K.endDate).isAfter(ee, "day")) || g >= ce && g < me || U > ce && U <= me || g <= ce && U >= me)
          continue;
        let pe, Ne;
        me <= g ? (pe = g - me, Ne = "before") : (pe = ce - U, Ne = "after"), W.push({
          event: K,
          timeGap: pe,
          position: Ne
        });
      }
      return W.sort((K, ce) => K.timeGap - ce.timeGap);
    },
    [a]
  ), oe = ae(
    (G, E, ee) => {
      const V = M(E, ee);
      let W, g;
      if (y)
        W = G.startDate, g = G.endDate;
      else {
        const me = Q(G.endDate).diff(G.startDate);
        W = V.snappedDate, g = Q(W).add(me, "milliseconds").toDate();
      }
      let U = 0, _ = "", J;
      for (const me of e) {
        const le = Math.max(me.data.length, 1);
        if (V.snappedResourceIndex < U + le) {
          _ = me.id, J = me.capacity;
          break;
        }
        U += le;
      }
      if (!_)
        return null;
      let te = !0;
      J !== void 0 && G.totalPassengers !== void 0 && (te = G.totalPassengers <= J);
      const K = Y(G, W, g, _), ce = K.length === 0 ? q(G, W, g, _) : [];
      return {
        startDate: W,
        endDate: g,
        resourceId: _,
        resourceIndex: V.snappedResourceIndex,
        resourceCapacity: J,
        hasCapacity: te,
        conflicts: K,
        hasConflict: K.length > 0,
        nearbyEvents: ce
      };
    },
    [M, e, y, Y, q]
  ), B = ae(
    (G, E) => {
      if (!s)
        return;
      const ee = Date.now();
      if (ee - T.current < 100)
        return;
      T.current = ee;
      const V = {
        event: G,
        currentStartDate: E.startDate,
        currentEndDate: E.endDate,
        currentResourceId: E.resourceId,
        conflicts: E.conflicts
      };
      s(V);
    },
    [s]
  ), R = ae(
    (G, E) => {
      if (!I(G) || !c.current)
        return;
      E.preventDefault(), E.stopPropagation();
      const ee = E.target.closest('[style*="left"]');
      let V = 0, W = 0;
      ee && ee.style.left && ee.style.top && (V = parseInt(ee.style.left), W = parseInt(ee.style.top));
      const g = At(
        E.clientX,
        E.clientY,
        c.current
      );
      S.current = { x: V, y: W }, F.current = { x: E.clientX, y: E.clientY }, H.current = {
        x: g.x - V,
        // Offset from mouse to tile's left edge
        y: 20
        // No Y offset - ghost follows mouse vertically
      }, j.current = {
        startDate: G.startDate,
        endDate: G.endDate,
        resourceId: ""
        // Will be determined from data structure
      };
      for (const J of e) {
        for (const te of J.data)
          if (te.some((K) => K.segmentId === G.segmentId)) {
            j.current.resourceId = J.id;
            break;
          }
        if (j.current.resourceId)
          break;
      }
      A(G), x("potential"), N({ x: V, y: W });
      let U = 100, _ = 48;
      if (ee) {
        const J = ee.getBoundingClientRect();
        U = J.width, _ = J.height;
      }
      w({ width: U, height: _ });
    },
    [I, c, e, t]
  ), L = ae(
    (G) => {
      if (!c.current)
        return;
      let E = c.current;
      for (; E && E !== document.body; ) {
        const K = window.getComputedStyle(E);
        if (E.scrollHeight > E.clientHeight && (K.overflowY === "auto" || K.overflowY === "scroll" || K.overflow === "auto" || K.overflow === "scroll"))
          break;
        E = E.parentElement;
      }
      (!E || E === document.body) && (E = document.documentElement);
      const ee = E.getBoundingClientRect(), V = G.clientY, W = 50, g = 12, U = V - ee.top, _ = ee.bottom - V;
      let J = !1, te = 0;
      U < W && U > 0 ? (J = !0, te = -g * (1 - U / W)) : _ < W && _ > 0 && (J = !0, te = g * (1 - _ / W)), J ? (O.current && cancelAnimationFrame(O.current), O.current = requestAnimationFrame(() => {
        E.scrollTop += te, v === "dragging" && L(G);
      })) : O.current && (cancelAnimationFrame(O.current), O.current = null);
    },
    [c, v]
  ), ne = ae(
    (G) => {
      if (v === "idle" || v === "animating" || !m || !c.current)
        return;
      const E = { x: G.clientX, y: G.clientY };
      if (v === "potential")
        if (Yr(F.current, E))
          x("dragging");
        else
          return;
      L(G);
      const ee = At(
        G.clientX,
        G.clientY,
        c.current
      );
      P.current && cancelAnimationFrame(P.current), P.current = requestAnimationFrame(() => {
        const V = {
          x: ee.x - H.current.x,
          y: ee.y - H.current.y
        };
        N(V);
        const W = oe(m, ee.x, ee.y);
        if (W && C) {
          const g = {
            event: m,
            currentStartDate: W.startDate,
            currentEndDate: W.endDate,
            currentResourceId: W.resourceId,
            conflicts: W.conflicts
          };
          W.hasConflict = !C(g);
        }
        if (f(W), W) {
          const g = W.hasCapacity !== !1;
          $(g), B(m, W);
        }
      });
    },
    [v, m, c, oe, B, C, L]
  ), k = ae(
    async (G) => {
      if (v === "idle" || v === "animating")
        return;
      const E = { x: G.clientX, y: G.clientY };
      if (!Yr(F.current, E) || v === "potential") {
        x("idle"), A(null), f(null);
        return;
      }
      if (!m || !p || !j.current) {
        x("idle"), A(null), f(null);
        return;
      }
      if (p.hasCapacity === !1) {
        $(!1), x("animating"), N(S.current), setTimeout(() => {
          x("idle"), A(null), f(null), $(!0);
        }, 300);
        return;
      }
      const V = {
        event: m,
        originalStartDate: j.current.startDate,
        originalEndDate: j.current.endDate,
        originalResourceId: j.current.resourceId,
        newStartDate: p.startDate,
        newEndDate: p.endDate,
        newResourceId: p.resourceId,
        hasConflict: p.hasConflict,
        conflicts: p.conflicts
      };
      let W = !0;
      if (o)
        try {
          const g = o(V);
          W = g instanceof Promise ? await g : g;
        } catch {
          W = !1;
        }
      W ? ($(!0), x("idle"), A(null), f(null)) : ($(!1), x("animating"), N(S.current), setTimeout(() => {
        x("idle"), A(null), f(null), $(!0);
      }, 300));
    },
    [v, m, p, o, C]
  );
  return ge(() => {
    if (v === "potential" || v === "dragging") {
      const G = (ee) => ne(ee), E = (ee) => k(ee);
      return document.addEventListener("mousemove", G), document.addEventListener("mouseup", E), () => {
        document.removeEventListener("mousemove", G), document.removeEventListener("mouseup", E);
      };
    } else
      return () => {
      };
  }, [v, ne, k]), ge(() => () => {
    P.current && (cancelAnimationFrame(P.current), P.current = null), O.current && (cancelAnimationFrame(O.current), O.current = null);
  }, []), ge(() => {
    (v === "idle" || v === "animating") && (P.current && (cancelAnimationFrame(P.current), P.current = null), O.current && (cancelAnimationFrame(O.current), O.current = null));
  }, [v]), ge(() => {
    (v === "dragging" || v === "potential") && (v === "dragging" ? (x("animating"), N(S.current), setTimeout(() => {
      x("idle"), A(null), f(null);
    }, 300)) : (x("idle"), A(null), f(null)));
  }, [t]), ge(() => {
    if ((v === "dragging" || v === "potential") && m) {
      let G = !1;
      for (const E of e) {
        for (const ee of E.data)
          if (ee.some((V) => V.segmentId === m.segmentId)) {
            G = !0;
            break;
          }
        if (G)
          break;
      }
      G || (v === "dragging" ? (x("animating"), N(S.current), setTimeout(() => {
        x("idle"), A(null), f(null);
      }, 300)) : (x("idle"), A(null), f(null)));
    }
  }, [e, v, m]), {
    dragState: v,
    draggedEvent: m,
    ghostPosition: X,
    ghostDimensions: Z,
    dropTarget: p,
    isValidDrop: D,
    handleDragStart: R,
    isDraggable: I,
    draggingEventId: (m == null ? void 0 : m.segmentId) || null,
    resourceOnly: y
  };
}, Ki = (e, r, t) => {
  const n = _e().year(t.year).month(t.month).date(t.dayOfMonth).hour(r === 2 ? t.hour : 0).minute(0).second(0).millisecond(0);
  switch (r) {
    case 0:
      return n.add(e * 7, "days").toDate();
    case 2:
      return n.add(e, "hours").toDate();
    default:
      return n.add(e, "days").toDate();
  }
}, Ji = (e, r, t, n) => t === n ? t >= e && t <= r : e < n && r > t, qi = ({
  data: e,
  baseData: r,
  zoom: t,
  startDate: n,
  onTimeRangeSelect: o,
  onMultiTimeRangeSelect: s,
  clickToAddConfig: i = {},
  gridRef: c,
  isDragging: l,
  separatorRowIndices: a = []
}) => {
  const { enabled: u = !1, isSelectable: d } = i, y = u && !!o, C = ae((g) => {
    let U = 0;
    for (const _ of a)
      _ <= g && U++;
    return g * ye + U * He;
  }, [a]), [v, x] = he("idle"), [m, A] = he(null), [X, N] = he(null), [Z, w] = he(null), [p, f] = he(!1), [D, $] = he([]), [S, F] = he(!1), H = ue(null), P = ue(null), O = ue(null), T = ue(null), j = ae(() => {
    switch (t) {
      case 0:
        return Xe * 7;
      case 1:
        return Pe;
      case 2:
        return Re;
      default:
        return Pe;
    }
  }, [t]), I = ae(
    (g) => Ki(Math.floor(g / j()), t, n),
    [t, n, j]
  ), M = ae(
    (g) => {
      const U = Bo(g, a), _ = Math.floor(U / ye);
      let J = 0;
      for (const te of e) {
        const K = Math.max(te.data.length, 1);
        if (_ < J + K)
          return {
            resourceId: te.id,
            resourceIndex: _,
            resourceLabel: te.label
          };
        J += K;
      }
      return null;
    },
    [e, a]
  ), Y = ae(
    (g) => {
      const U = j();
      return Math.floor(g / U) * U;
    },
    [j]
  ), q = ae(
    (g, U, _, J = []) => {
      const te = [], ce = (r || e).find((ve) => ve.id === g), me = U.getTime(), le = _.getTime();
      if (ce) {
        const ve = ce.data[0], De = ve && Array.isArray(ve) ? ce.data.flat() : ce.data;
        for (const be of De) {
          const se = new Date(be.startDate).getTime(), pe = new Date(be.endDate).getTime();
          if (Ji(me, le, se, pe)) {
            const Ne = new Date(Math.max(me, se)), Ue = new Date(Math.min(le, pe)), Fe = Ue.getTime() - Ne.getTime();
            te.push({
              event: be,
              conflictStart: Ne,
              conflictEnd: Ue,
              overlapDuration: Fe
            });
          }
        }
      }
      for (const ve of J) {
        if (ve.resourceId !== g)
          continue;
        const De = ve.startDate.getTime(), be = ve.endDate.getTime();
        if (me < be && le > De) {
          const se = new Date(Math.max(me, De)), pe = new Date(Math.min(le, be)), Ne = pe.getTime() - se.getTime(), Ue = {
            segmentId: `pending-${ve.startDate.getTime()}`,
            reservationId: `pending-${ve.startDate.getTime()}`,
            startDate: ve.startDate,
            endDate: ve.endDate,
            occupancy: 0,
            title: `New Event (${ve.resourceLabel.title})`,
            bookingNumber: "",
            description: "Pending selection"
          };
          te.push({
            event: Ue,
            conflictStart: se,
            conflictEnd: pe,
            overlapDuration: Ne
          });
        }
      }
      return te;
    },
    [e, r]
  ), oe = ae(
    (g) => {
      if (!y || l || !c.current || g.button !== 0)
        return;
      const U = g.target;
      if (U.closest("[data-segment-id]") || U.closest("[data-multi-select-ui]"))
        return;
      const _ = At(g.clientX, g.clientY, c.current), J = M(_.y);
      if (!J)
        return;
      H.current = { x: g.clientX, y: g.clientY }, P.current = J.resourceIndex;
      const te = Y(_.x), K = j(), ce = C(J.resourceIndex);
      A(_), N(_), w({
        x: te,
        y: ce,
        width: K,
        height: ye
      }), x("selecting");
    },
    [y, l, c, M, Y, j, C]
  ), B = ae(
    (g) => {
      N(g);
      const U = j(), _ = Y((m == null ? void 0 : m.x) || 0), J = Y(g.x), te = C(P.current), K = Math.min(_, J), ce = Math.max(_, J) + U;
      w({ x: K, y: te, width: ce - K, height: ye });
    },
    [m, j, Y, C]
  ), R = ae(() => {
    T.current && (cancelAnimationFrame(T.current), T.current = null);
  }, []), L = ae(
    (g, U) => {
      const _ = document.getElementById(ct);
      if (!_ || !c.current)
        return;
      const J = _.getBoundingClientRect(), te = 60, K = 12, ce = g - (J.left + ze), me = J.right - g;
      let le = 0;
      ce < te ? le = -K * (1 - Math.max(0, ce) / te) : me < te && (le = K * (1 - Math.max(0, me) / te)), R(), le !== 0 && (T.current = requestAnimationFrame(() => {
        _.scrollLeft += le, B(At(g, U, c.current)), L(g, U);
      }));
    },
    [c, B, R]
  ), ne = ae(
    (g) => {
      if (v !== "selecting" || !c.current || P.current === null)
        return;
      const U = At(g.clientX, g.clientY, c.current);
      O.current && cancelAnimationFrame(O.current), O.current = requestAnimationFrame(() => B(U)), L(g.clientX, g.clientY);
    },
    [v, c, B, L]
  ), k = ae(
    (g) => {
      if (v !== "selecting")
        return;
      if (R(), !c.current || !m || !H.current) {
        x("idle"), A(null), N(null), w(null);
        return;
      }
      const U = At(g.clientX, g.clientY, c.current), _ = M(m.y);
      if (!_) {
        x("idle"), A(null), N(null), w(null);
        return;
      }
      const J = Math.min(m.x, U.x), te = Math.max(m.x, U.x), K = I(J), ce = I(te), me = Q(ce).endOf("day").toDate();
      if (d && !d(_.resourceId, K, me)) {
        x("idle"), A(null), N(null), w(null);
        return;
      }
      const le = q(
        _.resourceId,
        K,
        me,
        D
      ), ve = le.length > 0, De = {
        startDate: K,
        endDate: me,
        resourceId: _.resourceId,
        resourceLabel: _.resourceLabel,
        zoomLevel: t,
        hasConflict: ve,
        conflicts: ve ? le : void 0
      };
      if (p)
        $((be) => [...be, De]), F(!0);
      else if (o) {
        const be = o(De), se = (pe) => {
          pe != null && pe.continueMultiSelect && (f(!0), $([De]), F(!0));
        };
        be instanceof Promise ? be.then(se) : se(be);
      }
      x("idle"), A(null), N(null), w(null), H.current = null, P.current = null;
    },
    [
      v,
      c,
      m,
      M,
      I,
      d,
      o,
      t,
      p,
      q,
      D,
      R
    ]
  ), G = ae(() => {
    if (D.length > 0 && s) {
      F(!1);
      const g = s(D), U = (_) => {
        _ != null && _.continueMultiSelect ? F(!0) : ($([]), f(!1), F(!1));
      };
      g instanceof Promise ? g.then(U) : U(g);
      return;
    }
    $([]), f(!1), F(!1);
  }, [D, s]), E = ae(() => {
    $([]), f(!1), F(!1);
  }, []), ee = ae((g) => {
    $((U) => {
      const _ = U.filter((J, te) => te !== g);
      return _.length === 0 && (f(!1), F(!1)), _;
    });
  }, []), V = ae(
    (g, U) => {
      $((_) => _.map((J, te) => {
        if (te !== g)
          return J;
        const K = { ...J, ...U }, ce = _.filter((le, ve) => ve !== g), me = q(
          K.resourceId,
          K.startDate,
          K.endDate,
          ce
        );
        return {
          ...K,
          hasConflict: me.length > 0,
          conflicts: me.length > 0 ? me : void 0
        };
      }));
    },
    [q]
  ), W = ae(
    (g) => {
      g.key === "Escape" && (v === "selecting" ? (R(), x("idle"), A(null), N(null), w(null), H.current = null, P.current = null) : p && D.length > 0 && ($([]), f(!1), F(!1)));
    },
    [v, p, D.length, R]
  );
  return ge(() => {
    if (v === "selecting")
      return document.addEventListener("mousemove", ne), document.addEventListener("mouseup", k), document.addEventListener("keydown", W), () => {
        document.removeEventListener("mousemove", ne), document.removeEventListener("mouseup", k), document.removeEventListener("keydown", W);
      };
  }, [v, ne, k, W]), ge(() => {
    if (p && D.length > 0)
      return document.addEventListener("keydown", W), () => {
        document.removeEventListener("keydown", W);
      };
  }, [p, D.length, W]), ge(() => () => {
    O.current && (cancelAnimationFrame(O.current), O.current = null), R();
  }, [R]), ge(() => {
    l && v === "selecting" && (R(), x("idle"), A(null), N(null), w(null), H.current = null, P.current = null);
  }, [l, v, R]), {
    selectionState: v,
    selectionStart: m,
    selectionEnd: X,
    selectionBox: Z,
    handleGridMouseDown: oe,
    isEnabled: y,
    pendingSelections: D,
    confirmSelections: G,
    clearSelections: E,
    removeSelection: ee,
    updateSelection: V,
    isMultiSelectActive: p,
    hasUnconfirmedSelections: S
  };
}, Qi = b.div`
  height: calc(100vh - headerHeight);
  position: relative;
`, ea = b.div`
  position: relative;
`, ta = b.canvas``;
b.canvas``;
const na = b.canvas`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  opacity: 0;
`, Lr = b.span`
  width: 1px;
  height: 100%;
  position: absolute;
  top: 0;
  left: ${({ position: e }) => e === "left" ? 0 : "auto"};
  right: ${({ position: e }) => e === "right" ? 0 : "auto"};
`, ra = [], oa = er(function({ zoom: r, rows: t, data: n, baseData: o, onTileClick: s, onTileContextMenu: i, onEventDrop: c, onEventDrag: l, draggableConfig: a, onDragStateChange: u, onTimeRangeSelect: d, onMultiTimeRangeSelect: y, clickToAddConfig: C, separatorRowIndices: v = [], subcontractSeparatorIndex: x = -1, warningSeparatorIndex: m = -1, providerSeparatorIndices: A = ra, fadingUnitIds: X }, N) {
  const Z = ue(!1), { handleScrollNext: w, handleScrollPrev: p, date: f, isLoading: D, cols: $, startDate: S, suppressNextSlideRef: F, config: H } = Qe(), P = ue(null), O = ue(null), T = ue(t), j = ue(f), I = ue(null), M = ue(null), Y = ue(null), q = ue(null), [oe, B] = he(!1), R = mn(), {
    dragState: L,
    draggedEvent: ne,
    ghostPosition: k,
    ghostDimensions: G,
    dropTarget: E,
    isValidDrop: ee,
    handleDragStart: V,
    isDraggable: W,
    draggingEventId: g,
    resourceOnly: U
  } = Xi({
    data: n,
    baseData: o || n,
    zoom: r,
    startDate: S,
    onEventDrop: c,
    onEventDrag: l,
    draggableConfig: a,
    gridRef: q,
    separatorRowIndices: v
  });
  ge(() => {
    const xe = L === "dragging" || L === "potential";
    B(xe), u && u(xe);
  }, [L, u]);
  const _ = ue(!1), J = ue(f), te = ue(null);
  ge(() => {
    var ie;
    const xe = J.current;
    if (J.current = f, !_.current) {
      _.current = !0;
      return;
    }
    if (F != null && F.current) {
      F.current = !1;
      return;
    }
    const Te = q.current;
    if (!(Te != null && Te.animate))
      return;
    const Be = f.isAfter(xe) ? 48 : -48;
    (ie = te.current) == null || ie.cancel(), Te.style.willChange = "transform";
    const Ae = Te.animate(
      [
        { transform: `translateX(${Be}px)`, opacity: 0.4 },
        { transform: "translateX(0)", opacity: 1 }
      ],
      { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    ), nt = () => {
      Te.style.willChange = "";
    };
    Ae.onfinish = nt, Ae.oncancel = nt, te.current = Ae;
  }, [f, F]);
  const {
    selectionState: K,
    selectionBox: ce,
    handleGridMouseDown: me,
    pendingSelections: le,
    confirmSelections: ve,
    clearSelections: De,
    removeSelection: be,
    updateSelection: se,
    isMultiSelectActive: pe,
    hasUnconfirmedSelections: Ne
  } = qi({
    data: n,
    baseData: o || n,
    zoom: r,
    startDate: S,
    onTimeRangeSelect: d,
    onMultiTimeRangeSelect: y,
    clickToAddConfig: C,
    gridRef: q,
    isDragging: oe,
    separatorRowIndices: v
  }), Ue = ae((xe) => {
    xe.preventDefault();
  }, []), Fe = ae((xe) => {
    xe.preventDefault();
  }, []), kt = v.length * He, tt = ae(
    (xe) => {
      const Te = dr(), Be = t * ye + 1 + kt;
      zo(xe, Te, Be), Di(xe, r, t, $, S, R, v, x, m, A);
    },
    [$, S, t, r, R, v, x, m, A, kt]
  );
  return ge(() => {
    if (!P.current)
      return;
    const xe = P.current.getContext("2d");
    if (!xe)
      return;
    const Te = () => tt(xe);
    return window.addEventListener("resize", Te), () => window.removeEventListener("resize", Te);
  }, [tt]), ge(() => {
    var de;
    const xe = T.current, Te = j.current;
    if (T.current = t, j.current = f, xe === t || !f.isSame(Te, "day") || Ho())
      return;
    const Be = P.current, Ae = O.current;
    if (!Be || !Ae || Be.width === 0 || Be.height === 0)
      return;
    const nt = Ae.getContext("2d");
    if (!nt)
      return;
    Ae.width = Be.width, Ae.height = Be.height, Ae.style.width = Be.style.width, Ae.style.height = Be.style.height, nt.setTransform(1, 0, 0, 1, 0, 0), nt.clearRect(0, 0, Ae.width, Ae.height), nt.drawImage(Be, 0, 0), (de = I.current) == null || de.cancel(), Ae.style.opacity = "1";
    const ie = Ae.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: "ease" });
    ie.onfinish = () => {
      Ae.style.opacity = "0";
    }, I.current = ie;
  }, [t, f]), ge(() => {
    const xe = P.current;
    if (!xe)
      return;
    xe.style.letterSpacing = "1px";
    const Te = xe.getContext("2d");
    Te && tt(Te);
  }, [f, t, r, tt]), ge(() => {
    if (!M.current)
      return;
    const xe = new IntersectionObserver(
      (Te) => {
        Te[0].isIntersecting && !Z.current && (Z.current = !0, w(), setTimeout(() => {
          Z.current = !1;
        }, 1e3));
      },
      { root: document.getElementById(ct) }
    );
    return xe.observe(M.current), () => {
      xe.disconnect();
    };
  }, [w]), ge(() => {
    if (!Y.current)
      return;
    const xe = new IntersectionObserver(
      (Te) => {
        Te[0].isIntersecting && !Z.current && (Z.current = !0, p(), setTimeout(() => {
          Z.current = !1;
        }, 1e3));
      },
      {
        root: document.getElementById(ct),
        rootMargin: `0px 0px 0px -${ze}px`
      }
    );
    return xe.observe(Y.current), () => {
      xe.disconnect();
    };
  }, [p]), /* @__PURE__ */ z(Qi, { id: Ao, children: [
    /* @__PURE__ */ z(
      ea,
      {
        ref: (xe) => {
          typeof N == "function" ? N(xe) : N && (N.current = xe), q.current = xe;
        },
        onMouseDown: me,
        style: { cursor: d ? "crosshair" : "default" },
        children: [
          /* @__PURE__ */ h(Lr, { position: "left", ref: Y }),
          /* @__PURE__ */ h(qn, { isLoading: D, position: "left" }),
          /* @__PURE__ */ h(
            ta,
            {
              ref: P,
              onDragStart: Ue,
              onDragOver: Fe,
              style: { userSelect: L === "dragging" ? "none" : "auto" }
            }
          ),
          /* @__PURE__ */ h(na, { ref: O, "aria-hidden": !0 }),
          /* @__PURE__ */ h(Cu, { zoom: r, startDate: S }),
          /* @__PURE__ */ h(Du, { zoom: r, startDate: S }),
          /* @__PURE__ */ h(
            Dd,
            {
              data: n,
              zoom: r,
              onTileClick: s,
              onTileContextMenu: i,
              onDragStart: V,
              isDraggable: W,
              draggingEventId: g,
              separatorRowIndices: v,
              fadingUnitIds: X,
              highlightedSegmentId: (H == null ? void 0 : H.highlightedSegmentId) ?? null,
              focusedUnitIds: (H == null ? void 0 : H.focusedUnitIds) ?? null,
              leavingSegmentIds: (H == null ? void 0 : H.leavingSegmentIds) ?? null,
              ghostProject: (H == null ? void 0 : H.ghostProject) ?? null
            }
          ),
          /* @__PURE__ */ h(Lr, { ref: M, position: "right" }),
          /* @__PURE__ */ h(qn, { isLoading: D, position: "right" }),
          (L === "dragging" || L === "animating") && /* @__PURE__ */ h(
            eu,
            {
              draggedEvent: ne,
              ghostPosition: k,
              ghostDimensions: G,
              dropTarget: E,
              isValidDrop: ee,
              dragState: L,
              zoom: r,
              data: n,
              resourceOnly: U,
              separatorRowIndices: v
            }
          ),
          /* @__PURE__ */ h(
            ou,
            {
              selectionBox: ce,
              isSelecting: K === "selecting"
            }
          ),
          pe && le.length > 0 && /* @__PURE__ */ h(
            bu,
            {
              selections: le,
              data: n,
              zoom: r,
              startDate: S,
              onRemove: be,
              onUpdate: se,
              separatorRowIndices: v
            }
          )
        ]
      }
    ),
    pe && Ne && le.length > 0 && /* @__PURE__ */ h(
      hu,
      {
        selections: le,
        onConfirm: ve,
        onClear: De,
        onRemove: be
      }
    )
  ] });
}), Ee = (e, r = "12h") => Q(e).format(r === "24h" ? "HH:mm" : "h:mm A"), Wo = (e) => {
  const r = Je.duration(e, "seconds"), t = r.hours(), n = r.minutes();
  return { hours: t, minutes: n };
}, jo = (e) => {
  let r = 0, t = 0, n = 0;
  return e.forEach((o) => {
    r += o.minutes;
    const s = Math.floor(r / Ye);
    t += o.hours + s, n += r % Ye, n >= Ye && (t++, n -= Ye);
  }), { hours: t, minutes: n };
}, Zo = (e, r) => {
  let t = Tr;
  switch (r) {
    case 0:
      t = wi;
      break;
    case 1:
      t = Tr;
      break;
    case 2:
      t = 1;
      break;
  }
  const n = () => {
    let s = t - e.hours - 1, i = Ye - e.minutes;
    return i === Ye && (s++, i = 0), { hours: Math.max(0, s), minutes: s < 0 ? 0 : i };
  }, o = () => {
    const s = e.hours - t, i = e.minutes;
    return { hours: Math.max(0, s), minutes: s < 0 ? 0 : i };
  };
  return {
    free: n(),
    overtime: o()
  };
}, sa = (e, r, t) => {
  const n = r.isoWeek(), o = e.map((a) => {
    const u = Q(a.startDate).isoWeek(), d = Q(a.startDate).isoWeekday(), y = Q(a.endDate).isoWeek(), C = Q(a.endDate).isoWeekday(), { hours: v, minutes: x } = Wo(a.occupancy);
    if (n === u) {
      const m = (ft + 1 - d) * v, A = (ft + 1 - d) * x;
      return { hours: Math.max(0, m), minutes: A };
    } else if (n === y) {
      const m = C > ft ? ft * v : C * v, A = C > ft ? ft * x : C * x;
      return { hours: m, minutes: A };
    } else if (Q(r).isBetween(a.startDate, a.endDate))
      return { hours: ft * v, minutes: ft * x };
    return { hours: 0, minutes: 0 };
  }), { hours: s, minutes: i } = jo(o), { free: c, overtime: l } = Zo({ hours: s, minutes: i }, t);
  return {
    taken: { hours: Math.max(0, s), minutes: Math.max(0, i) },
    free: c,
    overtime: l
  };
}, ia = (e, r, t, n) => {
  const o = r.isoWeekday(), s = e.map((u) => {
    const { hours: d, minutes: y } = Wo(u.occupancy);
    return o <= (n ? 7 : 5) ? { hours: d, minutes: y } : { hours: 0, minutes: 0 };
  }), { hours: i, minutes: c } = jo(s), { free: l, overtime: a } = Zo({ hours: i, minutes: c }, t);
  return {
    taken: { hours: Math.max(0, i), minutes: Math.max(0, c) },
    free: l,
    overtime: a
  };
}, aa = (e, r) => {
  let t = 0;
  e.forEach((c) => {
    const l = Q(c.startDate).hour(), a = Q(c.endDate).hour(), u = r.hour(), d = Q(c.endDate).minute(), y = Q(c.startDate).minute();
    l < u && a > u ? t += Ye : l === u && a === u && y && d ? t += d ? d - y : Ye - y : l === u && a >= u ? t += y ? Ye - y : Ye : a === u && d && (t += d);
  });
  const n = Math.floor(t / Ye), o = t % Ye, s = n || o ? 0 : 1, i = n ? 0 : o ? Ye - o : 0;
  return {
    taken: { hours: n, minutes: o },
    free: { hours: s, minutes: i },
    overtime: { hours: 0, minutes: 0 }
  };
}, ca = (e, r, t, n, o = !1) => {
  if (r < 0)
    return {
      taken: { hours: 0, minutes: 0 },
      free: { hours: 0, minutes: 0 },
      overtime: { hours: 0, minutes: 0 }
    };
  const s = e.flat(2).filter((i) => n === 1 ? Q(t).isBetween(i.startDate, i.endDate, "day", "[]") : n === 2 ? Q(t).isBetween(i.startDate, i.endDate, "hour", "[]") : Q(i.startDate).isBetween(
    Q(t),
    Q(t).add(6, "days"),
    "day",
    "[]"
  ) || Q(t).isBetween(Q(i.startDate), Q(i.endDate), "day", "[]"));
  switch (n) {
    case 1:
      return ia(s, t, n, o);
    case 2:
      return aa(s, t);
    default:
      return sa(s, t, n);
  }
}, la = (e, r, t, n, o, s, i = !1, c = "12h") => {
  let l = "weeks", a;
  switch (s) {
    case 0:
      l = "weeks", a = Nt;
      break;
    case 1:
      l = "days", a = Pe;
      break;
    case 2:
      l = "hours", a = Re;
      break;
  }
  const u = Math.ceil(s === 2 ? (t.x - 0.5 * a) / a : t.x / a), d = Q(
    `${r.year}-${r.month + 1}-${r.dayOfMonth}T${r.hour}:00:00`
  ).add(u - 1, l), y = Math.ceil(t.y / ye), C = n.findIndex((X, N, Z) => Z.slice(0, N + 1).reduce((p, f) => p + f, 0) >= y), v = s === 2 ? (u + 1) * a : u * a, x = (y - 1) * ye + ye, m = ca(
    o[C],
    C,
    d,
    s,
    i
  ), A = Q(e.startDate).isSame(Q(e.endDate), "day");
  return {
    coords: { x: v, y: x },
    mouseCoords: t,
    resourceIndex: C,
    disposition: m,
    reservationData: {
      startTime: Ee(e.startDate, c),
      startDate: Q(e.startDate).format("MMM D, YYYY"),
      endTime: Ee(e.endDate, c),
      endDate: Q(e.endDate).format("MMM D, YYYY"),
      client: e.subtitle ?? "",
      eventName: e.title,
      reservationType: e.eventType,
      bookingNumber: e.bookingNumber,
      groupName: e.groupName,
      driver: e.driver,
      flightNumber: e.flightNumber,
      serviceNotes: e.serviceNotes,
      reservationNotes: e.reservationNotes,
      departureAddress: e.departureAddress,
      destinationAddress: e.destinationAddress,
      returnAddress: e.returnAddress,
      isOneDayEvent: A,
      passengers: e.totalPassengers,
      readiness: e.readiness,
      readinessNote: e.readinessNote,
      subcontractConfirmed: e.subcontractConfirmed,
      subcontractDetails: e.subcontractDetails
    }
  };
};
function da(e, r) {
  if (e.length <= 1)
    return [];
  if (e.length <= r) {
    const o = [];
    for (let s = 1; s < e.length; s++)
      o.push(s);
    return o;
  }
  const t = [];
  for (let o = 1; o < e.length; o++)
    t.push({ index: o, gap: e[o] - e[o - 1] });
  t.sort((o, s) => s.gap - o.gap);
  const n = Math.min(r - 1, t.length);
  return t.slice(0, n).map((o) => o.index).sort((o, s) => o - s);
}
function ua(e) {
  const r = { categories: [], capacityToCategoryId: /* @__PURE__ */ new Map() }, t = /* @__PURE__ */ new Set();
  for (const u of e)
    !u.isSubcontract && !u.isUnassigned && u.capacity != null && t.add(u.capacity);
  const n = [...t].sort((u, d) => u - d);
  if (n.length < 2)
    return r;
  const o = Math.min(5, n.length), s = da(n, o), i = [];
  let c = 0;
  for (const u of s)
    i.push({
      min: n[c],
      max: n[u - 1],
      values: n.slice(c, u)
    }), c = u;
  i.push({
    min: n[c],
    max: n[n.length - 1],
    values: n.slice(c)
  });
  const l = [], a = /* @__PURE__ */ new Map();
  return i.forEach((u, d) => {
    const y = "__auto_cat_" + d, C = u.min === u.max ? u.min + " pax" : u.min + "-" + u.max + " pax";
    l.push({ id: y, name: C, minPassengers: u.min, maxPassengers: u.max });
    for (const v of u.values)
      a.set(v, y);
  }), { categories: l, capacityToCategoryId: a };
}
const fa = (e, r, t, n) => {
  const o = [];
  let s = 0, i = [], c = 0;
  return r.length > n ? (r.forEach((l, a) => {
    const u = {
      id: e[a].id,
      label: e[a].label,
      data: l,
      capacity: e[a].capacity,
      isSubcontract: e[a].isSubcontract,
      isUnassigned: e[a].isUnassigned,
      provider: e[a].provider,
      categoryId: e[a].categoryId
    };
    c >= n && (o.push(i), s += i.length, i = [], c = 0), c++, i.push(u);
  }), t.slice(s).length <= n && (i = [], r.slice(s).forEach((l, a) => {
    const u = {
      id: e[a + s].id,
      label: e[a + s].label,
      data: l,
      capacity: e[a + s].capacity,
      isSubcontract: e[a + s].isSubcontract,
      isUnassigned: e[a + s].isUnassigned,
      provider: e[a + s].provider,
      categoryId: e[a + s].categoryId
    };
    i.push(u), a === r.length - s - 1 && o.push(i);
  })), o) : (r.forEach((l, a) => {
    const u = {
      id: e[a].id,
      label: e[a].label,
      data: l,
      capacity: e[a].capacity,
      isSubcontract: e[a].isSubcontract,
      isUnassigned: e[a].isUnassigned,
      provider: e[a].provider,
      categoryId: e[a].categoryId
    };
    i.push(u);
  }), o.push(i), o);
}, ha = (e) => {
  const r = [];
  for (const t of e) {
    let n = !1;
    if (r.length)
      for (const o of r) {
        let s = !1;
        for (let i = 0; i < o.length; i++) {
          const c = Q(t.startDate).startOf("day"), l = Q(t.endDate).startOf("day"), a = Q(o[i].startDate).startOf("day"), u = Q(o[i].endDate).startOf("day");
          if (c.isBetween(a, u, null, "[]") || l.isBetween(a, u, null, "[]") || c.isBefore(a, "minute") && l.isAfter(u, "minute") || c.isAfter(a, "minute") && l.isBefore(u, "minute")) {
            s = !0;
            break;
          }
        }
        if (!s) {
          o.push(t), n = !0;
          break;
        }
      }
    n || r.push([t]);
  }
  return r;
}, Rr = /* @__PURE__ */ new WeakMap(), pa = (e) => {
  const r = Rr.get(e);
  if (r)
    return r;
  const t = [...e].sort((o, s) => {
    const i = Q(o.startDate), c = Q(s.startDate), l = i.startOf("day").diff(c.startOf("day"), "day");
    return l !== 0 ? l : i.diff(c);
  }), n = ha(t);
  return Rr.set(e, n), n;
}, ma = (e) => {
  const r = [[], []], [t, n] = e.reduce((o, s) => {
    const i = pa(s.data);
    return o[0].push(i), o[1].push(Math.max(i.length, 1)), o;
  }, r);
  return { projectsPerPerson: t, rowsPerPerson: n };
}, ga = (e) => e ? e.map((r) => r.data.length).reduce((r, t) => r + Math.max(t, 1), 0) : 0, ya = (e) => {
  const { recordsThreshold: r } = Qe(), [t, n] = he(0), [o, s] = he(0), i = ue(null);
  ge(() => {
    i.current = document.getElementById(ct);
  }, []);
  const { projectsPerPerson: c, rowsPerPerson: l } = ke(() => ma(e), [e]), a = ke(
    () => fa(e, c, l, r),
    [e, c, r, l]
  ), u = ae(() => {
    a[o].length && i.current && (i.current.scroll({ top: 0 }), n((m) => m + a[Math.max(o, 0)].length), s((m) => Math.min(m + 1, a.length - 1)), window.scroll({ top: 0 }));
  }, [o, a]), d = ae(() => {
    a[o].length && (n((m) => Math.max(m - a[o - 1].length, 0)), s((m) => Math.max(m - 1, 0)));
  }, [o, a]), y = ae(() => {
    n(0), s(0);
  }, []), C = t + a[o].length, v = ke(
    () => l.slice(t, C),
    [C, l, t]
  ), x = ke(
    () => c.slice(t, C),
    [C, c, t]
  );
  return {
    page: a[o],
    currentPageNum: o,
    pagesAmount: a.length,
    projectsPerPerson: x,
    rowsPerItem: v,
    totalRowsPerPage: ga(a[o]),
    next: u,
    previous: d,
    reset: y
  };
}, it = "__subcontract__", an = (e) => `${it}:${e}`, Vn = (e) => {
  const r = [], t = /* @__PURE__ */ new Map();
  for (const o of e) {
    if (!o.provider) {
      r.push(o);
      continue;
    }
    const s = t.get(o.provider.id) ?? { id: o.provider.id, name: o.provider.name, items: [] };
    s.items.push(o), t.set(o.provider.id, s);
  }
  const n = [...t.values()].sort((o, s) => o.name.localeCompare(s.name));
  return { loose: r, providers: n };
};
var Gn = {}, va = {
  get exports() {
    return Gn;
  },
  set exports(e) {
    Gn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n();
  })(Le, function() {
    return { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(t) {
      var n = ["th", "st", "nd", "rd"], o = t % 100;
      return "[" + t + (n[(o - 20) % 10] || n[o] || n[0]) + "]";
    } };
  });
})(va);
const xa = Gn;
var Un = {}, ba = {
  get exports() {
    return Un;
  },
  set exports(e) {
    Un = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n(St);
  })(Le, function(t) {
    function n(y) {
      return y && typeof y == "object" && "default" in y ? y : { default: y };
    }
    var o = n(t);
    function s(y) {
      return y % 10 < 5 && y % 10 > 1 && ~~(y / 10) % 10 != 1;
    }
    function i(y, C, v) {
      var x = y + " ";
      switch (v) {
        case "m":
          return C ? "minuta" : "minutę";
        case "mm":
          return x + (s(y) ? "minuty" : "minut");
        case "h":
          return C ? "godzina" : "godzinę";
        case "hh":
          return x + (s(y) ? "godziny" : "godzin");
        case "MM":
          return x + (s(y) ? "miesiące" : "miesięcy");
        case "yy":
          return x + (s(y) ? "lata" : "lat");
      }
    }
    var c = "stycznia_lutego_marca_kwietnia_maja_czerwca_lipca_sierpnia_września_października_listopada_grudnia".split("_"), l = "styczeń_luty_marzec_kwiecień_maj_czerwiec_lipiec_sierpień_wrzesień_październik_listopad_grudzień".split("_"), a = /D MMMM/, u = function(y, C) {
      return a.test(C) ? c[y.month()] : l[y.month()];
    };
    u.s = l, u.f = c;
    var d = { name: "pl", weekdays: "niedziela_poniedziałek_wtorek_środa_czwartek_piątek_sobota".split("_"), weekdaysShort: "ndz_pon_wt_śr_czw_pt_sob".split("_"), weekdaysMin: "Nd_Pn_Wt_Śr_Cz_Pt_So".split("_"), months: u, monthsShort: "sty_lut_mar_kwi_maj_cze_lip_sie_wrz_paź_lis_gru".split("_"), ordinal: function(y) {
      return y + ".";
    }, weekStart: 1, yearStart: 4, relativeTime: { future: "za %s", past: "%s temu", s: "kilka sekund", m: i, mm: i, h: i, hh: i, d: "1 dzień", dd: "%d dni", M: "miesiąc", MM: i, y: "rok", yy: i }, formats: { LT: "HH:mm", LTS: "HH:mm:ss", L: "DD.MM.YYYY", LL: "D MMMM YYYY", LLL: "D MMMM YYYY HH:mm", LLLL: "dddd, D MMMM YYYY HH:mm" } };
    return o.default.locale(d, null, !0), d;
  });
})(ba);
const wa = Un;
var Xn = {}, Sa = {
  get exports() {
    return Xn;
  },
  set exports(e) {
    Xn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n(St);
  })(Le, function(t) {
    function n(l) {
      return l && typeof l == "object" && "default" in l ? l : { default: l };
    }
    var o = n(t), s = { s: "ein paar Sekunden", m: ["eine Minute", "einer Minute"], mm: "%d Minuten", h: ["eine Stunde", "einer Stunde"], hh: "%d Stunden", d: ["ein Tag", "einem Tag"], dd: ["%d Tage", "%d Tagen"], M: ["ein Monat", "einem Monat"], MM: ["%d Monate", "%d Monaten"], y: ["ein Jahr", "einem Jahr"], yy: ["%d Jahre", "%d Jahren"] };
    function i(l, a, u) {
      var d = s[u];
      return Array.isArray(d) && (d = d[a ? 0 : 1]), d.replace("%d", l);
    }
    var c = { name: "de", weekdays: "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"), weekdaysShort: "So._Mo._Di._Mi._Do._Fr._Sa.".split("_"), weekdaysMin: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"), months: "Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"), monthsShort: "Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.".split("_"), ordinal: function(l) {
      return l + ".";
    }, weekStart: 1, yearStart: 4, formats: { LTS: "HH:mm:ss", LT: "HH:mm", L: "DD.MM.YYYY", LL: "D. MMMM YYYY", LLL: "D. MMMM YYYY HH:mm", LLLL: "dddd, D. MMMM YYYY HH:mm" }, relativeTime: { future: "in %s", past: "vor %s", s: i, m: i, mm: i, h: i, hh: i, d: i, dd: i, M: i, MM: i, y: i, yy: i } };
    return o.default.locale(c, null, !0), c;
  });
})(Sa);
const Ca = Xn;
var Kn = {}, $a = {
  get exports() {
    return Kn;
  },
  set exports(e) {
    Kn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n(St);
  })(Le, function(t) {
    function n(u) {
      return u && typeof u == "object" && "default" in u ? u : { default: u };
    }
    var o = n(t), s = "sausio_vasario_kovo_balandžio_gegužės_birželio_liepos_rugpjūčio_rugsėjo_spalio_lapkričio_gruodžio".split("_"), i = "sausis_vasaris_kovas_balandis_gegužė_birželis_liepa_rugpjūtis_rugsėjis_spalis_lapkritis_gruodis".split("_"), c = /D[oD]?(\[[^\[\]]*\]|\s)+MMMM?|MMMM?(\[[^\[\]]*\]|\s)+D[oD]?/, l = function(u, d) {
      return c.test(d) ? s[u.month()] : i[u.month()];
    };
    l.s = i, l.f = s;
    var a = { name: "lt", weekdays: "sekmadienis_pirmadienis_antradienis_trečiadienis_ketvirtadienis_penktadienis_šeštadienis".split("_"), weekdaysShort: "sek_pir_ant_tre_ket_pen_šeš".split("_"), weekdaysMin: "s_p_a_t_k_pn_š".split("_"), months: l, monthsShort: "sau_vas_kov_bal_geg_bir_lie_rgp_rgs_spa_lap_grd".split("_"), ordinal: function(u) {
      return u + ".";
    }, weekStart: 1, relativeTime: { future: "už %s", past: "prieš %s", s: "kelias sekundes", m: "minutę", mm: "%d minutes", h: "valandą", hh: "%d valandas", d: "dieną", dd: "%d dienas", M: "mėnesį", MM: "%d mėnesius", y: "metus", yy: "%d metus" }, format: { LT: "HH:mm", LTS: "HH:mm:ss", L: "YYYY-MM-DD", LL: "YYYY [m.] MMMM D [d.]", LLL: "YYYY [m.] MMMM D [d.], HH:mm [val.]", LLLL: "YYYY [m.] MMMM D [d.], dddd, HH:mm [val.]", l: "YYYY-MM-DD", ll: "YYYY [m.] MMMM D [d.]", lll: "YYYY [m.] MMMM D [d.], HH:mm [val.]", llll: "YYYY [m.] MMMM D [d.], ddd, HH:mm [val.]" }, formats: { LT: "HH:mm", LTS: "HH:mm:ss", L: "YYYY-MM-DD", LL: "YYYY [m.] MMMM D [d.]", LLL: "YYYY [m.] MMMM D [d.], HH:mm [val.]", LLLL: "YYYY [m.] MMMM D [d.], dddd, HH:mm [val.]", l: "YYYY-MM-DD", ll: "YYYY [m.] MMMM D [d.]", lll: "YYYY [m.] MMMM D [d.], HH:mm [val.]", llll: "YYYY [m.] MMMM D [d.], ddd, HH:mm [val.]" } };
    return o.default.locale(a, null, !0), a;
  });
})($a);
const Ma = Kn;
var Jn = {}, ka = {
  get exports() {
    return Jn;
  },
  set exports(e) {
    Jn = e;
  }
};
(function(e, r) {
  (function(t, n) {
    e.exports = n(St);
  })(Le, function(t) {
    function n(i) {
      return i && typeof i == "object" && "default" in i ? i : { default: i };
    }
    var o = n(t), s = { name: "es", monthsShort: "ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_"), weekdays: "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"), weekdaysShort: "dom._lun._mar._mié._jue._vie._sáb.".split("_"), weekdaysMin: "do_lu_ma_mi_ju_vi_sá".split("_"), months: "enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split("_"), weekStart: 1, formats: { LT: "H:mm", LTS: "H:mm:ss", L: "DD/MM/YYYY", LL: "D [de] MMMM [de] YYYY", LLL: "D [de] MMMM [de] YYYY H:mm", LLLL: "dddd, D [de] MMMM [de] YYYY H:mm" }, relativeTime: { future: "en %s", past: "hace %s", s: "unos segundos", m: "un minuto", mm: "%d minutos", h: "una hora", hh: "%d horas", d: "un día", dd: "%d días", M: "un mes", MM: "%d meses", y: "un año", yy: "%d años" }, ordinal: function(i) {
      return i + "º";
    } };
    return o.default.locale(s, null, !0), s;
  });
})(ka);
const Da = Jn, Ea = {
  feelingEmpty: "Sin datos para mostrar",
  free: "Libre",
  loadNext: "Siguiente",
  loadPrevious: "Anterior",
  over: "terminado",
  taken: "Transcurrido",
  topbar: {
    filters: "Unidades con reservas",
    next: "siguiente",
    prev: "anterior",
    today: "Hoy",
    view: "Vista"
  },
  search: "buscar",
  week: "semana",
  conflicts: {
    detected: "Conflicto",
    detectedPlural: "Conflictos",
    detectedSuffix: "Detectado",
    conflictsWith: "Conflicto con",
    movingTo: "Moviendo a",
    currentlyAt: "Actualmente en",
    conflictTime: "Hora de conflicto",
    to: "a",
    nearbyEvent: "Evento Cercano",
    nearbyEvents: "Eventos Cercanos",
    before: "antes",
    after: "después",
    gap: "espacio",
    yourEvent: "Tu evento",
    sameDay: "Mismo día",
    changeStart: "Cambiar hora de inicio",
    changeEnd: "Cambiar hora de fin",
    changeBoth: "Cambiar horarios"
  },
  multiSelect: {
    selectionsPending: "selección(es) pendiente(s)",
    selectionPending: "selección pendiente",
    clickToRemove: "Haz clic en × para eliminar",
    pressEscToClear: "Presiona Esc para limpiar todo",
    clearAll: "Limpiar Todo",
    confirmSelection: "Revisar Selección",
    confirmSelections: "Revisar Selecciones",
    conflictWarning: "1 selección tiene conflictos",
    conflictsWarning: "{count} selecciones tienen conflictos",
    confirmWithConflict: "Revisar con Conflicto",
    confirmWithConflicts: "Revisar con Conflictos"
  },
  tooltip: {
    client: "Cliente",
    schedule: "Horario",
    startDate: "Inicio",
    endDate: "Fin",
    groupName: "Nombre del Grupo",
    driver: "Conductor",
    flightNumber: "Vuelo",
    serviceNotes: "Notas de Servicio",
    reservationNotes: "Notas de Reserva",
    tour: "Gira",
    transfer: "Transfer",
    oneDay: "One Day",
    passengers: "Pax"
  },
  subcontract: "Subcontrato",
  unassigned: "Sin unidad asignada"
}, _a = {
  feelingEmpty: "Czuję się taki pusty...",
  free: "Wolne",
  loadNext: "Następne",
  loadPrevious: "Poprzednie",
  over: "ponad",
  taken: "Zajęte",
  topbar: {
    filters: "Filtry",
    next: "następny",
    prev: "poprzedni",
    today: "Dziś",
    view: "Widok"
  },
  search: "szukaj",
  week: "tydzień",
  conflicts: {
    detected: "Konflikt",
    detectedPlural: "Konflikty",
    detectedSuffix: "Wykryto",
    conflictsWith: "Konflikt z",
    movingTo: "Przenoszenie do",
    currentlyAt: "Obecnie o",
    conflictTime: "Czas konfliktu",
    to: "do",
    nearbyEvent: "Bliskie wydarzenie",
    nearbyEvents: "Bliskie wydarzenia",
    before: "przed",
    after: "po",
    gap: "przerwa",
    yourEvent: "Twoje wydarzenie",
    sameDay: "Ten sam dzień",
    changeStart: "Zmień czas rozpoczęcia",
    changeEnd: "Zmień czas zakończenia",
    changeBoth: "Zmień czasy"
  },
  multiSelect: {
    selectionsPending: "wybór(y) oczekujące",
    selectionPending: "wybór oczekujący",
    clickToRemove: "Kliknij × aby usunąć",
    pressEscToClear: "Naciśnij Esc aby wyczyścić",
    clearAll: "Wyczyść Wszystko",
    confirmSelection: "Potwierdź Wybór",
    confirmSelections: "Potwierdź Wybory",
    conflictWarning: "1 wybór ma konflikty",
    conflictsWarning: "{count} wyborów ma konflikty",
    confirmWithConflict: "Potwierdź z Konfliktem",
    confirmWithConflicts: "Potwierdź z Konfliktami"
  },
  tooltip: {
    client: "Klient",
    schedule: "Harmonogram",
    startDate: "Początek",
    endDate: "Koniec",
    groupName: "Nazwa Grupy",
    driver: "Kierowca",
    flightNumber: "Lot",
    serviceNotes: "Uwagi Serwisowe",
    reservationNotes: "Uwagi Rezerwacji",
    tour: "Wycieczka",
    transfer: "Transfer",
    oneDay: "Jednodniowy",
    passengers: "Pax"
  },
  subcontract: "Podwykonawca",
  unassigned: "Nie przypisano pojazdu"
}, Ta = {
  feelingEmpty: "I feel so empty...",
  free: "Free",
  loadNext: "Next",
  loadPrevious: "Previous",
  over: "over",
  taken: "Taken",
  topbar: {
    filters: "Filters",
    next: "next",
    prev: "prev",
    today: "Today",
    view: "View"
  },
  search: "search",
  week: "week",
  conflicts: {
    detected: "Conflict",
    detectedPlural: "Conflicts",
    detectedSuffix: "Detected",
    conflictsWith: "Conflicts with",
    movingTo: "Moving to",
    currentlyAt: "Currently at",
    conflictTime: "Conflict time",
    to: "to",
    nearbyEvent: "Nearby Event",
    nearbyEvents: "Nearby Events",
    before: "before",
    after: "after",
    gap: "gap",
    yourEvent: "Your event",
    sameDay: "Same day",
    changeStart: "Change start time",
    changeEnd: "Change end time",
    changeBoth: "Change times"
  },
  multiSelect: {
    selectionsPending: "selection(s) pending",
    selectionPending: "selection pending",
    clickToRemove: "Click × on selections to remove",
    pressEscToClear: "Press Esc to clear all",
    clearAll: "Clear All",
    confirmSelection: "Confirm Selection",
    confirmSelections: "Confirm Selections",
    conflictWarning: "1 selection has conflicts",
    conflictsWarning: "{count} selections have conflicts",
    confirmWithConflict: "Confirm with Conflict",
    confirmWithConflicts: "Confirm with Conflicts"
  },
  tooltip: {
    client: "Client",
    schedule: "Schedule",
    startDate: "Start",
    endDate: "End",
    groupName: "Group Name",
    driver: "Driver",
    flightNumber: "Flight",
    serviceNotes: "Service Notes",
    reservationNotes: "Reservation Notes",
    tour: "Tour",
    transfer: "Transfer",
    oneDay: "One-day",
    passengers: "Pax"
  },
  subcontract: "Subcontract",
  unassigned: "No unit assigned"
}, Pa = {
  feelingEmpty: "Keine Ergebnisse...",
  free: "Frei",
  loadNext: "Weiter",
  loadPrevious: "Zurück",
  over: "über",
  taken: "Gebucht",
  topbar: {
    filters: "Filter",
    next: "vor",
    prev: "zurück",
    today: "Heute",
    view: "Ansicht"
  },
  search: "Suche",
  week: "Woche",
  conflicts: {
    detected: "Konflikt",
    detectedPlural: "Konflikte",
    detectedSuffix: "Erkannt",
    conflictsWith: "Konflikt mit",
    movingTo: "Verschieben nach",
    currentlyAt: "Derzeit um",
    conflictTime: "Konfliktzeit",
    to: "bis",
    nearbyEvent: "Nahes Ereignis",
    nearbyEvents: "Nahe Ereignisse",
    before: "vorher",
    after: "nachher",
    gap: "Abstand",
    yourEvent: "Ihr Ereignis",
    sameDay: "Gleicher Tag",
    changeStart: "Startzeit ändern",
    changeEnd: "Endzeit ändern",
    changeBoth: "Zeiten ändern"
  },
  multiSelect: {
    selectionsPending: "Auswahl(en) ausstehend",
    selectionPending: "Auswahl ausstehend",
    clickToRemove: "Klicken Sie auf × zum Entfernen",
    pressEscToClear: "Esc drücken zum Löschen",
    clearAll: "Alle Löschen",
    confirmSelection: "Auswahl Bestätigen",
    confirmSelections: "Auswahlen Bestätigen",
    conflictWarning: "1 Auswahl hat Konflikte",
    conflictsWarning: "{count} Auswahlen haben Konflikte",
    confirmWithConflict: "Mit Konflikt Bestätigen",
    confirmWithConflicts: "Mit Konflikten Bestätigen"
  },
  tooltip: {
    client: "Kunde",
    schedule: "Zeitplan",
    startDate: "Start",
    endDate: "Ende",
    groupName: "Gruppenname",
    driver: "Fahrer",
    flightNumber: "Flug",
    serviceNotes: "Servicehinweise",
    reservationNotes: "Reservierungshinweise",
    tour: "Tour",
    transfer: "Transfer",
    oneDay: "Eintägig",
    passengers: "Pax"
  },
  subcontract: "Subunternehmer",
  unassigned: "Kein Fahrzeug zugewiesen"
}, Aa = {
  feelingEmpty: "Jaučiuosi toks tuščias...",
  free: "Laisva",
  loadNext: "Kitas",
  loadPrevious: "Ankstesnis",
  over: "virš",
  taken: "Užimta",
  topbar: {
    filters: "Filtras",
    next: "kitas",
    prev: "ankstesnis",
    today: "Šiandien",
    view: "Rodinys"
  },
  search: "ieškoti",
  week: "savaitė",
  conflicts: {
    detected: "Konfliktas",
    detectedPlural: "Konfliktai",
    detectedSuffix: "Aptikta",
    conflictsWith: "Konfliktas su",
    movingTo: "Perkeliama į",
    currentlyAt: "Šiuo metu",
    conflictTime: "Konflikto laikas",
    to: "iki",
    nearbyEvent: "Artimas įvykis",
    nearbyEvents: "Artimi įvykiai",
    before: "prieš",
    after: "po",
    gap: "tarpas",
    yourEvent: "Jūsų įvykis",
    sameDay: "Ta pati diena",
    changeStart: "Keisti pradžios laiką",
    changeEnd: "Keisti pabaigos laiką",
    changeBoth: "Keisti laikus"
  },
  multiSelect: {
    selectionsPending: "pasirinkimas(-ai) laukia",
    selectionPending: "pasirinkimas laukia",
    clickToRemove: "Spustelėkite × norėdami pašalinti",
    pressEscToClear: "Paspauskite Esc norėdami išvalyti",
    clearAll: "Išvalyti Viską",
    confirmSelection: "Patvirtinti Pasirinkimą",
    confirmSelections: "Patvirtinti Pasirinkimus",
    conflictWarning: "1 pasirinkimas turi konfliktų",
    conflictsWarning: "{count} pasirinkimai turi konfliktų",
    confirmWithConflict: "Patvirtinti su Konfliktu",
    confirmWithConflicts: "Patvirtinti su Konfliktais"
  },
  tooltip: {
    client: "Klientas",
    schedule: "Tvarkaraštis",
    startDate: "Pradžia",
    endDate: "Pabaiga",
    groupName: "Grupės Pavadinimas",
    driver: "Vairuotojas",
    flightNumber: "Skrydis",
    serviceNotes: "Paslaugų Pastabos",
    reservationNotes: "Rezervacijos Pastabos",
    tour: "Turas",
    transfer: "Pervežimas",
    oneDay: "Vienos dienos",
    passengers: "Pax"
  },
  subcontract: "Subrangovas",
  unassigned: "Nepriskirta transporto priemonė"
}, Oa = [
  {
    id: "en",
    lang: Ta,
    translateCode: "en-GB",
    dayjsTranslations: xa
  },
  {
    id: "pl",
    lang: _a,
    translateCode: "pl-PL",
    dayjsTranslations: wa
  },
  {
    id: "es",
    lang: Ea,
    translateCode: "es-ES",
    dayjsTranslations: Da
  },
  {
    id: "lt",
    lang: Aa,
    translateCode: "lt-LT",
    dayjsTranslations: Ma
  },
  {
    id: "de",
    lang: Pa,
    translateCode: "de-DE",
    dayjsTranslations: Ca
  }
];
class Ia {
  constructor() {
    ur(this, "locales", Oa);
  }
  getLocales() {
    return this.locales;
  }
  addLocales(r) {
    this.locales.push(r);
  }
}
const hn = new Ia(), Vo = Qn({
  localesData: hn.getLocales(),
  currentLocale: hn.getLocales()[0],
  setCurrentLocale: () => {
  }
}), Ya = ({ children: e, lang: r, translations: t }) => {
  const [n, o] = he("en"), s = hn.getLocales(), i = ae(() => {
    const d = s.find((y) => y.id === n);
    return typeof (d == null ? void 0 : d.dayjsTranslations) == "object" && Je.locale(d.dayjsTranslations), d || s[0];
  }, [n, s]), [c, l] = he(i()), a = (d) => {
    localStorage.setItem("locale", d.translateCode), l(d);
  };
  ge(() => {
    t == null || t.forEach((d) => {
      s.find((C) => C.id === d.id) || hn.addLocales(d);
    });
  }, [s, t]), ge(() => {
    const d = localStorage.getItem("locale"), y = r ?? d ?? "en";
    localStorage.setItem("locale", y), o(y), l(i());
  }, [i, r]);
  const { Provider: u } = Vo;
  return /* @__PURE__ */ h(u, { value: { currentLocale: c, localesData: s, setCurrentLocale: a }, children: e });
}, mt = () => lt(Vo).currentLocale.lang, La = (e) => /* @__PURE__ */ re.createElement("svg", { id: "Layer_1", xmlns: "http://www.w3.org/2000/svg", xmlnsXlink: "http://www.w3.org/1999/xlink", viewBox: "0 0 514 440", ...e }, /* @__PURE__ */ re.createElement("defs", null, /* @__PURE__ */ re.createElement("style", null, ".cls-1{fill:#fff;}.cls-2{fill:#dbf0fd;}.cls-3{fill:#1c222f;}.cls-4{fill:url(#radial-gradient);}"), /* @__PURE__ */ re.createElement("radialGradient", { id: "radial-gradient", cx: 256.33, cy: 218.64, fx: 256.33, fy: 218.64, r: 206.09, gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ re.createElement("stop", { offset: 0.47, stopColor: "#ccc" }), /* @__PURE__ */ re.createElement("stop", { offset: 0.49, stopColor: "#ccc", stopOpacity: 0.95 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.59, stopColor: "#ccc", stopOpacity: 0.67 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.69, stopColor: "#ccc", stopOpacity: 0.43 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.78, stopColor: "#ccc", stopOpacity: 0.24 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.87, stopColor: "#ccc", stopOpacity: 0.11 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.94, stopColor: "#ccc", stopOpacity: 0.03 }), /* @__PURE__ */ re.createElement("stop", { offset: 1, stopColor: "#ccc", stopOpacity: 0 }))), /* @__PURE__ */ re.createElement("path", { className: "cls-4", d: "m462.42,66.49v-1h-2.13V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13Zm-54.06,0v49.92h-49.81v-49.92h49.81Zm-152.54,151.65h-49.92v-49.92h49.92v49.92Zm1-49.92h49.81v49.92h-49.81v-49.92Zm-51.92,49.92h-49.81v-49.92h49.81v49.92Zm0,1v49.81h-49.81v-49.81h49.81Zm1,0h49.92v49.81h-49.92v-49.81Zm50.92,0h49.81v49.81h-49.81v-49.81Zm50.81,0h49.92v49.81h-49.92v-49.81Zm0-1v-49.92h49.92v49.92h-49.92Zm0-50.92v-49.81h49.92v49.81h-49.92Zm-1,0h-49.81v-49.81h49.81v49.81Zm-50.81,0h-49.92v-49.81h49.92v49.81Zm-50.92,0h-49.81v-49.81h49.81v49.81Zm-50.81,0h-49.92v-49.81h49.92v49.81Zm0,1v49.92h-49.92v-49.92h49.92Zm0,50.92v49.81h-49.92v-49.81h49.92Zm0,50.81v49.92h-49.92v-49.92h49.92Zm1,0h49.81v49.92h-49.81v-49.92Zm50.81,0h49.92v49.92h-49.92v-49.92Zm50.92,0h49.81v49.92h-49.81v-49.92Zm50.81,0h49.92v49.92h-49.92v-49.92Zm50.92,0h49.81v49.92h-49.81v-49.92Zm0-1v-49.81h49.81v49.81h-49.81Zm0-50.81v-49.92h49.81v49.92h-49.81Zm0-50.92v-49.81h49.81v49.81h-49.81Zm-1-100.73v49.92h-49.92v-49.92h49.92Zm-50.92,0v49.92h-49.81v-49.92h49.81Zm-50.81,0v49.92h-49.92v-49.92h49.92Zm-50.92,0v49.92h-49.81v-49.92h49.81Zm-50.81,0v49.92h-49.92v-49.92h49.92Zm-100.73,0h49.81v49.92h-49.81v-49.92Zm0,50.92h49.81v49.81h-49.81v-49.81Zm0,50.81h49.81v49.92h-49.81v-49.92Zm0,50.92h49.81v49.81h-49.81v-49.81Zm0,50.81h49.81v49.92h-49.81v-49.92Zm0,100.73v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm100.73,0h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Zm0-50.92h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Zm0-50.92h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Z" }), /* @__PURE__ */ re.createElement("path", { className: "cls-1", d: "m418.99,155.87l-48.04,18.79v108.18h-227.53v-108.18l-48.04-18.79,38.34-27.86,42.94,13.48h161.03l42.94-13.48,38.34,27.86Zm-229.89-87.54c2.6-2.6,4.23-5.54,4.56-7.85,2.63,1.44,5.25,1.63,6.66.22,1.41-1.42,1.22-4.04-.23-6.66,2.31-.34,5.25-1.97,7.84-4.58,4.09-4.1,5.79-9.04,3.8-11.04-2-2-6.94-.29-11.03,3.81-2.42,2.42-3.99,5.13-4.47,7.35-3.13-2.38-6.62-3.01-8.33-1.29s-1.08,5.21,1.31,8.33c-2.23.48-4.93,2.06-7.35,4.48-4.09,4.1-5.79,9.04-3.8,11.04,2,2,6.94.29,11.03-3.81Zm10.82-2.58c1.28,1.28,3.55,1.1,5.06-.41,1.51-1.51,1.69-3.77.41-5.06-1.28-1.28-3.55-1.1-5.06.41-1.51,1.51-1.69,3.77-.41,5.06Z" }), /* @__PURE__ */ re.createElement("path", { className: "cls-2", d: "m251.22,145.7c-.21-.72.21-1.48.93-1.68.72-.21,1.48.21,1.68.93.75,2.63,1.57,5.34,2.43,8.06.23.72-.17,1.48-.89,1.71-.14.04-.28.06-.41.06-.58,0-1.11-.37-1.3-.95-.87-2.74-1.69-5.48-2.46-8.13Zm-3.07-25.31c-.48-2.83-.87-5.63-1.17-8.3-.08-.75-.76-1.29-1.5-1.2-.75.08-1.28.76-1.2,1.5.31,2.72.71,5.56,1.19,8.45.11.66.69,1.13,1.34,1.13.07,0,.15,0,.23-.02.74-.12,1.24-.83,1.12-1.57Zm-3.2-15.22s.04,0,.06,0c.75-.03,1.33-.67,1.3-1.42-.07-1.55-.1-3.07-.1-4.53,0-1.31.03-2.58.08-3.81.03-.75-.55-1.39-1.3-1.42-.72-.02-1.39.55-1.42,1.3-.06,1.27-.08,2.57-.08,3.92,0,1.5.04,3.07.11,4.65.03.73.63,1.3,1.36,1.3Zm.6-16.88c.08.01.15.02.22.02.65,0,1.23-.47,1.34-1.14.47-2.88,1.14-5.56,1.98-7.97.25-.71-.13-1.49-.84-1.73-.71-.25-1.49.13-1.73.84-.89,2.56-1.6,5.39-2.1,8.42-.12.74.38,1.44,1.12,1.56Zm3.46,49.2c.16.62.71,1.03,1.32,1.03.11,0,.22-.01.33-.04.73-.18,1.17-.92.99-1.65-.7-2.78-1.35-5.53-1.91-8.19-.16-.74-.88-1.2-1.61-1.05-.73.16-1.2.88-1.05,1.61.57,2.69,1.23,5.48,1.94,8.28Zm16.4-73.89c.64-.08,1.28-.09,1.95-.12,1.95,0,3.88.34,5.75,1.02.15.06.31.08.46.08.56,0,1.08-.34,1.28-.9.26-.71-.11-1.49-.82-1.74-2.16-.78-4.41-1.18-6.67-1.18h0c-.76,0-1.52.05-2.27.14-.75.09-1.28.77-1.19,1.51.09.75.77,1.28,1.51,1.19Zm-16.95,29.4c-.25.71.12,1.49.83,1.74,2.87,1.01,5.66,1.82,8.28,2.4.1.02.2.03.3.03.62,0,1.19-.43,1.33-1.07.16-.73-.3-1.46-1.03-1.62-2.51-.56-5.19-1.34-7.96-2.31-.71-.25-1.49.12-1.74.83Zm35-17.62c.16.61.71,1.01,1.31,1.01.12,0,.24-.02.36-.05.73-.2,1.15-.94.96-1.67-.78-2.9-2.34-5.61-4.5-7.85-.52-.54-1.39-.56-1.92-.03-.54.52-.56,1.38-.03,1.92,1.84,1.9,3.16,4.21,3.83,6.67Zm-9.33,19.12c-2.25.77-4.91,1.12-7.86,1.05-.75-.03-1.38.57-1.4,1.32-.02.75.57,1.38,1.32,1.4.29,0,.57.01.86.01,2.95,0,5.63-.41,7.95-1.2.71-.24,1.09-1.02.84-1.73-.24-.71-1.02-1.09-1.73-.84Zm11-12.44c-.73-.16-1.46.31-1.62,1.04-.62,2.84-1.68,5.23-3.16,7.09-.47.59-.37,1.44.22,1.91.25.2.55.29.84.29.4,0,.8-.18,1.07-.51,1.74-2.19,2.98-4.95,3.68-8.2.16-.73-.31-1.46-1.04-1.62Zm-33.61-9.51c.44,0,.86-.21,1.13-.6,1.58-2.34,3.44-4.23,5.51-5.63.62-.42.79-1.27.37-1.89-.42-.62-1.27-.79-1.89-.37-2.37,1.6-4.47,3.74-6.25,6.36-.42.62-.26,1.47.36,1.89.23.16.5.23.76.23Zm-17.85,15.17c2.56,1.38,5.14,2.66,7.67,3.8.18.08.37.12.56.12.52,0,1.01-.3,1.24-.8.31-.68,0-1.49-.68-1.8-2.47-1.11-4.99-2.36-7.5-3.72-.66-.36-1.49-.11-1.84.55-.36.66-.11,1.49.55,1.84Zm-25.71-38.23c4.09-4.1-4.68,1.35-6.68-.64-2-2,3.54-10.69-.56-6.58-4.09,4.1-4.86,7.57-2.87,9.56,2,2,6.01,1.77,10.1-2.34Zm121.24,179.57c0,6.06-4.91,10.97-10.97,10.97s-10.97-4.91-10.97-10.97,4.91-10.97,10.97-10.97,10.97,4.91,10.97,10.97Zm-5.51-.85c0-3.53-2.86-6.38-6.38-6.38s-6.38,2.86-6.38,6.38,2.86,6.38,6.38,6.38,6.38-2.86,6.38-6.38Zm-84.1,31.49c-1.86,1.86-1.86,4.87,0,6.73.93.93,2.15,1.4,3.37,1.4s2.44-.47,3.37-1.39c6.97-6.97,18.31-6.97,25.28,0,1.86,1.86,4.87,1.86,6.73,0,1.86-1.86,1.86-4.87,0-6.73-10.68-10.68-28.06-10.68-38.75,0Zm-47.36-41.78c2.19-1.14,4.69-1.36,7.05-.62,1.43.45,2.96-.35,3.41-1.78.45-1.43-.35-2.96-1.78-3.41-3.74-1.18-7.72-.83-11.2.99-3.48,1.81-6.04,4.87-7.22,8.62-.45,1.43.35,2.96,1.78,3.41.27.09.55.13.82.13,1.16,0,2.23-.74,2.59-1.91.74-2.36,2.35-4.28,4.54-5.42Zm139.73,7.33c.27,0,.55-.04.82-.13,1.43-.45,2.23-1.98,1.78-3.41-2.43-7.72-10.69-12.04-18.41-9.6-1.43.45-2.23,1.98-1.78,3.41.45,1.43,1.98,2.23,3.41,1.78,4.87-1.53,10.06,1.18,11.59,6.05.37,1.16,1.44,1.91,2.59,1.91Zm-144.88,3.81c0-6.06,4.91-10.97,10.97-10.97s10.97,4.91,10.97,10.97-4.91,10.97-10.97,10.97-10.97-4.91-10.97-10.97Zm3.65-.85c0,3.53,2.86,6.38,6.38,6.38s6.38-2.86,6.38-6.38-2.86-6.38-6.38-6.38-6.38,2.86-6.38,6.38Zm18.69-157.72c.91.91,1.93,1.87,3.05,2.85.26.23.58.34.9.34.38,0,.76-.16,1.02-.46.49-.57.44-1.43-.13-1.92-1.07-.94-2.05-1.85-2.91-2.72-.53-.53-1.39-.54-1.92,0-.53.53-.54,1.39,0,1.92Zm16.89,12.95c.22.14.47.21.72.21.45,0,.9-.23,1.16-.64.4-.64.2-1.48-.43-1.87-2.41-1.51-4.75-3.08-6.95-4.67-.61-.44-1.46-.3-1.9.3-.44.61-.3,1.46.3,1.9,2.25,1.62,4.63,3.23,7.1,4.77Zm-25.94-22.7c2-2-4-2-7.43-5.42-3.43-3.43-3-8.98-4.99-6.98-1.99,2-.83,6.39,2.6,9.82,3.43,3.43,7.83,4.58,9.82,2.58Zm137.37,101.16h-78.49c-.09-.25-.18-.52-.27-.77-.24-.71-1.02-1.09-1.73-.84-.67.23-1.03.94-.86,1.61h-79.68l-10.81,12.8h185.72l-13.89-12.8Zm-148.6-93.53c4.09-4.1-4.71,1.02-6.7-.98s3.56-10.35-.53-6.25c-4.09,4.1-5.79,9.04-3.8,11.04,2,2,6.94.29,11.03-3.81Zm211.17,194.3h-29.32v14.55s-209.51.67-218.27-4.49c-7.39-4.36-5.84-98.04-5.84-98.04h-3.42v87.98h-30.68c-10.34,0-18.72,8.38-18.72,18.72h0c0,10.34,8.38,18.72,18.72,18.72h287.53c10.34,0,18.72-8.38,18.72-18.72h0c0-10.34-8.38-18.72-18.72-18.72Z" }), /* @__PURE__ */ re.createElement("path", { className: "cls-3", d: "m274.16,260.36c.53.53.53,1.39,0,1.92-.27.27-.61.4-.96.4s-.7-.13-.96-.4c-8.3-8.3-21.8-8.3-30.09,0-.53.53-1.39.53-1.92,0-.53-.53-.53-1.39,0-1.92,9.36-9.36,24.58-9.36,33.94,0Zm-97.05-187.21c-1.35-1.35-1.61-3.53-.71-6.13.78-2.28,2.38-4.7,4.51-6.83,1.93-1.94,4.11-3.42,6.18-4.27-.55-.94-.97-1.91-1.23-2.86-.09-.35-.15-.68-.2-1.01l-5.62-1.9c-.71-.24-1.09-1.01-.85-1.72.24-.71,1.01-1.1,1.72-.85l4.93,1.66c.23-.71.6-1.34,1.11-1.86.52-.52,1.14-.89,1.85-1.12l-1.67-4.92c-.24-.71.14-1.48.85-1.73.71-.24,1.48.14,1.73.85l1.91,5.62c.33.05.67.11,1.02.2.95.25,1.92.68,2.87,1.22.84-2.08,2.33-4.27,4.26-6.19,4.77-4.78,10.34-6.42,12.96-3.82,1.35,1.35,1.61,3.53.71,6.13-.78,2.28-2.38,4.7-4.51,6.83-2.14,2.14-4.61,3.74-6.87,4.52.42,1.1.62,2.18.61,3.18.06,0,.12-.03.18-.03,1.36-.11,2.61.33,3.52,1.23.91.91,1.35,2.16,1.24,3.51-.1,1.28-.69,2.51-1.64,3.47-.96.96-2.19,1.54-3.46,1.65-.14.01-.28.02-.41.02-1.2,0-2.29-.44-3.1-1.25-.91-.91-1.35-2.15-1.24-3.51,0-.06.02-.11.03-.17-.02,0-.05,0-.07,0-.65,0-1.35-.09-2.07-.28-.34-.09-.69-.23-1.03-.36-.77,2.27-2.36,4.74-4.52,6.9-3.25,3.25-6.86,5.05-9.66,5.05-1.32,0-2.46-.4-3.3-1.23Zm24.19-11.45c-.5.5-.81,1.13-.86,1.76-.04.55.11,1.04.45,1.37.33.33.82.5,1.37.45.63-.05,1.26-.36,1.76-.86.5-.5.81-1.13.86-1.76.04-.55-.11-1.04-.45-1.37h0c-.3-.3-.71-.46-1.19-.46-.06,0-.12,0-.18,0-.63.05-1.26.36-1.76.86Zm-3.51-12.55c.31.26.62.52.91.81.82.82,1.52,1.69,2.1,2.58,1.95-.56,4.2-2.01,6.2-4,1.81-1.81,3.22-3.92,3.86-5.79.52-1.52.5-2.76-.06-3.32-1.11-1.11-5.11-.19-9.11,3.81-1.88,1.88-3.27,4.01-3.89,5.91Zm-9.29,3.22c.42,1.6,1.51,3.36,2.98,4.83,1.47,1.47,3.23,2.55,4.83,2.97,1.35.36,2.47.21,3.07-.39,1.25-1.26.5-4.81-2.6-7.9-1.47-1.47-3.23-2.55-4.83-2.97-.49-.13-.95-.19-1.36-.19-.73,0-1.32.2-1.7.58-.6.6-.74,1.72-.38,3.07Zm-9.46,18.86c1.11,1.1,5.11.19,9.11-3.81,1.98-1.98,3.44-4.28,3.99-6.22-.9-.58-1.78-1.27-2.58-2.07-.29-.29-.55-.61-.81-.91-1.88.62-4.04,2.04-5.9,3.9-1.81,1.81-3.22,3.92-3.86,5.79-.52,1.52-.5,2.76.06,3.32Zm136.18,140.83c-.72.23-1.12.99-.89,1.71.23.72.99,1.12,1.71.89,5.58-1.76,11.54,1.36,13.3,6.93.18.58.72.95,1.3.95.14,0,.27-.02.41-.06.72-.23,1.12-.99.89-1.71-2.2-7.01-9.7-10.92-16.71-8.71Zm-110.38,16.16c0,4.27-3.47,7.74-7.74,7.74s-7.74-3.47-7.74-7.74,3.47-7.74,7.74-7.74,7.74,3.47,7.74,7.74Zm-2.72,0c0-2.77-2.25-5.02-5.02-5.02s-5.02,2.25-5.02,5.02,2.25,5.02,5.02,5.02,5.02-2.25,5.02-5.02Zm-3.76-13.57c.71.23,1.48-.17,1.71-.89.23-.72-.17-1.48-.89-1.71-7.01-2.21-14.5,1.71-16.71,8.71-.23.72.17,1.48.89,1.71.14.04.27.06.41.06.58,0,1.11-.37,1.3-.95,1.75-5.58,7.72-8.69,13.3-6.93Zm221.99-58.56c-.06.49-.39.91-.85,1.09l-47.17,18.45v107.25c0,.75-.61,1.36-1.36,1.36h-227.53c-.75,0-1.36-.61-1.36-1.36v-107.25l-47.17-18.45c-.46-.18-.79-.6-.85-1.09-.06-.49.15-.98.55-1.27l38.34-27.86c.35-.25.8-.33,1.21-.2l42.74,13.42h160.61l42.74-13.42c.41-.13.86-.06,1.21.2l38.34,27.86c.4.29.61.78.55,1.27Zm-81.28,17.26h28.6l-28.6-28.53v28.53Zm-161.03,0h158.31v-30.45h-158.31v30.45Zm-23.23-11.91l19.32-19.27-40.15-12.6-35.78,25.99,44.89,17.56,11.71-11.68Zm-8.09,11.91h28.6v-28.53l-28.6,28.53Zm222.88,2.72h-224.81v105.46h224.81v-105.46Zm46.59-20.51l-35.78-25.99-40.14,12.6,31.03,30.95,44.89-17.56Zm-91.14,72.66c0,4.27-3.47,7.74-7.74,7.74s-7.74-3.47-7.74-7.74,3.47-7.74,7.74-7.74,7.74,3.47,7.74,7.74Zm-2.72,0c0-2.77-2.25-5.02-5.02-5.02s-5.02,2.25-5.02,5.02,2.25,5.02,5.02,5.02,5.02-2.25,5.02-5.02Z" })), Ra = b.div`
  height: 440px;
  width: 514px;
  position: relative;
`, Na = b.p`
  position: absolute;
  top: 75%;
  left: 50%;
  transform: translateX(-50%);
  font-size: 20px;
  letter-spacing: 1px;
  line-height: 1px;
  color: ${({ theme: e }) => e.colors.textPrimary};
`, Fa = ({ onTileClick: e }) => {
  const { feelingEmpty: r } = mt();
  return /* @__PURE__ */ z(Ra, { onClick: e, children: [
    /* @__PURE__ */ h(La, {}),
    /* @__PURE__ */ h(Na, { children: r })
  ] });
}, za = b.div`
  position: relative;
  display: flex;
`, Ha = b.div`
  position: relative;
  margin-left: ${ze};
  display: flex;
  flex-direction: column;
  contain: paint;
`, Ba = b.div`
  width: calc(${({ width: e }) => e}px - ${ze}px);
  position: sticky;
  top: 0;
  min-height: 440px;
  height: 100%;
  left: ${ze}px;
  display: flex;
  justify-content: center;
  align-items: center;
`, Wa = /* @__PURE__ */ new Set(), ja = {
  coords: { x: 0, y: 0 },
  mouseCoords: { x: 0, y: 0 },
  resourceIndex: 0,
  disposition: {
    taken: { hours: 0, minutes: 0 },
    free: { hours: 0, minutes: 0 },
    overtime: { hours: 0, minutes: 0 }
  },
  reservationData: {
    startTime: "",
    startDate: "",
    client: "",
    eventName: "",
    reservationType: Xt.Tour,
    bookingNumber: ""
  },
  tileBounds: { x: 0, y: 0, width: 0, height: 0 }
};
function Za(e, r) {
  const t = r ? [...r].sort((a, u) => a.maxPassengers - u.maxPassengers) : [], n = [], o = e.filter((a) => a.isUnassigned);
  o.length > 0 && n.push({ type: "unassigned", items: o });
  const s = e.filter((a) => !a.isUnassigned);
  for (const a of t) {
    const u = s.filter(
      (d) => !d.isSubcontract && d.categoryId === a.id
    );
    u.length > 0 && n.push({ type: "category", category: a, items: u });
  }
  const i = t.length > 0, c = s.filter(
    (a) => !a.isSubcontract && (!a.categoryId || !i)
  );
  c.length > 0 && i ? n.push({ type: "uncategorized", items: c }) : c.length > 0 && n.push({ type: "uncategorized", items: c });
  const l = s.filter((a) => a.isSubcontract);
  return l.length > 0 && n.push({ type: "subcontract", items: l }), n;
}
const Va = ({
  data: e,
  baseData: r,
  categories: t,
  onTileClick: n,
  onTileContextMenu: o,
  onItemClick: s,
  toggleTheme: i,
  topBarWidth: c,
  onEventDrop: l,
  onEventDrag: a,
  draggableConfig: u,
  onTimeRangeSelect: d,
  onMultiTimeRangeSelect: y,
  clickToAddConfig: C
}) => {
  const [v, x] = he(ja), [m, A] = he(e), [X, N] = he(!1), [Z, w] = he(!1), [p, f] = he(""), [D, $] = he(/* @__PURE__ */ new Set()), [S, F] = he(/* @__PURE__ */ new Set()), H = ue([]);
  ge(() => () => H.current.forEach(clearTimeout), []);
  const {
    zoom: P,
    startDate: O,
    isLoading: T,
    config: { includeTakenHoursOnWeekendsInDayView: j, showTooltip: I, showThemeToggle: M, hourFormat: Y }
  } = Qe(), q = ue(null), oe = ue(null), [B, R] = he(124), {
    page: L,
    projectsPerPerson: ne,
    rowsPerItem: k,
    currentPageNum: G,
    pagesAmount: E,
    next: ee,
    previous: V,
    reset: W
  } = ya(m), { effectiveCategories: g, effectivePage: U } = ke(() => {
    if (t && t.length > 0)
      return { effectiveCategories: t, effectivePage: L };
    const ie = ua(L);
    if (ie.categories.length === 0)
      return { effectiveCategories: void 0, effectivePage: L };
    const de = L.map((fe) => {
      if (fe.isSubcontract || fe.isUnassigned || fe.capacity == null)
        return fe;
      const we = ie.capacityToCategoryId.get(fe.capacity);
      return we ? { ...fe, categoryId: we } : fe;
    });
    return { effectiveCategories: ie.categories, effectivePage: de };
  }, [t, L]), _ = ae(
    (ie) => {
      if (D.has(ie)) {
        $((fe) => {
          const we = new Set(fe);
          return we.delete(ie), we;
        });
        return;
      }
      if (Ho()) {
        $((fe) => new Set(fe).add(ie));
        return;
      }
      F((fe) => new Set(fe).add(ie));
      const de = setTimeout(() => {
        $((fe) => new Set(fe).add(ie)), F((fe) => {
          const we = new Set(fe);
          return we.delete(ie), we;
        });
      }, 190);
      H.current.push(de);
    },
    [D]
  ), J = ke(() => {
    const ie = [];
    U.some((we) => we.isUnassigned) && ie.push("__unassigned__");
    const de = g ? [...g].sort((we, We) => we.maxPassengers - We.maxPassengers) : [];
    for (const we of de)
      U.some((We) => !We.isSubcontract && We.categoryId === we.id) && ie.push(we.id);
    const fe = U.filter((we) => we.isSubcontract);
    return fe.length > 0 && (ie.push(it), ie.push(...Vn(fe).providers.map((we) => an(we.id)))), ie;
  }, [g, U]), te = ae(() => {
    $(/* @__PURE__ */ new Set());
  }, []), K = ae(() => {
    $(new Set(J));
  }, [J]), ce = ke(() => {
    if (S.size === 0)
      return Wa;
    const ie = /* @__PURE__ */ new Set();
    for (const de of U) {
      const fe = de.isUnassigned ? "__unassigned__" : de.isSubcontract ? it : de.categoryId, we = !!de.provider && S.has(an(de.provider.id));
      (fe && S.has(fe) || we) && ie.add(de.id);
    }
    return ie;
  }, [S, U]), {
    visiblePage: me,
    visibleRowsPerItem: le,
    visibleTotalRows: ve,
    visibleProjectsPerPerson: De,
    separatorRowIndices: be,
    subcontractSeparatorIndex: se,
    unassignedSeparatorIndex: pe,
    providerSeparatorIndices: Ne
  } = ke(() => {
    const ie = Za(U, g), de = ((g == null ? void 0 : g.length) ?? 0) > 0, fe = /* @__PURE__ */ new Map();
    L.forEach((Oe, st) => fe.set(Oe.id, st));
    const we = [], We = [], ut = [], Ke = [];
    let Dt = 0, gt = -1, Kt = -1;
    const rt = [], ot = (Oe) => {
      for (const st of Oe) {
        const Et = fe.get(st.id) ?? 0, _t = k[Et];
        we.push(st), We.push(_t), ut.push(ne[Et]), Dt += _t;
      }
    };
    for (const Oe of ie)
      if (Oe.type === "unassigned" || Oe.type === "subcontract" || Oe.type === "category" && de) {
        const Et = Oe.type === "unassigned" ? "__unassigned__" : Oe.type === "subcontract" ? it : Oe.category.id, _t = D.has(Et);
        if (Oe.type === "subcontract" && (gt = Ke.length), Oe.type === "unassigned" && (Kt = Ke.length), Ke.push(Dt), _t)
          continue;
        if (Oe.type !== "subcontract") {
          ot(Oe.items);
          continue;
        }
        const { loose: xn, providers: bn } = Vn(Oe.items);
        ot(xn);
        for (const Jt of bn)
          rt.push(Ke.length), Ke.push(Dt), D.has(an(Jt.id)) || ot(Jt.items);
      } else
        ot(Oe.items);
    const vn = We.reduce((Oe, st) => Oe + st, 0);
    return {
      visiblePage: we,
      visibleRowsPerItem: We,
      visibleTotalRows: vn,
      visibleProjectsPerPerson: ut,
      separatorRowIndices: Ke,
      subcontractSeparatorIndex: gt,
      unassignedSeparatorIndex: Kt,
      providerSeparatorIndices: rt
    };
  }, [U, g, L, D, k, ne]), Ue = ke(
    () => U.reduce(
      (ie, de) => de.isUnassigned ? ie + de.data.reduce((fe, we) => fe + we.length, 0) : ie,
      0
    ),
    [U]
  ), Fe = ue(null), kt = ue(
    Zn(
      (ie, de, fe, we, We, ut, Ke) => {
        if (!q.current)
          return;
        const { tile: Dt, segmentId: gt } = Te(ie);
        if (gt && gt === Fe.current)
          return;
        if (Fe.current = null, !gt || !Dt) {
          N(!1);
          return;
        }
        const Kt = xe(gt, de), rt = q.current.getBoundingClientRect(), ot = Dt.getBoundingClientRect(), vn = { x: ie.clientX - rt.left, y: ie.clientY - rt.top }, Oe = {
          x: ie.clientX - rt.left,
          y: ie.clientY - rt.top
        }, st = {
          x: ot.left - rt.left,
          y: ot.top - rt.top,
          width: ot.width,
          height: ot.height
        }, {
          coords: { x: Et, y: _t },
          resourceIndex: xn,
          disposition: bn,
          reservationData: Jt
        } = la(
          Kt,
          fe,
          vn,
          we,
          We,
          ut,
          j,
          Ke
        );
        x({
          coords: { x: Et, y: _t },
          mouseCoords: Oe,
          resourceIndex: xn,
          disposition: bn,
          reservationData: Jt,
          tileBounds: st
        }), N(!0);
      },
      4
    )
  ), tt = ue(
    Zn((ie, de) => {
      W(), A(
        ie.map((fe) => ({
          ...fe,
          data: fe.data.filter((we) => {
            const { title: We, description: ut, subtitle: Ke } = we;
            return (We == null ? void 0 : We.toLowerCase().includes(de.toLowerCase())) || (Ke == null ? void 0 : Ke.toLowerCase().includes(de.toLowerCase())) || (ut == null ? void 0 : ut.toLowerCase().includes(de.toLowerCase()));
          })
        })).filter((fe) => fe.data.length > 0)
      );
    }, 500)
  ), xe = (ie, de) => {
    if (ie)
      return de.flatMap((fe) => fe.data).find((fe) => fe.segmentId === ie);
  }, Te = (ie) => {
    if (!ie.target)
      return { tile: null, segmentId: null };
    const de = ie.target.closest("[data-segment-id]");
    return de ? { tile: de, segmentId: de.getAttribute("data-segment-id") } : { tile: null, segmentId: null };
  }, Be = (ie) => {
    const de = ie.target.value;
    f(de), tt.current.cancel(), de ? tt.current(e, de) : (W(), A(e));
  }, Ae = ae(() => {
    kt.current.cancel(), N(!1);
  }, []), nt = ae(
    (ie, de) => {
      Fe.current = String(ie.segmentId), Ae(), o == null || o(ie, de);
    },
    [Ae, o]
  );
  return ge(() => {
    const ie = (fe) => kt.current(
      fe,
      e,
      O,
      le,
      De,
      P,
      Y ?? "12h"
    ), de = q.current;
    if (de)
      return de.addEventListener("mousemove", ie), de.addEventListener("mouseleave", Ae), () => {
        de.removeEventListener("mousemove", ie), de.removeEventListener("mouseleave", Ae);
      };
  }, [
    kt,
    Ae,
    De,
    le,
    O,
    P,
    Y,
    e
  ]), ge(() => {
    p ? (tt.current.cancel(), tt.current(e, p)) : A(e);
  }, [e, p]), pn(() => {
    const ie = oe.current;
    if (!ie)
      return;
    const de = () => R(ie.offsetHeight);
    de();
    const fe = new ResizeObserver(de);
    return fe.observe(ie), () => fe.disconnect();
  }, []), /* @__PURE__ */ z(za, { children: [
    /* @__PURE__ */ h(
      bl,
      {
        headerHeight: B,
        data: U,
        categories: g,
        pageNum: G,
        pagesAmount: E,
        rows: k,
        onLoadNext: ee,
        onLoadPrevious: V,
        searchInputValue: p,
        onSearchInputChange: Be,
        onItemClick: s,
        collapsedGroups: D,
        fadingGroups: S,
        onToggleGroup: _,
        allGroupIds: J,
        onExpandAll: te,
        onCollapseAll: K,
        unassignedCount: Ue
      }
    ),
    /* @__PURE__ */ z(Ha, { children: [
      /* @__PURE__ */ h(
        ql,
        {
          ref: oe,
          zoom: P,
          topBarWidth: c,
          showThemeToggle: M,
          toggleTheme: i
        }
      ),
      e.length ? /* @__PURE__ */ h(
        oa,
        {
          data: me,
          baseData: r || e,
          zoom: P,
          rows: ve,
          ref: q,
          onTileClick: n,
          onTileContextMenu: o && nt,
          onEventDrop: l,
          onEventDrag: a,
          draggableConfig: u,
          onDragStateChange: w,
          onTimeRangeSelect: d,
          onMultiTimeRangeSelect: y,
          clickToAddConfig: C,
          separatorRowIndices: be,
          subcontractSeparatorIndex: se,
          warningSeparatorIndex: Ue > 0 ? pe : -1,
          providerSeparatorIndices: Ne,
          fadingUnitIds: ce
        }
      ) : /* @__PURE__ */ h(Ba, { width: c, children: T ? /* @__PURE__ */ h(qn, { isLoading: T, position: "left" }) : /* @__PURE__ */ h(Fa, {}) }),
      I && /* @__PURE__ */ h(Bd, { tooltipData: v, visible: X && !Z })
    ] })
  ] });
}, Ga = b.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 9px 16px 9px ${ze + 16}px;
  border-bottom: 1px solid ${({ theme: e }) => e.colors.border};
  background: ${({ theme: e }) => e.mode === "dark" ? e.colors.primary : "#fff"};
`, Nr = b.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: ${({ $at: e }) => e === "end" ? "flex-end" : "flex-start"};
`, Ua = b.span`
  width: 1px;
  height: 20px;
  background: #c8d5cd;
  margin: 0 3px;
`, Xa = b.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
`, Fr = b.button`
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
    background: ${({ theme: e }) => e.colors.hover};
  }
`, Ka = b.button`
  font-size: 13px;
  font-weight: 700;
  color: #184546;
  border: 1px solid #c8d5cd;
  background: #fff;
  border-radius: 8px;
  padding: 6px 14px;
  cursor: pointer;
  &:hover {
    background: ${({ theme: e }) => e.colors.hover};
  }
`, Ja = b.div`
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
    border-left: 1px solid ${({ theme: e }) => e.colors.border};
  }
  & > button.on {
    background: #5c8374;
    color: #fff;
  }
`, zr = b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 650;
  color: ${({ $primary: e }) => e ? "#fff" : "#3a4c46"};
  border: 1px solid ${({ $primary: e }) => e ? "transparent" : "#c8d5cd"};
  background: ${({ $primary: e }) => e ? "#5c8374" : "#fff"};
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
`, qa = b.label`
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
`, Qa = b.span`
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
`, Ht = ({ children: e, sw: r = 2 }) => /* @__PURE__ */ h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: r, strokeLinecap: "round", strokeLinejoin: "round", children: e }), ec = () => {
  var r, t;
  const e = document.getElementById(Yo);
  document.fullscreenElement ? (t = document.exitFullscreen) == null || t.call(document) : (r = e == null ? void 0 : e.requestFullscreen) == null || r.call(e);
}, tc = () => {
  const {
    config: e,
    zoom: r,
    handleGoNext: t,
    handleGoPrev: n,
    handleGoToday: o,
    setZoom: s,
    goToDate: i,
    toggleDisplayActiveUnits: c,
    toolbarActions: l
  } = Qe(), { filterButtonState: a = -1 } = e;
  return /* @__PURE__ */ z(Ga, { width: 0, children: [
    /* @__PURE__ */ z(Nr, { $at: "start", children: [
      /* @__PURE__ */ z(Xa, { children: [
        /* @__PURE__ */ h(Fr, { onClick: n, "aria-label": "Anterior", children: /* @__PURE__ */ h(Ht, { children: /* @__PURE__ */ h("path", { d: "m15 18-6-6 6-6" }) }) }),
        /* @__PURE__ */ h(Ka, { onClick: o, children: "Hoy" }),
        /* @__PURE__ */ h(Fr, { onClick: t, "aria-label": "Siguiente", children: /* @__PURE__ */ h(Ht, { children: /* @__PURE__ */ h("path", { d: "m9 18 6-6-6-6" }) }) })
      ] }),
      e.showViewSwitcher !== !1 && /* @__PURE__ */ z(Ie, { children: [
        /* @__PURE__ */ h(Ua, {}),
        /* @__PURE__ */ z(Ja, { children: [
          /* @__PURE__ */ h("button", { className: r === 2 ? "on" : "", onClick: () => s(2), children: "Día" }),
          /* @__PURE__ */ h("button", { className: r === 0 ? "on" : "", onClick: () => s(0), children: "Semana" }),
          /* @__PURE__ */ h("button", { className: r === 1 ? "on" : "", onClick: () => s(1), children: "Mes" })
        ] })
      ] }),
      e.showJumpToDate !== !1 && /* @__PURE__ */ z(qa, { children: [
        /* @__PURE__ */ z(Ht, { children: [
          /* @__PURE__ */ h("path", { d: "M20.5 11.5V7.5A2.5 2.5 0 0 0 18 5H6A2.5 2.5 0 0 0 3.5 7.5V18A2.5 2.5 0 0 0 6 20.5h5" }),
          /* @__PURE__ */ h("path", { d: "M3.5 9.5h17M8 3.5v3M16 3.5v3" }),
          /* @__PURE__ */ h("circle", { cx: "16.7", cy: "16.7", r: "2.7" })
        ] }),
        "Ir a fecha",
        /* @__PURE__ */ h(
          "input",
          {
            type: "date",
            onClick: (u) => {
              var d, y;
              try {
                (y = (d = u.currentTarget).showPicker) == null || y.call(d);
              } catch {
              }
            },
            onChange: (u) => u.target.value && i(u.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ z(Nr, { $at: "end", children: [
      e.showFilterButton !== !1 && a >= 0 && /* @__PURE__ */ z(zr, { $primary: !!a, onClick: c, children: [
        /* @__PURE__ */ h(Ht, { children: /* @__PURE__ */ h("path", { d: "M4 6.5h16l-6 7v4.5l-4 2v-6.5z" }) }),
        "Filtros",
        !!a && /* @__PURE__ */ h(Qa, { children: a })
      ] }),
      e.showFullscreenButton !== !1 && /* @__PURE__ */ z(zr, { onClick: ec, children: [
        /* @__PURE__ */ h(Ht, { children: /* @__PURE__ */ h("path", { d: "M8 4H5.5A1.5 1.5 0 0 0 4 5.5V8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M16 20h2.5a1.5 1.5 0 0 0 1.5-1.5V16" }) }),
        "Pantalla completa"
      ] }),
      l
    ] })
  ] });
}, nc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 5.25C12.4142 5.25 12.75 5.58579 12.75 6V11.25H18C18.4142 11.25 18.75 11.5858 18.75 12C18.75 12.4142 18.4142 12.75 18 12.75H12.75V18C12.75 18.4142 12.4142 18.75 12 18.75C11.5858 18.75 11.25 18.4142 11.25 18V12.75H6C5.58579 12.75 5.25 12.4142 5.25 12C5.25 11.5858 5.58579 11.25 6 11.25H11.25V6C11.25 5.58579 11.5858 5.25 12 5.25Z" })), rc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5.25 12C5.25 11.5858 5.58579 11.25 6 11.25H18C18.4142 11.25 18.75 11.5858 18.75 12C18.75 12.4142 18.4142 12.75 18 12.75H6C5.58579 12.75 5.25 12.4142 5.25 12Z" })), oc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5.33008 2.76001C4.65781 2.76001 4.06006 3.31031 4.06006 4.13V6.45001C4.06006 6.6129 4.11982 6.88231 4.25809 7.19052C4.39356 7.49249 4.5738 7.76311 4.75036 7.93967L4.76365 7.9533L8.60367 11.9933C8.61628 12.0066 8.6284 12.0203 8.64001 12.0345C8.90276 12.3549 9.14136 12.7775 9.31532 13.2131C9.48804 13.6456 9.62006 14.1484 9.62006 14.63V19.98C9.62006 20.9693 10.7551 21.5824 11.6002 21.0655L13.0033 20.1599L13.0205 20.1491C13.1208 20.0882 13.2665 19.9358 13.3909 19.6966C13.5132 19.4611 13.5701 19.2272 13.5701 19.07C13.5701 18.6558 13.9059 18.32 14.3201 18.32C14.7343 18.32 15.0701 18.6558 15.0701 19.07C15.0701 19.5228 14.9269 19.9939 14.7218 20.3885C14.5202 20.7761 14.2142 21.1755 13.8093 21.425L12.4068 22.3302L12.3945 22.3379C10.6202 23.435 8.12006 22.2286 8.12006 19.98V14.63C8.12006 14.4016 8.05207 14.0944 7.92229 13.7694C7.79829 13.4589 7.63905 13.1851 7.49575 13.0049L3.68249 8.9931C3.3523 8.66063 3.08013 8.22943 2.8895 7.80449C2.70028 7.38271 2.56006 6.89712 2.56006 6.45001V4.13C2.56006 2.5297 3.78235 1.26001 5.33008 1.26001H18.67C20.1942 1.26001 21.4401 2.50577 21.4401 4.03V6.25C21.4401 6.79751 21.2722 7.36158 21.0548 7.83769C20.8366 8.31586 20.5373 8.77344 20.2104 9.10034C19.9175 9.39323 19.4426 9.39323 19.1497 9.10034C18.8568 8.80744 18.8568 8.33257 19.1497 8.03968C19.3228 7.86657 19.5285 7.56915 19.6903 7.21482C19.853 6.85843 19.9401 6.51249 19.9401 6.25V4.03C19.9401 3.33423 19.3658 2.76001 18.67 2.76001H5.33008Z", fill: "currentColor" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M16.0701 10.87C14.717 10.87 13.6201 11.9669 13.6201 13.32C13.6201 14.6731 14.717 15.77 16.0701 15.77C17.4232 15.77 18.5201 14.6731 18.5201 13.32C18.5201 11.9669 17.4232 10.87 16.0701 10.87ZM12.1201 13.32C12.1201 11.1385 13.8885 9.37 16.0701 9.37C18.2516 9.37 20.0201 11.1385 20.0201 13.32C20.0201 15.5015 18.2516 17.27 16.0701 17.27C13.8886 17.27 12.1201 15.5015 12.1201 13.32Z", fill: "currentColor" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M18.3397 15.5897C18.6326 15.2968 19.1075 15.2968 19.4004 15.5897L20.4004 16.5897C20.6933 16.8826 20.6933 17.3574 20.4004 17.6503C20.1075 17.9432 19.6326 17.9432 19.3397 17.6503L18.3397 16.6503C18.0468 16.3574 18.0468 15.8826 18.3397 15.5897Z", fill: "currentColor" })), sc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10.1003 5.39966C10.3932 5.69256 10.3932 6.16743 10.1003 6.46032L5.31065 11.25H20.5C20.9142 11.25 21.25 11.5858 21.25 12C21.25 12.4142 20.9142 12.75 20.5 12.75H5.31067L10.1003 17.5397C10.3932 17.8326 10.3932 18.3074 10.1003 18.6003C9.80744 18.8932 9.33256 18.8932 9.03967 18.6003L2.96967 12.5303C2.82902 12.3897 2.75 12.1989 2.75 12C2.75 11.8011 2.82902 11.6103 2.96967 11.4697L9.03967 5.39966C9.33256 5.10677 9.80744 5.10677 10.1003 5.39966Z" })), ic = (e) => /* @__PURE__ */ re.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M13.8997 5.39966C14.1926 5.10677 14.6674 5.10677 14.9603 5.39966L21.0303 11.4697C21.171 11.6103 21.25 11.8011 21.25 12C21.25 12.1989 21.171 12.3897 21.0303 12.5303L14.9603 18.6003C14.6674 18.8932 14.1926 18.8932 13.8997 18.6003C13.6068 18.3074 13.6068 17.8326 13.8997 17.5397L18.6893 12.75H3.5C3.08579 12.75 2.75 12.4142 2.75 12C2.75 11.5858 3.08579 11.25 3.5 11.25H18.6893L13.8997 6.46032C13.6068 6.16743 13.6068 5.69256 13.8997 5.39966Z" })), ac = (e) => /* @__PURE__ */ re.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 2.75C6.89137 2.75 2.75 6.89137 2.75 12C2.75 14.2736 3.57027 16.3556 4.93102 17.9662C5.29334 17.2869 5.86897 16.6773 6.61129 16.1778L6.61502 16.1753L6.61503 16.1753C8.13359 15.1666 10.0914 14.685 12.0075 14.685C13.9234 14.685 15.8774 15.1665 17.3871 16.1767L17.3887 16.1778C18.131 16.6773 18.7067 17.2869 19.069 17.9662C20.4297 16.3556 21.25 14.2736 21.25 12C21.25 6.89137 17.1086 2.75 12 2.75ZM13.6371 22.6261C18.7972 21.8377 22.75 17.3805 22.75 12C22.75 6.06294 17.9371 1.25 12 1.25C6.06294 1.25 1.25 6.06294 1.25 12C1.25 17.9371 6.06294 22.75 12 22.75C12.1855 22.75 12.37 22.7453 12.5532 22.736C12.8268 22.7221 13.0977 22.698 13.3655 22.6641C13.4564 22.6526 13.5469 22.6399 13.6371 22.6261ZM17.9216 19.1C17.7538 18.5356 17.323 17.9417 16.5521 17.4228C15.3419 16.6133 13.6963 16.185 12.0075 16.185C10.3195 16.185 8.66811 16.613 7.44686 17.4235C6.67666 17.9422 6.24614 18.5359 6.07838 19.1C7.06079 19.9227 8.21266 20.5433 9.47543 20.9013C10.2779 21.1284 11.1248 21.25 12 21.25C12.8752 21.25 13.7221 21.1284 14.5246 20.9013C15.7873 20.5433 16.9392 19.9227 17.9216 19.1ZM12 6.98C10.5957 6.98 9.47 8.11272 9.47 9.51C9.47 10.8588 10.5236 11.9585 11.8587 12.0284C11.9506 12.0209 12.0487 12.0202 12.1439 12.0283C13.4732 11.9572 14.5212 10.8618 14.53 9.50795C14.5289 8.1131 13.3951 6.98 12 6.98ZM7.97 9.51C7.97 7.28728 9.7643 5.48 12 5.48C14.2242 5.48 16.03 7.28579 16.03 9.51V9.51424H16.03C16.0177 11.6826 14.3122 13.4557 12.1456 13.5296C12.1016 13.5311 12.0575 13.5287 12.0139 13.5225C12.0182 13.5231 12.0191 13.523 12.0163 13.5228C12.0137 13.5227 12.0094 13.5225 12.0037 13.5225C11.9915 13.5225 11.9801 13.5233 11.973 13.5242C11.9337 13.5291 11.8941 13.5309 11.8544 13.5296C9.69161 13.4558 7.97 11.6855 7.97 9.51Z", fill: "#777" })), cc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 14, height: 14, viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M1.3125 2.91536C1.3125 2.02941 2.03071 1.3112 2.91667 1.3112H11.0833C11.9693 1.3112 12.6875 2.02941 12.6875 2.91536V11.082C12.6875 11.968 11.9693 12.6862 11.0833 12.6862H2.91667C2.03071 12.6862 1.3125 11.968 1.3125 11.082V2.91536ZM2.91667 2.1862C2.51396 2.1862 2.1875 2.51266 2.1875 2.91536V11.082C2.1875 11.4847 2.51396 11.8112 2.91667 11.8112H11.0833C11.486 11.8112 11.8125 11.4847 11.8125 11.082V2.91536C11.8125 2.51266 11.486 2.1862 11.0833 2.1862H2.91667Z", fill: "#EF4444" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M4.375 0.144531C4.61662 0.144531 4.8125 0.340407 4.8125 0.582031V3.20703C4.8125 3.44866 4.61662 3.64453 4.375 3.64453C4.13338 3.64453 3.9375 3.44866 3.9375 3.20703V0.582031C3.9375 0.340407 4.13338 0.144531 4.375 0.144531Z", fill: "#EF4444" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.625 0.144531C9.86662 0.144531 10.0625 0.340407 10.0625 0.582031V3.20703C10.0625 3.44866 9.86662 3.64453 9.625 3.64453C9.38338 3.64453 9.1875 3.44866 9.1875 3.20703V0.582031C9.1875 0.340407 9.38338 0.144531 9.625 0.144531Z", fill: "#EF4444" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.05936 6.01326C9.23021 6.18411 9.23021 6.46112 9.05936 6.63198L5.55936 10.132C5.3885 10.3028 5.11149 10.3028 4.94064 10.132C4.76979 9.96112 4.76979 9.68411 4.94064 9.51326L8.44064 6.01326C8.6115 5.8424 8.8885 5.8424 9.05936 6.01326Z", fill: "#EF4444" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.05936 10.132C8.8885 10.3028 8.61149 10.3028 8.44064 10.132L4.94064 6.63198C4.76979 6.46112 4.76979 6.18411 4.94064 6.01326C5.11149 5.8424 5.3885 5.8424 5.55936 6.01326L9.05936 9.51326C9.23021 9.68411 9.23021 9.96112 9.05936 10.132Z", fill: "#EF4444" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.6875 4.66536C12.6875 4.90699 12.4916 5.10286 12.25 5.10286H1.75C1.50838 5.10286 1.3125 4.90699 1.3125 4.66536C1.3125 4.42374 1.50838 4.22786 1.75 4.22786H12.25C12.4916 4.22786 12.6875 4.42374 12.6875 4.66536Z", fill: "#EF4444" })), lc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 14, height: 14, viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M1.3125 2.91536C1.3125 2.02941 2.03071 1.3112 2.91667 1.3112H11.0833C11.9693 1.3112 12.6875 2.02941 12.6875 2.91536V11.082C12.6875 11.968 11.9693 12.6862 11.0833 12.6862H2.91667C2.03071 12.6862 1.3125 11.968 1.3125 11.082V2.91536ZM2.91667 2.1862C2.51396 2.1862 2.1875 2.51266 2.1875 2.91536V11.082C2.1875 11.4847 2.51396 11.8112 2.91667 11.8112H11.0833C11.486 11.8112 11.8125 11.4847 11.8125 11.082V2.91536C11.8125 2.51266 11.486 2.1862 11.0833 2.1862H2.91667Z", fill: "#278904" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M4.375 0.144531C4.61662 0.144531 4.8125 0.340407 4.8125 0.582031V3.20703C4.8125 3.44866 4.61662 3.64453 4.375 3.64453C4.13338 3.64453 3.9375 3.44866 3.9375 3.20703V0.582031C3.9375 0.340407 4.13338 0.144531 4.375 0.144531Z", fill: "#278904" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.625 0.144531C9.86662 0.144531 10.0625 0.340407 10.0625 0.582031V3.20703C10.0625 3.44866 9.86662 3.64453 9.625 3.64453C9.38338 3.64453 9.1875 3.44866 9.1875 3.20703V0.582031C9.1875 0.340407 9.38338 0.144531 9.625 0.144531Z", fill: "#278904" }), /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.6875 4.66536C12.6875 4.90699 12.4916 5.10286 12.25 5.10286H1.75C1.50838 5.10286 1.3125 4.90699 1.3125 4.66536C1.3125 4.42374 1.50838 4.22786 1.75 4.22786H12.25C12.4916 4.22786 12.6875 4.42374 12.6875 4.66536Z", fill: "#278904" })), dc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3.59957 6.73486C3.40431 6.5396 3.40431 6.22301 3.59957 6.02775L7.64624 1.98108C7.74001 1.88732 7.86718 1.83464 7.99979 1.83464C8.1324 1.83464 8.25958 1.88732 8.35334 1.98108L12.4 6.02775C12.5953 6.22301 12.5953 6.5396 12.4 6.73486C12.2047 6.93012 11.8882 6.93012 11.6929 6.73486L8.4998 3.54175L8.4998 13.668C8.4998 13.9441 8.27594 14.168 7.9998 14.168C7.72365 14.168 7.4998 13.9441 7.4998 13.668L7.4998 3.54174L4.30668 6.73486C4.11142 6.93012 3.79483 6.93012 3.59957 6.73486Z" })), uc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 17, height: 16, viewBox: "0 0 17 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M4.09957 9.26775C4.29483 9.07249 4.61142 9.07249 4.80668 9.26775L7.9998 12.4609L7.9998 2.33463C7.9998 2.05848 8.22365 1.83463 8.4998 1.83463C8.77594 1.83463 8.9998 2.05848 8.9998 2.33463L8.9998 12.4609L12.1929 9.26775C12.3882 9.07249 12.7047 9.07249 12.9 9.26775C13.0953 9.46301 13.0953 9.77959 12.9 9.97486L8.85334 14.0215C8.75958 14.1153 8.6324 14.168 8.49979 14.168C8.36718 14.168 8.24001 14.1153 8.14624 14.0215L4.09957 9.97486C3.90431 9.77959 3.90431 9.46301 4.09957 9.26775Z" })), fc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M11 4.75C7.54822 4.75 4.75 7.54822 4.75 11C4.75 14.4518 7.54822 17.25 11 17.25C14.4518 17.25 17.25 14.4518 17.25 11C17.25 7.54822 14.4518 4.75 11 4.75ZM3.25 11C3.25 6.71979 6.71979 3.25 11 3.25C15.2802 3.25 18.75 6.71979 18.75 11C18.75 12.87 18.0877 14.5853 16.9848 15.9242L21.5303 20.4697C21.8232 20.7626 21.8232 21.2374 21.5303 21.5303C21.2374 21.8232 20.7626 21.8232 20.4697 21.5303L15.9242 16.9848C14.5853 18.0877 12.87 18.75 11 18.75C6.71979 18.75 3.25 15.2802 3.25 11Z", fill: "#777777" })), hc = (e) => /* @__PURE__ */ re.createElement("svg", { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3.64645 3.64645C3.84171 3.45118 4.15829 3.45118 4.35355 3.64645L8 7.29289L11.6464 3.64645C11.8417 3.45118 12.1583 3.45118 12.3536 3.64645C12.5488 3.84171 12.5488 4.15829 12.3536 4.35355L8.70711 8L12.3536 11.6464C12.5488 11.8417 12.5488 12.1583 12.3536 12.3536C12.1583 12.5488 11.8417 12.5488 11.6464 12.3536L8 8.70711L4.35355 12.3536C4.15829 12.5488 3.84171 12.5488 3.64645 12.3536C3.45118 12.1583 3.45118 11.8417 3.64645 11.6464L7.29289 8L3.64645 4.35355C3.45118 4.15829 3.45118 3.84171 3.64645 3.64645Z" })), pc = (e) => /* @__PURE__ */ re.createElement("svg", { width: "800px", height: "800px", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("path", { d: "M12 22C17.5228 22 22 17.5228 22 12C22 11.5373 21.3065 11.4608 21.0672 11.8568C19.9289 13.7406 17.8615 15 15.5 15C11.9101 15 9 12.0899 9 8.5C9 6.13845 10.2594 4.07105 12.1432 2.93276C12.5392 2.69347 12.4627 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z", fill: "#1C274C" })), mc = (e) => /* @__PURE__ */ re.createElement("svg", { width: "800px", height: "800px", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, /* @__PURE__ */ re.createElement("circle", { cx: 12, cy: 12, r: 5, stroke: "#1C274C", strokeWidth: 1.5 }), /* @__PURE__ */ re.createElement("path", { d: "M12 2V4", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" }), /* @__PURE__ */ re.createElement("path", { d: "M12 20V22", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" }), /* @__PURE__ */ re.createElement("path", { d: "M4 12L2 12", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" }), /* @__PURE__ */ re.createElement("path", { d: "M22 12L20 12", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" }), /* @__PURE__ */ re.createElement("path", { d: "M19.7778 4.22266L17.5558 6.25424", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" }), /* @__PURE__ */ re.createElement("path", { d: "M4.22217 4.22266L6.44418 6.25424", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" }), /* @__PURE__ */ re.createElement("path", { d: "M6.44434 17.5557L4.22211 19.7779", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" }), /* @__PURE__ */ re.createElement("path", { d: "M19.7778 19.7773L17.5558 17.5551", stroke: "#1C274C", strokeWidth: 1.5, strokeLinecap: "round" })), gc = {
  add: nc,
  subtract: rc,
  filter: oc,
  arrowLeft: sc,
  arrowRight: ic,
  defaultAvatar: ac,
  calendarWarning: cc,
  calendarFree: lc,
  arrowDown: uc,
  arrowUp: dc,
  search: fc,
  close: hc,
  moon: pc,
  sun: mc
}, $n = ({ iconName: e, width: r, height: t, fill: n, className: o }) => {
  const { colors: s } = mn(), i = gc[e];
  return i ? /* @__PURE__ */ h(
    i,
    {
      style: { transition: ".5s ease" },
      fill: n ?? s.accent,
      width: r,
      height: t,
      className: o
    }
  ) : null;
}, yc = (e, r, t) => ({
  outlined: {
    color: t ? e.colors.disabled : e.colors.accent,
    border: `1px solid ${t ? e.colors.disabled : e.colors.accent}`,
    background: "transparent"
  },
  filled: {
    color: t ? e.colors.primary : e.colors.textSecondary,
    background: t ? e.colors.disabled : e.colors.accent,
    border: "1px solid transparent"
  }
})[r];
b.button`
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  min-height: 24px;
  border-radius: ${({ isFullRounded: e }) => e ? "50%" : "4px"};
  cursor: ${({ disabled: e }) => e ? "auto" : "pointer"};
  font-size: 14px;
  gap: 4px;
  padding: ${({ hasChildren: e }) => e ? "0 10px" : "0"};
  transition: 0.5s ease;
  ${({ theme: e, variant: r, disabled: t }) => yc(e, r, t)}
`;
const vc = b.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${Io}px;
  box-sizing: border-box;
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 16px 8px;
  border-top: 1px solid #e0e8e3;
  background: #f3f7f4;
  font-family: ${Ve};
`, xc = b.div`
  flex: none;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #74897f;
  white-space: nowrap;
  line-height: 1.3;
`, bc = b.div`
  position: relative;
  flex: 1;
  height: 40px;
  background: #fff;
  border: 1px solid #c8d5cd;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
`, wc = b.div`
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
`, Sc = b.span`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 1px;
  background: #e0e8e3;
`, Cc = b.div`
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 5px;
  top: 18px;
  display: flex;
  align-items: flex-end;
  gap: 2px;
`, $c = b.div`
  flex: 1;
  border-radius: 2px 2px 0 0;
  min-height: 3px;
`, Mc = b.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 2px;
  background: ${({ theme: e }) => e.colors.today};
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
    background: ${({ theme: e }) => e.colors.today};
    padding: 0 3px;
    border-radius: 3px;
    letter-spacing: 0.03em;
  }
`, kc = b.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  background: rgba(15, 125, 102, 0.1);
  border: 1.6px solid ${({ theme: e }) => e.colors.today};
  border-radius: 6px;
  pointer-events: none;
`, Dc = b.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  background: rgba(58, 76, 70, 0.06);
  border: 1.4px dashed #7d938b;
  border-radius: 6px;
  z-index: 1;
  pointer-events: none;
`, Ec = b.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 1px;
  background: #3a4c46;
  z-index: 3;
  pointer-events: none;
`, _c = b.div`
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
`, Hr = "#cdd8d2", Br = [178, 216, 195], Tc = [15, 125, 102], Pc = (e) => {
  const r = Math.min(1, Math.max(0, e)), t = (n) => Math.round(Br[n] + (Tc[n] - Br[n]) * r);
  return `rgb(${t(0)}, ${t(1)}, ${t(2)})`;
}, Ac = () => {
  const { date: e, zoom: r, data: t, goToDate: n, config: o } = Qe(), s = mt(), i = ue(null), [c, l] = he(null), a = ke(
    () => Array.from({ length: 12 }, ($, S) => _e().month(S).format("MMM").toUpperCase()),
    [s]
  ), u = ke(() => _e().startOf("day"), []), { domainStart: d, domainEnd: y, domainDays: C } = ke(() => {
    const $ = u.subtract(3, "month").startOf("month"), S = u.add(9, "month").endOf("month");
    return { domainStart: $, domainEnd: S, domainDays: S.diff($, "day") + 1 };
  }, [u]), v = ($) => $.diff(d, "day") / C * 100, x = ($) => Math.min(100, Math.max(0, $)), m = ke(() => {
    const $ = [];
    let S = d.startOf("month");
    for (; S.isBefore(y); )
      $.push(S), S = S.add(1, "month");
    return $;
  }, [d, y]), A = o == null ? void 0 : o.yearCounts, X = ke(() => {
    const $ = Math.ceil(C / 7), S = new Array($).fill(0), F = (M) => {
      const Y = M.diff(d, "day");
      return Y < 0 || Y >= C ? -1 : Math.floor(Y / 7);
    };
    if (A && A.length)
      for (const M of A) {
        const Y = F(Q(M.date));
        Y >= 0 && (S[Y] += M.count);
      }
    else
      for (const M of t ?? [])
        for (const Y of M.data ?? []) {
          const q = F(Q(Y.startDate));
          q >= 0 && (S[q] += 1);
        }
    const H = Math.max(0, ...S);
    if (H <= 0)
      return S.map(() => ({ h: 0, color: Hr }));
    const P = S.filter((M) => M > 0).sort((M, Y) => M - Y), O = P.length >> 1, T = P.length % 2 ? P[O] : (P[O - 1] + P[O]) / 2, j = T > 0 ? H / T : 1, I = Math.min(1, Math.max(0.45, 1 / (1 + Math.log2(Math.max(1, j)))));
    return S.map(
      (M) => M > 0 ? { h: Math.min(100, 100 * Math.pow(M / H, I)), color: Pc(M / H) } : { h: 0, color: Hr }
    );
  }, [t, A, d, C]), N = v(u), Z = ($) => {
    const { startDate: S, endDate: F } = yn($, r), H = x(v(S));
    return { left: H, width: x(v(F)) - H, startDate: S, endDate: F };
  }, w = Z(e), p = c ? Z(c.d) : null, f = ($) => `${$.date()} ${a[$.month()]}`, D = ($) => {
    var H;
    const S = (H = i.current) == null ? void 0 : H.getBoundingClientRect();
    if (!S)
      return null;
    const F = Math.min(1, Math.max(0, ($ - S.left) / S.width));
    return { f: F, d: d.add(Math.round(F * (C - 1)), "day") };
  };
  return /* @__PURE__ */ z(vc, { "data-tour": "planner-navegar", children: [
    /* @__PURE__ */ z(xc, { children: [
      "Navegar",
      /* @__PURE__ */ h("br", {}),
      "por fecha"
    ] }),
    /* @__PURE__ */ z(
      bc,
      {
        ref: i,
        onClick: ($) => {
          const S = D($.clientX);
          S && n(S.d.toDate());
        },
        onMouseMove: ($) => {
          const S = D($.clientX);
          S && l({ left: S.f * 100, d: S.d });
        },
        onMouseLeave: () => l(null),
        children: [
          /* @__PURE__ */ h(wc, { children: m.map(($, S) => /* @__PURE__ */ h("span", { style: { left: `${v($)}%` }, children: S === 0 || $.month() === 0 ? `${a[$.month()]} ${$.format("YY")}` : a[$.month()] }, S)) }),
          m.map(
            ($, S) => S === 0 ? null : /* @__PURE__ */ h(Sc, { style: { left: `${v($)}%` } }, S)
          ),
          /* @__PURE__ */ h(Cc, { children: X.map(($, S) => /* @__PURE__ */ h($c, { style: { height: `${$.h}%`, background: $.color } }, S)) }),
          /* @__PURE__ */ h(kc, { style: { left: `${w.left}%`, width: `${w.width}%` } }),
          /* @__PURE__ */ h(Mc, { style: { left: `${x(N)}%` }, children: /* @__PURE__ */ h("span", { children: "HOY" }) }),
          c && p && /* @__PURE__ */ z(Ie, { children: [
            /* @__PURE__ */ h(Dc, { style: { left: `${p.left}%`, width: `${p.width}%` } }),
            /* @__PURE__ */ h(Ec, { style: { left: `${c.left}%` } }),
            /* @__PURE__ */ h(_c, { style: { left: `${c.left}%` }, children: `Ir a ${f(c.d)}` })
          ] })
        ]
      }
    )
  ] });
}, Go = Qn(/* @__PURE__ */ new Map()), Oc = () => lt(Go), Ic = 10500, Yc = 60, Lc = 600, Rc = (e) => {
  var l;
  const r = document.getElementById(ct), t = r == null ? void 0 : r.querySelector(`[data-segment-id="${CSS.escape(e)}"]`);
  if (!r || !t)
    return !1;
  const n = r.getBoundingClientRect(), o = (l = document.getElementById(Po)) == null ? void 0 : l.getBoundingClientRect(), s = t.getBoundingClientRect(), i = Math.max((o == null ? void 0 : o.bottom) ?? n.top, n.top, 0), c = Math.min(n.bottom, window.innerHeight);
  return s.width > 0 && s.right > n.left + ze && s.left < n.right && s.bottom > i && s.top < c;
}, Nc = () => {
  const [e, r] = he(() => /* @__PURE__ */ new Map()), t = ue(0), n = ue(/* @__PURE__ */ new Set());
  ge(() => {
    const s = n.current;
    return () => s.forEach(clearTimeout);
  }, []);
  const o = ae((s) => {
    const i = s.filter((u) => Rc(u.segmentId));
    if (!i.length)
      return [];
    const c = ++t.current, l = new Map(
      i.map((u, d) => [
        u.segmentId,
        { kind: u.kind, key: c, delayMs: Math.min(d * Yc, Lc) }
      ])
    );
    r((u) => new Map([...Array.from(u), ...Array.from(l)]));
    const a = setTimeout(() => {
      n.current.delete(a), r((u) => {
        const d = new Map(u);
        return l.forEach((y, C) => {
          var v;
          ((v = d.get(C)) == null ? void 0 : v.key) === c && d.delete(C);
        }), d;
      });
    }, Ic);
    return n.current.add(a), i.map((u) => u.segmentId);
  }, []);
  return { pulses: e, pulseTiles: o };
}, Fc = b.div`
  position: absolute;
  inset: 0;
  background-color: ${({ theme: e }) => e.colors.gridBackground};
`, zc = b.div`
  position: absolute;
  top: 0;
  bottom: ${({ $footer: e }) => e ? Io : 0}px;
  left: 0;
  right: 0;
  display: flex;
  overflow-x: ${({ showScroll: e }) => e ? "scroll" : "hidden"};
  background-color: ${({ theme: e }) => e.colors.gridBackground};
`, Hc = b.div`
  position: relative;
`, Bc = ({
  data: e,
  baseData: r,
  categories: t,
  onTileClick: n,
  onTileContextMenu: o,
  topBarWidth: s,
  onItemClick: i,
  toggleTheme: c,
  onEventDrop: l,
  onEventDrag: a,
  draggableConfig: u,
  schedulerRef: d,
  onTimeRangeSelect: y,
  onMultiTimeRangeSelect: C,
  clickToAddConfig: v
}) => {
  const { goToDate: x, handleGoToday: m, zoomIn: A, zoomOut: X, zoom: N } = Qe(), { pulses: Z, pulseTiles: w } = Nc();
  return ho(
    d,
    () => ({
      goToDate: x,
      goToToday: m,
      setZoom: (p) => {
        if (!No(p))
          return;
        const f = p - N;
        if (f > 0)
          for (let D = 0; D < f; D++)
            A();
        else
          for (let D = 0; D < Math.abs(f); D++)
            X();
      },
      pulseTiles: w
    }),
    [x, m, N, A, X, w]
  ), /* @__PURE__ */ h(Go.Provider, { value: Z, children: /* @__PURE__ */ h(
    Va,
    {
      data: e,
      baseData: r,
      categories: t,
      onTileClick: n,
      onTileContextMenu: o,
      topBarWidth: s,
      onItemClick: i,
      toggleTheme: c,
      onEventDrop: l,
      onEventDrag: a,
      draggableConfig: u,
      onTimeRangeSelect: y,
      onMultiTimeRangeSelect: C,
      clickToAddConfig: v
    }
  ) });
}, Au = er(function({
  data: r,
  categories: t,
  baseData: n,
  config: o,
  startDate: s,
  onRangeChange: i,
  onTileClick: c,
  onTileContextMenu: l,
  handleToggleDisplayActiveUnits: a,
  onClearFilterData: u,
  toolbarActions: d,
  onItemClick: y,
  isLoading: C,
  onEventDrop: v,
  onEventDrag: x,
  draggableConfig: m,
  onTimeRangeSelect: A,
  onMultiTimeRangeSelect: X,
  clickToAddConfig: N,
  now: Z
}, w) {
  var M;
  mi(Z);
  const p = ke(
    () => ({
      zoom: 0,
      filterButtonState: 1,
      includeTakenHoursOnWeekendsInDayView: !1,
      hourFormat: "12h",
      showTooltip: !0,
      showTopbar: !0,
      showLegend: !0,
      translations: void 0,
      ...o
    }),
    [o]
  ), f = ue(null), D = ue(null), [$, S] = he((M = f.current) == null ? void 0 : M.clientWidth), F = ke(() => s ? Q(s) : _e(), [s]), [H, P] = he(p.defaultTheme ?? "light"), O = () => {
    P(H === "light" ? "dark" : "light");
  }, T = H === "light" ? yi : vi, j = p.theme ? p.theme[T.mode] : {}, I = {
    ...T,
    colors: {
      ...T.colors,
      ...j
    }
  };
  return ho(
    w,
    () => ({
      goToDate: (Y) => {
        var q;
        return (q = D.current) == null ? void 0 : q.goToDate(Y);
      },
      goToToday: () => {
        var Y;
        return (Y = D.current) == null ? void 0 : Y.goToToday();
      },
      setZoom: (Y) => {
        var q;
        return (q = D.current) == null ? void 0 : q.setZoom(Y);
      },
      pulseTiles: (Y) => {
        var q;
        return ((q = D.current) == null ? void 0 : q.pulseTiles(Y)) ?? [];
      }
    }),
    []
  ), pn(() => {
    const Y = () => {
      f.current && S(f.current.clientWidth);
    };
    Y(), window.addEventListener("resize", Y);
    let q;
    const oe = f.current;
    return oe && typeof ResizeObserver < "u" && (q = new ResizeObserver(Y), q.observe(oe)), () => {
      window.removeEventListener("resize", Y), q == null || q.disconnect();
    };
  }, []), /* @__PURE__ */ z(Ie, { children: [
    /* @__PURE__ */ h(gi, {}),
    /* @__PURE__ */ h(Xs, { theme: I, children: /* @__PURE__ */ h(Ya, { lang: p.lang, translations: p.translations, children: /* @__PURE__ */ h(
      Gi,
      {
        data: r,
        isLoading: !!C,
        config: p,
        onRangeChange: i,
        defaultStartDate: F,
        handleToggleDisplayActiveUnits: a,
        onClearFilterData: u,
        toolbarActions: d,
        children: /* @__PURE__ */ z(Fc, { id: Yo, children: [
          /* @__PURE__ */ h(
            zc,
            {
              showScroll: !!r.length,
              $footer: p.showOverview !== !1 && !!r.length,
              id: ct,
              ref: f,
              children: /* @__PURE__ */ h(Hc, { children: /* @__PURE__ */ h(
                Bc,
                {
                  data: r,
                  baseData: n,
                  categories: t,
                  onTileClick: c,
                  onTileContextMenu: l,
                  topBarWidth: $ ?? 0,
                  onItemClick: y,
                  toggleTheme: O,
                  onEventDrop: v,
                  onEventDrag: x,
                  draggableConfig: m,
                  schedulerRef: D,
                  onTimeRangeSelect: A,
                  onMultiTimeRangeSelect: X,
                  clickToAddConfig: N
                }
              ) })
            }
          ),
          p.showOverview !== !1 && !!r.length && /* @__PURE__ */ h(Ac, {})
        ] })
      }
    ) }) })
  ] });
}), Wc = b.div`
  padding: 4px 11px 0;
  width: 100%;
  border-top: ${({ intent: e, theme: r }) => e === "next" ? `1px solid ${r.colors.border}` : "none"};
`, jc = b.button`
  margin-top: 0px;
  padding: 0;
  width: 100%;
  display: flex;
  align-items: center;
  background-color: transparent;
  border: 1px solid ${({ theme: e }) => e.colors.accent};
  border-radius: 4px;
  font-size: 14px;
  color: ${({ theme: e }) => e.colors.accent};
  line-height: 150%;
  letter-spacing: 1px;
  cursor: pointer;
  opacity: ${({ isVisible: e }) => e ? "1" : "0"};
  pointer-events: ${({ isVisible: e }) => e ? "auto" : "none"};
  &:hover {
    transition: 0.5s ease;
    background-color: ${({ theme: e }) => e.colors.hover};
  }
`, Zc = b.div`
  position: absolute;
  max-height: 16px;
  margin: 0 4px 0 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`, Vc = b.p`
  ${zt}
  margin-left: 14px;
  width: 100%;
  text-align: center;
`, Wr = ({
  intent: e,
  onClick: r,
  icon: t,
  isVisible: n,
  pageNum: o,
  pagesAmount: s
}) => {
  const { loadNext: i, loadPrevious: c } = mt(), l = e === "next" ? `${i} ${o + 2}/${s}` : `${c} ${o}/${s}`;
  return /* @__PURE__ */ h(Wc, { intent: e, children: /* @__PURE__ */ z(jc, { onClick: r, isVisible: n, children: [
    t && /* @__PURE__ */ h(Zc, { children: t }),
    /* @__PURE__ */ h(Vc, { children: l })
  ] }) });
}, Gc = b.div`
  min-width: ${ze + "px"};
  max-width: ${ze + "px"};
  min-height: 100vh;
  position: sticky;
  left: 0;
  background-color: ${({ theme: e }) => e.colors.background};
  box-shadow: 0px 4px 15px rgba(39, 55, 75, 0.16);
  z-index: 2;
`, Uc = b.div`
  padding-bottom: 4px;
  position: sticky;
  top: 0;
  height: ${({ $height: e }) => e}px;
  display: flex;
  flex-direction: column;
  justify-content: end;
  width: ${ze}px;
  background-color: ${({ theme: e }) => e.colors.background};
  z-index: 3;
`, Xc = b.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding-right: 10px;
`, Kc = b.input`
  height: 100%;
  width: calc(100% - 44px);
  background-color: transparent;
  color: ${({ theme: e }) => e.colors.textPrimary};
  padding: 7px 0 7px 12px;
  border: 0;
  outline: none;
  &::placeholder {
    color: ${({ theme: e }) => e.colors.placeholder};
  }
`, Jc = b.div`
  margin-left: 10px;
  height: 36px;
  flex: 1;
  min-width: 0;
  background-color: ${({ theme: e }) => e.colors.primary};
  border: 1px solid
    ${({ theme: e, isFocused: r }) => r ? e.colors.accent : e.colors.border};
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
`, qc = Ge`
  from { opacity: 1; }
  to { opacity: 0; }
`, tn = b.div`
  ${({ $fading: e }) => e && Ct`
      opacity: 0;
      @media (prefers-reduced-motion: no-preference) {
        animation: ${qc} 180ms ease forwards;
      }
    `}
`, Qc = b.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border: 1px solid ${({ theme: e }) => e.colors.border};
  border-radius: 4px;
  background: ${({ theme: e }) => e.colors.primary};
  cursor: pointer;
  padding: 0;
  color: ${({ theme: e }) => e.colors.placeholder};
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: ${({ theme: e }) => e.colors.hover};
    color: ${({ theme: e }) => e.colors.textPrimary};
    border-color: ${({ theme: e }) => e.colors.accent};
  }

  &:active {
    transform: scale(0.95);
  }
`, el = Ge`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: none; }
`, tl = b.div`
  display: flex;
  align-items: ${({ rows: e }) => e > 1 ? "start" : "center"};
  padding: 0.813rem 0 0.813rem ${({ $nested: e }) => e ? "1.75rem" : "1rem"};
  width: 100%;
  min-height: ${ye}px;
  height: calc(${ye}px * ${({ rows: e }) => e});
  border-top: 1px solid
    ${({ theme: e, $isSubcontract: r }) => r ? e.colors.subcontractBorder + "33" : e.colors.border};
  border-left: 3px solid
    ${({ theme: e, $isSubcontract: r }) => r ? e.colors.subcontractBorder : "transparent"};
  background-color: ${({ theme: e, $isSubcontract: r }) => r ? e.colors.subcontractBg : "transparent"};
  /* Scope the transition to paint-only props. It was transition:0.5s ease (= transition:all), which animated the row
     height (a LAYOUT property) for 500ms on every add/remove/collapse — layout thrash that made rowIn hitch. */
  transition: background-color 0.15s ease, border-color 0.15s ease;
  @media (prefers-reduced-motion: no-preference) {
    animation: ${el} 200ms ease-out;
  }
  cursor: ${({ clickable: e }) => e ? "pointer" : "auto"};
  &:hover {
    background-color: ${({ theme: e }) => e.colors.hover};
  }
`, nl = b.div`
  display: flex;
  align-items: center;
`, rl = b.div`
  margin-right: 0.625rem;
  width: 27px;
  height: 27px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: ${({ theme: e, $provider: r }) => r ? e.colors.subcontractBg : e.colors.accent + "1A"};
  color: ${({ theme: e, $provider: r }) => r ? e.colors.subcontractText : e.colors.accent};
  & svg {
    width: 17px;
    height: 17px;
  }
`, ol = b.img`
  object-fit: cover;
  height: 100%;
  width: 100%;
`, sl = b.div`
  display: flex;
  flex-direction: column;
  flex: 1 0 0;
`, jr = b.p`
  margin: 0;
  padding: 0;
  font-size: ${({ isMain: e }) => e ? 0.75 + "rem" : 0.625 + "rem"};
  letter-spacing: ${({ isMain: e }) => e ? 1 + "px" : 0.5 + "px"};
  line-height: ${({ isMain: e }) => e ? 1.125 + "rem" : 0.75 + "rem"};
  color: ${({ isMain: e, theme: r }) => e ? r.colors.textPrimary : r.colors.placeholder};
  text-overflow: ellipsis;
  display: inline-block;
  max-width: 144px;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
`, il = b.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 3px;
  line-height: 1;
  max-width: 148px;
`, al = b.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex: none;
  font-size: 10px;
  font-weight: 700;
  color: ${({ theme: e }) => e.colors.accent};
  background: ${({ theme: e }) => e.colors.accent + "1A"};
  padding: 1px 6px;
  border-radius: 5px;
  & svg {
    width: 11px;
    height: 11px;
  }
`, cl = b.span`
  min-width: 0;
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: ${({ theme: e }) => e.colors.placeholder};
  border: 1px solid ${({ theme: e }) => e.colors.border};
  padding: 1px 6px;
  border-radius: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`, ll = (e) => !!e && /^(https?:|data:|blob:|\/)/.test(e), dl = () => /* @__PURE__ */ z("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": !0, children: [
  /* @__PURE__ */ h("circle", { cx: "9", cy: "8", r: "3.2" }),
  /* @__PURE__ */ h("path", { d: "M3.4 19c0-3.3 2.5-5.3 5.6-5.3s5.6 2 5.6 5.3z" }),
  /* @__PURE__ */ h("circle", { cx: "16.8", cy: "8.6", r: "2.5" }),
  /* @__PURE__ */ h("path", { d: "M15.2 14c2.5.1 4.4 1.9 4.4 5h-2.8" })
] }), ul = () => /* @__PURE__ */ z("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ h("rect", { x: "4.5", y: "2.5", width: "15", height: "17.5", rx: "3.4" }),
  /* @__PURE__ */ h("rect", { x: "6.6", y: "4.6", width: "10.8", height: "2.4", rx: ".7", fill: "#fff", fillOpacity: ".5" }),
  /* @__PURE__ */ h("rect", { x: "6.6", y: "8.6", width: "10.8", height: "5", rx: "1.3", fill: "#fff", fillOpacity: ".92" }),
  /* @__PURE__ */ h("circle", { cx: "7.4", cy: "17.4", r: "1.05", fill: "#fff", fillOpacity: ".92" }),
  /* @__PURE__ */ h("circle", { cx: "16.6", cy: "17.4", r: "1.05", fill: "#fff", fillOpacity: ".92" })
] }), fl = () => /* @__PURE__ */ z("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ h("rect", { x: "5", y: "3.5", width: "14", height: "17", rx: "1.5" }),
  /* @__PURE__ */ h("path", { d: "M8.5 7h2M13.5 7h2M8.5 11h2M13.5 11h2M8.5 15h2M13.5 15h2M10 20.5v-3h4v3" })
] }), hl = ({ id: e, item: r, rows: t, onItemClick: n, isSubcontract: o, nested: s }) => /* @__PURE__ */ h(
  tl,
  {
    title: r.title,
    clickable: typeof n == "function",
    rows: t,
    $isSubcontract: o,
    $nested: s,
    onClick: () => n == null ? void 0 : n({ id: e, label: r }),
    children: /* @__PURE__ */ z(nl, { children: [
      /* @__PURE__ */ h(rl, { $provider: o, children: ll(r.icon) ? /* @__PURE__ */ h(ol, { src: r.icon, alt: "" }) : o && !s ? /* @__PURE__ */ h(fl, {}) : /* @__PURE__ */ h(ul, {}) }),
      /* @__PURE__ */ z(sl, { children: [
        /* @__PURE__ */ h(jr, { isMain: !0, children: r.title }),
        r.capacity != null || r.plate ? /* @__PURE__ */ z(il, { children: [
          r.capacity != null && /* @__PURE__ */ z(al, { title: `${r.capacity} pasajeros`, children: [
            /* @__PURE__ */ h(dl, {}),
            r.capacity
          ] }),
          r.plate && /* @__PURE__ */ h(cl, { title: r.plate, children: r.plate })
        ] }) : r.subtitle && /* @__PURE__ */ h(jr, { children: r.subtitle })
      ] })
    ] })
  }
), pl = Ge`
  0% { box-shadow: 0 0 0 0 var(--attention-ring); }
  70%, 100% { box-shadow: 0 0 0 5px transparent; }
`, vt = (e, r, t) => {
  const { unassignedBorder: n, unassignedText: o, subcontractBorder: s, subcontractText: i, subcontractBg: c } = e.colors;
  return t === "warning" ? {
    text: o,
    bg: n + "26",
    edge: n,
    bottom: n + "66",
    hover: n + "38"
  } : r === "subcontract" ? {
    text: i,
    bg: s + "24",
    edge: s,
    bottom: s,
    hover: s + "33"
  } : r === "provider" ? {
    text: i,
    bg: s + "2E",
    edge: s,
    bottom: s + "55",
    hover: s + "40"
  } : { text: "#5C8374", bg: "#E9EFEC", edge: "transparent", bottom: "#D4DFD9", hover: "#DAE6E0" };
}, ml = b.div`
  display: flex;
  align-items: center;
  gap: ${({ $tone: e }) => e ? "4px" : "5px"};
  padding: ${({ $tone: e, $variant: r }) => e ? "0 7px 0 9px" : r === "provider" ? "0 11px 0 20px" : "0 11px 0 9px"};
  height: 21px;
  color: ${({ theme: e, $variant: r, $tone: t }) => vt(e, r, t).text};
  background: ${({ theme: e, $variant: r, $tone: t }) => vt(e, r, t).bg};
  border-left: 3px solid ${({ theme: e, $variant: r, $tone: t }) => vt(e, r, t).edge};
  border-top: ${({ theme: e, $variant: r }) => r === "provider" ? `1px solid ${e.colors.subcontractBorder}` : "none"};
  border-bottom: 1px solid ${({ theme: e, $variant: r, $tone: t }) => vt(e, r, t).bottom};
  cursor: pointer;
  user-select: none;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme: e, $variant: r, $tone: t }) => vt(e, r, t).hover};
  }
`, gl = b.span`
  font-size: ${({ $variant: e }) => e === "provider" ? "10.5px" : "9.5px"};
  font-weight: ${({ $variant: e }) => e === "provider" ? 700 : 750};
  letter-spacing: ${({ $tone: e, $variant: r }) => e ? "0.03em" : r === "provider" ? "0.01em" : "0.07em"};
  text-transform: ${({ $variant: e }) => e === "provider" ? "none" : "uppercase"};
  color: ${({ theme: e, $variant: r, $tone: t }) => vt(e, r, t).text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
`, yl = b.span`
  font-size: 9.5px;
  font-weight: 700;
  opacity: 0.75;
  color: ${({ theme: e, $variant: r }) => vt(e, r).text};
  flex-shrink: 0;
`, vl = b.span`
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
  color: ${({ theme: e, $tone: r }) => r === "warning" ? e.mode === "dark" ? "#1C1917" : "#FFFFFF" : "#2E8B63"};
  background: ${({ theme: e, $tone: r }) => r === "warning" ? e.mode === "dark" ? e.colors.unassignedBorder : e.colors.unassignedText : "#2E8B6324"};
  --attention-ring: ${({ theme: e }) => e.colors.unassignedBorder}99;
  ${({ $pulse: e }) => e && Ct`
      animation: ${pl} 1.8s ease-out infinite;
      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`, xl = b.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: inherit;
  opacity: 0.85;
  transition: transform 0.2s ease;
  transform: rotate(${({ $collapsed: e }) => e ? "-90deg" : "0deg"});
  & svg {
    width: 11px;
    height: 11px;
  }
`, nn = ({
  label: e,
  count: r,
  isCollapsed: t,
  onToggle: n,
  variant: o = "category"
}) => {
  const s = o === "unassigned" ? r === 0 ? "ok" : "warning" : void 0;
  return /* @__PURE__ */ z(ml, { $variant: o, $tone: s, onClick: n, title: e, children: [
    /* @__PURE__ */ h(xl, { $collapsed: t, children: /* @__PURE__ */ h("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", children: /* @__PURE__ */ h(
      "path",
      {
        d: "M3 4.5L6 7.5L9 4.5",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ) }) }),
    /* @__PURE__ */ h(gl, { $variant: o, $tone: s, children: e }),
    s ? /* @__PURE__ */ z(vl, { $tone: s, $pulse: s === "warning" && t, children: [
      /* @__PURE__ */ h("svg", { width: "10", height: "10", viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", children: s === "ok" ? /* @__PURE__ */ h(
        "path",
        {
          d: "M2.5 6.5L5 9L9.5 3.5",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      ) : /* @__PURE__ */ z(Ie, { children: [
        /* @__PURE__ */ h("path", { d: "M6 1.5L11 10.5H1L6 1.5Z", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round" }),
        /* @__PURE__ */ h("path", { d: "M6 5V7.2", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }),
        /* @__PURE__ */ h("circle", { cx: "6", cy: "8.9", r: "0.75", fill: "currentColor" })
      ] }) }),
      r
    ] }) : /* @__PURE__ */ h(yl, { $variant: o, children: r })
  ] });
}, bl = ({
  data: e,
  categories: r,
  headerHeight: t,
  rows: n,
  onLoadNext: o,
  onLoadPrevious: s,
  pageNum: i,
  pagesAmount: c,
  searchInputValue: l,
  onSearchInputChange: a,
  onItemClick: u,
  collapsedGroups: d,
  fadingGroups: y,
  onToggleGroup: C,
  allGroupIds: v,
  onExpandAll: x,
  onCollapseAll: m,
  unassignedCount: A
}) => {
  const [X, N] = he(!1), Z = mt(), w = () => N((M) => !M), p = r ? [...r].sort((M, Y) => M.maxPassengers - Y.maxPassengers) : [], f = p.length > 0, D = v.length > 0, $ = D && d.size === v.length;
  D && d.size;
  const S = e.filter((M) => M.isUnassigned), F = Z.unassigned ?? "No unit assigned", H = e.filter((M) => M.isSubcontract), P = Z.subcontract ?? "Subcontract", O = Vn(H), T = (M) => {
    const Y = e.indexOf(M);
    return /* @__PURE__ */ h(
      hl,
      {
        id: M.id,
        item: M.label,
        rows: n[Y],
        onItemClick: u,
        isSubcontract: M.isSubcontract,
        nested: !!M.provider
      },
      M.id
    );
  }, j = (M) => {
    const Y = e.filter(
      (R) => !R.isSubcontract && R.categoryId === M.id
    );
    if (Y.length === 0)
      return null;
    const q = d.has(M.id), oe = y.has(M.id), B = M.name;
    return /* @__PURE__ */ z("div", { children: [
      /* @__PURE__ */ h(
        nn,
        {
          label: B,
          count: Y.length,
          isCollapsed: q || oe,
          onToggle: () => C(M.id),
          variant: "category"
        }
      ),
      !q && /* @__PURE__ */ h(tn, { $fading: oe, children: Y.map(T) })
    ] }, M.id);
  }, I = e.filter(
    (M) => !M.isSubcontract && !M.isUnassigned && (!M.categoryId || !f)
  );
  return /* @__PURE__ */ z(Gc, { children: [
    /* @__PURE__ */ z(Uc, { $height: t, children: [
      /* @__PURE__ */ z(Xc, { children: [
        /* @__PURE__ */ z(Jc, { isFocused: X, children: [
          /* @__PURE__ */ h(
            Kc,
            {
              placeholder: Z.search,
              value: l,
              onChange: a,
              onFocus: w,
              onBlur: w
            }
          ),
          /* @__PURE__ */ h($n, { iconName: "search" })
        ] }),
        D && /* @__PURE__ */ h(
          Qc,
          {
            title: $ ? "Expand all" : "Collapse all",
            onClick: $ ? x : m,
            $allCollapsed: $,
            children: /* @__PURE__ */ h("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", children: $ ? /* @__PURE__ */ z(Ie, { children: [
              /* @__PURE__ */ h("path", { d: "M4 6.5L8 3L12 6.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
              /* @__PURE__ */ h("path", { d: "M4 13L8 9.5L12 13", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
            ] }) : /* @__PURE__ */ z(Ie, { children: [
              /* @__PURE__ */ h("path", { d: "M4 3L8 6.5L12 3", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
              /* @__PURE__ */ h("path", { d: "M4 9.5L8 13L12 9.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
            ] }) })
          }
        )
      ] }),
      /* @__PURE__ */ h(
        Wr,
        {
          intent: "previous",
          isVisible: i !== 0,
          onClick: s,
          icon: /* @__PURE__ */ h($n, { iconName: "arrowUp", width: "16", height: "16" }),
          pageNum: i,
          pagesAmount: c
        }
      )
    ] }),
    S.length > 0 && /* @__PURE__ */ z(Ie, { children: [
      /* @__PURE__ */ h(
        nn,
        {
          label: F,
          count: A,
          isCollapsed: d.has("__unassigned__") || y.has("__unassigned__"),
          onToggle: () => C("__unassigned__"),
          variant: "unassigned"
        }
      ),
      !d.has("__unassigned__") && /* @__PURE__ */ h(tn, { $fading: y.has("__unassigned__"), children: S.map(T) })
    ] }),
    f ? p.map(j) : I.map(T),
    f && I.length > 0 && I.map(T),
    H.length > 0 && /* @__PURE__ */ z(Ie, { children: [
      /* @__PURE__ */ h(
        nn,
        {
          label: P,
          count: H.length,
          isCollapsed: d.has(it) || y.has(it),
          onToggle: () => C(it),
          variant: "subcontract"
        }
      ),
      !d.has(it) && /* @__PURE__ */ z(tn, { $fading: y.has(it), children: [
        O.loose.map(T),
        O.providers.map((M) => {
          const Y = an(M.id);
          return /* @__PURE__ */ z("div", { children: [
            /* @__PURE__ */ h(
              nn,
              {
                label: M.name,
                count: M.items.length,
                isCollapsed: d.has(Y) || y.has(Y),
                onToggle: () => C(Y),
                variant: "provider"
              }
            ),
            !d.has(Y) && /* @__PURE__ */ h(tn, { $fading: y.has(Y), children: M.items.map(T) })
          ] }, Y);
        })
      ] })
    ] }),
    /* @__PURE__ */ h(
      Wr,
      {
        intent: "next",
        isVisible: i !== c - 1,
        onClick: o,
        icon: /* @__PURE__ */ h($n, { iconName: "arrowDown", width: "16", height: "16" }),
        pageNum: i,
        pagesAmount: c
      }
    )
  ] });
}, wl = b.div`
  width: 388px;
  height: 100%;
  position: absolute;
  top: 0;
  left: ${({ position: e }) => e === "left" ? 0 : "auto"};
  right: ${({ position: e }) => e === "right" ? 0 : "auto"};
  background-color: ${({ theme: e }) => e.colors.secondary};
  opacity: 0.7;
  overflow: hidden;
  z-index: 1;
`, Sl = Ge`
from{
    left: -100%;
}
to{
    left: 100%;
}`, Cl = b.div`
  width: inherit;
  height: 100%;
  position: absolute;
  background: linear-gradient(90deg, #e6f3ff 1%, #9ec4e7 50%, #e6f3ff 100%);
  animation: ${Sl} 1s infinite;
`, $l = ({ isLoading: e, position: r }) => e ? /* @__PURE__ */ h(wl, { position: r, children: /* @__PURE__ */ h(Cl, {}) }) : null, qn = $l, dt = (e, r) => {
  const {
    ctx: t,
    x: n,
    y: o,
    width: s,
    height: i,
    textYPos: c,
    label: l,
    font: a,
    isBottomRow: u,
    fillStyle: d,
    topText: y,
    bottomText: C,
    strokeStyle: v,
    labelBetweenCells: x
  } = e;
  t.beginPath();
  const m = v ?? (r.mode === "dark" ? r.colors.border : "#E4EAE7");
  if (t.strokeStyle = m, t.setLineDash([]), l && a && c) {
    t.fillStyle = r.colors.gridBackground, t.fillRect(n, o, s, i), x ? (t.moveTo(n, o), t.lineTo(n + s, o), t.stroke(), t.moveTo(n, o + i), t.lineTo(n + s, o + i), t.stroke(), t.moveTo(n + s / 2, o + i), t.lineTo(n + s / 2, o + i - 5), t.stroke()) : (t.moveTo(n, o + i - 0.5), t.lineTo(n + s, o + i - 0.5), t.stroke()), t.font = a;
    const A = n + s / 2 - t.measureText(l).width / 2;
    t.textBaseline = "middle", t.fillStyle = r.mode === "dark" ? r.colors.textPrimary : "#184546", t.fillText(l, A, c);
  }
  if (u && d && y && C) {
    t.fillStyle = d, t.fillRect(n, o, s, i), t.beginPath(), t.moveTo(n, o + i - 0.5), t.lineTo(n + s, o + i - 0.5), t.stroke(), t.font = y.font;
    const A = n + s / 2 - t.measureText(y.label).width / 2;
    t.fillStyle = y.color, t.fillText(y.label, A, y.y), t.font = C.font;
    const X = n + s / 2 - t.measureText(C.label).width / 2;
    t.fillStyle = C.color, t.fillText(C.label, X, C.y);
  }
}, Ml = (e, r, t, n, o = Mt) => {
  const s = et + o, i = s + 13, c = s + 27;
  let l = 0;
  for (let a = 0; a < r; a++) {
    const u = Ro(
      Q(`${t.year}-${t.month + 1}-${t.dayOfMonth}`).add(a, "days")
    ), d = u.isCurrentDay;
    if (dt(
      {
        ctx: e,
        x: l,
        y: s,
        width: Pe,
        height: Ot,
        isBottomRow: !0,
        // Day headers stay UNIFORM across the week — weekends get no header tint (artifact: only the grid BODY washes
        // weekends, the header row never does). Today keeps its opaque currentDay fill so scrolling events don't bleed
        // through the HOY cell.
        fillStyle: d ? n.colors.currentDay : n.colors.gridBackground,
        // Reimagined hierarchy (artifact): the weekday name is the small muted label, the date number is the large
        // bold teal figure — the inverse of the old 14px-name / 10px-number. The trailing locale period is stripped.
        topText: {
          y: i,
          label: d ? "" : u.dayName.replace(/\./g, "").toUpperCase(),
          font: `600 10px ${Ve}`,
          color: n.mode === "dark" ? n.colors.placeholder : "#74897F"
        },
        bottomText: {
          y: c,
          label: `${u.dayOfMonth}`,
          font: d ? `700 12px ${Ve}` : `700 13px ${Ve}`,
          color: d ? n.colors.today : n.mode === "dark" ? n.colors.textPrimary : "#184546"
        }
      },
      n
    ), d) {
      const v = l + Pe / 2, x = i - 13 / 2;
      e.save(), e.fillStyle = n.colors.today, e.beginPath(), e.roundRect ? e.roundRect(v - 30 / 2, x, 30, 13, 5) : e.rect(v - 30 / 2, x, 30, 13), e.fill(), e.fillStyle = "#fff", e.font = `800 8.5px ${Ve}`, e.textAlign = "center", e.textBaseline = "middle", e.fillText("HOY", v, x + 13 / 2 + 0.5), e.restore();
    }
    l += Pe;
  }
}, kl = (e, r, t, n) => {
  let o = -(t.dayOfMonth - 1) * Xe;
  const s = et;
  let c = t.month;
  for (let l = 0; l < r; l++) {
    c >= To && (c = 0);
    const a = Lo(t, l) * Xe;
    dt(
      {
        ctx: e,
        x: o,
        y: s,
        width: a,
        height: Mt,
        textYPos: Oo,
        label: _e().month(c).format("MMMM").toUpperCase(),
        font: pt.bottomRow.number
      },
      n
    ), o += a, c++;
  }
}, Dl = " ".repeat(98), El = (e, r, t) => {
  const o = Q(`${r.year}-${r.month + 1}-${r.dayOfMonth}`);
  let s = -r.dayOfMonth * Pe + Pe;
  for (let i = 0; i < To; i++) {
    const c = o.add(i, "months"), l = c.daysInMonth() * Pe, a = c.format("MMMM YYYY").toUpperCase();
    dt(
      {
        ctx: e,
        x: s,
        y: 0,
        width: l,
        height: et,
        textYPos: ir,
        label: `${a}${Dl}${a}`,
        font: `800 12px ${Ve}`
      },
      t
    ), s += l;
  }
}, _l = (e, r, t, n) => {
  const o = 7 * Pe, s = et, i = e.canvas.width / o + o, c = r.weekOfYear;
  let l = 0;
  for (let a = 0; a < i; a++) {
    const u = Q(`${r.year}-${r.month + 1}-${r.dayOfMonth}`).day();
    let d = (c + a) % _r;
    d <= 0 && (d += _r), u !== 1 && a === 0 && (l = -u * Pe + Pe), dt(
      {
        ctx: e,
        x: l,
        y: s,
        width: o,
        height: Mt,
        textYPos: Oo,
        label: `${t.toUpperCase()} ${d}`,
        font: pt.middleRow
      },
      n
    ), l += o;
  }
}, Tl = (e, r) => {
  const { isCurrent: t, isBusinessDay: n, variant: o } = e;
  return o === "yearView" ? t ? r.colors.tertiary : r.colors.gridBackground : t ? r.colors.currentDay : n ? r.colors.primary : r.colors.secondary;
}, Pl = (e, r) => {
  const { isCurrent: t, isBusinessDay: n, variant: o } = e;
  return t ? o === "bottomRow" ? r.colors.placeholder : r.colors.accent : n ? o === "bottomRow" ? r.colors.placeholder : r.colors.textPrimary : r.colors.placeholder;
}, Al = (e, r, t, n, o) => {
  const s = un - Ot / 1.6, i = un - Ot / 4.5, c = et + Mt;
  let l = 0;
  for (let a = 0; a < r; a++) {
    const u = Q(`${t.year}-${t.month + 1}-${t.dayOfMonth}`).add(
      a,
      "weeks"
    ), d = u.isSame(_e(), "week");
    dt(
      {
        ctx: e,
        x: l,
        y: c,
        width: Nt,
        height: Ot,
        isBottomRow: !0,
        // HOY marker (§22.3): a teal wash + bold teal week number, distinct from the sage/blue current-cell tint.
        fillStyle: d ? o.colors.today + "26" : Tl({ isCurrent: d, variant: "yearView" }, o),
        topText: {
          y: s,
          label: u.isoWeek().toString(),
          font: d ? `700 14px ${Ve}` : pt.bottomRow.name,
          color: d ? o.colors.today : Pl({ isCurrent: d }, o)
        },
        bottomText: {
          y: i,
          label: n.toUpperCase(),
          font: pt.middleRow,
          color: o.colors.placeholder
        }
      },
      o
    ), l += Nt;
  }
}, Ol = (e, r, t, n) => {
  const s = r.year, i = e.canvas.width * 2;
  let c = 0, l = 0, a = (Ar(s) - t + 1) * Xe, u = 0;
  for (; c + u <= i; )
    l > 0 && (a = Ar(s + l) * Xe), u + a > i && l > 0 && (a = Math.ceil((i - u) / Xe) * Xe), dt(
      {
        ctx: e,
        x: c,
        y: 0,
        width: a,
        height: et,
        textYPos: ir,
        label: (s + l).toString(),
        font: pt.topRow
      },
      n
    ), c += a, u += a, l++;
}, Il = (e, r, t, n) => {
  const o = Math.floor(r / fn) + 2, s = fn * Re;
  let l = -Q(
    `${t.year}-${t.month + 1}-${t.dayOfMonth}T${t.hour}:00:00`
  ).hour() * Re + 0.5 * Re;
  for (let a = 0; a < o; a++) {
    const u = Q(`${t.year}-${t.month + 1}-${t.dayOfMonth}`).add(a, "day").format("dddd DD/MM/YYYY").toUpperCase();
    dt(
      {
        ctx: e,
        x: l,
        y: Ft,
        width: s,
        height: Ut,
        textYPos: Ft + Ut / 2 + 2,
        label: u,
        font: pt.bottomRow.number
      },
      n
    ), l += s;
  }
}, Yl = (e, r, t, n) => {
  const o = Math.ceil(r / fn), s = Q(`${t.year}-${t.month + 1}-${t.dayOfMonth}`), i = s.add(o - 1, "days"), c = s.month(), l = i.add(1, "day").month(), a = c === l ? 1 : 2;
  let u = 0.5 * Re;
  for (let d = 0; d < a; d++) {
    const y = Q(
      `${t.year}-${t.month + 1}-${t.dayOfMonth}T${t.hour}:00:00`
    ), v = Q(`${t.year}-${t.month + d + 1}-01T:23:59:59`).endOf("month"), x = v.format("MMMM").toUpperCase(), m = v.diff(y, "hour") + 1, A = d === 0 ? m * Re : r * Re;
    dt(
      {
        ctx: e,
        x: u,
        y: 0,
        width: A,
        height: Ft,
        textYPos: ir,
        label: x,
        font: pt.topRow
      },
      n
    ), u += A;
  }
}, Ll = (e, r, t, n, o = "12h") => {
  let s = 0;
  const i = Ft + Ut, c = Q(
    `${t.year}-${t.month + 1}-${t.dayOfMonth}T${t.hour}:00:00`
  ), l = Re;
  for (let a = 0; a < r; a++) {
    const u = o === "24h" ? c.add(a, "hours").format("HH:00") : c.add(a, "hours").format("h:00a").toUpperCase();
    dt(
      {
        ctx: e,
        x: s,
        y: i,
        width: l,
        height: Wn,
        label: u,
        font: pt.bottomRow.hoursInDay,
        textYPos: Ft + Ut + Wn / 2 + 2,
        labelBetweenCells: !0
      },
      n
    ), s += Re;
  }
}, Rl = (e, r, t, n, o, s, i, c = !0, l = "12h") => {
  switch (r) {
    case 0:
      Ol(e, n, s, i), kl(e, t, n, i), Al(e, t, n, o, i);
      break;
    case 1:
      El(e, n, i), c && _l(e, n, o, i), Ml(e, t, n, i, c ? Mt : 0);
      break;
    case 2:
      Yl(e, t, n, i), Il(e, t, n, i), Ll(e, t, n, i, l);
      break;
  }
}, Nl = b.div`
  position: sticky;
  top: 0;
  /* Rows must scroll BEHIND the day-header. Tiles now isolate their internal z-indexes (stripe 3 / cluster 6), but as a
     defensive margin keep the header above the tiles' escaping max (6) in case a host stacking context defeats them. */
  z-index: 10;
`, Fl = b.div`
  position: sticky;
  left: 0;
  width: ${({ $width: e }) => e}px;
  z-index: 3;
`, zl = b.div`
  height: ${({ $height: e }) => e ?? un}px;
  display: block;
`, Hl = b.canvas``, Bl = {
  transfer: /* @__PURE__ */ z(Ie, { children: [
    /* @__PURE__ */ h("path", { d: "M4 8h13l-3-3" }),
    /* @__PURE__ */ h("path", { d: "M20 16H7l3 3" })
  ] }),
  sun: /* @__PURE__ */ z(Ie, { children: [
    /* @__PURE__ */ h("circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ h("path", { d: "M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" })
  ] }),
  tour: /* @__PURE__ */ z(Ie, { children: [
    /* @__PURE__ */ h("path", { d: "M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11z" }),
    /* @__PURE__ */ h("circle", { cx: "12", cy: "10", r: "2.4" })
  ] }),
  person: /* @__PURE__ */ z(Ie, { children: [
    /* @__PURE__ */ h("circle", { cx: "12", cy: "7.5", r: "3.4" }),
    /* @__PURE__ */ h("path", { d: "M4.5 20c0-4 3.4-6.4 7.5-6.4S19.5 16 19.5 20z" })
  ] }),
  check: /* @__PURE__ */ h("path", { d: "M20 6 9 17l-5-5" }),
  warn: /* @__PURE__ */ z(Ie, { children: [
    /* @__PURE__ */ h("path", { d: "M12 3 2 20h20z" }),
    /* @__PURE__ */ h("path", { d: "M12 9v5M12 17h.01" })
  ] }),
  clock: /* @__PURE__ */ z(Ie, { children: [
    /* @__PURE__ */ h("circle", { cx: "12", cy: "12", r: "8.5" }),
    /* @__PURE__ */ h("path", { d: "M12 7.5V12l3 2" })
  ] }),
  dash: /* @__PURE__ */ h("path", { d: "M6 12h12" })
}, je = ({
  name: e,
  className: r,
  strokeWidth: t = 2
}) => /* @__PURE__ */ h(
  "svg",
  {
    className: r,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: t,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: Bl[e]
  }
), Ze = {
  crit: "#C6483D",
  warn: "#D98A22",
  ok: "#2E8B63",
  info: "#2C6BB0",
  muted: "#9AA4B2"
}, xt = {
  sin_chofer: { icon: "warn", color: Ze.muted, label: "Sin conductor" },
  sin_avisar: { icon: "warn", color: Ze.crit, label: "Aviso atrasado" },
  programado: { icon: "dash", color: Ze.muted, label: "Pendiente de notificar" },
  por_confirmar: { icon: "clock", color: Ze.warn, label: "Notificado, esperando confirmación" },
  notificado: { icon: "clock", color: Ze.info, label: "Notificado" },
  confirmado: { icon: "check", color: Ze.ok, label: "Confirmado" }
}, Wl = {
  confirmed: { icon: "check", color: Ze.ok, label: "Subcontrato confirmado" },
  unconfirmed: { icon: "clock", color: Ze.warn, label: "Subcontrato sin confirmar" }
}, jl = (e, r) => e === "lost" ? Ze.crit : e === "confirmed" ? Ze.ok : r === "notificado" ? Ze.info : Ze.warn, Zl = b.div`
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 8px 16px 8px ${ze + 16}px;
  border-bottom: 1px solid ${({ theme: e }) => e.colors.border};
  background: ${({ theme: e }) => e.colors.gridBackground};
  overflow-x: auto;
`, Zr = b.span`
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
`, rn = b.span`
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
    color: ${({ theme: e }) => e.colors.accent};
  }
`, Vl = b.span`
  display: inline-flex;
  align-items: center;
  font-size: 9px;
  font-weight: 800;
  color: ${({ theme: e }) => e.colors.subcontractText};
  background: ${({ theme: e }) => e.colors.subcontractBg};
  border: 1px solid ${({ theme: e }) => e.colors.subcontractBorder};
  padding: 1px 5px;
  border-radius: 5px;
`, Gl = b.span`
  width: 1px;
  height: 16px;
  background: ${({ theme: e }) => e.colors.border};
  flex: none;
`, Ul = b.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 600;
  color: #3a4c46;
  white-space: nowrap;
  flex: none;
`, Xl = b.span`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.98);
  display: grid;
  place-items: center;
  box-shadow: 0 0 0 1px ${({ theme: e }) => e.colors.border};
  flex: none;
  & svg {
    width: 9px;
    height: 9px;
  }
`, Kl = [
  xt.sin_chofer,
  xt.programado,
  xt.sin_avisar,
  xt.por_confirmar,
  xt.confirmado
], Jl = () => /* @__PURE__ */ z(Zl, { children: [
  /* @__PURE__ */ h(Zr, { children: "Leyenda" }),
  /* @__PURE__ */ z(rn, { children: [
    /* @__PURE__ */ h(je, { name: "transfer" }),
    " Transfer"
  ] }),
  /* @__PURE__ */ z(rn, { children: [
    /* @__PURE__ */ h(je, { name: "sun" }),
    " Gira 1 día"
  ] }),
  /* @__PURE__ */ z(rn, { children: [
    /* @__PURE__ */ h(je, { name: "tour" }),
    " Gira multidía"
  ] }),
  /* @__PURE__ */ z(rn, { children: [
    /* @__PURE__ */ h(Vl, { children: "SUB" }),
    " Subcontrato"
  ] }),
  /* @__PURE__ */ h(Gl, {}),
  /* @__PURE__ */ z(Zr, { children: [
    "Estado ",
    /* @__PURE__ */ h("em", { children: "ícono en la esquina" })
  ] }),
  Kl.map((e) => /* @__PURE__ */ z(Ul, { children: [
    /* @__PURE__ */ h(Xl, { style: { color: e.color }, children: /* @__PURE__ */ h(je, { name: e.icon, strokeWidth: e.icon === "check" ? 2.6 : 2.2 }) }),
    e.label
  ] }, e.label))
] }), ql = er(function({ zoom: r, topBarWidth: t, showThemeToggle: n, toggleTheme: o }, s) {
  const { week: i } = mt(), { date: c, cols: l, dayOfYear: a, startDate: u, config: d } = Qe(), y = ue(null), C = mn(), v = d.showWeekRow !== !1, x = d.hourFormat ?? "12h", m = r === 2 ? xi : r === 1 && !v ? et + Ot : un, A = ae(
    (X) => {
      const N = dr(), Z = m + 1;
      zo(X, N, Z), Rl(X, r, l, u, i, a, C, v, x);
    },
    [l, a, u, i, r, C, v, x, m]
  );
  return ge(() => {
    if (!y.current)
      return;
    const X = y.current.getContext("2d");
    if (!X)
      return;
    const N = () => A(X);
    return window.addEventListener("resize", N), () => window.removeEventListener("resize", N);
  }, [A]), ge(() => {
    const X = y.current;
    if (!X)
      return;
    X.style.letterSpacing = "1px";
    const N = X.getContext("2d");
    N && A(N);
  }, [c, r, A]), /* @__PURE__ */ z(Nl, { ref: s, children: [
    (d.showTopbar !== !1 || d.showLegend !== !1) && /* @__PURE__ */ z(Fl, { $width: t, children: [
      d.showTopbar !== !1 && /* @__PURE__ */ h(tc, { width: t, showThemeToggle: n, toggleTheme: o }),
      d.showLegend !== !1 && /* @__PURE__ */ h(Jl, {})
    ] }),
    /* @__PURE__ */ h(zl, { $height: m, id: Po, children: /* @__PURE__ */ h(Hl, { ref: y }) })
  ] });
}), Ql = (e, r, t) => {
  let n;
  switch (t) {
    case 0:
      n = Xe;
      break;
    case 2:
      n = Re;
      break;
    default:
      n = Pe;
  }
  const s = e.startDate.startOf("day"), i = e.endDate.startOf("day"), c = r.startDate.startOf("day"), l = r.endDate.startOf("day"), a = () => {
    let u;
    switch (t) {
      case 2:
        u = (e.startDate.diff(r.startDate, "minute") / Ye + 1) * n - n / 2;
        break;
      default:
        u = s.diff(c, "day") * n;
    }
    return Math.max(0, u);
  };
  if (e.startDate.isAfter(r.startDate) && e.endDate.isBefore(r.endDate)) {
    let u;
    switch (t) {
      case 2:
        u = Math.max(
          e.endDate.diff(e.startDate, "minute") / Ye * n,
          50
        );
        break;
      default:
        u = Math.max(
          i.diff(s, "day") * n + n,
          50
        );
    }
    return { x: a(), width: u };
  }
  if (e.startDate.isBefore(r.startDate) && e.endDate.isBefore(r.endDate)) {
    let u;
    switch (t) {
      case 2:
        u = Math.max(
          e.endDate.diff(r.startDate, "minute") / Ye * n + 0.5 * n,
          50
        );
        break;
      default:
        u = Math.max(
          i.diff(c, "day") * n + n,
          50
        );
    }
    return { x: a(), width: u };
  }
  if (e.startDate.isAfter(r.startDate) && e.endDate.isAfter(r.endDate)) {
    let u;
    switch (t) {
      case 2:
        u = Math.max(
          r.endDate.diff(e.startDate, "minute") / Ye * n,
          50
        );
        break;
      default:
        u = Math.max(
          l.diff(s, "day") * n + n,
          50
        );
    }
    return { x: a(), width: u };
  }
  if (e.startDate.isBefore(r.startDate) && e.endDate.isAfter(r.endDate)) {
    let u;
    switch (t) {
      case 2:
        u = Math.max(
          r.endDate.diff(r.startDate, "minute") / Ye * n,
          50
        );
        break;
      default:
        u = Math.max(
          l.diff(c, "day") * n + n,
          50
        );
    }
    return { x: a(), width: u };
  }
  return { x: a(), width: 50 };
}, ed = (e, r, t, n, o, s) => {
  const i = e * ye + bi, c = r.hour(), l = t.hour();
  let a, u, d, y;
  switch (s) {
    case 2: {
      a = Q(n), u = Q(o), d = Q(r).hour(c).minute(0), y = Q(t).hour(l).minute(0);
      break;
    }
    default: {
      a = Q(n).hour(0).minute(0), u = Q(o).hour(23).minute(59), d = r, y = t;
      break;
    }
  }
  return {
    ...Ql(
      { startDate: a, endDate: u },
      { startDate: d, endDate: y },
      s
    ),
    y: i
  };
}, Uo = (e) => {
  if (!e)
    return "white";
  const r = [];
  for (let o = 1; o < 6; o += 2)
    r.push(parseInt(e.slice(o, o + 2), 16) / 255);
  const t = r.map(
    (o) => o <= 0.03928 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2] > 0.5 ? "black" : "white";
};
b.div`
  margin: 10px 16px;
  position: relative;
  display: flex;
  font-size: 10px;
  letter-spacing: 0.5px;
  line-height: 12px;
`;
b.p`
  ${zt}
  ${$t}
  display: inline;
  font-weight: ${({ bold: e }) => e ? "600" : "400"};
  &:first-child {
    &::after {
      content: "|";
      margin: 0 3px;
    }
  }
`;
const td = Ge`
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: none; }
`, nd = Ge`
  from { opacity: 1; transform: none; }
  to { opacity: 0; transform: scale(0.96); }
`, rd = b.button`
  ${zt}
  position: absolute;
  height: ${gn}px;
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
  cursor: ${({ isDraggable: e, isDragging: r }) => e ? r ? "grabbing" : "grab" : "not-allowed"};
  opacity: ${({ isDragging: e }) => e ? 0.3 : 1};
  transition: opacity 0.2s ease;
  /* Motion (gated on reduced-motion): fade/scale a newly-mounted tile in, fade a removed one out, and a subtle lift
     on hover. Only transform/opacity/box-shadow are transitioned — NOT top: transitioning top animated a LAYOUT
     property on every displaced tile on unit add/remove (reflow+paint per frame across many nodes = the reported
     lag), and it made the tiles glide while the canvas grid lane snaps. Tiles now snap to their new row in lockstep
     with the canvas; the enter/exit fades + the left-column rowIn carry the motion. */
  @media (prefers-reduced-motion: no-preference) {
    animation: ${td} 180ms ease-out;
    transition: opacity 0.2s ease, transform 160ms ease, box-shadow 160ms ease;
    &:hover:not(:active) {
      transform: translateY(-1.5px);
      box-shadow: 0 6px 13px -3px rgba(12, 26, 23, 0.42), 0 0 0 0.5px rgba(12, 26, 23, 0.16);
    }
  }
  ${({ $unconfirmed: e }) => e && `background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.14) 0 6px, transparent 6px 12px);
     box-shadow: 0 0 0 1.5px ${Ze.warn}, 0 2px 5px -1px rgba(12,26,23,0.28);
     @media (prefers-reduced-motion: no-preference) {
       &:hover:not(:active) { box-shadow: 0 0 0 1.5px ${Ze.warn}, 0 6px 13px -3px rgba(12,26,23,0.42); }
     }`}
  ${({ $exiting: e }) => e && Ct`
      opacity: 0;
      transform: scale(0.96);
      pointer-events: none;
      @media (prefers-reduced-motion: no-preference) {
        animation: ${nd} 190ms ease-out forwards;
      }
    `}
  /* A pulsing tile's flare and rings reach past its edges; lift it so neighbours don't cover them. */
  ${({ $pulsing: e }) => e && "z-index: 8;"}
  /* Persistent green highlight for the event focused from a warning: a bold green ring + glow + an inset green wash
     over the tile bg (below the text, which stays readable). Lifted above neighbours so the ring isn't clipped. */
  ${({ $highlighted: e }) => e && `z-index: 9;
     box-shadow: 0 0 0 3px #0F7D66, 0 0 16px 3px rgba(15, 125, 102, 0.55), inset 0 0 0 200px rgba(15, 125, 102, 0.3);`}
  /* Focus-mode: rows outside the focused set fade back and go inert. */
  ${({ $dimmed: e }) => e && "opacity: 0.26; filter: grayscale(0.45); pointer-events: none;"}
  /* Focus-mode: a blocking service that will vacate the target unit — amber dashed outline, faded. */
  ${({ $leaving: e }) => e && "opacity: 0.74; filter: grayscale(0.2); outline: 2px dashed #D98A22; outline-offset: -2px; z-index: 7;"}
`, od = b.div`
  position: sticky;
  left: ${ze + 4}px;
  width: fit-content;
  max-width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1px;
  padding: 4px 10px;
`, Vr = b.div`
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  line-height: 1.12;
  ${({ $pad: e }) => e && "padding-right: 24px;"}
`, sd = b.span`
  flex: none;
  opacity: 0.95;
  display: inline-flex;
  & svg {
    width: 15px;
    height: 15px;
  }
`, id = b.span`
  ${$t}
  flex: 0 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 550;
`, ad = b.span`
  ${$t}
  flex: 0 1 auto;
  min-width: 0;
  font-size: 10.5px;
  font-weight: 600;
  opacity: 0.92;
`, cd = b.span`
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
`, ld = b.div`
  ${$t}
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
`, Gr = b.div`
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 4px;
  top: ${({ $sm: e }) => e ? "3px" : "5px"};
  right: ${({ $sm: e }) => e ? "3px" : "6px"};
`, Ur = b.span`
  width: ${({ $sm: e }) => e ? "14px" : "16px"};
  height: ${({ $sm: e }) => e ? "14px" : "16px"};
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.94);
  display: grid;
  place-items: center;
  flex: none;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12);
  & svg {
    width: ${({ $sm: e }) => e ? "9px" : "11px"};
    height: ${({ $sm: e }) => e ? "9px" : "11px"};
  }
`, Xr = b.span`
  font-size: 8px;
  font-weight: 850;
  letter-spacing: 0.04em;
  background: rgba(255, 255, 255, 0.95);
  color: ${({ theme: e }) => e.colors.subcontractText};
  padding: 1px 4px;
  border-radius: 4px;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.15);
  white-space: nowrap;
`, dd = Ge`
  0% { box-shadow: 0 0 0 0 transparent, 0 0 0 0 transparent; }
  12% { box-shadow: 0 0 0 3px var(--pulse-ring), 0 0 16px 4px var(--pulse-glow); }
  100% { box-shadow: 0 0 0 1.5px var(--pulse-ring), 0 0 0 0 transparent; }
`, ud = Ge`
  0%, 80% { opacity: 1; }
  100% { opacity: 0; }
`, fd = Ge`
  0% { transform: scale(0.4); opacity: 0; }
  60% { transform: scale(1.18); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`, hd = Ge`
  0% { transform: scale(0.6); opacity: 0.65; }
  100% { transform: scale(2.2); opacity: 0; }
`, pd = b.span`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  --pulse-ring: ${({ $color: e }) => e};
  --pulse-glow: ${({ $color: e }) => `${e}73`};
  animation:
    ${dd} 2160ms ease-out var(--pulse-delay, 0ms) both,
    ${ud} 9600ms linear var(--pulse-delay, 0ms) both;
`, md = b.span`
  position: relative;
  display: inline-flex;
  --pulse-ring: ${({ $color: e }) => e};
  @media (prefers-reduced-motion: no-preference) {
    animation: ${fd} 420ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--pulse-delay, 0ms) both;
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
      animation: ${hd} 750ms cubic-bezier(0.22, 1, 0.36, 1) var(--pulse-delay, 0ms);
    }
    &::after {
      animation-delay: calc(var(--pulse-delay, 0ms) + 170ms);
    }
  }
`, gd = b.div`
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
    width: ${({ $transfer: e }) => e ? "18px" : "12px"};
    height: ${({ $transfer: e }) => e ? "18px" : "12px"};
    color: #fff;
    filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.32));
  }
`, Kr = b.span`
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
  background: ${({ $end: e }) => e ? "rgba(255,255,255,0.72)" : "rgba(255,255,255,0.95)"};
  color: ${({ $end: e }) => e ? "#3A4C46" : "#184546"};
`, yd = Ge`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
`, vd = b.div`
  position: absolute;
  height: ${gn}px;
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
    animation: ${yd} 0.42s cubic-bezier(0.2, 0.7, 0.3, 1) both;
  }
`, xd = b.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 5px 10px;
  min-width: 0;
`, bd = b.div`
  ${$t}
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
`, wd = b.div`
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
`, Sd = b.span`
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
`, Cd = b.span`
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
`, $d = 34, Mn = ({
  row: e,
  data: r,
  zoom: t,
  isSubcontract: n = !1,
  onTileClick: o,
  onTileContextMenu: s,
  onDragStart: i,
  isDragging: c = !1,
  isDraggable: l = !0,
  yOffset: a = 0,
  exiting: u = !1,
  highlighted: d = !1,
  dimmed: y = !1,
  leaving: C = !1,
  ghost: v = !1,
  ghostBadge: x = "",
  pulse: m
}) => {
  const { date: A, config: X } = Qe(), N = X.hourFormat ?? "12h", Z = yn(A, t), { y: w, x: p, width: f } = ed(
    e,
    Z.startDate,
    Z.endDate,
    r.startDate,
    r.endDate,
    t
  ), { colors: D } = mn(), $ = ue(null), S = Q(r.startDate).isSame(Q(r.endDate), "day"), F = r.eventType === Xt.Tour, H = r.eventType === Xt.Transfer, P = S && (F || H);
  if (v)
    return /* @__PURE__ */ z(vd, { style: { left: `${p}px`, top: `${w + a}px`, width: `${f}px` }, children: [
      /* @__PURE__ */ z(xd, { children: [
        /* @__PURE__ */ z(bd, { children: [
          /* @__PURE__ */ h(je, { name: H ? "transfer" : "tour" }),
          r.title
        ] }),
        /* @__PURE__ */ z(wd, { children: [
          /* @__PURE__ */ h(je, { name: "check", strokeWidth: 2.6 }),
          "flota propia"
        ] })
      ] }),
      x && /* @__PURE__ */ h(Sd, { children: x })
    ] });
  const O = (L) => {
    L.button === 0 && ($.current = { x: L.clientX, y: L.clientY }, l && i && (L.preventDefault(), i(r, L)));
  }, T = (L) => {
    s && (L.preventDefault(), s(r, { x: L.clientX, y: L.clientY }));
  }, j = (L) => {
    if ($.current) {
      const ne = Math.abs(L.clientX - $.current.x), k = Math.abs(L.clientY - $.current.y);
      Math.sqrt(ne * ne + k * k) <= 5 && (o == null || o(r)), $.current = null;
    } else
      o == null || o(r);
  }, I = {
    left: `${p}px`,
    top: `${w + a}px`,
    backgroundColor: `${r.bgColor ?? D.defaultTile}`,
    width: `${f}px`,
    color: Uo(r.bgColor ?? "")
  }, M = !n && r.readiness ? xt[r.readiness] : null, Y = n && r.subcontractConfirmed === !1, q = m ? { "--pulse-delay": `${m.delayMs}ms` } : void 0, oe = m ? jl(m.kind, n ? void 0 : r.readiness) : "", B = (L) => m ? /* @__PURE__ */ h(
    md,
    {
      $color: oe,
      style: q,
      children: L
    },
    `${m.key}-${r.readiness ?? ""}-${String(r.subcontractConfirmed)}`
  ) : L, R = (L) => /* @__PURE__ */ z(
    rd,
    {
      "data-segment-id": r.segmentId,
      style: I,
      onClick: j,
      onMouseDown: O,
      onContextMenu: T,
      onDragStart: (ne) => ne.preventDefault(),
      isDraggable: l,
      isDragging: c,
      $unconfirmed: Y,
      $exiting: u,
      $highlighted: d,
      $dimmed: y,
      $leaving: C,
      $pulsing: !!m,
      children: [
        m && /* @__PURE__ */ h(pd, { $color: oe, style: q, "aria-hidden": !0 }, m.key),
        C && /* @__PURE__ */ h(Cd, { children: "Sub" }),
        L
      ]
    }
  );
  return R(
    P ? /* @__PURE__ */ z(Ie, { children: [
      (n || M) && /* @__PURE__ */ h(Gr, { $sm: !0, children: B(
        n ? /* @__PURE__ */ h(Xr, { children: "SUB" }) : M && /* @__PURE__ */ h(Ur, { $sm: !0, style: { color: M.color }, children: /* @__PURE__ */ h(je, { name: M.icon, strokeWidth: M.icon === "check" ? 2.6 : 2.2 }) })
      ) }),
      /* @__PURE__ */ z(gd, { $transfer: H, children: [
        /* @__PURE__ */ h(je, { name: H ? "transfer" : "sun", strokeWidth: 2.4 }),
        f >= $d && /* @__PURE__ */ z(Ie, { children: [
          /* @__PURE__ */ h(Kr, { children: Ee(r.startDate, N) }),
          !H && /* @__PURE__ */ h(Kr, { $end: !0, children: Ee(r.endDate, N) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ z(Ie, { children: [
      /* @__PURE__ */ h(Gr, { children: (n || M) && B(
        n ? /* @__PURE__ */ h(Xr, { children: "SUB" }) : M && /* @__PURE__ */ h(Ur, { style: { color: M.color }, children: /* @__PURE__ */ h(je, { name: M.icon, strokeWidth: M.icon === "check" ? 2.6 : 2.2 }) })
      ) }),
      r.bookingNumber && /* @__PURE__ */ h(cd, { children: r.bookingNumber }),
      /* @__PURE__ */ z(od, { children: [
        /* @__PURE__ */ z(Vr, { $pad: !0, children: [
          /* @__PURE__ */ h(sd, { children: /* @__PURE__ */ h(je, { name: H ? "transfer" : "tour" }) }),
          /* @__PURE__ */ h(id, { children: r.title })
        ] }),
        r.subtitle && /* @__PURE__ */ h(Vr, { children: /* @__PURE__ */ h(ad, { children: r.subtitle }) }),
        r.driver && /* @__PURE__ */ z(ld, { children: [
          /* @__PURE__ */ h(je, { name: "person" }),
          r.driver
        ] })
      ] })
    ] })
  );
}, Jr = (e, r) => {
  let t = 0;
  for (const n of r)
    e >= n && t++;
  return t * He;
}, Md = (e) => ({
  segmentId: e.segmentId,
  reservationId: e.reservationId,
  startDate: e.startDate,
  endDate: e.endDate,
  occupancy: 0,
  title: e.title,
  bookingNumber: "",
  eventType: e.eventType
}), kd = ({
  data: e,
  zoom: r,
  onTileClick: t,
  onTileContextMenu: n,
  onDragStart: o,
  isDraggable: s,
  draggingEventId: i,
  separatorRowIndices: c = [],
  fadingUnitIds: l,
  highlightedSegmentId: a,
  focusedUnitIds: u,
  leavingSegmentIds: d,
  ghostProject: y
}) => {
  const C = Oc(), { nodes: v, liveMap: x } = ke(() => {
    const p = /* @__PURE__ */ new Map(), f = !!u && u.length > 0;
    let D = 0;
    return { nodes: e.map((S, F) => {
      F > 0 && (D += Math.max(e[F - 1].data.length, 1));
      const H = !!(l != null && l.has(S.id)), P = f && !u.includes(S.id), O = Jr(D, c), T = y && S.id === y.targetUnitId ? /* @__PURE__ */ h(
        Mn,
        {
          row: D,
          data: Md(y),
          zoom: r,
          yOffset: O,
          isDragging: !1,
          isDraggable: !1,
          ghost: !0,
          ghostBadge: y.badge
        },
        `ghost-${S.id}`
      ) : null;
      if (!S.data.some((I) => I.length > 0))
        return T ? [T] : [];
      const j = S.data.map(
        (I, M) => I.map((Y) => {
          const q = i === Y.segmentId, oe = s ? s(Y) : !1, B = M + D, R = Jr(B, c);
          return p.set(Y.segmentId, {
            project: Y,
            absoluteRow: B,
            yOffset: R,
            isSubcontract: !!S.isSubcontract,
            faded: H
          }), /* @__PURE__ */ h(
            Mn,
            {
              row: B,
              data: Y,
              zoom: r,
              isSubcontract: S.isSubcontract,
              onTileClick: t,
              onTileContextMenu: n,
              onDragStart: o,
              isDragging: q,
              isDraggable: oe,
              yOffset: R,
              exiting: H,
              highlighted: a != null && Y.segmentId === a,
              dimmed: P,
              leaving: !!(d != null && d.includes(Y.segmentId)),
              pulse: C.get(Y.segmentId)
            },
            Y.segmentId
          );
        })
      );
      return T ? [...j, [T]] : j;
    }).flat(2), liveMap: p };
  }, [e, t, n, r, o, s, i, c, l, a, u, d, y, C]), m = ue(/* @__PURE__ */ new Map()), A = ue([]), [X, N] = he([]);
  ge(() => () => A.current.forEach(clearTimeout), []), ge(() => {
    const p = m.current;
    m.current = x;
    const f = [];
    if (p.forEach((S, F) => {
      !x.has(F) && !S.faded && f.push(S);
    }), N((S) => {
      let F = S.filter((H) => !x.has(H.project.segmentId));
      for (const H of f)
        F.some((P) => P.project.segmentId === H.project.segmentId) || (F = [...F, H]);
      return F;
    }), !f.length)
      return;
    const D = new Set(f.map((S) => S.project.segmentId)), $ = setTimeout(() => {
      N((S) => S.filter((F) => !D.has(F.project.segmentId)));
    }, 220);
    A.current.push($);
  }, [x]);
  const Z = [];
  m.current !== x && m.current.forEach((p, f) => {
    !x.has(f) && !p.faded && !X.some((D) => D.project.segmentId === f) && Z.push(p);
  });
  const w = [...X, ...Z].filter((p) => !x.has(p.project.segmentId)).map((p) => /* @__PURE__ */ h(
    Mn,
    {
      row: p.absoluteRow,
      data: p.project,
      zoom: r,
      isSubcontract: p.isSubcontract,
      yOffset: p.yOffset,
      isDragging: !1,
      isDraggable: !1,
      exiting: !0
    },
    p.project.segmentId
  ));
  return /* @__PURE__ */ h(Ie, { children: [...v, ...w] });
}, Dd = kd;
b.div`
  box-sizing: border-box;
  font-family: ${Ve};
  padding: 0 0.5rem;
  height: 125px;
  position: fixed;
  top: ${({ isExpanded: e }) => e ? 0 : "-129px"};
  display: flex;
  flex-direction: column;
  background-color: white;
  z-index: 999;
`;
b.div`
  width: 100%;
  margin-top: 2px;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  letter-spacing: 0.5px;
  background-color: white;
`;
b.label`
  font-size: 14px;
`;
b.input`
  width: 45px;
  height: 18px;
  font-size: 14px;
  border: 1px solid #0a11eb;
  border-radius: 4px;
  background-color: white;
  outline: none;
`;
b.input`
  height: 18px;
  width: 18px;
`;
b.button`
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
`;
b.form`
  background-color: rgba(255, 255, 255, 0.75);
`;
const Ed = b.div`
  position: absolute;
  width: 240px;
  background: ${({ theme: e }) => e.colors.background};
  border-radius: 8px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.12), 0 0 1px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  pointer-events: none;
  font-size: 12px;
  /* Kept mounted (opacity-driven) so the fade plays BOTH directions. */
  opacity: ${({ $visible: e }) => e ? 1 : 0};
  transform: translateY(${({ $visible: e }) => e ? "0" : "3px"});
  transition: opacity 150ms ease, transform 150ms ease;
`, _d = b.div`
  padding: 10px 12px;
  border-bottom: 1px solid ${({ theme: e }) => e.colors.border};
`, Td = b.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
`, Pd = b.span`
  font-size: 10px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.accent};
  letter-spacing: 0.5px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`, Ad = b.span`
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
`, qr = b.div`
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
`, Od = b.div`
  ${zt}
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`, Id = b.div`
  font-size: 11px;
  color: ${({ theme: e }) => e.colors.placeholder};
  margin-top: 2px;
  overflow-wrap: anywhere;
`, Yd = b.div`
  padding: 10px 12px;
`, Ld = b.div`
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
`, Qr = b.div`
  flex: 1;
  ${({ $isEnd: e }) => e && "opacity: 0.8;"}
`, eo = b.div`
  font-size: 9px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
`, to = b.div`
  display: flex;
  flex-direction: column;
  line-height: 1.4;
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme: e }) => e.colors.textPrimary};
`, no = b.span`
  color: ${({ theme: e }) => e.colors.textPrimary};
`, ro = b.span`
  color: ${({ theme: e }) => e.colors.accent};
  font-weight: 600;
`, Rd = b.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${({ theme: e }) => e.colors.border};
`, Nd = b.div`
  min-width: 0;
`, Fd = b.div`
  font-size: 9px;
  font-weight: 500;
  color: ${({ theme: e }) => e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.3px;
`, zd = b.div`
  font-size: 11px;
  font-weight: 500;
  color: ${({ theme: e }) => e.colors.textPrimary};
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
`, oo = b.div`
  padding-top: 8px;
  border-top: 1px solid ${({ theme: e }) => e.colors.border};
  margin-top: 8px;
`, Bt = b.div`
  margin-bottom: 6px;
  &:last-child {
    margin-bottom: 0;
  }
`, Wt = b.div`
  font-size: 9px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.3px;
  margin-bottom: 2px;
`, jt = b.div`
  font-size: 11px;
  color: ${({ theme: e }) => e.colors.textPrimary};
  line-height: 1.4;
  background: ${({ theme: e }) => e.colors.primary};
  padding: 6px 8px;
  border-radius: 4px;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 60px;
  overflow-y: auto;
`;
b.div``;
b.span``;
b.span``;
b.div``;
b.div``;
b.span``;
b.span``;
b.div``;
b.div``;
b.span``;
b.span``;
b.div``;
b.div``;
b.div``;
b.span``;
b.div``;
b.div``;
b.div``;
b.div``;
b.p``;
b.span``;
const Hd = {
  client: "Client",
  startDate: "Start",
  endDate: "End",
  groupName: "Group",
  driver: "Driver",
  flightNumber: "Flight",
  serviceNotes: "Service Notes",
  reservationNotes: "Reservation Notes",
  salida: "Salida",
  destino: "Destino",
  regreso: "Regreso",
  tour: "Tour",
  transfer: "Transfer",
  oneDay: "One-day",
  passengers: "Pax"
}, Bd = ({ tooltipData: e, visible: r = !0 }) => {
  const { mouseCoords: t, reservationData: n } = e, o = ue(null), [s, i] = he("below"), c = mt(), l = { ...Hd, ...c.tooltip };
  pn(() => {
    if (!o.current || !t)
      return;
    const m = o.current, { width: A, height: X } = m.getBoundingClientRect(), N = m.parentElement;
    if (!N)
      return;
    const Z = N.getBoundingClientRect(), w = 12, p = 4, f = Z.height - t.y, D = Z.width - t.x;
    let $ = t.x + w, S = t.y + w, F = "below";
    D < A + w && ($ = t.x - A - w), f < X + w && (S = t.y - X - w, F = "above"), $ = Math.max(p, Math.min($, Z.width - A - p)), S = Math.max(p, Math.min(S, Z.height - X - p)), i(F), m.style.left = `${$}px`, m.style.top = `${S}px`;
  }, [t]);
  const a = n.reservationType === Xt.Tour, u = a && n.isOneDayEvent, d = a ? u ? "sun" : "tour" : "transfer", y = a ? u ? l.oneDay : l.tour : l.transfer, C = n.readiness ? xt[n.readiness] : null, v = n.subcontractConfirmed === void 0 ? null : Wl[n.subcontractConfirmed ? "confirmed" : "unconfirmed"], x = [
    ...n.subcontractConfirmed ? n.subcontractDetails ?? [] : [],
    n.groupName && { label: l.groupName, value: n.groupName },
    n.driver && { label: l.driver, value: n.driver },
    n.passengers && { label: l.passengers, value: String(n.passengers) },
    n.flightNumber && { label: l.flightNumber, value: n.flightNumber }
  ].filter(Boolean);
  return /* @__PURE__ */ z(Ed, { ref: o, $position: s, $visible: r, children: [
    /* @__PURE__ */ z(_d, { children: [
      /* @__PURE__ */ z(Td, { children: [
        /* @__PURE__ */ h(Pd, { children: n.bookingNumber }),
        /* @__PURE__ */ z(Ad, { children: [
          /* @__PURE__ */ h(je, { name: d, strokeWidth: 2.4 }),
          y
        ] })
      ] }),
      /* @__PURE__ */ h(Od, { children: n.eventName }),
      n.client && /* @__PURE__ */ h(Id, { children: n.client }),
      C && /* @__PURE__ */ z(qr, { style: { color: C.color }, children: [
        /* @__PURE__ */ h(je, { name: C.icon, strokeWidth: C.icon === "check" ? 2.6 : 2.2 }),
        n.readinessNote || C.label
      ] }),
      v && /* @__PURE__ */ z(qr, { style: { color: v.color }, children: [
        /* @__PURE__ */ h(je, { name: v.icon, strokeWidth: v.icon === "check" ? 2.6 : 2.2 }),
        v.label
      ] })
    ] }),
    /* @__PURE__ */ z(Yd, { children: [
      /* @__PURE__ */ z(Ld, { children: [
        /* @__PURE__ */ z(Qr, { children: [
          /* @__PURE__ */ h(eo, { children: l.startDate }),
          /* @__PURE__ */ z(to, { children: [
            /* @__PURE__ */ h(no, { children: n.startDate }),
            /* @__PURE__ */ h(ro, { children: n.startTime })
          ] })
        ] }),
        a && n.endDate && /* @__PURE__ */ z(Qr, { $isEnd: !0, children: [
          /* @__PURE__ */ h(eo, { children: l.endDate }),
          /* @__PURE__ */ z(to, { children: [
            /* @__PURE__ */ h(no, { children: n.endDate }),
            /* @__PURE__ */ h(ro, { children: n.endTime })
          ] })
        ] })
      ] }),
      x.length > 0 && /* @__PURE__ */ h(Rd, { children: x.map((m, A) => /* @__PURE__ */ z(Nd, { children: [
        /* @__PURE__ */ h(Fd, { children: m.label }),
        /* @__PURE__ */ h(zd, { children: m.value })
      ] }, A)) }),
      (n.departureAddress || n.destinationAddress || n.returnAddress) && /* @__PURE__ */ z(oo, { children: [
        n.departureAddress && /* @__PURE__ */ z(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.salida }),
          /* @__PURE__ */ h(jt, { children: n.departureAddress })
        ] }),
        n.destinationAddress && /* @__PURE__ */ z(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.destino }),
          /* @__PURE__ */ h(jt, { children: n.destinationAddress })
        ] }),
        n.returnAddress && /* @__PURE__ */ z(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.regreso }),
          /* @__PURE__ */ h(jt, { children: n.returnAddress })
        ] })
      ] }),
      (n.serviceNotes || n.reservationNotes) && /* @__PURE__ */ z(oo, { children: [
        n.serviceNotes && /* @__PURE__ */ z(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.serviceNotes }),
          /* @__PURE__ */ h(jt, { children: n.serviceNotes })
        ] }),
        n.reservationNotes && /* @__PURE__ */ z(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.reservationNotes }),
          /* @__PURE__ */ h(jt, { children: n.reservationNotes })
        ] })
      ] })
    ] })
  ] });
};
b.div`
  display: flex;
  align-items: center;
  cursor: pointer;
  width: 60px;
  height: 26px;
  background-color: ${({ theme: e }) => e.colors.secondary};
  border-radius: 30px;
  position: relative;
  transition: background-color 0.3s ease;
`;
b.div`
  width: 20px;
  height: 20px;
  background-color: ${({ theme: e }) => e.colors.button};
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: ${({ theme: e }) => e.mode === "light" ? "4px" : "34px"};
  transition: left 0.3s ease;
`;
b.div`
  position: absolute;
  top: 5px;
  left: ${({ theme: e }) => e.mode === "light" ? "38px" : "4px"};
  transition: left 0.3s ease;
`;
const Wd = b.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
`, jd = b.div`
  position: absolute;
  height: ${gn}px;
  border-radius: 4px;
  opacity: 0.8;
  pointer-events: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(0, 0, 0, 0.2);
  cursor: grabbing;
  transition: ${({ $isAnimating: e }) => e ? "transform 300ms cubic-bezier(0.4, 0.0, 0.2, 1)" : "none"};

  ${({ $isAnimating: e, $animateToX: r, $animateToY: t }) => e && r !== void 0 && t !== void 0 ? `transform: translate3d(${r}px, ${t}px, 0);` : ""}
`, Zd = b.div`
  margin: 10px 16px;
  position: relative;
  display: flex;
  font-size: 10px;
  letter-spacing: 0.5px;
  line-height: 12px;
`, so = b.p`
  ${zt}
  ${$t}
  display: inline;
  font-weight: ${({ $bold: e }) => e ? "600" : "400"};
  &:first-child {
    &::after {
      content: "|";
      margin: 0 3px;
    }
  }
`, Vd = b.p`
  ${zt}
  ${$t}
`, Gd = b.div`
  position: sticky;
  left: ${ze + 16}px;
  overflow: hidden;
`, Ud = b.div`
  position: absolute;
  height: ${gn}px;
  border-radius: 4px;
  border: 3px dashed ${({ $isValid: e, $hasConflict: r }) => e ? r ? "#F44336" : "#4CAF50" : "#757575"};
  background-color: ${({ $isValid: e, $hasConflict: r }) => e ? r ? "rgba(244, 67, 54, 0.4)" : "rgba(76, 175, 80, 0.4)" : "rgba(117, 117, 117, 0.4)"};
  pointer-events: none;
`, Xd = b.div`
  position: absolute;
  top: -24px;
  left: 0;
  padding: 4px 8px;
  background-color: ${({ $isValid: e, $hasConflict: r }) => e ? r ? "#F44336" : "#4CAF50" : "#757575"};
  color: white;
  font-size: 10px;
  font-weight: 600;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
`, Kd = b.div`
  position: absolute;
  left: 0;
  width: 100%;
  background-color: ${({ $isValid: e = !0, $hasConflict: r }) => e ? r ? "rgba(244, 67, 54, 0.4)" : "rgba(76, 175, 80, 0.4)" : "rgba(117, 117, 117, 0.4)"};
  pointer-events: none;
`, Jd = b.div`
  position: absolute;
  left: 0;
  width: 100%;
  background-color: rgba(117, 117, 117, 0.5);
  pointer-events: none;
  z-index: 999;
`, qd = b.div`
  position: absolute;
  width: 6px;
  background-color: ${({ $isValid: e, $hasConflict: r }) => e ? r ? "#F44336" : "#4CAF50" : "#757575"};
  pointer-events: none;
  border-radius: 3px;
  box-shadow: 0 0 16px ${({ $isValid: e, $hasConflict: r }) => e ? r ? "rgba(244, 67, 54, 0.8)" : "rgba(76, 175, 80, 0.8)" : "rgba(117, 117, 117, 0.8)"};
`, io = b.div`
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
`, ao = b.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-weight: 600;
  color: #F44336;
  font-size: 13px;
`, co = b.div`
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
`, lo = b.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`, kn = b.div`
  padding: 10px 12px;
  background-color: #FFF3E0;
  border-left: 4px solid #FF9800;
  border-radius: 4px;
`, Dn = b.div`
  font-weight: 600;
  color: #E65100;
  margin-bottom: 6px;
  font-size: 12px;
`, Tt = b.div`
  color: #555;
  font-size: 11px;
  margin-top: 4px;
  padding: 3px 6px;
  background-color: rgba(255, 255, 255, 0.6);
  border-radius: 3px;
  font-weight: 500;
`, uo = b.div`
  color: #D84315;
  font-weight: 700;
  margin-top: 8px;
  font-size: 12px;
  background-color: #FFE0B2;
  padding: 6px 10px;
  border-radius: 4px;
  border: 2px solid #FF9800;
`, Qd = ({
  draggedEvent: e,
  ghostPosition: r,
  ghostDimensions: t,
  dropTarget: n,
  isValidDrop: o,
  dragState: s,
  data: i,
  resourceOnly: c,
  separatorRowIndices: l = []
}) => {
  const a = mt(), { config: u } = Qe(), d = u.hourFormat ?? "12h", y = (p) => {
    let f = 0;
    for (const D of l)
      D <= p && f++;
    return p * ye + f * He;
  }, [C, v] = he(null), [x, m] = he(0), A = ae((p = 400, f = 300) => {
    const $ = t.width, S = 48, F = document.getElementById("react-scheduler");
    if (!F)
      return {
        x: r.x + $ + 16,
        y: r.y
      };
    const H = F.scrollLeft, P = F.scrollTop, O = F.clientWidth, T = F.clientHeight, j = r.x - H, I = r.y - P, M = {
      left: ze + 16,
      // Avoid left column
      right: O - 16,
      top: 16,
      bottom: T - 16
    }, Y = M.right - (j + $), q = j - M.left, oe = M.bottom - (I + S), B = I - M.top;
    let R, L;
    return Y >= p + 16 ? R = j + $ + 16 : q >= p + 16 ? R = j - p - 16 : Y >= q ? (R = j + $ + 16, R + p > M.right && (R = M.right - p)) : (R = j - p - 16, R < M.left && (R = M.left)), oe >= f + 16 ? L = I + S + 16 : B >= f + 16 ? L = I - f - 16 : oe >= B ? (L = I + S + 16, L + f > M.bottom && (L = M.bottom - f)) : (L = I - f - 16, L < M.top && (L = M.top)), R = Math.max(M.left, Math.min(R, M.right - p)), L = Math.max(M.top, Math.min(L, M.bottom - f)), {
      x: R + H,
      y: L + P
    };
  }, [r.x, r.y, t.width]);
  ge(() => {
    s === "dragging" && e && x === 0 ? m(r.x) : s === "idle" && m(0);
  }, [s, e, r.x, x]), ge(() => {
    v(s === "animating" && e ? { x: 0, y: 0 } : null);
  }, [s, e]);
  const X = ke(() => {
    if (!e || !e.totalPassengers || s === "idle" || s === "potential")
      return [];
    const p = [];
    let f = 0;
    for (const D of i) {
      const $ = Math.max(D.data.length, 1);
      if (D.capacity !== void 0 && e.totalPassengers > D.capacity)
        for (let S = 0; S < $; S++)
          p.push(f + S);
      f += $;
    }
    return p;
  }, [e, i, s]);
  if (!e || s === "idle" || s === "potential")
    return null;
  const N = s === "animating", Z = Uo(e.bgColor ?? ""), w = () => {
    if (!n)
      return "";
    const p = `${Q(n.startDate).format("MMM D")}, ${Ee(n.startDate, d)}`, f = Ee(n.endDate, d);
    return `${p} - ${f}`;
  };
  return /* @__PURE__ */ z(Wd, { children: [
    X.map((p) => /* @__PURE__ */ h(
      Jd,
      {
        style: {
          top: `${y(p)}px`,
          height: `${ye}px`
        }
      },
      p
    )),
    n && s === "dragging" && /* @__PURE__ */ h(
      Kd,
      {
        $isValid: o,
        $hasConflict: n.hasConflict,
        style: {
          top: `${y(n.resourceIndex)}px`,
          height: `${ye}px`
        }
      }
    ),
    n && s === "dragging" && !c && /* @__PURE__ */ z(Ie, { children: [
      /* @__PURE__ */ h(
        Ud,
        {
          $isValid: o,
          $hasConflict: n.hasConflict,
          style: {
            left: `${r.x}px`,
            top: `${y(n.resourceIndex) + (ye - 48) / 2}px`,
            width: `${t.width}px`
          }
        }
      ),
      /* @__PURE__ */ h(
        Xd,
        {
          $isValid: o,
          $hasConflict: n.hasConflict,
          style: {
            left: `${r.x}px`,
            top: `${y(n.resourceIndex) + (ye - 48) / 2}px`
          },
          children: w()
        }
      )
    ] }),
    n && s === "dragging" && c && /* @__PURE__ */ h(
      qd,
      {
        $isValid: o,
        $hasConflict: n.hasConflict,
        style: {
          left: "0px",
          top: `${y(n.resourceIndex)}px`,
          height: `${ye}px`
        }
      }
    ),
    n && o && n.hasConflict && n.conflicts && n.conflicts.length > 0 && s === "dragging" && (() => {
      const p = A(400, 300);
      return /* @__PURE__ */ z(
        io,
        {
          style: {
            left: `${p.x}px`,
            top: `${p.y}px`
          },
          children: [
            /* @__PURE__ */ z(ao, { children: [
              /* @__PURE__ */ h(co, { children: "!" }),
              n.conflicts.length,
              " ",
              n.conflicts.length > 1 ? a.conflicts.detectedPlural : a.conflicts.detected,
              " ",
              a.conflicts.detectedSuffix
            ] }),
            /* @__PURE__ */ h(lo, { children: n.conflicts.map((f, D) => {
              const $ = Q(n.startDate).format("YYYY-MM-DD"), S = Q(n.endDate).format("YYYY-MM-DD"), F = Q(f.event.startDate).format("YYYY-MM-DD"), H = Q(f.event.endDate).format("YYYY-MM-DD"), P = Q(f.conflictStart).format("YYYY-MM-DD"), O = Q(f.conflictEnd).format("YYYY-MM-DD"), T = $ !== S, j = F !== H, I = P !== O, M = T ? `${Q(n.startDate).format("MMM D")}, ${Ee(n.startDate, d)}` : Ee(n.startDate, d), Y = T ? `${Q(n.endDate).format("MMM D")}, ${Ee(n.endDate, d)}` : Ee(n.endDate, d), q = j ? `${Q(f.event.startDate).format("MMM D")}, ${Ee(f.event.startDate, d)}` : Ee(f.event.startDate, d), oe = j ? `${Q(f.event.endDate).format("MMM D")}, ${Ee(f.event.endDate, d)}` : Ee(f.event.endDate, d), B = I ? `${Q(f.conflictStart).format("MMM D")}, ${Ee(f.conflictStart, d)}` : Ee(f.conflictStart, d), R = I ? `${Q(f.conflictEnd).format("MMM D")}, ${Ee(f.conflictEnd, d)}` : Ee(f.conflictEnd, d), L = I ? "" : Q(f.conflictStart).format("MMM D"), ne = n.startDate.getTime(), k = n.endDate.getTime(), G = f.event.startDate.getTime(), E = f.event.endDate.getTime(), ee = ne >= G && ne < E, V = k > G && k <= E, W = ne <= G && k >= E, g = G <= ne && E >= k;
              let U = !1, _ = !1, J = !1, te = !1, K = "";
              return W || g ? (U = !0, _ = !0, J = !0, te = !0, K = `⚠️ ${a.conflicts.changeBoth}`) : ee && V ? (U = !0, _ = !0, J = !0, te = !0, K = `⚠️ ${a.conflicts.changeBoth}`) : ee ? (U = !0, te = !0, K = `⚠️ ${a.conflicts.changeStart}`) : V && (_ = !0, J = !0, K = `⚠️ ${a.conflicts.changeEnd}`), /* @__PURE__ */ z(kn, { children: [
                /* @__PURE__ */ z(Dn, { children: [
                  a.conflicts.conflictsWith,
                  ": ",
                  f.event.title,
                  f.event.subtitle && ` - ${f.event.subtitle}`
                ] }),
                /* @__PURE__ */ z(Tt, { children: [
                  /* @__PURE__ */ h("strong", { children: e.title }),
                  " ",
                  a.conflicts.movingTo,
                  ":",
                  " ",
                  U ? /* @__PURE__ */ h("span", { style: { color: "#D32F2F", fontWeight: 700 }, children: M }) : M,
                  " ",
                  a.conflicts.to,
                  " ",
                  _ ? /* @__PURE__ */ h("span", { style: { color: "#D32F2F", fontWeight: 700 }, children: Y }) : Y
                ] }),
                /* @__PURE__ */ z(Tt, { children: [
                  /* @__PURE__ */ h("strong", { children: f.event.title }),
                  " ",
                  a.conflicts.currentlyAt,
                  ":",
                  " ",
                  J ? /* @__PURE__ */ h("span", { style: { color: "#D32F2F", fontWeight: 700 }, children: q }) : q,
                  " ",
                  a.conflicts.to,
                  " ",
                  te ? /* @__PURE__ */ h("span", { style: { color: "#D32F2F", fontWeight: 700 }, children: oe }) : oe
                ] }),
                /* @__PURE__ */ z(uo, { children: [
                  a.conflicts.conflictTime,
                  ": ",
                  L && `${L}, `,
                  B,
                  " - ",
                  R
                ] }),
                K && /* @__PURE__ */ h(Tt, { style: {
                  backgroundColor: "#FFEBEE",
                  color: "#C62828",
                  fontWeight: 600,
                  marginTop: "6px",
                  border: "1px solid #EF5350"
                }, children: K })
              ] }, D);
            }) })
          ]
        }
      );
    })(),
    n && o && !n.hasConflict && n.nearbyEvents && n.nearbyEvents.length > 0 && s === "dragging" && (() => {
      const p = A(400, 400);
      return /* @__PURE__ */ z(
        io,
        {
          style: {
            left: `${p.x}px`,
            top: `${p.y}px`,
            borderColor: "#4CAF50"
          },
          children: [
            /* @__PURE__ */ z(ao, { style: { color: "#2E7D32" }, children: [
              /* @__PURE__ */ h(co, { style: { backgroundColor: "#4CAF50" }, children: "✓" }),
              n.nearbyEvents.length,
              " ",
              n.nearbyEvents.length > 1 ? a.conflicts.nearbyEvents : a.conflicts.nearbyEvent
            ] }),
            /* @__PURE__ */ z(lo, { children: [
              (() => {
                const f = n.nearbyEvents.some((F) => F.position === "before"), D = n.nearbyEvents.some((F) => F.position === "after"), $ = Ee(n.startDate, d), S = Ee(n.endDate, d);
                return /* @__PURE__ */ z(kn, { style: { backgroundColor: "#F1F8E9", borderLeftColor: "#8BC34A" }, children: [
                  /* @__PURE__ */ z(Dn, { style: { color: "#33691E" }, children: [
                    a.conflicts.yourEvent,
                    ": ",
                    e.title,
                    e.subtitle && ` - ${e.subtitle}`
                  ] }),
                  /* @__PURE__ */ z(Tt, { style: { fontWeight: 600 }, children: [
                    Q(n.startDate).format("MMM D"),
                    ":",
                    " ",
                    f ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: $ }) : $,
                    " ",
                    a.conflicts.to,
                    " ",
                    D ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: S }) : S
                  ] }),
                  /* @__PURE__ */ h(Tt, { style: {
                    backgroundColor: "#DCEDC8",
                    marginTop: "4px",
                    fontSize: "10px",
                    color: "#558B2F"
                  }, children: a.conflicts.sameDay })
                ] });
              })(),
              n.nearbyEvents.map((f, D) => {
                const $ = Q(f.event.startDate).format("YYYY-MM-DD"), S = Q(f.event.endDate).format("YYYY-MM-DD"), F = $ !== S, H = F ? `${Q(f.event.startDate).format("MMM D")}, ${Ee(f.event.startDate, d)}` : Ee(f.event.startDate, d), P = F ? `${Q(f.event.endDate).format("MMM D")}, ${Ee(f.event.endDate, d)}` : Ee(f.event.endDate, d), O = Q(f.event.startDate).format("MMM D"), T = Math.floor(f.timeGap / (1e3 * 60 * 60)), j = Math.floor(f.timeGap % (1e3 * 60 * 60) / (1e3 * 60)), I = T > 0 ? `${T}h ${j}m` : `${j}m`, M = f.position === "after", Y = f.position === "before";
                return /* @__PURE__ */ z(kn, { style: { backgroundColor: "#E8F5E9", borderLeftColor: "#4CAF50" }, children: [
                  /* @__PURE__ */ z(Dn, { style: { color: "#1B5E20" }, children: [
                    f.event.title,
                    f.event.subtitle && ` - ${f.event.subtitle}`
                  ] }),
                  /* @__PURE__ */ z(Tt, { children: [
                    !F && `${O}: `,
                    M ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: H }) : H,
                    " ",
                    a.conflicts.to,
                    " ",
                    Y ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: P }) : P
                  ] }),
                  /* @__PURE__ */ z(uo, { style: { backgroundColor: "#C8E6C9", borderColor: "#4CAF50", color: "#1B5E20" }, children: [
                    I,
                    " ",
                    f.position === "before" ? a.conflicts.before : a.conflicts.after
                  ] })
                ] }, D);
              })
            ] })
          ]
        }
      );
    })(),
    /* @__PURE__ */ h(
      jd,
      {
        $isAnimating: N,
        $animateToX: C == null ? void 0 : C.x,
        $animateToY: C == null ? void 0 : C.y,
        style: {
          left: N ? `${(C == null ? void 0 : C.x) ?? 0}px` : "0",
          top: N ? `${(C == null ? void 0 : C.y) ?? 0}px` : "0",
          transform: N ? void 0 : `translate3d(${c ? x : r.x}px, ${r.y}px, 0)`,
          backgroundColor: e.bgColor ?? "rgb(114, 141, 226)",
          width: `${t.width}px`,
          color: Z
        },
        children: /* @__PURE__ */ h(Zd, { children: /* @__PURE__ */ z(Gd, { children: [
          /* @__PURE__ */ h(so, { $bold: !0, children: e.title }),
          e.subtitle && /* @__PURE__ */ h(so, { children: e.subtitle }),
          e.description && /* @__PURE__ */ h(Vd, { children: e.description })
        ] }) })
      }
    )
  ] });
}, eu = Qd, tu = Ge`
  0% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4);
  }
  70% {
    box-shadow: 0 0 0 6px rgba(34, 197, 94, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
  }
`, nu = b.div`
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
  animation: ${tu} 1.5s ease-in-out infinite;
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
`, ru = ({ selectionBox: e, isSelecting: r }) => !e || !r ? null : /* @__PURE__ */ h(
  nu,
  {
    style: {
      left: e.x,
      top: e.y,
      width: e.width,
      height: e.height
    }
  }
), ou = ru, su = Ge`
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`, iu = b.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: ${({ $hasConflicts: e }) => e ? "linear-gradient(to right, rgba(245, 158, 11, 0.95), rgba(245, 158, 11, 0.9))" : "linear-gradient(to right, rgba(34, 197, 94, 0.95), rgba(34, 197, 94, 0.9))"};
  border-bottom: 2px solid ${({ $hasConflicts: e }) => e ? "#d97706" : "#16a34a"};
  padding: 10px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  z-index: 9999;
  animation: ${su} 0.2s ease-out;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`, au = b.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`, cu = b.span`
  font-weight: 600;
  font-size: 14px;
  color: white;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: "${({ $hasConflicts: e }) => e ? "!" : "✓"}";
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    background: white;
    color: ${({ $hasConflicts: e }) => e ? "#f59e0b" : "#22c55e"};
    border-radius: 50%;
    font-size: 12px;
    font-weight: bold;
  }
`, lu = b.span`
  font-size: 13px;
  font-weight: 500;
  color: white;
  background: rgba(0, 0, 0, 0.2);
  padding: 4px 10px;
  border-radius: 4px;
`, du = b.span`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
`;
b.div`
  display: none;
`;
b.div`
  display: none;
`;
b.button`
  display: none;
`;
const uu = b.div`
  display: flex;
  gap: 8px;
`, fo = b.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;

  ${({ variant: e, $hasConflicts: r }) => e === "primary" ? `
    background: white;
    color: ${r ? "#b45309" : "#15803d"};
    border: none;
    
    &:hover {
      background: ${r ? "#fef3c7" : "#f0fdf4"};
    }
  ` : `
    background: transparent;
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.5);
    
    &:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: white;
    }
  `}
`, fu = ({ selections: e, onConfirm: r, onClear: t }) => {
  var v;
  const o = mt().multiSelect, s = ke(() => e.filter((x) => x.hasConflict).length, [e]), i = e.length === 1 ? (o == null ? void 0 : o.selectionPending) || "selection pending" : (o == null ? void 0 : o.selectionsPending) || "selection(s) pending", c = `${(o == null ? void 0 : o.clickToRemove) || "Click × on selections to remove"} • ${(o == null ? void 0 : o.pressEscToClear) || "Press Esc to clear all"}`, l = (o == null ? void 0 : o.clearAll) || "Clear All", a = e.length === 1 ? (o == null ? void 0 : o.confirmSelection) || "Confirm Selection" : (o == null ? void 0 : o.confirmSelections) || "Confirm Selections", u = e.length === 1 ? (o == null ? void 0 : o.confirmWithConflict) || "Confirm with Conflict" : (o == null ? void 0 : o.confirmWithConflicts) || "Confirm with Conflicts", d = s === 1 ? (o == null ? void 0 : o.conflictWarning) || "1 selection has conflicts" : ((v = o == null ? void 0 : o.conflictsWarning) == null ? void 0 : v.replace("{count}", String(s))) || `${s} selections have conflicts`;
  if (e.length === 0)
    return null;
  const y = s > 0, C = /* @__PURE__ */ z(iu, { $hasConflicts: y, "data-multi-select-ui": !0, children: [
    /* @__PURE__ */ z(au, { children: [
      /* @__PURE__ */ z(cu, { $hasConflicts: y, children: [
        e.length,
        " ",
        i
      ] }),
      y && /* @__PURE__ */ z(lu, { children: [
        "⚠️ ",
        d
      ] }),
      /* @__PURE__ */ h(du, { children: c })
    ] }),
    /* @__PURE__ */ z(uu, { children: [
      /* @__PURE__ */ z(fo, { variant: "secondary", onClick: t, children: [
        "✕ ",
        l
      ] }),
      /* @__PURE__ */ h(fo, { variant: "primary", $hasConflicts: y, onClick: r, children: y ? `⚠️ ${u}` : `✓ ${a}` })
    ] })
  ] });
  return Qo(C, document.body);
}, hu = fu, pu = Ge`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`, mu = b.div`
  position: absolute;
  background: ${({ $hasConflict: e, $isDragging: r }) => r ? e ? "rgba(245, 158, 11, 0.4)" : "rgba(34, 197, 94, 0.4)" : e ? "rgba(245, 158, 11, 0.2)" : "rgba(34, 197, 94, 0.2)"};
  border: 2px solid ${({ $hasConflict: e }) => e ? "#f59e0b" : "#22c55e"};
  border-radius: 4px;
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  box-sizing: border-box;
  animation: ${pu} 0.2s ease-out;
  z-index: ${({ $isDragging: e }) => e ? 100 : 5};
  cursor: ${({ $isDragging: e }) => e ? "grabbing" : "grab"};
  user-select: none;
  transition: ${({ $isDragging: e }) => e ? "none" : "background 0.15s ease"};
  box-shadow: ${({ $isDragging: e }) => e ? "0 4px 12px rgba(0, 0, 0, 0.15)" : "none"};

  &:hover {
    background: ${({ $hasConflict: e }) => e ? "rgba(245, 158, 11, 0.3)" : "rgba(34, 197, 94, 0.3)"};
  }

  ${({ $hasConflict: e }) => e && Ct`
      border-style: dashed;
    `}
`, gu = b.span`
  font-size: 11px;
  font-weight: 500;
  color: ${({ $hasConflict: e }) => e ? "#b45309" : "#15803d"};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
`, yu = b.span`
  font-size: 12px;
  margin-right: 4px;
  flex-shrink: 0;
  cursor: help;
`, vu = b.button`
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
`, xu = ({
  selections: e,
  data: r,
  zoom: t,
  startDate: n,
  onRemove: o,
  onUpdate: s,
  separatorRowIndices: i = []
}) => {
  const [c, l] = he(null), [a, u] = he({ x: 0, y: 0 }), d = ue(null), y = ke(() => {
    switch (t) {
      case 0:
        return Xe * 7;
      case 1:
        return Pe;
      case 2:
        return Re;
      default:
        return Pe;
    }
  }, [t]), C = ke(() => _e().year(n.year).month(n.month).date(n.dayOfMonth).hour(n.hour).minute(0).second(0).millisecond(0), [n]), v = ke(() => e.map((p, f) => {
    let D = 0, $ = !1;
    for (const M of r) {
      if (M.id === p.resourceId) {
        $ = !0;
        break;
      }
      D += Math.max(M.data.length, 1);
    }
    if (!$)
      return null;
    const S = Q(p.startDate), F = Q(p.endDate);
    let H, P;
    switch (t) {
      case 0:
        H = Math.floor(S.diff(C, "days") / 7), P = Math.max(1, Math.ceil(F.diff(S, "days") / 7) + 1);
        break;
      case 1:
        H = S.diff(C, "days"), P = Math.max(1, F.diff(S, "days") + 1);
        break;
      case 2:
        H = S.diff(C, "hours"), P = Math.max(1, F.diff(S, "hours") + 1);
        break;
      default:
        H = 0, P = 1;
    }
    const O = H * y;
    let T = 0;
    for (const M of i)
      M <= D && T++;
    const j = D * ye + T * He, I = P * y;
    return {
      index: f,
      selection: p,
      x: O,
      y: j,
      width: I,
      height: ye
    };
  }), [e, r, t, C, y]), x = (p, f) => {
    const D = Q(p).format("MMM D"), $ = Q(f).format("MMM D");
    return D === $ ? D : `${D} - ${$}`;
  }, m = (p) => !p.hasConflict || !p.conflicts ? "" : `⚠️ Conflicts with:
${p.conflicts.map((D) => {
    const $ = (D.overlapDuration / 36e5).toFixed(1);
    return `• ${D.event.title} (${$}h overlap)`;
  }).join(`
`)}`, A = ae(
    (p) => {
      let f = 0;
      for (const D of r) {
        const $ = Math.max(D.data.length, 1);
        if (p >= f * ye && p < (f + $) * ye)
          return {
            resourceId: D.id,
            resourceLabel: D.label
          };
        f += $;
      }
      return null;
    },
    [r]
  ), X = ae(
    (p) => {
      const f = Math.floor(p / y);
      switch (t) {
        case 0:
          return C.add(f * 7, "days").toDate();
        case 1:
          return C.add(f, "days").toDate();
        case 2:
          return C.add(f, "hours").toDate();
        default:
          return C.toDate();
      }
    },
    [t, C, y]
  ), N = ae(
    (p, f) => {
      !s || (p.preventDefault(), p.stopPropagation(), !v[f]) || (d.current = { x: p.clientX, y: p.clientY }, l(f), u({ x: 0, y: 0 }));
    },
    [s, v]
  ), Z = ae(
    (p) => {
      if (c === null || !d.current)
        return;
      const f = p.clientX - d.current.x, D = p.clientY - d.current.y, $ = Math.round(f / y) * y, S = Math.round(D / ye) * ye;
      u({ x: $, y: S });
    },
    [c, y]
  ), w = ae(() => {
    if (c === null || !s) {
      l(null), u({ x: 0, y: 0 }), d.current = null;
      return;
    }
    const p = v[c];
    if (!p) {
      l(null), u({ x: 0, y: 0 }), d.current = null;
      return;
    }
    const f = p.x + a.x, D = p.y + a.y, $ = A(D + ye / 2);
    if (!$) {
      l(null), u({ x: 0, y: 0 }), d.current = null;
      return;
    }
    const S = X(f), F = e[c], H = F.endDate.getTime() - F.startDate.getTime(), P = new Date(S.getTime() + H);
    s(c, {
      startDate: S,
      endDate: P,
      resourceId: $.resourceId,
      resourceLabel: $.resourceLabel
    }), l(null), u({ x: 0, y: 0 }), d.current = null;
  }, [c, a, v, e, s, A, X]);
  return ge(() => {
    if (c !== null)
      return document.addEventListener("mousemove", Z), document.addEventListener("mouseup", w), () => {
        document.removeEventListener("mousemove", Z), document.removeEventListener("mouseup", w);
      };
  }, [c, Z, w]), /* @__PURE__ */ h(Ie, { children: v.map((p) => {
    if (!p)
      return null;
    const f = p.selection.hasConflict || !1, D = c === p.index, $ = D ? p.x + a.x : p.x, S = D ? p.y + a.y : p.y;
    return /* @__PURE__ */ z(
      mu,
      {
        $hasConflict: f,
        $isDragging: D,
        style: {
          left: $,
          top: S,
          width: p.width,
          height: p.height
        },
        "data-multi-select-ui": !0,
        onMouseDown: (F) => N(F, p.index),
        children: [
          f && /* @__PURE__ */ h(yu, { title: m(p.selection), children: "⚠️" }),
          /* @__PURE__ */ h(gu, { $hasConflict: f, children: x(p.selection.startDate, p.selection.endDate) }),
          /* @__PURE__ */ h(
            vu,
            {
              onClick: (F) => {
                F.stopPropagation(), o(p.index);
              },
              onMouseDown: (F) => F.stopPropagation(),
              title: f ? "Remove conflicting selection" : "Remove selection",
              children: "×"
            }
          )
        ]
      },
      p.index
    );
  }) });
}, bu = xu, Xo = (e, r, t, n) => {
  if (r === 2)
    return null;
  const o = r === 0 ? Xe * 7 : Pe, s = _e().year(t.year).month(t.month).date(t.dayOfMonth).startOf("day"), i = e.startOf("day"), c = r === 0 ? i.startOf("week").diff(s.startOf("week"), "week") : i.diff(s, "days");
  return c < 0 || c >= n ? null : { x: c * o, width: o };
}, wu = b.div`
  position: absolute;
  top: 0;
  bottom: 0;
  pointer-events: none;
  background: ${({ theme: e }) => e.colors.today}12;
`, Su = ({ zoom: e, startDate: r }) => {
  const { cols: t } = Qe(), n = ke(
    () => Xo(_e(), e, r, t),
    [e, r, t]
  );
  return n ? /* @__PURE__ */ h(wu, { style: { left: `${n.x}px`, width: `${n.width}px` }, "aria-hidden": !0 }) : null;
}, Cu = Su, $u = "#2f6fed", Mu = b.div`
  position: absolute;
  top: 0;
  bottom: 0;
  pointer-events: none;
  background: ${$u}1c;
`, ku = ({ zoom: e, startDate: r }) => {
  const { cols: t, jumpDate: n } = Qe(), o = ke(() => !n || n.isSame(_e(), "day") ? null : Xo(n, e, r, t), [n, e, r, t]);
  return o ? /* @__PURE__ */ h(Mu, { style: { left: `${o.x}px`, width: `${o.width}px` }, "aria-hidden": !0 }) : null;
}, Du = ku;
export {
  xt as READINESS,
  Au as Scheduler,
  je as TileIcon,
  jl as tilePulseColor
};
